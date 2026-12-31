;(() => {
  'use strict'
  const endpoint = 'https://crm.prokat-stolitsa.ru/api/lead'
  const prefix = 'ps-pending-lead:'
  const expiry = 24 * 60 * 60 * 1000
  const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'yclid']
  const page = location.origin + location.pathname
  const urlParams = new URLSearchParams(location.search)
  const incoming = Object.fromEntries(keys.filter(key => urlParams.get(key))
    .map(key => [key, urlParams.get(key).slice(0, 512)]))
  let source = incoming
  try {
    const saved = JSON.parse(sessionStorage.getItem('ps-lead-attribution') || '{}')
    if (Object.keys(incoming).length) sessionStorage.setItem('ps-lead-attribution', JSON.stringify(incoming))
    else source = saved
  } catch {}

  const pending = new Map()
  const forms = new WeakMap()
  const senders = new Map()
  const goal = name => {
    try { window.ym?.(114763661, 'reachGoal', name) } catch {}
  }

  function channel(link) {
    if (link.protocol === 'tel:') return 'zvonok_klik'
    if (link.protocol === 'https:' && ['t.me', 'telegram.me', 'max.ru'].includes(link.hostname)) return 'messendzher_klik'
  }

  document.addEventListener('click', event => {
    const link = event.target.closest?.('a[href]')
    const name = link && channel(link)
    if (name) goal(name)
  }, true)

  function status(form, text, fallback = false) {
    let box = form?.querySelector('[data-lead-status]')
    if (!box && form?.isConnected) {
      box = document.createElement('div')
      box.dataset.leadStatus = ''
      box.setAttribute('role', 'status')
      box.className = 'ym-hide-content'
      ;(form.querySelector('.apply19') || form).append(box)
    }
    if (!box?.isConnected) {
      if (typeof window.notify === 'function') window.notify(text)
      return
    }
    box.replaceChildren(document.createTextNode(text))
    if (!fallback) return
    const line = document.createElement('p')
    const phone = document.createElement('a')
    phone.href = 'tel:+79911501001'
    phone.textContent = '+7 (991) 150-10-01'
    line.append(phone)
    for (const link of form.querySelectorAll('a.channel[href]')) {
      if (channel(link) !== 'messendzher_klik') continue
      const alternative = document.createElement('a')
      alternative.href = link.origin + link.pathname
      alternative.textContent = link.classList.contains('max') ? 'Max' : 'Telegram'
      alternative.target = '_blank'
      alternative.rel = 'noopener noreferrer'
      line.append(document.createTextNode(' · '), alternative)
    }
    box.append(line)
  }

  function listPending() {
    try {
      for (const key of Object.keys(localStorage)) {
        if (!key.startsWith(prefix)) continue
        const saved = JSON.parse(localStorage.getItem(key))
        if (!saved || !saved.payload || saved.until <= Date.now()) {
          localStorage.removeItem(key)
        } else if (!pending.has(saved.payload.request_id)) {
          pending.set(saved.payload.request_id, {...saved, stored: true})
        }
      }
    } catch {}
    return [...pending.values()]
  }

  function keep(entry) {
    pending.set(entry.payload.request_id, entry)
    try {
      const {payload, until, next} = entry
      localStorage.setItem(prefix + payload.request_id, JSON.stringify({payload, until, next}))
      entry.stored = true
    } catch {}
  }

  function drop(entry) {
    pending.delete(entry.payload.request_id)
    try { localStorage.removeItem(prefix + entry.payload.request_id) } catch {}
  }

  async function attempt(entry, force) {
    const {payload, form} = entry
    const id = payload.request_id
    if (entry.until <= Date.now()) {
      drop(entry)
      return
    }
    if (entry.stored && !form) {
      try {
        const saved = JSON.parse(localStorage.getItem(prefix + id))
        if (!saved) return drop(entry)
        entry.next = saved.next
      } catch {}
    }
    if (!force && entry.next > Date.now()) return

    let response, result
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 8500)
    try {
      response = await fetch(endpoint, {
        method: 'POST', headers: {'Content-Type': 'application/json'},
        mode: 'cors', credentials: 'omit', redirect: 'error', referrerPolicy: 'no-referrer',
        body: JSON.stringify(payload), signal: controller.signal,
      })
      result = await response.json()
    } catch {
      // После сетевой ошибки повторяем с тем же идентификатором.
    } finally {
      clearTimeout(timer)
    }
    if (response?.ok && result?.ok === true && Number.isSafeInteger(result.id) &&
        result.id > 0 && typeof result.primary === 'boolean') {
      let track = result.primary
      if (track && entry.stored) {
        try { track = localStorage.getItem(prefix + id) !== null } catch {}
      }
      drop(entry)
      if (track) {
        goal('zayavka_forma')
        if (payload.form === 'cart') goal('korzina_otpravka')
      }
      status(form, 'Заявка принята. Номер ' + result.id + '.')
      return
    }
    if (response?.status >= 400 && response.status < 500 && response.status !== 429 && result?.ok === false) {
      drop(entry)
      if (result.field === 'phone') status(form, 'Проверьте номер телефона и отправьте заявку ещё раз.')
      else if (result.field === 'consent') status(form, 'Отметьте согласие и отправьте заявку ещё раз.')
      else status(form, 'Заявку не удалось отправить. Свяжитесь с нами.', true)
      return
    }
    const delay = response?.status === 429 ? 600000 : 15000
    entry.next = Date.now() + delay
    keep(entry)
    if (form) status(form, entry.stored
      ? 'Заявка сохранена в браузере. Отправим её, когда восстановится связь.'
      : 'Сайт повторит отправку, пока эта вкладка открыта.', true)
  }

  function send(entry, force = false) {
    const id = entry.payload.request_id
    if (senders.has(id)) return senders.get(id)
    const task = (navigator.locks
      ? navigator.locks.request(prefix + id, () => attempt(entry, force))
      : attempt(entry, force)).finally(() => senders.delete(id))
    senders.set(id, task)
    return task
  }

  function retry(force = false) {
    if (navigator.onLine === false) return
    for (const entry of listPending()) send(entry, force)
  }

  // Альтернативные ссылки открывают чат без данных посетителя.
  function attach(form, makeDetails, kind) {
    if (!form?.elements.phone || !form.elements.consent) return
    form.classList.add('ym-hide-content')
    form.method = 'post'
    form.action = endpoint
    for (const input of form.querySelectorAll('input,textarea')) input.classList.add('ym-disable-keys')
    if (!form.querySelector('[name=website]')) {
      const trap = document.createElement('input')
      trap.type = 'text'
      trap.name = 'website'
      trap.tabIndex = -1
      trap.autocomplete = 'off'
      trap.hidden = true
      trap.setAttribute('aria-hidden', 'true')
      form.append(trap)
    }
    for (const link of form.querySelectorAll('a.channel[href]')) {
      link.onclick = null
      if (channel(link) === 'messendzher_klik') link.href = link.origin + link.pathname
    }
    forms.set(form, {makeDetails, kind})
    form.elements.phone.addEventListener('input', () => form.elements.phone.setCustomValidity(''))
  }

  document.addEventListener('submit', async event => {
    const form = event.target
    if (!form.matches('form.quickForm') || !form.elements.phone || !form.elements.consent) return
    event.preventDefault()
    event.stopImmediatePropagation()
    if (form.getAttribute('aria-busy') === 'true') return
    const {phone, consent, client, website} = form.elements
    const raw = phone.value.trim(), digits = raw.replace(/\D/g, '')
    phone.setCustomValidity(/^[+()0-9 .-]+$/.test(raw) && /^(?:[78]\d{10}|\d{10})$/.test(digits)
      ? '' : 'Проверьте номер телефона')
    if (!consent.checked) {
      consent.reportValidity()
      return
    }
    if (!form.reportValidity() || !form.closest('dialog') && document.querySelector('#units')?.reportValidity() === false) return
    const config = forms.get(form)
    const details = config ? config.makeDetails() : (document.querySelector('#quoteText')?.textContent.trim() || document.title)
    const data = {
      ...source, form: config?.kind || 'inline', name: client?.value.trim() || '',
      phone: raw, details: String(details || document.title) + '\nПрошу учесть скидку 5% при заказе через форму.',
      page, consent: true, consent_version: 'site-current', website: website?.value || '',
    }
    const original = listPending().find(item => {
      const {request_id, ...previous} = item.payload
      return JSON.stringify(previous) === JSON.stringify(data)
    })
    const entry = original || {payload: {...data, request_id: crypto.randomUUID()}, until: Date.now() + expiry, next: 0}
    entry.form = form
    keep(entry)
    const submit = event.submitter || form.querySelector('button[type=submit]')
    if (submit) submit.disabled = true
    form.setAttribute('aria-busy', 'true')
    status(form, 'Отправляем заявку…')
    try {
      await send(entry, true)
    } finally {
      if (submit) submit.disabled = false
      form.removeAttribute('aria-busy')
    }
  }, true)

  window.prokatLead = {attach}
  window.addEventListener('pageshow', () => retry())
  window.addEventListener('online', () => retry(true))
  setInterval(retry, 5000)
})()
