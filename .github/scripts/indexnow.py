"""Submit the pages that changed between two deployed commits to IndexNow.

Usage: indexnow.py BASE_SHA HEAD_SHA [BASE_TIME] [--dry-run]

BASE_TIME is when the earlier deployment started. Posts whose date arrived after it
are submitted too, because a post merged early only goes live on its date.

Only page and post source files count. Changes to layouts, includes, data,
styles, or images never submit anything, so a shared change cannot submit the
whole site. Problems are printed as warnings and never as a failure.
"""
import json
import re
import subprocess
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

from due_posts import due_posts, front_matter, parse_time, publish_date

HOST = "initcyber.com"
SITE = f"https://{HOST}"
ENDPOINT = "https://api.indexnow.org/indexnow"
POST = re.compile(r"_posts/(\d{4})-(\d{2})-(\d{2})-(.+)\.(?:md|markdown|html)")
PAGE = re.compile(r"(?![_.])(.+)\.(?:md|markdown|html)")


def warn(message):
    print(f"::warning title=IndexNow::{message}")


def git(*args):
    return subprocess.run(["git", *args], capture_output=True, check=True).stdout.decode("utf-8")


def source(sha, path):
    try:
        return git("show", f"{sha}:{path}")
    except subprocess.CalledProcessError:
        return None


def page_path(path, text):
    """Return the address path Jekyll gives a source file, or None if it is not a listed page."""
    front = front_matter(text)
    if front is None or "false" in (front.get("sitemap"), front.get("published")):
        return None
    post = POST.fullmatch(path)
    if post and publish_date(Path(path).name, front) > datetime.now(timezone.utc):
        return None  # Not live yet. It is submitted when its date arrives.
    if front.get("permalink"):
        return front["permalink"]
    if post:
        date = re.match(r"(\d{4})-(\d{2})-(\d{2})", front.get("date", ""))
        year, month, day = date.groups() if date else post.groups()[:3]
        # Jekyll replaces other characters, such as a curly apostrophe, with a hyphen
        slug = re.sub(r"[^\w.~!$&'()+,;=@]+", "-", front.get("slug") or post[4]).strip("-")
        return f"/{year}/{month}/{day}/{slug}/"
    page = PAGE.fullmatch(path)
    if not page:
        return None
    return "/" + re.sub(r"(^|/)index/$", r"\1", page[1] + "/")


def changed_paths(base, head):
    """Return (current, removed) address paths for source files that differ between two commits."""
    # Without rename detection, a renamed file shows up as one deletion and one addition
    items = git("diff", "--name-status", "--no-renames", "-z", base, head).split("\0")
    current, removed = set(), set()
    for path in items[1::2]:
        if not path.endswith((".md", ".markdown", ".html")):
            continue  # Images and other files are never pages, and may not be text
        new = page_path(path, source(head, path))
        old = page_path(path, source(base, path))
        if new:
            current.add(new)
        if old and old != new:
            removed.add(old)
    return current, removed - current


def fetch(url):
    # The query string avoids a cached copy from before this deployment
    request = urllib.request.Request(f"{url}?v={int(time.time())}", headers={"User-Agent": "indexnow-submit"})
    with urllib.request.urlopen(request, timeout=30) as response:
        return response.read().decode("utf-8")


def sitemap():
    locations = re.findall(r"<loc>\s*(.*?)\s*</loc>", fetch(f"{SITE}/sitemap.xml"))
    return {urllib.parse.unquote(url.removeprefix(SITE)): url for url in locations}


def urls_to_submit(current, removed):
    # The live sitemap has the final say on which pages exist. Allow time for the deployment to spread.
    for attempt in range(5):
        listed = sitemap()
        missing = {path for path in current if urllib.parse.unquote(path) not in listed}
        if not missing:
            break
        if attempt < 4:
            time.sleep(20)
    if missing:
        print("Not in the sitemap, so not submitted:", *sorted(missing), sep="\n  ")
    urls = {listed[urllib.parse.unquote(path)] for path in current - missing}
    # Removed and moved pages are submitted too, so search engines drop the old address
    urls |= {SITE + urllib.parse.quote(path, safe="/%") for path in removed if urllib.parse.unquote(path) not in listed}
    return sorted(urls)


def submit(urls, key):
    body = json.dumps({"host": HOST, "key": key, "keyLocation": f"{SITE}/{key}.txt", "urlList": urls}).encode()
    headers = {"Content-Type": "application/json; charset=utf-8", "User-Agent": "indexnow-submit"}
    for attempt in range(3):
        try:
            with urllib.request.urlopen(urllib.request.Request(ENDPOINT, body, headers), timeout=30) as response:
                print(f"IndexNow accepted {len(urls)} URL(s): HTTP {response.status}")
                return
        except urllib.error.HTTPError as error:
            problem = f"HTTP {error.code}"
            if error.code < 500:
                break  # Sending the same request again would not help
        except OSError as error:
            problem = str(error)
        if attempt < 2:
            time.sleep(15)
    warn(f"The submission failed ({problem}). The deployment is not affected.")


def main():
    base, head, *since = [arg for arg in sys.argv[1:] if arg != "--dry-run"]
    if not base or subprocess.run(["git", "cat-file", "-e", f"{base}^{{commit}}"], capture_output=True).returncode:
        warn("No earlier deployment to compare with, so nothing was submitted.")
        return
    current, removed = changed_paths(base, head)
    if since:
        due = due_posts(parse_time(since[0]))
        current |= {page_path(path, source(head, path)) for path in due} - {None}
        removed -= current
    if not current | removed:
        print("No pages or posts changed, so nothing was submitted.")
        return
    urls = urls_to_submit(current, removed)
    print(f"{len(urls)} URL(s) to submit:", *urls, sep="\n  ")
    if not urls or "--dry-run" in sys.argv:
        return
    keys = [f.stem for f in Path().glob("*.txt") if re.fullmatch(r"[0-9a-f]{32}", f.stem)]
    if len(keys) != 1 or fetch(f"{SITE}/{keys[0]}.txt").strip() != keys[0]:
        warn("The key file is missing or not live, so nothing was submitted.")
        return
    submit(urls, keys[0])


if __name__ == "__main__":
    try:
        main()
    except Exception as error:  # Never report a failure for a search engine notice
        warn(f"Stopped early: {type(error).__name__}: {error}")
