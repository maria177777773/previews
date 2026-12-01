(() => {
  const V = window.PV_V, CAPS = window.PV_CAPS, q = new URLSearchParams(location.search);
  const open = ['about', 'programs', 'corporate'].includes(q.get('open')) ? q.get('open') : 'about';
  const mob = matchMedia('(max-width: 768px)').matches;
  const href = (v, o) => window.CW_BASE + 'index.html?v=' + v + (o !== 'about' ? '&open=' + o : '');
  const bar = document.createElement('nav');
  bar.className = 'pv-bar'; bar.setAttribute('aria-label', 'Варианты меню');
  bar.innerHTML = '<span class="pv-l">Вариант</span>' +
    CAPS.map((c, i) => `<a class="pv-n" href="${href(i + 1, open)}" title="${c}"${i + 1 === V ? ' aria-current="page"' : ''}>${i + 1}</a>`).join('') +
    '<span class="pv-sep"></span>' +
    [['about', 'О компании'], ['programs', 'Тимбилдинг'], ['corporate', 'Корпоративы']].map(([k, t]) =>
      `<a class="pv-m" href="${href(V, k)}"${k === open ? ' aria-current="true"' : ''}>${t}</a>`).join('') +
    `<span class="pv-cap">${CAPS[V - 1]}</span>`;
  let busy = false;
  const apply = () => {
    if (busy) return; busy = true;
    document.querySelectorAll('.mega-panel img[loading="lazy"], .company-dropdown img[loading="lazy"]').forEach(i => { i.loading = 'eager'; });
    if (!mob) {
      document.querySelectorAll('details.mega-menu').forEach(d => { const w = d.dataset.kind === open; if (d.open !== w) d.open = w; });
      const dd = document.querySelector('.company-menu .company-dropdown');
      if (dd) { const w = open === 'about'; if (dd.hidden === w) dd.hidden = !w; dd.previousElementSibling?.setAttribute('aria-expanded', String(w)); }
    }
    busy = false;
  };
  const start = () => {
    const F = window.CW_BASE + 'css/fonts/', st = document.createElement('style');
    st.textContent = `@font-face{font-family:CWTT;src:url("${F}title.woff2") format("woff2");font-weight:100 900}@font-face{font-family:CWRoboto;src:url("${F}body.woff2") format("woff2");font-weight:100 900}@font-face{font-family:CCv1Roboto;src:url("${F}roboto-cyrillic.woff2") format("woff2");font-weight:100 900;unicode-range:U+400-45F,U+490-491,U+4B0-4B1,U+2116}@font-face{font-family:CCv1Roboto;src:url("${F}roboto-latin.woff2") format("woff2");font-weight:100 900;unicode-range:U+0-FF,U+2000-206F}`;
    document.head.append(st);
    if (mob) {
      const dlg = document.querySelector('#mobile-site-navigation');
      if (dlg && !dlg.open) document.querySelector('.mobile-trigger')?.click();
      setTimeout(() => {
        const t = document.querySelector('.company-mobile-toggle');
        if (t && t.getAttribute('aria-expanded') !== 'true') t.click();
        const body = document.querySelector('#mobile-site-navigation .mobile-sheet-body');
        if (body) { bar.classList.add('pv-in'); body.before(bar); } else document.body.append(bar);
        setTimeout(() => document.querySelector('.company-mobile-submenu')?.scrollIntoView({ block: 'center' }), 200);
      }, 500);
    } else {
      document.body.append(bar);
      apply();
      let n = 0;
      new MutationObserver(() => { if (n++ < 400) requestAnimationFrame(apply); })
        .observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open', 'hidden'] });
    }
  };
  if (document.readyState === 'complete') setTimeout(start, 300);
  else addEventListener('load', () => setTimeout(start, 300));
})();

// карточка акции в меню живого сайта: вырезанная фигура из слайдов, в горизонтальной рамке; это интерфейс меню, не фото проекта
(function(){function m(){document.querySelectorAll('.menu-offer-card').forEach(function(e){e.setAttribute('data-ui-snimok','')})}m();new MutationObserver(m).observe(document.documentElement,{childList:true,subtree:true})})();
