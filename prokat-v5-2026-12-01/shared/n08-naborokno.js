/* n08-naborokno: единое окно готового набора. Окно строится из разметки карточки article.sc (или из страницы повода по ссылке на /gotovye-nabory/),
   поэтому новые наборы с тем же классом работают без правки. Статическая оболочка #nbg вставляется шагом 31_nabor_okno.py */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var bg = $('#nbg');
  if (!bg) return;
  window.PROKAT_ITEMS = window.PROKAT_ITEMS || {};
  var ITEMS = window.PROKAT_ITEMS;
  window.P6LEADS = window.P6LEADS || [];
  var NB = ' ';
  var rub = function (n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + NB + '₽'; };
  var plural = function (n, a, b, c) { var m = n % 10, h = n % 100; return m === 1 && h !== 11 ? a : (m >= 2 && m <= 4 && (h < 12 || h > 14)) ? b : c; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* ---------- карточки: одна кнопка «Подробнее», старый «Заказать набор» уходит в окно ---------- */
  function tidy() {
    $$('article.sc').forEach(function (a) {
      var o = $('.sc-order', a);
      if (o) {
        if (!a.dataset.set && o.dataset.set) a.dataset.set = o.dataset.set;
        if (!a.dataset.sum && o.dataset.sum) a.dataset.sum = o.dataset.sum;
        o.remove();
      }
      if (a.classList.contains('open')) {
        a.classList.remove('open');
        var m = $('.sc-more', a);
        if (m) { m.setAttribute('aria-expanded', 'false'); var s = $('span', m); if (s) s.textContent = 'Подробнее'; }
      }
    });
  }
  tidy();

  /* ---------- чтение набора из разметки карточки ---------- */
  function read(a) {
    var li = a.closest('li');
    var slug = li && li.id ? li.id.replace(/^nabor-/, '') : '';
    var h3 = $('h3', a);
    var im = $('.sc-img img', a);
    var sum = +(a.dataset.sum || 0);
    if (!sum) { var p = $('.sc-p', a); sum = p ? +p.textContent.replace(/\D/g, '') : 0; }
    var items = $$('.sc-i li[data-id]', a).map(function (l) {
      var th = $('.r-th img', l);
      return { id: l.dataset.id, n: l.dataset.n || '', p: +l.dataset.p || 0, q: +l.dataset.q || 1, th: th ? th.getAttribute('src') : '' };
    });
    return {
      slug: slug,
      name: a.dataset.set || (h3 ? h3.textContent.trim() : ''),
      img: im ? im.getAttribute('src') : '',
      pills: $$('.sc-pl span', a).map(function (s) { return s.textContent.trim(); }),
      sum: sum, items: items
    };
  }

  /* ---------- окно ---------- */
  var cur = null, lastBtn = null;
  var form = $('#nbF', bg), btnA = $('#nbA', bg), note = $('#nbX', bg);
  /* код страницы-повода из адреса: /<повод>/ (на preview перед ним стоит папка prokat-v5-…) */
  function povodOf(path) {
    var p = String(path).replace(/index\.html$/, '').split('/').filter(Boolean), i = -1;
    p.forEach(function (x, k) { if (i < 0 && /^prokat-v5-/.test(x)) i = k; });
    if (i >= 0) p = p.slice(i + 1);
    return p[0] || '';
  }
  var PAGE_POVOD = povodOf(location.pathname);
  function resetForm() {
    form.reset(); form.dataset.ok = '';
    var t = $('input[data-tel]', form);
    if (t) { t.value = ''; t.dispatchEvent(new Event('input', { bubbles: true })); }
    $('.fmsg', form).textContent = '';
    var go = $('.o-go', form); go.disabled = false; go.textContent = 'Отправить заявку';
    /* n09-svyaz: в окне набора даты нет */
  }
  function open(x, from) {
    x.povod = x.povod || PAGE_POVOD;
    cur = x; lastBtn = from || null;
    var im = $('.nb-im img', bg); im.src = x.img; im.alt = 'Набор «' + x.name + '»';
    $('#nbT', bg).textContent = x.name;
    $('#nbM', bg).innerHTML = x.pills.map(function (p) { return '<span>' + esc(p) + '</span>'; }).join('');
    $('#nbC', bg).innerHTML = rub(x.sum) + '<small>за сутки. Доставку и монтаж посчитает менеджер.</small>';
    var n = x.items.length, names = x.items.slice(0, 3).map(function (i) { return i.n; });
    $('#nbD', bg).textContent = 'В наборе ' + n + ' ' + plural(n, 'позиция', 'позиции', 'позиций') + ': ' + names.join(', ') + (n > 3 ? ' и ещё ' + (n - 3) : '') + '.';
    $('#nbI', bg).innerHTML = x.items.map(function (i) {
      var o = ITEMS[i.id], ph = (o && o.photos && o.photos[0]) || i.th;
      return '<li><button class="nb-ib" type="button" data-item="' + esc(i.id) + '" data-q="' + i.q + '">' +
        (ph ? '<img src="' + esc(ph) + '" alt="" loading="lazy" width="160" height="120">' : '<span class="nb-ph"></span>') +
        '<span class="nb-in">' + esc(i.n) + '</span><span class="nb-iq"' + (i.p && i.q > 1 ? ' data-u=" × ' + rub(i.p) + '"' : '') + '>' +
        i.q + ' шт' + (i.p && i.q > 1 ? ' × ' + rub(i.p) : '') + '</span>' +
        (i.p ? '<span class="nb-ip">' + rub(i.p * i.q) + '</span>' : '') + '</button></li>';
    }).join('');
    $('input[name=nabor]', form).value = x.name;
    resetForm();
    btnA.textContent = 'В корзину'; btnA.disabled = false; note.textContent = '';
    bg.hidden = false; document.body.style.overflow = 'hidden';
    $('.nb-w', bg).scrollTop = 0;
    $('.nb-x', bg).focus({ preventScroll: true });
  }
  function close() {
    if (bg.hidden) return;
    bg.hidden = true; document.body.style.overflow = '';
    if (lastBtn && lastBtn.focus) try { lastBtn.focus({ preventScroll: true }); } catch (e) {}
  }
  window.n8Nabor = { open: function (a, from) { open(read(a), from); }, close: close };

  /* ---------- события ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t.closest) return;
    var b = t.closest('article.sc .sc-more, article.sc .sc-order');
    if (b) {
      e.preventDefault(); e.stopImmediatePropagation();
      open(read(b.closest('article.sc')), b);
      return;
    }
    var hf = t.closest('a.hf-c[href*="#nabor-"]');
    if (hf) { e.preventDefault(); e.stopImmediatePropagation(); fromLink(hf); return; }
    if (bg.hidden) return;
    if (t === bg || t.closest('.nb-x')) { close(); return; }
    if (t.closest('#nbA') && cur) {
      var rows = cur.items.map(function (i) { return { id: i.id, name: i.n, price: i.p, qty: i.q }; });
      if (window.ProkatShell && ProkatShell.cart) ProkatShell.cart.add(rows);
      btnA.textContent = 'В корзине'; btnA.disabled = true;
      note.textContent = 'Набор в корзине. Корзина сверху справа.';
    }
  }, true);

  /* форма: телефон и согласие проверяем до общего обработчика заявок shell.js (он сам ставит «Спасибо…» и «Принято») */
  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (!f.classList || !f.classList.contains('nb-f')) return;
    var m = $('.fmsg', f), t = $('input[data-tel]', f), a = $('input[data-agree]', f), sb = $('.o-go', f);
    var bad = function (msg, el) { e.preventDefault(); e.stopImmediatePropagation(); m.textContent = msg; if (el) el.focus({ preventScroll: true }); };
    if (sb && sb.disabled) { e.preventDefault(); e.stopImmediatePropagation(); return; } /* заявка уже отправлена: второй раз не пишем */
    var svz = window.ProkatSvyaz && $('.svz-sp', f);
    if (svz) { var se = ProkatSvyaz.err(f); if (se) return bad(se); }
    else {
      if (t && t.digits && t.digits() < 10) return bad('Введите телефон полностью', t);
      if (a && !a.checked) return bad('Отметьте согласие на обработку данных', a);
    }
    var nm = $('input[data-name]', f);
    f.dataset.ok = 'Спасибо, заявка на набор «' + (cur ? cur.name : '') + '» принята. Менеджер перезвонит в рабочее время.';
    var val = function (n) { var el = f.elements[n]; return el ? el.value.trim() : ''; };
    var ex = { nabor: cur ? cur.name : '', slug: cur ? cur.slug : '', sum: cur ? cur.sum : 0, povod: cur ? cur.povod : PAGE_POVOD };
    if (svz) ProkatSvyaz.lead(f, ex);
    else window.P6LEADS.push({ name: nm ? nm.value.trim() : '', tel: t ? t.value : '', nabor: ex.nabor, slug: ex.slug, sum: ex.sum, povod: ex.povod, agree: true });
  }, true);

  /* Esc: закрывает только верхнее окно (окно позиции и форма заказа закрываются своими обработчиками) */
  var pbg = $('#pbg'), obg = $('#obg'), busy = false;
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') busy = !!((pbg && !pbg.hidden) || (obg && !obg.hidden)); }, true);
  document.addEventListener('keydown', function (e) {
    if (bg.hidden) return;
    if (e.key === 'Escape' && !busy) { close(); return; }
    if (e.key === 'Tab' && !busy) {
      var f = $$('button,a[href],input,textarea', bg).filter(function (x) { return !x.disabled && x.offsetParent; });
      if (!f.length) return;
      var i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
  });
  /* окно позиции и заказа сбрасывают прокрутку страницы при закрытии: наше окно остаётся открытым */
  [pbg, obg].forEach(function (el) {
    if (el) new MutationObserver(function () { if (el.hidden && !bg.hidden) document.body.style.overflow = 'hidden'; }).observe(el, { attributes: true, attributeFilter: ['hidden'] });
  });

  /* ---------- /gotovye-nabory/ и ссылки на набор: окно из страницы повода ---------- */
  var cache = {};
  function mergeItems(t) {
    var i = t.indexOf('window.PROKAT_ITEMS=');
    if (i < 0) return;
    var j = t.indexOf('</script>', i);
    try {
      var o = JSON.parse(t.slice(i + 20, j).trim().replace(/;$/, ''));
      Object.keys(o).forEach(function (k) { if (!ITEMS[k]) ITEMS[k] = o[k]; });
    } catch (err) {}
  }
  function page(url) {
    if (!cache[url]) cache[url] = fetch(url).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(function (t) { mergeItems(t); return new DOMParser().parseFromString(t, 'text/html'); });
    return cache[url];
  }
  function fromLink(link) {
    var u = new URL(link.getAttribute('href'), location.href), slug = u.hash.replace(/^#nabor-/, '');
    var go = function () { location.href = u.pathname + '?open=' + encodeURIComponent(slug) + '#nabor-' + slug; };
    page(u.pathname).then(function (d) {
      var a = d.querySelector('#nabor-' + (window.CSS && CSS.escape ? CSS.escape(slug) : slug) + ' article.sc');
      if (!a) return go();
      var x = read(a); x.povod = povodOf(u.pathname);
      open(x, link);
    }, go);
  }

  /* ---------- /<повод>/#nabor-<slug> открывает окно набора (карточка есть на странице); #nabory только прокручивает ---------- */
  function openHash() {
    var h = location.hash.match(/^#nabor-(.+)$/);
    if (!h) return;
    var slug = decodeURIComponent(h[1]);
    if (!bg.hidden && cur && cur.slug === slug) return;
    var a = $('#nabor-' + (window.CSS && CSS.escape ? CSS.escape(slug) : slug) + ' article.sc');
    if (a) open(read(a), $('.sc-more', a));
  }
  window.addEventListener('hashchange', openHash);

  /* ---------- ?open=slug и ?nabor=1 ---------- */
  var q = new URLSearchParams(location.search), os = q.get('open'), first = q.get('nabor') === '1';
  if (os || first) {
    var a = os ? $('#nabor-' + (window.CSS && CSS.escape ? CSS.escape(os) : os) + ' article.sc') : $('article.sc');
    if (a) open(read(a), $('.sc-more', a));
  }
  openHash();

  /* ---------- #nabory: картинки выше секции догружаются и сдвигают её; после загрузки довожу прокрутку, если пользователь сам не листал ---------- */
  if (location.hash === '#nabory') {
    var y0 = null, fix = function () {
      var t = document.getElementById('nabory');
      if (!t || location.hash !== '#nabory') return;
      if (y0 !== null && Math.abs(window.pageYOffset - y0) > 40) return;
      var top = t.getBoundingClientRect().top;
      if (top > 160 || top < 0) t.scrollIntoView();
      y0 = window.pageYOffset;
    };
    if (document.readyState === 'complete') setTimeout(fix, 50); else window.addEventListener('load', function () { fix(); setTimeout(fix, 400); });
  }
})();
