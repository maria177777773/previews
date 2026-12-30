(() => {
  const stage = document.querySelector('.slovo-hero')
  const slides = [...stage.querySelectorAll('.hero-object')]
  const [prev, toggle, next] = stage.querySelectorAll('.hero-cycle')
  const input = document.querySelector('#mainQuery')
  const form = input.form
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const pauseIcon = 'M9 6v12m6-12v12'
  const playIcon = 'm9 6 8 6-8 6z'
  const delay = 2700
  let current = 0
  let rotation, typing
  let paused = reduced.matches
  let composing = false

  function warm(index) {
    const img = slides[index].querySelector('img')
    if (img.dataset.src) {
      img.src = img.dataset.src
      delete img.dataset.src
    }
    return img
  }

  function write(word, animate) {
    clearInterval(typing)
    if (!animate || input.value || document.activeElement === input || reduced.matches) {
      input.placeholder = word
      return
    }
    let length = 1
    input.placeholder = word[0]
    typing = setInterval(() => {
      input.placeholder = word.slice(0, ++length)
      if (length >= word.length) clearInterval(typing)
    }, Math.min(54, 480 / word.length))
  }

  let change = 0
  async function show(index, animate = true) {
    const request = ++change
    const target = (index + slides.length) % slides.length
    try { await warm(target).decode() } catch {}
    if (request !== change) return
    slides[current].hidden = true
    current = target
    const slide = slides[current]
    slide.hidden = false
    const {bg, fg, word} = slide.dataset
    document.documentElement.style.setProperty('--hero-bg', bg)
    document.documentElement.style.setProperty('--hero-fg', fg)
    write(word, animate)
    warm((current + 1) % slides.length)
  }

  function resetClock() {
    clearTimeout(rotation)
    if (paused || composing || reduced.matches || document.hidden || input.value || form.contains(document.activeElement)) return
    rotation = setTimeout(async () => {
      await show(current + 1)
      resetClock()
    }, delay)
  }
  function syncToggle() {
    toggle.setAttribute('aria-label', paused ? 'Возобновить смену предметов' : 'Приостановить смену предметов')
    toggle.querySelector('path').setAttribute('d', paused ? playIcon : pauseIcon)
    toggle.hidden = reduced.matches
    resetClock()
  }
  function step(offset) {
    clearTimeout(rotation)
    show(current + offset).then(resetClock)
  }
  prev.onclick = () => step(-1)
  next.onclick = () => step(1)
  toggle.onclick = () => {
    paused = !paused
    syncToggle()
  }
  form.addEventListener('focusin', () => {
    ++change
    clearTimeout(rotation)
    write('Что ищете?', false)
  })
  form.addEventListener('focusout', () => queueMicrotask(() => {
    if (!form.contains(document.activeElement)) write(slides[current].dataset.word, false)
    resetClock()
  }))
  input.addEventListener('compositionstart', () => {
    composing = true
    resetClock()
  })
  input.addEventListener('compositionend', () => {
    composing = false
    resetClock()
  })
  input.addEventListener('input', resetClock)
  form.addEventListener('submit', () => {
    if (input.value.trim()) return
    input.value = slides[current].dataset.word
    input.dispatchEvent(new Event('input', {bubbles: true}))
  }, true)
  reduced.addEventListener('change', () => {
    paused = reduced.matches
    syncToggle()
  })
  document.addEventListener('visibilitychange', resetClock)
  input.placeholder = slides[0].dataset.word
  window.addEventListener('load', () => warm(1), {once: true})
  syncToggle()
})();

(() => {
  const dialog = document.querySelector('dialog')
  function update() {
    for (const field of dialog.querySelectorAll('input[type="tel"][name="phone"]')) {
      field.placeholder = '+7 (___) ___-__-__'
      if (field.closest('.slovo-phone')) continue
      const wrap = document.createElement('span')
      wrap.className = 'slovo-phone'
      const flag = document.createElement('span')
      flag.className = 'flag-ru'
      flag.setAttribute('aria-label', 'Россия')
      flag.setAttribute('role', 'img')
      field.before(wrap)
      flag.innerHTML = "<svg class=\"flag-svg\" viewBox=\"0 0 18 12\" aria-hidden=\"true\" focusable=\"false\"><rect width=\"18\" height=\"4\" fill=\"#fff\"></rect><rect y=\"4\" width=\"18\" height=\"4\" fill=\"#0039a6\"></rect><rect y=\"8\" width=\"18\" height=\"4\" fill=\"#d52b1e\"></rect></svg>"
      wrap.append(flag, field)
    }
    for (const consent of dialog.querySelectorAll('input[name="consent"][checked]')) consent.removeAttribute('checked')
  }
  new MutationObserver(update).observe(dialog, {childList: true, subtree: true})
})();

document.addEventListener('click', event => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
  const anchor = event.target.closest('a[href^="#"]')
  if (!anchor) return
  const destination = document.getElementById(anchor.hash.slice(1))
  if (!destination) return
  event.preventDefault()
  const dialog = anchor.closest('dialog[open]')
  if (dialog) dialog.dispatchEvent(new Event('cancel', {cancelable:true}))
  destination.scrollIntoView({block:'start'})
  history.replaceState(null,'',location.pathname+location.search+anchor.hash)
})
