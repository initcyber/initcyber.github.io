// Blog search. Loads the article index the first time someone searches.
(function() {
  var form = document.getElementById('blog-search');
  if (!form) return;

  var input = form.querySelector('input');
  var status = document.getElementById('blog-search-status');
  var list = document.getElementById('blog-search-results');
  var MAX = 10;
  var index, timer;

  function load() {
    if (!index) {
      index = fetch(form.dataset.index).then(function(r) {
        if (!r.ok) throw new Error(r.status);
        return r.json();
      });
      index.catch(function() { index = null; });
    }
    return index;
  }

  // Treat curly and straight apostrophes the same
  function clean(s) { return s.toLowerCase().replace(/[\u2018\u2019]/g, "'"); }

  function search() {
    var query = clean(input.value.trim());
    if (query.length < 2) {
      list.textContent = '';
      status.textContent = '';
      return;
    }
    load().then(function(posts) {
      if (query !== clean(input.value.trim())) return;
      var words = query.split(/\s+/);
      function hasAll(text) { return words.every(function(w) { return text.indexOf(w) !== -1; }); }

      var inTitle = [], inText = [];
      posts.forEach(function(post) {
        var title = clean(post.title);
        if (hasAll(title)) inTitle.push(post);
        else if (hasAll(title + ' ' + clean(post.text))) inText.push(post);
      });
      var found = inTitle.concat(inText);

      status.textContent = !found.length ? 'No articles found.'
        : found.length > MAX ? 'Showing ' + MAX + ' of ' + found.length + ' articles.'
        : found.length + (found.length === 1 ? ' article found.' : ' articles found.');
      list.textContent = '';
      found.slice(0, MAX).forEach(function(post) {
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.href = post.url;
        a.textContent = post.title;
        var date = document.createElement('span');
        date.textContent = post.date;
        li.appendChild(a);
        li.appendChild(date);
        list.appendChild(li);
      });
    }).catch(function() {
      list.textContent = '';
      status.textContent = "Search isn't working right now. Please try again.";
    });
  }

  input.addEventListener('input', function() {
    clearTimeout(timer);
    timer = setTimeout(search, 200);
  });
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    clearTimeout(timer);
    search();
  });
})();
