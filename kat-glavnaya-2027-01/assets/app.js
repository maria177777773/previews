'use strict';

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

const menuButton = $('.menu-button');
const menu = $('#mobile-menu');

function setMenu(open) {
  menu.hidden = !open;
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
}

menuButton.addEventListener('click', () => setMenu(menu.hidden));
menu.addEventListener('click', (event) => {
  if (event.target.closest('a, button')) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !menu.hidden) {
    setMenu(false);
    menuButton.focus();
  }
});

const frames = $$('[data-frame]');
const frameButtons = $$('[data-frame-to]');
const hero = $('.hero');
const heroLink = $('[data-hero-link]');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let frameIndex = 0;
let manualFrame = false;

function showFrame(index) {
  frameIndex = index;
  frames.forEach((frame, i) => {
    frame.classList.toggle('active', i === index);
    frame.setAttribute('aria-hidden', String(i !== index));
  });
  frameButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
  if (heroLink) {
    heroLink.href = frameButtons[index].dataset.url;
    heroLink.firstChild.nodeValue = frameButtons[index].dataset.label + ' ';
  }
}

frameButtons.forEach((button, index) => {
  button.addEventListener('click', () => {
    manualFrame = true;
    showFrame(index);
  });
});

window.setInterval(() => {
  if (manualFrame || reducedMotion.matches || document.hidden || hero.matches(':hover, :focus-within') || hero.getBoundingClientRect().bottom < 0) return;
  showFrame((frameIndex + 1) % frames.length);
}, 6200);

const catalog = $('#catalog');
const filters = $$('[data-filter]');
const search = $('#program-search');
const more = $('[data-more-programs]');
const cards = $$('.program-card[data-name]');
const tile = $('.kv-tv3');
const catalogStatus = $('.catalog-status');
let category = 'Хиты';
let venue = '';
let guests = 0;
let limit = 5;

function includesGuests(card) {
  if (!guests) return true;
  const [minimum, maximum = minimum] = (card.dataset.range.match(/\d+/g) || []).map(Number);
  return Number.isFinite(minimum) && guests >= minimum && guests <= maximum;
}

function renderCatalog(announce = true) {
  const query = search.value.trim().toLocaleLowerCase('ru-RU');
  const matches = cards.filter((card) => {
    const matchesCategory = !category || query || card.dataset.tags.includes(category);
    const matchesQuery = card.dataset.name.toLocaleLowerCase('ru-RU').includes(query);
    const matchesVenue = !venue || card.dataset.place === 'оба' || card.dataset.place.includes(venue) || (venue === 'зал' && /помещ|офис/.test(card.dataset.place));
    return matchesCategory && matchesQuery && matchesVenue && includesGuests(card);
  });
  for (const card of cards) card.hidden = true;
  for (const card of matches.slice(0, limit)) card.hidden = false;
  tile.hidden = false;
  more.hidden = matches.length <= limit && (!category || category !== 'Хиты' || Boolean(query));
  more.textContent = matches.length <= limit && category === 'Хиты' ? 'Показать все программы' : 'Показать ещё программы';
  catalogStatus.hidden = !announce || matches.length > 0;
  catalogStatus.textContent = matches.length ? '' : 'В этой подборке ничего не найдено. Оставьте заявку, и мы подберём программу для вашей команды.';
}

function setCategory(value) {
  category = value;
  filters.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.filter === value)));
}

filters.forEach((button) => button.addEventListener('click', () => {
  setCategory(button.dataset.filter);
  limit = 5;
  search.value = '';
  guests = 0;
  venue = '';
  $$('.selection').forEach((form) => form.reset());
  renderCatalog();
}));
search.addEventListener('input', () => {
  limit = 8;
  setCategory('');
  renderCatalog();
});
more.addEventListener('click', () => {
  if (more.textContent === 'Показать все программы') setCategory('');
  limit += 6;
  renderCatalog();
});
$$('.selection').forEach((form) => form.addEventListener('submit', (event) => {
  event.preventDefault();
  guests = Number(form.elements.guests.value || 0);
  venue = form.elements.place.value;
  $$('.selection').forEach((other) => {
    other.elements.guests.value = form.elements.guests.value;
    other.elements.place.value = venue;
  });
  setCategory('');
  search.value = '';
  limit = 5;
  renderCatalog();
  catalog.scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth' });
}));
renderCatalog(false);

const dialog = $('#contact-dialog');
const offers = $('#offers-preview');
const coupon = $('.coupon', dialog);
const leadTitle = $('[data-dialog-title]', dialog);
let seenOffer = false;

function openLead(topic, discount = false) {
  if (offers.open) offers.close();
  const form = $('.preview-form', dialog);
  form.reset();
  clearFeedback(form);
  setContact(form, 'phone');
  if (guests) form.elements.guests.value = guests;
  form.elements.topic.value = topic;
  leadTitle.textContent = topic === 'Обратный звонок' ? 'Заказать звонок' : topic === 'Рассчитать стоимость' ? topic : 'Обсудим ваше событие';
  coupon.hidden = !discount;
  if (!dialog.open) dialog.showModal();
}

$$('[data-lead]').forEach((control) => control.addEventListener('click', () => openLead(control.dataset.lead)));
$$('[data-offers]').forEach((control) => control.addEventListener('click', () => offers.showModal()));
$$('a[href="#offers-preview"]').forEach((control) => control.addEventListener('click', (event) => {
  event.preventDefault();
  offers.showModal();
}));
$$('.close-dialog').forEach((button) => button.addEventListener('click', () => button.closest('dialog').close()));
$$('dialog').forEach((panel) => panel.addEventListener('click', (event) => {
  if (event.target !== panel) return;
  const rect = panel.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) panel.close();
}));

function showDiscount(fromBack = false) {
  if (seenOffer || (!fromBack && window.scrollY < 180) || dialog.open || offers.open || document.activeElement?.closest('form') || !menu.hidden) return false;
  seenOffer = true;
  openLead('Скидка −5%', true);
  return true;
}

dialog.addEventListener('close', () => {
  if (!coupon.hidden) $('[data-after-offer]').hidden = false;
});

document.addEventListener('mouseout', (event) => {
  if (!event.relatedTarget && event.clientY <= 0) showDiscount();
});
if (matchMedia('(pointer: coarse)').matches) {
  let originalUrl = null;
  window.addEventListener('pointerdown', () => {
    originalUrl = location.href;
    history.pushState({ catalystPreviewExit: true }, '', originalUrl);
  }, { once: true, passive: true, capture: true });
  window.addEventListener('popstate', (event) => {
    if (event.state?.catalystPreviewExit || location.href !== originalUrl) return;
    originalUrl = null;
    if (!showDiscount(true)) history.back();
  });
  let touchY = 0;
  let touchTime = 0;
  window.addEventListener('touchstart', (event) => {
    touchY = event.changedTouches[0].clientY;
    touchTime = performance.now();
  }, { passive: true });
  window.addEventListener('touchend', (event) => {
    const distance = event.changedTouches[0].clientY - touchY;
    if (distance > 130 && performance.now() - touchTime < 230) showDiscount();
  }, { passive: true });
}

const mask = '+7 (___) ___-__-__';
const inputSettings = {
  phone: { type:'tel', inputmode:'tel', autocomplete:'tel', placeholder:mask, name:'Телефон' },
  telegram: { type:'text', inputmode:'text', autocomplete:'off', placeholder:'@username', name:'Telegram' },
  email: { type:'email', inputmode:'email', autocomplete:'email', placeholder:'mail@company.ru', name:'Email' },
};

function setContact(form, channel) {
  const contact = form.elements.contact;
  const settings = inputSettings[channel];
  for (const key of ['type','inputmode','autocomplete','placeholder']) contact.setAttribute(key, settings[key]);
  $('[data-contact-name]', form).textContent = settings.name;
  $('.flag', form).hidden = channel !== 'phone';
  contact.value = '';
  contact.removeAttribute('aria-invalid');
}

function phoneDigits(value) {
  const digits = value.replace(/\D/g, '');
  if (digits.startsWith('7')) return digits.slice(1, 11);
  if (digits.length === 11 && digits.startsWith('8')) return digits.slice(1);
  return digits.slice(0, 10);
}

function showPhone(input, digits, count = digits.length) {
  let index = 0;
  input.value = digits.length ? mask.replace(/_/g, () => digits[index++] || '_') : '';
  const positions = [4,5,6,9,10,11,13,14,16,17,18];
  input.setSelectionRange(positions[count], positions[count]);
}

function clearFeedback(form) {
  $('[data-error]', form).hidden = true;
  $('.form-result', form).hidden = true;
  form.querySelectorAll('[aria-invalid]').forEach((input) => input.removeAttribute('aria-invalid'));
}

$$('.preview-form').forEach((form) => {
  const contact = form.elements.contact;
  const channel = form.elements.channel;
  const error = $('[data-error]',form);
  const result = $('.form-result',form);
  form.addEventListener('change', (event) => {
    if (event.target.name === 'channel') setContact(form, channel.value);
    clearFeedback(form);
  });
  contact.addEventListener('input', () => {
    clearFeedback(form);
    if (channel.value === 'phone') showPhone(contact, phoneDigits(contact.value));
  });
  contact.addEventListener('keydown', (event) => {
    if (channel.value !== 'phone' || !contact.value || !['Backspace','Delete'].includes(event.key)) return;
    event.preventDefault();
    const start = contact.selectionStart;
    const end = contact.selectionEnd;
    const before = contact.value.slice(0, start).replace(/\D/g, '').length;
    const digitIndex = Math.max(0, before - 1);
    const digits = phoneDigits(contact.value);
    const selection = contact.value.slice(start, end).replace(/\D/g, '').length;
    const from = selection || event.key === 'Delete' ? digitIndex : Math.max(0,digitIndex - 1);
    showPhone(contact, digits.slice(0,from) + digits.slice(from + (selection || 1)), from);
  });
  contact.addEventListener('paste', (event) => {
    if (channel.value !== 'phone') return;
    event.preventDefault();
    const value = event.clipboardData.getData('text').replace(/\D/g,'');
    const digits = value.length === 11 && /^[78]/.test(value) ? value.slice(1) : value.slice(0,10);
    showPhone(contact,digits);
    clearFeedback(form);
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    clearFeedback(form);
    let invalid = null;
    let message = '';
    if (!form.elements.guests.validity.valid) {
      invalid = form.elements.guests;
      message = 'Укажите число участников от 50 до 3 000.';
    } else if (channel.value === 'phone' && phoneDigits(contact.value).length !== 10) {
      invalid = contact;
      message = 'Укажите телефон полностью.';
    } else if (channel.value === 'email' && (!contact.value.trim() || !contact.validity.valid)) {
      invalid = contact;
      message = 'Укажите адрес электронной почты.';
    } else if (channel.value === 'telegram' && !/^@?[a-z0-9_]{5,32}$/i.test(contact.value.trim())) {
      invalid = contact;
      message = 'Укажите имя пользователя в Telegram.';
    } else if (!form.elements.consent.checked) {
      invalid = form.elements.consent;
      message = 'Подтвердите согласие на обработку данных.';
    }
    if (invalid) {
      error.textContent = message;
      error.hidden = false;
      invalid.setAttribute('aria-invalid', 'true');
      invalid.focus();
      return;
    }
    result.textContent = 'Форма заполнена. В предпросмотре заявка не отправляется.';
    result.hidden = false;
  });
});

$$('footer form.footer-newsletter').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    let status = $('.newsletter-status', form);
    if (!status) {
      status = document.createElement('p');
      status.className = 'newsletter-status';
      status.setAttribute('role', 'status');
      form.append(status);
    }
    status.textContent = 'Письмо не отправлено. Это макет.';
  });
});
