'use strict';

document.addEventListener('click', event => {
  const kit = event.target.closest('[data-money-kit]');
  if (!kit) return;
  event.preventDefault();
  const section = document.getElementById('order');
  const summary = section.querySelector('.money-selected');
  const form = section.querySelector('.quickForm');
  if (summary.hidden && form && window.prokatLead && typeof window.pageOrder === 'function') {
    window.prokatLead.attach(form, () => [summary.textContent, window.pageOrder()].join('\n'), 'kit');
  }
  summary.textContent = kit.dataset.moneyKit;
  summary.hidden = false;
  section.scrollIntoView({block: 'start'});
  form?.querySelector('input[name="client"]')?.focus({preventScroll: true});
});
