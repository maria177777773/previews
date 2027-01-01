'use strict';
(() => {
  const assetPath = new URL('https://prokat-stolitsa.ru/media/glavnaya2/');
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

  // Снимки с настоящим фоном заполняют рамку; товар на белом виден целиком.
  const sceneShots = 'db07fa1e 46902931 fed4758c 812c7e69 cc9a2e4d 5544cc59 0e94f108 d5d4ae68 0486f466 16a63329 ea9ba6bf 0f71b199 4079cc40 1e82346e 8ead4b41 dd921b56 3785918e 67299de1 5b5212c9 2065f83d 33698f5d 57ed9aab f0291f64 76039872 9e616826 67b8f791 8742d4c8 333961ff a1fdb720 eb876c68 8bba5123 1853045c 0378b02c eeda90c9 692aee7f aa199659 a55d2a5a 1feed940 a0490385 75f8fb37 b8f04fc9 ffd5f3f6 89e50a92 fb7a51b7 a5a320b3 6fdfab39 2068f711 55c4ff91 e8e27d72 50d60848 e921db29 104922a1 01bcd1dd 5e8e8ffb a04185a9 c7ac9871 6a9f4ffe 852ca74f cc1ebbcc 14397e0a fcb018e5 c0f1753a 421e4b80 8771031c 8d34879d be5dad0c ccc05ba8 e57cc94e 611034ca 4f971b7d 3a222092 5c9bd60f 8ee72f5e 3002b935 5433adb6 2b9ecda2 2d02e316 019850ed 4cc99e55 36b48529 1911ce29 dca96f43 fb500056 c57b1f97 5459e9ea bf9fba06 06609bdf af9a1f47 42e5ef12 db62cd23 45e4deb7 c34cfc5a 0c82865c 2a54248c 36d1114d a79e4fab 5906e15f c74595fb a271575c a96a2aa1 2a831c39 d223afec 36df8fd3 704c52c8 fb477ea0 2ff50a37 dafa5445 1114ace7 313116b1 59a70b18 92a5976c e800aea1 6f24c085 5ffd8ccd d481b8a8 bf1b9150 f8fe3f92 9de4afaa 01849719 72a7d4ae c2549705 553683ba 6e6073a4 9a43f74d 5ba01e5c 536b9fa7 e719a7a3 2eedceaa cbffcfe6 3f46c697 3b91edf6 059493fb'.split(' ').map(id => 'ps-' + id);

  function keepSizes(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const text = walker.currentNode.nodeValue;
      const next = text.replace(/(\d) × (?=\d)/g, '$1\u00a0×\u00a0').replace(/(×\u00a0[\d,]+) (?=м(?![а-яё]))/g, '$1\u00a0');
      if (next !== text) walker.currentNode.nodeValue = next;
    }
  }

  function alignPhotos() {
    const updates = [
      ['#kits .scene a[data-act="pack:43"] > img', 'office.webp'],
      ['#kits .scene a[data-act="pack:194"] > img', 'barmen.webp', 'Два бармена смешивают коктейли на летнем празднике'],
      ['#popularItems img.ph18.ps-ab7816e3', 'sound-kit.webp'],
      ['#popularItems img.ph18.ps-5833c98b', 'led-pouf.webp'],
    ];
    for (const [selector, file, alt] of updates) {
      for (const img of main.querySelectorAll(selector)) setPhoto(img, file, alt);
    }
    for (const img of main.querySelectorAll('#popularItems img.ph18')) {
      img.classList.toggle('sceneShot', sceneShots.some(id => img.classList.contains(id)));
    }
    keepSizes(main);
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

// Отличия окон главной от общих скриптов сайта: набор 194, метки набора 43, согласие без заранее поставленной отметки.
(() => {
  try {
    packs[194][5] = 'media/glavnaya2/barmen.webp';
    packs[194][4] = 'улица';
    pins[194] = [[0, 57, 74]];
    pins[43] = [[2, 36, 66], [3, 53, 75], [0, 13, 24]];
  } catch (error) { console.warn('glavnaya2', error.message); }
  const seen = new WeakSet();
  const clear = () => {
    for (const box of document.querySelectorAll('dialog input[name="consent"]')) {
      if (seen.has(box)) continue;
      seen.add(box);
      box.checked = false;
      box.defaultChecked = false;
    }
  };
  for (const dialog of document.querySelectorAll('dialog')) new MutationObserver(clear).observe(dialog, {childList: true, subtree: true});
  clear();
})();
