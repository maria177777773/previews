'use strict';
(() => {
  const assetPath = new URL('.', document.currentScript.src);
  const main = document.querySelector('main');
  const guest = document.querySelector('#guestCount');
  const custom = document.querySelector('#guestCountCustom');
  const back = document.querySelector('.guestBack');

  const syncGuests = (focus = false) => {
    const isCustom = guest.value === 'custom';
    guest.hidden = isCustom;
    guest.name = isCustom ? '' : 'gosti';
    custom.hidden = !isCustom;
    custom.disabled = !isCustom;
    custom.required = isCustom;
    back.hidden = !isCustom;
    if (focus) (isCustom ? custom : guest).focus();
  };
  guest.addEventListener('change', () => syncGuests(guest.value === 'custom'));
  back.addEventListener('click', () => {
    guest.value = '';
    syncGuests(true);
  });
  window.addEventListener('pageshow', () => syncGuests());

  function setPhoto(img, file, alt) {
    if (img.dataset.reviewPhoto === file) return;
    img.dataset.reviewPhoto = file;
    img.removeAttribute('srcset');
    img.removeAttribute('sizes');
    img.src = new URL(file, assetPath).href;
    if (alt) img.alt = alt;
  }

  function alignPhotos() {
    const updates = [
      ['#kits .scene a[data-act="pack:43"] > img', 'office.webp'],
      ['#popularItems img.ph18.ps-ab7816e3', 'sound-kit.webp'],
      ['#popularItems img.ph18.ps-5833c98b', 'led-pouf.webp'],
      ['#custom-kit .person44 img', 'kit-sofa.webp', 'Мягкий диван'],
    ];
    for (const [selector, file, alt] of updates) {
      for (const img of main.querySelectorAll(selector)) setPhoto(img, file, alt);
    }
  }
  alignPhotos();
  const photoObserver = new MutationObserver(alignPhotos);
  for (const id of ['sets', 'popular']) {
    photoObserver.observe(document.getElementById(id), {childList: true, subtree: true});
  }
  // Local chapter links stay on the review page despite the production base for catalogue links.
  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href^="#"]');
    const hash = link?.getAttribute('href');
    if (!hash || hash.length < 2) return;
    const target = document.getElementById(hash.slice(1));
    if (!target) return;
    event.preventDefault();
    history.replaceState(history.state, '', hash);
    target.scrollIntoView();
  });
})();
