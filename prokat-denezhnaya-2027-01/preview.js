'use strict';

const one = (selector, context = document) => context.querySelector(selector);
const all = (selector, context = document) => [...context.querySelectorAll(selector)];
const nf = new Intl.NumberFormat('ru-RU');
const rubles = value => `${nf.format(value)} ₽`;
const normalize = text => text.toLocaleLowerCase('ru').replaceAll('ё', 'е').trim();

function setupCatalog() {
  const root = one('#goods17');
  if (!root) return;

  const grid = one('.goodsGrid', root);
  const cards = all('article.product', grid);
  const catalogTabs = all('[data-filter17]', root);
  const fields = all('#filters138 input', root);
  const more = one('#show17');
  const search = one('#localFind17');
  const sort = one('#sort17');
  let limit = 16;
  let group = '0';

  function render(reset = false) {
    if (reset) limit = 16;
    const query = normalize(search.value);
    const selections = new Map();
    const ranges = [];
    for (const field of fields) {
      if (field.type === 'checkbox' && field.checked) {
        const groupValues = selections.get(field.name) || [];
        selections.set(field.name, [...groupValues, field.value]);
      }
      if (field.dataset.key && field.value.trim()) {
        const bound = Number(field.value.replaceAll(' ', '').replace(',', '.'));
        if (Number.isFinite(bound)) ranges.push([field.dataset.key, bound, field.dataset.min === '1']);
      }
    }
    const matches = cards.filter(card => {
      const { facet, fee } = card.dataset;
      return (group === '0' || facet === group)
        && (!query || normalize(one('h3', card).textContent).includes(query))
        && [...selections].every(([key, values]) => values.includes(card.dataset[key]))
        && ranges.every(([key, bound, minimum]) => {
          const raw = card.dataset[key];
          const amount = Number(raw);
          return raw && (key !== 'fee' || Number(fee) > 0) && (minimum ? amount >= bound : amount <= bound);
        });
    });
    if (sort.value !== '0') {
      const direction = Number(sort.value);
      matches.sort((a, b) => {
        const left = Number(a.dataset.fee);
        const right = Number(b.dataset.fee);
        if (!left || !right) return Number(!left) - Number(!right);
        return (left - right) * direction;
      });
    }
    const visible = new Set(matches.slice(0, limit));
    for (const card of cards) card.hidden = !visible.has(card);
    grid.append(...visible);
    grid.classList.add('ready113');
    more.hidden = limit >= matches.length;
    one('#none17').hidden = matches.length > 0;
    one('#result138').textContent = `Найдено ${matches.length} из ${cards.length}`;
  }

  for (const tab of catalogTabs) {
    tab.addEventListener('click', () => {
      group = tab.dataset.filter17;
      for (const item of catalogTabs) {
        const active = item === tab;
        item.classList.toggle('on', active);
        item.setAttribute('aria-pressed', String(active));
      }
      render(true);
    });
  }
  search.addEventListener('input', () => render(true));
  sort.addEventListener('change', () => render(true));
  fields.forEach(field => field.addEventListener('input', () => render(true)));
  more.addEventListener('click', () => {
    limit += 24;
    render();
    const firstNewCard = all('article.product:not([hidden])', grid).at(limit - 24);
    one('h3 a', firstNewCard || grid)?.focus({preventScroll: true});
  });
  const filterToggle = one('#filterToggle138');
  const filters = one('#filters138');
  function setFilters(open) {
    filterToggle.setAttribute('aria-expanded', String(open));
    filters.classList.toggle('preview-filter-open', open);
  }
  filterToggle.addEventListener('click', () => setFilters(!filters.classList.contains('preview-filter-open')));
  one('#done138').addEventListener('click', () => {
    setFilters(false);
    one('#result138').scrollIntoView({block: 'center'});
  });
  one('#clear138').addEventListener('click', () => {
    fields.forEach(field => {
      if (field.type === 'checkbox') field.checked = false;
      else field.value = '';
    });
    render(true);
  });
  render();
}

function setupEstimate() {
  const count = one('#quickCount');
  if (!count) return;
  function changeEstimate() {
    const quantity = Math.max(1, Math.min(99999, Math.trunc(Number(count.value) || 1)));
    count.value = quantity;
    one('#estimateLabel').textContent = `За ${quantity} шт.`;
    one('#priceHeading').textContent = `${quantity} шт.`;
    one('#estimateValue').textContent = `от ${rubles(15000 * quantity)}`;
    for (const row of all('#priceGrid tbody tr')) {
      const price = Number(row.cells[1].textContent.match(/[\d\s]+(?=₽)/)?.[0].replace(/\D/g, ''));
      if (price) one('.rowTotal', row).textContent = `от ${rubles(price * quantity)}`;
    }
  }
  count.addEventListener('change', changeEstimate);
  all('[data-act^="costStep:"]').forEach(button => button.addEventListener('click', () => {
    count.value = Number(count.value) + Number(button.dataset.act.split(':')[1]);
    changeEstimate();
  }));
  const toggle = one('.compareSeats');
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    one('#priceGrid').classList.toggle('preview-price-open', open);
  });
}

function phoneNumber(value) {
  let digits = value.replace(/\D/g, '');
  if (digits.length >= 11 && /^[78]/.test(digits)) digits = digits.slice(1);
  if (!digits) return '';
  digits = digits.slice(0,10);
  let formatted = '+7 (' + digits.slice(0,3);
  if (digits.length >= 3) formatted += ') ' + digits.slice(3,6);
  if (digits.length >= 7) formatted += '-' + digits.slice(6,8);
  if (digits.length >= 9) formatted += '-' + digits.slice(8,10);
  return formatted;
}

const overlay = document.createElement('p');
overlay.className = 'preview-status';
overlay.setAttribute('role', 'status');
overlay.hidden = true;
document.body.append(overlay);
let timer;
function notify(message) {
  clearTimeout(timer);
  overlay.textContent = message;
  overlay.hidden = false;
  timer = setTimeout(() => { overlay.hidden = true; }, 3400);
}

all('form').forEach(form => {
  const phone = one('input[type="tel"]', form);
  if (phone) {
    phone.addEventListener('input', () => {
      const typed = phone.value;
      const prefix = typed.startsWith('+7');
      phone.value = phoneNumber(prefix ? typed.slice(2) : typed);
      const valid = /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/.test(phone.value);
      phone.setCustomValidity(!phone.value || valid ? '' : 'Введите 10 цифр номера после +7.');
    });
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    const status = one('.form-status', form);
    if (status) status.hidden = false;
    else notify('Это превью. Заявка не отправлена.');
  });
});

const favorite = new Set();
const cart = new Map();
const catalogProducts = new Map(all('#goods17 article').map(card => [card.dataset.id, card]));
const external = 'https://prokat-stolitsa.ru/';

function focusSection(target) {
  const section = document.getElementById(target);
  section?.scrollIntoView({block: 'start'});
}
function showSelection(text) {
  const selection = one('#preview-selection');
  if (selection) {
    selection.textContent = text;
    selection.hidden = false;
  }
}
function showList(kind) {
  const dialog = one('#sheet') || one('dialog');
  if (!dialog) return;
  dialog.replaceChildren();
  const title = document.createElement('h2');
  title.textContent = kind === 'cart' ? 'Корзина' : 'Избранное';
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'btn ink';
  btn.textContent = 'Закрыть';
  btn.addEventListener('click', () => dialog.close());
  const list = document.createElement('ul');
  for (const [id, quantity] of (kind === 'cart' ? cart : [...favorite].map(id => [id, 0]))) {
    const item = document.createElement('li');
    const link = one('h3 a', catalogProducts.get(id)).cloneNode(true);
    item.append(link);
    if (quantity) item.append(document.createTextNode(' × ' + quantity));
    list.append(item);
  }
  const content = list.children.length ? list : document.createElement('p');
  if (!list.children.length) content.textContent = kind === 'cart' ? 'Корзина пока пуста.' : 'Пока ничего не добавлено.';
  dialog.append(title, content, btn);
  dialog.classList.add('preview-dialog');
  if (!dialog.open) dialog.showModal();
}

document.addEventListener('click', event => {
  const selection = event.target.closest('[data-selection]');
  if (selection) showSelection(selection.dataset.selection);
  const channel = event.target.closest('[data-channel]');
  if (channel) notify('Это превью. Сообщение не отправлено.');

  const button = event.target.closest('button[data-act]');
  if (!button) return;
  const [action, target] = button.dataset.act.split(':');
  if (action === 'jump') focusSection(target);
  if (action === 'toOrder') focusSection('order');
  if (action === 'catalog') window.location.assign(external + 'katalog/');
  if (action === 'how') window.location.assign(external + 'usloviya/');
  if (action === 'tender22') focusSection('order');
  if (action === 'search') {
    focusSection('goods17');
    one('#localFind17')?.focus({preventScroll: true});
  }
  if (action === 'fav' || action === 'cart') showList(action);
  if (action === 'like') {
    if (favorite.has(target)) favorite.delete(target);
    else favorite.add(target);
    button.classList.toggle('on', favorite.has(target));
    button.setAttribute('aria-pressed', String(favorite.has(target)));
  }
  if (action === 'add' || action === 'chooseSeat') {
    const quantity = action === 'chooseSeat' ? Number(one('#quickCount')?.value) || 1 : 1;
    cart.set(target, (cart.get(target) || 0) + quantity);
    const count = one('header .bag strong');
    if (count) count.textContent = [...cart.values()].reduce((a,b) => a + b,0);
    notify('Добавлено в корзину');
  }
  if (action === 'append') {
    for (const kit of all('.kitBlock17 article[hidden]')) kit.hidden = false;
    button.hidden = true;
  }
});

setupCatalog();
setupEstimate();
