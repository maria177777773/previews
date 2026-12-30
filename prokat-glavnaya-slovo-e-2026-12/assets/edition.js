(() => {
  const pick = document.querySelector('#pick form')
  const lead = document.querySelector('#order form')
  for (const [from, to] of [['povod','occasion'], ['gosti','guest_range']]) {
    const initial = pick.querySelector(`[name="${from}"]:checked`)
    const select = value => {
      const match = [...lead.querySelectorAll(`[name="${to}"]`)].find(input => input.value === value)
      if (match) match.checked = true
    }
    if (initial) select(initial.value)
    pick.addEventListener('change', event => {
      if (event.target.name === from) select(event.target.value)
    })
  }

  const occasions = document.querySelector('.occasion-choices')
  const panels = [...occasions.querySelectorAll('.occasion-panel')]
  const menu = document.createElement('div')
  menu.className = 'occasion-menu'
  menu.setAttribute('role','group')
  menu.setAttribute('aria-label','Ситуация')
  const buttons = panels.map((panel,index) => {
    panel.id = `occasion-${index+1}`
    const button = document.createElement('button')
    button.type = 'button'
    button.textContent = panel.querySelector('h3').textContent
    button.setAttribute('aria-controls',panel.id)
    menu.append(button)
    button.addEventListener('click', () => activate(index))
    return button
  })
  function activate(index) {
    panels.forEach((panel,i) => {
      panel.hidden = i !== index
      buttons[i].setAttribute('aria-pressed',String(i === index))
    })
  }
  occasions.prepend(menu)
  occasions.dataset.enhanced = ''
  activate(0)

  const stage = document.querySelector('.holiday-stage')
  const calendar = [...document.querySelectorAll('#holidayStrip .holiday')]
  const stagePhoto = stage.querySelector('img')
  const stageHeading = stage.querySelector('h3')
  const stageDate = stage.querySelector('p')
  const arrows = document.querySelector('#holidays .arrows')
  const perPage = 2
  const pageCount = Math.ceil((calendar.length - 1) / perPage)
  let holidayPage = 0
  let active = 0
  let requested = 0

  function showHolidays() {
    const upcoming = calendar.filter((_, index) => index !== active)
    const offset = Math.min(holidayPage * perPage, upcoming.length - perPage)
    const visible = upcoming.slice(offset, offset + perPage)
    calendar.forEach(card => {
      card.hidden = !visible.includes(card)
      if (card.hidden) card.setAttribute('aria-hidden','true')
      else card.removeAttribute('aria-hidden')
    })
    visible.forEach((card, index) => { card.style.order = index })
  }

  arrows.addEventListener('click', event => {
    const button = event.target.closest('button')
    if (!button) return
    event.stopPropagation()
    const direction = button === arrows.firstElementChild ? -1 : 1
    holidayPage = (holidayPage + direction + pageCount) % pageCount
    showHolidays()
  })
  showHolidays()

  stage.querySelector('button').addEventListener('click', async () => {
    requested = (requested + 1) % calendar.length
    const chosen = calendar[requested]
    const preload = new Image()
    preload.src = chosen.querySelector('img').src
    try { await preload.decode() } catch { return }
    if (chosen !== calendar[requested]) return
    active = requested
    showHolidays()
    stageHeading.textContent = chosen.querySelector('b').textContent
    stage.toggleAttribute('data-long',stageHeading.textContent.length > 15)
    stageDate.textContent = chosen.querySelector('time')?.textContent || ''
    stageDate.hidden = !stageDate.textContent
    stagePhoto.alt = stageHeading.textContent
    stagePhoto.src = preload.src
  })

  const kits = document.querySelector('#kits')
  const kitArt = JSON.parse(kits.closest('#sets').dataset.kitArt)
  function arrangeKits() {
    for (const article of kits.querySelectorAll('.kit')) {
      const scene = article.querySelector('.scene')
      if (!scene) continue
      const id = scene.querySelector('[data-act^="pack:"]')?.dataset.act.split(':')[1]
      const photo = scene.querySelector('img')
      if (kitPinUpdates.has(id) && !scene.hasAttribute('data-pins-aligned')) {
        const names = Object.keys(packs[id][7])
        const active = new Map(pins[id].map(([index,x,y])=>[names[index],[x,y]]))
        for (const marker of scene.querySelectorAll('.spot')) {
          const key = marker.dataset.act?.slice(5)
          const point = active.get(key)
          marker.hidden = !point
          if (!point) continue
          const [x,y] = point
          marker.style.left = `${x}%`
          marker.style.top = `${y}%`
          marker.classList.toggle('right',x<35)
          marker.classList.toggle('left',x>60)
          marker.classList.toggle('below',y<45)
          active.delete(key)
        }
        const missing = pins[id].filter(([index])=>active.has(names[index]))
        if (missing.length) scene.insertAdjacentHTML('beforeend',dots(missing,names))
        scene.setAttribute('data-pins-aligned','')
      }
      if (photo && kitArt[id] && photo.getAttribute('src') !== kitArt[id]) {
        photo.removeAttribute('srcset')
        photo.removeAttribute('sizes')
        photo.src = kitArt[id]
      }
      if (id === '194') {
        const line = article.querySelector('.subline')
        if (line && line.textContent !== '40 чел · зал') line.textContent = '40 чел · зал'
      }
      if (article.querySelector('.kit-copy')) continue
      const copy = document.createElement('div')
      copy.className = 'kit-copy'
      for (const child of [...article.children]) {
        if (child !== scene) copy.append(child)
      }
      article.append(copy)
    }
  }
  arrangeKits()
  new MutationObserver(arrangeKits).observe(kits,{childList:true})


  const popular = document.querySelector('#popularItems')
  const productArt = JSON.parse(popular.closest('#popular').dataset.productArt)
  function arrangeProducts(container) {
    for (const card of container.querySelectorAll('.product:not([data-product-photo])')) {
      const anchor = card.querySelector('.objectPhoto')
      const id = card.querySelector('[data-act^="add:"]')?.dataset.act.split(':')[1]
      const replacement = productArt[id]
      const [photo,...extra] = anchor?.querySelectorAll('img') || []
      if (!replacement || !photo) continue
      const [src, fit] = replacement
      card.dataset.productPhoto = fit
      if (container === popular) anchor.parentElement.classList.remove('item18', 'studio')
      photo.removeAttribute('srcset')
      photo.removeAttribute('sizes')
      photo.removeAttribute('class')
      photo.src = src
      extra.forEach(original => original.remove())
      anchor.querySelector('.tag18')?.remove()
    }
  }
  arrangeProducts(popular)
  new MutationObserver(() => arrangeProducts(popular)).observe(popular,{childList:true})

  const dialog = document.querySelector('dialog')
  new MutationObserver(() => {
    const allProducts = dialog.querySelector('.reviewGrid20')
    if (allProducts) arrangeProducts(allProducts)
  }).observe(dialog,{childList:true,subtree:true})

  const unitPattern = new RegExp("(\\d)[ \t]+(?=(?:кВт|Вт|кг|мг|г|км|см|мм|м[²³]?|мл|л|Гц|°[CС]|дюйм(?:а|ов)?|чел\\.?|шт\\.?|мин(?:ут[аыу]?)?|час(?:а|ов)?|сек(?:унд[ауы]?)?|₽|%)(?![а-яёa-z]))", 'giu')
  const replaceUnitSpace = text => {
    if (text.parentElement?.closest('script, style, h1, .occasion-copy')) return
    const normalized = text.data.replace(unitPattern, '$1\u00a0')
    if (normalized !== text.data) text.data = normalized
  }
  const unitObserver = new MutationObserver(records => {
    for (const record of records) {
      if (record.type === 'characterData') replaceUnitSpace(record.target)
      for (const added of record.addedNodes) {
        if (added.nodeType === Node.TEXT_NODE) {
          replaceUnitSpace(added)
        } else if (added.nodeType === Node.ELEMENT_NODE) {
          const walker = document.createTreeWalker(added, NodeFilter.SHOW_TEXT)
          while (walker.nextNode()) replaceUnitSpace(walker.currentNode)
        }
      }
    }
  })
  for (const container of [document.querySelector('main'), dialog]) {
    unitObserver.observe(container, {subtree:true, childList:true, characterData:true})
  }
})();
