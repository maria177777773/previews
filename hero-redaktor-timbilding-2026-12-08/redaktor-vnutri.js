/* Редактор первого экрана: работает ВНУТРИ копии страницы /timbilding/.
   Живой сайт не трогает: правки только в этой копии и в localStorage браузера. */
(function () {
  'use strict';
  var LS_KEY = 'hero-redaktor-timbilding-20261208';
  var KNOWN = [ // [селектор, подпись] от частного к общему
    ['.topline .utility-nav', 'Верхнее меню (Видео, Блог, Акции)'],
    ['.topline .utility-contacts', 'Город, телефон и часы работы'],
    ['.topline', 'Верхняя полоса шапки'],
    ['.primary-line .brand', 'Логотип «Каталист»'],
    ['.primary-line .search-toggle', 'Кнопка поиска'],
    ['.primary-line .mv-ib-tg', 'Кнопка Telegram'],
    ['.primary-line .mv-ib-max', 'Кнопка Max'],
    ['.primary-line .cta', 'Кнопка «Заказать звонок»'],
    ['.primary-line .mobile-trigger', 'Кнопка меню (бургер)'],
    ['.primary-line > nav', 'Главное меню (Тимбилдинг, Корпоративы…)'],
    ['.primary-line', 'Строка меню (капсула)'],
    ['.header-proto', 'Вся шапка сайта'],
    ['.crumbs', 'Хлебные крошки «Главная → Каталог»'],
    ['.chero h1', 'Заголовок «Тимбилдинг в Москве…»'],
    ['.chero p', 'Подзаголовок под заголовком'],
    ['.chero .chero-kp', 'Кнопка «Получить КП»'],
    ['.chero', 'Чёрный блок hero целиком'],
    ['.ktl-ab .answer-q', 'Вопрос «Какой тимбилдинг выбрать»'],
    ['.ktl-ab .answer', 'Серая плашка с ответом'],
    ['.ktl-ab', 'Вопрос и ответ вместе'],
    ['.cfil .chip', function (el) { return 'Плашка-фильтр «' + (el.textContent || '').replace(/\s+/g, ' ').trim().replace(/\s*\d+$/, '') + '»'; }],
    ['.cfil', 'Ряд плашек-фильтров'],
    ['a.chat', 'Плашка «Чат · менеджер»'],
    ['#cw-host', 'Круглая кнопка «Задать вопрос»']
  ];
  var store = { desktop: {}, mobile: {} }, memOnly = false;
  try { var raw = localStorage.getItem(LS_KEY); if (raw) { var o = JSON.parse(raw); store.desktop = o.desktop || {}; store.mobile = o.mobile || {}; } } catch (e) { memOnly = true; }
  var device = window.innerWidth < 700 ? 'mobile' : 'desktop';
  var undo = [], hoverEl = null, selEl = null, selKey = null, drag = null, ui = null;

  function save() { try { localStorage.setItem(LS_KEY, JSON.stringify(store)); } catch (e) { } if (window.parent && window.parent !== window && window.parent.hrChanged) { try { window.parent.hrChanged(); } catch (e) { } } }
  function cur() { return store[device]; }
  function snap() { undo.push(JSON.stringify(store)); if (undo.length > 40) undo.shift(); }
  function doUndo() { if (!undo.length) return false; store = JSON.parse(undo.pop()); save(); applyAll(true); return true; }

  /* ---------- поиск элементов и ключи ---------- */
  function rootOf(el) { var r = el.getRootNode(); return r === document ? document : r; }
  function rootId(el) { var r = el.getRootNode(); return r === document ? '' : (r.host && r.host.id) || ''; }
  function resolveRoot(rid) { if (!rid) return document; var h = document.getElementById(rid); return h && h.shadowRoot; }
  function knownFor(el) {
    var root = rootOf(el);
    for (var i = 0; i < KNOWN.length; i++) { try { if (el.matches(KNOWN[i][0])) return { i: i, idx: Array.prototype.indexOf.call(root.querySelectorAll(KNOWN[i][0]), el) }; } catch (e) { } }
    return null;
  }
  function idxPath(el) { var a = [], n = el; while (true) { var p = n.parentNode; if (!p || p.nodeType === 9) break; a.unshift(Array.prototype.indexOf.call(p.children, n)); if (p.nodeType === 11) break; n = p; } return a; }
  function cssPath(el) { var a = [], n = el; while (n && n.nodeType === 1) { var s = n.tagName.toLowerCase(); if (n.id) { a.unshift(s + '#' + n.id); break; } var c = (typeof n.className === 'string' ? n.className : '').trim().split(/\s+/)[0]; if (c) s += '.' + c; a.unshift(s); n = n.parentNode; } return a.join(' > '); }
  function labelFor(el, k) {
    if (k) { var L = KNOWN[k.i][1]; return typeof L === 'function' ? L(el) : L; }
    var t = (el.textContent || el.getAttribute('aria-label') || el.getAttribute('alt') || '').replace(/\s+/g, ' ').trim().slice(0, 40);
    return 'Элемент ' + el.tagName.toLowerCase() + (t ? ' «' + t + '»' : '');
  }
  function keyFor(el) {
    var k = knownFor(el), rid = rootId(el);
    if (k) return { key: 'k|' + rid + '|' + k.i + '|' + k.idx, label: labelFor(el, k), sel: KNOWN[k.i][0] + (k.idx > 0 ? ' (№' + (k.idx + 1) + ')' : '') };
    return { key: 'p|' + rid + '|' + idxPath(el).join(','), label: labelFor(el, null), sel: cssPath(el) };
  }
  function resolveKey(key) {
    var p = key.split('|'), root = resolveRoot(p[1]); if (!root) return null;
    if (p[0] === 'k') { var list = root.querySelectorAll(KNOWN[+p[2]][0]); return list[+p[3]] || null; }
    var arr = p[2] === '' ? [] : p[2].split(',').map(Number), node = root === document ? document.documentElement : root;
    for (var i = 0; i < arr.length; i++) { node = node.children[arr[i]]; if (!node) return null; }
    return node && node.nodeType === 1 ? node : null;
  }

  /* ---------- применение правок ---------- */
  function setStyle(el, e) {
    if (e.del) { if (el.style.getPropertyValue('display') !== 'none' || el.style.getPropertyPriority('display') !== 'important') el.style.setProperty('display', 'none', 'important'); }
    else if (el.hasAttribute('data-hr-del')) el.style.removeProperty('display');
    if (e.del) el.setAttribute('data-hr-del', '1'); else el.removeAttribute('data-hr-del');
    var t = (e.dx || e.dy) ? e.dx + 'px ' + e.dy + 'px' : '';
    if (t) { if (el.style.getPropertyValue('translate') !== t) el.style.setProperty('translate', t, 'important'); }
    else if (el.style.getPropertyValue('translate')) el.style.removeProperty('translate');
  }
  var applied = {}; // key -> el, чтобы при смене устройства снять чужие правки
  function applyAll(force) {
    if (drag) return;
    var c = cur(), seen = {};
    Object.keys(c).forEach(function (k) { var el = resolveKey(k); if (el) { seen[k] = 1; setStyle(el, c[k]); applied[k] = el; } });
    Object.keys(applied).forEach(function (k) { if (!seen[k] && applied[k]) { var el = applied[k]; el.removeAttribute('data-hr-del'); el.style.removeProperty('display'); el.style.removeProperty('translate'); delete applied[k]; } });
  }
  function entry(k, meta) { var c = cur(); if (!c[k]) c[k] = { dx: 0, dy: 0, del: false, label: meta.label, sel: meta.sel }; return c[k]; }
  function cleanup(k) { var c = cur(); if (c[k] && !c[k].del && !c[k].dx && !c[k].dy) delete c[k]; }

  /* ---------- выбор элемента под курсором ---------- */
  var zoneBottom = null;
  function zoneLimit() { var g = document.querySelector('.cgrid'); if (!g) return 1e9; return g.getBoundingClientRect().top + window.scrollY; }
  function pathEls(e) { var p = e.composedPath ? e.composedPath() : []; return p.filter(function (n) { return n && n.nodeType === 1; }); }
  function inUi(path) { return path.some(function (n) { return n.id === 'hr-ui'; }); }
  function pick(e) {
    var path = pathEls(e); if (!path.length || inUi(path)) return null;
    var i, el;
    for (i = 0; i < path.length; i++) { el = path[i]; if (el === document.documentElement || el === document.body) break; if (knownFor(el)) return el; }
    var lim = zoneLimit();
    for (i = 0; i < path.length; i++) {
      el = path[i]; if (el === document.documentElement || el === document.body) break;
      var cs = getComputedStyle(el); if (cs.display === 'inline' || cs.display === 'contents') continue;
      var r = el.getBoundingClientRect(); if (r.width < 4 || r.height < 4 || r.height > 700) continue;
      if (el.querySelector && el.querySelector('.cgrid')) continue;
      if (cs.position !== 'fixed' && r.top + window.scrollY > lim) continue;
      return el;
    }
    return null;
  }

  /* ---------- оверлей ---------- */
  function buildUi() {
    var st = document.createElement('style'); st.id = 'hr-style';
    st.textContent = '#hr-ui{position:fixed;left:0;top:0;width:0;height:0;z-index:2147483647;font:700 15px/1.2 Roboto,Arial,sans-serif}' +
      '#hr-ui *{box-sizing:border-box}' +
      '.hr-hover,.hr-box{position:fixed;pointer-events:none;display:none;border-radius:4px}' +
      '.hr-hover{outline:2px dashed #0a84ff;outline-offset:1px;background:rgba(10,132,255,.06)}' +
      '.hr-box{outline:3px solid #ff3b30;outline-offset:1px;background:rgba(255,59,48,.07)}' +
      '.hr-bar{position:fixed;display:none;width:252px;background:#111;color:#fff;border-radius:12px;padding:8px;box-shadow:0 8px 24px rgba(0,0,0,.35);pointer-events:auto}' +
      '.hr-lab{font-weight:500;font-size:13px;line-height:1.25;margin:0 2px 8px;max-height:34px;overflow:hidden}' +
      '.hr-row{display:flex;gap:8px}' +
      '.hr-row button{flex:1 1 0;height:44px;border:0;border-radius:10px;font:700 15px/1 Roboto,Arial,sans-serif;cursor:pointer;color:#fff}' +
      '.hr-del{background:#ff3b30}.hr-del:hover{background:#ff5247}.hr-back{background:#3a3a3c}.hr-back:hover{background:#4a4a4d}' +
      'html.hr-drag,html.hr-drag *{cursor:grabbing!important;user-select:none!important}' +
      'html.hr-on body *{-webkit-user-drag:none}';
    document.head.appendChild(st);
    ui = document.createElement('div'); ui.id = 'hr-ui';
    ui.innerHTML = '<div class="hr-hover"></div><div class="hr-box"></div><div class="hr-bar"><div class="hr-lab"></div><div class="hr-row"><button type="button" class="hr-del">Удалить</button><button type="button" class="hr-back">На место</button></div></div>';
    document.documentElement.appendChild(ui);
    ui.querySelector('.hr-del').addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); delSel(); });
    ui.querySelector('.hr-back').addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); backSel(); });
    document.documentElement.classList.add('hr-on');
  }
  function place(box, el) {
    if (!el || !el.isConnected) { box.style.display = 'none'; return null; }
    var r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1 || getComputedStyle(el).display === 'none') { box.style.display = 'none'; return null; }
    box.style.display = 'block'; box.style.left = r.left + 'px'; box.style.top = r.top + 'px'; box.style.width = r.width + 'px'; box.style.height = r.height + 'px'; return r;
  }
  function frame() {
    if (!ui) return requestAnimationFrame(frame);
    place(ui.querySelector('.hr-hover'), (hoverEl && hoverEl !== selEl) ? hoverEl : null);
    var r = place(ui.querySelector('.hr-box'), selEl), bar = ui.querySelector('.hr-bar');
    if (r) {
      var vw = document.documentElement.clientWidth, vh = document.documentElement.clientHeight, bh = 100, bw = 252;
      var y = r.top - bh - 6; if (y < 4) y = r.bottom + 6; if (y + bh > vh - 4) y = Math.max(4, Math.min(r.top + 8, vh - bh - 4));
      var x = Math.max(4, Math.min(r.left, vw - bw - 4));
      bar.style.display = 'block'; bar.style.left = x + 'px'; bar.style.top = y + 'px';
    } else bar.style.display = 'none';
    requestAnimationFrame(frame);
  }
  function select(el) {
    selEl = el; if (!el) { selKey = null; return; }
    var m = keyFor(el); selKey = m; ui.querySelector('.hr-lab').textContent = m.label;
  }

  /* ---------- действия ---------- */
  function delSel() { if (!selEl) return; var m = keyFor(selEl); snap(); entry(m.key, m).del = true; save(); applyAll(); select(null); notify(); }
  function backSel() { if (!selEl) return; var m = keyFor(selEl), c = cur(); if (c[m.key]) { snap(); c[m.key].dx = 0; c[m.key].dy = 0; cleanup(m.key); save(); applyAll(); } }
  function notify() { if (window.parent && window.parent !== window && window.parent.hrChanged) { try { window.parent.hrChanged(); } catch (e) { } } }

  /* ---------- события (самыми первыми, чтобы глушить клики сайта) ---------- */
  function blockClick(e) {
    var p = pathEls(e); if (inUi(p)) return;
    e.preventDefault(); e.stopImmediatePropagation();
  }
  ['click', 'auxclick', 'dblclick', 'submit'].forEach(function (t) { window.addEventListener(t, blockClick, true); });
  window.addEventListener('dragstart', function (e) { e.preventDefault(); }, true);
  window.addEventListener('pointerdown', function (e) {
    var p = pathEls(e); if (inUi(p)) return;
    if (e.button !== 0) return;
    e.preventDefault(); e.stopImmediatePropagation(); try { window.focus(); } catch (x) { }
    var el = pick(e);
    if (!el) { select(null); return; }
    select(el);
    var m = keyFor(el), c = cur();
    drag = { el: el, m: m, x0: e.clientX, y0: e.clientY, bx: c[m.key] ? c[m.key].dx : 0, by: c[m.key] ? c[m.key].dy : 0, moved: false, snapped: false };
  }, true);
  window.addEventListener('pointermove', function (e) {
    if (drag) {
      var dx = e.clientX - drag.x0, dy = e.clientY - drag.y0;
      if (!drag.moved && Math.abs(dx) < 3 && Math.abs(dy) < 3) return;
      if (!drag.snapped) { snap(); drag.snapped = true; document.documentElement.classList.add('hr-drag'); }
      drag.moved = true; e.preventDefault();
      var en = entry(drag.m.key, drag.m); en.dx = Math.round(drag.bx + dx); en.dy = Math.round(drag.by + dy);
      drag.el.style.setProperty('translate', en.dx + 'px ' + en.dy + 'px', 'important');
      return;
    }
    var p = pathEls(e); if (inUi(p)) return;
    hoverEl = pick(e);
  }, true);
  function endDrag() {
    if (!drag) return;
    document.documentElement.classList.remove('hr-drag');
    var k = drag.m.key; if (!drag.moved && !cur()[k]) { /* просто выбрали */ } else cleanup(k);
    drag = null; save(); notify();
  }
  window.addEventListener('pointerup', endDrag, true);
  window.addEventListener('pointercancel', endDrag, true);
  window.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && (e.key === 'z' || e.key === 'я')) { e.preventDefault(); doUndo(); return; }
    if (e.key === 'Escape') { select(null); return; }
    if (!selEl) return;
    if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); delSel(); return; }
    var st = e.shiftKey ? 10 : 1, d = { ArrowLeft: [-st, 0], ArrowRight: [st, 0], ArrowUp: [0, -st], ArrowDown: [0, st] }[e.key];
    if (d) { e.preventDefault(); snap(); var m = keyFor(selEl), en = entry(m.key, m); en.dx += d[0]; en.dy += d[1]; cleanup(m.key); save(); applyAll(); }
  }, true);
  document.addEventListener('DOMContentLoaded', function () { buildUi(); requestAnimationFrame(frame); applyAll(); });
  setInterval(function () { applyAll(); }, 900);
  // без всплывающих окон сайта (форма, чат) во время правки
  try { HTMLDialogElement.prototype.showModal = function () { }; HTMLDialogElement.prototype.show = function () { }; } catch (e) { }

  /* ---------- API для внешней панели ---------- */
  function names(dev) { return dev === 'mobile' ? 'Телефон (ширина 390)' : 'Компьютер (ширина 1440)'; }
  window.HR = {
    setDevice: function (d) { device = d; select(null); undo.length = 0; applyAll(true); },
    device: function () { return device; },
    counts: function () { var c = cur(), n = 0, del = 0; Object.keys(c).forEach(function (k) { n++; if (c[k].del) del++; }); return { edits: n, deleted: del, undo: undo.length }; },
    restoreDeleted: function () { snap(); var c = cur(); Object.keys(c).forEach(function (k) { c[k].del = false; cleanup(k); }); save(); applyAll(true); },
    resetAll: function () { snap(); store = { desktop: {}, mobile: {} }; save(); applyAll(true); select(null); },
    undo: doUndo,
    exportText: function () {
      var out = ['Правки первого экрана страницы /timbilding/ (элемент → что сделать)'], total = 0;
      ['desktop', 'mobile'].forEach(function (d) {
        var c = store[d], ks = Object.keys(c).filter(function (k) { return c[k].del || c[k].dx || c[k].dy; });
        if (!ks.length) return;
        out.push('', names(d) + ':');
        ks.forEach(function (k) {
          var e = c[k], what;
          if (e.del) what = 'удалён';
          else { var a = []; if (e.dx) a.push((e.dx > 0 ? 'вправо ' : 'влево ') + Math.abs(e.dx) + ' px'); if (e.dy) a.push((e.dy > 0 ? 'вниз ' : 'вверх ') + Math.abs(e.dy) + ' px'); what = 'сдвиг ' + a.join(', '); }
          if (e.del && (e.dx || e.dy)) what += ' (до этого сдвигал: ' + e.dx + ', ' + e.dy + ' px)';
          total++; out.push(total + '. ' + e.label + ' → ' + what + '   [' + e.sel + ']');
        });
      });
      if (!total) return 'Правок нет: первый экран оставляем как есть.';
      return out.join('\n');
    },
    total: function () { var t = 0; ['desktop', 'mobile'].forEach(function (d) { Object.keys(store[d]).forEach(function (k) { var e = store[d][k]; if (e.del || e.dx || e.dy) t++; }); }); return t; },
    memOnly: memOnly
  };
})();
