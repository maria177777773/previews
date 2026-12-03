/* Подборка «вход в подбор площадки»: код вариантов включается только при ?v=N (1-8). */
(function () {
  var Q = new URLSearchParams(location.search), N = +Q.get('v') || 0;
  if (N < 1 || N > 8) return;
  var NOW = Q.get('now') === '1', KEEP = Q.get('keep') === '1';
  var PODBOR = '/previews/prokat-ploshchadki-koncept-2026-12-02/#podbor';
  var SMETA = '/previews/prokat-v5-2026-12-01/smeta/';
  var PHOTO = location.pathname.replace(/[^\/]*$/, '') + 'img/ploshchadka.jpg';
  var H = document.documentElement, KEY = 'pvx_' + N;
  var S = { get: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
            set: function (k) { try { sessionStorage.setItem(k, '1'); } catch (e) {} },
            clear: function () { try { Object.keys(sessionStorage).forEach(function (k) { if (k.indexOf('pvx_') === 0) sessionStorage.removeItem(k); }); } catch (e) {} } };
  /* для просмотра: каждый новый заход начинает с чистой памяти, &keep=1 проверяет запоминание */
  if (!KEEP) S.clear();
  H.setAttribute('data-vhod', N);

  function $(s, r) { return (r || document).querySelector(s); }
  function mk(html) { var d = document.createElement('div'); d.innerHTML = html; return d.firstElementChild; }
  function headBottom() { var h = $('header.top'); return h ? Math.max(0, Math.round(h.getBoundingClientRect().bottom)) : 0; }

  /* ---------- общее окно ---------- */
  var openedModal = null;
  function modal(o) {
    if (openedModal) return;
    S.set(KEY);
    var prev = document.activeElement;
    var bg = mk('<div class="pvx-bg" id="pvx-m"><div class="pvx-w" role="dialog" aria-modal="true" aria-labelledby="pvx-t" tabindex="-1">' +
      '<button class="pvx-x" type="button" aria-label="Закрыть">&times;</button>' +
      '<div class="pvx-ph"><img src="' + PHOTO + '" alt="Площадка для мероприятия" width="1000" height="667"></div>' +
      '<div class="pvx-b"><h2 id="pvx-t">' + o.title + '</h2><p>' + o.text + '</p>' +
      '<div class="pvx-act"><a class="btn btn-red" href="' + PODBOR + '">Подобрать площадку</a>' +
      '<a class="btn btn-line" href="' + SMETA + '">Площадка уже есть</a></div></div></div></div>');
    var sbw = window.innerWidth - H.clientWidth;
    bg.style.setProperty('--pvx-top', headBottom() + 'px');
    document.body.appendChild(bg);
    H.classList.add('pvx-lock'); if (sbw > 0) H.style.paddingRight = sbw + 'px';
    var w = $('.pvx-w', bg);
    function close() {
      bg.remove(); H.classList.remove('pvx-lock'); H.style.paddingRight = '';
      document.removeEventListener('keydown', key, true); openedModal = null;
      if (prev && prev.focus && document.contains(prev)) { try { prev.focus({ preventScroll: true }); } catch (e) {} }
    }
    function key(e) {
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key !== 'Tab') return;
      var f = [].slice.call(w.querySelectorAll('a[href],button:not([disabled])'));
      var first = f[0], last = f[f.length - 1], a = document.activeElement;
      if (e.shiftKey && (a === first || a === w)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && a === last) { e.preventDefault(); first.focus(); }
      else if (!w.contains(a)) { e.preventDefault(); first.focus(); }
    }
    document.addEventListener('keydown', key, true);
    bg.addEventListener('mousedown', function (e) { if (e.target === bg) close(); });
    $('.pvx-x', bg).addEventListener('click', close);
    openedModal = { close: close };
    w.focus({ preventScroll: true });
  }

  var T_BAIT = 'У вас уже есть площадка? Подберём за 3 минуты';
  var T_SUB = 'Укажите событие, число гостей, район и бюджет. Покажем подходящие площадки Москвы и области.';
  function showBait() { modal({ title: T_BAIT, text: T_SUB }); }

  var V = {};

  /* 1. Окно через 20 секунд на странице повода */
  V[1] = function () {
    if (NOW) { showBait(); return; }
    if (S.get(KEY)) return;
    setTimeout(function () { if (!S.get(KEY)) showBait(); }, 20000);
  };

  /* 2. Окно при уходе со страницы */
  V[2] = function () {
    if (NOW) { showBait(); return; }
    var done = false;
    function go() { if (done || S.get(KEY)) return; done = true; showBait(); }
    document.addEventListener('mouseout', function (e) { if (!e.relatedTarget && e.clientY <= 0 && window.innerWidth > 760) go(); });
    var last = window.scrollY, lt = Date.now();
    window.addEventListener('scroll', function () {
      var y = window.scrollY, t = Date.now(), dy = last - y, dt = t - lt;
      if (window.innerWidth <= 760 && y > 400 && dy > 220 && dt < 350) go();
      last = y; lt = t;
    }, { passive: true });
    if (window.innerWidth <= 760 && window.history && history.pushState) {
      history.pushState({ pvx: 1 }, '');
      window.addEventListener('popstate', function () { go(); });
    }
  };

  /* 3. Окно по кнопке «Нет площадки? Подберём» */
  V[3] = function () {
    var cr = $('main > .wrap');
    if (cr) { cr.classList.add('pvx3-row'); cr.insertAdjacentHTML('beforeend', '<button class="btn btn-line pvx3-b" type="button" data-pvx3>Нет площадки? Подберём</button>'); }
    document.addEventListener('click', function (e) {
      if (e.target.closest('[data-pvx3]')) modal({ title: 'Подберём площадку за 3 минуты', text: T_SUB });
    });
    if (NOW) modal({ title: 'Подберём площадку за 3 минуты', text: T_SUB });
  };

  /* 4. Плашка над шапкой */
  V[4] = function () {
    if (S.get(KEY)) return;
    var s = mk('<div class="pvx4" role="region" aria-label="Подбор площадки"><div class="wrap pvx4-in"><p>' + T_BAIT + '</p>' +
      '<a class="btn btn-yel" href="' + PODBOR + '">Подобрать площадку</a>' +
      '<button class="pvx4-x" type="button" aria-label="Закрыть">&times;</button></div></div>');
    document.body.insertBefore(s, document.body.firstChild);
    $('.pvx4-x', s).addEventListener('click', function () { S.set(KEY); s.remove(); });
  };

  /* 5. Пункт «Площадки» в меню «Каталог» */
  V[5] = function () {
    var ul = $('.mn .dd-wide ul');
    if (!ul) return;
    ul.insertAdjacentHTML('afterbegin', '<li class="pvx5-li"><a class="pvx5-a" href="' + PODBOR + '"><span>Площадки</span><small>Подбор за 3 минуты</small></a></li>');
    if (Q.get('now') === '0') return;
    var li = ul.closest('.has-dd'), b = $('.dd-b', li), burger = $('#burger');
    setTimeout(function () {
      if (burger && burger.offsetParent !== null && !$('#nav').classList.contains('open')) burger.click();
      if (!li.classList.contains('open')) b.click();
    }, 150);
  };

  /* 6. Блок под первым экраном и кнопка в hero */
  V[6] = function () {
    var hero = $('section.hero'), hs = $('.hsrch');
    if (hs) hs.insertAdjacentHTML('afterend', '<div class="pvx6-hb"><a class="btn btn-red" href="' + PODBOR + '">Подобрать площадку</a></div>');
    if (hero) hero.insertAdjacentHTML('afterend', '<section class="sec pvx6"><div class="wrap"><div class="pvx6-c">' +
      '<div class="pvx6-ph"><img src="' + PHOTO + '" alt="Площадка для мероприятия" width="1000" height="667" loading="lazy"></div>' +
      '<div class="pvx6-b"><h2>' + T_BAIT + '</h2><p>' + T_SUB + '</p>' +
      '<div class="pvx-act"><a class="btn btn-red" href="' + PODBOR + '">Подобрать площадку</a>' +
      '<a class="btn btn-line" href="' + SMETA + '">Площадка уже есть</a></div></div></div></div></section>');
  };

  /* 7. Кнопка и подсказка в смете */
  V[7] = function () {
    var f = $('.sv-form');
    if (f) f.insertAdjacentHTML('afterend', '<div class="pvx7"><p class="pvx7-t"><b>Нет площадки?</b> Подберём за 3 минуты: укажите событие, гостей, район и бюджет.</p>' +
      '<a class="btn btn-line pvx7-b" href="' + PODBOR + '">Подобрать площадку</a></div>');
  };

  /* 8. Нижняя липкая панель после прокрутки на 50 процентов */
  V[8] = function () {
    if (S.get(KEY)) return;
    var p = mk('<div class="pvx8" role="region" aria-label="Подбор площадки"><div class="pvx8-in"><p>' + T_BAIT + '</p>' +
      '<a class="btn btn-red" href="' + PODBOR + '">Подобрать площадку</a>' +
      '<button class="pvx8-x" type="button" aria-label="Закрыть">&times;</button></div></div>');
    document.body.appendChild(p);
    var on = false;
    function place() {
      var m = $('.mbar'), mh = (m && getComputedStyle(m).display !== 'none' && m.classList.contains('on')) ? m.getBoundingClientRect().height : 0;
      p.style.bottom = mh + 'px';
    }
    function show() {
      if (on) return; on = true; place(); p.classList.add('on');
      document.body.style.paddingBottom = (p.offsetHeight + (parseFloat(p.style.bottom) || 0)) + 'px';
    }
    function check() {
      if (on) { place(); document.body.style.paddingBottom = (p.offsetHeight + (parseFloat(p.style.bottom) || 0)) + 'px'; }
      var max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max >= 0.5) show();
    }
    $('.pvx8-x', p).addEventListener('click', function () {
      S.set(KEY); p.classList.remove('on'); document.body.style.paddingBottom = '';
      window.removeEventListener('scroll', check); setTimeout(function () { p.remove(); }, 400);
    });
    window.addEventListener('resize', function () { if (on) place(); });
    window.addEventListener('scroll', check, { passive: true });
    if (NOW) show();
  };

  function run() { if (V[N]) V[N](); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
