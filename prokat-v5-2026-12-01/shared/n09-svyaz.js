/* n09-svyaz: единый выбор способа связи в формах заявки (Звонок / Telegram / Max).
   window.ProkatSvyaz = { err(form), data(form), ok(form, текст_по_умолчанию), lead(form), sync(form) }
   Форма считается «нашей», если в ней есть .svz-sp. Подключается после shell.js. */
(function () {
  'use strict';
  var Q = function (s, r) { return (r || document).querySelector(s); };
  var QA = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var PH = { Telegram: '@ник или номер в Telegram', Max: 'Номер в Max или ник' };
  var DEF_OK = 'Спасибо, заявка принята. Перезвоним в течение 15 минут.';

  function mode(f) { var r = Q('input[data-sp]:checked', f); return r ? r.value : 'Звонок'; }
  function digits(t) { return t.digits ? t.digits() : String(t.value || '').replace(/\D/g, '').length; }
  function foc(el) { if (el) { try { el.focus({ preventScroll: true }); } catch (_) {} } }

  function sync(f) {
    if (!f || !Q('.svz-sp', f)) return;
    var m = mode(f), tel = Q('.svz-tel', f), nik = Q('.svz-nik', f), ni = Q('input[data-nik]', f);
    if (tel) tel.hidden = m !== 'Звонок';
    if (nik) nik.hidden = m === 'Звонок';
    if (ni && PH[m]) ni.placeholder = PH[m];
  }

  function err(f) {
    var m = mode(f), a = Q('input[data-agree]', f);
    if (m === 'Звонок') {
      var t = Q('input[data-tel]', f);
      if (t && digits(t) < 10) { foc(t); return 'Введите телефон полностью'; }
    } else {
      var n = Q('input[data-nik]', f);
      if (!n || n.value.trim().length < 3) { foc(n); return 'Напишите ник или номер'; }
    }
    if (a && !a.checked) { foc(a); return 'Отметьте согласие на обработку данных'; }
    return '';
  }

  function data(f) {
    var o = {}, m = mode(f), nm = Q('input[data-name]', f), t = Q('input[data-tel]', f), n = Q('input[data-nik]', f), a = Q('input[data-agree]', f);
    o.name = nm ? nm.value.trim() : '';
    o.sposob = m;
    o.kontakt = m === 'Звонок' ? (t ? t.value : '') : (n ? n.value.trim() : '');
    if (m === 'Звонок') o.tel = t ? t.value : '';
    QA('input[type=hidden][name]', f).forEach(function (h) { o[h.name] = h.value; });
    o.agree = a ? a.checked : true;
    return o;
  }

  function ok(f, def) {
    var m = mode(f);
    if (m === 'Звонок') return def || DEF_OK;
    return 'Спасибо, заявка принята. Напишем вам в ' + m + ' в течение 15 минут.';
  }

  function lead(f, extra) {
    var o = data(f), k;
    if (extra) for (k in extra) if (Object.prototype.hasOwnProperty.call(extra, k)) o[k] = extra[k];
    (window.P6LEADS = window.P6LEADS || []).push(o);
    return o;
  }

  document.addEventListener('change', function (e) {
    var i = e.target;
    if (!i || !i.matches || !i.matches('input[data-sp], input[data-agree]')) return;
    var f = i.form || i.closest('form');
    if (i.matches('input[data-sp]')) sync(f);
    var msg = Q('.fmsg', f);
    if (msg) msg.textContent = '';
  });
  document.addEventListener('input', function (e) {
    var i = e.target;
    if (!i || !i.matches || !i.matches('input[data-nik], input[data-tel]')) return;
    var f = i.form || i.closest('form');
    var msg = f && Q('.fmsg', f);
    if (msg && msg.textContent) msg.textContent = '';
  });
  document.addEventListener('reset', function (e) { var f = e.target; setTimeout(function () { sync(f); }, 0); }, true);

  window.ProkatSvyaz = { err: err, data: data, ok: ok, lead: lead, sync: sync };
  QA('form').forEach(sync);
})();
