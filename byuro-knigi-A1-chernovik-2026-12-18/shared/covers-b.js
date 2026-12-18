/* Обложки варианта Б: деловой журнал. Акцент берётся из CSS-переменной --accent страницы. */
(function () {
  var B = window.Byuro, e = B.esc, h = B.hyph, ACC = 'var(--accent, #1f45c6)';
  function sub(v) { return v.subtitle ? '<div class="s">' + e(v.subtitle) + '</div>' : ''; }
  B.registerCovers('b', [
    {
      id: 'bdelo', name: 'Деловой', bg: '#faf9f6', ink: '#141414', endpaper: ACC, board: '#faf9f6',
      spine: { bg: '#faf9f6', color: '#141414', font: '"Playfair Display", serif', weight: 700 },
      fonts: ['700 {} "Playfair Display"', '500 {} "Inter"', '400 {} "Inter"'],
      render: function (v) {
        return '<div class="band"></div><div class="a">' + e(v.author) + '</div>' +
          '<div class="t" style="font-size:' + B.sz(v.title, 11.6, { chars: 18, font: '700 {} "Playfair Display"', box: 84 }) + '">' + h(v.title) + '</div>' +
          '<div class="ft"><div class="r"></div>' + sub(v) + '</div>';
      }
    },
    {
      id: 'bugol', name: 'Угольный', bg: '#141414', ink: '#faf9f6', endpaper: ACC, board: '#141414',
      spine: { bg: '#141414', color: '#faf9f6', font: '"Inter", sans-serif', weight: 600 },
      fonts: ['700 {} "Inter"', '500 {} "Inter"'],
      render: function (v) {
        return '<div class="sq"></div>' +
          '<div class="t" style="font-size:' + B.sz(v.title, 11, { chars: 18, font: '700 {} "Inter"', box: 84 }) + '">' + h(v.title) + '</div>' +
          '<div class="ft">' + sub(v) + '<div class="a">' + e(v.author) + '</div></div>';
      }
    },
    {
      id: 'baktsent', name: 'Акцент', bg: ACC, ink: '#faf9f6', endpaper: '#faf9f6', board: ACC,
      spine: { bg: ACC, color: '#faf9f6', font: '"Playfair Display", serif', weight: 400 },
      fonts: ['italic 400 {} "Playfair Display"', '600 {} "Inter"', '400 {} "Inter"'],
      render: function (v) {
        return '<div class="a">' + e(v.author) + '</div>' +
          '<div class="t" style="font-size:' + B.sz(v.title, 12.6, { chars: 18, font: 'italic 400 {} "Playfair Display"', box: 82 }) + '">' + h(v.title) + '</div>' + sub(v);
      }
    },
    {
      id: 'bkolonka', name: 'Колонка', bg: '#faf9f6', ink: '#141414', endpaper: ACC, board: '#faf9f6',
      spine: { bg: ACC, color: '#faf9f6', font: '"Inter", sans-serif', weight: 600 },
      fonts: ['700 {} "Playfair Display"', '600 {} "Inter"', '400 {} "Inter"'],
      render: function (v) {
        return '<div class="st"></div><div class="a">' + e(v.author) + '</div>' +
          '<div class="t" style="font-size:' + B.sz(v.title, 10.4, { chars: 16, font: '700 {} "Playfair Display"', box: 63 }) + '">' + h(v.title) + '</div>' + sub(v);
      }
    }
  ]);
})();
