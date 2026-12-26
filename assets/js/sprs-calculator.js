// SPRS score calculator. Runs entirely in the page: no network requests, cookies or storage.
(function() {
  var calc = document.getElementById('sprs-calc');
  var result = document.getElementById('sprs-result');
  if (!calc || !result) return;

  var items = Array.prototype.slice.call(calc.querySelectorAll('fieldset'));

  function each(name, fn) {
    document.querySelectorAll('[data-sprs="' + name + '"]').forEach(fn);
  }
  function setText(name, text) {
    each(name, function(el) { el.textContent = text; });
  }
  function plural(n, word) { return n + ' ' + word + (n === 1 ? '' : 's'); }

  function update() {
    var score = 110, noSsp = false;
    var count = { met: 0, partial: 0, notmet: 0, na: 0 };
    var deductions = [];

    items.forEach(function(item) {
      var choice = item.querySelector('input:checked');
      if (!choice) return;
      var answer = choice.value;
      count[answer]++;

      // An SSP is always required, so N/A gets the same warning as Not Met
      if (item.hasAttribute('data-ssp')) {
        if (answer !== 'met') noSsp = true;
        return;
      }
      var points = answer === 'notmet' ? Number(item.dataset.points)
        : answer === 'partial' ? Number(item.dataset.partial) : 0;
      if (points) {
        score -= points;
        deductions.push({ id: item.dataset.id, points: points, partial: answer === 'partial' });
      }
    });

    var answered = count.met + count.partial + count.notmet + count.na;
    var left = items.length - answered;

    setText('score', score);
    setText('answered', answered);
    setText('unanswered', left ? plural(left, 'requirement') + ' not answered yet. No points are subtracted for those, so your final score could be lower.' : '');
    setText('counts', 'Met: ' + count.met + '. Not Met: ' + (count.notmet + count.partial) +
      (count.partial ? ' (' + count.partial + ' with partial credit)' : '') + '. N/A: ' + count.na + '.');
    each('unanswered', function(el) { el.hidden = !left; });
    each('ssp', function(el) { el.hidden = !noSsp; });

    deductions.sort(function(a, b) { return b.points - a.points; });
    each('deductions', function(el) { el.hidden = !deductions.length; });
    each('list', function(list) {
      list.textContent = '';
      deductions.forEach(function(d) {
        var li = document.createElement('li');
        li.textContent = d.id + ': ' + plural(d.points, 'point') + (d.partial ? ' (partial credit)' : '');
        list.appendChild(li);
      });
    });
  }

  function clear() {
    calc.querySelectorAll('input:checked').forEach(function(input) { input.checked = false; });
    update();
  }

  calc.addEventListener('change', update);
  document.getElementById('sprs-clear').addEventListener('click', function() {
    clear();
    calc.scrollIntoView();
  });

  document.getElementById('sprs-bar').hidden = false;
  result.hidden = false;
  clear();
})();
