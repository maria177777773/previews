(function () {
  'use strict';
  var MONTHS = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
  var TIMES = ['10:00', '10:30', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'];
  var PLACE = 'видеосвязь';
  var DAYS = 5;
  // нерабочие праздничные дни (день.месяц)
  var HOLIDAYS = ['31.12', '1.1', '2.1', '3.1', '4.1', '5.1', '6.1', '7.1', '8.1', '23.2', '8.3', '1.5', '9.5', '12.6', '4.11'];
  function $(id) { return document.getElementById(id); }

  // учебная занятость: одна и та же дата всегда даёт одни и те же свободные окна
  function taken(date, i) {
    return (date.getDate() * 7 + date.getMonth() * 3 + i * 5) % 8 < 3;
  }
  function past(date, time, now) {
    var p = time.split(':');
    return new Date(date.getFullYear(), date.getMonth(), date.getDate(), +p[0], +p[1]) <= now;
  }
  // ближайшие рабочие дни, начиная с сегодняшнего
  function buildDays(now) {
    var out = [], d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    while (out.length < DAYS) {
      if (d.getDay() !== 0 && d.getDay() !== 6 && HOLIDAYS.indexOf(d.getDate() + '.' + (d.getMonth() + 1)) < 0) {
        var slots = TIMES.map(function (t, i) { return { t: t, full: past(d, t, now) || taken(d, i) }; });
        var free = slots.some(function (s) { return !s.full; });
        // сегодняшний день без свободных окон не показываем
        if (free) out.push({ lab: d.getDate() + ' ' + MONTHS[d.getMonth()], date: new Date(d), slots: slots });
      }
      d.setDate(d.getDate() + 1);
    }
    return out;
  }

  var day = null, time = null, booked = null;

  function open(n) {
    [1, 2, 3].forEach(function (i) {
      $('st' + i).classList.toggle('open', i === n);
    });
    sync();
  }
  function sync() {
    [1, 2, 3].forEach(function (i) {
      $('st' + i).querySelector('.shead').setAttribute('aria-expanded', $('st' + i).classList.contains('open'));
    });
    $('st2').querySelector('.shead').disabled = !day;
    $('st3').querySelector('.shead').disabled = !time;
    $('st1').classList.toggle('done', !!day);
    $('st2').classList.toggle('done', !!time);
    $('v1').textContent = day ? day.lab : '';
    $('v2').textContent = time || '';
    $('sum').textContent = time ? day.lab + ' · ' + time : '';
    $('btn').disabled = !time;
  }
  function button(cls, pressed) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = cls;
    b.setAttribute('aria-pressed', pressed);
    return b;
  }
  function pick(list, el) {
    list.querySelectorAll('button').forEach(function (x) {
      x.classList.toggle('on', x === el);
      x.setAttribute('aria-pressed', x === el);
    });
  }

  function showSlots() {
    var box = $('slots');
    box.textContent = '';
    day.slots.forEach(function (x) {
      var b = button('slot' + (x.full ? ' full' : ''), false);
      b.disabled = x.full;
      var tt = document.createElement('span'), ss = document.createElement('span');
      tt.className = 'tt'; tt.textContent = x.t;
      ss.className = 'ss'; ss.textContent = x.full ? 'мест нет' : PLACE;
      b.append(tt, ss);
      b.onclick = function () {
        time = x.t;
        pick(box, b);
        // выбранное время остаётся на экране, шаг подтверждения раскрывается ниже
        $('st3').classList.add('open');
        sync();
      };
      box.appendChild(b);
    });
  }

  function reset() {
    day = null; time = null;
    var box = $('days');
    box.textContent = '';
    $('slots').textContent = '';
    buildDays(new Date()).forEach(function (d) {
      var b = button('dayb', false);
      b.textContent = d.lab;
      b.onclick = function () {
        day = d; time = null;
        pick(box, b);
        showSlots();
        $('st2').classList.add('open');
        $('st3').classList.remove('open');
        sync();
      };
      box.appendChild(b);
    });
    open(1);
  }

  function showBooked() {
    $('steps').hidden = true;
    $('was').hidden = true;
    $('when').textContent = booked.text;
    $('ok').classList.add('shown');
    $('ok').focus({ preventScroll: true });
    $('ok').scrollIntoView({ block: 'nearest' });
  }

  document.querySelectorAll('.shead').forEach(function (h) {
    h.onclick = function () { open(+h.dataset.step); };
  });
  $('btn').onclick = function () {
    if (!time) return;
    // пока страница была открыта, это время могло пройти
    if (past(day.date, time, new Date())) { reset(); return; }
    booked = { text: day.lab + ' в ' + time };
    showBooked();
  };
  $('again').onclick = function () {
    $('ok').classList.remove('shown');
    $('wasWhen').textContent = booked.text;
    $('was').hidden = false;
    $('steps').hidden = false;
    reset();
    $('was').scrollIntoView({ block: 'start' });
    $('days').querySelector('button').focus({ preventScroll: true });
  };
  $('keep').onclick = showBooked;

  reset();
})();
