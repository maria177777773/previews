'use strict';

const bannerSelect = document.getElementById('banner');
const sizeSelect = document.getElementById('size');
const picture = document.getElementById('art');
const headline = document.getElementById('offer');
const description = document.getElementById('message');
const original = document.getElementById('original');
const landing = document.getElementById('landing');
const retina = document.getElementById('retina');
const brandName = document.getElementById('brand-line');
const brands = [...document.querySelectorAll('[data-brand]')];

function asset(key, width, height) {
  return `bannery/${key}-${width}x${height}.jpg`;
}

function render(banner, size, updateHistory) {
  const [width, height] = size.split('×').map(Number);
  const src = asset(banner.key, width, height);
  bannerSelect.value = banner.key;
  sizeSelect.value = size;
  picture.width = width;
  picture.height = height;
  picture.alt = banner.head;
  picture.src = src;
  headline.textContent = banner.head;
  description.textContent = banner.text;
  landing.href = banner.link.replace(/\?.*/, '') + new URL(banner.link).hash;
  original.href = src;
  const larger = hd[size];
  retina.hidden = !larger;
  if (larger) {
    retina.textContent = `Скачать в увеличенном размере, ${larger.join('×')}`;
    retina.href = asset(banner.key, ...larger);
  }
  for (const nav of brands) {
    const current = nav.dataset.brand === banner.brand;
    if (current) {
      nav.setAttribute('aria-current', 'page');
      brandName.textContent = nav.textContent;
    } else {
      nav.removeAttribute('aria-current');
    }
    const u = new URL(nav.href);
    u.searchParams.set('size', size);
    nav.href = u;
  }
  if (updateHistory) {
    const u = new URL(location.href);
    u.searchParams.set('banner', banner.key);
    u.searchParams.set('size', size);
    history.replaceState(null, '', u);
  }
}

function initial() {
  const params = new URLSearchParams(location.search);
  const banner = banners.find(x => x.key === params.get('banner')) ?? banners[0];
  const size = sizes.some(x => x.join('×') === params.get('size')) ? params.get('size') : '1280×720';
  render(banner, size, false);
}

function update() {
  render(banners.find(x => x.key === bannerSelect.value), sizeSelect.value, true);
}

bannerSelect.addEventListener('change', update);
sizeSelect.addEventListener('change', update);
initial();
