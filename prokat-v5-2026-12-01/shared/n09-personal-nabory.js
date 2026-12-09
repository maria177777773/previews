/* n09: готовые наборы на страницах персонала. Кнопка «Добавить в корзину» кладёт весь состав в корзину;
   в окне набора (#nbg, n08-naborokno.js) единицы людей вместо «шт» и цена без «за сутки». */
(function () {
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var NB = ' ';
  var LYUDI = { 'ps-095e686e': 1 }; /* люди-услуги из каталога, тот же список в sekciya.py */
  function unit(id, q) {
    if (id === 'per-01a') return q + NB + 'ч';
    if (id === 'per-07') return q + NB + (q === 1 ? 'пара' : 'пары');
    if (id.indexOf('per-') === 0 || LYUDI[id]) return q + NB + 'чел.';
    return q + NB + 'шт';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('article.sc .sc-add');
    if (!b) return;
    e.preventDefault();
    if (b.disabled) return;
    var rows = $$('.sc-i li[data-id]', b.closest('article.sc')).map(function (l) {
      return { id: l.dataset.id, name: l.dataset.n, price: +l.dataset.p, qty: +l.dataset.q || 1 };
    });
    if (window.ProkatShell && ProkatShell.cart) ProkatShell.cart.add(rows);
    b.disabled = true; b.textContent = 'Набор в корзине';
  });
  var bg = document.getElementById('nbg');
  if (!bg) return;
  function fix() {
    if (bg.hidden || !document.querySelector('.n09-nab')) return;
    $$('#nbI [data-item]', bg).forEach(function (x) {
      var q = $$('.nb-iq', x)[0];
      if (q) { var t = unit(x.dataset.item, +x.dataset.q || 1) + (q.dataset.u || ''); if (q.textContent !== t) q.textContent = t; }
    });
    var c = document.getElementById('nbC');
    if (c) { var s = c.querySelector('small'); var t = 'за набор. Доставку техники посчитает менеджер.'; if (s && s.textContent !== t) s.textContent = t;
      if (c.firstChild && c.firstChild.nodeType === 3 && c.firstChild.nodeValue.indexOf('от ') !== 0) c.firstChild.nodeValue = 'от ' + c.firstChild.nodeValue; }
  }
  new MutationObserver(fix).observe(bg, { attributes: true, attributeFilter: ['hidden'], childList: true, subtree: true, characterData: true });
})();
