'use strict';

const SITE = 'https://prokat-stolitsa.ru/';
function comparisonNotice(form) {
  let status = form.querySelector('.comparison-status');
  if (!status) {
    status = document.createElement('p');
    status.className = 'comparison-status';
    status.setAttribute('role', 'status');
    form.append(status);
  }
  status.textContent = 'Это превью. Заявка не отправлена.';
}

window.prokatLead = {
  attach() {},
  submit() { return Promise.resolve(false); },
};

document.addEventListener('submit', event => {
  event.preventDefault();
  event.stopImmediatePropagation();
  comparisonNotice(event.target);
}, true);

document.addEventListener('click', event => {
  const channel = event.target.closest('a[href*="telegram.me"],a[href*="t.me/"],a[href*="max.ru/"]');
  if (!channel) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  comparisonNotice(channel.closest('form') || channel.parentNode);
}, true);

function resolveDynamic(root) {
  if (!(root instanceof Element)) return;
  for (const el of [root, ...root.querySelectorAll('img[src],a[href],input[type=tel]')]) {
    if (el.matches('input[type=tel]')) {
      if (el.placeholder !== '+7 (___) ___-__-__') el.placeholder = '+7 (___) ___-__-__';
      continue;
    }
    const attr = el.tagName === 'IMG' ? 'src' : el.tagName === 'A' ? 'href' : '';
    const raw = attr && el.getAttribute(attr);
    if (raw && /^(?:\/?(?:media|assets|katalog|prazdniki|usloviya|brending|kontakty|gotovye-nabory)\/)/.test(raw)) {
      el.setAttribute(attr, new URL(raw, SITE).href);
    }
  }
}

new MutationObserver(records => {
  for (const record of records) {
    if (record.type === 'attributes') resolveDynamic(record.target);
    else for (const added of record.addedNodes) resolveDynamic(added);
  }
}).observe(document.body, {subtree: true, childList: true, attributes: true, attributeFilter: ['src','href']});
