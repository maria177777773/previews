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
  const features = JSON.parse(stage.dataset.featureMap)
  const cards = [...document.querySelectorAll('#holidayStrip .holiday')]
    .filter(card => Object.hasOwn(features,card.getAttribute('href')))
  const image = stage.querySelector('img')
  const heading = stage.querySelector('h3')
  const date = stage.querySelector('p')
  const next = stage.querySelector('button')
  if (next && cards.length > 1) {
    const dir = image.src.slice(0,image.src.lastIndexOf('/')+1)
    let active = cards.findIndex(card => image.src.endsWith('/'+features[card.getAttribute('href')]))
    next.addEventListener('click', async () => {
      active = (active+1) % cards.length
      const chosen = cards[active]
      const url = dir + features[chosen.getAttribute('href')]
      const preload = new Image()
      preload.src = url
      try { await preload.decode() } catch { return }
      if (chosen !== cards[active]) return
      heading.textContent = chosen.querySelector('b').textContent
      date.textContent = chosen.querySelector('time').textContent
      image.alt = heading.textContent
      image.src = url
      chosen.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant',container:'nearest'})
    })
  } else if (next) {
    next.hidden = true
  }

  const kits = document.querySelector('#kits')
  const kitArt = JSON.parse(kits.closest('#sets').dataset.kitArt)
  function arrangeKits() {
    for (const article of kits.querySelectorAll('.kit')) {
      const scene = article.querySelector('.scene')
      if (!scene) continue
      const id = scene.querySelector('[data-act^="pack:"]')?.dataset.act.split(':')[1]
      const photo = scene.querySelector('img')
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
  function arrangeProducts() {
    for (const card of popular.querySelectorAll('.product:not([data-product-cut])')) {
      const anchor = card.querySelector('.objectPhoto')
      const id = card.querySelector('[data-act^="add:"]')?.dataset.act.split(':')[1]
      const replacement = productArt[id]
      const [photo,...extra] = anchor?.querySelectorAll('img') || []
      if (!replacement || !photo) continue
      card.dataset.productCut = 'true'
      photo.removeAttribute('srcset')
      photo.removeAttribute('sizes')
      photo.removeAttribute('class')
      photo.src = replacement
      extra.forEach(original => original.remove())
      anchor.querySelector('.tag18')?.remove()
    }
  }
  arrangeProducts()
  new MutationObserver(arrangeProducts).observe(popular,{childList:true})

  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const objects = [...document.querySelectorAll('.pick-art, #catalog .category, .connect19, #sets')];
  if ('IntersectionObserver' in window) {
    const visible = new Set()
    const scroll = () => {
      if (motion.matches) return
      for (const element of visible) {
        const rect = element.getBoundingClientRect()
        const phase = (innerHeight/2 - (rect.top + rect.height/2))/innerHeight
        element.style.setProperty('--drift', `${Math.max(-13,Math.min(13,phase*24))}px`)
      }
    }
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target)
        else visible.delete(entry.target)
      }
      scroll()
    })
    objects.forEach(element => observer.observe(element))
    let pending = false
    window.addEventListener('scroll', () => {
      if (pending || motion.matches) return
      pending = true
      requestAnimationFrame(() => {
        pending = false
        scroll()
      })
    }, {passive:true})
  }
})();
