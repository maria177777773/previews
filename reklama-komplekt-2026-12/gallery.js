'use strict';

const sizeSelect = document.getElementById('size');
const picture = document.getElementById('art');
const title = document.getElementById('selected');
const headline = document.getElementById('offer');
const description = document.getElementById('message');
const original = document.getElementById('original');
const landing = document.getElementById('landing');
const preview = document.getElementById('preview');
const ideas = [...document.querySelectorAll('[data-banner]')];
const series = [...document.querySelectorAll('.series')];
const brands = [...document.querySelectorAll('[data-brand]')];
const sizes = new Set([...sizeSelect.options].map(option => option.value));

let selected;
const lastByBrand = {};

function href(key, size) {
  const url = new URL(location.pathname, location.href);
  url.searchParams.set('banner', key);
  if (size && size !== defaultSize) url.searchParams.set('size', size);
  return url.pathname + url.search;
}

function render(banner, size) {
  selected = banner;
  lastByBrand[banner.brand] = banner.key;

  const [width, height] = size.split('×').map(Number);
  const src = `bannery/${banner.key}-${width}x${height}.jpg`;
  sizeSelect.value = size;
  picture.width = width;
  picture.height = height;
  picture.alt = banner.label;
  picture.src = src;
  title.textContent = banner.label;
  headline.textContent = banner.head;
  description.textContent = banner.text;
  landing.href = banner.link;
  original.href = src;

  for (const idea of ideas) {
    const key = idea.dataset.banner;
    idea.toggleAttribute('aria-current', key === banner.key);
    if (key === banner.key) idea.setAttribute('aria-current', 'true');
    idea.href = href(key, size) + '#preview';
  }
  for (const group of series) group.hidden = group.id !== banner.brand;
  for (const tab of brands) {
    const brand = tab.dataset.brand;
    const key = lastByBrand[brand] ?? banners.find(item => item.brand === brand).key;
    tab.toggleAttribute('aria-current', brand === banner.brand);
    if (brand === banner.brand) tab.setAttribute('aria-current', 'true');
    tab.href = href(key, size);
  }
}

function selectFromUrl() {
  const params = new URLSearchParams(location.search);
  const banner = banners.find(item => item.key === params.get('banner')) ?? banners[0];
  const size = params.get('size');
  render(banner, sizes.has(size) ? size : defaultSize);
}

function follow(event) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const isIdea = event.currentTarget.hasAttribute('data-banner');
  history.pushState(null, '', event.currentTarget.href);
  selectFromUrl();
  if (isIdea) preview.focus();
}

for (const link of [...ideas, ...brands]) link.addEventListener('click', follow);

sizeSelect.addEventListener('change', () => {
  history.replaceState(null, '', href(selected.key, sizeSelect.value) + location.hash);
  render(selected, sizeSelect.value);
});
window.addEventListener('popstate', selectFromUrl);
selectFromUrl();
