"""List the posts whose publish date arrived after a given time.

Usage: due_posts.py SINCE     (for example 2026-12-28T14:00:44Z)

Jekyll hides a post until its date, and GitHub builds the site in UTC, so a post
dated 2026-12-28 can appear from 00:00 UTC that day.
"""
import re
import sys
from datetime import datetime, timezone
from pathlib import Path

FRONT_MATTER = re.compile(r"---\s*\n(.*?)\n---", re.S)


def front_matter(text):
    match = FRONT_MATTER.match((text or "").lstrip("\ufeff").replace("\r\n", "\n"))
    if not match:
        return None
    return dict(re.findall(r"^(\w+):[ \t]*[\"']?(.*?)[\"']?[ \t]*$", match[1], re.M))


def publish_date(name, front):
    """Return the date in the front matter, or the one in the file name, as midnight UTC."""
    date = re.match(r"\d{4}-\d{2}-\d{2}", front.get("date", "")) or re.match(r"\d{4}-\d{2}-\d{2}", name)
    return datetime.strptime(date[0], "%Y-%m-%d").replace(tzinfo=timezone.utc) if date else None


def due_posts(since, now=None):
    """Return the post files, in the current folder, that became due after `since`."""
    now = now or datetime.now(timezone.utc)
    due = []
    for file in sorted(Path("_posts").glob("*")):
        if file.suffix not in (".md", ".markdown", ".html"):
            continue
        front = front_matter(file.read_text(encoding="utf-8"))
        if front is None or front.get("published") == "false":
            continue
        date = publish_date(file.name, front)
        if date and since < date <= now:
            due.append(file.as_posix())
    return due


def parse_time(text):
    return datetime.fromisoformat(text.replace("Z", "+00:00"))


if __name__ == "__main__":
    print(*due_posts(parse_time(sys.argv[1])), sep="\n")
