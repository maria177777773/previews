(() => {
  // The cart and quick views use these client-side image records.
  const printerPhotos = {
    'ps-37f81a9d': 'media/card-quality/hp-m15w.webp',
    'ps-6c0a23b6': 'media/card-quality/samsung-m2020.webp',
  };
  const replacedSamsung = new Set([
    'media/p43-gallery/ps-6c0a23b6-927603c9e3.webp',
    'media/p43-gallery/ps-6c0a23b6-d3fd4cca61.webp',
  ]);
  const needsPhoto = (id, image) => {
    const original = (image || '').split('?')[0];
    return /\.svg$/i.test(original) ||
      (id === 'ps-6c0a23b6' && replacedSamsung.has(original));
  };
  for (const [id, path] of Object.entries(printerPhotos)) {
    if (typeof db !== 'undefined' && needsPhoto(id, db[id]?.[3])) {
      db[id][3] = path;
    }
    const gallery = typeof ph18 === 'undefined' ? null : ph18[id];
    if (!gallery) continue;
    if (needsPhoto(id, gallery[0])) gallery[0] = path;
    if (needsPhoto(id, gallery[1])) {
      gallery[1] = gallery[0] === path ? '' : path;
    }
  }

  const mirrorId = 'ps-c121a698';
  const legacyMirrorName = 'Селфи Зеркало с лампами';
  const mirrorName = 'Селфи-зеркало с лампами';
  if (typeof db !== 'undefined' && db[mirrorId]?.[0] === legacyMirrorName) {
    db[mirrorId][0] = mirrorName;
  }
  const quote = document.querySelector('#order #quoteText');
  if (quote?.textContent.includes(legacyMirrorName)) {
    quote.textContent = quote.textContent.replace(legacyMirrorName, mirrorName);
  }

  const guide = document.querySelector('.guide20');
  const launcher = guide?.querySelector('.open20');
  const checkout = document.querySelector('.seatDetail .checkout19');
  if (launcher && checkout) {
    const mobile = matchMedia('(max-width: 760px)');
    const updateGuide = () => {
      const a = launcher.getBoundingClientRect();
      const closeToControl = mobile.matches && [...checkout.querySelectorAll('button, a[href], input')].some(control => {
        const b = control.getBoundingClientRect();
        return b.width && b.height && b.bottom > 0 && b.top < innerHeight &&
          a.left < b.right + 16 && a.right + 16 > b.left &&
          a.top < b.bottom + 16 && a.bottom + 16 > b.top;
      });
      guide.toggleAttribute('data-checkout-covered', closeToControl);
    };
    let scheduled = false;
    const scheduleGuide = () => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(() => {
        scheduled = false;
        updateGuide();
      });
    };
    new ResizeObserver(scheduleGuide).observe(checkout);
    document.addEventListener('scroll', scheduleGuide, {passive: true});
    window.addEventListener('resize', scheduleGuide, {passive: true});
    updateGuide();
  }

  // The custom-kit dialog is drawn by the existing catalog script after opening.
  const dialog = document.querySelector('dialog');
  if (!dialog) return;
  const removeHints = () => {
    for (const paragraph of dialog.querySelectorAll('.own91 p')) {
      const hint = /\s*Меняйте количество[^.!?]*[.!?]?/iu;
      if (hint.test(paragraph.textContent)) {
        paragraph.textContent = paragraph.textContent.replace(hint, '');
      }
    }
  };
  new MutationObserver(removeHints).observe(dialog, {childList: true, subtree: true});
})();
