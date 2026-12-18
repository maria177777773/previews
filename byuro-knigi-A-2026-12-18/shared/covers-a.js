/* Обложки варианта А: 6 смелых и 3 классические. Подключать после book.js. */
(function () {
  var B = window.Byuro, e = B.esc, h = B.hyph;
  function sub(v) { return v.subtitle ? '<div class="s">' + e(v.subtitle) + '</div>' : ''; }
  B.registerCovers('a', [
    {
      id: 'plakat', name: 'Плакат', kind: 'смелая',
      bg: '#e4472b', ink: '#fff3e4', endpaper: '#1d120d', board: '#e4472b',
      spine: { bg: '#e4472b', color: '#fff3e4', font: '"Oswald", sans-serif', weight: 700, upper: true },
      fonts: ['700 {} "Oswald"', '500 {} "Oswald"', '400 {} "Oswald"'],
      render: function (v) {
        var lines = B.lines(v.title.toUpperCase(), 7, 13);
        var r = B.fitLines(lines, '700 {} "Oswald"', 86, 92, 0.94, 34);
        return '<div class="a">' + e(v.author) + '</div><div class="t">' +
          r.map(function (x) { return '<span style="font-size:' + x.f.toFixed(2) + 'cqw">' + e(x.t) + '</span>'; }).join('') +
          '</div>' + sub(v);
      }
    },
    {
      id: 'znak', name: 'Знак', kind: 'смелая',
      bg: '#f3c623', ink: '#121212', endpaper: '#121212', board: '#f3c623',
      spine: { bg: '#f3c623', color: '#121212', font: '"Onest", sans-serif', weight: 800 },
      fonts: ['800 {} "Onest"', '500 {} "Onest"'],
      render: function (v) {
        return '<div class="a">' + e(v.author) + '</div>' +
          '<svg viewBox="0 0 200 140" aria-hidden="true"><circle cx="72" cy="70" r="62" fill="#121212"/><circle cx="128" cy="70" r="62" fill="none" stroke="#121212" stroke-width="5"/>' +
          '<path d="M100 14.7 A62 62 0 0 1 100 125.3 A62 62 0 0 1 100 14.7Z" fill="#f3c623"/></svg>' +
          '<div class="t" style="font-size:' + B.sz(v.title, 9.4, { chars: 22, font: '800 {} "Onest"', box: 84 }) + '">' + h(v.title) + '</div>' + sub(v);
      }
    },
    {
      id: 'bukvica', name: 'Буквица', kind: 'смелая',
      bg: '#0e3b3c', ink: '#eadcc0', endpaper: '#eadcc0', board: '#0e3b3c',
      spine: { bg: '#0e3b3c', color: '#eadcc0', font: '"Playfair Display", serif', weight: 700 },
      fonts: ['900 {} "Playfair Display"', 'italic 700 {} "Playfair Display"', '500 {} "Onest"'],
      render: function (v) {
        var L = (v.title.trim()[0] || 'К').toUpperCase();
        return '<div class="L">' + e(L) + '</div><div class="a">' + e(v.author) + '</div>' +
          '<div class="t" style="font-size:' + B.sz(v.title, 10.5, { chars: 20, font: 'italic 700 {} "Playfair Display"', box: 84 }) + '">' + h(v.title) + '</div>' + sub(v);
      }
    },
    {
      id: 'ruka', name: 'От руки', kind: 'смелая',
      bg: '#2443d0', ink: '#ffffff', endpaper: '#f4efe4', board: '#2443d0',
      spine: { bg: '#2443d0', color: '#ffffff', font: '"Caveat", cursive', weight: 700 },
      fonts: ['700 {} "Caveat"', '600 {} "Onest"', '400 {} "Onest"'],
      render: function (v) {
        return '<div class="t" style="font-size:' + B.sz(v.title, 17, { chars: 16, font: '700 {} "Caveat"', box: 84 }) + '">' + h(v.title) +
          '<svg viewBox="0 0 240 24" aria-hidden="true"><path d="M3 15 C40 6 80 20 120 12 S200 4 237 14" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/></svg></div>' +
          '<div class="a">' + e(v.author) + '</div>' + sub(v);
      }
    },
    {
      id: 'popolam', name: 'Две половины', kind: 'смелая',
      bg: '#f2ede4', ink: '#141414', endpaper: '#141414', board: '#141414',
      spine: { bg: '#141414', color: '#f2ede4', font: '"Unbounded", sans-serif', weight: 700 },
      fonts: ['700 {} "Unbounded"', '400 {} "Unbounded"'],
      render: function (v) {
        var fs = B.sz(v.title, 8.6, { chars: 22, font: '700 {} "Unbounded"', box: 86 });
        return '<div class="cv-half"></div><div class="a">' + e(v.author) + '</div>' +
          '<div class="t" style="font-size:' + fs + '">' + h(v.title) + '</div>' +
          '<div class="m" style="font-size:' + fs + '">' + h(v.title) + '</div>' + sub(v);
      }
    },
    {
      id: 'liniya', name: 'Одна линия', kind: 'смелая',
      bg: '#0f2a1e', ink: '#c6f432', endpaper: '#c6f432', board: '#0f2a1e',
      spine: { bg: '#0f2a1e', color: '#c6f432', font: '"Unbounded", sans-serif', weight: 500 },
      fonts: ['500 {} "Unbounded"', '400 {} "Onest"'],
      render: function (v) {
        return '<div class="t" style="font-size:' + B.sz(v.title, 8.6, { chars: 22, font: '500 {} "Unbounded"', box: 84 }) + '">' + h(v.title) + '</div>' +
          '<svg viewBox="0 0 200 160" aria-hidden="true"><path d="M-5 140 H36 C52 140 58 96 98 104 C92 70 120 52 132 70 C142 86 112 98 102 104 C142 96 148 140 164 140 H205" fill="none" stroke="#c6f432" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
          '<div class="a">' + e(v.author) + '</div>';
      }
    },
    {
      id: 'antikva', name: 'Антиква', kind: 'классика',
      bg: '#efe8da', ink: '#2a241d', endpaper: '#6b2d2a', board: '#efe8da',
      spine: { bg: '#2a241d', color: '#efe8da', font: '"Cormorant Garamond", serif', weight: 600, upper: true },
      fonts: ['600 {} "Cormorant Garamond"', 'italic 400 {} "Cormorant Garamond"'],
      render: function (v) {
        return '<div class="fr"></div><div class="a" style="font-size:' + B.sz(v.author, 4.8, { chars: 60, upper: true, font: '600 {} "Cormorant Garamond"', box: 60 }) + '">' + e(v.author) + '</div>' +
          '<div class="t" style="font-size:' + B.sz(v.title, 11, { chars: 18, font: '600 {} "Cormorant Garamond"', box: 74 }) + '">' + h(v.title) + '</div>' +
          '<svg viewBox="0 0 40 20" aria-hidden="true"><path d="M20 2 L30 10 L20 18 L10 10Z M0 10 H8 M32 10 H40" fill="none" stroke="#2a241d" stroke-width="1.5"/><circle cx="20" cy="10" r="2.4" fill="#2a241d"/></svg>' + sub(v);
      }
    },
    {
      id: 'tkan', name: 'Ткань и фольга', kind: 'классика',
      bg: '#5b1a24', ink: '#d8b76a', endpaper: '#d8b76a', board: '#5b1a24',
      spine: { bg: '#4d1520', color: '#d8b76a', font: '"Cormorant Garamond", serif', weight: 600, upper: true },
      fonts: ['600 {} "Cormorant Garamond"', 'italic 400 {} "Cormorant Garamond"'],
      render: function (v) {
        return '<div class="fr"></div><div class="a" style="font-size:' + B.sz(v.author, 4.6, { chars: 60, upper: true, font: '600 {} "Cormorant Garamond"', box: 54 }) + '">' + e(v.author) + '</div>' +
          '<div class="t" style="font-size:' + B.sz(v.title, 8.8, { chars: 18, upper: true, font: '600 {} "Cormorant Garamond"', box: 62 }) + '">' + h(v.title) + '</div>' + sub(v);
      }
    },
    {
      id: 'tisnenie', name: 'Слепое тиснение', kind: 'классика',
      bg: '#38444f', ink: '#cdb88a', endpaper: '#b9a77f', board: '#38444f',
      spine: { bg: '#323d47', color: '#cdb88a', font: '"Literata", serif', weight: 600 },
      fonts: ['700 {} "Literata"', '600 {} "Literata"', 'italic 400 {} "Literata"'],
      render: function (v) {
        return '<div class="a">' + e(v.author) + '</div>' +
          '<div class="t" style="font-size:' + B.sz(v.title, 11.5, { chars: 18, font: '700 {} "Literata"', box: 80 }) + '">' + h(v.title) + '</div>' + sub(v);
      }
    }
  ]);
})();
