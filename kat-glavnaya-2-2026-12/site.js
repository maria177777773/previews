function loadProjectPhoto(photo) {
  if (!photo.dataset.photoSrc) return;
  photo.parentElement.querySelectorAll('source[data-photo-srcset]').forEach((source) => {
    source.srcset = source.dataset.photoSrcset;
    delete source.dataset.photoSrcset;
  });
  photo.src = photo.dataset.photoSrc;
  delete photo.dataset.photoSrc;
}

const photoLoader = new IntersectionObserver((entries) => {
  entries.forEach(({target, isIntersecting}) => {
    if (!isIntersecting || !target.dataset.photoSrc) return;
    loadProjectPhoto(target);
    photoLoader.unobserve(target);
  });
}, {rootMargin: '56px'});
document.querySelectorAll('img[data-photo-src]').forEach((photo) => photoLoader.observe(photo));

const navigation = document.querySelector('#navigation');
const menuToggle = document.querySelector('.menu-toggle');
const menus = [...document.querySelectorAll('#navigation > .menu')];

function closeMenu() {
  navigation.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menus.forEach((menu) => { menu.open = false; });
}

menuToggle.addEventListener('click', () => {
  const open = navigation.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
menus.forEach((menu) => menu.addEventListener('toggle', () => {
  if (menu.open) menus.filter((other) => other !== menu).forEach((other) => { other.open = false; });
}));
document.addEventListener('click', (event) => {
  if (!event.target.closest('.site-header') || event.target.closest('#navigation a')) closeMenu();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && (navigation.classList.contains('is-open') || menus.some((menu) => menu.open))) {
    closeMenu();
    const control = getComputedStyle(menuToggle).display === 'none' ? navigation.querySelector('summary') : menuToggle;
    control.focus();
  }
});

const programs = [...document.querySelectorAll('[data-program]')];
const categories = [...document.querySelectorAll('[data-category]')];
const search = document.querySelector('#catalog-search');
const more = document.querySelector('#more-programs');
let selectedCategory = categories[0].dataset.category;
let shown = 6;

function filterPrograms() {
  const query = search.value.trim().toLocaleLowerCase('ru').replaceAll('ё', 'е');
  let count = 0;
  programs.forEach((program) => {
    const categoryMatches = selectedCategory === categories[0].dataset.category ||
      program.dataset.categories.split('|').includes(selectedCategory);
    const queryMatches = program.textContent.toLocaleLowerCase('ru').replaceAll('ё', 'е').includes(query);
    program.hidden = !(categoryMatches && queryMatches && ++count <= shown);
  });
  more.hidden = count <= shown;
  document.querySelector('#no-results').hidden = count !== 0;
}

categories.forEach((button) => button.addEventListener('click', () => {
  selectedCategory = button.dataset.category;
  shown = 6;
  categories.forEach((category) => category.setAttribute('aria-pressed', String(category === button)));
  filterPrograms();
}));
search.addEventListener('input', () => { shown = 6; filterPrograms(); });
more.addEventListener('click', () => {
  const hiddenPrograms = programs.filter((program) => program.hidden);
  shown += 6;
  filterPrograms();
  hiddenPrograms.find((program) => !program.hidden)?.querySelector('a').focus({preventScroll:true});
});

const reviewTrack = document.querySelector('.review-track');
const mobileReviews = matchMedia('(max-width: 650px)');
function fitCurrentReview() {
  if (!mobileReviews.matches) {
    reviewTrack.style.removeProperty('height');
    return;
  }
  const gap = parseFloat(getComputedStyle(reviewTrack).columnGap);
  const width = reviewTrack.firstElementChild.getBoundingClientRect().width;
  const index = Math.round(reviewTrack.scrollLeft / (width + gap));
  const review = reviewTrack.children[index];
  if (review) {
    const style = getComputedStyle(reviewTrack);
    const padding = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
    reviewTrack.style.height = Math.ceil(review.getBoundingClientRect().height + padding) + 'px';
  }
}
reviewTrack.addEventListener('scroll', fitCurrentReview, {passive: true});
window.addEventListener('resize', fitCurrentReview);
document.fonts.ready.then(fitCurrentReview);
fitCurrentReview();

document.querySelectorAll('[data-review]').forEach((button) => button.addEventListener('click', () => {
  const gap = parseFloat(getComputedStyle(reviewTrack).columnGap);
  const width = reviewTrack.firstElementChild.getBoundingClientRect().width + gap;
  reviewTrack.scrollBy({left: width * Number(button.dataset.review), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
}));

const phone = document.querySelector('.phone-wrap input');
function getDigits(value) {
  const all = value.replace(/\D/g, '');
  return (value.startsWith('+7') || (all.length === 11 && /^[78]/.test(all)) ? all.slice(1) : all).slice(0, 10);
}
function formatPhone(raw) {
  const digits = getDigits(raw);
  if (digits.length === 0) return '';
  const mask = '(___) ___-__-__';
  let cursor = 0;
  let result = '+7 ';
  for (const char of mask) {
    if (cursor >= digits.length) break;
    result += char === '_' ? digits[cursor++] : char;
  }
  return result;
}
function normalizePhone() {
  phone.value = formatPhone(phone.value);
  phone.setCustomValidity('');
}
phone.addEventListener('input', normalizePhone);
phone.addEventListener('change', normalizePhone);
phone.addEventListener('blur', () => {
  if (phone.value) phone.setCustomValidity(getDigits(phone.value).length === 10 ? '' : 'Укажите номер полностью');
});
phone.addEventListener('paste', (event) => {
  const incoming = event.clipboardData.getData('text');
  if (getDigits(incoming).length !== 10) return;
  event.preventDefault();
  phone.value = formatPhone(incoming.trim());
  phone.setCustomValidity('');
});

document.querySelectorAll('form').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (form.contains(phone) && getDigits(phone.value).length !== 10) {
      phone.setCustomValidity('Укажите номер полностью');
      phone.reportValidity();
      return;
    }
    const message = form.querySelector('.form-message');
    message.textContent = 'Данные не отправлены.';
    message.hidden = false;
  });
});

const offers = document.querySelector('#offers-preview');
document.querySelectorAll('a[href="#offers-preview"]').forEach((link) => link.addEventListener('click', (event) => {
  event.preventDefault();
  if (!offers.open) offers.showModal();
}));
offers.querySelector('.dialog-close').addEventListener('click', () => offers.close());
offers.querySelector('a[href="#contacts"]').addEventListener('click', () => offers.close());
function revealAnchor(hash) {
  if (!hash.startsWith('#') || hash.length < 2) return;
  const target = document.getElementById(hash.slice(1));
  let details = target?.closest('details');
  if (details === target) details = details.parentElement.closest('details');
  while (details) {
    details.open = true;
    details = details.parentElement.closest('details');
  }
}
document.querySelectorAll('a[href^="#"]').forEach((link) => link.addEventListener('click', () => revealAnchor(link.hash)));
revealAnchor(location.hash);
