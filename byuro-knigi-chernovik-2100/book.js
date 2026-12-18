/* Бюро авторской книги: общий модуль демо.
   Byuro.init({key, defaults})   состояние {author,title,subtitle,cover}, localStorage
   Byuro.set(patch) / Byuro.get() / Byuro.on(fn) / Byuro.view()
   [data-input="author|title|subtitle"]  поля ввода, связываются сами
   [data-bind="author|title|subtitle"]   текст, [data-bind-h] с переносами
   Byuro.registerCovers(set, list)  шаблоны обложек (covers-a.js, covers-b.js); fonts: ['700 {} "Oswald"']
   Byuro.cover(el, id)              нарисовать обложку в el
   Byuro.gallery(el, {set, labels}) примерка: кнопки-миниатюры
   Byuro.book(el, opts)             объёмная книга
   Концепции модуль не правят: только вызывают. */
(function () {
  'use strict';
  var B = window.Byuro = {};
  var S = { author: '', title: '', subtitle: '', cover: '' };
  var KEY = 'byuro-demo';
  var subs = [];
  var sets = {};       // set -> [tpl]
  var byId = {};       // id -> tpl
  var RM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  B.reducedMotion = RM;

  /* ---------- утилиты ---------- */
  var esc = B.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  // Переносы по слогам: классический набор правил для русского, только для слов от 8 букв.
  var A = '[абвгдеёжзийклмнопрстуфхцчшщъыьэюя]', G = '[аеёиоуыэюя]', C = '[бвгджзклмнпрстфхцчшщ]', Z = '[йъь]';
  var RX = [
    new RegExp('(' + Z + ')(' + A + A + ')', 'ig'),
    new RegExp('(' + G + ')(' + G + A + ')', 'ig'),
    new RegExp('(' + G + C + ')(' + C + G + ')', 'ig'),
    new RegExp('(' + C + G + ')(' + C + G + ')', 'ig'),
    new RegExp('(' + G + C + ')(' + C + C + G + ')', 'ig'),
    new RegExp('(' + G + C + C + ')(' + C + C + G + ')', 'ig')
  ];
  function hyphWord(w) {
    if (w.replace(/[^а-яё]/ig, '').length < 8) return w;
    for (var i = 0; i < RX.length; i++) w = w.replace(RX[i], '$1­$2');
    // не оставлять одну букву у края
    return w.replace(/^([а-яё])­/i, '$1').replace(/­([а-яё])$/i, '$1');
  }
  var hyph = B.hyph = function (text) {
    return esc(String(text).split(/(\s+)/).map(function (p) { return /\s/.test(p) ? p : hyphWord(p); }).join('')).replace(/­/g, '&shy;');
  };
  // ширина строки при кегле 100px (для подгонки в cqw)
  var cnv = document.createElement('canvas').getContext('2d');
  var measure = B.measure = function (text, font) { cnv.font = font.replace('{}', '100px'); return cnv.measureText(text).width || 1; };
  /* Кегль заголовка в cqw: базовый, уменьшается для длинного названия
     и так, чтобы самое длинное слово влезло в ширину box (cqw) без переноса, но не мельче 62% базы. */
  B.sz = function (text, base, opts) {
    opts = opts || {};
    var len = String(text).length, L0 = opts.chars || 24;
    var f = base * Math.min(1, Math.pow(L0 / Math.max(len, 1), opts.pow || 0.5));
    if (opts.font && opts.box) {
      var longest = String(text).split(/\s+/).reduce(function (acc, w) { return acc.concat(w.replace(/-/g, '-\n').split('\n')); }, []).sort(function (a, b) { return b.length - a.length; })[0] || '';
      if (opts.upper) longest = longest.toUpperCase();
      var fw = opts.box * 100 / measure(longest, opts.font);
      f = Math.min(f, Math.max(fw, base * 0.62));
    }
    return Math.max(f, opts.min || 0).toFixed(2) + 'cqw';
  };
  // слова в строки для плакатного набора
  B.lines = function (text, minLen, maxLen) {
    minLen = minLen || 7; maxLen = maxLen || 13;
    var w = String(text).trim().split(/\s+/).filter(Boolean), out = [], cur = '';
    w.forEach(function (x) {
      if (!cur) { cur = x; return; }
      if (cur.length < minLen && (cur + ' ' + x).length <= maxLen) cur += ' ' + x;
      else { out.push(cur); cur = x; }
    });
    if (cur) out.push(cur);
    // висячий короткий предлог в конце строки переносим вниз
    for (var i = 0; i < out.length - 1; i++) {
      var m = out[i].match(/^(.*\S)\s+(\S{1,2})$/);
      if (m && out[i].indexOf(' ') > 0) { out[i] = m[1]; out[i + 1] = m[2] + ' ' + out[i + 1]; }
    }
    return out;
  };
  /* Строки во всю ширину: каждая строка подгоняется под target cqw,
     все вместе не выше maxH (cqw), lineH = межстрочный. Возвращает [{t, f}] */
  B.fitLines = function (lines, font, target, maxH, lineH, maxF) {
    var r = lines.map(function (t) { return { t: t, f: Math.min(maxF || 40, target * 100 / measure(t, font)) }; });
    var h = r.reduce(function (s, x) { return s + x.f * (lineH || 1); }, 0);
    if (h > maxH) { var k = maxH / h; r.forEach(function (x) { x.f *= k; }); }
    return r;
  };

  /* ---------- состояние ---------- */
  B.init = function (o) {
    o = o || {};
    KEY = o.key || KEY;
    var d = o.defaults || {};
    Object.keys(S).forEach(function (k) { if (d[k] != null) S[k] = d[k]; });
    try { var saved = JSON.parse(localStorage.getItem(KEY) || 'null'); if (saved) Object.keys(S).forEach(function (k) { if (typeof saved[k] === 'string') S[k] = saved[k]; }); } catch (e) {}
    if (o.set && sets[o.set] && !byId[S.cover]) S.cover = sets[o.set][0].id;
    B._set = o.set;
    bindInputs(document);
    notify();
    loadFonts();
    return B;
  };
  B.get = function () { return Object.assign({}, S); };
  B.view = function () {
    return {
      author: S.author.trim() || 'Ваше имя',
      title: S.title.trim() || 'Название книги',
      subtitle: S.subtitle.trim(),
      cover: S.cover
    };
  };
  B.set = function (p) {
    Object.keys(p).forEach(function (k) { if (k in S) S[k] = String(p[k]); });
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
    notify();
  };
  B.reset = function (d) { B.set(d); };
  B.on = function (fn) { subs.push(fn); fn(B.view()); };
  function notify() {
    var v = B.view();
    document.querySelectorAll('[data-bind]').forEach(function (el) { var k = el.getAttribute('data-bind'); if (k in v) el.textContent = v[k]; });
    document.querySelectorAll('[data-bind-h]').forEach(function (el) { var k = el.getAttribute('data-bind-h'); if (k in v) el.innerHTML = hyph(v[k]); });
    document.querySelectorAll('[data-input]').forEach(function (el) { var k = el.getAttribute('data-input'); if (document.activeElement !== el && el.value !== S[k]) el.value = S[k]; });
    subs.forEach(function (fn) { fn(v); });
  }
  B.refresh = notify;
  function bindInputs(root) {
    root.querySelectorAll('[data-input]').forEach(function (el) {
      if (el._by) return; el._by = 1;
      var k = el.getAttribute('data-input');
      el.value = S[k] || '';
      el.addEventListener('input', function () { var p = {}; p[k] = el.value; B.set(p); });
    });
  }
  B.bindInputs = bindInputs;
  function loadFonts() {
    if (!document.fonts || !document.fonts.load) return;
    var list = [];
    Object.keys(byId).forEach(function (id) { (byId[id].fonts || []).forEach(function (f) { if (list.indexOf(f) < 0) list.push(f); }); });
    Promise.all(list.map(function (f) { return document.fonts.load(f.replace('{}', '40px'), 'АаБбЖжЁё₽').catch(function () {}); }))
      .then(function () { return document.fonts.ready; })
      .then(notify);
  }

  /* ---------- обложки ---------- */
  B.registerCovers = function (set, list) {
    sets[set] = list;
    list.forEach(function (t) { t.set = set; byId[t.id] = t; });
  };
  B.covers = function (set) { return (sets[set] || []).slice(); };
  B.tpl = function (id) { return byId[id] || sets[B._set || Object.keys(sets)[0]][0]; };
  B.cover = function (el, id, v) {
    var t = B.tpl(id); v = v || B.view();
    el.className = 'cv cv-' + t.id;
    el.setAttribute('data-art', '');
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = t.render(v, B);
    return t;
  };

  /* ---------- примерка ---------- */
  B.gallery = function (root, o) {
    o = o || {};
    var set = o.set || B._set, list = B.covers(set), labels = o.labels || {};
    root.classList.add('by-gallery');
    root.setAttribute('role', 'group');
    root.setAttribute('aria-label', o.label || 'Примерка обложек');
    root.innerHTML = '';
    var items = list.map(function (t) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'by-thumb';
      b.innerHTML = '<span class="by-thumb-c"><span class="cv"></span></span><span class="by-thumb-n">' + esc(labels[t.id] || t.name) + '</span>';
      b.addEventListener('click', function () { B.set({ cover: t.id }); if (o.onPick) o.onPick(t); });
      root.appendChild(b);
      return { b: b, t: t, c: b.querySelector('.cv') };
    });
    B.on(function (v) {
      items.forEach(function (it) {
        B.cover(it.c, it.t.id, v);
        it.b.setAttribute('aria-pressed', String(v.cover === it.t.id));
        it.b.setAttribute('aria-label', 'Обложка «' + (labels[it.t.id] || it.t.name) + '»');
      });
    });
    return items;
  };

  /* ---------- объёмная книга ---------- */
  var DEF_PAGES = {
    left: function (v) {
      return '<div class="bk-pg"><div class="bk-pg-n">01</div>' +
        '<div class="bk-pg-h">Масштаб события</div>' +
        '<div class="bk-pg-p">Разворот альбома: масштаб события, деталь сценографии, взгляд из-за кулис.</div>' +
        '<div class="bk-pg-c">Рядом вопрос организатору и поля «Хочу», «Была», «Вернусь».</div></div>';
    },
    right: function (v) {
      return '<div class="bk-pg">' + SKETCH + '<div class="bk-pg-c">Эскиз: сцена, свет, зрительный зал</div></div>';
    }
  };
  var SKETCH = '<svg viewBox="0 0 200 250" fill="none" stroke="#2b2620" stroke-width="1.2" stroke-linecap="round" aria-hidden="true">' +
    '<path d="M20 70 L100 40 L180 70"/><path d="M28 74 V150 M172 74 V150"/>' +
    '<path d="M28 150 H172"/><path d="M40 150 L20 172 H180 L160 150"/>' +
    '<path d="M60 52 L52 120 M100 40 V118 M140 52 L148 120" stroke-dasharray="2 4"/>' +
    '<ellipse cx="100" cy="132" rx="34" ry="8"/>' +
    '<path d="M86 132 V112 Q100 100 114 112 V132"/>' +
    '<g stroke-width=".9"><path d="M14 190 Q100 178 186 190"/><path d="M10 204 Q100 192 190 204"/><path d="M6 218 Q100 206 194 218"/><path d="M4 232 Q100 220 196 232"/></g>' +
    '<g fill="#2b2620" stroke="none"><circle cx="60" cy="52" r="3"/><circle cx="100" cy="40" r="3"/><circle cx="140" cy="52" r="3"/></g></svg>';

  B.book = function (root, o) {
    o = o || {};
    var rest = o.rest || { ry: -24, rx: 9 };
    var pages = o.pages || {};
    var label = o.label || 'Объёмная книга. Перетащите, чтобы повернуть. Нажмите, чтобы раскрыть.';
    root.innerHTML = '';
    var stage = el('div', 'bk-stage');
    stage.tabIndex = 0;
    stage.setAttribute('role', 'group');
    stage.setAttribute('aria-label', label);
    stage.innerHTML =
      '<div class="bk-shadow"></div>' +
      '<div class="bk-obj" data-art>' +
        '<div class="bk-grp bk-back"><div class="bk-face bk-out bk-out-b"></div><div class="bk-face bk-in"></div><div class="bk-face bk-kr"></div><div class="bk-face bk-kt"></div><div class="bk-face bk-kb"></div></div>' +
        '<div class="bk-face bk-spine"><div class="bk-spine-txt"></div></div>' +
        '<div class="bk-face bk-er"></div><div class="bk-face bk-et"></div><div class="bk-face bk-eb"></div>' +
        '<div class="bk-face bk-page bk-page-under"></div>' +
        '<div class="bk-grp bk-leaf"><div class="bk-face bk-page bk-page-t"></div><div class="bk-face bk-page bk-page-b"></div></div>' +
        '<div class="bk-grp bk-front"><div class="bk-face bk-out bk-out-f"><div class="cv"></div></div><div class="bk-face bk-in"></div><div class="bk-face bk-kr"></div><div class="bk-face bk-kt"></div><div class="bk-face bk-kb"></div></div>' +
      '</div>';
    root.appendChild(stage);
    var obj = q(stage, '.bk-obj'), shadow = q(stage, '.bk-shadow');
    var cvEl = q(stage, '.bk-out-f .cv'), backEl = q(stage, '.bk-out-b'), spine = q(stage, '.bk-spine'), spineTxt = q(stage, '.bk-spine-txt');
    var pT = q(stage, '.bk-page-t'), pB = q(stage, '.bk-page-b'), pU = q(stage, '.bk-page-under');

    var ctl = null, bOpen, bTurn, bReset;
    if (o.controls !== false) {
      ctl = el('div', 'bk-ctl');
      ctl.innerHTML = '<button type="button" data-a="open">Раскрыть</button><button type="button" data-a="turn">Повернуть</button><button type="button" data-a="reset">Как было</button>';
      root.appendChild(ctl);
      bOpen = q(ctl, '[data-a=open]'); bTurn = q(ctl, '[data-a=turn]'); bReset = q(ctl, '[data-a=reset]');
    }

    /* содержимое */
    B.on(function (v) {
      var t = B.cover(cvEl, v.cover, v);
      stage.style.setProperty('--bk-endpaper', t.endpaper || '#ffffff');
      stage.style.setProperty('--bk-board', t.board || t.bg || '#333');
      var sp = t.spine || {};
      spine.style.background = sp.bg || t.bg || '#333';
      spine.style.color = sp.color || t.ink || '#fff';
      spineTxt.style.fontFamily = sp.font || 'inherit';
      spineTxt.style.fontWeight = sp.weight || 600;
      spineTxt.style.textTransform = sp.upper ? 'uppercase' : 'none';
      spineTxt.style.letterSpacing = sp.upper ? '.06em' : '0';
      spineTxt.innerHTML = '<b>' + esc(v.author) + '</b> ' + esc(v.title);
      backEl.style.background = t.backBg || t.bg || '#333';
      backEl.style.color = t.backInk || t.ink || '#fff';
      backEl.innerHTML = t.back ? t.back(v, B) :
        '<div class="bk-bc" style="font-family:' + esc(sp.font || 'inherit') + '"><div class="bk-bc-t">' + hyph(v.title) + '</div>' +
        '<div class="bk-bc-s">' + esc(v.author) + '</div>' +
        (o.blurb ? '<div class="bk-bc-p">' + esc(o.blurb) + '</div>' : '') +
        '<div class="bk-bc-i">Бюро авторской книги</div></div>';
      pT.innerHTML = pages.title ? pages.title(v, B) :
        '<div class="bk-tp"><div class="bk-tp-a">' + esc(v.author) + '</div><div class="bk-tp-t">' + hyph(v.title) + '</div>' +
        (v.subtitle ? '<div class="bk-tp-s">' + esc(v.subtitle) + '</div>' : '') +
        '<div class="bk-tp-i">Бюро авторской книги</div></div>';
      pB.innerHTML = (pages.left || DEF_PAGES.left)(v, B);
      pU.innerHTML = (pages.right || DEF_PAGES.right)(v, B);
    });

    /* движение */
    var cur = { ry: rest.ry, rx: rest.rx, sh: 0, sc: 1 }, tgt = { ry: rest.ry, rx: rest.rx };
    var tilt = { x: 0, y: 0 }, isOpen = false, flipped = false, raf = 0, userTouched = false;
    function W() { return obj.offsetWidth || 300; }
    function fitScale() {
      var sw = stage.clientWidth || W();
      return isOpen ? Math.min(1, (sw - 8) / (2 * W())) : Math.min(1, (sw - 8) / (W() * 1.12));
    }
    function frame() {
      raf = 0;
      var k = RM ? 1 : 0.16;
      var ty = tgt.ry + (isOpen || dragging ? 0 : tilt.x), tx = tgt.rx + (isOpen || dragging ? 0 : tilt.y);
      var sc = fitScale(), sh = isOpen ? W() / 2 * sc : 0;
      cur.ry += (ty - cur.ry) * k; cur.rx += (tx - cur.rx) * k;
      cur.sc += (sc - cur.sc) * k; cur.sh += (sh - cur.sh) * k;
      obj.style.transform = 'translateX(' + cur.sh.toFixed(2) + 'px) rotateX(' + cur.rx.toFixed(2) + 'deg) rotateY(' + cur.ry.toFixed(2) + 'deg) scale(' + cur.sc.toFixed(4) + ')';
      shadow.style.width = ((isOpen ? 2 : 1) * W() * cur.sc) + 'px';
      if (Math.abs(ty - cur.ry) > 0.05 || Math.abs(tx - cur.rx) > 0.05 || Math.abs(sc - cur.sc) > 0.001 || Math.abs(sh - cur.sh) > 0.1) raf = requestAnimationFrame(frame);
    }
    function go() { if (!raf) raf = requestAnimationFrame(frame); }
    B._frameOnce = frame;
    function setOpen(v) {
      isOpen = v;
      if (!v) setFlip(false);
      stage.style.setProperty('--bk-open', v ? '-180deg' : '0deg');
      if (v) { tgt.ry = Math.round(tgt.ry / 360) * 360; tgt.rx = 12; }
      else { tgt.ry = Math.round((tgt.ry - rest.ry) / 360) * 360 + rest.ry; tgt.rx = rest.rx; }
      stage.classList.toggle('is-open', v);
      if (bOpen) bOpen.textContent = v ? 'Закрыть' : 'Раскрыть';
      go();
    }
    function setFlip(v) {
      flipped = v;
      stage.style.setProperty('--bk-flip', v ? '-176deg' : '0deg');
      stage.style.setProperty('--bk-leafsh', '.22');
      setTimeout(function () { stage.style.setProperty('--bk-leafsh', '0'); }, RM ? 0 : 450);
    }
    function stopDemo() { userTouched = true; demoT.forEach(clearTimeout); demoT = []; }

    /* перетаскивание и нажатие */
    var down = null, dragging = false;
    stage.addEventListener('pointerdown', function (e) {
      if (e.button > 0) return;
      down = { x: e.clientX, y: e.clientY, ry: tgt.ry, rx: tgt.rx, id: e.pointerId, type: e.pointerType };
      dragging = false;
    });
    stage.addEventListener('pointermove', function (e) {
      if (!down || e.pointerId !== down.id) return;
      var dx = e.clientX - down.x, dy = e.clientY - down.y;
      if (!dragging && Math.hypot(dx, dy) > 5) {
        dragging = true; stopDemo();
        try { stage.setPointerCapture(e.pointerId); } catch (er) {}
      }
      if (dragging) {
        tgt.ry = down.ry + dx * 0.5;
        if (down.type === 'mouse') tgt.rx = Math.max(-30, Math.min(30, down.rx - dy * 0.3));
        go();
      }
    });
    function up(e) {
      if (!down || e.pointerId !== down.id) return;
      var wasDrag = dragging; dragging = false;
      var d = down; down = null;
      if (e.type === 'pointercancel' || wasDrag) { go(); return; }
      stopDemo();
      var r = stage.getBoundingClientRect(), right = d.x > r.left + r.width / 2;
      if (!isOpen) setOpen(true);
      else if (right && !flipped) setFlip(true);
      else if (!right && flipped) setFlip(false);
      else setOpen(false);
    }
    stage.addEventListener('pointerup', up);
    stage.addEventListener('pointercancel', up);
    stage.addEventListener('keydown', function (e) {
      var k = e.key, used = true;
      if (k === 'ArrowLeft') tgt.ry -= 15; else if (k === 'ArrowRight') tgt.ry += 15;
      else if (k === 'ArrowUp') tgt.rx = Math.min(30, tgt.rx + 8); else if (k === 'ArrowDown') tgt.rx = Math.max(-30, tgt.rx - 8);
      else if (k === 'Enter' || k === ' ') { if (!isOpen) setOpen(true); else if (!flipped) setFlip(true); else setOpen(false); }
      else used = false;
      if (used) { e.preventDefault(); stopDemo(); go(); }
    });
    if (ctl) {
      bOpen.addEventListener('click', function () { stopDemo(); setOpen(!isOpen); });
      bTurn.addEventListener('click', function () { stopDemo(); if (isOpen) setOpen(false); tgt.ry += 180; go(); });
      bReset.addEventListener('click', function () { stopDemo(); setOpen(false); tgt.ry = rest.ry; tgt.rx = rest.rx; go(); });
    }
    /* наклон за курсором */
    if (o.tilt && !RM) {
      var area = o.tilt === true ? stage : o.tilt;
      area.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse' || dragging) return;
        var r = area.getBoundingClientRect();
        tilt.x = ((e.clientX - r.left) / r.width - 0.5) * 16;
        tilt.y = -((e.clientY - r.top) / r.height - 0.5) * 10;
        go();
      });
      area.addEventListener('pointerleave', function () { tilt.x = 0; tilt.y = 0; go(); });
    }
    /* одна короткая демонстрация при появлении */
    var demoT = [];
    if (!RM && o.demo !== false && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (en) {
        if (!en[0].isIntersecting) return;
        io.disconnect();
        if (userTouched) return;
        var seq = o.demoSeq || [[200, rest.ry + 38, rest.rx], [1100, rest.ry - 150, rest.rx + 4], [2300, rest.ry, rest.rx]];
        seq.forEach(function (s) { demoT.push(setTimeout(function () { if (userTouched) return; tgt.ry = s[1]; tgt.rx = s[2]; go(); }, s[0])); });
      }, { threshold: 0.45 });
      io.observe(stage);
    }
    window.addEventListener('resize', go);
    frame();
    var api = {
      stage: stage, open: setOpen, flip: setFlip,
      rotate: function (ry, rx) { stopDemo(); tgt.ry = ry; if (rx != null) tgt.rx = rx; go(); },
      state: function () { return { open: isOpen, flipped: flipped, ry: tgt.ry, rx: tgt.rx }; }
    };
    stage._book = api;
    return api;
  };
  function el(tag, cls) { var e = document.createElement(tag); e.className = cls; return e; }
  function q(r, s) { return r.querySelector(s); }
})();
