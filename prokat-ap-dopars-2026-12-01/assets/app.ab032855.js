(function () {
  'use strict';
  var KEY = 'ps-smeta', PHONE = '+7 991 150-10-01';
  var st;
  try { st = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { st = {}; }
  st.items = st.items || {}; st.days = st.days || 1;
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  function fmt(n) { return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function int(v, min, max) { v = parseInt(v, 10); if (!(v >= min)) v = min; return Math.min(v, max); }

  // единица цены: сутки x дни, час или блок часов x раз, штука/комплект x 1
  function unit(u) {
    u = (u || 'сутки').toLowerCase();
    if (/сут|день|дн/.test(u)) return { day: true };
    var m = u.match(/(\d+)?\s*час/);
    if (m) return { k: true, h: m[1] ? +m[1] : 1, lab: m[1] ? 'Раз по ' + m[1] + ' ч' : 'Часов' };
    return {};
  }
  function line(it) {
    var un = unit(it.u), k = un.k ? (it.k || 1) : 1;
    return it.p * it.q * k * (un.day ? st.days : 1);
  }
  function sum() {
    var t = 0, np = 0, n = 0, d = 0;
    Object.keys(st.items).forEach(function (id) {
      var it = st.items[id]; n++;
      if (unit(it.u).day) d++;
      if (it.p) t += line(it); else np++;
    });
    return { t: t, np: np, n: n, d: d };
  }

  function render() {
    var s = sum();
    $$('.smeta-rows').forEach(function (ul) {
      ul.innerHTML = '';
      Object.keys(st.items).forEach(function (id) {
        var it = st.items[id], li = document.createElement('li');
        var pr = it.p ? 'от ' + fmt(it.p) + ' ₽ / ' + (it.u || 'сутки') : 'цену назовёт менеджер';
        li.innerHTML = '<span class="r-n"></span><input type="number" min="1" max="999" inputmode="numeric" aria-label="Количество"><button type="button" class="r-x">Убрать</button>';
        li.firstChild.textContent = it.n;
        var sp = document.createElement('span'); sp.className = 'r-p'; sp.textContent = pr; li.firstChild.appendChild(sp);
        var un = unit(it.u);
        if (un.k) {
          var lb = document.createElement('label'); lb.className = 'r-k'; lb.textContent = un.lab + ' ';
          var ki = document.createElement('input'); ki.type = 'number'; ki.min = 1; ki.max = 999; ki.setAttribute('inputmode', 'numeric'); ki.value = it.k || 1;
          ki.addEventListener('change', function () { it.k = int(ki.value, 1, 999); ki.value = it.k; save(); render(); });
          lb.appendChild(ki); li.firstChild.appendChild(lb);
        }
        var inp = li.children[1]; inp.value = it.q;
        inp.addEventListener('change', function () { it.q = int(inp.value, 1, 999); inp.value = it.q; save(); render(); });
        li.querySelector('.r-x').addEventListener('click', function () { delete st.items[id]; save(); render(); });
        ul.appendChild(li);
      });
    });
    $$('.smeta-empty').forEach(function (e) { e.hidden = s.n > 0; });
    $$('.smeta-sum').forEach(function (e) { e.textContent = fmt(s.t); });
    $$('.smeta-total').forEach(function (e) { e.hidden = !(s.t > 0); });
    $$('.smeta-hint').forEach(function (e) { e.hidden = s.n > 0; });
    $$('.smeta-np').forEach(function (e) { e.hidden = !s.np; });
    var d = $('#smeta-days'); if (d) d.value = st.days;
    $$('.smeta-count').forEach(function (e) { e.hidden = !s.n; e.textContent = s.n; });
    var bar = $('.bar');
    if (bar) {
      bar.hidden = !s.n;
      document.body.classList.toggle('has-bar', !!s.n);
      $('.bar-n', bar).textContent = s.n + ' ' + plural(s.n);
      $('.bar-s', bar).textContent = fmt(s.t);
    }
    $$('.card, .card-row').forEach(function (c) {
      var b = $('.btn-add', c); if (!b) return;
      var on = !!st.items[c.dataset.id];
      b.classList.toggle('is-in', on); b.textContent = on ? 'В смете' : 'В смету';
    });
    $$('.btn-nabor').forEach(function (b) {
      var on = setIn(setItems(b));
      b.classList.toggle('is-in', on); b.textContent = on ? 'Набор в смете' : 'Добавить набор в смету';
    });
    var chk = $('input[name=programma]');
    $$('.btn-programma').forEach(function (b) {
      var on = !!(chk && chk.checked);
      b.classList.toggle('is-in', on); b.textContent = on ? 'Программа добавлена' : 'Добавить программу';
    });
  }
  function setItems(b) { try { return JSON.parse(b.dataset.items) || []; } catch (e) { return []; } }
  function setIn(rows) {
    return rows.length > 0 && rows.every(function (r) { var it = st.items[r.id]; return it && it.q >= r.q; });
  }
  function plural(n) {
    var a = n % 10, b = n % 100;
    if (a === 1 && b !== 11) return 'позиция';
    if (a >= 2 && a <= 4 && (b < 12 || b > 14)) return 'позиции';
    return 'позиций';
  }

  // карточки: в смету
  $$('.card, .card-row').forEach(function (c) {
    var b = $('.btn-add', c), q = $('.qty input', c);
    if (st.items[c.dataset.id] && q) q.value = st.items[c.dataset.id].q;
    if (!b) return;
    b.addEventListener('click', function () {
      var was = st.items[c.dataset.id];
      st.items[c.dataset.id] = { n: c.dataset.name, p: c.dataset.price ? +c.dataset.price : 0, u: c.dataset.unit, q: int(q && q.value, 1, 999), k: was && was.k || 1 };
      save(); render();
    });
    if (q) q.addEventListener('change', function () {
      q.value = int(q.value, 1, 999);
      if (st.items[c.dataset.id]) { st.items[c.dataset.id].q = +q.value; save(); render(); }
    });
  });
  // наборы: все позиции набора в смету, количество не уменьшается, если позиция уже есть
  $$('.btn-nabor').forEach(function (b) {
    b.addEventListener('click', function () {
      setItems(b).forEach(function (r) {
        var was = st.items[r.id];
        st.items[r.id] = { n: r.n, p: r.p || 0, u: r.u, q: Math.max(was ? was.q : 0, r.q), k: was && was.k || 1 };
      });
      save(); render();
    });
  });
  // допродажа «Программа для команды»: кнопка ставит галочку в форме сметы и ведёт к смете, крестик скрывает блок до конца сессии
  var DOPKEY = 'ps-dop-closed', dopChk = $('input[name=programma]');
  function dopShut() { try { return sessionStorage.getItem(DOPKEY) === '1'; } catch (e) { return false; } }
  if (dopShut()) $$('[data-dop]').forEach(function (e) { e.hidden = true; });
  $$('.dop-x').forEach(function (x) {
    x.addEventListener('click', function () {
      try { sessionStorage.setItem(DOPKEY, '1'); } catch (e) {}
      $$('[data-dop]').forEach(function (e) { e.hidden = true; });
    });
  });
  $$('.btn-programma').forEach(function (b) {
    b.addEventListener('click', function () {
      st.programma = true; save();
      if (dopChk) dopChk.checked = true;
      render();
      var sm = $('#smeta'); if (sm && !b.closest('#smeta')) sm.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
  // галочка «Нужна программа» живёт в ps-smeta вместе со сметой и переходит между страницами
  if (dopChk) {
    if (st.programma) dopChk.checked = true;
    dopChk.addEventListener('change', function () { st.programma = dopChk.checked; save(); render(); });
  }
  var days = $('#smeta-days');
  if (days) days.addEventListener('change', function () { st.days = int(days.value, 1, 60); save(); render(); });

  // ключ чипа совпадает только с начала слова: «4 квт» не ловит «64 квт», «6х4» не ловит «12х6х4»
  function hit(s, k) {
    if (!/[0-9a-zа-яё]/.test(k.charAt(0))) return s.indexOf(k) > -1;
    for (var i = s.indexOf(k); i > -1; i = s.indexOf(k, i + 1)) {
      if (i === 0 || !/[0-9a-zа-яё,.]/.test(s.charAt(i - 1))) return true;
    }
    return false;
  }
  // фильтры и «показать ещё»
  $$('.cards').forEach(function (list) {
    var sec = list.closest('section'), chips = $$('.chip', sec), more = $('.btn-more', sec), empty = $('.cards-empty', sec);
    var open = false;
    chips.forEach(function (ch) {
      ch.addEventListener('click', function () {
        chips.forEach(function (x) { x.classList.toggle('is-on', x === ch); x.setAttribute('aria-pressed', x === ch); });
        var kw = ch.dataset.kw ? ch.dataset.kw.split('|') : [], shown = 0;
        $$('.card', list).forEach(function (c) {
          var ok = !kw.length || kw.some(function (k) { return hit(c.dataset.s, k); });
          c.classList.toggle('is-hidden', !ok); if (ok) shown++;
        });
        $$('.card-row', sec).forEach(function (c) {
          var ok = !kw.length || kw.some(function (k) { return hit(c.dataset.s, k); });
          c.classList.toggle('is-hidden', !ok); if (ok) shown++;
        });
        $$('.more-sizes', sec).forEach(function (m) { m.hidden = !$('.card-row:not(.is-hidden)', m); });
        list.classList.toggle('show-all', open || kw.length > 0);
        if (more) more.parentNode.hidden = open || kw.length > 0;
        if (empty) empty.hidden = shown > 0;
      });
    });
    if (more) more.addEventListener('click', function () { open = true; list.classList.add('show-all'); more.parentNode.hidden = true; });
  });

  // маска телефона: (925) 123-45-67
  function digits(v) {
    var d = v.replace(/\D/g, '');
    if (d.length > 10 && (d[0] === '7' || d[0] === '8')) d = d.slice(1);
    return d.slice(0, 10);
  }
  function mask(d) {
    var r = '';
    if (d.length) r = '(' + d.slice(0, 3);
    if (d.length >= 3) r += ') ' + d.slice(3, 6);
    if (d.length >= 6) r += '-' + d.slice(6, 8);
    if (d.length >= 8) r += '-' + d.slice(8, 10);
    return r;
  }
  $$('input[type=tel]').forEach(function (i) {
    i.addEventListener('input', function () {
      var d = i.value.replace(/\D/g, '');
      if (d.length === 11 && (d[0] === '7' || d[0] === '8')) d = d.slice(1);
      i.value = mask(d.slice(0, 10));
    });
    i.addEventListener('paste', function (e) {
      var t = (e.clipboardData || window.clipboardData).getData('text');
      e.preventDefault(); i.value = mask(digits(t));
    });
  });

  // быстрая заявка с карточки
  var qd = $('dialog.qd'), qItem = null, qFrom = null;
  function qReset(form) {
    $('.form-err', form).hidden = true; $('.form-ok', form).hidden = true;
    $('.fallback', form).hidden = true; $('.btn-send', form).hidden = false;
    var cp = $('.btn-copy', form); if (cp) cp.textContent = 'Скопировать текст';
  }
  if (qd) {
    var qf = $('form', qd);
    $$('.btn-order').forEach(function (b) {
      b.addEventListener('click', function () {
        var c = b.closest('.card');
        qItem = { id: c.dataset.id, n: c.dataset.name, p: c.dataset.price ? +c.dataset.price : 0, u: c.dataset.unit, q: 1 };
        $('.qd-item', qd).textContent = qItem.n;
        qReset(qf); qFrom = b;
        if (qd.showModal) qd.showModal(); else qd.setAttribute('open', '');
        $('input[name=name]', qd).focus();
      });
    });
    function qClose() { if (qd.close) qd.close(); else qd.open = false; if (qFrom) qFrom.focus(); }
    $('.qd-x', qd).addEventListener('click', qClose);
    qd.addEventListener('click', function (e) { if (e.target === qd) qClose(); });
  }

  // отправка
  function text(form) {
    var f = form.elements, s = sum(), lines = [];
    if (form.dataset.mode === 'quick') {
      lines.push('Быстрая заявка');
      if (qItem) lines.push('Позиция: ' + qItem.n);
    } else if (form.dataset.mode === 'smeta') {
      lines.push(s.d ? 'Смета, дней аренды: ' + st.days : 'Смета');
      Object.keys(st.items).forEach(function (id) {
        var it = st.items[id], un = unit(it.u);
        var kk = un.k ? (un.h > 1 ? ', ' + (it.k || 1) + ' раз по ' + un.h + ' ч' : ', ' + (it.k || 1) + ' ч') : '';
        lines.push('- ' + it.n + ', ' + it.q + ' шт.' + kk + ', ' + (it.p ? 'от ' + fmt(it.p) + ' ₽ / ' + (it.u || 'сутки') : 'цена у менеджера'));
      });
      if (s.t > 0) lines.push('Итого от ' + fmt(s.t) + ' ₽');
      if (f.programma && f.programma.checked) lines.push('Нужна программа для команды (от 299 000 ₽, скидка 10% на аренду при заказе вместе)');
    } else {
      lines.push('ТЗ с сайта');
      if (f.company && f.company.value) lines.push('Компания: ' + f.company.value);
    }
    if (f.name && f.name.value) lines.push('Имя: ' + f.name.value);
    if (f.phone && f.phone.value) lines.push('Телефон: +7 ' + f.phone.value);
    if (f.date && f.date.value) lines.push('Дата: ' + f.date.value.split('-').reverse().join('.'));
    if (f.comment && f.comment.value) lines.push('Комментарий: ' + f.comment.value);
    return lines.join('\n').replace(/\u00a0/g, ' ');
  }
  // метки рекламы из адреса страницы
  function utmData() {
    var out = {}, any = false, q = location.search.replace(/^\?/, '').split('&');
    q.forEach(function (kv) {
      var i = kv.indexOf('='), k = i < 0 ? kv : kv.slice(0, i), v = i < 0 ? '' : kv.slice(i + 1);
      if (/^utm_(source|medium|campaign|term|content)$/.test(k) && v) {
        try { out[k] = decodeURIComponent(v.replace(/\+/g, ' ')).slice(0, 200); any = true; } catch (e) {}
      }
    });
    return any ? out : null;
  }
  function fallback(form, t) {
    var fb = $('.fallback', form);
    $('textarea', fb).value = t; fb.hidden = false;
  }
  $$('form.form').forEach(function (form) {
    var err = $('.form-err', form), ok = $('.form-ok', form), btn = $('.btn-copy', form);
    if (btn) btn.addEventListener('click', function () {
      var ta = $('.fallback textarea', form);
      ta.select();
      if (navigator.clipboard) navigator.clipboard.writeText(ta.value).catch(function () { document.execCommand('copy'); });
      else document.execCommand('copy');
      btn.textContent = 'Скопировано';
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = form.elements, good = f.name.value.trim() && digits(f.phone.value).length === 10;
      err.hidden = !!good;
      if (!good) return;
      var t = text(form), ep = form.dataset.endpoint;
      if (!ep) { fallback(form, t); return; }
      var data = { mode: form.dataset.mode, text: t, name: f.name.value, phone: '+7' + digits(f.phone.value), page: location.pathname,
        website: f.website ? f.website.value : '', consent: true, programma: !!(f.programma && f.programma.checked) };
      var utm = utmData(); if (utm) data.utm = utm;
      if (form.dataset.mode === 'smeta') { data.items = st.items; data.days = st.days; }
      if (form.dataset.mode === 'quick' && qItem) { data.items = {}; data.items[qItem.id] = { n: qItem.n, p: qItem.p, u: qItem.u, q: 1 }; data.days = 1; }
      fetch(ep, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
        .then(function (r) { if (!r.ok) throw 0; ok.hidden = false; $('.btn-send', form).hidden = true; })
        .catch(function () { fallback(form, t); });
    });
  });

  render();
}());

/* karusel */
(function () {
  'use strict';
  Array.prototype.forEach.call(document.querySelectorAll('.karusel'), function (k) {
    var t = k.querySelector('.kr-t'), n = t.children.length;
    if (n < 2) return;
    var d = document.createElement('div'); d.className = 'kr-d'; d.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < n; i++) d.appendChild(document.createElement('i'));
    function cur() { return Math.round(t.scrollLeft / Math.max(1, t.clientWidth)); }
    function go(i) { i = (i + n) % n; t.scrollTo({ left: i * t.clientWidth, behavior: 'smooth' }); }
    function mark() { var c = cur(); Array.prototype.forEach.call(d.children, function (x, i) { x.className = i === c ? 'on' : ''; }); }
    [['kr-b kr-p', 'Предыдущее фото', '\u2039', -1], ['kr-b kr-n', 'Следующее фото', '\u203a', 1]].forEach(function (b) {
      var e = document.createElement('button'); e.type = 'button'; e.className = b[0];
      e.setAttribute('aria-label', b[1]); e.textContent = b[2];
      e.addEventListener('click', function (ev) { ev.preventDefault(); ev.stopPropagation(); go(cur() + b[3]); });
      k.appendChild(e);
    });
    k.appendChild(d); mark();
    t.addEventListener('scroll', function () { window.requestAnimationFrame(mark); }, { passive: true });
  });
})();

/* нижняя панель «Позвонить / Смета»: только после ухода кнопок первого экрана */
(function () {
  'use strict';
  var bar = document.querySelector('.mbar'), tg = document.querySelector('.hero-btns');
  if (!bar || !tg || !('IntersectionObserver' in window)) return;
  bar.classList.add('is-off');
  var io = new IntersectionObserver(function (es) {
    var e = es[es.length - 1];
    var gone = !e.isIntersecting && e.boundingClientRect.bottom < 0;
    bar.classList.toggle('is-off', !gone);
  }, { rootMargin: '0px 0px -88px 0px' });
  io.observe(tg);
})();


/* попап позиции с галереей живых фото (n30-prokat-foto-partnery) */
(function () {
  var pop, cur, ph = 0, last;
  function q(s, r) { return (r || document).querySelector(s); }
  function qa(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function build() {
    if (pop) return pop;
    pop = document.createElement('div'); pop.className = 'pz-bg'; pop.hidden = true;
    pop.innerHTML = '<div class="pz" role="dialog" aria-modal="true" aria-labelledby="pzT">' +
      '<button type="button" class="pz-x" aria-label="Закрыть">&#215;</button>' +
      '<div class="pz-g"><div class="pz-m"><img alt="" width="1000" height="750">' +
      '<button type="button" class="pz-a pz-p" aria-label="Предыдущее фото">&#8249;</button>' +
      '<button type="button" class="pz-a pz-n" aria-label="Следующее фото">&#8250;</button></div><div class="pz-t"></div></div>' +
      '<div class="pz-i"><h2 class="pz-h" id="pzT"></h2><div class="pz-c"></div><p class="pz-s"></p>' +
      '<p class="pz-d">Доставка и монтаж по Москве и области: стоимость посчитает менеджер.</p>' +
      '<div class="pz-b"><button type="button" class="btn btn-main pz-add">В смету</button>' +
      '<button type="button" class="btn btn-line pz-ord">Заказать</button></div><p class="pz-msg" aria-live="polite"></p></div></div>';
    document.body.appendChild(pop);
    pop.addEventListener('click', function (e) {
      if (e.target === pop || e.target.closest('.pz-x')) { close(); return; }
      var a = e.target.closest('.pz-a'); if (a) { show(ph + (a.classList.contains('pz-n') ? 1 : -1)); return; }
      var t = e.target.closest('.pz-t button'); if (t) { show(qa('.pz-t button', pop).indexOf(t)); return; }
      if (e.target.closest('.pz-add')) { var b = q('.btn-add', cur.card); if (b) b.click(); q('.pz-msg', pop).textContent = 'Добавлено в смету'; return; }
      if (e.target.closest('.pz-ord')) { var o = q('.btn-order', cur.card); close(); if (o) o.click(); }
    });
    return pop;
  }
  function show(i) {
    var n = cur.g.length; if (!n) return; ph = (i + n) % n;
    var im = q('.pz-m img', pop); im.src = cur.g[ph]; im.alt = cur.name + ': фото ' + (ph + 1);
    qa('.pz-t button', pop).forEach(function (b, k) { b.setAttribute('aria-current', k === ph ? 'true' : 'false'); });
  }
  function open(card) {
    var g; try { g = JSON.parse(card.getAttribute('data-gal') || '[]'); } catch (e) { g = []; }
    if (!g.length) return;
    build(); last = document.activeElement;
    cur = { card: card, g: g, name: card.getAttribute('data-name') || '' };
    q('.pz-h', pop).textContent = cur.name;
    var pr = q('.card-p', card) || q('[class*="price"]', card);
    q('.pz-c', pop).innerHTML = pr ? pr.innerHTML : '';
    var sp = q('.card-s', card); q('.pz-s', pop).textContent = sp ? sp.textContent : ''; q('.pz-s', pop).hidden = !(sp && sp.textContent);
    var many = g.length > 1;
    q('.pz-t', pop).innerHTML = many ? g.map(function (s, i) { return '<button type="button" aria-label="Фото ' + (i + 1) + '"><img src="' + s + '" alt="" loading="lazy"></button>'; }).join('') : '';
    qa('.pz-a', pop).forEach(function (b) { b.hidden = !many; });
    q('.pz-msg', pop).textContent = '';
    show(0); pop.hidden = false; document.body.style.overflow = 'hidden'; q('.pz-x', pop).focus();
  }
  function close() { if (!pop || pop.hidden) return; pop.hidden = true; document.body.style.overflow = ''; if (last && last.focus) try { last.focus(); } catch (e) {} }
  document.addEventListener('click', function (e) {
    var c = e.target.closest('.card[data-gal] .card-img, .card[data-gal] .card-t, .card[data-gal] .pz-open'); if (!c) return;
    e.preventDefault(); open(c.closest('.card'));
  });
  document.addEventListener('keydown', function (e) {
    var c = e.target.closest && e.target.closest('.card[data-gal] .card-img');
    if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(c.closest('.card')); return; }
    if (!pop || pop.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') show(ph + 1);
    if (e.key === 'ArrowLeft') show(ph - 1);
    if (e.key === 'Tab') {
      var f = qa('button,a[href]', q('.pz', pop)).filter(function (x) { return !x.hidden && x.offsetParent; }); if (!f.length) return;
      var i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
  });
})();
