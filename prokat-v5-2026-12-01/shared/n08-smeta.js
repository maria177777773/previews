/* n08-smeta: страница «Подбор»: четыре вкладки (наборы, персонал, программы, кейтеринг и бар) под строкой полей.
   Подключается после shell.js. Окно позиции и корзину ведёт shell.js, здесь только данные и карточки. */
(function () {
'use strict';
var ROOT = '/previews/prokat-v5-2026-12-01/';
var VER = 'n08s-7ca78a';
var root = document.getElementById('n8');
var F = document.querySelector('.sv-form');
if (!root || !F) return;
var $ = function (s, r) { return (r || document).querySelector(s); };
var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
var fmt = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); };
var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
var NOPRICE = 'Стоимость зависит от программы, менеджер пришлёт её в смете';
var NOPRICE2 = 'Стоимость менеджер пришлёт в смете';
var STEP = 6;
var GMIN = 20, GMAX = 3000, GDEF = 50;
var ITEMS = window.PROKAT_ITEMS = window.PROKAT_ITEMS || {};
var TABS = [
  { k: 'sets', n: 'Готовые наборы' },
  { k: 'people', n: 'Ведущий и персонал' },
  { k: 'progs', n: 'Программа' },
  { k: 'food', n: 'Кейтеринг и бар' }
];
var LAB = {};
$$('select[name=p] option', F).forEach(function (o) { LAB[o.value] = o.textContent; });
var GO = $$('select[name=g] option', F).map(function (o) { return +o.value; });
var DATA = null, SETS = null;
var tab = 0, shown = [STEP, STEP, STEP, STEP];

/* ---------- параметры формы ---------- */
function gFix(v) {
  var n = parseInt(String(v).replace(/\D/g, ''), 10);
  if (!(n > 0)) return GDEF;
  n = Math.max(GMIN, Math.min(GMAX, n));
  var b = GO[0];
  GO.forEach(function (o) { if (Math.abs(o - n) < Math.abs(b - n) || (Math.abs(o - n) === Math.abs(b - n) && o > b && b < n)) b = o; });
  return b;
}
function sezon(now) {
  if (window.prokatSezon) { try { return window.prokatSezon(now, LAB); } catch (e) {} }
  return '';
}
var WINTER_P = ['novyj-god', 'rozhdestvo', 'tatyanin-den', '14-fevralya', '23-fevralya', '8-marta', 'maslenitsa'];
var SUMMER_P = ['prazdnik-na-ulice', 'den-zashchity-detej', 'vypusknoj', '1-sentyabrya', '1-maya', '9-maya'];
function season(d, p) {
  var m = 0;
  if (d) { m = +String(d).split('-')[1] || 0; }
  if (m) {
    if (m === 11 || m === 12 || m <= 3) return 'w';
    if (m >= 5 && m <= 9) return 's';
    return '';
  }
  if (p) {
    if (WINTER_P.indexOf(p) >= 0) return 'w';
    if (SUMMER_P.indexOf(p) >= 0) return 's';
    if (p === 'hellouin') return '';
  }
  m = new Date().getMonth() + 1;
  if (m === 11 || m === 12 || m <= 3) return 'w';
  if (m >= 5 && m <= 9) return 's';
  return '';
}
function params() {
  return { g: gFix(F.g.value), d: F.d.value || '', p: F.p.value || '' };
}
function venue() {
  var v = null;
  try { v = JSON.parse(localStorage.getItem('prokat-pl') || 'null'); } catch (e) {}
  var q = new URLSearchParams(location.search).get('pl');
  if (!v && q) v = { name: q };
  return v && v.name ? v : null;
}
function venueOut(v) {
  return !!(v && /улиц|террас|двор|парк|шат[её]р|открыт|сад|берег|лес|поле/i.test(v.name + ' ' + (v.tag || '')));
}

/* ---------- регистрация позиций в окне shell.js ---------- */
function reg(key, o) {
  ITEMS[key] = o;
  return key;
}
function abs(p) { return /^(\/|https?:)/.test(p) ? p : ROOT + p; }

/* ---------- карточки ---------- */
function card(o) {
  var price = o.price ? '<span class="n8-p">' + o.price + '</span>' : '<span class="n8-p n8-p0">' + esc(o.line || NOPRICE) + '</span>';
  var btn = o.set != null
    ? '<button class="btn btn-line n8-b" type="button" data-n8set="' + o.set + '">Подробнее</button>'
    : '<button class="btn btn-line n8-b" type="button" data-item="' + esc(o.key) + '">Подробнее</button>';
  return '<li class="n8-c"><div class="n8-im"><img src="' + esc(o.img) + '" alt="' + esc(o.name) + '" loading="lazy" width="800" height="600"></div>' +
    '<div class="n8-t"><h3>' + esc(o.name) + '</h3><p class="n8-d">' + esc(o.desc) + '</p>' + price + '</div>' + btn + '</li>';
}
function rub(n, u) { return 'от ' + fmt(n) + ' ₽' + (u ? '<small>' + esc(u) + '</small>' : ''); }

function listSets(P) {
  var S = SETS, g = P.g, p = P.p;
  var c = S.filter(function (x) { return !p || x.p.indexOf(p) >= 0; });
  var ok = c.filter(function (x) { return x.g >= g && x.lo <= g && x.g <= Math.max(g * 3, g + 40); }).sort(function (a, b) { return a.g - b.g || a.pr - b.pr; });
  var near = false;
  if (ok.length && !p) {
    var T = ['svadba', 'den-rozhdeniya', 'korporativ', 'novyj-god', 'detskij-prazdnik', 'vypusknoj', 'prazdnik-na-ulice', 'konferenciya-vystavka'];
    var rk = function (x) { var m = 99; x.p.forEach(function (k) { var i = T.indexOf(k); if (i >= 0 && i < m) m = i; }); return m; };
    var sn = {}, a = [], b = [];
    ok.forEach(function (x) { var k = rk(x); (sn[k] ? b : a).push(x); sn[k] = 1; });
    a.sort(function (x, y) { return rk(x) - rk(y); });
    ok = a.concat(b);
  }
  if (!ok.length) {
    near = true;
    var pool = c.length ? c : S;
    ok = pool.slice().sort(function (a, b) {
      return Math.abs(Math.min(Math.max(g, a.lo), a.g) - g) - Math.abs(Math.min(Math.max(g, b.lo), b.g) - g) || a.pr - b.pr;
    }).slice(0, 3);
  }
  var venueOutdoor = venueOut(venue());
  if (venueOutdoor) { ok = ok.slice().sort(function (a, b) { return (b.pl.length ? 1 : 0) - (a.pl.length ? 1 : 0); }); }
  return { l: ok, near: near };
}
function setDesc(x) {
  var names = x.it.map(function (i) { return i[1]; });
  var head = names.slice(0, 3).join(', ');
  var rest = names.length - 3;
  return 'Для ' + x.lo + '-' + x.g + ' человек. ' + x.it.length + ' ' + plural(x.it.length, 'позиция', 'позиции', 'позиций') + ': ' + head + (rest > 0 ? ' и ещё ' + rest : '') + '.';
}
function plural(n, a, b, c) { var m = n % 10, h = n % 100; return m === 1 && h !== 11 ? a : (m >= 2 && m <= 4 && (h < 12 || h > 14)) ? b : c; }

function listPeople(P) {
  var out = [];
  DATA.people.forEach(function (x) {
    if (x.nopv && x.nopv.indexOf(P.p) >= 0) return;
    if (x.pv && x.pv.length) {
      if (!P.p) { if (x.id !== 'n8-anim') return; }
      else if (x.pv.indexOf(P.p) < 0) return;
    }
    out.push(x);
  });
  return out;
}
function listProgs(P) {
  var keys = DATA.pov[P.p] || DATA.pov[''] || [];
  return keys.map(function (k) { var o = DATA.progs[k]; if (o) o.slug = k; return o; }).filter(Boolean);
}
function progPrice(x, g) {
  var ks = Object.keys(x.pr || {}).map(Number).sort(function (a, b) { return a - b; });
  for (var i = 0; i < ks.length; i++) { if (ks[i] >= g) return { v: x.pr[ks[i]], at: ks[i] }; }
  return null;
}
function listFood(P) {
  var res = [], sz = season(P.d, P.p), v = venue(), vo = venueOut(v);
  DATA.cat.forEach(function (x) {
    var pv = x.pv || [];
    if (pv.length && P.p && pv.indexOf(P.p) < 0) return;
    if (pv.length && !P.p) return;
    if (x.pl && v && x.pl === (vo ? 'in' : 'out')) return;
    var r = 5;
    if (pv.length && P.p) r += 3;
    if (x.pl && x.pl === (vo ? 'out' : 'in') && v) r += 1;
    res.push({ t: 'cat', x: x, r: r });
  });
  DATA.bars.forEach(function (x) {
    if (x.sz && sz && x.sz !== sz) return;
    if (x.pv && x.pv.length && P.p && x.pv.indexOf(P.p) < 0) return;
    if (x.pv && x.pv.length && !P.p) return;
    var r = 0;
    if (x.pv && x.pv.length && P.p) r += 2;
    if (x.sz && x.sz === sz) r += 1;
    if (vo && x.pl === 'out') r += 1;
    res.push({ t: 'bar', x: x, r: r - 0.5 });
  });
  res.sort(function (a, b) { return b.r - a.r; });
  return res;
}

function cardsFor(k, P) {
  var out = [];
  if (k === 'sets') {
    var r = listSets(P);
    r.l.forEach(function (x) {
      var i = SETS.indexOf(x);
      out.push(card({ set: i, img: abs(x.img), name: x.t, desc: setDesc(x), price: rub(x.pr, 'за сутки') }));
    });
    return { html: out, near: r.near };
  }
  if (k === 'people') {
    listPeople(P).forEach(function (x) {
      var key = reg(x.id, {
        id: x.id, name: x.n, price: x.pr, u: x.u, spec: '', photos: [x.img], what: x.w, sec: '', grp: '',
        n8: { np: !x.pr, line: NOPRICE, dl: ['Условия', x.pr ? (x.note || '') : ''], cost: x.pr ? rub(x.pr, x.u ? 'за ' + x.u : '') : '' }
      });
      out.push(card({ key: key, img: x.img, name: x.n, desc: x.s, price: x.pr ? rub(x.pr, x.u ? 'за ' + x.u : '') : '' }));
    });
    return { html: out };
  }
  if (k === 'progs') {
    listProgs(P).forEach(function (x) {
      var pr = progPrice(x, P.g);
      var key = reg(x.id, {
        id: x.id + '-' + P.g, name: pr ? x.n + ', ' + fmt(P.g) + ' ' + plural(P.g, 'гость', 'гостя', 'гостей') : x.n, price: pr ? pr.v : 0, u: '', spec: x.sp || '',
        photos: [ROOT + x.img], what: x.s, sec: x.url || '', grp: '',
        n8: {
          np: !pr, line: NOPRICE, specLabel: 'Длительность и команда', noAll: true,
          dl: ['Условия', pr ? 'Цена за всю программу на ' + fmt(P.g) + ' ' + plural(P.g, 'гостя', 'гостей', 'гостей') + '. Окончательную стоимость менеджер назовёт в смете.' : ''],
          cost: pr ? 'от ' + fmt(pr.v) + ' ₽<small>за программу, ' + fmt(P.g) + ' ' + plural(P.g, 'гость', 'гостя', 'гостей') + '</small>' : ''
        }
      });
      out.push(card({ key: key, img: ROOT + x.img, name: x.n, desc: x.s, price: pr ? rub(pr.v, 'за программу') : '' }));
    });
    return { html: out };
  }
  listFood(P).forEach(function (e) {
    var x = e.x;
    if (e.t === 'cat') {
      var tot = x.pg * P.g;
      var key = reg(x.id, {
        id: x.id + '-' + P.g, name: x.pg ? x.n + ', ' + fmt(P.g) + ' ' + plural(P.g, 'гость', 'гостя', 'гостей') : x.n, price: tot, u: '', spec: '',
        photos: [ROOT + x.img], what: x.w, sec: '', grp: '',
        n8: {
          np: !x.pg, line: NOPRICE2, noAll: true,
          dl: ['Условия', x.pg ? 'Цена за одного гостя ' + fmt(x.pg) + ' ₽. Итог зависит от меню и числа гостей, окончательную стоимость менеджер назовёт в смете.' : ''],
          cost: x.pg ? 'от ' + fmt(tot) + ' ₽<small>' + fmt(x.pg) + ' ₽ за гостя, ' + fmt(P.g) + ' ' + plural(P.g, 'гость', 'гостя', 'гостей') + '</small>' : ''
        }
      });
      out.push(card({ key: key, img: ROOT + x.img, name: x.n, desc: x.s, price: x.pg ? rub(tot, fmt(x.pg) + ' ₽ за гостя') : '', line: NOPRICE2 }));
    } else {
      var kk = x.id;
      if (!ITEMS[kk]) reg(kk, { id: x.id, name: x.n, price: x.pr, u: 'сутки', spec: x.sp || '', photos: x.ph, what: x.sh || x.n, sec: ROOT + 'katalog/', grp: '' });
      var ph = ITEMS[kk].photos && ITEMS[kk].photos[0] || x.ph[0];
      out.push(card({ key: kk, img: ph, name: x.n, desc: x.sh || x.n, price: rub(x.pr, 'за сутки') }));
    }
  });
  return { html: out };
}

/* ---------- вкладки ---------- */
function build() {
  var P = params();
  var tl = $('.n8-tl', root);
  tl.innerHTML = TABS.map(function (t, i) {
    return '<button class="n8-tab" type="button" role="tab" id="n8-t' + i + '" aria-selected="' + (i === tab) + '" aria-controls="n8-pn" tabindex="' + (i === tab ? 0 : -1) + '" data-t="' + i + '">' + t.n + '</button>';
  }).join('');
  var r = cardsFor(TABS[tab].k, P);
  var pn = $('#n8-pn', root);
  pn.setAttribute('aria-labelledby', 'n8-t' + tab);
  var h = [];
  var g = fmt(P.g) + ' ' + plural(P.g, 'гость', 'гостя', 'гостей');
  var sub = g + (P.p ? ', ' + (LAB[P.p] || '').toLowerCase() : '') + (P.d ? ', ' + new Date(P.d + 'T12:00').toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' }) : '');
  var heads = ['Наборы на ' + sub, 'Ведущий и персонал: ' + sub, 'Программы: ' + sub, 'Кейтеринг и бар: ' + sub];
  var notes = ['Цена за сутки. Состав открывается кнопкой «Подробнее».', 'Окончательную стоимость менеджер назовёт в смете: она зависит от времени и длительности.', 'Программы агентства «Каталист». Цена за всю программу на ваше число гостей.', 'Меню и бары по сезону и поводу. Итоговую стоимость менеджер назовёт в смете.'];
  $('#n8-h', root).textContent = heads[tab];
  $('#n8-n', root).textContent = notes[tab];
  var nr = $('#n8-near', root);
  nr.hidden = !(r.near);
  var list = r.html;
  var ul = $('#n8-list', root);
  ul.innerHTML = list.slice(0, shown[tab]).join('');
  var more = $('#n8-more', root);
  more.hidden = list.length <= shown[tab];
  var left = list.length - shown[tab];
  more.textContent = 'Показать ещё' + (left > 0 ? ' (' + Math.min(left, STEP) + ')' : '');
  var em = $('#n8-empty', root);
  em.hidden = list.length > 0;
  ul.hidden = list.length === 0;
  renderVenue();
}
function renderVenue() {
  var b = $('#n8-pl', root), v = venue();
  if (!v) { b.hidden = true; b.innerHTML = ''; return; }
  b.hidden = false;
  b.innerHTML = (v.img ? '<img src="' + esc(v.img) + '" alt="" width="96" height="72">' : '') +
    '<div><p class="n8-pk">Площадка выбрана</p><p class="n8-pn">' + esc(v.name) + '</p>' + (v.price ? '<p class="n8-pp">' + esc(v.price) + '</p>' : '') + '</div>' +
    (v.url ? '<a class="btn btn-line" href="' + esc(v.url) + '">Площадка</a>' : '');
}
function run() {
  var P = params();
  F.g.value = String(P.g);
  shown = [STEP, STEP, STEP, STEP];
  try { var u = new URL(location.href); u.searchParams.set('g', P.g); P.d ? u.searchParams.set('d', P.d) : u.searchParams.delete('d'); u.searchParams.set('p', P.p); history.replaceState(null, '', u); } catch (e) {}
  if (DATA && SETS) build();
  document.dispatchEvent(new CustomEvent('sv:done'));
  return true;
}
window.svRun = run;

/* ---------- окно набора ---------- */
var sw = null;
function setWindow() {
  if (sw) return sw;
  sw = document.createElement('div');
  sw.className = 'n8-sbg'; sw.id = 'n8-sw'; sw.hidden = true;
  sw.innerHTML = '<div class="n8-sw" role="dialog" aria-modal="true" aria-labelledby="n8-st"><button class="n8-x" type="button" aria-label="Закрыть">×</button>' +
    '<div class="n8-sh"><div class="n8-sim"><img src="" alt="" width="800" height="600"></div><div class="n8-sti"><p class="n8-sk">Готовый набор</p><h2 id="n8-st"></h2><p class="n8-sm" id="n8-sm"></p><p class="n8-sc" id="n8-sc"></p></div></div>' +
    '<h3 class="n8-sl">Что входит</h3><ul class="n8-si" id="n8-si"></ul>' +
    '<p class="n8-ss">Хотите изменить набор? Менеджер соберёт под вас.</p>' +
    '<div class="n8-sb"><button class="btn btn-red sc-order" type="button" id="n8-so" data-set="" data-sum="">Заказать набор</button><button class="btn btn-line" type="button" id="n8-sa">В корзину</button></div><p class="n8-sx" id="n8-sx" aria-live="polite"></p></div>';
  document.body.appendChild(sw);
  sw.addEventListener('click', function (e) { if (e.target === sw || e.target.closest('.n8-x')) closeSet(); });
  return sw;
}
var curSet = null, lastBtn = null;
function openSet(i, from) {
  var x = SETS[i]; if (!x) return;
  curSet = x; lastBtn = from || null;
  var w = setWindow();
  $('img', w).src = abs(x.img); $('img', w).alt = x.t;
  $('#n8-st', w).textContent = x.t;
  $('#n8-sm', w).innerHTML = 'Для ' + x.lo + '-' + x.g + ' человек. ' + x.it.length + ' ' + plural(x.it.length, 'позиция', 'позиции', 'позиций') + '.';
  $('#n8-sc', w).innerHTML = rub(x.pr, 'за сутки, без доставки и монтажа');
  $('#n8-si', w).innerHTML = x.it.map(function (it) {
    var o = ITEMS[it[0]], ph = o && o.photos && o.photos[0] || '';
    return '<li><button class="n8-ib" type="button" data-item="' + esc(it[0]) + '" data-q="' + it[3] + '">' + (ph ? '<img src="' + esc(ph) + '" alt="" loading="lazy" width="160" height="120">' : '<span class="n8-ph"></span>') +
      '<span class="n8-in">' + esc(it[1]) + '</span><span class="n8-iq">' + it[3] + ' шт</span></button></li>';
  }).join('');
  var so = $('#n8-so', w); so.dataset.set = x.t; so.dataset.sum = x.pr;
  var sa = $('#n8-sa', w); sa.textContent = 'В корзину'; sa.disabled = false;
  $('#n8-sx', w).textContent = '';
  w.hidden = false; document.body.style.overflow = 'hidden';
  $('.n8-x', w).focus({ preventScroll: true });
  $('.n8-sw', w).scrollTop = 0;
}
function closeSet() {
  if (!sw) return;
  sw.hidden = true; document.body.style.overflow = '';
  if (lastBtn) try { lastBtn.focus({ preventScroll: true }); } catch (e) {}
}

/* ---------- окно позиции shell.js: подправляем для своих позиций ---------- */
var pbg = $('#pbg');
var lastKey = null;
var DEF = null;
document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-item]');
  if (b) lastKey = b.dataset.item;
}, true);
function patchPbg() {
  if (!pbg || pbg.hidden) { return; }
  var it = ITEMS[lastKey];
  var cost = $('#pCost', pbg), add = $('#pAdd', pbg), pb = $('.pb', pbg), all = $('.pall', pbg);
  var dl = $$('.pi dl > div', pbg), last = dl[dl.length - 1];
  var sp = $('#pSpec', pbg);
  if (!DEF) DEF = { dt: last ? $('dt', last).textContent : '', dd: last ? $('dd', last).textContent : '', spt: sp ? $('dt', sp).textContent : '' };
  var n = it && it.n8;
  add.hidden = !!(n && n.np);
  pb.classList.toggle('n8-one', !!(n && n.np));
  if (all) all.hidden = !!(n && n.noAll);
  if (last) {
    $('dt', last).textContent = n && n.dl ? n.dl[0] : DEF.dt;
    $('dd', last).textContent = n && n.dl ? n.dl[1] : DEF.dd;
    last.hidden = !!(n && n.dl && !n.dl[1]);
  }
  if (sp) $('dt', sp).textContent = n && n.specLabel ? n.specLabel : DEF.spt;
  if (n) { cost.innerHTML = n.np ? esc(n.line || NOPRICE) : n.cost; cost.classList.toggle('n8-np', !!n.np); }
  else cost.classList.remove('n8-np');
}
if (pbg) {
  new MutationObserver(function () {
    if (!pbg.hidden) { patchPbg(); }
    else if (sw && !sw.hidden) document.body.style.overflow = 'hidden';
  }).observe(pbg, { attributes: true, attributeFilter: ['hidden'] });
}
var obg = $('#obg');
if (obg) new MutationObserver(function () { if (obg.hidden && sw && !sw.hidden) document.body.style.overflow = 'hidden'; }).observe(obg, { attributes: true, attributeFilter: ['hidden'] });

/* ---------- события ---------- */
root.addEventListener('click', function (e) {
  var t = e.target.closest('.n8-tab');
  if (t) { tab = +t.dataset.t; build(); $('#n8-t' + tab, root).focus({ preventScroll: true }); return; }
  if (e.target.closest('#n8-more')) { shown[tab] += STEP; build(); return; }
  var sb = e.target.closest('[data-n8set]');
  if (sb) { openSet(+sb.dataset.n8set, sb); return; }
  var c = e.target.closest('.n8-c');
  if (c && !e.target.closest('.n8-b')) { var bb = $('.n8-b', c); if (bb) bb.click(); }
});
root.addEventListener('keydown', function (e) {
  var t = e.target.closest('.n8-tab'); if (!t) return;
  var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
  if (!d) return;
  e.preventDefault(); tab = (tab + d + TABS.length) % TABS.length; build(); $('#n8-t' + tab, root).focus({ preventScroll: true });
});
var escBusy = false;
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') escBusy = !!((pbg && !pbg.hidden) || (obg && !obg.hidden)); }, true);
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && sw && !sw.hidden && !escBusy) closeSet();
});
document.addEventListener('click', function (e) {
  if (!curSet || !sw || sw.hidden) return;
  if (e.target.closest('#n8-sa')) {
    var rows = curSet.it.map(function (it) { return { id: it[0], name: it[1], price: it[2], qty: it[3] }; });
    if (window.ProkatShell && ProkatShell.cart) ProkatShell.cart.add(rows);
    var b = $('#n8-sa'); b.textContent = 'В корзине';
    $('#n8-sx').textContent = 'Набор в корзине. Корзина сверху справа.';
  }
});
F.addEventListener('submit', function (e) {
  e.preventDefault(); run();
  var y = root.getBoundingClientRect().top + scrollY - 90; scrollTo({ top: y, behavior: 'smooth' });
});
F.g.addEventListener('change', function () { F.g.value = String(gFix(F.g.value)); run(); });
F.p.addEventListener('change', run);
F.d.addEventListener('change', run);

/* ---------- старт ---------- */
var q = new URLSearchParams(location.search);
F.g.value = String(q.has('g') ? gFix(q.get('g')) : GDEF);
var qp = q.get('p');
F.p.value = (q.has('p') && (qp === '' || LAB[qp])) ? qp : sezon(new Date());
if (q.get('d')) F.d.value = q.get('d');
if (q.get('tab') !== null && TABS[+q.get('tab')]) tab = +q.get('tab');
var base = ROOT + 'smeta/n08/';
Promise.all([
  fetch(base + 'n08.json?v=' + VER).then(function (r) { return r.json(); }),
  fetch(base + 'nabory.json?v=' + VER).then(function (r) { return r.json(); })
]).then(function (r) {
  DATA = r[0]; SETS = r[1];
  root.classList.add('on');
  build();
}).catch(function () {
  $('#n8-empty', root).hidden = false;
});
})();
