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
    var subtracted = 0, ssp = '';
    var count = { met: 0, partial: 0, notmet: 0, na: 0 };
    var deductions = [];

    items.forEach(function(item) {
      var choice = item.querySelector('input:checked');
      if (!choice) return;
      var answer = choice.value;
      count[answer]++;

      // The SSP has no point value, but there is no valid score without one
      if (item.hasAttribute('data-ssp')) {
        ssp = answer;
        return;
      }
      var points = answer === 'notmet' ? Number(item.dataset.points)
        : answer === 'partial' ? Number(item.dataset.partial) : 0;
      if (points) {
        subtracted += points;
        deductions.push({ id: item.dataset.id, points: points, partial: answer === 'partial' });
      }
    });

    var answered = count.met + count.partial + count.notmet + count.na;
    var complete = answered === items.length;
    var noSsp = ssp === 'notmet';
    var final = complete && !noSsp;
    var progress = answered + ' of ' + items.length + ' answered';

    // The score appears only when every requirement is answered and there is an SSP
    setText('score', final ? 110 - subtracted : '');
    setText('status', final ? '' : noSsp ? 'No valid score: SSP required' : 'Incomplete: ' + progress);
    setText('points', final ? '' : (noSsp && !complete ? progress + '. ' : '') +
      (complete ? 'Points subtracted: ' : 'Points subtracted so far: ') + subtracted);
    each('final', function(el) { el.hidden = !final; });
    each('status', function(el) { el.hidden = final; });
    each('points', function(el) { el.hidden = final; });
    setText('counts', 'Met: ' + count.met + '. Not Met: ' + (count.notmet + count.partial) +
      (count.partial ? ' (' + count.partial + ' with partial credit)' : '') + '. N/A: ' + count.na + '.');
    each('ssp', function(el) { el.hidden = !noSsp; });
    each('ssp-na', function(el) { el.hidden = ssp !== 'na'; });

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
