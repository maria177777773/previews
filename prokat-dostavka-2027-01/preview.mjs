import { deliveryRates as rates } from './tarify-dostavki.mjs';
import { estimateDelivery } from './raschet.mjs';

const products = {
  chair: { name: 'Стул Кьявари прозрачный', price: 380, page: 'index.html', image: 'ps-817ecafe.webp' },
  table: { name: 'Банкетный стол 180 см', price: 2150, page: 'stol.html', image: 'ps-874676d2.webp' },
};
const storageKey = 'prokat-dostavka-preview-2027-01';
const maxQuantity = 99999;
const defaults = { zone: 'inside', km: '', volume: '', floor: '1', access: 'stairs', time: 'day' };

function readState() {
  try {
    return JSON.parse(localStorage.getItem(storageKey)) ?? {};
  } catch {
    return {};
  }
}

function saveState() {
  try {
    localStorage.setItem(storageKey, JSON.stringify({ order, details }));
  } catch {
    // Страница остается рабочей, если браузер не разрешает хранение.
  }
}

function validQuantity(value) {
  return Number.isInteger(value) && value >= 1 && value <= maxQuantity;
}

const page = document.body.dataset.page;
const saved = readState();
const order = Object.fromEntries(Object.keys(products)
  .filter((key) => validQuantity(saved.order?.[key]))
  .map((key) => [key, saved.order[key]]));
const details = { ...defaults, ...saved.details };
if (page === 'cart' && new URLSearchParams(location.search).get('primer') === '1') {
  if (Object.keys(order).length === 0) {
    Object.assign(order, { chair: 50, table: 7 });
    if (!details.volume) details.volume = '5';
    saveState();
  }
  history.replaceState(null, '', 'korzina.html');
}

const format = new Intl.NumberFormat('ru-RU');
const money = (n) => format.format(n) + '\u00a0₽';
const rent = (n) => 'от ' + money(n);
const sumOrder = () => Object.entries(order).reduce((sum, [id, quantity]) => sum + products[id].price * quantity, 0);
const bag = document.querySelector('#bag-count');
const calc = document.querySelector('[data-calc]');

function updateBag() {
  bag.textContent = format.format(Object.values(order).reduce((sum, qty) => sum + qty, 0));
}

const isCart = page === 'cart';
const itemQuantity = document.querySelector('#item-qty');
const calcTitle = isCart ? 'Доставка на весь заказ' : 'Доставка';
calc.innerHTML = `
<section class="delivery" aria-labelledby="delivery-title">
  <div class="delivery-heading">
    <h2 id="delivery-title">${calcTitle}</h2>
    ${rates.status === 'example' ? '<span class="example">Пример расчёта</span>' : ''}
  </div>
  <div class="delivery-fields">
    <label>Район доставки
      <select data-field="zone">
        <option value="inside">Внутри МКАД</option>
        <option value="outside">За МКАД</option>
      </select>
    </label>
    <label id="distance-field" hidden>От МКАД по дороге, км
      <input data-field="km" type="number" min="0.1" step="any" inputmode="decimal" placeholder="Например, 20">
    </label>
    <label>Объём груза, м³
      <input data-field="volume" type="number" min="0.01" step="any" inputmode="decimal" placeholder="Например, 5">
    </label>
    <label>Этаж разгрузки
      <input data-field="floor" type="number" min="1" step="1" inputmode="numeric">
    </label>
    <label id="access-field" hidden>Как поднять груз
      <select data-field="access">
        <option value="stairs">По лестнице</option>
        <option value="lift">Грузовой лифт</option>
      </select>
    </label>
    <label>Время доставки
      <select data-field="time">
        <option value="day">Днём</option>
        <option value="timed">К точному времени</option>
        <option value="night">Ночью</option>
      </select>
    </label>
  </div>
  <dl class="delivery-result" aria-live="polite" aria-atomic="true">
    <div><dt>Доставка</dt><dd id="delivery-fee"></dd></div>
    <div id="delivery-total-row" class="delivery-total"><dt>Аренда с доставкой</dt><dd id="delivery-total"></dd></div>
    <div id="delivery-extra-row"><dt>Дополнительно</dt><dd id="delivery-extra"></dd></div>
  </dl>
  <p class="delivery-note" id="delivery-note"></p>
  <p class="delivery-note">Вывоз и монтаж уточнит менеджер.</p>
</section>`;

const field = Object.fromEntries([...calc.querySelectorAll('[data-field]')].map((element) => [element.dataset.field, element]));
for (const [key, element] of Object.entries(field)) {
  element.value = details[key];
  if (element.matches('select') && !element.value) element.value = defaults[key];
}

const live = (name) => document.querySelector('#delivery-' + name);

function showFee(text) {
  live('fee').textContent = text;
  if (live('quick')) live('quick').textContent = text.charAt(0).toLowerCase() + text.slice(1);
}

function numberField(name) {
  return field[name].validity.valid && Number.isFinite(field[name].valueAsNumber) ? field[name].valueAsNumber : null;
}

function renderQuote(rental) {
  const parameters = {
    zone: field.zone.value, km: numberField('km'), volume: numberField('volume'),
    floor: numberField('floor'), access: field.access.value, time: field.time.value,
  };
  document.querySelector('#distance-field').hidden = field.km.disabled = parameters.zone !== 'outside';
  document.querySelector('#access-field').hidden = field.access.disabled = !(parameters.floor > 1);

  const quote = rental === null ? { state: 'invalid-rental', message: 'Укажите количество товара.' }
    : estimateDelivery(rental, parameters);

  live('extra-row').hidden = quote.state !== 'ready' || quote.extras.length === 0;
  live('total-row').hidden = quote.state !== 'ready';
  if (quote.state !== 'ready') {
    const baseVisible = quote.state === 'volume' && parameters.zone === 'inside' && rental < rates.freeFrom;
    showFee(baseVisible ? rent(rates.vehicles[0].base) : 'Требуется уточнение');
    live('note').textContent = quote.message;
    return;
  }

  showFee(quote.minimum === 0 && !quote.pending ? 'Бесплатно'
    : quote.pending && quote.minimum === 0 ? 'Проезд бесплатно' : money(quote.minimum));
  live('extra').textContent = quote.extras.map(({ name, amount }) =>
    amount === null ? name : name + ' ' + money(amount)
  ).join(', ') + (quote.pending ? ' · по согласованию' : '');
  live('total').textContent = rent(rental + quote.minimum);
  const route = parameters.zone === 'outside' ? format.format(parameters.km) + ' км от МКАД по дороге' : 'в пределах МКАД';
  live('note').textContent = quote.transport === 0
    ? 'Бесплатный проезд при аренде от ' + money(rates.freeFrom) + '.'
    : quote.vehicle.name + ', ' + route + '. Подбор машины предварительный.';
}

function updateCard() {
  const quantity = itemQuantity.valueAsNumber;
  const rental = validQuantity(quantity) ? products[page].price * quantity : null;
  document.querySelector('#item-subtotal').textContent = rental === null ? 'Укажите количество' : rent(rental);
  document.querySelector('#add-to-cart').disabled = rental === null;
  document.querySelectorAll('[data-qty]').forEach((button) => {
    button.setAttribute('aria-pressed', String(Number(button.dataset.qty) === quantity));
  });
  renderQuote(rental);
}

function updateCart() {
  const empty = Object.keys(order).length === 0;
  document.querySelector('#cart-empty').hidden = !empty;
  document.querySelector('#cart-layout').hidden = empty;
  if (empty) return;
  document.querySelector('#cart-subtotal').textContent = rent(sumOrder());
  renderQuote(sumOrder());
}

calc.addEventListener('input', (event) => {
  const key = event.target.dataset.field;
  if (!key) return;
  details[key] = event.target.value;
  saveState();
  if (isCart) updateCart();
  else updateCard();
});

function step(field, delta) {
  const current = field.valueAsNumber;
  field.value = Math.min(maxQuantity, Math.max(1, (validQuantity(current) ? current : 1) + delta));
  field.dispatchEvent(new Event('input', { bubbles: true }));
}

if (itemQuantity) {
  const added = document.querySelector('#added');
  itemQuantity.addEventListener('input', () => {
    added.textContent = '';
    updateCard();
  });
  document.querySelector('.quantity-group').addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.step) step(itemQuantity, Number(button.dataset.step));
    else if (button.dataset.qty) {
      itemQuantity.value = button.dataset.qty;
      itemQuantity.dispatchEvent(new Event('input', { bubbles: true }));
    }
  });
  document.querySelector('#add-to-cart').addEventListener('click', () => {
    const qty = itemQuantity.valueAsNumber;
    if (!validQuantity(qty)) return;
    if ((order[page] ?? 0) + qty > maxQuantity) {
      added.textContent = 'В корзине для одного товара доступно до ' + format.format(maxQuantity) + ' шт.';
      return;
    }
    order[page] = (order[page] ?? 0) + qty;
    saveState();
    updateBag();
    added.textContent = 'В корзине ' + format.format(order[page]) + ' шт.';
  });
  updateCard();
}

if (isCart) {
  const rows = document.querySelector('#cart-items');
  const addRow = ([id, quantity]) => {
    const product = products[id];
    const row = document.createElement('li');
    row.className = 'cart-item';
    row.dataset.item = id;
    row.innerHTML = `
      <a class="cart-product" href="${product.page}">
        <img src="assets/${product.image}" alt="" width="96" height="72">
        <span><strong>${product.name}</strong><small>${rent(product.price)} за штуку</small></span>
      </a>
      <div class="stepper">
        <button type="button" data-step="-1" aria-label="Уменьшить количество: ${product.name}">−</button>
        <input type="number" min="1" max="${maxQuantity}" step="1" inputmode="numeric" value="${quantity}" aria-label="Количество: ${product.name}">
        <button type="button" data-step="1" aria-label="Увеличить количество: ${product.name}">+</button>
      </div>
      <strong class="line-total">${rent(product.price * quantity)}</strong>
      <button type="button" class="remove" data-remove aria-label="Убрать: ${product.name}">×</button>`;
    rows.append(row);
  };
  Object.entries(order).forEach(addRow);

  rows.addEventListener('input', (event) => {
    const input = event.target;
    if (!validQuantity(input.valueAsNumber)) return;
    const row = input.closest('[data-item]');
    const id = row.dataset.item;
    order[id] = input.valueAsNumber;
    row.querySelector('.line-total').textContent = rent(products[id].price * order[id]);
    saveState();
    updateBag();
    updateCart();
  });
  rows.addEventListener('focusout', (event) => {
    const input = event.target;
    if (input.matches('input') && !validQuantity(input.valueAsNumber)) {
      input.value = order[input.closest('[data-item]').dataset.item];
    }
  });
  rows.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    const row = button.closest('[data-item]');
    if (button.dataset.step) {
      step(row.querySelector('input'), Number(button.dataset.step));
      return;
    }
    delete order[row.dataset.item];
    row.remove();
    saveState();
    updateBag();
    updateCart();
    (rows.querySelector('.remove') ?? document.querySelector('.empty-actions a')).focus();
  });
  updateCart();
}

updateBag();
window.addEventListener('pageshow', (event) => {
  if (event.persisted) location.reload();
});
