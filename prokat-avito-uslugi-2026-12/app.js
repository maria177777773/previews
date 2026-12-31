'use strict';

const content = window.prokatPreview;
const main = document.querySelector('#main');
const formatter = new Intl.NumberFormat('ru-RU');

function element(tag, className, value) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value) node.textContent = value;
  return node;
}

function image(path, alt, eager = false) {
  const node = element('img');
  node.src = path;
  node.alt = alt;
  if (!eager) node.loading = 'lazy';
  node.decoding = 'async';
  return node;
}

function paragraphs(text) {
  const section = element('div', 'prose');
  section.append(...text.split('\n\n').map(part => element('p', '', part)));
  return section;
}

function amount(card) {
  return `от ${formatter.format(card.price)} ₽`;
}

function gallery(card, eager = true) {
  const frame = element('div', 'gallery');
  const mainImage = element('div', 'gallery-main');
  const display = image(card.photo[0], card.title, eager);
  mainImage.append(display);
  frame.append(mainImage);
  if (card.photo.length === 1) return frame;

  const strip = element('div', 'thumbs');
  strip.setAttribute('aria-label', 'Фотографии');
  const buttons = card.photo.map((path, index) => {
    const button = element('button', '', String(index + 1));
    button.type = 'button';
    button.setAttribute('aria-label', `Фото ${index + 1}`);
    button.setAttribute('aria-pressed', String(index === 0));
    button.addEventListener('click', () => {
      display.src = path;
      display.alt = `${card.title}, фото ${index + 1}`;
      buttons.forEach((selected, i) => selected.setAttribute('aria-pressed', String(i === index)));
    });
    return button;
  });
  strip.append(...buttons);
  frame.append(strip);
  return frame;
}

function offer(offerCard) {
  const item = element('article', 'offer');
  const info = element('div', 'offer-text');
  const cost = element('div');
  const facts = element('dl', 'facts');
  [['Продавец', 'Прокат Столица'], ['Город', 'Москва']].forEach(([label, value]) => {
    const row = element('div');
    row.append(element('dt', '', label), element('dd', '', value));
    facts.append(row);
  });
  cost.append(element('p', 'price', amount(offerCard)), element('p', 'period', offerCard.period));
  info.append(element('p', 'eyebrow', offerCard.family), element('h1', '', offerCard.title), cost, facts);
  item.append(gallery(offerCard), info);

  const more = element('section', 'offer-more');
  more.append(element('h2', '', 'Описание'), paragraphs(offerCard.description));
  return [item, more];
}

function avito(params) {
  const browserRow = element('div', 'browser-row');
  const caption = element('label', '', 'Объявления Авито');
  caption.htmlFor = 'listing';
  const select = element('select');
  select.id = 'listing';
  const listing = element('div');
  const first = content.avito.find(card => card.id === params.get('ad')) ?? content.avito[0];
  content.avito.forEach(card => {
    const option = element('option', '', card.title);
    option.value = card.id;
    select.append(option);
  });
  select.value = first.id;
  listing.append(...offer(first));
  select.addEventListener('change', () => {
    const chosen = content.avito.find(card => card.id === select.value);
    listing.replaceChildren(...offer(chosen));
    const target = new URL(window.location.href);
    target.searchParams.set('p', 'avito');
    target.searchParams.set('ad', chosen.id);
    window.history.replaceState(null, '', target);
  });
  browserRow.append(caption, select);
  main.append(browserRow, listing);
}

function services() {
  const section = element('section', 'profile-section');
  const grid = element('div', 'services');
  content.yandex.forEach(card => {
    const detail = element('details', 'service');
    const heading = element('summary');
    const cover = image(card.photo[0], '');
    cover.className = 'service-lead';
    heading.append(cover, element('strong', 'service-title', card.title), element('span', 'service-price', `${amount(card)} ${card.period}`));
    const description = element('div', 'service-content');
    description.append(paragraphs(card.description));
    detail.addEventListener('toggle', () => {
      const shown = description.querySelector('.gallery');
      if (detail.open && !shown) description.append(gallery(card));
      if (!detail.open && shown) shown.remove();
    });
    detail.append(heading, description);
    grid.append(detail);
  });
  section.append(element('h2', '', 'Услуги'), grid);
  return section;
}

function portfolio() {
  const section = element('section', 'profile-section');
  section.append(element('h2', '', 'Портфолио'));
  content.portfolio.forEach(group => {
    const collection = element('section', 'portfolio-group');
    const items = element('div', 'portfolio-items');
    group.items.forEach(item => {
      const link = element('a');
      link.href = item.image;
      link.append(image(item.image, item.title));
      items.append(link);
    });
    collection.append(element('h3', '', group.title), items);
    section.append(collection);
  });
  return section;
}

function yandex() {
  const hero = element('section', 'profile-hero');
  const info = element('div', 'profile-copy');
  info.append(element('p', 'eyebrow', 'Аренда оборудования на выезде'),
              element('h1', '', 'Прокат Столица'),
              element('p', 'bio', content.profile));
  const photo = image(content.profilePhoto, 'Цветочная фотозона на мероприятии', true);
  photo.className = 'hero-photo';
  hero.append(info, photo);
  main.append(hero, services(), portfolio());
}

const params = new URLSearchParams(window.location.search);
const page = location.pathname.endsWith('/yandex.html') || params.get('p') === 'yandex' ? 'yandex' : 'avito';
document.querySelector(`[data-page="${page}"]`).setAttribute('aria-current', 'page');
if (page === 'yandex') {
  yandex();
} else {
  avito(params);
}
