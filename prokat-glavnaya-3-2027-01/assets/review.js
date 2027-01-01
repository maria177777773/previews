'use strict';

const previewMenu = document.querySelector('#r2-menu');
const previewOrder = document.querySelector('#order');
const previewBody = previewOrder.querySelector('.r2-order-form');
const previewPhone = previewBody.querySelector('input[type=tel]');
const previewMask = '+7 (___) ___-__-__';
const blocksButton = document.querySelector('.r2-blocks');
let lastMenuControl;

function openPreviewMenu(control) {
  lastMenuControl = control;
  if (!previewMenu.open) previewMenu.showModal();
  previewMenu.querySelector('.r2-close').focus();
}

function setupGroup(buttonSelector, panelSelector, property) {
  const buttons = [...document.querySelectorAll(buttonSelector)];
  const panels = [...document.querySelectorAll(panelSelector)];
  const buttonProperty = {menuGroup: 'showMenu', scene: 'showScene', faq: 'showFaq'}[property];
  for (const button of buttons) {
    button.addEventListener('click', () => {
      for (const option of buttons) option.setAttribute('aria-pressed', String(option === button));
      for (const panel of panels) panel.hidden = panel.dataset[property] !== button.dataset[buttonProperty];
    });
  }
}

setupGroup('[data-show-menu]', '[data-menu-group]', 'menuGroup');
setupGroup('[data-show-scene]', '[data-scene]', 'scene');
setupGroup('[data-show-faq]', '[data-faq]', 'faq');

previewMenu.querySelector('.r2-close').addEventListener('click', () => previewMenu.close());
previewMenu.addEventListener('click', event => {
  if (event.target === previewMenu) previewMenu.close();
});
previewMenu.addEventListener('close', () => lastMenuControl?.focus({preventScroll: true}));

document.addEventListener('click', event => {
  const control = event.target.closest('header [data-act="catalog"],header .hamburger');
  const link = event.target.closest('a[data-preview-jump],a[href^="#"]');
  const destination = link?.hash;
  const plainClick = !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
  if (plainClick && link?.hasAttribute('data-preview-jump')) blocksButton.setAttribute('aria-expanded', 'false');
  if (control || (plainClick && destination === '#catalog-menu')) {
    event.preventDefault();
    event.stopImmediatePropagation();
    openPreviewMenu(control || link);
    return;
  }
  if (plainClick && destination?.length > 1) {
    const target = document.getElementById(destination.slice(1));
    if (target) {
      event.preventDefault();
      event.stopImmediatePropagation();
      history.replaceState(history.state, '', new URL(destination, location.href));
      target.scrollIntoView({block: 'start'});
    }
  }
}, true);

for (const version of document.querySelectorAll('[data-version]')) {
  version.addEventListener('click', () => {
    const openMenu = previewMenu.open;
    const section = ['choiceP1', 'questions', 'order'].findLast(id =>
      document.getElementById(id).getBoundingClientRect().top <= 150);
    version.hash = openMenu ? 'catalog-menu' : (section || '');
  });
}

blocksButton.addEventListener('click', () => {
  blocksButton.setAttribute('aria-expanded', String(blocksButton.getAttribute('aria-expanded') !== 'true'));
});

if (location.hash === '#catalog-menu') openPreviewMenu(document.querySelector('header .browse'));

document.addEventListener('submit', event => {
  event.preventDefault();
  if (event.target.matches('#mainSearch, .op182-form')) return;
  event.stopImmediatePropagation();
  const form = event.target;
  let status = form.querySelector('[role=status]');
  if (!status) {
    status = document.createElement('p');
    status.setAttribute('role', 'status');
    form.append(status);
  }
  status.textContent = 'В превью заявка не отправляется.';
}, true);

function formatPhone(value = '') {
  let digits = value.replace(/\D/g, '');
  if (value.startsWith('+7') || (digits.length > 10 && /^[78]/.test(digits))) digits = digits.slice(1);
  digits = digits.slice(0, 10);
  let at = 0;
  return digits ? previewMask.replace(/_/g, () => digits[at++] || '_') : '';
}

previewPhone.addEventListener('input', event => {
  event.stopImmediatePropagation();
  previewPhone.value = formatPhone(previewPhone.value);
  const next = previewPhone.value.indexOf('_');
  if (next >= 0) previewPhone.setSelectionRange(next, next);
  previewPhone.setCustomValidity(next >= 0 ? 'Введи номер целиком.' : '');
}, true);

previewPhone.addEventListener('paste', event => {
  event.preventDefault();
  event.stopImmediatePropagation();
  previewPhone.value = event.clipboardData.getData('text');
  previewPhone.dispatchEvent(new Event('input'));
}, true);

previewPhone.addEventListener('keydown', event => {
  if (event.key !== 'Backspace' || previewPhone.selectionStart !== previewPhone.selectionEnd || !previewPhone.value.includes('_')) return;
  event.preventDefault();
  const digits = previewPhone.value.replace(/\D/g, '').slice(1, -1);
  previewPhone.value = formatPhone(digits);
  const next = previewPhone.value.indexOf('_');
  if (next >= 0) previewPhone.setSelectionRange(next, next);
  previewPhone.setCustomValidity(digits ? 'Введи номер целиком.' : '');
}, true);

previewBody.querySelector('.r2-next')?.addEventListener('click', () => {
  const contact = previewBody.querySelector('.r2-order-contact');
  contact.hidden = false;
  contact.querySelector('input[name=client]').focus();
});
