// トップページの大学名検索。assets/campuses.json を読み込み、部分一致で絞り込む。
(function () {
  var input = document.getElementById('q');
  var list = document.getElementById('results');
  if (!input || !list) return;
  var rows = [];
  var norm = function (s) { return (s || '').toLowerCase().replace(/[\s\u3000]/g, '')
    .replace(/[\u30a1-\u30f6]/g, function (ch) { return String.fromCharCode(ch.charCodeAt(0) - 96); }); };  // カタカナはひらがなにそろえる
  fetch('assets/campuses.json').then(function (r) { return r.json(); }).then(function (data) {
    rows = data.map(function (d) { d.k = norm(d.u + d.c + d.p + d.a + (d.f || '') + ' ' + (d.y || '')); return d; });
    show();
  });
  function show() {
    var q = norm(input.value);
    list.textContent = '';
    if (!q) return;
    var hits = rows.filter(function (d) { return d.k.indexOf(q) !== -1; });
    hits.slice(0, 30).forEach(function (d) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = d.h;
      a.textContent = d.u + (d.c ? ' ' + d.c : '');
      var sub = document.createElement('span');
      sub.className = 'sub';
      sub.textContent = d.p + d.a + (d.f ? '（旧 ' + d.f + '）' : '');
      li.appendChild(a);
      li.appendChild(sub);
      list.appendChild(li);
    });
    if (!hits.length) {
      var none = document.createElement('li');
      none.textContent = '該当するキャンパスが見つかりません。';
      list.appendChild(none);
    } else if (hits.length > 30) {
      var more = document.createElement('li');
      more.textContent = 'ほか ' + (hits.length - 30) + ' 件。語句を足して絞り込んでください。';
      list.appendChild(more);
    }
  }
  input.addEventListener('input', show);
})();
