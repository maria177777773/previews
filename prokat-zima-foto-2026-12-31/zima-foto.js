(() => {
  const main = document.querySelector('main[data-event]');
  if (!main) return;
  const event = main.dataset.event;
  const covers = {"23-fevralya": [100, "media/n3112/zima-foto/kovbojskij-tir-800.webp", [[1, 39, 33]]], "tatyanin-den": [177, "media/n3112/zima-foto/kalejdoskop-v-nabore-800.webp", [[1, 65, 31]]]};
  const banners = {"14-fevralya": ["media/n3112/zima-foto/14-fevralya-podbor-800.webp", 800, 800, "Световое сердце для фотозоны"], "8-marta": ["media/n3112/zima-foto/8-marta-podbor-600.webp", 600, 600, "Цветы весенней фотозоны"], "maslenitsa": ["media/n3112/zima-foto/maslenitsa-podbor-479.webp", 479, 479, "Самовар и блины на выездном столе"]};
  const cover = covers[event];
  if (cover && typeof packs !== 'undefined' && typeof pins !== 'undefined') {
    const [index, file, points] = cover;
    packs[index][5] = file;
    pins[index] = points;
  }
  const banner = banners[event];
  const image = main.querySelector('#packs15 .pick43 .person44 img');
  if (banner && image) {
    const [file, width, height, alt] = banner;
    image.removeAttribute('srcset');
    image.removeAttribute('sizes');
    image.src = file;
    image.width = width;
    image.height = height;
    image.alt = alt;
  }
  for (const details of main.querySelectorAll('#questions details')) {
    const mark = details.querySelector('summary i');
    if (mark) details.addEventListener('toggle', () => {
      mark.textContent = details.open ? '−' : '+';
    });
  }
  if (event === 'tatyanin-den') {
    const year = [...document.querySelectorAll('footer .bottom span')].find(node => /^© \d{4}/.test(node.textContent));
    if (year) year.textContent = year.textContent.replace(/\d{4}/, new Date().getFullYear());
  }
  if (event === 'tatyanin-den' || event === '23-fevralya') {
    const opener = document.querySelector('.guide20 .open20');
    const targets = event === 'tatyanin-den' ? main.querySelectorAll('.heroPhoto') :
      main.querySelectorAll('#packs15 .footline button[data-act^="add:"], #packs15 .footline .addKit, #packs15 .footline button:last-child');
    if (!opener || !targets.length) return;
    const mobile = window.matchMedia('(max-width: 820px)');
    let tick = 0;
    const refresh = () => {
      if (tick) return;
      tick = requestAnimationFrame(() => {
        const a = opener.getBoundingClientRect();
        const overlap = (event !== 'tatyanin-den' || mobile.matches) && [...targets].some(node => {
          const b = node.getBoundingClientRect();
          return b.width > 0 && b.height > 0 && a.left < b.right && b.left < a.right &&
            a.top < b.bottom && b.top < a.bottom;
        });
        document.body.classList.toggle('winter-chat-overlap', overlap);
        tick = 0;
      });
    };
    window.addEventListener('scroll', refresh, {passive: true});
    window.addEventListener('resize', refresh);
    new ResizeObserver(refresh).observe(main);
    refresh();
  }
})();
