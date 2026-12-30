function catalog139(list,change,reset){
 const box=document.querySelector('#filters138')
 const controls=[...box.querySelectorAll('input')]
 const byId=id=>document.getElementById(id)
 const toggle=byId('filterToggle138'),done=byId('done138'),tags=byId('chosen139')
 const init=new URLSearchParams(location.search)
 const groups=new Map()
 for(const field of controls){
  const check=field.type==='checkbox',key=field.dataset.key||field.name
  if(!groups.has(key))groups.set(key,[])
  groups.get(key).push(field)
  if(check)field.checked=init.getAll(field.name).includes(field.value)
  else field.value=(init.get(field.name)||'').slice(0,10).replace(/[^\d.,]/g,'')
  if((check?field.checked:field.value)&&field.closest('details'))field.closest('details').open=true
  field.addEventListener(check?'change':'input',()=>{
   if(!check)field.value=field.value.replace(/\s+/g,'').replace(/[^\d.,]/g,'').replace(/^(\d*[.,]\d*)[.,].*$/,'$1')
   change()
  })
 }
 function clear(){
  controls.forEach(f=>{if(f.type==='checkbox')f.checked=false;else f.value=''})
 }
 function save(u){
  for(const key of new Set(controls.map(f=>f.name)))u.searchParams.delete(key)
  for(const f of controls)if(f.type==='checkbox'?f.checked:f.value)u.searchParams.append(f.name,f.type==='checkbox'?f.value:f.value.replace(/\s/g,''))
 }
 function compile(inGroup=()=>true,inSearch=()=>true){
  const rules=[]
  const chosen=[]
  for(const [key,fields] of groups){
   const active=fields.filter(f=>f.type==='checkbox'?f.checked:f.value)
   if(!active.length)continue
   chosen.push(...active)
   if(fields[0].type==='checkbox'){
    const vals=new Set(active.map(f=>f.value))
    rules.push([key,el=>vals.has(el.dataset[key])])
   }else{
    const pairs=active.map(f=>[f.dataset.min==='1',Number(f.value.replace(/\s/g,'').replace(',','.'))])
    rules.push([key,el=>{
     const v=el.dataset[key]
     return v!=null&&v!==''&&(key!=='fee'||+v>0)&&pairs.every(([min,n])=>min?+v>=n:+v<=n)
    }])
   }
  }
  tags.replaceChildren()
  for(const f of chosen){
   const b=document.createElement('button')
   b.type='button'
   const text=f.type==='checkbox'?f.value:(f.getAttribute('aria-label')||'Гостей')+' '+f.value
   b.textContent=text+' ×'
   b.setAttribute('aria-label','Убрать фильтр '+text)
   b.onclick=()=>{if(f.type==='checkbox')f.checked=false;else f.value='';change();(tags.querySelector('button')||byId('clear138')).focus({preventScroll:true})}
   tags.append(b)
  }
  toggle.textContent=(kind==='stseny'?'Размер и фильтры':'Фильтры')+(chosen.length?' · '+chosen.length:'')
  updateUX()
  byId('note138').hidden=!chosen.length
  if(typeof updateCounts==='function')updateCounts(rules,inSearch)
  const allowed=new Set()
  const counts=new Map()
  for(const [key,fields] of groups)if(fields[0].type==='checkbox')counts.set(key,new Map())
  for(const el of list){
   if(!inGroup(el))continue
   let miss=null, many=false
   for(const [key,test] of rules)if(!test(el)){if(miss){many=true;break}miss=key}
   if(many)continue
   if(!miss)allowed.add(el)
   for(const [key,stats] of counts)if(!miss||key===miss){
    const val=el.dataset[key]
    if(val)stats.set(val,(stats.get(val)||0)+1)
   }
  }
  for(const [key,stats] of counts)for(const field of groups.get(key)){
   const n=stats.get(field.value)||0
   field.parentNode.querySelector('small').textContent=n
   field.disabled=!n&&!field.checked
  }
  return el=>allowed.has(el)
 }
 function result(num){
  sync143()
  byId('result138').textContent='Найдено '+num+' из '+list.length
  done.textContent=num?'Показать '+num:'К результатам'
  const msg=byId('empty139')
  if(msg)msg.hidden=num!==0
 }
 const parent=box.parentNode
 const middle=document.createElement('div')
 middle.className='body139'
 while(box.children.length>2)middle.append(box.children[1])
 box.insertBefore(middle,done)
 const title=box.querySelector('strong')
 const icon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" width="21" height="21" aria-hidden="true"><path d="M3 7h3m5 0h10M3 17h10m5 0h3"/><circle cx="8.5" cy="7" r="2.5"/><circle cx="15.5" cy="17" r="2.5"/></svg>'
 title.insertAdjacentHTML('afterbegin',icon)
 const x=document.createElement('button')
 x.type='button';x.id='close139';x.setAttribute('aria-label','Закрыть фильтры')
 x.innerHTML='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>'
 title.parentNode.append(x)
 const dialog=document.createElement('dialog')
 dialog.id='sheet139';dialog.setAttribute('aria-label','Фильтры каталога');dialog.setAttribute('data-filter139','')
 document.body.append(dialog)
 function close(){
  if(!dialog.open)return
  dialog.close()
  parent.prepend(box)
  box.classList.remove('expanded')
  toggle.setAttribute('aria-expanded','false')
  if(toggle.offsetWidth){toggle.focus({preventScroll:true});toggle.scrollIntoView({block:'start',behavior:'instant'})}
 }
 toggle.onclick=()=>{
  dialog.append(box)
  box.classList.add('expanded')
  toggle.setAttribute('aria-expanded','true')
  dialog.showModal();middle.scrollTop=0;x.focus({preventScroll:true})
 }
 dialog.oncancel=e=>{e.preventDefault();close()}
 dialog.onclick=e=>{if(e.target===dialog)close()}
 matchMedia('(min-width:961px)').addEventListener('change',e=>{if(e.matches)close()})
 x.onclick=done.onclick=close
 const min=box.querySelector('[name=feeMin]'),max=box.querySelector('[name=feeMax]')
 const costs=[...new Set(list.map(a=>+a.dataset.fee).filter(Boolean))].sort((a,b)=>a-b)
 const money=n=>n.toLocaleString('ru-RU')
 const range=document.createElement('div')
 const price=min.closest('details')
 price.classList.add('price139')
 range.className='range139'
 price.querySelector('summary').after(range)
 const sliders=[min,max].map((f,i)=>{
  const el=document.createElement('input')
  el.type='range';el.min=0;el.max=costs.length-1
  el.setAttribute('aria-label',i?'Верхняя граница цены':'Нижняя граница цены')
  range.append(el)
  el.oninput=()=>{
   const v=i?Math.max(+el.value,+sliders[0].value):Math.min(+el.value,+sliders[1].value)
   f.value=v===(i?costs.length-1:0)?'':costs[v]
   change()
  }
  f.placeholder=money(costs[i?costs.length-1:0])
  f.onfocus=()=>{f.value=f.value.replace(/\s/g,'')}
  f.onblur=()=>{if(f.value&&Number.isFinite(+f.value))f.value=money(+f.value)}
  f.insertAdjacentHTML('beforebegin','<span aria-hidden="true">'+(i?'До':'От')+'</span>')
  const field=document.createElement('div');f.before(field);field.append(field.previousElementSibling,f)
  return el
 })
 const guests=box.querySelector('[name=guests], [name=capMin]')
 const quick=[]
 if(guests){
  const area=guests.closest('.how138,details'),group=document.createElement('div')
  group.className='presets139'
  if(guests.name==='guests'){
   guests.setAttribute('aria-label','Гостей')
   guests.placeholder='Своё число гостей'
   area.querySelector('label').before(group)
   area.insertAdjacentHTML('afterbegin','<b>Число гостей</b>')
   area.querySelector('label').firstChild.remove()
  }else area.querySelector('summary').after(group)
  for(const n of (guests.name==='guests'?[20,50,100,200]:[2,4,8,12])){
   const b=document.createElement('button')
   b.type='button';b.textContent=n
   b.setAttribute('aria-label',(guests.name==='guests'?'Гостей ':'Участников от ')+n)
   b.onclick=()=>{guests.value=+guests.value===n?'':n;change()}
   group.append(b);quick.push(b)
  }
 }
 const colors={'Белый':'#fff','Чёрный':'#171822','Синий':'#3253a6','Красный':'#db3c4c','Металлик':'#a2aab8','Зелёный':'#3e995c','Жёлтый':'#f8ce3a','Серый':'#9599a8','Голубой':'#8fcdf4','Коричневый':'#8b583a','Бежевый':'#e9d4b8','Оранжевый':'#ff9137','Розовый':'#ff9fc6','Фиолетовый':'#7850a5','Золотой':'#d6a245','Золото':'#d6a245','Бирюзовый':'#1eb3ad','Дымчатый':'#726f77','Камуфляж':'#747548','Серебристый':'#bfc4ce','Горчичный':'#c5962e','Прозрачный':'linear-gradient(135deg,#fff 46%,#bccbd4 47%,#bccbd4 54%,#fff 55%)'}
 for(const el of groups.get('color')||[]){
  if(!colors[el.value])continue
  const dot=document.createElement('i');dot.style.background=colors[el.value]
  el.after(dot)
 }
 const kind=box.dataset.section
 const create=(tag,cls,txt)=>{const el=document.createElement(tag);el.className=cls||'';if(txt)el.textContent=txt;return el}
 const action=(txt,fn,cls)=>{const el=create('button',cls,txt);el.type='button';el.onclick=fn;return el}
 const wrap=field=>field?.closest('details')
 const headFor=k=>wrap(groups.get(k)?.[0])
 const mainTitles={fotobudki:'Формат фотобудки',mebel:'Вид мебели',stoly:'Назначение стола',elki:'Тип оформления',fotozony:'Стиль фотозоны',attrakciony:'Игры и развлечения',zvuk:'Звуковая техника',svet:'Тип освещения',dekor:'Вид декора',stseny:'Сценические конструкции',ekrany:'Тип оборудования',didzhital:'Вид интерактива',kejtering:'Назначение',fankeytering:'Что понадобится'}
 const field=({stulya:'color',pufy:'look',generatory:'power',karaoke:'screen',personal:'job','barnye-stoyki':'style'})[kind]
 const applyPrimary=el=>{el.classList.add('primary143');el.open=true;middle.prepend(el)}
 const thumb=(row,holder)=>{
   const img=row?.querySelector('img')
   if(!img)return
   const icon=create('img','mini143');icon.alt='';icon.loading='lazy';icon.width=44;icon.height=44
   icon.src=img.getAttribute('srcset')?.split(' ')[0]||img.getAttribute('src')
   holder.prepend(icon)
 }
 let sync143=()=>{},updateCounts
 const tabs143=[...document.querySelectorAll('[data-filter17]')]
 const menu143=document.querySelector('#category33')
 if(mainTitles[kind]&&(tabs143.length||menu143)){
   const family=kind==='stseny'?document.querySelector('.family221'):null
   const top=family?[...family.querySelectorAll('[data-filter17]')]:[]
   const choices=menu143?[...menu143.options]:family?[top[0],...tabs143.filter(c=>!family.contains(c))]:tabs143
   const buckets=top.map(c=>{
    const v=c.dataset.filter17
    return {c,rows:list.filter(el=>v==='0'||el.dataset.facet===v||el.dataset.extraFacet===v)}
   })

   const group=create('details','types143'),opts=create('div','opts143')
   group.append(create('summary','',mainTitles[kind]),opts)
   applyPrimary(group)
   const select=c=>{if(menu143){menu143.value=c.value;menu143.dispatchEvent(new Event('change'))}else c.click()}
   const selected=c=>menu143?c.selected:c.getAttribute('aria-pressed')==='true'
   const options=choices.slice(1).map(c=>{
    const value=c.dataset.filter17||c.value,rows=list.filter(el=>el.dataset.facet===value)
    const name=menu143?c.textContent.replace(/ *\(\d+\)$/,''):c.firstChild.textContent.trim()
    const b=action('',()=>select(selected(c)?choices[0]:c),'type143')
    b.append(create('span','',name),create('small','',String(rows.length)))
    thumb(rows[0],b);opts.append(b)
    return {c,b,name,rows}
   })
   updateCounts=(rules,inSearch)=>{
    for(const {c,rows} of buckets){
      const n=rows.filter(el=>rules.every(([,test])=>test(el))&&inSearch(el)).length
      c.querySelector('small').textContent=n
      c.disabled=!n&&c!==top[0]&&!selected(c)
     }
     for(const {c,b,rows} of options){
     const n=rows.filter(el=>rules.every(([,test])=>test(el))&&inSearch(el)).length
     b.querySelector('small').textContent=n
     b.disabled=!n&&!selected(c)
    }
   }
   let expanded=!!family
   const more=action('',()=>{expanded=!expanded;sync143()},'more141')
   if(options.length>5&&!family)group.append(more)
   ;(menu143||(family?choices[1]:choices[0]).parentNode).hidden=true
   sync143=()=>{
    let active=top.slice(1).find(selected)?.firstChild.textContent.trim()||null
    if(family){
     const current=top.find(selected)
     if(!current)top.find(c=>c.dataset.filter17==='12').setAttribute('data-sub','')
     else top.find(c=>c.dataset.filter17==='12').removeAttribute('data-sub')
    }
    options.forEach(({c,b,name},i)=>{
     const yes=selected(c);if(yes)active=name
     b.setAttribute('aria-pressed',String(yes));b.hidden=!expanded&&i>=5&&!yes
    })
    more.setAttribute('aria-expanded',String(expanded))
    more.textContent=expanded?'Свернуть':'Все варианты ('+options.length+')'
    tags.querySelector('.typeTag143')?.remove()
    if(active){
     const chip=action(active+' ×',()=>{select(choices[0]);byId('clear138').focus({preventScroll:true})},'typeTag143')
     chip.setAttribute('aria-label','Убрать фильтр '+active);tags.prepend(chip)
     toggle.lastChild.textContent='Фильтры · '+tags.childElementCount
    }
   }
   for(const d of middle.querySelectorAll('details'))if(d!==group&&d!==price&&!d.querySelector('input:checked')&&![...d.querySelectorAll('input[type=text]')].some(f=>f.value))d.open=false
   if(family&&headFor('format')){
     const sizes=headFor('format'),fields=groups.get('format'),grid=sizes.querySelector('.values139')
     sizes.open=true
     sizes.classList.add('size225')
     grid.id='sizes225'
     middle.prepend(sizes)
     let expanded=false
     const moreSizes=action('',()=>{expanded=!expanded;refreshSizes()},'more141')
     moreSizes.setAttribute('aria-controls',grid.id)
     sizes.append(moreSizes)
     function refreshSizes(){
       const possible=fields.filter(f=>!f.disabled||f.checked)
       sizes.hidden=!possible.length
       fields.forEach(f=>f.parentNode.hidden=f.disabled||(!expanded&&!f.checked&&possible.indexOf(f)>=6))
       moreSizes.hidden=possible.length<=6
       moreSizes.textContent=expanded?'Свернуть':'Все размеры ('+possible.length+')'
       moreSizes.setAttribute('aria-expanded',String(expanded))
     }
     const syncTypes=sync143
     sync143=()=>{syncTypes();refreshSizes()}
   }
 }else if(field&&headFor(field)){
   const lead=headFor(field);applyPrimary(lead)
   if(kind==='stulya'){
    lead.classList.add('palette141')
    const label=create('div','label141'),swatches=[...lead.querySelectorAll('label')]
    const updateLabel=()=>{const chosen=swatches.filter(l=>l.querySelector('input').checked).map(l=>l.title)
     label.textContent=chosen.length?chosen.join(', '):'Выберите один или несколько цветов'}
    lead.append(label)
    for(const l of swatches){
     const f=l.querySelector('input');f.setAttribute('aria-label',f.value);l.title=f.value
     if(!l.querySelector('i'))l.classList.add('named143')
     l.onmouseenter=f.onfocus=()=>label.textContent=f.value+' · '+l.querySelector('small').textContent
     l.onmouseleave=f.onblur=updateLabel
    }
    sync143=updateLabel
   }else if(kind==='generatory'){
    const presets=create('div','presets139'),f=groups.get(field)[0]
    lead.querySelector('summary').after(presets)
    presets.before(create('div','label141','Минимальная мощность'))
    for(const v of [5,16,50,100])presets.append(action(String(v),()=>{f.value=+f.value===v?'':v;change()}))
    sync143=()=>{for(const b of presets.children)b.setAttribute('aria-pressed',String(+b.textContent===+f.value))}
   }else{
    lead.classList.add('illustrated143')
    for(const f of groups.get(field)){
     const l=f.parentNode
     thumb(list.find(el=>el.dataset[field]===f.value),l)
     if(kind==='pufy')l.querySelector('span').textContent=f.value.replace(/^Пуфик Shape Violet Cube$/,'Shape Violet Cube')
    }
    if(kind==='pufy'){
     const a=create('a','bag143','Кресла-мешки · 15 цветов ↗')
     a.href='katalog/pufy/#bags138';lead.querySelector('summary').after(a)
     a.addEventListener('click',()=>{if(dialog.open)close()})
    }
   }
 }else if(kind==='shatry'){
   updateCounts=(rules,inSearch)=>{
    const counts=new Map()
    let total=0
    for(const el of list)if(inSearch(el)&&rules.every(([,test])=>test(el))){
     total++
     for(const key of [el.dataset.facet,el.dataset.extraFacet])if(key)counts.set(key,1+(counts.get(key)||0))
    }
    for(const tab of tabs143){
     const n=tab.dataset.filter17==='0'?total:(counts.get(tab.dataset.filter17)||0)
     tab.querySelector('small').textContent=n
     tab.disabled=!n&&tab.dataset.filter17!=='0'&&!tab.classList.contains('on')
    }
   }
   const area=headFor('area');if(area){price.before(area);area.open=true}
   const group=box.querySelector('.how138')
   if(group)group.append(create('div','hint143','Вместимость указана у '+list.filter(el=>el.dataset.cap).length+' позиций. Число мест за столами зависит от расстановки.'))
 }
 function updateUX(){
  sliders.forEach((s,i)=>{
   const f=i?max:min
   const v=Number(f.value.replace(/\s/g,'').replace(',','.'))
   let at=!f.value?(i?costs.length-1:0):i?costs.findLastIndex(c=>c<=v):costs.findIndex(c=>c>=v)
   if(at<0)at=i?0:costs.length-1
   s.value=at;s.setAttribute('aria-valuetext',money(costs[at])+' ₽')
   range.style.setProperty(i?'--high':'--low',(at*100/(costs.length-1||1))+'%')
  })
  sliders[0].style.zIndex=sliders[1].value==='0'?3:1
  for(const b of quick)b.setAttribute('aria-pressed',String(+b.textContent===+guests.value))
  toggle.insertAdjacentHTML('afterbegin',icon)
 }
 byId('clear138').onclick=()=>{clear();reset();if(dialog.open)x.focus({preventScroll:true})}
 if(byId('reset139'))byId('reset139').onclick=()=>byId('clear138').click()
 return {compile,save,clear,result}
}
;(()=>{
 const list=[...document.querySelectorAll('[data-small139] [data-fee]')]
 if(!list.length)return
 const filters=catalog139(list,render,render)
 function render(){
  const ok=filters.compile()
  let n=0
  for(const el of list){el.hidden=!ok(el);if(!el.hidden)n++}
  filters.result(n)
  const u=new URL(location.href);filters.save(u)
  history.replaceState(history.state,'',u)
 }
 render()
})()

// Remember the selected result within this history entry, including after a cold back navigation.
;(()=>{
 const section=document.querySelector('[data-filter139]:not(dialog)')
 if(!section)return
 const key='catalogReturn151'
 section.addEventListener('click',event=>{
  if(event.button!==0||event.metaKey||event.ctrlKey||event.altKey||event.shiftKey)return
  const link=event.target.closest('a[href]')
  const card=link?.closest('[data-fee]')
  if(!card||link.target==='_blank'||link.origin!==location.origin)return
  const state={path:link.pathname,offset:card.getBoundingClientRect().top,width:innerWidth}
  history.replaceState({...history.state,[key]:state},'')
 },true)
 window.addEventListener('pageshow',event=>{
  const saved=history.state?.[key]
  if(!saved||!event.persisted&&performance.getEntriesByType('navigation')[0]?.type!=='back_forward')return
  const next={...history.state};delete next[key];history.replaceState(next,'')
  const link=[...section.querySelectorAll('[data-fee]:not([hidden]) a[href]')].find(a=>a.pathname===saved.path)
  if(!link)return
  const card=link.closest('[data-fee]')
  let cancelled=false
  const signals=['wheel','touchstart','keydown','pointerdown']
  const stop=()=>{cancelled=true;for(const name of signals)window.removeEventListener(name,stop,true)}
  for(const name of signals)window.addEventListener(name,stop,{passive:true,capture:true})
  const align=()=>{
   if(cancelled||!card.isConnected||card.hidden)return
   const rect=card.getBoundingClientRect()
   const target=saved.width===innerWidth&&saved.offset<innerHeight-60&&saved.offset+rect.height>100?saved.offset:Math.max(100,(innerHeight-rect.height)/2)
   if(Math.abs(rect.top-target)>1)window.scrollBy({top:rect.top-target,behavior:'instant'})
  }
  requestAnimationFrame(()=>{align();document.fonts.ready.then(()=>requestAnimationFrame(()=>{align();stop()}))})
 })
})()
