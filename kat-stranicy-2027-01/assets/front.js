(() => {
  const form = document.getElementById('ki-form');
  if (!form) return;

  const contact = form.elements.contact;
  const button = form.querySelector('button[type=submit]');
  const status = form.querySelector('[role=status]');
  const consent = form.elements.consent;
  const isPreview = form.dataset.mode !== 'live';
  let attempt;
  let pending = false;
  let completed = false;

  // The site's shared consent script reuses this checkbox.
  form.__ccBox = consent;
  form.__ccLab = consent.closest('label');

  function digits(value) {
    let number = value.replace(/\D/g, '');
    if (value.trimStart().startsWith('+7')) number = number.slice(1);
    if (number.length >= 11 && /^[78]/.test(number)) number = number.slice(1);
    return number.slice(0, 10);
  }

  function mask(number) {
    if (!number) return '';
    let index = 0;
    return '+7 (___) ___-__-__'.replace(/_/g, () => number[index++] || '_');
  }

  contact.addEventListener('beforeinput', (event) => {
    if (event.inputType !== 'deleteContentBackward' || contact.selectionStart !== contact.selectionEnd) return;
    const caret = contact.selectionStart;
    const prefix = contact.value.slice(0, caret);
    const index = digits(prefix).length;
    if (!index || !/\D$/.test(prefix)) return;
    event.preventDefault();
    const number = digits(contact.value);
    contact.value = mask(number.slice(0, index - 1) + number.slice(index));
    const position = [4, 5, 6, 9, 10, 11, 13, 14, 16, 17][index - 1];
    contact.setSelectionRange(position, position);
  });

  contact.addEventListener('input', () => {
    const input = contact.value;
    const caret = contact.selectionStart;
    const number = digits(input);
    const before = digits(input.slice(0, caret)).length;
    contact.value = mask(number);
    const position = [4, 5, 6, 9, 10, 11, 13, 14, 16, 17, 18][before];
    if (number.length && position !== undefined && number.length < 10) {
      contact.setSelectionRange(position, position);
    }
    contact.removeAttribute('aria-invalid');
    contact.setCustomValidity('');
  });

  function feedback(message, error = false) {
    status.textContent = message;
    status.toggleAttribute('data-error', error);
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (pending || completed) return;
    const number = digits(contact.value);
    if (number.length !== 10) {
      contact.setAttribute('aria-invalid', 'true');
      feedback('Введите номер полностью.', true);
      contact.focus();
      return;
    }
    if (isPreview) {
      feedback('В превью заявки не отправляются.');
      return;
    }

    const name = form.elements.name.value.trim();
    if (!name) {
      feedback('Укажите имя.', true);
      form.elements.name.focus();
      return;
    }
    const phone = '+7' + number;
    const payload = {
      name, phone, contact: phone, messenger: form.elements.channel.value,
      source: location.pathname, page: location.pathname, referer: location.href,
      title: document.title, program: '', comment: 'Согласие ПДн: да',
      consent_pd: 'да',
    };
    const fingerprint = JSON.stringify(payload);
    if (attempt?.fingerprint !== fingerprint) {
      const id = globalThis.crypto?.randomUUID?.() || ('ki-' + Date.now() + '-' + Math.random().toString(36).slice(2));
      attempt = { fingerprint, id };
    }

    pending = true;
    const controls = Array.from(form.elements);
    controls.forEach((control) => { control.disabled = true; });
    feedback('Отправляем заявку…');
    try {
      const response = await fetch('/api/lead/', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, lead_id: attempt.id }),
        credentials: 'same-origin', signal: AbortSignal.timeout(15000),
      });
      const result = await response.json();
      if (!response.ok || result.ok !== true) throw new Error('Lead was not confirmed');
      completed = true;
      button.textContent = 'Заявка принята';
      feedback('Свяжемся с вами выбранным способом.');
      if (!result.duplicate) {
        try {
          const reachGoal = window.__ccGoal || (goal => window.ym?.(window.mainMetrikaId, 'reachGoal', goal));
          reachGoal('lead_sent');
          reachGoal('form_proposal');
        } catch { /* A counter error does not change the submission status. */ }
      }
    } catch {
      feedback('Не удалось отправить заявку. Попробуйте ещё раз.', true);
      controls.forEach((control) => { control.disabled = false; });
    } finally {
      pending = false;
    }
  });

  button.disabled = false;
})();
