(function () {
  var PH = {tel: '+7 (925) 123-45-67', max: '+7 (925) 123-45-67', tg: '@ник в Telegram'};
  function fmt(d) {
    d = d.slice(0, 10);
    if (!d.length) return '';
    var s = '+7 (' + d.slice(0, 3);
    if (d.length >= 3) s += ')';
    if (d.length > 3) s += ' ' + d.slice(3, 6);
    if (d.length > 6) s += '-' + d.slice(6, 8);
    if (d.length > 8) s += '-' + d.slice(8, 10);
    return s;
  }
  // цифры номера без кода страны
  function digits(v) {
    var d = v.replace(/\D/g, ''), t = v.replace(/\s/g, '');
    if (/^\+7/.test(t)) return d.slice(1);
    if (/^[78]/.test(d) && (d.length === 11 || /^[78]/.test(t))) return d.slice(1);
    return d;
  }
  // позиция курсора после n-й цифры номера (без «7» кода)
  function caretAfter(s, n) {
    if (n <= 0) return s ? 4 : 0;
    var c = 0;
    for (var i = 4; i < s.length; i++) { if (/\d/.test(s[i])) { c++; if (c === n) return i + 1; } }
    return s.length;
  }
  function digitsBefore(v, pos) {
    var h = v.slice(0, pos).replace(/\D/g, '').length;
    var dropped = v.replace(/\D/g, '').length - digits(v).length;
    return Math.max(0, h - (h > 0 ? dropped : 0));
  }
  function way(f) { return f.getAttribute('data-way') || 'tel'; }

  document.querySelectorAll('form.f').forEach(function (f) {
    var inp = f.querySelector('.fld input'), fld = f.querySelector('.fld'), st = f.querySelector('.st'), cons = f.querySelector('.cons');
    f.setAttribute('data-way', 'tel');
    var store = {tel: '', max: '', tg: ''};
    // ширина поля ввода = ширина полной маски: флажок и номер стоят группой по центру и не сдвигаются при наборе
    var m = document.createElement('span');
    m.setAttribute('aria-hidden', 'true');
    m.style.cssText = 'position:absolute;left:-9999px;top:0;visibility:hidden;white-space:pre';
    document.body.appendChild(m);
    function fitInput() {
      var cs = getComputedStyle(inp);
      m.style.fontFamily = cs.fontFamily; m.style.fontSize = cs.fontSize; m.style.fontWeight = cs.fontWeight; m.style.fontStyle = cs.fontStyle; m.style.fontVariantNumeric = cs.fontVariantNumeric; m.style.letterSpacing = cs.letterSpacing;
      m.textContent = inp.placeholder; var w = m.getBoundingClientRect().width;
      if (inp.value) { m.textContent = inp.value; w = Math.max(w, m.getBoundingClientRect().width); }
      inp.style.width = Math.ceil(w) + 2 + 'px';
    }
    fitInput();
    addEventListener('load', fitInput); addEventListener('resize', fitInput);
    if (document.fonts) document.fonts.ready.then(fitInput);
    f.querySelectorAll('.way').forEach(function (b) {
      b.addEventListener('click', function () {
        store[way(f)] = inp.value;
        f.querySelectorAll('.way').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        var w = b.getAttribute('data-way');
        f.setAttribute('data-way', w);
        inp.type = w === 'tg' ? 'text' : 'tel';
        inp.inputMode = w === 'tg' ? 'text' : 'tel';
        inp.placeholder = PH[w];
        inp.setAttribute('aria-label', w === 'tg' ? 'Ник в Telegram' : 'Телефон');
        inp.value = store[w] || (w === 'max' ? store.tel : '') || '';
        fld.classList.remove('err'); if (st) { st.textContent = ''; st.className = 'st'; }
        fitInput();
      });
    });
    inp.addEventListener('keydown', function (e) {
      if (way(f) === 'tg' || e.key !== 'Backspace') return;
      var v = inp.value, a = inp.selectionStart, z = inp.selectionEnd;
      if (a !== z) return;
      var p = a;
      while (p > 0 && !/\d/.test(v[p - 1])) p--;
      if (p <= 2) { if (v.replace(/\D/g, '').length <= 1) { inp.value = ''; } e.preventDefault(); return; }
      e.preventDefault();
      var n = digitsBefore(v, p);
      var d = digits(v);
      d = d.slice(0, n - 1) + d.slice(n);
      inp.value = fmt(d);
      var c = caretAfter(inp.value, n - 1);
      inp.setSelectionRange(c, c);
    });
    inp.addEventListener('input', function () {
      fld.classList.remove('err');
      if (way(f) === 'tg') {
        var t = inp.value.replace(/\s+/g, '').replace(/^@+/, '').replace(/^(https?:\/\/)?t\.me\//i, '').replace(/^@+/, '');
        inp.value = t ? '@' + t : '';
        fitInput();
        return;
      }
      var v = inp.value, pos = inp.selectionStart;
      var n = digitsBefore(v, pos);
      var d = digits(v);
      inp.value = fmt(d);
      var c = caretAfter(inp.value, Math.min(n, d.length));
      if (document.activeElement === inp) inp.setSelectionRange(c, c);
    });
    var box = cons.querySelector('input');
    box.addEventListener('change', function () { cons.classList.remove('err'); });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var w = way(f), v = inp.value, ok = w === 'tg' ? /^@[A-Za-z0-9_]{5,32}$/.test(v) : digits(v).length === 10;
      st.className = 'st';
      if (!ok) { fld.classList.add('err'); st.classList.add('bad'); st.textContent = w === 'tg' ? 'Укажите ник в Telegram' : 'Укажите номер полностью'; inp.focus(); return; }
      if (!box.checked) { cons.classList.add('err'); st.classList.add('bad'); st.textContent = 'Отметьте согласие на обработку данных'; return; }
      st.textContent = 'Спасибо! Скоро свяжемся';
    });
  });
  var x = document.querySelector('.x');
  if (x) x.addEventListener('click', function () {
    var p = document.querySelector('.pop'), o = document.querySelector('.ov');
    p.style.display = 'none'; o.style.display = 'none';
    setTimeout(function () { p.style.display = ''; o.style.display = ''; }, 1200);
  });
  // высота для страницы-подборки
  function postH() { try { parent.postMessage({formyH: Math.ceil(document.body.getBoundingClientRect().height)}, '*'); } catch (e) {} }
  if (document.body.classList.contains('k-inl') && parent !== window) {
    addEventListener('load', postH); addEventListener('resize', postH);
    if (document.fonts) document.fonts.ready.then(postH);
    try { new ResizeObserver(postH).observe(document.body); } catch (e) {}
  }
})();
