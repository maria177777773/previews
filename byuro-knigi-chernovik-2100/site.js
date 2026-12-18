/* Бюро авторской книги, v3: обложки с живыми надписями, книга, полка */
(function () {
  var B = window.Byuro;
  var IMG = 'img/covers/webp/';

  /* шаблоны обложек: картинка + надпись поверх, правила из proba/oblozhki.html */
  var C = [
    ['c01', 'c01-portret', 'Портрет', '800 {} "Unbounded"', '#2e4194', '#ffffff', 'Unbounded', 800, true],
    ['c02', 'c02-maslo', 'Масло', 'italic 600 {} "Cormorant Garamond"', '#597068', '#ffffff', 'Cormorant Garamond', 600, false],
    ['c03', 'c03c-plakat', 'Плакат', '400 {} "Rubik Mono One"', '#9aa895', '#1d2fb8', 'Rubik Mono One', 400, false],
    ['c04', 'c04-kollazh', 'Коллаж', '400 {} "Oi"', '#bc5f8a', '#ffffff', 'Unbounded', 800, true],
    ['c05', 'c05-botanika', 'Ботаника', '700 {} "Playfair Display SC"', '#504c38', '#f6c9d6', 'Playfair Display SC', 700, false],
    ['c06', 'c06-gorod', 'Город', '400 {} "Yeseva One"', '#595070', '#ffffff', 'Yeseva One', 400, false],
    ['c07', 'c07b-abstrakciya', 'Абстракция', '400 {} "Dela Gothic One"', '#b41b46', '#ffffff', 'Dela Gothic One', 400, false],
    ['c08', 'c08-neon', 'Неон', '400 {} "Ruslan Display"', '#25111e', '#ff6fc0', 'Russo One', 400, true],
    ['c09', 'c09-tkan-izumrud', 'Изумрудная ткань', '700 {} "Cormorant SC"', '#0e461d', '#e0a777', 'Cormorant SC', 700, false],
    ['c10', 'c10-tkan-folga', 'Синяя ткань с золотом', '700 {} "Playfair Display SC"', '#16203a', '#e2c071', 'Playfair Display SC', 700, false],
    ['c11', 'c11-tkan-bordo', 'Бордовая ткань с серебром', '400 {} "Tenor Sans"', '#5e1a22', '#d7d9dd', 'Tenor Sans', 400, true]
  ];
  var FOIL = { c09: ' copper', c10: ' foil', c11: ' silver' };
  var EXTRA = ['800 {} "Unbounded"', '400 {} "Russo One"', '400 {} "Playfair Display SC"'];

  function nb(s) { return s.replace(/(^|\s)([а-яёА-ЯЁ]{1,2})\s/g, '$1$2 '); }
  function txt(s) { return nb(B.esc(s)); }

  var list = C.map(function (c) {
    var id = c[0];
    return {
      id: id, name: c[2],
      fonts: [c[3]].concat(EXTRA),
      bg: c[4], ink: c[5], endpaper: c[4],
      spine: { bg: c[4], color: c[5], font: '"' + c[6] + '"', weight: c[7], upper: c[8] },
      backBg: c[4], backInk: c[5],
      render: function (v) {
        var t = txt(v.title), a = txt(v.author), f = FOIL[id] || '';
        var long = id === 'c04' && v.title.length > 16 ? ' long' : '';
        if (id === 'c03') t = t.replace(/,/g, '<span class="cm">,</span>');
        return '<div class="cvi ' + id + long + '" data-img="' + c[1] + '"><div class="lab">' +
          '<p class="t' + f + '">' + t + '</p><p class="a' + f + '">' + a + '</p></div></div>';
      }
    };
  });
  var NAMES = {}; C.forEach(function (c) { NAMES[c[0]] = c[2]; });

  B.registerCovers('v3', list);
  B.init({
    key: 'byuro-v3', set: 'v3',
    defaults: { author: 'Мария Варламова', title: 'Хочу увидеть, как это сделано', subtitle: '50 событий мира', cover: 'c10' }
  });

  var book = B.book(document.getElementById('book'), {
    controls: false, tilt: true,
    label: 'Объёмная книга. Потяните, чтобы повернуть. Нажмите, чтобы раскрыть.',
    blurb: 'Книга собрана по интервью с автором: от первого разговора до тиража за 60 дней.',
    pages: {
      left: function () {
        return '<div class="bk-pg"><div class="bk-pg-n">01</div>' +
          '<div class="bk-pg-h">С чего всё началось</div>' +
          '<div class="bk-pg-p">Первая глава складывается из первого интервью. Автор рассказывает, литературный редактор собирает текст и сверяет его с автором.</div></div>';
      }
    }
  });

  var shelf = document.getElementById('shelf');
  B.gallery(shelf, { set: 'v3', label: 'Полка бюро: обложки для примерки' });

  /* фон и подгонка надписей: после всех подписок модуля */
  B.on(function (v) {
    document.querySelectorAll('.cvi').forEach(function (cv) {
      var big = !!cv.closest('.bk-stage');
      cv.style.backgroundImage = 'url(' + IMG + cv.getAttribute('data-img') + (big ? '' : '-400') + '.webp)';
      fit(cv);
    });
    var now = document.getElementById('now');
    if (now) now.textContent = NAMES[v.cover] || '';
  });

  /* fit: кегль названия уменьшается на 5%, пока самое длинное слово не влезет по ширине,
     а блок не влезет в свою зону (или в 44% высоты обложки, если зона не задана) */
  function fit(cv) {
    var lab = cv.querySelector('.lab'), t = cv.querySelector('.t'), a = cv.querySelector('.a');
    var H = cv.clientHeight; if (!H) return;
    var fixed = getComputedStyle(lab).bottom !== 'auto';
    function wide(e) { return e.scrollWidth > e.clientWidth + 1; }
    /* --tmax: доля высоты обложки под название, чтобы текст не заходил на рисунок */
    var tmax = parseFloat(getComputedStyle(cv).getPropertyValue('--tmax')) || 1;
    function over() { return wide(t) || wide(a) || t.offsetHeight > H * tmax || (fixed ? lab.scrollHeight > lab.clientHeight + 4 : lab.offsetHeight > H * 0.44); }
    var fs = parseFloat(getComputedStyle(t).fontSize), fa = parseFloat(getComputedStyle(a).fontSize), n = 0;
    while (over() && n++ < 40) {
      if (wide(t) || t.offsetHeight > H * tmax || !wide(a)) { fs *= 0.95; t.style.fontSize = fs + 'px'; }
      else { fa *= 0.95; a.style.fontSize = fa + 'px'; }
    }
    cv.setAttribute('data-fit', n);
  }

  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { B.refresh(); });

  /* одна кнопка: раскрыть или закрыть, подпись следит за состоянием книги */
  var bOpen = document.getElementById('bk-open');
  function sync() { var o = book.stage.classList.contains('is-open'); bOpen.textContent = o ? 'Закрыть книгу' : 'Раскрыть книгу'; }
  bOpen.addEventListener('click', function () { book.open(!book.state().open); });
  new MutationObserver(sync).observe(book.stage, { attributes: true, attributeFilter: ['class'] });
  sync();

  /* стрелки полки */
  document.querySelectorAll('.shelf-nav .sq').forEach(function (b) {
    b.addEventListener('click', function () {
      shelf.scrollBy({ left: Number(b.getAttribute('data-dir')) * shelf.clientWidth * 0.8, behavior: 'smooth' });
    });
  });
  function arrows() {
    var nav = document.querySelectorAll('.shelf-nav .sq');
    nav[0].disabled = shelf.scrollLeft < 4;
    nav[1].disabled = shelf.scrollLeft + shelf.clientWidth > shelf.scrollWidth - 4;
  }
  shelf.addEventListener('scroll', arrows, { passive: true });
  window.addEventListener('resize', arrows);
  arrows();

  /* выбранная обложка видна на полке после загрузки */
  var sel = shelf.querySelector('[aria-pressed="true"]');
  if (sel) shelf.scrollLeft = Math.max(0, sel.offsetLeft - shelf.clientWidth / 2 + sel.offsetWidth / 2);
})();
