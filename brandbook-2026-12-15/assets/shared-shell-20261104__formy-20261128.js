/* п.7 n30-brif-pryzhok 30.11.2026: шаг 5 брифа без сдвигов при смене канала (guardChannel, tgSlot) */
/* Формы сайта, 28.11.2026 (n28-sajt-formy).
   1) «Получить точную смету» (.cx-cta калькулятора) открывает простую всплывашку с телефоном, а не квиз.
   2) Кнопка чата внизу сразу раскрыта плашкой «Получить расчёт».
   3) Маска телефона +7 (925) 123-45-67 с флажком РФ во всех формах; поле Telegram: @ник без пробелов.
   5) Галочка согласия на обработку данных в окне брифа общей шапки (shadowRoot), 30.11.2026.
   6) Бриф 30.11.2026: одна высота окна на шагах 1-5, сводка ответов плашками (вариант 1), поле телефона без подписи с маской.
   4) Бриф: окно 560px как раньше, выше по высоте (до 94% экрана), кнопка в одной карточке с формой, ответы под подписями шагов; шрифты и отступы не ужаты (29.11.2026).
   Откат: убрать тег formy-20261128.js из snippet.html и страниц. */
(function () {
  'use strict';
  if (window.__formy20261128) return;
  var API = window.__formy20261128 = { v: 1, css: '', roots: [] };

  /* ---------- общий CSS в document и во все shadowRoot ---------- */
  var roots = [];
  function addRoot(r) {
    if (!r || roots.indexOf(r) >= 0) return;
    roots.push(r); API.roots = roots;
    putCss(r); observe(r); guardChannel(r);
  }
  function putCss(r) {
    var host = r === document ? (document.head || document.documentElement) : r;
    if (!host) return;
    var s = host.querySelector ? host.querySelector('style[data-formy]') : null;
    if (!s) { s = document.createElement('style'); s.setAttribute('data-formy', '1'); host.appendChild(s); }
    if (s.textContent !== API.css) s.textContent = API.css;
    if (host.lastElementChild !== s) host.appendChild(s);   // наш стиль последним: равные !important побеждают
  }
  function addCss(t) { API.css += t + '\n'; roots.forEach(putCss); }
  API.addCss = addCss;

  var origAttach = Element.prototype.attachShadow;
  if (origAttach && !origAttach.__formy) {
    var patched = function (o) { var r = origAttach.apply(this, arguments); try { if (o && o.mode === 'open') setTimeout(function () { addRoot(r); }, 0); } catch (e) {} return r; };
    patched.__formy = true;
    Element.prototype.attachShadow = patched;
  }
  function scanRoots() {
    addRoot(document);
    var hs = document.querySelectorAll('#catalyst-site-navigation, [id*="footer"], [id*="catalyst"]');
    for (var i = 0; i < hs.length; i++) if (hs[i].shadowRoot) addRoot(hs[i].shadowRoot);
  }

  /* ---------- наблюдатель: новые поля, смена типа поля, наш стиль на месте ---------- */
  var pending = false;
  function schedule() { if (pending) return; pending = true; (window.requestAnimationFrame || setTimeout)(function () { pending = false; sweep(); }); }
  function relevant(m) {
    if (m.type === 'attributes') return m.target.nodeName === 'INPUT' || m.attributeName === 'open' || m.attributeName === 'hidden';
    var a = m.addedNodes;
    for (var j = 0; j < a.length; j++) { var n = a[j]; if (n.nodeType === 1 && (n.nodeName === 'INPUT' || n.nodeName === 'STYLE' || (n.querySelector && n.querySelector('input')))) return true; }
    var d = m.removedNodes;
    for (var q = 0; q < d.length; q++) if (d[q].nodeName === 'STYLE') return true;
    return false;
  }
  function observe(r) {
    try {
      new MutationObserver(function (ms) {
        for (var i = 0; i < ms.length; i++) if (relevant(ms[i])) { schedule(); return; }
      }).observe(r === document ? document.documentElement : r, { childList: true, subtree: true, attributes: true, attributeFilter: ['type', 'placeholder', 'hidden', 'open'] });
    } catch (e) {}
  }
  function sweep() {
    roots.forEach(function (r) {
      putCss(r);
      var list = r.querySelectorAll('input');
      for (var i = 0; i < list.length; i++) decorate(list[i]);
    });
  }

  /* ---------- 3. маска телефона и ника ---------- */
  function skip(el) {
    return !el || el.nodeName !== 'INPUT' || el.disabled || el.readOnly ||
      el.hasAttribute('data-phonemask-id') || /(^|\s)t-input/.test(el.className) || (el.closest && el.closest('.t-form, .t-rec'));
  }
  function labelOf(el) {
    var t = (el.placeholder || '') + ' ' + (el.getAttribute('aria-label') || '') + ' ' + (el.name || '');
    var l = el.closest && el.closest('label'); if (l) t += ' ' + l.textContent;
    if (el.id) { var rn = el.getRootNode && el.getRootNode(); var lb = rn && rn.querySelector && rn.querySelector('label[for="' + el.id + '"]'); if (lb) t += ' ' + lb.textContent; }
    var lid = el.getAttribute('aria-labelledby'); if (lid) { var rn2 = el.getRootNode(); var le = rn2.getElementById ? rn2.getElementById(lid) : null; if (le) t += ' ' + le.textContent; }
    return t;
  }
  function channelOf(el) {
    var f = el.form || (el.closest && el.closest('form, .cf-content, .ccc-f'));
    if (!f) return '';
    var c = f.querySelector('input[name="channel"]:checked'); if (c) return c.value || '';
    var s = f.querySelector('select[name="channel"]'); if (s) return s.value || '';
    return '';
  }
  function kindOf(el) {
    if (skip(el)) return '';
    var t = (el.getAttribute('type') || 'text').toLowerCase();
    if (t === 'tel') return 'phone';
    if (t !== 'text' && t !== 'search' && t !== '') return '';
    if (el.name === 'contact' && /^(телефон|phone)$/i.test(channelOf(el).trim())) return 'phone';   // бриф: канал «Телефон» в select
    var lab = labelOf(el);
    if (/телефон|номер|ссылк|почт|email|e-mail/i.test(lab)) return '';
    if (/telegram|телеграм|@username|@ник/i.test(lab) || (el.name === 'contact' && /telegram/i.test(channelOf(el)))) return 'nick';
    return '';
  }

  // Национальная часть номера (до 10 цифр). Ведущая 7/8 без «+7» = префикс; «+7 (89…» = набрали 8 перед 9xx.
  function nat(v) {
    v = String(v || '');
    var d = v.replace(/\D/g, '');
    if (/^\s*\+\s*7/.test(v)) {
      d = d.slice(1);
      if (d.length > 10 && /^[78]/.test(d)) d = d.slice(1);
      else if (/^89/.test(d)) d = d.slice(1);
    } else if (/^[78]/.test(d) && (d.length > 10 || d.length < 10 || /^[78]9/.test(d))) {
      d = d.slice(1);
    }
    return d.slice(0, 10);
  }
  function fmt(n, keepPrefix) {
    if (!n) return keepPrefix ? '+7 (' : '';
    var s = '+7 (' + n.slice(0, 3);
    if (n.length >= 3) s += ') ' + n.slice(3, 6);
    if (n.length > 6) s += '-' + n.slice(6, 8);
    if (n.length > 8) s += '-' + n.slice(8, 10);
    return s;
  }
  function caretAt(s, k) {            // позиция после k-й национальной цифры
    if (k <= 0) return Math.min(4, s.length);
    var c = 0;
    for (var i = 4; i < s.length; i++) if (/\d/.test(s[i]) && ++c === k) return i + 1;
    return s.length;
  }
  function nick(v) {
    v = String(v || '').replace(/^\s*(https?:\/\/)?(t\.me|telegram\.me)\//i, '');
    v = v.replace(/[^A-Za-z0-9_]/g, '').slice(0, 32);
    return v ? '@' + v : '';
  }

  var FLAG = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 20'%3E%3Crect width='30' height='20' rx='2' fill='%23fff'/%3E%3Crect y='6.67' width='30' height='6.67' fill='%230039a6'/%3E%3Cpath d='M0 13.33h30V18a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2z' fill='%23d52b1e'/%3E%3Crect x='.5' y='.5' width='29' height='19' rx='1.5' fill='none' stroke='%23c9c9c9'/%3E%3C/svg%3E\")";
  var TG = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%232AABEE' d='M21.9 4.6 18.6 19.2c-.2 1-.9 1.2-1.8.8l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5 9.2-8.3c.4-.4-.1-.6-.6-.2l-11.4 7.2-4.9-1.5c-1.1-.3-1.1-1.1.2-1.6L20.4 3c.9-.3 1.7.2 1.5 1.6z'/%3E%3C/svg%3E\")";
  var NICK = '@username';
  function hasOwnFlag(el) {
    var p = el.parentElement;
    return !!(p && p.querySelector('[class*="flag"]:not(input)'));
  }
  // окно #contact-dialog: поле телефона без подписи, серая маска вместо неё, флажок и текст по центру строки (n30-brif-variant1)
  var MASK = '+7 (___) ___-__-__';
  function inDialogField(el) { return !!(el.closest && el.closest('#contact-dialog') && el.closest('.cf-floating-field')); }
  function bare(el, ph) {
    if (!inDialogField(el)) return;
    ph = ph || MASK;
    el.dataset.fmBare = '1';
    if (el.getAttribute('placeholder') !== ph) el.setAttribute('placeholder', ph);
    el.style.setProperty('padding-top', '0px', 'important');
    el.style.setProperty('padding-bottom', '0px', 'important');
  }
  /* n09-lenivaya-maska 09.12.2026: ленивый слой маски. Флажок, отступ и серый шаблон «+7 (___) ___-__-__» у полей в потоке страницы
     ставятся, когда поле подошло к экрану (за 600 px), или сразу при фокусе, касании, вводе, вставке, автозаполнении.
     В окнах, всплывашках и меню (shadowRoot) всё как раньше, сразу. Раньше всё делалось при загрузке и каждый раз
     пересчитывало раскладку всей страницы (новогодняя: 16 с блокировки на телефоне). Откат: near() всегда true. */
  var NEAR_DLG = '#contact-dialog,#kv-help-pop,.ccv1-pop,dialog,[role="dialog"],[aria-modal="true"],.ccc-ov,.cctg-ov,.t-popup,#catalyst-chat';
  var nearIO = null;
  function near(el) {
    if (el.__fmNear) return true;
    var rn = el.getRootNode && el.getRootNode();
    if (!window.IntersectionObserver || (rn && rn !== document) || (el.closest && el.closest(NEAR_DLG))) { el.__fmNear = true; return true; }
    if (!nearIO) nearIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (!e.isIntersecting) return; var x = e.target; nearIO.unobserve(x); x.__fmNear = true; decorate(x); ghostLater(x); });
    }, { rootMargin: '1500px 0px 1500px 0px' });
    if (!el.__fmNearW) { el.__fmNearW = 1; nearIO.observe(el); }
    return false;
  }
  function touch(el) { if (el && el.nodeName === 'INPUT') el.__fmNear = true; }
  /* поле ещё далеко: флажок и отступ ставим сразу, а весь шаблон показывает подсказка поля (дёшево, без замеров); слой включится у экрана */
  function pre(el) { if (el.value || el.hasAttribute('data-fm-pre')) return; var ph = el.getAttribute('placeholder') || ''; if (!ph.trim()) return; el.__fmPh0 = ph; el.setAttribute('data-fm-pre', '1'); el.setAttribute('placeholder', '+7 (___) ___-__-__'); }
  function unpre(el) { if (!el.hasAttribute('data-fm-pre')) return; el.removeAttribute('data-fm-pre'); if (el.getAttribute('placeholder') === '+7 (___) ___-__-__') el.setAttribute('placeholder', el.__fmPh0); }
  function decorate(el) {
    var lazy = kindOf(el) === 'phone' && !near(el);
    if (lazy) pre(el); else unpre(el);
    var k = kindOf(el); if (!lazy && (k === 'phone' || el.__fmGh)) ghostLater(el); /*n01-maska-krupnee*/
    if (k === 'phone') { el.style.setProperty('font-weight', '700', 'important'); el.dataset.fmB = '1'; } else if (el.dataset.fmB) { el.style.removeProperty('font-weight'); delete el.dataset.fmB; } /*n01-maska-chernaya*/
    if (k === 'phone') {
      if ((el.getAttribute('type') || 'text') !== 'tel' && el.getAttribute('inputmode') !== 'tel') { el.setAttribute('inputmode', 'tel'); el.dataset.fmIm = '1'; }
      var ml = el.getAttribute('maxlength'); if (ml && +ml < 40) el.setAttribute('maxlength', '40');   // место для 11-й цифры «8 495…» и вставки «+7 (925)…» поверх «+7 (»
      bare(el);
      if (el.dataset.fmTg) { el.style.setProperty('background-image', FLAG, 'important'); el.style.setProperty('background-size', '21px 14px', 'important'); slotPos(el, 0); delete el.dataset.fmTg; }
      if (el.dataset.fmFlag || hasOwnFlag(el)) return;
      var cs = getComputedStyle(el);
      if (cs.display === 'none') return;
      var pl = parseFloat(cs.paddingLeft) || 12;
      el.dataset.fmFlag = String(pl);
      el.style.setProperty('background-image', FLAG, 'important');
      el.style.setProperty('background-repeat', 'no-repeat', 'important');
      el.style.setProperty('background-size', '21px 14px', 'important');
      var pt = parseFloat(cs.paddingTop) || 0, pb = parseFloat(cs.paddingBottom) || 0;
      if (el.dataset.fmBare) pt = pb = 0;
      el.style.setProperty('background-position', pl + 'px calc(50% + ' + ((pt - pb) / 2) + 'px)', 'important');
      el.style.setProperty('padding-left', (pl + 30) + 'px', 'important');
      if (el.value && nat(el.value)) { var f = fmt(nat(el.value), focused(el)); if (f !== el.value) el.value = f; }
    } else if (k === 'nick' && inDialogField(el)) {
      tgSlot(el);
    } else if (el.dataset.fmFlag) {
      ['background-image', 'background-repeat', 'background-size', 'background-position', 'padding-left'].forEach(function (p) { el.style.removeProperty(p); });
      delete el.dataset.fmFlag; delete el.dataset.fmTg;
      if (el.dataset.fmBare) { el.style.removeProperty('padding-top'); el.style.removeProperty('padding-bottom'); el.setAttribute('placeholder', ' '); delete el.dataset.fmBare; }
    }
    if (k !== 'phone' && el.dataset.fmIm) { el.removeAttribute('inputmode'); delete el.dataset.fmIm; }
    if (k === 'nick' && !el.dataset.fmNick) { el.dataset.fmNick = '1'; el.setAttribute('autocapitalize', 'off'); el.setAttribute('autocorrect', 'off'); el.setAttribute('spellcheck', 'false'); }
  }
  API.nat = nat; API.fmt = fmt; API.nick = nick;

  /* === окно #contact-dialog: Телефон / Telegram / Max без единого сдвига (30.11.2026, n30-brif-pryzhok) ===
     Поле Telegram в той же геометрии, что телефон: без плавающей подписи, отступы сверху и снизу 0, текст с того же пикселя,
     на месте флажка значок Telegram 18x18, серая подсказка @username. Меняются только картинка в слоте и подсказка. */
  function slotPos(el, dx) {
    var pl = parseFloat(el.dataset.fmFlag) || 0;
    el.style.setProperty('background-position', (pl + dx) + 'px calc(50% + 0px)', 'important');
  }
  function tgSlot(el) {
    bare(el, NICK);
    if (el.dataset.fmTg) return;
    if (!el.dataset.fmFlag) {
      var cs = getComputedStyle(el);
      if (cs.display === 'none') return;
      var pl = parseFloat(cs.paddingLeft) || 12;
      el.dataset.fmFlag = String(pl);
      el.style.setProperty('background-repeat', 'no-repeat', 'important');
      el.style.setProperty('padding-left', (pl + 30) + 'px', 'important');
    }
    el.dataset.fmTg = '1';
    el.style.setProperty('background-image', TG, 'important');
    el.style.setProperty('background-size', '18px 18px', 'important');
    slotPos(el, 1.5);
  }

  /* Бриф и каталог перерисовывают всё окно при смене канала (renderQuiz → innerHTML). Без стража первый кадр шёл без
     флажка, отступов и галочки согласия (минус 18-28 px, всё ниже прыгало вверх-вниз), фокус и прокрутка окна сбрасывались.
     Страж: в фазе перехвата запоминаем прокрутку, фокус и галочку; после обработчика окна (всплытие, тот же такт, до кадра)
     сразу достраиваем поле и галочку и возвращаем прокрутку и фокус. Логику окна (цели click_telegram/click_max, черновик) не трогаем. */
  var chPtr = 0;
  function guardChannel(r) {
    if (!r || !r.addEventListener || r.__fmChGuard) return;
    r.__fmChGuard = true;
    var memo = null;
    r.addEventListener('pointerdown', function () { chPtr = Date.now(); }, true);
    r.addEventListener('change', function (e) {
      var t = e.target;
      if (!t || t.name !== 'channel' || !t.closest) { memo = null; return; }
      var d = t.closest('#contact-dialog'); if (!d) { memo = null; return; }
      var form = t.form || t.closest('form');
      var surf = d.querySelector('.popup-form-surface');
      var rn = t.getRootNode ? t.getRootNode() : document;
      var ae = rn.activeElement;
      memo = { d: d, st: d.scrollTop, ss: surf ? surf.scrollTop : 0, ptr: Date.now() - chPtr < 1500,
        hadInput: !!(ae && ae.name === 'contact'), lab: form && form.__ccLab && form.__ccLab.isConnected ? form.__ccLab : null };
    }, true);
    r.addEventListener('change', function (e) {
      var m = memo; memo = null;
      var t = e.target;
      if (!m || !t || t.name !== 'channel') return;
      try { repairDialog(m); } catch (_e) {}
    }, false);
  }
  function repairDialog(m) {
    var d = m.d; if (!d.isConnected) return;
    var list = d.querySelectorAll('input');
    for (var i = 0; i < list.length; i++) decorate(list[i]);
    if (API.consentScan) API.consentScan();          // галочка общей шапки (shadowRoot), состояние сохранено
    var inp = d.querySelector('[name="contact"]');
    var form = inp && (inp.form || inp.closest('form'));
    // главная: галочку ставит _lead.js по таймеру 80 мс; переносим ту же галочку (с её состоянием) в новую форму сразу
    if (form && m.lab && !form.__ccBox && !form.__fmCc && !form.contains(m.lab)) {
      var lab = m.lab, box = lab.querySelector('input');
      var btn = form.querySelector('button[type="submit"],input[type="submit"]') || (form.id ? (form.getRootNode().querySelector('[form="' + form.id + '"]')) : null);
      var at = btn && form.contains(btn) ? btn : null;
      if (at) { while (at.parentNode !== form && at.parentNode.children.length === 1) at = at.parentNode; at.parentNode.insertBefore(lab, at.nextSibling); }
      else form.appendChild(lab);
      lab.__form = form; form.__ccBox = box; form.__ccLab = lab;
    }
    var surf = d.querySelector('.popup-form-surface');
    if (d.scrollTop !== m.st) d.scrollTop = m.st;
    if (surf && surf.scrollTop !== m.ss) surf.scrollTop = m.ss;
    var touch = matchMedia('(max-width:700px), (pointer:coarse)').matches;
    try {
      if (inp && !touch && (m.ptr || m.hadInput)) inp.focus({ preventScroll: true });
      else if (!m.ptr) { var c = d.querySelector('[name="channel"]:checked'); if (c) c.focus({ preventScroll: true }); }
    } catch (_e) {}
  }

  function focused(el) { return document.activeElement === el || !!(el.getRootNode && el.getRootNode().activeElement === el); }
  function target(e) { var p = e.composedPath ? e.composedPath() : [e.target]; return p[0]; }
  var before = null;   // {el, k, end} число национальных цифр до каретки после ввода
  // Захват: формат ДО масок самих форм (они режут до 10 цифр и теряют «8 495…», «+7 (925)…» из буфера).
  // Наш вывод для их масок неподвижная точка, поэтому дальше значение не портится.
  window.addEventListener('input', function (e) {
    var el = target(e); touch(el); var k = kindOf(el); if (!k) return;
    if (k !== 'phone') { el.__fmPrev = el.value; return; }
    var v = el.value, pos = el.selectionStart == null ? v.length : el.selectionStart;
    var kk = nat(v.slice(0, pos)).length, n = nat(v), it = e.inputType || '';
    // Удаление разделителя (Android шлёт key «Unidentified», keydown не помог): убрать соседнюю цифру.
    if (el.__fmPrev != null && n === nat(el.__fmPrev) && /^delete/.test(it)) {
      if (it === 'deleteContentBackward' && kk > 0) { n = n.slice(0, kk - 1) + n.slice(kk); kk--; }
      else if (it === 'deleteContentForward' && kk < n.length) n = n.slice(0, kk) + n.slice(kk + 1);
    }
    var end = pos >= v.length;
    if (nat(v.slice(0, pos)).length !== kk || n !== nat(v)) end = false;
    var s = fmt(n, focused(el));
    if (s !== v) el.value = s;
    var c = end ? s.length : caretAt(s, Math.min(kk, n.length));
    try { el.setSelectionRange(c, c); } catch (x) {}
    before = { el: el, k: Math.min(kk, n.length), end: end };
    el.__fmPrev = s;
  }, true);
  // Финальное форматирование на всплытии: после масок самих форм, чтобы формат был один.
  function finish(e) {
    var el = target(e); var k = kindOf(el); if (!k) return;
    decorate(el);
    if (k === 'nick') {
      var n = nick(el.value); if (n !== el.value) { el.value = n; try { el.setSelectionRange(n.length, n.length); } catch (x) {} } el.__fmPrev = n;
      return;
    }
    var b = before && before.el === el ? before : { k: 99, end: true };
    var n2 = nat(el.value), s = fmt(n2, document.activeElement === el || (el.getRootNode && el.getRootNode().activeElement === el));
    if (s !== el.value) el.value = s;
    el.__fmPrev = s;
    var c = b.end ? s.length : caretAt(s, Math.min(b.k, n2.length));
    try { if (el.selectionStart !== c) el.setSelectionRange(c, c); } catch (x) {}
  }
  window.addEventListener('input', function (e) { finish(e); Promise.resolve().then(function () { finish(e); }); }, false);
  // Backspace/Delete по скобке, пробелу или дефису удаляет соседнюю цифру.
  window.addEventListener('keydown', function (e) {
    if (e.key !== 'Backspace' && e.key !== 'Delete') return;
    var el = target(e); if (kindOf(el) !== 'phone') return;
    var a = el.selectionStart, z = el.selectionEnd, v = el.value; if (a == null || a !== z) return;
    if (e.key === 'Backspace') {
      if (a <= 4 || /\d/.test(v[a - 1])) return;
      var p = a - 1; while (p > 4 && !/\d/.test(v[p - 1])) p--;
      if (p > 4) el.setSelectionRange(p - 1, a);
    } else {
      if (a >= v.length || /\d/.test(v[a])) return;
      var q = a; while (q < v.length && !/\d/.test(v[q])) q++;
      if (q < v.length) el.setSelectionRange(a, q + 1);
    }
  }, true);
  window.addEventListener('focusin', function (e) {
    var el = target(e); touch(el); var k = kindOf(el); if (!k) return;
    decorate(el);
    if (k === 'phone' && !el.value) { el.value = '+7 ('; try { el.setSelectionRange(4, 4); } catch (x) {} }
    el.__fmPrev = el.value;
  }, true);
  ['click', 'mouseup', 'keyup', 'select'].forEach(function (ev) { /*n01-maska-chernaya*/
    window.addEventListener(ev, function (e) {
      var el = target(e); if (!el || el.nodeName !== 'INPUT' || kindOf(el) !== 'phone' || (el.value || '').indexOf('+7 (') !== 0) return;
      setTimeout(function () { try { var r = el.getRootNode && el.getRootNode(); if ((r && r.activeElement) !== el) return; var a = el.selectionStart; if (a === el.selectionEnd && a < 4) el.setSelectionRange(4, 4); } catch (x) {} }, 0);
    }, true);
  });
  window.addEventListener('focusout', function (e) {
    var el = target(e); if (kindOf(el) !== 'phone') return;
    if (!nat(el.value)) el.value = '';
  }, true);
  window.addEventListener('change', function () { schedule(); }, true);

  addCss(
    'input[data-fm-flag]~.cf-floating-label,input[data-fm-flag]+.cf-floating-label,input[data-fm-flag]~.cq-floating-label,input[data-fm-flag]+.cq-floating-label{margin-left:30px!important}' +
    'input[data-fm-flag]::placeholder{letter-spacing:0}'
  );

  /* ---------- 1. калькулятор: простая всплывашка вместо квиза ---------- */
  function ctaOf(e) {
    var p = e.composedPath ? e.composedPath() : [];
    for (var i = 0; i < p.length; i++) { var n = p[i]; if (n && n.nodeType === 1 && n.matches && n.matches('.cx-cta')) return n; }
    return e.target && e.target.closest ? e.target.closest('.cx-cta') : null;
  }
  function popupOpen() { return !!document.querySelector('.ccc-ov.on'); }
  function pass(a) { a.__fmPass = true; try { a.click(); } finally { a.__fmPass = false; } }
  function smeta(a) {
    var title = (a.getAttribute('data-cc-title') || '').trim();      // «Точная смета на 100 гостей» (обновляет калькулятор)
    var topic = (a.getAttribute('data-cc-topic') || title || 'Смета с калькулятора').trim();
    var what = title ? title.charAt(0).toLowerCase() + title.slice(1) : 'точную смету';
    what = what.replace(/^смета/, 'смету').replace(/^точная смета/, 'точную смету');
    return {
      auto: false, exit: true,
      title: 'Куда прислать ' + what + '?', green: what + '?',
      text: 'Оставьте телефон: пришлём смету за 10 минут. Отвечаем ежедневно с 8:00 до 22:00.',
      btn: (a.getAttribute('data-cc-btn') || 'Получить смету').trim(),
      topic: topic
    };
  }
  window.addEventListener('click', function (e) {
    var a = ctaOf(e); if (!a || a.__fmPass) return;
    if (e.button || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault(); e.stopImmediatePropagation();
    // Человек уже оставляет заявку: попап «Помочь с выбором» при прокрутке в этом визите не нужен
    // (раньше его глушил открытый квиз-dialog, всплывашка сметы не dialog).
    try { sessionStorage.setItem('catalyst:prompts:help-pop-shown', '1'); sessionStorage.setItem('catalyst:prompts:catalog-shown', '1'); } catch (x) {}
    var o = smeta(a), t0 = Date.now();
    try { if (window.__ccLate) window.__ccLate(); } catch (x) {}
    (function wait() {
      if (window.CatalystContact && window.CatalystContact.open) {
        window.__ccCtaAt = Date.now();
        try { window.CatalystContact.open(o); } catch (x) { return pass(a); }
        var seen = false, tries = 0;
        (function chk() { if (popupOpen()) seen = true; if (seen) return; if (++tries > 10) return pass(a); setTimeout(chk, 50); })();
        return;
      }
      if (Date.now() - t0 > 4000) return pass(a);
      setTimeout(wait, 120);
    })();
  }, true);

  /* ---------- 2. плашка «Получить расчёт» у кнопки чата ---------- */
  addCss(
    ':host #cn-body #chat-launcher>span:not(.chat-avatar),html body #chat-launcher>span:not(.chat-avatar){display:block!important;max-width:190px!important;opacity:1!important;margin-left:12px!important;margin-right:0!important;white-space:nowrap!important}' +
    ':host #cn-body #chat-launcher,html body #chat-launcher{padding-right:20px!important;width:auto!important}' +
    '@media (max-width:480px){:host #cn-body #chat-launcher>span:not(.chat-avatar),html body #chat-launcher>span:not(.chat-avatar){margin-left:8px!important;font-size:13px!important}' +
    ':host #cn-body #chat-launcher,html body #chat-launcher{padding-right:14px!important}}'
  );

  /* === п.4 бриф: окно как раньше по ширине, выше по высоте, ответы под подписями шагов (29.11.2026) === */
  // Ширина окна не меняется (560 на ПК). Шрифты и отступы шагов 1-5 одинаковые, ничего не ужато.
  // Шаг на экран помещаем высотой: окно до 94% высоты экрана, кнопка «Получить расчёт» в одной карточке с формой.
  // Отдельная строка сводки с жёлтыми овалами скрыта: выбранные ответы идут вторым рядом под подписями шагов.
  (function () {
    var P = [':host #cn-body #contact-dialog.cf-cost-quiz:not(.cf-success)', 'html body #contact-dialog.cf-cost-quiz:not(.cf-success)'];
    function r(tail, body) { return P.map(function (p) { return p + tail; }).join(',') + '{' + body + '}'; }
    var SEL = ' .cf-quiz-body:has(.cf-selection)';
    addCss(
      // форма и кнопка «Получить расчёт» одной карточкой
      r(' .cf-quiz-body', 'border-bottom-left-radius:0!important;border-bottom-right-radius:0!important;padding-bottom:14px!important;scrollbar-gutter:auto!important') +
      r(' .cf-quiz-submit-panel', 'border-radius:0 0 24px 24px!important;padding:0 30px 30px!important') +
      '@media (max-width:700px){' + r(' .cf-quiz-submit-panel', 'padding:0 20px 20px!important') + '}' +
      // выше по высоте
      '@media (min-width:701px){' + r(' .cf-quiz-body', 'height:auto!important;max-height:none!important') + r('', 'max-height:calc(100dvh - 24px)!important') + r(' .popup-form-surface', 'max-height:calc(100dvh - 72px)!important') + '}' +
      // ответы вторым рядом под подписями шагов
      '@media (min-width:601px){' +
      r(SEL + ' .cf-progress-steps', 'margin-bottom:0!important') +
      r(SEL + ' .cf-progress-steps button', 'min-height:0!important') +
      r(' .cf-selection', 'margin:2px 0 20px!important;padding:0!important') +
      r(' .cf-selection dl', 'display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:6px 10px!important;align-items:start!important;margin:0!important') +
      r(' .cf-selection dt', 'display:none!important') +
      r(' .cf-selection dd', 'margin:0!important;padding:0!important;font:400 12px/1.4 Roboto,Arial,sans-serif!important;color:#141414!important;white-space:normal!important;overflow-wrap:anywhere;min-width:0') +
      r(' .cf-selection .cf-context-accent', 'display:block!important;max-width:100%;white-space:normal!important;overflow-wrap:anywhere') +
      r(' .cf-selection .cf-context-accent::after', 'content:none!important;display:none!important') +
      '}' +
      '@media (max-width:600px){' + r(' .cf-selection', 'display:none!important') + '}'
    );
  })();

  /* ---------- 4. галочка «Соглашаюсь на обработку данных» в окне брифа общей шапки (30.11.2026, n30-polomki) ----------
     На 178 страницах с общей шапкой окно #contact-dialog живёт в shadowRoot навигации, туда не дотягивается блок согласия
     из _lead.js (он ищет поля через document). Здесь та же галочка, но только внутри shadowRoot и только в #contact-dialog:
     по умолчанию отмечена; снята: кнопка отправки неактивна, отправка гасится в фазе перехвата, POST не уходит;
     отмечена: в заявку на /api/lead/ добавляется consent_pd:'да' и «Согласие ПДн: да» в начале комментария.
     Главная (окно в document) не меняется: там галочку ставит lead.js. Откат: убрать этот блок, вернуть ?v=5. */
  (function () {
    var POLICY = '/politika-confidencialnosti/', VAL = 'да', FIELD = 'Согласие ПДн', WIN = 30000;
    var state = true, okAt = 0, uid = 0, hooked = [];
    var S = ':host #cn-body #contact-dialog';
    addCss(
      S + ' .cc-consent{display:flex!important;align-items:flex-start;gap:8px;box-sizing:border-box;width:100%;max-width:100%;margin:10px 0 0!important;padding:0!important;' +
        'font-family:inherit!important;font-size:12px!important;line-height:1.35!important;font-weight:400!important;letter-spacing:0!important;text-transform:none!important;' +
        'text-align:left!important;color:inherit;cursor:pointer;grid-column:1/-1;flex:0 0 100%;order:9999}' +
      S + ' .cc-consent>span{opacity:.72}' +
      S + ' .cc-consent a{color:inherit!important;text-decoration:underline!important;text-underline-offset:2px}' +
      S + ' .cc-consent input[type=checkbox]{-webkit-appearance:none!important;appearance:none!important;display:inline-block!important;flex:none;box-sizing:border-box!important;' +
        'width:18px!important;height:18px!important;min-width:18px!important;margin:0!important;padding:0!important;border:1.5px solid #141414!important;border-radius:4px!important;' +
        'background-color:#fff!important;background-repeat:no-repeat!important;background-position:center!important;background-size:12px 12px!important;cursor:pointer;box-shadow:none!important;position:static!important;opacity:1!important}' +
      S + ' .cc-consent input[type=checkbox]:checked{background-image:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 12 12\'%3E%3Cpath d=\'M2 6.4 4.8 9 10 3.2\' fill=\'none\' stroke=\'%23141414\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/%3E%3C/svg%3E")!important}' +
      S + ' .cc-consent input[type=checkbox]:focus-visible{outline:2px solid #141414!important;outline-offset:2px}' +
      S + ' .cc-consent.cc-err>span{opacity:1;color:#d93025}' +
      S + ' .cc-consent.cc-err input[type=checkbox]{outline:2px solid #d93025!important;outline-offset:2px}' +
      // окно меряет высоту шагов по разметке шага 5 без галочки: резервируем её место в замере (зонд inert + aria-hidden)
      S + ' .cf-quiz-body[inert][aria-hidden="true"] #cf-quiz-form{padding-bottom:28px!important}'
    );
    function dialogOf(n) { return n && n.closest ? n.closest('#contact-dialog') : null; }
    function buttons(form) {
      var list = [].slice.call(form.querySelectorAll('button[type="submit"],button:not([type])'));
      if (form.id) {
        var ext = form.getRootNode().querySelectorAll('button[form="' + form.id + '"]');
        for (var i = 0; i < ext.length; i++) if (list.indexOf(ext[i]) < 0) list.push(ext[i]);
      }
      return list;
    }
    function apply(form) {
      var box = form && form.__fmCc; if (!box) return;
      buttons(form).forEach(function (b) {
        if (!box.checked) { b.disabled = true; b.setAttribute('data-fm-cc-off', '1'); b.setAttribute('aria-disabled', 'true'); }
        else if (b.hasAttribute('data-fm-cc-off')) {
          b.removeAttribute('data-fm-cc-off'); b.removeAttribute('aria-disabled');
          if (form.dataset.submitting !== 'true') b.disabled = false;
        }
      });
    }
    function later(form) { setTimeout(function () { apply(form); }, 0); }
    function only(el) { var n = 0, c = el.children; for (var i = 0; i < c.length; i++) if (!/^(STYLE|SCRIPT)$/.test(c[i].tagName)) n++; return n === 1; }
    function build(form) {
      var lab = document.createElement('label'), box = document.createElement('input'), sp = document.createElement('span'), a = document.createElement('a');
      lab.className = 'cc-consent'; lab.setAttribute('data-cc-consent', '1');
      box.type = 'checkbox'; box.checked = state; box.id = 'fm-cc-' + (++uid); box.setAttribute('aria-required', 'true');
      lab.htmlFor = box.id;
      a.href = POLICY; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'данных';
      sp.appendChild(document.createTextNode('Соглашаюсь на обработку ')); sp.appendChild(a);
      lab.appendChild(box); lab.appendChild(sp);
      box.addEventListener('change', function () { state = box.checked; lab.classList.remove('cc-err'); box.removeAttribute('aria-invalid'); apply(form); later(form); });
      form.__fmCc = box; form.__fmCcLab = lab;
      return lab;
    }
    function place(form) {
      var lab = build(form), btns = buttons(form), at = null;
      for (var i = 0; i < btns.length; i++) if (form.contains(btns[i])) { at = btns[i]; break; }
      if (at) { while (at.parentNode !== form && only(at.parentNode)) at = at.parentNode; at.parentNode.insertBefore(lab, at.nextSibling); }
      else form.appendChild(lab);
      apply(form);
    }
    function block(e, form) {
      e.preventDefault(); e.stopImmediatePropagation();
      var lab = form.__fmCcLab, box = form.__fmCc;
      if (lab) { lab.classList.remove('cc-err'); void lab.offsetWidth; lab.classList.add('cc-err'); }
      box.setAttribute('aria-invalid', 'true'); try { box.focus(); } catch (_e) {}
      apply(form);
    }
    function formOf(t) {
      if (!t) return null;
      if (t.tagName === 'FORM') return t;
      if (t.form) return t.form;
      return t.closest ? t.closest('form') : null;
    }
    function check(e, form) {
      if (!form || !form.__fmCc || !dialogOf(form)) return;
      if (!form.__fmCc.checked) block(e, form); else okAt = Date.now();
    }
    function hook(r) {
      if (hooked.indexOf(r) >= 0) return; hooked.push(r);
      r.addEventListener('submit', function (e) { check(e, e.target); }, true);
      r.addEventListener('click', function (e) {
        var b = e.target && e.target.closest ? e.target.closest('button') : null;
        if (!b || b.type === 'button' || b.type === 'reset') return;
        check(e, b.form || formOf(b));
      }, true);
      r.addEventListener('input', function (e) { var f = formOf(e.target); if (f && f.__fmCc) later(f); }, true);
      r.addEventListener('change', function (e) { var f = formOf(e.target); if (f && f.__fmCc) later(f); }, true);
    }
    function scan(r) {
      if (r === document) return;
      var forms = r.querySelectorAll('#contact-dialog form');
      if (!forms.length) return;
      hook(r);
      for (var i = 0; i < forms.length; i++) {
        var f = forms[i];
        if (f.__fmCc && f.__fmCc.isConnected) { apply(f); continue; }
        if (!f.querySelector('input[name="contact"],input[type="tel"]')) continue;
        if (f.closest('[inert][aria-hidden="true"]')) continue;
        place(f);
      }
    }
    API.consentScan = function () { roots.forEach(scan); };
    var origSweep = sweep;
    sweep = function () { origSweep(); try { roots.forEach(scan); } catch (_e) {} };
    // согласие в тело заявки (только сразу после отправки с отмеченной галочкой из этого окна)
    var nf = window.fetch;
    if (typeof nf === 'function') {
      window.fetch = function (u, o) {
        try {
          if (okAt && Date.now() - okAt < WIN && o && String(o.method || '').toUpperCase() === 'POST' && typeof o.body === 'string') {
            var t = new URL((u && u.url) || u, location.href);
            if (t.origin === location.origin && /^\/api\/lead\/?$/.test(t.pathname)) {
              var d = JSON.parse(o.body);
              if (d && typeof d === 'object' && !Array.isArray(d) && d.kind !== 'visit_code' && !d.consent_pd) {
                d.consent_pd = VAL; d.comment = FIELD + ': ' + VAL + (d.comment ? ' · ' + d.comment : '');
                o = Object.assign({}, o, { body: JSON.stringify(d) }); okAt = 0;
              }
            }
          }
        } catch (_e) {}
        return nf.apply(this, [u, o].concat([].slice.call(arguments, 2)));
      };
    }
  })();

  /* === п.5 бриф: одна высота окна на всех 5 шагах (30.11.2026) === */
  // Шаги 1-4 = четыре варианта ответа: тело шага 412 px на ПК, на телефоне 380 px; до 700 px панель с кнопкой 70 px.
  // Шаг 5 (контакты) короче: держим тело шага не ниже шагов 1-4, окно не прыгает.
  // Запас уходит над блоком «Телефон / Telegram / Max»: поле, галочка и кнопка «Получить расчёт» стоят вместе внизу, как варианты на шагах 1-4; на телефоне с клавиатурой кнопка остаётся сразу под полем.
  // Если число вариантов на шагах 1-4 изменится, пересчитать 412, 482, 380 и 450 (замер: tools/steps.py задачи n30-brif-kviz).
  (function () {
    var P = [':host #cn-body #contact-dialog.cf-cost-quiz:not(.cf-success)', 'html body #contact-dialog.cf-cost-quiz:not(.cf-success)'];
    function r(tail, body) { return P.map(function (p) { return p + tail; }).join(',') + '{' + body + '}'; }
    addCss(
      r(' .cf-quiz-body', 'display:flex!important;flex-direction:column!important;box-sizing:border-box!important') +
      r(' .cf-quiz-body>#cf-quiz-form', 'margin-top:auto!important') +
      '@media (min-width:601px){' + r(' .cf-quiz-body', 'min-height:412px!important') + '}' +
      // до 700 px у шага 5 кнопка внутри формы (панель с кнопкой скрыта): тело шага 5 = тело шагов 1-4 + 70 px панели
      '@media (min-width:601px) and (max-width:700px){' + r(' .cf-quiz-body:has(#cf-quiz-form)', 'min-height:482px!important') + '}' +
      '@media (max-width:600px){' + r(' .cf-quiz-body:not(:has(#cf-quiz-form))', 'min-height:380px!important') + r(' .cf-quiz-body:has(#cf-quiz-form)', 'min-height:450px!important') + '}'
    );
  })();

  /* === сводка ответов шага 5, вариант 1 «Плашки», выбран Машей (30.11.2026) === */
  (function () {
    var P = [':host #cn-body #contact-dialog.cf-cost-quiz:not(.cf-success)', 'html body #contact-dialog.cf-cost-quiz:not(.cf-success)'];
    function r(tail, body) { return P.map(function (p) { return p + tail; }).join(',') + '{' + body + '}'; }
    var S = ' .cf-quiz-body .cf-selection';
    addCss(
      // общее: сбрасываем ряд «ответы под подписями шагов», подпись «Когда» показываем как «Дата», как в прогресс-баре
      r(S, 'display:block!important;margin:16px 0 0!important;padding:0!important') +
      r(S + ' dl', 'display:grid!important;margin:0!important;padding:0!important;gap:0!important') +
      r(S + ' dl>div', 'margin:0!important;padding:0!important;min-width:0') +
      r(S + ' dt', 'display:block!important;margin:0!important;padding:0!important;white-space:normal!important') +
      r(S + ' dl>div:nth-child(3) dt', 'font-size:0!important') +
      r(S + ' dl>div:nth-child(3) dt::before', 'content:"Дата"') +
      r(S + ' dd', 'margin:0!important;padding:0!important;white-space:normal!important;overflow-wrap:anywhere;min-width:0') +
      r(S + ' .cf-context-accent', 'display:inline!important;background:none!important;padding:0!important;border:0!important;color:inherit!important;font:inherit!important;white-space:normal!important') +
      r(S + ' .cf-context-accent::after', 'content:none!important;display:none!important') +
      // телефон: сводка сразу под шагами, чтобы влезть в высоту шагов 1-4
      '@media (max-width:600px){' + r(' .cf-quiz-body:has(.cf-selection) .cf-progress-steps', 'margin-bottom:12px!important') + r(S, 'margin-top:0!important') + '}' +
      r(S + ' dl', 'grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px!important') +
      r(S + ' dl>div', 'background:#fff!important;border:1px solid #e6e4de!important;border-radius:14px!important;padding:9px 14px 10px!important') +
      r(S + ' dt', 'font:400 12px/1.3 Roboto,Arial,sans-serif!important;color:#7a7a7a!important;letter-spacing:0!important;text-transform:none!important') + r(S + ' dl>div:nth-child(3) dt::before', 'font:400 12px/1.3 Roboto,Arial,sans-serif!important;color:#7a7a7a!important') +
      r(S + ' dd', 'font:500 15px/1.3 Roboto,Arial,sans-serif!important;color:#141414!important;margin-top:2px!important') +
      '@media (max-width:600px){' + r(S + ' dl', 'gap:6px!important') + r(S + ' dl>div', 'padding:6px 10px 7px!important;border-radius:12px!important') + r(S + ' dt', 'font-size:11px!important;line-height:1.25!important') + r(S + ' dl>div:nth-child(3) dt::before', 'font-size:11px!important') + r(S + ' dd', 'font-size:13px!important;line-height:1.25!important;margin-top:1px!important') + '}' +
      '@media (max-width:375px){' + r(S + ' dl>div', 'padding:5px 8px 6px!important') + r(S + ' dd', 'font-size:12px!important') + '}' +
      ''
    );
  })();

  /* === бриф: поле телефона без надписи, маска видна сразу, флажок по центру (30.11.2026, n30-brif-variant1) ===
     В окне #contact-dialog (бриф, «Перезвоним», каталог) у полей Телефон и Max прячем плавающую подпись «Номер телефона»,
     вместо неё серая маска +7 (___) ___-__-__; отступы сверху и снизу равные, флажок и текст по центру строки.
     Подпись остаётся для экранных дикторов в aria-label. Откат: убрать этот блок и строку bare() в decorate. */
  addCss(
    '#contact-dialog input[data-fm-bare]~.cf-floating-label,#contact-dialog input[data-fm-bare]+.cf-floating-label{display:none!important}' +
    '#contact-dialog input[data-fm-bare]::placeholder{color:#9a9a9a!important;opacity:1!important;letter-spacing:0!important}'
  );
  // ошибка «Введите номер полностью» в брифе: строкой под полем в потоке, а не плашкой поверх галочки согласия;
  // место берётся из запаса над выбором канала (margin-top:auto у формы), высота окна не меняется
  (function () {
    var P = [':host #cn-body #contact-dialog.cf-cost-quiz', 'html body #contact-dialog.cf-cost-quiz'];
    var sel = P.map(function (p) { return p + ' .cf-quiz-contact-field #cf-error'; }).join(',');
    addCss(sel + '{position:static!important;inset:auto!important;transform:none!important;display:block;width:auto!important;height:auto!important;min-height:0!important;margin:6px 0 0 20px!important;padding:0!important;' +
      'background:none!important;border:0!important;box-shadow:none!important;border-radius:0!important;font:400 13px/1.3 Roboto,Arial,sans-serif!important;color:#c5221f!important;white-space:normal!important}' +
      P.map(function (p) { return p + ' .cf-quiz-contact-field #cf-error:empty'; }).join(',') + '{display:none!important}' +
      '');
    // одна высота и с ошибкой: тело шага выше на строку ошибки (ПК 412 → 432, телефон 380/450 → 386/456; база: п.5 бриф n30-brif-kviz)
    var Q = [':host #cn-body #contact-dialog.cf-cost-quiz:not(.cf-success)', 'html body #contact-dialog.cf-cost-quiz:not(.cf-success)'];
    function r(tail, body) { return Q.map(function (p) { return p + tail; }).join(',') + '{' + body + '}'; }
    addCss(
      '@media (min-width:601px){' + r(' .cf-quiz-body', 'min-height:432px!important') + '}' +
      '@media (min-width:601px) and (max-width:700px){' + r(' .cf-quiz-body:has(#cf-quiz-form)', 'min-height:502px!important') + '}' +
      '@media (max-width:600px){' + r(' .cf-quiz-body:not(:has(#cf-quiz-form))', 'min-height:386px!important') + r(' .cf-quiz-body:has(#cf-quiz-form)', 'min-height:456px!important') + '}'
    );
  })();

  /* === маска-шаблон и бриф крупнее (01.12.2026, n01-maska-krupnee) === */ /*n01-maska-krupnee*/
  /* 1) В любом поле телефона виден весь номер: введённое + серый остаток шаблона «+7 (___) ___-__-__».
     Серый остаток рисуется отдельным слоем поверх поля, значение поля не меняется (отправка в amoCRM как раньше).
     Пустое поле с подсказкой показывает шаблон целиком. Канал Telegram и чужой формат: слоя нет.
     2) Окно брифа «Рассчитаем стоимость» (#contact-dialog.cf-cost-quiz) крупнее в 1,15 раза: всё содержимое через zoom,
     ширина окна на ПК 560 → 644 px, не шире экрана минус 24 px; на телефоне лист во всю ширину, текст и поля крупнее.
     Откат: python3 patch_formy.py unapply. */
  var TPL = '+7 (___) ___-__-__', ghostEls = [], ghostQ = [], ghostRaf = 0;
  function fitsTpl(v) {
    if (v.length >= TPL.length) return false;
    for (var i = 0; i < v.length; i++) { var t = TPL.charAt(i); if (t === '_' ? !/\d/.test(v.charAt(i)) : v.charAt(i) !== t) return false; }
    return true;
  }
  // во сколько раз элемент увеличен на экране (zoom окна): по факту отрисовки, без надежды на поведение конкретного браузера
  function zoomOf(el) { var w = el.offsetWidth, r = el.getBoundingClientRect().width; return w > 0 && r > 0 ? r / w : 1; }
  function ghost(el) {
    if (!el || !el.isConnected || !el.parentNode) return;
    if (!el.__fmGh && kindOf(el) === 'phone' && !near(el)) return;
    unpre(el);
    var k = kindOf(el), v = el.value || '', rest = '', g = el.__fmGh;
    var cs = k === 'phone' ? getComputedStyle(el) : null;
    if (cs && cs.display !== 'none' && cs.visibility !== 'hidden' && el.getClientRects().length) {
      if (!v) rest = (el.getAttribute('placeholder') || '').trim() ? TPL : '';
      else if (fitsTpl(v)) rest = TPL.slice(v.length);
    }
    if (!rest) { el.removeAttribute('data-fm-gh'); if (g) { g.style.setProperty('display', 'none', 'important'); g.textContent = ''; } return; }
    if (v) el.removeAttribute('data-fm-gh'); else el.setAttribute('data-fm-gh', '1');   // своя подсказка поля прячется, только пока слой рисует шаблон в пустом поле
    if (!g || !g.isConnected || g.parentNode !== el.parentNode) {
      if (g && g.parentNode) g.parentNode.removeChild(g);
      g = document.createElement('span'); g.className = 'fm-gh'; g.setAttribute('aria-hidden', 'true');
      el.parentNode.appendChild(g); el.__fmGh = g;
      if (ghostEls.indexOf(el) < 0) ghostEls.push(el);
    }
    ['fontFamily', 'fontSize', 'fontWeight', 'fontStyle', 'letterSpacing', 'wordSpacing', 'fontVariantNumeric', 'textTransform', 'fontStretch'].forEach(function (p) { g.style.setProperty(p.replace(/[A-Z]/g, function (c) { return '-' + c.toLowerCase(); }), cs[p], 'important'); });
    g.style.setProperty('color', cs.color, 'important'); /*n01-maska-chernaya*/
    var n = function (p) { return parseFloat(cs[p]) || 0; };
    var pl = n('paddingLeft') + n('borderLeftWidth') + n('textIndent'), pt = n('paddingTop') + n('borderTopWidth');
    var w = el.clientWidth - n('paddingLeft') - n('paddingRight'), h = el.clientHeight - n('paddingTop') - n('paddingBottom');
    var zi = parseInt(cs.zIndex, 10);
    g.style.setProperty('z-index', isNaN(zi) ? 'auto' : String(zi + 1), 'important');
    g.style.setProperty('display', 'flex', 'important');
    g.style.setProperty('left', (el.offsetLeft + pl) + 'px', 'important');
    g.style.setProperty('top', (el.offsetTop + pt) + 'px', 'important');
    g.style.setProperty('width', Math.max(0, w) + 'px', 'important');
    g.style.setProperty('height', Math.max(0, h) + 'px', 'important');
    g.textContent = '';
    var i = document.createElement('i'); i.textContent = v; g.appendChild(i); g.appendChild(document.createTextNode(rest));
    // сверка по экрану: слой ровно над текстом поля (свой блок позиционирования, zoom, трансформации)
    var er = el.getBoundingClientRect(), gr = g.getBoundingClientRect(), z = zoomOf(el) || 1;
    var dx = (er.left + pl * z) - gr.left, dy = (er.top + pt * z) - gr.top;
    if (Math.abs(dx) > 0.5) g.style.setProperty('left', (el.offsetLeft + pl + dx / z) + 'px', 'important');
    if (Math.abs(dy) > 0.5) g.style.setProperty('top', (el.offsetTop + pt + dy / z) + 'px', 'important');
  }
  function ghostLater(el) {
    if (ghostQ.indexOf(el) < 0) ghostQ.push(el);
    if (ghostRaf) return;
    ghostRaf = (window.requestAnimationFrame || setTimeout)(function () { ghostRaf = 0; var q = ghostQ; ghostQ = []; q.forEach(function (x) { try { ghost(x); } catch (e) {} }); });
  }
  API.ghost = ghost;
  function ghostAll() { ghostEls = ghostEls.filter(function (x) { return x.isConnected; }); ghostEls.forEach(ghostLater); }
  // значение могли поставить без события (автозаполнение, черновик формы, сброс): лёгкая сверка раз в 400 мс
  setInterval(function () { ghostEls.forEach(function (x) { if (x.isConnected && x.__fmGv !== x.value) { x.__fmGv = x.value; ghostLater(x); } }); }, 400);
  window.addEventListener('resize', ghostAll);
  ['input', 'focusin', 'focusout', 'change', 'paste', 'cut', 'keyup'].forEach(function (ev) {
    window.addEventListener(ev, function (e) { var el = target(e); if (el && el.nodeName === 'INPUT' && (el.__fmGh || kindOf(el) === 'phone')) { touch(el); ghostLater(el); setTimeout(function () { ghostLater(el); }, 0); } }, false);
  });
  window.addEventListener('click', function () { setTimeout(ghostAll, 0); }, true);   // смена канала, шаг брифа
  addCss(
    '.fm-gh{position:absolute!important;pointer-events:none!important;align-items:center!important;justify-content:flex-start!important;white-space:pre!important;overflow:hidden!important;color:#a3a3a3!important;' +
    'margin:0!important;padding:0!important;border:0!important;background:none!important;line-height:normal!important;text-align:left!important;box-sizing:border-box!important;transform:none!important;opacity:1!important}' +
    '.fm-gh i{font-style:normal!important;color:transparent!important}' +
    'input[data-fm-gh]:is(#fm-gh-x,[data-fm-gh]):is(#fm-gh-y,[data-fm-gh])::placeholder{color:transparent!important;opacity:0!important}' +
    'input[data-fm-b]:is(#fm-b-x,[data-fm-b])::placeholder{color:inherit!important;opacity:1!important}' +
    'input.t-input-phonemask,.t-input-phonemask__select,.t-input-phonemask__select-code{font-weight:700!important}input.t-input-phonemask::placeholder{color:inherit!important;opacity:1!important}' /*n01-maska-chernaya*/
  );

  /* бриф ×1,15. Высоту тела шага окно считает по замеру экрана (уже с zoom) и пишет в px: делим обратно на zoom */
  (function () {
    var D = [':host #cn-body #contact-dialog.cf-cost-quiz', 'html body #contact-dialog.cf-cost-quiz'];
    function r(tail, body) { return D.map(function (p) { return p + tail; }).join(',') + '{' + body + '}'; }
    addCss(
      r(' .cf-content', 'zoom:1.15') + r(' .cf-close', 'zoom:1.15') +
      '@media (min-width:701px){' + r('', 'width:min(644px,calc(100vw - 24px))!important;max-width:min(644px,calc(100vw - 24px))!important') + '}'
    );
    function fixH(b) {
      var h = b.style.height;
      if (!h || h === b.__fmH || !/px$/.test(h)) return;
      var z = zoomOf(b), px = parseFloat(h);
      if (!(px > 0) || Math.abs(z - 1) < 0.01) { b.__fmH = h; return; }
      var nh = (px / z).toFixed(2) + 'px'; b.__fmH = nh; b.style.height = nh;
    }
    function watch() {
      roots.forEach(function (rt) {
        var ds = rt.querySelectorAll ? rt.querySelectorAll('#contact-dialog') : [];
        for (var i = 0; i < ds.length; i++) {
          var d = ds[i]; if (d.__fmHObs) continue;
          d.__fmHObs = new MutationObserver(function (ms) {
            for (var j = 0; j < ms.length; j++) { var t = ms[j].target; if (t.classList && t.classList.contains('cf-quiz-body')) fixH(t); }
          });
          d.__fmHObs.observe(d, { attributes: true, attributeFilter: ['style'], subtree: true });
          var bs = d.querySelectorAll('.cf-quiz-body'); for (var q = 0; q < bs.length; q++) fixH(bs[q]);
        }
      });
    }
    // формы Тильды: своя маска с флажком страны, подсказка «(000) 000-00-00» → «(___) ___-__-__»
    function tilda() {
      roots.forEach(function (rt) {
        var l = rt.querySelectorAll ? rt.querySelectorAll('input.t-input-phonemask') : [];
        for (var i = 0; i < l.length; i++) if (/^\(0{3}\) 0{3}-0{2}-0{2}$/.test(l[i].getAttribute('placeholder') || '')) l[i].setAttribute('placeholder', '(___) ___-__-__');
      });
    }
    API.watchBrief = watch;
    setInterval(tilda, 1000); tilda();
    setInterval(watch, 1000); watch();
  })();
  scanRoots();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { scanRoots(); sweep(); });
  window.addEventListener('load', function () { scanRoots(); sweep(); });
  setTimeout(function () { scanRoots(); sweep(); }, 1500);
})();
