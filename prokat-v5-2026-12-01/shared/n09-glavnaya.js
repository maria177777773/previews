/* n09-glavnaya.js: «Готовые наборы» на главной. Кнопка «Показать подборку» раскрывает карточки на месте.
   Данные: window.PROKAT_PICK (shared/n09-pick-data.js, собирается из страниц поводов). Отбор как в хабе: гостей в диапазоне, иначе 4 ближайших. */
(function () {
  var D = window.PROKAT_PICK || [], ROOT = '/previews/prokat-v5-2026-12-01/';
  var pk = document.querySelector('.np-pick');
  if (!pk) return;
  function $(i) { return document.getElementById(i); }
  var sp = pk.querySelector('select[name=povod]'), sg = pk.querySelector('select[name=g]'), go = $('pk-go'),
      res = $('pk-res'), hint = $('pk-hint'), list = $('pk-g'), more = $('pk-more'), all = $('pk-all'), near = $('pk-near'), acts = $('pk-acts');
  var PER = 8, shown = 0, cur = [], opened = false;
  function money(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function card(x) {
    var li = el('li'), a = el('a', 'pk-c'); a.href = ROOT + x.p + '/#nabor-' + x.s;
    var ph = el('span', 'pk-i'), im = document.createElement('img');
    im.src = x.ph; im.alt = 'Набор «' + x.n + '»'; im.width = 900; im.height = 600; im.loading = 'lazy'; ph.appendChild(im);
    var b = el('span', 'pk-b'); b.appendChild(el('span', 'pk-pv', x.pn)); b.appendChild(el('span', 'pk-n', x.n));
    b.appendChild(el('span', 'pk-m', x.t + (x.pl ? ', ' + x.pl : '')));
    var p = el('span', 'pk-p', money(x.u) + ' ₽ '); p.appendChild(el('small', null, 'за сутки')); b.appendChild(p);
    a.appendChild(ph); a.appendChild(b); li.appendChild(a); return li;
  }
  function range() {
    var v = sg.value, m = /^(\d+)-(\d+)$/.exec(v);
    return m ? [+m[1], +m[2]] : [0, 1e9];
  }
  function draw() {
    var r = range(), rows = D.filter(function (x) { return x.p === sp.value; }), hit, isNear = false;
    hit = rows.filter(function (x) { return x.g >= r[0] && x.g <= r[1]; });
    if (!hit.length && rows.length) {
      var mid = (r[0] + r[1]) / 2;
      hit = rows.slice().sort(function (a, b) { return Math.abs(a.g - mid) - Math.abs(b.g - mid) || a.u - b.u; }).slice(0, 4);
      isNear = true;
    } else hit = hit.slice().sort(function (a, b) { return a.u - b.u; });
    cur = hit; shown = 0; list.textContent = '';
    var po = sp.options[sp.selectedIndex].text, na = rows.length ? rows[0].na : 'на ' + po;
    $('pk-rh').textContent = 'Наборы: ' + po;
    $('pk-q').textContent = (sg.value ? sg.options[sg.selectedIndex].text + ' гостей. ' : '') + 'Цена за сутки, скидка 10% на заказ набора.';
    near.hidden = !isNear;
    all.textContent = 'Все наборы ' + na; all.href = ROOT + sp.value + '/#nabory';
    page();
  }
  function page() {
    var n = Math.min(cur.length, shown + PER);
    for (var i = shown; i < n; i++) list.appendChild(card(cur[i]));
    shown = n; more.hidden = shown >= cur.length; acts.className = 'pk-acts' + (more.hidden ? ' one' : '');
  }
  function show() {
    if (!sp.value) { res.hidden = true; hint.hidden = false; opened = false; sp.focus(); return; }
    hint.hidden = true; res.hidden = false; opened = true; draw();
  }
  go.addEventListener('click', function () { show(); if (opened && res.scrollIntoView) res.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); });
  function chg() { if (sp.value) hint.hidden = true; if (opened) show(); }
  sp.addEventListener('change', chg); sg.addEventListener('change', chg);
  more.addEventListener('click', page);
})();
