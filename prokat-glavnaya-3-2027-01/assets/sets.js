;(()=>{
 const one=(s,root=document)=>root.querySelector(s)
 const all=(s,root=document)=>Array.from(root.querySelectorAll(s))
 const rows=grid=>2*Math.max(1,getComputedStyle(grid).gridTemplateColumns.split(' ').length)
 const topic=one('main')?.dataset.event
 const product=one('.seatDetail')?.dataset.key
 if(topic==='maslenitsa'){packs[164][5]='media/n3112/zima-b/maslenitsa-v-ofise.webp';pins[164]=[[0,47,40]]}
 if(topic==='23-fevralya')pins[100]=[[1,42,37]]
 if(topic==='14-fevralya')packs[97][5]='media/catalog39/n3112-bal.webp'
 const finder=one('#packFinder')
 const home=one('#sets #kits')
 const offer=one('#orderTitle19')
 const selected=()=>{
  const slug=finder?.elements.namedItem('povod')?.value || (home?mode:topic)
  return Object.hasOwn(genitive,slug)?genitive[slug]:''
 }
 const eventText=()=>selected()?' для '+selected():' для вашего события'
 function request(section){
  const itemKey=section.dataset.pickItem||product
  const shelf=section.closest('.shelf28')
  const tag=one('.tabs28 [aria-pressed="true"]:not([data-filter="0"])',shelf||section)
  const limit=one('#filterPacks [aria-pressed="true"]')?.dataset.limit
  const heading=one('h2',section)?.textContent.trim()||''
  const context=[]
  let subject='набор'+eventText(),button='Обсудить с менеджером',title='Нужно что-то изменить в наборе?'
  let intro='Соберём набор под вас с учётом площадки, числа гостей и бюджета.'
  if(itemKey){
   const staff=db[itemKey]?.[2]===15
   subject=staff?'программу мероприятия':'набор с выбранным товаром'
   context.push((staff?'Специалист':'Товар')+' · '+(db[itemKey]?.[0]||one('main h1')?.textContent.trim()))
   if(staff){
    title='Нужна другая программа?';button='Подобрать программу'
    intro='Учтём формат праздника, подберём команду и оборудование.'
   }
  }else if(topic==='personal'){
   title='Нужен другой состав команды?';button='Подобрать команду'
   subject='команду для мероприятия';intro='Подберём специалистов под вашу программу и время работы.'
  }else if(topic==='brending'){
   title='Нужна другая промозона?';button='Подобрать промозону'
   subject='промозону с брендингом';intro='Учтём размер площадки, фирменные цвета и бюджет на оформление.'
  }else if(tag){
   subject='набор для вашего события'
  }else if(/^Готовые наборы (с |со )/.test(heading)){
   subject=heading.replace(/^Готовые наборы /,'набор ')
  }
  if(tag)context.push('Событие · '+tag.firstChild.textContent.trim())
  if(finder?.dataset.request21&&!shelf)context.push(finder.dataset.request21)
  if(home&&nGuests)context.push('Количество гостей · '+nGuests)
  if(Number(limit))context.push('Количество гостей · '+(one('#filterPacks [aria-pressed="true"]')?.dataset.exact?'':'от ')+limit)
  if((finder&&one('#setResults .finderEmpty'))||(home&&one('.empty',home))||(section.id==='packs15'&&!one('.kit:not([hidden])',section))){
   title='Соберём набор под ваши условия'
   intro='Учтём выбранные параметры и предложим подходящий состав.'
  }
  return {title,intro,button,subject,context}
 }
 const portrait=(kind='')=>`<div class="person44 ${kind}"><img width="1254" height="1254" alt="Менеджер по подбору оборудования" src="${managerUrl}" loading="lazy"></div>`
 const managerUrl = new URL('manager45.webp', document.currentScript.src).href;
 const spark=`<svg aria-hidden="true" viewBox="0 0 200 140" class="spark44"><path d="M25 14Q27 29 40 30Q27 31 25 46Q23 31 10 30Q23 29 25 14" fill="#ffb52e"/><path d="M182 50Q184 61 194 62Q184 63 182 74Q180 63 170 62Q180 61 182 50" fill="#ef335e"/><path d="M145 7l4 10m16-3-7 9m15 6-10 2" fill="none" stroke="#00928e" stroke-width="4" stroke-linecap="round"/></svg>`
 const art=()=>`<div class="art44">${spark}${portrait()}</div>`
 function choose(section){
  const {subject,context}=request(section)
  const note=['Помогите подобрать '+subject+'.',...context,location.href.split('#')[0]].join('\n')
  stack(()=>{
   const title=subject.startsWith('набор')?'Соберём '+(selected()?'набор'+eventText():'набор под вас'):'Подберём '+subject
   const detail=context.length?context.join(' · '):'Наш менеджер подберёт оборудование под вашу площадку, число гостей и бюджет.'
   const intro='<div class="intro44"><div><p>'+safe(detail)+'</p></div>'+art()+'</div>'
   const submit='<button class="cta44" type="submit">Получить скидку 5% '+I('arrow')+'</button>'
   const chats='<div class="or44">Или напишите менеджеру</div>'+channels19().replace('orderButtons','messengers44')
   const fields=fields19().replace('fields15','fields44').replace(/<input type="tel"[^>]+>/,'<span class="number44">$&</span>')
   const form='<form class="quickForm right44">'+fields+submit+agree19().replace('legal','agree44')+chats+'</form>'
   show(title,'<div class="form44" data-f="2">'+intro+form+'</div>',true)
   const head=one('.panelHead',modal)
   one('.intro44 > div',modal).prepend(one('h2',head))
   modal.classList.add('manager45')
   wireForm(one('form',modal),()=>note,'selection')
  })
 }
 function attach(section,target){
  const strip=document.createElement('div')
  strip.className='pick43'
  strip.innerHTML=art()+'<div class="copy44"><strong></strong><p></p></div><button class="cta44" type="button" aria-haspopup="dialog" data-pick43><span></span>'+I('arrow')+'</button>'
  if((!document.documentElement.dataset.r2&&location.pathname==='/')||location.pathname==='/index.html'||/^\/(?:14-fevralya|23-fevralya|8-marta|maslenitsa|tatyanin-den)(?:\/index[.]html|\/)?$/.test(location.pathname)){const f=strip.querySelector('.person44 img');f.src='media/n3112/scena.webp';f.alt='Сцена с фермой, светом и звуком';f.width=600;f.height=600}
  if(section.id==='sets'){
   strip.id='custom-kit'
   if(location.hash==='#custom-kit')window.addEventListener('load',async()=>{
    await document.fonts.ready
    if(location.hash==='#custom-kit')strip.scrollIntoView({block:'center',behavior:'instant'})
   },{once:true})
  }
  target.append(strip)
  one('button',strip).onclick=()=>choose(section)
  function update(){
   const {title,intro,button}=request(section)
   one('strong',strip).textContent=title
   one('p',strip).textContent=section.dataset.zimniyPodbor||intro
   one('span',strip).textContent=button
   if(finder&&!section.matches('.shelf28')&&offer&&!offer.closest('.r2-order'))offer.textContent=selected()||!offer.closest('.evening47')?'Подберём набор'+eventText():'Давайте соберём всё под вас'
  }
  update()
  return update
 }
 // Карточки из того же каталога и в том же порядке, что у кнопки «Показать ещё».
 for(const grid of all('main .relatedKits.list22,main #kits')){
  const controls=grid.nextElementSibling
  if(!controls?.matches('.batch22'))continue
  const rest=controls.dataset.next.split(',').filter(Boolean).map(Number)
  const size=rows(grid)
  const overflow=Array.from(grid.children).slice(size)
  const ids=overflow.map(x=>one('[data-act^="pack:"]',x)?.dataset.act.split(':')[1])
  if(ids.length&&ids.every(Boolean)){
   rest.unshift(...ids)
   overflow.forEach(x=>x.remove())
   if(!one('.grow22',controls))controls.insertAdjacentHTML('afterbegin','<button type="button" class="btn soft grow22">Показать ещё '+I('down')+'</button>')
  }
  const count=Math.max(0,size-grid.children.length)
  grid.insertAdjacentHTML('beforeend',rest.splice(0,count).map(i=>relatedCard22(i,controls.dataset.key)).join(''))
  controls.dataset.next=rest.join(',')
  if(!rest.length)one('.grow22',controls)?.remove()
  if(grid===home)continue
  const section=grid.closest('section')
  attach(section,section)
 }
 for(const section of all('main #packs15')){
  const grid=one('.fullKits',section),buttons=one('.browseAll22',section)
  if(!grid||!buttons)continue
  const cards=all('.kit',grid)
  function matchesGuests(card){
   const filter=one('[data-limit][aria-pressed="true"]',section)
   const size=Number(filter?.dataset.limit||0), guests=Number(card.dataset.guests)
   return !size||(filter.dataset.exact?guests===size:guests>=size)
  }
  const more=document.createElement('button')
  more.className='btn soft more43';more.type='button';more.innerHTML='Показать ещё '+I('down')
  buttons.prepend(more)
  const update=attach(section,section)
  let expanded=false
  function render(){
   const eligible=cards.filter(matchesGuests)
   const size=rows(grid)
   const visible=new Set(expanded?eligible:eligible.slice(0,size))
   for(const card of cards)card.hidden=!visible.has(card)
   more.hidden=expanded||eligible.length<=size
   update()
  }
  more.onclick=()=>{
   const next=cards.find(x=>x.hidden&&matchesGuests(x))
   expanded=true;render()
   one('a',next||grid)?.focus({preventScroll:true})
   next?.scrollIntoView({block:'start'})
  }
  for(const button of all('[data-limit]',section))button.addEventListener('click',()=>{expanded=Boolean(section.dataset.zimniyPodbor);render()})
  function reveal(){
   if(cards.some(x=>x.id&&'#'+x.id===location.hash)){
    one('[data-limit="0"]',section)?.click()
    expanded=true;render()
   }
  }
  render();reveal();window.addEventListener('hashchange',reveal)
 }
 const main=one('#sets')||one('.finder')
 if(main&&(home||finder)){
  const update=attach(main,main)
  new MutationObserver(update).observe(home||one('#setResults'),{childList:true})
  const button=one('.finderHeading [data-act="toOrder"]',main)
  if(button){button.removeAttribute('data-act');button.setAttribute('aria-haspopup','dialog');button.onclick=()=>choose(main)}
 }
 for(const grid of all('.shelf28 .grid28')){
  if(!one('.kit28',grid))continue
  const shelf=grid.closest('.shelf28')
  const update=attach(shelf,grid.parentElement)
  for(const button of all('[data-filter]',shelf))button.addEventListener('click',update)
 }
 const dialog=one('dialog')
 if(dialog)new MutationObserver(()=>{
  const example=one('.examples:has(.relatedKits)',dialog)
  if(!example||one('.pick43',example))return
  const key=one('[data-act^="orderOne:"]',dialog)?.dataset.act.slice(9)
  if(key)example.dataset.pickItem=key
  attach(example,example)
 }).observe(dialog,{childList:true})
 sync()
})()

;if((!document.documentElement.dataset.r2&&location.pathname==='/')||location.pathname==='/index.html'){
  const F='media/n3112/furshet.webp'
  if(typeof packs!=='undefined'&&packs[194])packs[194][5]=F
  document.querySelectorAll('img[src="media/v22/crew4.webp"]').forEach(i=>{i.src=F})
  for(const [href,name,alt] of [['svadba/','svadba','Жених, невеста и гости у цветочной арки в оранжерее'],['koncert-festival/','koncert','Зрители слушают группу на открытой сцене в парке'],['hellouin/','hellouin','Гости в костюмах на вечеринке с тыквами на веранде']]){
    document.querySelectorAll('a.holiday[href="'+href+'"] img').forEach(i=>{i.srcset='media/n3112/'+name+'-600.webp 600w, media/n3112/'+name+'-1200.webp 1200w';i.sizes='(max-width: 730px) 92vw, 360px';i.src='media/n3112/'+name+'-1200.webp';i.alt=alt})
  }
}

;if((!document.documentElement.dataset.r2&&location.pathname==='/')||location.pathname==='/index.html'){
  const s=document.createElement('style')
  s.textContent='.art44.n3112:before{display:none}.art44 .person44.n3112{inset:50% auto auto 50%;width:184px;max-width:90%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;overflow:hidden}.art44 .person44.n3112 img{object-fit:cover;object-position:center}@media(max-width:820px){.pick43 .art44.n3112{width:160px!important}.pick43 .art44 .person44.n3112{inset:0;width:100%;max-width:none;transform:none}}'
  document.head.append(s)
  document.querySelectorAll('img[src="media/n3112/scena.webp"]').forEach(i=>{i.parentElement.classList.add('n3112');i.closest('.art44')?.classList.add('n3112')})
}

;(()=>{
 /* Главная, «Чаще всего заказывают»: настоящие снимки у похожих шатров и одна высота фото */
 const rail=document.querySelector('#popularItems')
 if(!rail||location.pathname!=='/')return
 const swap=['13590d5a','ddd27dd3','b42141b6','3522f4a6','a7e93357','bf976a9b','980bb4af','5fc3a950']
 const put={'72a30e08':'media/catalog39/a6c94cb66bf7ab8913e4.webp','51ee86fe':'media/v25/38d8850ef7686908.webp',
  '3f31a2ef':'media/catalog39/7eb8b856e598c99dcd72.webp','1253588d':'media/catalog39/f7812572dcf837afbd9e.webp'}
 const css=document.createElement('style')
 css.textContent='#popularItems .item18 img.ph18,#popularItems .object img.cutout{height:75%!important;width:auto!important;max-width:none!important}'+
  '#popularItems .item18 img.ph18.shot31{width:auto!important;aspect-ratio:4/3!important;object-fit:cover!important;mix-blend-mode:normal!important;border-radius:14px}'
 document.head.append(css)
 const fix=()=>{
  for(const id of swap)for(const main of rail.querySelectorAll('img.ph18.ps-'+id+':not(.shot31)')){
   const other=main.parentElement.querySelector('img.live18')
   if(!other||!(main.getAttribute('src')||'').includes('studio18/'))continue
   const src=main.getAttribute('src'),alt=main.alt
   main.setAttribute('src',other.getAttribute('src'));main.alt=other.alt
   other.setAttribute('src',src);other.alt=alt
   plain(main,id)
  }
  for(const id in put)for(const main of rail.querySelectorAll('img.ph18.ps-'+id+':not(.shot31)')){
   main.setAttribute('src',put[id]);plain(main,id)
  }
 }
 function plain(img,id){img.classList.remove('ps-'+id);img.removeAttribute('data-obj');img.classList.add('shot31')}
 fix()
 new MutationObserver(fix).observe(rail,{childList:true,subtree:true})
})()

;(()=>{
 /* Главная на телефоне: не меньше 16px вокруг трёх кнопок */
 if(location.pathname!=='/')return
 const s=document.createElement('style')
 s.textContent='@media(max-width:800px){#mainSearch{margin-bottom:8px!important}#catalog>button.expand{margin-top:18px!important}#custom-kit>button.cta44{margin-top:4px!important}}'
 document.head.append(s)
})()
