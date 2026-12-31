;(()=>{
 const a=document.getElementById('brand18'),b=a?.nextElementSibling
 if(!a||!b?.matches('.designLink19'))return
 const row=document.createElement('div')
 row.className='brandRow55';a.before(row);row.append(a,b)
})()
function calendar(){show('Все поводы',calendarView(true),true)}
document.addEventListener('click',e=>{
 const current=e.target.closest('.dateTabs button')
 if(!current)return
 const group=current.closest('.dateTabs'),root=group.parentElement
 root.querySelector('.yearGrid').hidden=!!current.previousElementSibling
 root.querySelector('.noDate').hidden=!current.previousElementSibling
 for(const el of group.children){el.classList.toggle('selected',el===current);el.setAttribute('aria-pressed',String(el===current))}
})
if($('#coverPairs')){
 let choices=coverSet().split('')
 function refreshSelection(persist=false){
  const code=choices.join('')
  for(const el of $$('.choice'))el.setAttribute('aria-pressed',String(choices[el.dataset.index]===el.dataset.pic))
  $('#showCovers').href=new URL('?v=16&covers='+code+'#holidays',document.baseURI)
  if(persist){
   try{localStorage.setItem('ps-covers-v15',code)}catch{}
   const u=new URL(location.href);u.searchParams.set('covers',code);history.replaceState(null,'',u)
  }
 }
 $('#coverPairs').onclick=e=>{
  const choice=e.target.closest('button.choice')
  if(!choice)return
  choices[Number(choice.dataset.index)]=choice.dataset.pic
  refreshSelection(true)
 }
 $('#resetCovers').onclick=()=>{choices=standardCovers.split('');refreshSelection(true)}
 $('#copyCovers').onclick=()=>clipboard($('#showCovers').href)
 refreshSelection()
}

function kit(i){
 const [n,event,g,t,pl,url,p,content,slug,ref]=packs[i]
 const note=[event,t,pl,[77,87,100,159,164].includes(i)?'На фото похожие модели':''].filter(Boolean).join(' · ')
 const photo='<div class="scene popScene">'+pic(url,n,'',false)+dots(pins[i]||[],Object.keys(content),[77,87,100,159,164].includes(i))+'</div>'
 const actions='<button type="button" class="btn full" style="background:#d8f6f3;color:#006d66;margin:0 0 16px;min-height:48px" data-act="assemble91:'+i+'">'+I('add')+' Собрать свой набор</button><div class="kitRequest"><h3>Заказать набор</h3>'+quickForm()+'</div>'
 show(n,'<div class="kitLayout"><div class="kitSummary">'+photo+'<p class="desc">'+safe(note)+'</p>'+(typeof capacity175==='function'?capacity175(i,true,true):'')+'<div class="total"><b style="white-space:nowrap">от '+price(p)+'</b><small>'+(daily(content)?'за сутки':'за набор')+(g?' · '+price(Math.round(p/g))+' на гостя при '+g+' чел':'')+'</small></div>'+actions+'</div><div class="kitList"><h3>Состав набора</h3>'+linesOf(content)+'<p class="fine">Изменить количество и убрать лишнее можно в корзине. '+shipping16(p)+'</p>'+B('append:'+i,I('cart16')+'В корзину','btn ink full')+sharing(kitHref(i))+'</div></div>',true)
 modal.classList.add('kitOpen')
 wireForm($('dialog .quickForm'),()=>kitText(i))
}
function kitText(i){
 const v=packs[i]
 return 'Хочу заказать набор «'+v[0]+'» на '+v[2]+' чел за сумму от '+price(v[6])+'.\n'+new URL(kitHref(i),document.baseURI).href
}
function pageOrder(){
 const detail39=document.querySelector('main[data-request39]')
 if(detail39)return [detail39.dataset.request39,cart.length?orderText().replace(/^Здравствуйте! */,''):'',location.href.split('#')[0]].filter(Boolean).join('\n')
 if(document.getElementById('packFinder')){
  return ['Помогите подобрать готовый набор.',document.getElementById('packFinder').dataset.request21,tender18(),cart.length?orderText().replace('Здравствуйте! ',''):'',location.href.split('#')[0]].filter(Boolean).join('\n')
 }
 const k=$('.seatDetail')?.dataset.key
 if(k){
  const count=Number($('#units').value)
  if(db[k][2]===15||quote24(k))return [db[k][0]+extra18(k)+' · '+askText24(k,count),new URL(itemHref(k),document.baseURI).href].join('\n')
  if(notes24[k])return [db[k][0]+extra18(k)+", "+askText24(k,count)+". "+notes24[k],new URL(itemHref(k),document.baseURI).href].join("\n")
  if(k===whiteBar21)return [db[k][0]+(hasBrand18(k)?' с брендингом':'')+' · '+barEstimate21(count)+' Доставка отдельно.'+(hasBrand18(k)?' Печать по макету. '+($('#brand18').dataset.print||''):''),new URL(itemHref(k),document.baseURI).href].join('\n')
  if(hasBrand18(k))return [db[k][0]+' с брендингом · '+count+' шт. Аренда от '+price(count*db[k][1])+' за '+db[k][4]+' без доставки. Печать по макету. '+($('#brand18').dataset.print||''),new URL(itemHref(k),document.baseURI).href].join('\n')
  return [db[k][0]+extra18(k)+', '+count+amount22(k)+' за '+db[k][4]+'. Сумма от '+price(count*db[k][1])+' без доставки.',new URL(itemHref(k),document.baseURI).href].join('\n')
 }
 const event=$('[data-event]')?.dataset.event||mode
 const what=occName(event)||$('main[data-topic]')?.dataset.topic
 const branded=tender18(),own=new URLSearchParams(location.search).get('sku')
 if(branded&&document.getElementById('puff'))return ['Прошу рассчитать оформление.',branded,own&&Object.hasOwn(db,own)&&window.getPuffDesign?.().id===model19(own)?new URL(itemHref(own),document.baseURI).href:''].filter(Boolean).join('\n')
 return [what?'Интересует '+what+'.':'Подберите оборудование для мероприятия.',tender18(),cart.length?orderText().replace('Здравствуйте! ',''):'',location.href.split('?')[0]].filter(Boolean).join('\n')
}
function telegramText23(text){
 const link=new URL(contact.tg)
 if(link.hostname==='telegram.me')link.hostname='t.me'
 if(text)link.searchParams.set('text',text)
 return link.href
}
function connectChat(root,makeText){
 for(const a of root.querySelectorAll('.channel')){
  if(a.classList.contains('max')){
   a.href=contact.max
   if(root.matches('form'))a.onclick=e=>{
    e.preventDefault()
    const text=makeText()
    if(!text)return
    draftPreview(text)
    $('#draftHelp110').textContent='Скопируйте текст, откройте Max и вставьте его в чат. Менеджер получит заявку после отправки.'
   }
  }else if(a.classList.contains('telegram')){
   a.onclick=e=>{
    const text=makeText()
    if(!text&&root.matches('form')){e.preventDefault();return}
    const initial=a.href
    a.href=telegramText23(text||'')
    setTimeout(()=>{a.href=initial},0)
   }
  }
 }
}
function draftPreview(text){
 stack(()=>{
  show('Отправьте заявку в чате','<p id="draftHelp110">Это черновик. Менеджер получит заявку, когда вы отправите сообщение.</p><textarea class="draft" rows="5" aria-label="Текст заявки" aria-describedby="draftHelp110">'+safe(text)+'</textarea>'+B('draft','Скопировать текст для Max '+I('copy'),'textLink full')+messageLinks())
  connectChat($('.sheet'),()=>$('.draft').value)
 })
}

let consentHintNumber=0
function wireForm(form,info){
 const el=form.elements
 const consent=el.consent
 const label=consent.closest('label')
 const links=[...form.querySelectorAll('.channel')]
 const destinations=new Map(links.map(link=>[link,link.getAttribute('href')]))
 if(form.consentDestinations)for(const link of links)destinations.set(link,form.consentDestinations.get(link))
 form.consentDestinations=destinations

 const showConsentHint=()=>{
  let note=label.querySelector('[data-consent-hint]')
  if(!note){
   note=document.createElement('small')
   note.id='consentHint'+ ++consentHintNumber
   note.dataset.consentHint=''
   note.setAttribute('role','alert')
   note.style.display='block'
   note.textContent='Отметьте согласие на обработку данных.'
   label.querySelector('span').append(note)
  }
  consent.setAttribute('aria-describedby',note.id)
  consent.setAttribute('aria-invalid','true')
  consent.focus()
 }
 const syncConsent=()=>{
  for(const [link,href] of destinations)link.setAttribute('href',consent.checked?href:location.pathname)
  if(!consent.checked)return
  label.querySelector('[data-consent-hint]')?.remove()
  consent.removeAttribute('aria-describedby')
  consent.removeAttribute('aria-invalid')
 }
 consent.oninvalid=e=>{e.preventDefault();showConsentHint()}
 consent.onchange=syncConsent
 const create=(discount)=>{
  if(!consent.checked){consent.reportValidity();return ''}
  const phone=el.phone.value.trim(),person=el.client.value.trim(),event=''
  if(phone){
   const num=phone.replace(/\D/g,'')
   el.phone.setCustomValidity(!/^[+()0-9 .-]+$/.test(phone)||num.length<10||num.length>15?'Проверьте номер телефона':'')
  }
  if(discount&&!form.reportValidity()||phone&&!el.phone.reportValidity())return ''
  if(!modal.open&&$('#units')&&!$('#units').reportValidity())return ''
  return ['Здравствуйте!'+(person?' Меня зовут '+person+'.':''),info(),event?'Событие: '+event:'',phone?'Телефон: '+phone:'',discount?'Прошу учесть скидку 5% при заказе через форму.':''].filter(Boolean).join('\n')
 }
 el.phone.oninput=()=>el.phone.setCustomValidity('')
 form.onsubmit=e=>{e.preventDefault();const txt=create(true);if(txt)draftPreview(txt)}
 connectChat(form,()=>create(false))
 syncConsent()
}
function quoteImage22(){
 const sku=document.querySelector('.seatDetail')?.dataset.key
 const stage=$('#puffCanvas')
 if(stage&&stage.width&&stage.height){
   try{
    const thumb=document.createElement('canvas')
    thumb.width=540
    thumb.height=Math.round(540*stage.height/stage.width)
    thumb.getContext('2d').drawImage(stage,0,0,thumb.width,thumb.height)
    return thumb.toDataURL('image/webp',.94)
   }catch{}
 }
 return sku&&db[sku]?urls(db[sku][3]):''
}
function openBranded22(note){
 const mini=quoteImage22()
 const sku=$('.seatDetail')?.dataset.key
 const d=window.getPuffDesign?.()
 const name=sku?db[sku][0]:d?.name||'Брендинг'
 let brief=note.replace(/^(Прошу рассчитать оформление\.|С брендингом:)\s*/i,'').replace(/^С брендингом:\s*/i,'')
 const request='Прошу рассчитать стоимость аренды и брендинга.\n'+brief
 stack(()=>{
   show('Рассчитать с брендингом','<div class="summary22">'+(mini?'<img alt="'+safe(name)+'" src="'+safe(mini)+'">':'')+'<p class="orderContext">'+safe(brief.replace(/https?:\/\/\S+/g,'').trim())+'</p></div><p class="callback22">Оставьте телефон. Ответим в течение <b>15 минут</b>.</p>'+quickForm(),true)
   modal.classList.add('orderOpen','leadModal20','brandLead22')
   const form=$('dialog .quickForm')
   const row=form.querySelector('.orderButtons')
   row.insertAdjacentHTML('beforebegin','<p class="instead22">Или напишите нам в Telegram или Max</p>')
   wireForm(form,()=>request)
 })
}

function openLead20(note){stack(()=>contactPanel(note))}
function contactPanel(note){
 const message=String(typeof note==='string'?note:cart.length?orderText():orderComment||pageOrder()).replace(/^Здравствуйте! */,'')
 const clean=message.replace(/https?:\/\/\S+/g,'').trim()
 const tender=message.includes('КП для тендера')
 show(tender?'Запросить КП для тендера':'Связаться с менеджером','<p class="orderContext">'+safe(clean)+'</p>'+quickForm(),true)
 modal.classList.add('orderOpen','leadModal20')
 const form=$('dialog .quickForm')
 if(tender)form.insertAdjacentHTML('afterbegin','<div class="tenderChoices20" role="group" aria-label="Условия закупки"><button type="button" class="soft" aria-pressed="true">По ТЗ</button><button type="button" class="soft" aria-pressed="false">44-ФЗ</button><button type="button" class="soft" aria-pressed="false">223-ФЗ</button></div>')
 const choices=[...form.querySelectorAll('.tenderChoices20 button')]
 choices.forEach(b=>b.onclick=()=>choices.forEach(a=>a.setAttribute('aria-pressed',String(a===b))))
 wireForm(form,()=>message+(tender?'\nУсловия закупки: '+choices.find(b=>b.getAttribute('aria-pressed')==='true').textContent+'.':''))
}

if($('#order .quickForm'))wireForm($('#order .quickForm'),pageOrder)
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]')
 if(!b)return
 const [act,k]=b.dataset.act.split(':')
 if(act==='assemble91')return assemble91(+k)
 if(act==='orderKit')stack(()=>contactPanel(kitText(+k)))
 if(act==='orderOne'){
  const field=$('dialog #quickUnits')
  if(field&&!field.reportValidity())return
  const qty=field?Number(field.value):1
  stack(()=>contactPanel(k===whiteBar21?db[k][0]+' · '+barEstimate21(qty):'Хочу заказать «'+db[k][0]+'». '+askText24(k,qty)+'.'))
 }
 if(act==='jump')document.getElementById(k)?.scrollIntoView()
 if(act==='customSet'){
  const items=JSON.parse(b.dataset.items)
  if(Object.keys(items).every(k=>db[k]&&Number.isSafeInteger(items[k])&&items[k]>0)){add(items);notify('Комплект добавлен · В корзине '+cartSum24())}
 }
})

if($('.heroForEvent')){
 const k=$('[data-event]').dataset.event
 if(coverIds.includes(k))$('.heroForEvent img').src=eventArt(k)
}
if(location.hash.startsWith('#nabor-')){
 const i=packs.findIndex(p=>p[8]===$('main')?.dataset.event&&'#nabor-'+p[9]===location.hash)
 if(i>=0&&document.getElementById(location.hash.slice(1)))document.getElementById(location.hash.slice(1)).querySelector('details')?.setAttribute('open','')
}
if($('#filterPacks')){
 const orig=$$('.fullKits .kit')
 for(const b of $$('#filterPacks button'))b.onclick=()=>{
  const val=Number(b.dataset.limit)
  for(const el of $$('#filterPacks button'))el.setAttribute('aria-pressed',String(el===b))
  orig.forEach(x=>x.hidden=val>0&&(b.dataset.exact?Number(x.dataset.guests)!==val:Number(x.dataset.guests)<val))
 }
}

if($('#packFinder')){
 // Фильтр проверяет сам предмет. Раздел каталога включает и сопутствующие товары.
 const finderTypes={
  'ps-0ac809bc':[6], // LED-экран
  'ps-20cd99bd':[2,7], // стол с подсветкой
  'ps-a31b9d8d':[], 'ps-4984762a':[], 'ps-7288229c':[], // генераторы
  'ps-5544cc59':[], 'ps-bff3611f':[], 'ps-429302ba':[], // домик и обогрев
  'ps-1cf96cdf':[], 'ps-c1e5ff17':[], 'ps-0a349fda':[], // текстиль и подставка
  'ps-ebe5be7b':[], 'ps-3091bbd4':[], 'ps-b69f239e':[], 'ps-22ecbc9a':[], // проекторы и ноутбук
  'ps-1c78332e':[], 'ps-4179d16f':[], 'ps-2b5df3fb':[], 'ps-a5e60434':[], // спецэффекты
  'ps-46206ced':[], 'ps-c211c183':[11], // обогреватель и надувная фигура
  'ps-5352bc1d':[3], 'ps-357322f2':[3], 'ps-2d50c996':[3], 'ps-aa3eca9c':[3], // техника для кейтеринга
  'ps-f4af5c3c':[13], 'ps-fb855f7c':[11], // бой мешками и неоновая вывеска
  'ps-3c73c34f':[], 'ps-a04185a9':[], 'ps-c7ac9871':[], // флаги, стенд и лайтбокс
  'ps-3bbc2b92':[], 'ps-bbe7f318':[], 'ps-00b65f9b':[], 'ps-284d42fc':[], 'ps-4ecf6809':[] // ограждение и принадлежности для презентаций
 }
 const finderHasType=(k,type)=>(finderTypes[k]??[db[k][2]]).includes(Number(type))
 const form=$('#packFinder'),grid=$('#setResults'),more=$('#further')
 const digits=s=>s.replace(/\D/g,'').replace(/^0+(?=\d)/,'').slice(0,10)
 const number=s=>s?Number(s).toLocaleString('ru-RU'):''
 const urlParams=new URL(location.href).searchParams
 const editor=key=>form.querySelector('[data-number21="'+key+'"]')
 const selectField=key=>form.elements.namedItem(key)
 function editorMode(key,focus=false){
  const field=editor(key)
  if(!field)return
  const select=selectField(key),editing=select.value==='custom'
  const title=document.getElementById('label21-'+key)
  title.textContent=key==='gosti'?'Число гостей':editing?'Бюджет до, ₽':'Бюджет, ₽'
  select.parentElement.classList.toggle('editing21',editing)
  field.hidden=!editing
  field.disabled=!editing
  if(editing&&focus){field.focus({preventScroll:true});field.select()}
 }
 for(const [key,,opts,hint] of finderGroups){
  const value=urlParams.get(key)||'',select=selectField(key)
  if(opts.some(([slug])=>slug===value&&slug!=='custom'))select.value=value
  else if(hint&&/^\d{1,10}$/.test(value)){
   select.value='custom';editor(key).value=number(value)
  }else if(hint&&/^\d{1,10}-\d{0,10}$/.test(value)){
   const [lo,hi]=value.split('-')
   const text=hi?+lo?'От '+number(lo)+' до '+number(hi):'До '+number(hi):'От '+number(lo)
   select.add(new Option(text,value),select.options.length-1)
   select.value=value
  }
  editorMode(key)
 }
 const strip=document.createElement('div')
 strip.className='strip170'
 strip.innerHTML='<div class="top170"><b>Повод или услуга</b><button type="button" aria-controls="events170" aria-expanded="false" id="expand170">Ещё поводы '+I('down')+'</button></div><div id="events170"></div>'
 const events=strip.lastElementChild,toggle=strip.querySelector('button')
 const bar=document.createElement('div')
 bar.className='bar170'
 bar.innerHTML='<div>'+I('find')+'<input autocomplete="off" type="search" enterkeyhint="search" id="query170" maxlength="90" placeholder="Шатёр, сцена, стол…" aria-label="Поиск по названию, поводу и составу набора"><button type="button" aria-label="Очистить поиск" hidden>×</button></div><button class="go170" type="submit" aria-controls="setResults"></button>'
 const query=bar.querySelector('input'),clear=bar.querySelector('button'),go=bar.lastElementChild
 query.value=(urlParams.get('q')||'').slice(0,90)
 const norm=s=>s.toLowerCase().replace(/ё/g,'е').replace(/[^\p{L}\d]+/gu,' ').trim()
 const words=s=>norm(s).split(' ').filter(Boolean).map(t=>t.length>4?t.replace(/(ами|ями|ов|ей|ы|и|а|у|е|я|ю)$/,''):t)
 const texts=packs.map(p=>norm([p[0],p[1],p[3],p[4],...Object.keys(p[7]).map(k=>db[k]?.[0])].join(' ')))
 const eventField=selectField('povod'),original=eventField.closest('.choose21')
 const favorites=['svadba','den-rozhdeniya','korporativ','detskij-prazdnik','novyj-god','vypusknoj']
 const eventMap=new Map(allEvents20)
 const ordered=[...new Set([...favorites.filter(k=>eventMap.has(k)),...eventMap.keys()])]
 const thumbs183=new Map([...document.querySelectorAll('main img[src][srcset]')].map(img=>[img.getAttribute('src'),img.srcset]))
 const cards=ordered.map((slug,index)=>{
  const photo=(packs.find(p=>p[8]===slug&&p[0]===({korporativ:'Корпоратив на 200 гостей',vypusknoj:'Выпускной на все сто'})[slug])||packs.find(p=>p[8]===slug))[5]
  const btn=document.createElement('button')
  btn.type='button';btn.dataset.topic170=slug
  const img=new Image()
  img.loading='lazy';img.decoding='async';img.alt=''
  const src=urls(photo), candidates=thumbs183.get(src)
  if(candidates){
   img.sizes='auto, (max-width: 700px) calc(31vw - 20px), (max-width: 1050px) 29vw, (max-width: 1600px) 15vw, 230px'
   img.srcset=candidates
   img.addEventListener('error',()=>img.removeAttribute('srcset'),{once:true})
  }
  img.src=src
  btn.append(img,document.createTextNode(eventMap.get(slug)))
  btn.onclick=()=>{
   eventField.value=eventField.value===slug?'':slug
   toggle.setAttribute('aria-expanded','false')
   eventField.dispatchEvent(new Event('change',{bubbles:true}))
   btn.focus({preventScroll:true})
   if(btn.getBoundingClientRect().bottom<0)strip.scrollIntoView({block:'start'})
  }
  events.append(btn)
  return btn
 })
 function syncTopics(){
  const open=toggle.getAttribute('aria-expanded')==='true',idx=ordered.indexOf(eventField.value)
  toggle.firstChild.textContent=open?'Свернуть ':'Ещё поводы '
  cards.forEach((card,i)=>{
   card.hidden=!open&&i!==idx&&i>=(idx>=6?5:6)
   card.setAttribute('aria-pressed',String(i===idx))
  })
 }
 toggle.onclick=()=>{toggle.setAttribute('aria-expanded',String(toggle.getAttribute('aria-expanded')!=='true'));syncTopics()}
 original.before(strip)
 original.hidden=true
 form.append(bar)
 form.classList.add('visual170')
 const fields=[]
 let active=null
 function closePanel(focus=false){
  if(!active)return
  const {trigger,panel}=active
  panel.hidden=true;trigger.setAttribute('aria-expanded','false');active=null
  if(focus)trigger.focus()
 }
 for(const key of ['place','includes','gosti','budget']){
  const sel=selectField(key),wrap=sel.parentElement,label=document.getElementById('label21-'+key)
  const trigger=document.createElement('button'),panel=document.createElement('div')
  trigger.type='button';trigger.id='btn170-'+key;trigger.className='choose170'
  trigger.innerHTML='<span></span>'+I('down')
  panel.className='panel170';panel.id='options170-'+key;panel.hidden=true
  trigger.setAttribute('aria-controls',panel.id);trigger.setAttribute('aria-expanded','false')
  trigger.setAttribute('aria-labelledby',label.id+' '+trigger.id)
  panel.setAttribute('role','group');panel.setAttribute('aria-labelledby',label.id)
  label.htmlFor=trigger.id
  sel.hidden=true;wrap.insertBefore(trigger,sel)
  wrap.after(panel)
  const field={trigger,panel,sel,wrap}
  fields.push(field)
  for(const opt of sel.options){
   const b=document.createElement('button');b.type='button';b.textContent=opt.text;b.dataset.val=opt.value
   b.onclick=()=>{sel.value=opt.value;closePanel(true);sel.dispatchEvent(new Event('change',{bubbles:true}))}
   panel.append(b)
  }
  trigger.onclick=()=>{
   const same=active===field;closePanel()
   if(same)return
   active=field;panel.hidden=false;trigger.setAttribute('aria-expanded','true')
   const current=panel.querySelector('[aria-pressed="true"]')||panel.firstElementChild
   panel.scrollTop=current.offsetTop-8
   current.focus({preventScroll:true})
   if(panel.getBoundingClientRect().bottom>innerHeight)panel.scrollIntoView({block:'nearest'})
  }
  panel.onkeydown=e=>{
   const shift={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key]
   if(shift){e.preventDefault();const rows=Array.from(panel.children);rows[(rows.indexOf(e.target)+shift+rows.length)%rows.length].focus()}
  }
 }
 document.addEventListener('pointerdown',e=>{if(active&&!active.wrap.parentElement.contains(e.target))closePanel()})
 document.addEventListener('focusin',e=>{if(active&&!active.wrap.parentElement.contains(e.target))closePanel()})
 form.addEventListener('keydown',e=>{if(e.key==='Escape'&&active){e.preventDefault();closePanel(true)}})
 function sync170(){
  syncTopics()
  for(const {sel,trigger,panel} of fields){
   trigger.firstElementChild.textContent=sel.selectedOptions[0].text
   trigger.classList.toggle('picked170',!!sel.value)
   for(const b of panel.children)b.setAttribute('aria-pressed',String(b.dataset.val===sel.value))
  }
  clear.hidden=!query.value
  go.textContent=filtered.length?'Показать '+packCount20(filtered.length):'Нет совпадений'
 }
 clear.onclick=()=>{query.value='';refreshFinder();query.focus()}
 query.oninput=e=>{if(!e.isComposing)refreshFinder()}
 $('#matches').setAttribute('aria-live','polite')

 let filtered=[],end=0
 let direction23=['desc','-1','high'].includes(urlParams.get('sort'))?'desc':'asc'
 const sorts23=$$('[data-sort23]')
 for(const button of sorts23)button.addEventListener('click',()=>{
  if(direction23===button.dataset.sort23)return
  direction23=button.dataset.sort23
  refreshFinder()
 })
 const pageSize43=()=>innerWidth>900?6:innerWidth>730?4:2
 function drawPage(limit=pageSize43()){
  const next=filtered.slice(end,end+limit)
  grid.insertAdjacentHTML('beforeend',next.map(finderCard20).join(''))
  end+=next.length
  more.hidden=end>=filtered.length
  more.innerHTML='Показать ещё '+I('down')
  sync()
 }
 function refreshFinder(){
  const url=new URL(location.href),data={},brief=[]
  if(direction23==='desc'||url.searchParams.has('sort'))url.searchParams.set('sort',direction23)
  for(const button of sorts23)button.setAttribute('aria-pressed',String(button.dataset.sort23===direction23))
  for(const [key,label] of finderGroups){
   const select=selectField(key),custom=select.value==='custom'
   const value=data[key]=custom?digits(editor(key).value):select.value
   if(value){
    url.searchParams.set(key,value)
    const selection=custom?number(value):select.selectedOptions[0].text
    const caption=key==='budget'?'Бюджет':label
    brief.push(caption+' · '+(key==='budget'&&custom?'до ':'')+selection+(key==='budget'?' ₽':''))
   }else url.searchParams.delete(key)
  }
  const q=query.value.trim(),tokens=words(q)
  if(q)url.searchParams.set('q',q);else url.searchParams.delete('q')
  form.dataset.request21=brief.join('\n')
  if(location.href!==url.href)history.replaceState(history.state,'',url.href)
  const {povod,gosti,place,budget,includes}=data
  const venues=places20.find(([k])=>k===place)?.[2]
  const [minGuests,maxGuests]=gosti.includes('-')?gosti.split('-'):[+gosti,Infinity]
  const [minPrice,maxPrice]=budget.includes('-')?budget.split('-'):[0,budget||Infinity]
  const title=allEvents20.find(([s])=>s===povod)?.[1]
  $('#eventPath').innerHTML=povod?L(occHref(povod),safe(genitive[povod]?'Всё для '+genitive[povod]:title)+' '+I('out')):''
  filtered=setChoices.filter(i=>{
   const p=packs[i]
   return tokens.every(t=>texts[i].includes(t))&&(!povod||p[8]===povod||occasion22.get(i)===povod)&&p[2]>=minGuests&&p[2]<=(maxGuests||Infinity)&&p[6]>=minPrice&&p[6]<=(maxPrice||Infinity)&&(!venues||venues.includes(p[4]))&&(!includes||Object.keys(p[7]).some(k=>finderHasType(k,includes)))
  })
  if(direction23==='desc')filtered.sort((a,b)=>packs[b][6]-packs[a][6]||a-b)
  sync170()
  $('#matches').textContent=packCount20(filtered.length)
  grid.innerHTML=filtered.length?'':'<div class="finderEmpty"><h2>Подходящих наборов пока нет</h2><p>Измените параметры или закажите индивидуальный подбор.</p><div><button type="reset" form="packFinder" class="btn ink">Сбросить фильтры</button></div></div>'
  end=0;drawPage();showAllControl()
 }
 form.onchange=e=>{
  if(e.target.tagName!=='SELECT')return
  editorMode(e.target.name,true)
  refreshFinder()
 }
 form.oninput=e=>{
  const field=e.target
  if(!field.matches('[data-number21]'))return
  const old=field.value,n=digits(old.slice(0,field.selectionStart)).length
  field.value=number(digits(old))
  const pos=n?field.value.match(new RegExp('^(?:\\D*\\d){'+n+'}'))?.[0].length??field.value.length:0
  field.setSelectionRange(pos,pos)
  refreshFinder()
 }
 form.onreset=e=>{
  closePanel();query.value='';toggle.setAttribute('aria-expanded','false')
  e.preventDefault()
  for(const [key,,opts,hint] of finderGroups){
   selectField(key).value=''
   if(hint)editor(key).value=''
   editorMode(key)
  }
  refreshFinder()
 }
 form.onsubmit=e=>{e.preventDefault();refreshFinder();query.blur();$('#matches').closest('.findCount').scrollIntoView({block:'start'})}
 const all=document.createElement('button')
 all.type='button';all.id='showAll22';all.className='btn'
 more.after(all)
 function showAllControl(){
  all.hidden=end>=filtered.length
  more.hidden=filtered.length-end<=pageSize43()
  all.textContent=(filtered.length%10===1&&filtered.length%100!==11?'Показать ':'Показать все ')+packCount20(filtered.length)
 }
 all.onclick=()=>{drawPage(filtered.length);showAllControl()}
 more.onclick=()=>{drawPage();showAllControl()}
 refreshFinder()
}

;(()=>{
 const block=$('#goods17')
 if(!block)return
 const grid=block.querySelector('.goodsGrid'),query=$('#localFind17'),sort=$('#sort17'),tabs=$$('[data-filter17]'),show=$('#show17'),none=$('#none17')
 const items=Array.from(grid.children).map(el=>{
  const id=el.dataset.id
  return {el,id,fee:db[id][1],text:normalized([db[id][0],pastNames[id],db[id][5]].filter(Boolean).join(' '))}
 })
 const url=new URL(location.href),state=url.searchParams
 const panel=block.querySelector('#filters138')
 const controls=panel?[...panel.querySelectorAll('input')]:[]
 const filters138=()=>{
  const tests=[]
  const tags=new Map()
  for(const field of controls){
   if(field.type==='checkbox'){
    if(field.checked){
     if(!tags.has(field.name))tags.set(field.name,new Set())
     tags.get(field.name).add(field.value)
    }
    continue
   }
   if(!field.value.trim())continue
   const val=Number(field.value.replace(',','.'))
   const key=field.dataset.key
   const min=field.dataset.min==='1'
   tests.push(a=>{
    const v=key==='fee'?a.fee:a.el.dataset[key]
    return v!=null&&v!==''&&Number.isFinite(val)&&val>=0&&(key!=='fee'||v>0)&&(min?+v>=val:+v<=val)
   })
  }
  for(const [key,allowed] of tags)tests.push(a=>allowed.has(a.el.dataset[key]))
  return tests
 }
 const apply138=()=>{
  for(const el of controls){
   if(el.type==='checkbox')el.checked=state.getAll(el.name).includes(el.value)
   else el.value=(state.get(el.name)||'').slice(0,10).replace(/[^\d.,]/g,'')
   if((el.type==='checkbox'?el.checked:el.value)&&el.closest('details'))el.closest('details').open=true
   el.addEventListener(el.type==='checkbox'?'change':'input',()=>{refresh(true)})
  }
  $('#clear138').onclick=()=>$('#reset17').click()
  $('#filterToggle138').onclick=()=>{
   const on=panel.classList.toggle('expanded')
   $('#filterToggle138').setAttribute('aria-expanded',String(on))
  }
  $('#done138').onclick=()=>{
   panel.classList.remove('expanded')
   $('#filterToggle138').setAttribute('aria-expanded','false')
   $('#filterToggle138').focus({preventScroll:true})
   $('#filterToggle138').scrollIntoView({block:'start'})
  }
 }
 if(panel)apply138()

 let arranged113=false
 let facet=state.get('type')||'0',limit=Math.min(items.length,Math.max(16,parseInt(state.get('limit'))||16)),direction='0'
 if(!tabs.some(t=>t.dataset.filter17===facet))facet='0'
 if(['1','-1'].includes(state.get('sort')))sort.value=state.get('sort')
 query.value=(state.get('q')||'').slice(0,96)
 function refresh(reset,save=true){
  if(reset)limit=16
  const text=query.value.trim(),parsed=items.slice(),checks=filters138()
  if(sort.value!=='0')parsed.sort((a,b)=>orderCost24(a.fee,b.fee,Number(sort.value)))
  let count=0
  for(const a of parsed){
   const accept=(facet==='0'||a.el.dataset.facet===facet)&&(!text||matches(text,a.text))&&checks.every(test=>test(a))
   const hide=!accept||++count>limit
   if(a.el.hidden!==hide)a.el.hidden=hide
  }
  if(direction!==sort.value)arranged113=true
  direction=sort.value
  // Перемещаем только видимые товары, сохраняя исходный порядок в items.
  if(arranged113){
   let pos=grid.firstElementChild
   for(const a of parsed){
    if(a.el.hidden)continue
    if(a.el!==pos)grid.insertBefore(a.el,pos)
    pos=a.el.nextElementSibling
   }
  }
  for(const tab of tabs){
   const active=tab.dataset.filter17===facet
   tab.classList.toggle('on',active)
   tab.setAttribute('aria-pressed',String(active))
  }
  show.hidden=count<=limit
  show.textContent='Показать ещё'
  none.hidden=!!count
  if(panel){
   $('#result138').textContent='Найдено '+count+' из '+items.length
   $('#note138').hidden=!checks.length
   $('#done138').textContent=count?'Показать '+count:'К результатам'
   $('#filterToggle138').textContent='Фильтры'+(checks.length?' · '+checks.length:'')
  }
  $('#num17').textContent=count;$('#num17').hidden=facet==='0'&&!text
  if(save){
   const here=new URL(location.href)
   for(const el of controls)here.searchParams.delete(el.name)
   for(const el of controls)if(el.type==='checkbox'?el.checked:el.value.trim())here.searchParams.append(el.name,el.value.trim())
   for(const [key,value] of Object.entries({q:text,type:facet!=='0'?facet:'',sort:direction!=='0'?direction:'',limit:limit>16?limit:''})){
    if(value)here.searchParams.set(key,value);else here.searchParams.delete(key)
   }
   history.replaceState(history.state,'',here)
  }
 }
 for(const tab of tabs)tab.onclick=()=>{facet=tab.dataset.filter17;query.value='';refresh(true)}
 query.oninput=()=>{facet='0';refresh(true)};sort.onchange=()=>refresh(true)
 show.onclick=()=>{limit+=16;refresh(false)}
 $('#reset17').onclick=()=>{for(const el of controls){if(el.type==='checkbox')el.checked=false;else el.value=''}facet='0';query.value='';sort.value='0';refresh(true);query.focus({preventScroll:true})}
 refresh(false,false)
 grid.classList.add('ready113')
 const area=$('.catHero17 .chairArt'),img=area.querySelector('img')
 const pins=Array.from(area.querySelectorAll('.spot'),a=>[a,parseFloat(a.style.left)/100,parseFloat(a.style.top)/100])
 const place=()=>{
  const w=area.clientWidth,h=area.clientHeight
  if(!w||!h||!img.naturalWidth)return
  const factor=Math.max(w/img.naturalWidth,h/img.naturalHeight)
  for(const [el,x,y] of pins){
   const left=Math.max(32,Math.min(w-32,w/2+(x-.5)*img.naturalWidth*factor))
   const top=Math.max(32,Math.min(h-32,h/2+(y-.5)*img.naturalHeight*factor))
   el.style.left=left+'px';el.style.top=top+'px'
   el.classList.toggle('right',left<130);el.classList.toggle('left',left>w-130);el.classList.toggle('below',top<h*.46)
  }
 }
 img.addEventListener('load',place)
 new ResizeObserver(place).observe(area)
 place()
})()

;;(()=>{
 const help=$('.helpLinks')
 if(help){
  const legacy=$('main .quick.quickLinks')
  if(legacy)legacy.remove()
 }
 const form=$('#mainSearch')
 if(!form)return
 const input=$('#mainQuery'),panel=$('.searchResults'),list=$('#mainSuggestions')
 const info=$('#mainSearch .searchInfo'),more=$('#mainSearch .searchMore'),clear=$('#mainSearch .clearSearch')
 let index, suggestions=[], current=-1, term=''
 const categoryTerms=['шатер тент','','','','сцена','','экран','стол','стул стулья','фотозона','фотобудка','','елка','аттракцион','','']
 function rank(match){
  index ||= allIds.map(k=>({k,name:db[k][0],text:lookup[k]}))
  const cats=match.route||match.category?[]:order.filter(i=>match.test(categories[i]+' '+categoryTerms[i])).map(i=>({i}))
  const hits=index.filter(r=>match.accepts(r.k))
  const score=r=>match.score(r.name)
  const priority=r=>score(r)*4+(cats.some(c=>c.i===db[r.k][2])?2:0)+(db[r.k][3].startsWith('media/')?1:0)
  const sorted=hits.map(r=>({...r,priority:priority(r)})).sort((a,b)=>b.priority-a.priority)
  return {cats,hits:sorted}
 }
 function choose(i){
  if(current>=0)suggestions[current].setAttribute('aria-selected','false')
  current=i
  if(i<0){input.removeAttribute('aria-activedescendant');return}
  const link=suggestions[i]
  link.setAttribute('aria-selected','true')
  input.setAttribute('aria-activedescendant',link.id)
  link.scrollIntoView({block:'nearest'})
 }
 function close(){
  choose(-1)
  panel.hidden=true
  input.setAttribute('aria-expanded','false')
 }
 function draw(){
  close()
  const raw=normalized(input.value)
  if(!hallSearch40.loaded())hallSearch40.ready().then(ok=>{
   if(ok&&raw.length>=3&&!panel.hidden&&raw===normalized(input.value))draw()
  })
  clear.hidden=!input.value
  term=raw
  if(!raw)return
  const match=search33(raw)
  const q=match.label
  const {cats,hits}=rank(match)
  const special=/попкорн|поп корн|сахарн.*ват|стрит.?фуд|[еэ]й?теринг|хот.?дог|лимонадн.*бар|бельгийск.*ваф|кукуруз.*грил/.test(q)?{i:3,to20:'fankeytering/'+(/поп.?корн/.test(q)?'?menu=popcorn':'')+'#stations',title20:'Фан-кейтеринг и стритфуд'}:/барн.*стойк|стойк.*барн/.test(q)?{i:3,to20:'katalog/barnye-stoyki/',title20:'Все барные стойки'}:null
  const halls=match.route||match.category?[]:hallSearch40.hits(input.value)
  const options=match.route?[match.route,match.extra146].filter(Boolean):[...(match.pouf146?[match.pouf146]:[]),...(!hits.length?halls:[]),...(special?[special]:[]),...cats.slice(0,2),...hits.slice(0,halls.length?3:5),...(hits.length?halls:[])].slice(0,5)
  list.innerHTML=options.map(({i,k,to20,title20,isVenue,kind},n)=>{
   const href=to20||(k?itemHref(k)+(match.qty?'?qty='+match.qty:''):catURL(i)),name=title20||(k?db[k][0]:categories[i])
   const detail=kind||(isVenue?'Площадка':k?rateText24(k):'Раздел каталога')
   const thumb=k?pic(db[k][3]).replace('<img','<img data-category="'+(cats[0]?.i??db[k][2])+'"'):ico(i)
   return '<a '+(k?'data-product ':'')+'tabindex="-1" role="option" aria-selected="false" id="suggest'+n+'" href="'+safe(href)+'">'+thumb+'<span>'+safe(name)+'</span><small>'+detail+'</small>'+I('next')+'</a>'
  }).join('')
  suggestions=[...list.children]
  info.textContent=!options.length?'Ничего не нашли. Попробуйте другое название.':match.info||(!match.route&&!halls.length&&raw!==q?'Показаны совпадения по запросу «'+q+'»':'')
  more.innerHTML=(match.route?'Открыть подборку':hits.length?'Все результаты · '+hits.length:halls.length?'Показать площадки':'Весь каталог')+I('arrow')
  panel.hidden=false
  input.setAttribute('aria-expanded','true')
 }
 function all(){
  if(term&&intent107(term).route){suggestions[0]?.click();return}
  if(term&&hallSearch40.hits(input.value).length&&!list.querySelector('[data-product]')){location.assign(new URL(hallSearch40.url(input.value),document.baseURI));return}
  const target=term&&suggestions.length&&list.querySelector('[data-product]')?term:''
  close()
  catalog(-1,false,true)
  const field=$('#query')
  field.value=target
  field.dispatchEvent(new Event('input',{bubbles:true}))
 }
 list.addEventListener('error',e=>{
  if(e.target.matches('img[data-category]'))e.target.outerHTML=ico(+e.target.dataset.category)
 },true)
 input.addEventListener('focus',draw)
 input.addEventListener('input',draw)
 input.addEventListener('click',()=>{if(panel.hidden)draw()})
 input.addEventListener('keydown',e=>{
  if(e.isComposing)return
  if(e.key==='Escape'){e.preventDefault();close();return}
  if(e.key==='Enter'&&normalized(input.value)){
   e.preventDefault()
   if(panel.hidden)draw()
   if(!suggestions.length&&!hallSearch40.loaded()){
    const requested=input.value
    hallSearch40.ready().then(ok=>{
     if(ok&&!panel.hidden&&requested===input.value&&document.activeElement===input)suggestions[0]?.click()
    })
   }else suggestions[Math.max(0,current)]?.click()
   return
  }
  if(!['ArrowDown','ArrowUp'].includes(e.key))return
  if(panel.hidden)draw()
  if(panel.hidden||!suggestions.length)return
  e.preventDefault()
  const n=suggestions.length
  choose(e.key==='ArrowDown'?(current+1)%n:current<0?n-1:(current+n-1)%n)
 })
 form.addEventListener('submit',e=>{
  e.preventDefault()
  if(panel.hidden)draw()
  if(term&&suggestions.length&&['fankeytering/','katalog/barnye-stoyki/'].some(page=>suggestions[0].getAttribute('href').startsWith(page)))suggestions[0].click()
  else if(!term||suggestions.length)all()
  else input.focus()
 })
 form.addEventListener('reset',e=>{
  e.preventDefault()
  input.value=''
  input.focus()
  draw()
 })
 more.addEventListener('click',all)
 document.addEventListener('pointerdown',e=>{if(!form.contains(e.target))close()})
 form.addEventListener('focusout',e=>{if(e.relatedTarget&&!form.contains(e.relatedTarget))close()})
})()

;;(()=>{
 const variant=new URLSearchParams(location.search).get('layout')
 if(/^[1-6]$/.test(variant)){
   document.documentElement.dataset.layout=variant

 }
 const input=document.getElementById('mainQuery')
 if(!input)return
 const initial=input.placeholder
 const updateHint=()=>{input.placeholder=document.documentElement.dataset.layout==='6'?'Что вы хотите взять напрокат?':initial}
 updateHint()
 if(window!==window.top)new MutationObserver(updateHint).observe(document.documentElement,{attributeFilter:['data-layout']})
 document.querySelectorAll('[data-example18]').forEach(button=>button.onclick=()=>{
   input.value=button.textContent
   input.focus({preventScroll:true})
   input.dispatchEvent(new Event('input',{bubbles:true}))
 })
 const reveal=()=>{
   if(!input.value)return
   const top=input.getBoundingClientRect().top
   if(innerHeight-top<Math.min(508,innerHeight*.65)||top<100){
    input.scrollIntoView({block:'start',behavior:'instant'})
   }
 }
 input.addEventListener('focus',reveal)
 input.addEventListener('input',reveal)
})()

;;(()=>{
 const b=document.getElementById('brand18')
 if(b){
  const k=$('.seatDetail').dataset.key
  const toggle=active=>{
   b.setAttribute('aria-pressed',String(active))
   b.querySelector('b').textContent=active?'Брендинг добавлен':'Добавить брендинг'
   b.querySelector('span').innerHTML=active?'✓':I('add')
   $('#units').dispatchEvent(new Event('input',{bubbles:true}))
  }
  const saved=cart.find(r=>r.id===k)
  if(saved?.print)b.dataset.print=saved.print
  toggle(!!saved?.brand)
  b.addEventListener('click',()=>{
   const active=!hasBrand18(k)
   toggle(active)
   const r=cart.find(x=>x.id===k)
   if(r){r.brand=active;if(active&&b.dataset.print)r.print=b.dataset.print;save('prokat-smeta',cart)}
   // Keep the selected product photo while calculating print.
  })
 }
 const update=()=>{
  const text=tender18(),el=$('#quoteText')
  if(!el)return
  el.hidden=!text;el.textContent=text
 }
 $('#puffOrder')?.addEventListener('click',e=>{e.currentTarget.dataset.chosen='1';update()})
 document.addEventListener('puffchange',update)
 $('#askTender')?.addEventListener('change',update)
 document.addEventListener('error',e=>{
  if(e.target.matches?.('img.live18'))e.target.parentElement.classList.add('still18')
 },true)
})()
;(()=>{
 for(const link of document.querySelectorAll('a[href*="#"]')){
   const dest=new URL(link.href)
   if(dest.origin===location.origin&&dest.pathname===location.pathname&&dest.hash&&!dest.search&&location.search) {
     dest.search=location.search
     link.href=dest.href
   }
 }
})()

;;(()=>{
 const hero=document.querySelector('.hero15.brending .heroPhoto, .brandPage18 .chairArt')
 if(!hero)return
 const photo=hero.querySelector('img')
  const addSpots19=key=>{
  hero.querySelectorAll('.spot').forEach(el=>el.remove())
  const entries={
   event:[[61,27,'Шатёр Пагода','pagoda'],[78,76,'Промостойка','counter'],[31,85,'Пуф','puff']],
   race:[[59,21,'Шатёр с логотипом','tent'],[78,67,'Промостойка','counter'],[60,84,'Пуф','puff']],
   desk:[[53,69,'Промостойка','counter'],[47,34,'Оформление стенда','wall']]
  }
  hero.insertAdjacentHTML('beforeend',entries[key].map(([x,y,name,id])=>spot(x,y,name,id==='wall'?'Уточнить стоимость':'Примерить в 3D','try19:'+id)).join(''))
 }
 hero.classList.add('brandCover19')
 hero.addEventListener('click',e=>{
  const btn=e.target.closest('.spot')
  if(!btn)return
  const id=btn.dataset.act.split(':')[1]
  if(id==='wall'){
    openLead20('Прошу рассчитать оформление стенда с брендингом.')
    return
  }
  window.selectBrandItem?.(id)
  document.getElementById('puff3d').scrollIntoView({block:'start'})
 })
 if(!/\/(event|race)\.webp$/.test(photo.src)){addSpots19('desk');return}

 const variants=[['Фестиваль','event','Оформление фестиваля «Сцена», пример оформления шатра, стойки и пуфов'],['Забег','race','Зона выдачи стартовых номеров, пример оформления стойки и тента']]
 const row=document.createElement('div')
 row.className='moods18';row.setAttribute('role','group');row.setAttribute('aria-label','Идеи оформления')
 const pick=i=>{
   const [,src,alt]=variants[i]
   addSpots19(src);photo.src='media/v18/'+src+'.webp';photo.alt=alt
   Array.from(row.children).forEach((el,j)=>el.setAttribute('aria-pressed',String(j===i)))
 }
 variants.forEach(([label],i)=>{
  let b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=()=>pick(i);row.append(b)
 })
 hero.append(row);pick(photo.src.endsWith('race.webp')?1:0)
})()

;(()=>{
 const qty=$('#units'),sku=$('.seatDetail')?.dataset.key,link=$('.designLink19')
 const order=$('#puffOrder')
 if(order){
   const refresh=()=>{
     const t=tender18(),note=$('#quoteText')
     if(note){note.textContent=t;note.hidden=!t}
   }
   window.addEventListener('load',refresh,{once:true})
   document.addEventListener('puffchange',refresh)
   order.addEventListener('click',e=>{
     e.preventDefault()
     order.dataset.chosen='1'
     refresh()
     openBranded22(pageOrder())
   })
 }
 if(!qty||!sku||!$('#brand18'))return
 const toggle=$('#brand18'),request=$('#brandQuote20'),model=model19(sku)
 const summary=$('#brandLine20')
 const status=()=>{
   const active=hasBrand18(sku)
   request.hidden=!active
   $('.checkout19 .total19 span').textContent=quote24(sku)?'Стоимость':active?'Аренда от':'Итого от'
   summary.textContent=active?[(toggle.dataset.print||''),'Печать в цену аренды не входит. Рассчитаем её по макету.'].filter(Boolean).join(' '):'Печать рассчитаем отдельно по макету.'
 }
 status()
 toggle.addEventListener('click',status)
 request.addEventListener('click',()=>{if(qty.reportValidity())openBranded22(pageOrder())})
 let root,loading
 function designerMarkup(){return "<section id=\"puff\" aria-label=\"Примерка брендинга\"><div class=\"puff-layout\">\n    <div class=\"puff-stage\">\n      <div class=\"puff-caption\"><h3 id=\"puffName\">Шатёр Пагода</h3></div>\n      <canvas id=\"puffCanvas\" tabindex=\"0\" role=\"img\" aria-label=\"Шатёр Пагода. Поворачивайте мышью или стрелками на клавиатуре.\"></canvas>\n      <button id=\"puffPlay\" type=\"button\" class=\"puff-control\" aria-label=\"Остановить вращение\">\n        <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M8 5v14M16 5v14\" stroke-width=\"4\"/></svg>\n        <span>Пауза</span>\n      </button>\n      <div class=\"puff-orbit\">\n        <button type=\"button\" data-spin=\"-1\" aria-label=\"Повернуть влево\" class=\"puff-control\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m15 5-7 7 7 7\"/></svg></button>\n        <span>Тяните для поворота</span>\n        <button type=\"button\" data-spin=\"1\" aria-label=\"Повернуть вправо\" class=\"puff-control\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m9 5 7 7-7 7\"/></svg></button>\n      </div>\n    </div>\n    <div class=\"puff-options\">\n      <fieldset>\n        <legend>Оформление <span id=\"puffColor\">Индиго</span></legend>\n        <div class=\"puff-modes\">\n          <button type=\"button\" aria-pressed=\"true\" data-pattern=\"print\">Узор</button>\n          <button type=\"button\" aria-pressed=\"false\" data-pattern=\"solid\">Один цвет</button>\n          <button type=\"button\" aria-pressed=\"false\" data-pattern=\"gradient\">Градиент</button>\n        </div>\n        <div class=\"puff-row\">\n          <div class=\"puff-swatches\"></div>\n          <label class=\"puff-custom\" title=\"Свой цвет\">\n            Свой цвет\n            <input id=\"puffCustom\" type=\"color\" value=\"#008180\" aria-label=\"Свой цвет\">\n          </label>\n        </div>\n      </fieldset>\n      <label for=\"puffText\">Надпись\n        <input id=\"puffText\" maxlength=\"30\" value=\"СЦЕНА\" placeholder=\"Название события\" autocomplete=\"off\" spellcheck=\"false\">\n      </label>\n      <div class=\"puff-upload\">\n        <input type=\"file\" id=\"puffLogo\" accept=\"image/png,image/jpeg,image/webp\" hidden>\n        <button id=\"puffPick\" type=\"button\" aria-describedby=\"puffNote\">\n          <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 16V3M6 9l6-6 6 6M3 15v5h18v-5\"/></svg>\n          <span>Добавить логотип</span>\n        </button>\n        <button id=\"puffRemove\" type=\"button\" hidden aria-label=\"Убрать логотип\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m6 6 12 12M6 18 18 6\"/></svg></button>\n        <p id=\"puffNote\" role=\"status\">PNG, JPG или WebP. Файл останется на вашем устройстве.</p>\n      </div>\n      <button id=\"puffOrder\" class=\"btn red\" type=\"button\">Рассчитать с брендингом <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 12h16m-7-7 7 7-7 7\"/></svg></button>\n    </div>\n  </div>\n</section>\n"}
 if(link?.matches('[data-star52]')){
   const kind=link.dataset.star52
   const picker=document.createElement('button')
   picker.className='designLink19 printPicker51'
   picker.type='button'
   picker.innerHTML='Варианты печати <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>'
   link.replaceWith(picker)
   const area=document.createElement('section')
   area.id='studio52'
   area.hidden=true
   area.setAttribute('aria-labelledby','studioTitle52')
   area.innerHTML='<div class="studioHead52"><h2 id="studioTitle52">Примерьте дизайн на тенте</h2><button type="button" class="fold52">Свернуть <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 15 6-6 6 6"/></svg></button></div><div class="wait52" role="status">Загружаем тент…</div>'+
   '<a class="brandAll52" href="brending/#puff">Посмотреть все предметы для брендинга '+I('out')+'</a>'
   $('.seatDetail').after(area)
   const wait=area.querySelector('.wait52')
   const fold=area.querySelector('.fold52')
   for(const b of [toggle,picker]){
     b.setAttribute('aria-controls',area.id)
     b.setAttribute('aria-expanded','false')
   }
   const scrollToBlock=el=>el.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
   let studio
   function rememberStar(){
     const d=window.getPuffDesign?.()
     if(!d||d.id!==kind||!hasBrand18(sku))return
     const style={solid:'Цвет',print:'Узор',gradient:'Градиент'}[d.mode]
     const desc=style+' «'+d.color+'».'+(d.text?' Надпись «'+d.text+'».':'')+(d.hasLogo?' Логотип пришлю отдельным файлом.':'')
     toggle.dataset.print=desc
     const r=cart.find(x=>x.id===sku)
     if(r){r.print=desc;save('prokat-smeta',cart)}
     status()
     qty.dispatchEvent(new Event('input',{bubbles:true}))
   }
   function visibility(open){
     area.hidden=!open
     for(const b of [toggle,picker])b.setAttribute('aria-expanded',String(open))
   }
   function hideStudio(){
     visibility(false)
     picker.focus({preventScroll:true})
     picker.closest('.brand19').scrollIntoView({block:'center',behavior:'instant'})
   }
   fold.onclick=hideStudio
   area.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.open)hideStudio()})
   async function reveal(){
     visibility(true)
     if(!studio){
       wait.textContent='Загружаем тент…'
       try{await loadDesigner()}
       catch{
         wait.textContent='Тент не загрузился. '
         const retry=document.createElement('button')
         retry.type='button';retry.textContent='Попробовать ещё раз'
         retry.onclick=reveal;wait.append(retry)
         return
       }
       if(area.hidden||studio)return
       const tpl=document.createElement('template')
       tpl.innerHTML=designerMarkup()
       studio=tpl.content.firstElementChild
       studio.querySelector('#puffText').value='Летний фестиваль'
       studio.querySelector('#puffText').addEventListener('focus',e=>e.target.select(),{once:true})
       studio.querySelector('#puffText').placeholder='Например, Летний фестиваль'
       studio.querySelector('#puffPick span').textContent='Загрузить логотип'
       studio.querySelector('#puffOrder').onclick=()=>{
         if(!qty.reportValidity())return
         rememberStar();openBranded22(pageOrder())
       }
       wait.replaceWith(studio)
       window.mountPuff20(studio,kind,toggle.dataset.print||'')
       document.addEventListener('puffchange',rememberStar)
     }
     if(!toggle.dataset.print)rememberStar()
     requestAnimationFrame(()=>{if(!area.hidden){fold.focus({preventScroll:true});scrollToBlock(area)}})
   }
   picker.onclick=()=>{
     if(!hasBrand18(sku))toggle.click()
     else reveal()
   }
   toggle.addEventListener('click',()=>{if(hasBrand18(sku))reveal();else visibility(false)})
   return
 }
 // Карточки без собственной модели для 3D-примерки.
 if(link?.matches('[data-print-options]')){
   const button=document.createElement('button')
   button.type='button'
   button.className='designLink19 printPicker51'
   button.setAttribute('aria-controls','printOptions51')
   button.innerHTML='Варианты печати <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>'
   const panel=document.createElement('div')
   panel.id='printOptions51'
   const object=/^тент|тент «Звезда»/i.test(db[sku][0])?'тенте':'шатре'
   panel.innerHTML='<fieldset><legend>Что напечатать на '+object+'?</legend><div class="printChoices51"></div></fieldset>'+
    '<a href="brending/#puff">Посмотреть все предметы для брендинга '+I('out')+'</a>'
   const picks=['Логотип','Надпись','Узор'].map(name=>{
     const label=document.createElement('label')
     const input=document.createElement('input')
     input.type='checkbox'
     input.value=name.toLowerCase()
     input.checked=(toggle.dataset.print||'').startsWith('Нанесение: ') && toggle.dataset.print.includes(input.value)
     label.append(input,name)
     panel.querySelector('.printChoices51').append(label)
     return input
   })
   link.replaceWith(button)
   summary.before(panel)
   const expand=open=>{
     panel.hidden=!open
     button.setAttribute('aria-expanded',String(open))
     if(open)requestAnimationFrame(()=>{
       const rect=panel.parentElement.getBoundingClientRect()
       const gap=Math.min(rect.bottom+98-innerHeight,rect.top-96)
       if(gap>0)window.scrollBy({top:gap,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
     })
   }
   expand(false)
   button.onclick=()=>expand(panel.hidden)
   toggle.addEventListener('click',()=>expand(hasBrand18(sku)))
   panel.addEventListener('change',()=>{
     const selected=picks.filter(input=>input.checked).map(input=>input.value)
     toggle.dataset.print=selected.length?'Нанесение: '+selected.join(', ')+'.':''
     if(!hasBrand18(sku))toggle.click()
     else{
       const row=cart.find(x=>x.id===sku)
       if(row){row.print=toggle.dataset.print;save('prokat-smeta',cart)}
       status()
       qty.dispatchEvent(new Event('input',{bubbles:true}))
     }
   })
   return
 }
 if(!link||!model||link.tagName==="A")return
 function loadDesigner(){
   if(window.mountPuff20)return Promise.resolve()
   if(!loading)loading=new Promise((resolve,reject)=>{
     const script=document.createElement('script')
     script.src=new URL('media/v21/brand.js?v=52',document.baseURI)
     script.onload=resolve
     script.onerror=()=>{loading=null;script.remove();reject(new Error('brand.js'))}
     document.head.append(script)
   })
   return loading
 }
 const remember=()=>{
   const d=window.getPuffDesign?.()
   if(!d||d.id!==model)return
   const line=$('#brand18')
   line.dataset.print='Цвет «'+d.color+'».'+(d.text?' Надпись «'+d.text+'».':'')+(d.hasLogo?' Логотип пришлю отдельным файлом.':'')
   status()
   if(!hasBrand18(sku))return
   const r=cart.find(x=>x.id===sku)
   if(r){r.print=line.dataset.print;save('prokat-smeta',cart)}
   qty.dispatchEvent(new Event('input',{bubbles:true}))
 }
 function display(){
   show(db[sku][0]+' · '+qty.value+' шт.','',true)
   modal.classList.add('design20')
   if(!root){
     const tpl=document.createElement('template')
     tpl.innerHTML=designerMarkup()
     root=tpl.content.firstElementChild
     root.querySelector('#puffOrder').onclick=e=>{
       e.preventDefault()
       if(!hasBrand18(sku))toggle.click()
       remember()
       openBranded22(pageOrder())
     }
   }
   modal.querySelector('.sheet').append(root)
   if(!root.dataset.mounted){
     window.mountPuff20(root,model)
     root.dataset.mounted='1'
     document.addEventListener('puffchange',remember)
   }
 }
 link.onclick=async e=>{
   e.preventDefault()
   if(!qty.reportValidity()||link.disabled)return
   link.disabled=true;link.setAttribute('aria-busy','true')
   try{await loadDesigner()}
   catch{notify('Не удалось загрузить примерку. Попробуйте ещё раз.');return}
   finally{link.disabled=false;link.removeAttribute('aria-busy')}
   if(!modal.open)stack(display)
 }
})()


;(()=>{
 const sort=document.getElementById('barSort20')
 if(sort){
  const grid=$('.barList20 .goodsGrid')
  sort.onchange=()=>{
   const models=Array.from(grid.children)
   models.sort((a,b)=>{
    const x=db[a.dataset.barSku],y=db[b.dataset.barSku]
    return +sort.value?+sort.value*(x[1]-y[1]):x[0].localeCompare(y[0],'ru')
   })
   grid.replaceChildren(...models)
  }
  sort.onchange()
 }
 const kit=$('.barKit20')
 if(!kit)return
 const primary=$('#units'),rows=$$('.barKit20 [data-bar-item]')
 let chosen=rows[0].querySelector('[type=number]')
 const buy=kit.querySelector('[data-act=customSet]'),ask=$('#barAsk20'),more=$('#barMore20')
 function update(){
  let sum=0,ok=true
  const items={}
  for(const row of rows){
   const id=row.dataset.barItem,num=row.querySelector('[type=number]'),check=row.querySelector('[type=checkbox]')
   const skip=check&&!check.checked
   row.classList.toggle('skipped',!!skip)
   num.disabled=!!skip
   const [minus,plus]=row.querySelectorAll('button')
   minus.disabled=!!skip||num.valueAsNumber<=1
   plus.disabled=!!skip||num.valueAsNumber>=99999
   const valid=num.validity.valid
   if(!skip&&!valid)ok=false
   const rate=unitRate21(id,num.valueAsNumber)
   const amount=skip||!valid?0:amountFor24(id,num.valueAsNumber)
   row.querySelector('.barName20 small').textContent=price(rate)+' '+tariff22(id)
   if(!skip&&valid)items[id]=num.valueAsNumber
   row.querySelector('strong').textContent=skip?'0 ₽':valid?price(amount):'…'
   sum+=amount??0
  }
  kit.querySelector('.barTotal20 b').textContent=!ok?'…':Object.keys(items).some(quote24)?(sum?'от '+price(sum)+' без тента':'Рассчитать комплект'):'от '+price(sum)
  for(const btn of [buy,ask,more])btn.disabled=!ok
  buy.dataset.items=JSON.stringify(items)
  return {items,sum,ok}
 }
 function fromPrimary(){
  chosen.value=primary.value;update()
 }
 kit.addEventListener('color22',e=>{
  // The three colours share the same extras. Preserve quantities, selections and focus outside the primary card.
  const next=e.detail.cloneNode(true)
  rows[0].replaceWith(next)
  rows[0]=next
  chosen=next.querySelector('[type=number]')
  fromPrimary()
 })
 primary.addEventListener('input',fromPrimary)
 document.addEventListener('click',e=>{
  if(e.target.closest('.seatDetail [data-act="less"],.seatDetail [data-act="more"],.seatDetail [data-act^="batch:"]'))fromPrimary()
 })
 kit.addEventListener('input',e=>{
  if(e.target===chosen){
   primary.value=chosen.value
   primary.dispatchEvent(new Event('input',{bubbles:true}))
  }else update()
 })
 kit.addEventListener('click',e=>{
  const step=e.target.closest('[data-bar-delta]')
  if(!step)return
  const field=step.parentElement.querySelector('input')
  field.value=Math.min(99999,Math.max(1,Math.floor(+field.value)+Number(step.dataset.barDelta)))
  field.dispatchEvent(new Event('input',{bubbles:true}))
 })
 more.onclick=()=>{
  const {items,ok}=update()
  if(!ok)return
  add(items)
  location.assign(new URL('katalog/',document.baseURI))
 }
 ask.onclick=()=>{
  const {items,sum,ok}=update()
  if(!ok)return
  const lines=Object.entries(items).map(([k,n])=>db[k][0]+extra18(k)+' · '+itemText24(k,n)+' · '+price(amountFor24(k,n))).join('\n')
  openLead20('Прошу рассчитать комплект.\n'+lines+'\nИтого '+(Object.keys(items).some(quote24)?'без тента от '+price(sum):'от '+price(sum))+'. '+kit.querySelector('.barTotal20 small').textContent)
 }
 if(kit.hasAttribute('data-table-guests'))update();else fromPrimary()
})()

;(()=>{
 const variant=new URLSearchParams(location.search).get('form')
 if(/^[1-6]$/.test(variant)&&$('#order'))$('#order').dataset.variant=variant
 for(const btn of $$('#tender20,.tenderLink22'))btn.addEventListener('click',()=>{
   const sample=window.getPuffDesign?.()
   const note=sample&&(sample.changed||$('#puffOrder')?.dataset.chosen)?tender18():''
   openLead20('Нужно КП для тендера. Прошу указать аренду, изготовление, монтаж и доставку отдельными строками. Пришлю ТЗ и срок подачи.'+(note?'\n'+note:''))
 })
 $('#directPromo20')?.addEventListener('click',()=>{
   const list=JSON.parse($('.proposal19 [data-items]').dataset.items)
   const sum=Object.entries(list).reduce((a,[k,n])=>a+db[k][1]*n,0)
   openLead20('Прошу рассчитать промозону на 1 день.\n'+Object.entries(list).map(([k,n])=>db[k][0]+' × '+n).join('\n')+'\nАренда от '+price(sum)+'. Прошу отдельно указать печать, доставку и монтаж.')
 })
 if($('#stations.food20')){
   const chosen=new Set(),guests=$('#guests20')
   const receipt=()=>chosen.size?dishes20.filter(a=>chosen.has(a[0])).map(a=>a[1]).join(', '):'Поможем составить меню под ваш бюджет'
   const draw=()=>{
    for(const b of $$('[data-dish]')){
      const yes=chosen.has(b.dataset.dish)
      b.setAttribute('aria-pressed',String(yes))
      b.innerHTML=yes?'✓ В меню':I('add')+'Добавить'
    }
    $('#dishList20').textContent=receipt()
    const note=$('#quoteText')
    note.hidden=!chosen.size
    note.textContent=chosen.size?receipt()+' · '+word(+guests.value,'гость','гостя','гостей'):''
   }
   const ask=()=>{if(guests.reportValidity())openLead20('Нужен выездной кейтеринг на '+word(+guests.value,'человека','человека','человек')+'. '+(chosen.size?receipt()+'.':'Помогите подобрать угощения.')+' Рассчитайте меню с персоналом, доставкой и оборудованием.')}
   $$('[data-dish]').forEach(b=>b.onclick=()=>{const id=b.dataset.dish;if(chosen.has(id))chosen.delete(id);else chosen.add(id);draw()})
   const presetMenu=new URLSearchParams(location.search).get('menu')
   if(presetMenu==='popcorn'||presetMenu==='cotton')chosen.add(presetMenu)
   guests.oninput=draw;draw()
   $('#quoteFood20').onclick=ask
   const c=$('.hero15 .btn.red')
   if(c)c.addEventListener('click',e=>{e.stopPropagation();e.preventDefault();ask()})
   wireForm($('#order .quickForm'),()=>('Выездной кейтеринг, гостей '+(guests.value||'уточним')+'. '+(chosen.size?receipt():'Подберите меню.')))
 }
 const root=$('.guide20')
 if(!root)return
 const launcher=root.querySelector('.open20'),panel=$('#helpPanel20'),log=root.querySelector('.chat20'),tips=root.querySelector('.tips20'),input=root.querySelector('input')
 const showChat=on=>{launcher.setAttribute('aria-expanded',String(on));panel.hidden=!on;if(on)input.focus({preventScroll:true});else launcher.focus({preventScroll:true})}
 let last='',topic='',occasion=''
 const say=(txt,mine=false)=>{
  const bubble=document.createElement('p');bubble.className=mine?'client20':'bot20'
  bubble.textContent=txt;log.append(bubble);log.scrollTop=log.scrollHeight
 }
 const actions=entries=>{
   tips.replaceChildren()
   for(const [text,act] of entries){
    const l=document.createElement(act.includes('/')?'a':'button');l.textContent=text;l.className='tip20'
    if(act.includes('/'))l.href=act
    else{l.type='button';l.onclick=()=>reply(act==='manager'?'Менеджер':text)}
    tips.append(l)
   }
 }
 const manager=['Связаться с менеджером','manager']
 const standard=()=>actions([['Подобрать набор','set'],['Сколько стоит доставка?','address'],['Брендинг','logo'],manager])
 function reply(text){
   if(!text.trim())return
   say(text,true)
   const t=normalized(text)
   if(/менедж|живой человек|перезвон|связаться|позвон|оператор/.test(t)){
     showChat(false)
     openLead20([pageOrder(),topic,last&&last!==topic?'Мой вопрос: '+last:''].filter(Boolean).join('\n'))
     return
   }
   last=text
   const guests=t.match(/\b(\d{1,5})\b/)
   if(/^(привет|добрый день|здравствуйте|добрый вечер|доброе утро)[!. ]*$/.test(t)){
    say('Здравствуйте! Расскажите, что за событие и сколько гостей ожидаете. Можно сразу выбрать раздел.');standard()
   }else if(/достав|монтаж|привез|самовывоз/.test(t)){
    say('Для расчёта нужны адрес, время заезда и условия разгрузки. Уточните, есть ли ступеньки и грузовой лифт.');actions([['Условия проката','usloviya/'],manager])
   }else if(/бренд|печать|логотип|нанес/.test(t)){
    say('Какой предмет хотите оформить? Можно загрузить логотип, выбрать цвет и сразу запросить расчёт.');actions([['Шатёр','brending/?model=pagoda#puff3d'],['Стойка','brending/?model=counter#puff3d'],['Пуф','brending/?model=puff#puff3d'],manager])
   }else if(/персон|ведущ|дидже|бармен|анимат/.test(t)){
    say('Можно пригласить одного специалиста или команду. Для расчёта укажите программу и сколько часов нужно отработать.');actions([['Специалисты и цены','personal/#team15'],manager])
   }else if(/фуд|попкорн|кейтер|еда|меню|угощ/.test(t)){
    say('Выберите станции и число гостей. Менеджер рассчитает угощения, персонал и оборудование.');actions([['Выбрать угощения','fankeytering/#stations'],manager])
   }else if(/стул|стуль|шатер|шатры|стойк|пуфик|мебель|площадк/.test(t)){
    const row=/стул|стуль/.test(t)?['Стулья','katalog/stulya/']:/шатер|шатры/.test(t)?['Шатры','katalog/shatry/']:/стойк/.test(t)?['Барные стойки','katalog/barnye-stoyki/']:/площадк/.test(t)?['Подбор площадки','ploshchadki/']:['Мебель','katalog/mebel/']
    say('Вот подходящий раздел. Если нужна помощь с выбором, передайте менеджеру ваш вопрос.');actions([row,manager])
   }else if(/скидк/.test(t)){
    say('Скидка 5% при заказе через форму. Выберите «Связаться с менеджером», введите телефон и нажмите «Получить скидку 5%».');actions([manager])
   }else if(/набор|готов|подобр|свадь|праздник|корпоратив|фестиваль/.test(t)||guests){
    const kind=/свадь/.test(t)?'svadba':/корпоратив/.test(t)?'korporativ':/фестивал/.test(t)?'koncert-festival':''
    if(kind)occasion=kind
    topic=guests&&topic&&!kind&&/^\d+/.test(t)?topic+', '+text+' гостей':text
    if(guests){say('В подборке можно уточнить повод, площадку и бюджет. Учитываю число гостей: '+Number(guests[1])+'.');actions([['Подобрать набор','gotovye-nabory/?gosti='+Number(guests[1])+(occasion?'&povod='+occasion:'')],manager])}
    else{say('Сколько гостей вы ждёте? Напишите число или выберите готовый набор по поводу и бюджету.');actions([['Все наборы','gotovye-nabory/'],['50 гостей','50'],manager])}
   }else{
    say('С таким вопросом поможет менеджер. Могу подготовить текст для него или помочь с выбором раздела.');standard()
   }
 }
 launcher.onclick=()=>{if(panel.hidden&&!log.childNodes.length){say('Привет! Что планируете и сколько будет гостей? Помогу найти оборудование или собрать набор.');standard()}showChat(panel.hidden)}
 root.querySelector('.close20').onclick=()=>showChat(false)
 root.querySelector('form').onsubmit=e=>{e.preventDefault();reply(input.value);input.value=''}
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)showChat(false)})
 document.addEventListener('pointerdown',e=>{if(!panel.hidden&&!root.contains(e.target)){launcher.setAttribute('aria-expanded','false');panel.hidden=true}})
})()

;(()=>{
 const form=document.querySelector('#order.lead20')
 const card=form?.querySelector('.voucher20')
 if(form&&card){
   const variant=form.dataset.variant
   if(variant==='2')form.querySelector('.connect19').append(card)
   if(['4','6'].includes(variant))form.querySelector('.connect19').prepend(card)
 }
 const goods=new URLSearchParams(location.search).get('goods')
 if(/^[1-6]$/.test(goods))document.documentElement.dataset.goods=goods
})()
;(()=>{
 if(document.documentElement.dataset.goods!=='5')return
 function pairs20(){
  for(const a of document.querySelectorAll('.goodsGrid article .objectPhoto')){
   if(a.parentElement.nextElementSibling?.classList.contains('pair20')||!a.querySelector('.live18'))continue
   const frame=a.parentElement,group=document.createElement('div')
   group.className='pair20'
   const first=document.createElement('button'),second=document.createElement('button')
   for(const [which,b,label] of [[false,first,'Предмет'],[true,second,a.querySelector('.tag18')?.textContent?.includes('логотип')?'С логотипом':'Ещё фото']]){
    b.type='button';b.textContent=label;b.setAttribute('aria-pressed',String(!which))
    b.onclick=()=>{frame.classList.toggle('showLive20',which);first.setAttribute('aria-pressed',String(!which));second.setAttribute('aria-pressed',String(which))}
    group.append(b)
   }
   frame.after(group)
  }
 }
 pairs20()
 const grid=document.querySelector('.goodsGrid')
 if(grid)new MutationObserver(pairs20).observe(grid,{childList:true})
})()
document.querySelector('.showGrid20')?.addEventListener('click',()=>{
 const filter=topGroup
 stack(()=>show(filter?popularLabels[filter]:'Чаще всего заказывают','<div class="grid reviewGrid20">'+popular20(filter).map(k=>product(k)).join('')+'</div>',true))
})

document.addEventListener('click',e=>{
 const btn=e.target.closest('.batch22 button')
 if(!btn)return
 const controls=btn.parentElement,grid=controls.previousElementSibling
 const ids=controls.dataset.next?controls.dataset.next.split(',').map(Number):[]
 const add=ids.splice(0,6)
 let from=grid.children.length
 if(grid.id==='kits'){
  if(!grid.classList.contains('grid22')){
   const edge=grid.getBoundingClientRect().right
   const firstHidden=Array.from(grid.children).findIndex(el=>el.getBoundingClientRect().right>edge+1)
   if(firstHidden>=0)from=firstHidden
   else if(!ids.length&&!add.length)from=0
  }
  grid.classList.add('grid22')
  grid.scrollLeft=0
 }
 grid.insertAdjacentHTML('beforeend',add.map(i=>relatedCard22(i,controls.dataset.key)).join(''))
 controls.dataset.next=ids.join(',')
 if(!ids.length)btn.remove()
 if(grid.id==='kits')updateArrows()
 sync()
 const added=grid.children[from]
 if(added){
  added.querySelector('a')?.focus({preventScroll:true})
  added.scrollIntoView({block:'start',behavior:'instant'})
 }
})

;(()=>{
 const form=document.querySelector('#shipForm23')
 if(!form)return
 const find=id=>document.getElementById(id+'23')
 const city=find('city'),away=find('away'),addr=find('addr'),km=find('km'),vehicle=find('vehicle'),map=find('map'),mark=find('mark'),hint=find('hint'),math=find('math'),sum=find('sum')
 const pts=find('ring').getAttribute('points').split(' ').map(p=>p.split(',').map(Number))
 const outside=form.querySelector('.dist23')
 const towns=[...find('townList').options]
 const guide=document.querySelector('.guide20')
 let ticking=false
 function avoid(){
  if(!guide||ticking)return
  ticking=true
  requestAnimationFrame(()=>{
   ticking=false
   const f=form.getBoundingClientRect(),g=guide.getBoundingClientRect()
   guide.classList.toggle('overForm23',f.right>g.left&&f.top<g.bottom&&f.bottom>g.top)
  })
 }
 window.addEventListener('scroll',avoid,{passive:true})
 window.addEventListener('resize',avoid)
 if('ResizeObserver' in window)new ResizeObserver(avoid).observe(form)
 avoid()
 let far=false,estimated=false
 if(!form.querySelector('#ride33'))form.querySelector('.fare23').insertAdjacentHTML('beforebegin',"<div id=\"ride33\">\n<div class=\"order33\"><label for=\"amount33\">Сумма аренды, ₽</label><input aria-describedby=\"hint33\" id=\"amount33\" inputmode=\"numeric\" maxlength=\"15\"/></div>\n<div aria-hidden=\"true\" class=\"road33\"><div id=\"van33\"></div>\n<svg class=\"flag33\" height=\"32\" viewBox=\"0 0 22 32\" width=\"22\"><path d=\"M2 32V2h18v13H3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"></path><path d=\"M2 2h6v6H2zm12 0h6v6h-6zM8 8h6v7H8z\" fill=\"currentColor\"></path></svg></div>\n<input aria-label=\"Сумма аренды для расчёта доставки\" id=\"slider33\" max=\"350000\" min=\"0\" step=\"1000\" type=\"range\"/>\n<div id=\"hint33\"></div><button hidden=\"\" id=\"reset33\" type=\"button\">Вернуть сумму из корзины</button></div>\n")
 const van33=document.getElementById('van33'),slider33=document.getElementById('slider33'),amount33=document.getElementById('amount33'),ride33=document.getElementById('ride33'),reset33=document.getElementById('reset33')
 let example33=null,previous33=-1,timer33
 function draw33(){
  const actual=total()
  if(actual===example33)example33=null
  const cost=example33??actual, p=Math.min(1,cost/350000),type=vehicle.selectedIndex
  if(van33.dataset.type!==String(type)){
   van33.dataset.type=type
   const w=[55,66,84,99][type], wheels=[12,...(type>=2?[30]:[]),...(type===3?[48]:[]),w+20]
   van33.style.width=(w+36)+'px'
   van33.innerHTML=`<svg width="${w+36}" height="60" viewBox="0 0 ${w+36} 60">
   <path d="M3 42H${w+34}v7H3z" fill="#222538"/>
   <rect x="3" y="5" width="${w-3}" height="37" rx="4" fill="currentColor"/>
   <path d="M7 39h${w-11}" stroke="#000" opacity=".14" stroke-width="3"/>
   ${type===1?'<path d="M2 14v32h9" fill="none" stroke="#42445b" stroke-width="4"/>':''}
   <path transform="translate(${w/2-9} 14)" d="M1 1h19v18H1z" fill="white" opacity=".94"/>
   <path transform="translate(${w/2-9} 14)" d="M10 1v7M4 15h5" stroke="currentColor" stroke-width="3"/>
   <g transform="translate(${w+3} 0)"><path d="M0 43V13Q0 10 4 10H15Q19 10 21 14L30 30V43Z" fill="currentColor"/>
   <path d="M5 15H16L24 29H5Z" fill="#242b46"/><path d="M6 17h8l-8 9Z" fill="#7782a0"/>
   <path d="M24 37h6" stroke="#ffedac" stroke-width="5"/><path d="M5 33h6" stroke="#222538" stroke-width="2"/></g>
   ${wheels.map(x=>`<g class="tyre33"><circle cx="${x}" cy="51" r="9" fill="#222538"/><circle cx="${x}" cy="51" r="5" fill="#dbdfea"/><path d="M${x-3} 51h6" stroke="#64677c" stroke-width="2"/></g>`).join('')}</svg>`
  }
  if(document.activeElement!==amount33)amount33.value=cost.toLocaleString('ru-RU')
  slider33.value=Math.floor(p*350+.00001)*1000
  slider33.setAttribute('aria-valuetext',price(cost))
  ride33.classList.toggle('free33',p===1)
  ride33.style.setProperty('--pos33',p)
  if(previous33>=0&&previous33!==p){
   ride33.classList.add('rolling33')
   clearTimeout(timer33);timer33=setTimeout(()=>ride33.classList.remove('rolling33'),610)
  }
  previous33=p
  reset33.hidden=example33===null
  document.getElementById('hint33').textContent=p===1?'Порог бесплатной доставки достигнут':'До бесплатной доставки ещё '+price(350000-cost)
  return cost
 }
 slider33.oninput=()=>{example33=+slider33.value;render()}
 amount33.onfocus=()=>amount33.select()
 amount33.oninput=()=>{
  amount33.value=amount33.value.replace(/\D/g,'').slice(0,11)
  example33=+amount33.value;render()
 }
 amount33.onblur=()=>{amount33.value=(example33??total()).toLocaleString('ru-RU')}
 amount33.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();amount33.blur()}}
 reset33.onclick=()=>{example33=null;render()}

 function render(){
  const estimate33=draw33()
  const [base,rate]=vehicle.value.split(',').map(Number),distance=far?Number(km.value):0
  let amount=price(base+rate*distance),details=far?price(base)+' + '+distance.toLocaleString('ru-RU')+' км × '+price(rate)+'/км':'По Москве в пределах МКАД'
  if(far&&(!km.value||!km.validity.valid)){amount='Укажите км';details=price(base)+' + '+price(rate)+' за км за МКАД'}
  else if(distance>200){amount='Отдельный расчёт';details='Для маршрутов дальше 200 км нужен отдельный расчёт.'}
  else if(estimate33>=350000){amount='Бесплатно';details='Сумма аренды от 350 000 ₽. Условия выезда уточнит менеджер.'}
  sum.textContent=amount
  math.textContent=details
 }
 function zone(isFar){
  far=isFar
  city.setAttribute('aria-pressed',String(!far))
  away.setAttribute('aria-pressed',String(far))
  form.closest('.ship23').classList.toggle('outside23',far)
  outside.hidden=km.disabled=!far
  km.required=far
  render()
 }
 function manual(isFar){
  picked53=false
  mark.style.display='none'
  hint.textContent='Укажите адрес для менеджера. Зону можно выбрать на карте.'
  if(estimated)km.value=''
  estimated=false
  zone(isFar)
  if(isFar)km.focus({preventScroll:true})
 }
 function locate(x,y){
  let inside=false,best=Infinity
  for(let n=1;n<pts.length;n++){
   const [a,b]=pts[n-1],[c,d]=pts[n],dx=c-a,dy=d-b
   if((b>y)!==(d>y)&&x<a+dx*(y-b)/dy)inside=!inside
   const t=Math.max(0,Math.min(1,((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy||1)))
   best=Math.min(best,Math.hypot(x-a-dx*t,y-b-dy*t))
  }
  mark.setAttribute('transform','translate('+x+' '+(x===320&&y===265?255:y)+')')
  mark.style.display=''
  km.value=inside?'':String(Math.max(1,Math.round(best/11.4)))
  estimated=!inside
  hint.textContent=inside?'Точка в пределах МКАД. Улицу и дом укажите для менеджера.':'На карте расстояние по прямой. Ниже можно указать пробег по дороге.'
  zone(!inside)
 }
 // Use the venue database's MKAD classification, not the simplified map polygon.
 let picked53=false
 addr.addEventListener('deliveryVenue53',({detail})=>{
  const [lat,lon,inside,distance]=detail
  if(![lat,lon,distance].every(Number.isFinite)||typeof inside!=='boolean')return
  picked53=true
  estimated=!inside
  km.value=inside?'':String(distance)
  // Same Mercator projection as media/v23/moskva.svg.
  const rad=Math.PI/180,scale=40075*Math.cos(55.749*rad)*11.4/360
  const merc=v=>Math.asinh(Math.tan(v*rad))/rad
  const x=320+(lon-37.6176)*scale,y=267+(merc(55.749)-merc(lat))*scale
  mark.setAttribute('transform','translate('+x+' '+y+')')
  mark.style.display=''
  hint.textContent=inside?'Площадка в пределах МКАД.':'До МКАД по прямой около '+distance.toLocaleString('ru-RU')+' км. Уточните пробег по дороге.'
  zone(!inside)
 })
 addr.addEventListener('input',()=>{
  if(!picked53)return
  picked53=false
  mark.style.display='none'
  if(estimated){km.value='';estimated=false;render()}
 },true)
 city.onclick=()=>manual(false)
 away.onclick=()=>manual(true)
 map.addEventListener('click',e=>{
  if(picked53){addr.value='';picked53=false}
  const town=towns.find(o=>o.value===e.target.textContent&&e.target.closest('.town23'))
  if(!addr.value.trim()||towns.some(o=>o.value.toLowerCase()===addr.value.trim().toLowerCase()))addr.value=town?.value||''
  if(town){locate(...town.dataset.p.split(',').map(Number));return}
  const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(map.getScreenCTM().inverse())
  locate(p.x,p.y)
 })
 addr.addEventListener('input',()=>{
  const text=addr.value.trim().toLowerCase().replace(/^г\.?\s+/,'')
  const town=towns.find(o=>o.value.toLowerCase()===text)
  if(town)locate(...town.dataset.p.split(',').map(Number))
  else hint.textContent=estimated?'Расстояние по прямой. Уточните километры по дороге.':'Зону и расстояние задайте вручную или отметьте точку на карте.'
 })
 km.addEventListener('input',()=>{estimated=false;hint.textContent='Используем введённое расстояние по дороге.';render()})
 vehicle.onchange=render
 form.addEventListener('submit',e=>{
  e.preventDefault()
  render()
  const note=['Уточните, пожалуйста, стоимость доставки.',addr.value.trim()?'Площадка: '+addr.value.trim():'',far?'За МКАД, '+km.value+' км'+(estimated?' по прямой.':'.'):'В пределах МКАД.', 'Машина: '+vehicle.selectedOptions[0].textContent+'.','Предварительный расчёт: '+sum.textContent+'.',example33!==null?'Пример расчёта для суммы аренды '+price(example33)+'. Сумму корзины не меняли.':cart.length?orderText().replace(/^Здравствуйте! */,''):''].filter(Boolean).join('\n')
  openLead20(note)
 })
 document.querySelector('dialog')?.addEventListener('close',render)
 window.addEventListener('pageshow',render)
 render()
})()


/* Согласованная форма М6. Сохраняем поля, согласие и обработчик заказа. */
;(()=>{
 const area=document.getElementById('order')
 if(!area||document.querySelector('script[src*="forms46/"],script[src*="pick44/sets/"]'))return
 const form=area.querySelector('form.quickForm')
 const info=form?.querySelector('.connect19'),card=form?.querySelector('.apply19'),ticket=card?.querySelector('.voucher20')
 if(!info||!card||!ticket)return
 const h=info.querySelector('h2'),desc=info.querySelector('p')
 const finder=document.getElementById('packFinder')
 const heading='Давайте соберём всё под вас'
 if(finder||document.getElementById('sets')&&h.textContent==='Обсудим ваш заказ?'){
  h.textContent=heading
  desc.textContent='Подберём оборудование под вашу площадку и число гостей. Рассчитаем стоимость с доставкой.'
 }
 area.classList.remove('lead19','lead20','lead22')
 area.classList.add('evening47')
 area.dataset.m='6'
 form.classList.add('mock46')
 info.className='night46'
 card.className='light46'
 ticket.className='coupon46'
 ticket.removeAttribute('title')
 if(!ticket.hasAttribute('data-booking94'))ticket.querySelector('small').textContent='При заказе через форму'
 form.querySelector('button[type=submit]')?.removeAttribute('title')
 const art=document.createElement('div')
 art.className='portrait'
 art.setAttribute('aria-hidden','true')
 art.innerHTML='<div class="manager47"><img loading="lazy" decoding="async" alt="" width="1254" height="1254" src="manager45.webp"><img class="mark47" width="397" height="178" alt=""></div>'
 art.querySelector('.mark47').src=document.querySelector('img[src$="assets/l0.svg"]')?.src || new URL('assets/l0.svg',document.baseURI).href
 card.before(art)
})()

;(()=>{
const el=document.querySelector('#width53')
if(!el)return
const w=Number(el.dataset.span),a=w===21?170:120
el.oninput=()=>{
 const v=el.valueAsNumber,ok=v>0&&v<=999,d=(v-w)/2
 const fmt=n=>n.toLocaleString('ru-RU',{maximumFractionDigits:3})
 const edge=document.getElementById('edges53'),x=Math.min(226,a*v/w)
 edge.setAttribute('d',ok?'M'+(230-x)+' 10V245 M'+(230+x)+' 10V245':'')
 document.getElementById('result53').textContent=!ok?'Укажите ширину до 999 м':d<0?'Не хватает '+fmt(-2*d)+' м по ширине':d===0?'Без запаса по ширине':'По '+fmt(d)+' м с каждой стороны'
}
})()

;(()=>{
 let start=null,blocked=0
 document.addEventListener('touchstart',ev=>{
   const media=ev.target.closest('.media38,.v54 figure')
   start=media && ev.touches.length===1 && !ev.target.closest('button') ? [media,ev.touches[0].clientX,ev.touches[0].clientY]:null
 },{passive:true})
 document.addEventListener('touchcancel',()=>start=null)
 document.addEventListener('touchend',ev=>{
   if(!start)return
   const [media,x,y]=start;start=null
   const dx=ev.changedTouches[0].clientX-x,dy=ev.changedTouches[0].clientY-y
   if(Math.abs(dx)<38||Math.abs(dx)<1.4*Math.abs(dy))return
   const step=dx<0?1:-1
   const thumbs=[...media.querySelectorAll('button[aria-pressed]')]
   const btn=media.querySelector('[data-step47="'+step+'"]')||(thumbs.length>1&&thumbs[(thumbs.findIndex(b=>b.ariaPressed==='true')+step+thumbs.length)%thumbs.length])
   if(btn){blocked=Date.now()+420;btn.click()}
 },{passive:true})
 document.addEventListener('click',ev=>{if(Date.now()<blocked&&ev.target.closest('.photo38,.v54 figure>a')){ev.preventDefault();ev.stopPropagation()}},true)
})()

function assemble91(i){
 const chosen={...packs[i][7]}
 stack(()=>{
  show('Собрать свой набор',`<style>
  .own91{font-size:16px;max-width:900px;margin:auto}.own91 p{color:#52596b;line-height:1.45;margin:8px 0 16px}.own91 input{border:1px solid #b6d6d4;border-radius:14px;padding:12px;background:white;color:#1b1b2b;font:inherit;width:100%;min-height:46px}.own91 .line91{display:flex;align-items:center;gap:12px;padding:13px 0;border-bottom:1px solid #e6eaef}.own91 img{width:72px;height:66px;object-fit:contain;flex:none;border-radius:10px}.own91 .name91{flex:1;min-width:0;overflow-wrap:anywhere}.own91 small{display:block;color:#575c6c;font-size:14px;margin-top:4px}.own91 .qty91{display:flex;align-items:center;gap:4px}.own91 .qty91 input{width:70px;text-align:center;padding:6px;appearance:textfield}.qty91 input::-webkit-inner-spin-button{appearance:none}.own91 button:not(.btn){border:0;border-radius:12px;background:#edf6f6;color:#006962;font-weight:650;font-size:18px;min-width:44px;min-height:46px;padding:0 10px;cursor:pointer}.own91 .sum91{width:135px;text-align:right}.own91 .checkout91{position:sticky;bottom:0;background:#fff;padding:16px 0;display:flex;gap:12px;align-items:center;justify-content:space-between;box-shadow:0 -8px 18px #16173308}.own91 .found91{max-height:300px;overflow:auto}.own91 button:disabled{opacity:.55}.own91 .checkout91 b{font-size:22px}
  @media(max-width:700px){.own91 .line91{flex-wrap:wrap;gap:9px}.own91 .name91{min-width:calc(100% - 85px)}.own91 .sum91{width:auto;margin-left:auto;max-width:105px;font-size:14px}.own91 .checkout91{flex-direction:column;align-items:stretch}.own91 .qty91 input{width:52px}.own91 .qty91{gap:2px}.own91 .line91 button:not(.btn){min-width:38px;padding:0 6px}.own91 .checkout91 b{font-size:18px}}
  </style><div class="own91"><p>За основу взяли «${safe(packs[i][0])}». Меняйте количество, убирайте лишнее и добавляйте товары.</p><input type="search" aria-label="Добавить из каталога" placeholder="Добавить из каталога, например стулья"><div class="found91"></div><div class="rows91"></div><p>Доставка и монтаж рассчитываются отдельно. Для генераторов дополнительно учитываются часы работы.</p><div class="checkout91"><b aria-live="polite"></b><button type="button" class="btn ink">В корзину</button></div></div>`,true)
  const m=modal.querySelector('.own91'),rows=m.querySelector('.rows91'),found=m.querySelector('.found91'),query=m.querySelector('[type=search]'),buy=m.querySelector('.btn')
  const icon=(k,cmd,label,txt)=>'<button type="button" data-do="'+cmd+'" data-key="'+k+'" aria-label="'+label+' · '+safe(db[k][0])+'">'+txt+'</button>'
  const name=k=>'<img alt="" src="'+safe(db[k][3])+'"><div class="name91"><b>'+safe(db[k][0])+'</b><small>'+rateText24(k)+'</small></div>'
  const total=()=>{let x=kitPrice24(chosen);m.querySelector('.checkout91 b').textContent=x===null?'Стоимость по запросу':'Итого от '+price(x);buy.disabled=!Object.keys(chosen).length||!!m.querySelector(':invalid')}
  function redraw(){
   rows.innerHTML=Object.entries(chosen).map(([k,q])=>'<div class="line91">'+name(k)+'<div class="qty91">'+icon(k,'less','Уменьшить','−')+'<input type="number" min="1" max="9999" step="1" required aria-label="Количество · '+safe(db[k][0])+'" data-key="'+k+'" value="'+q+'">'+icon(k,'more','Увеличить','+')+'</div><strong class="sum91">'+price(amountFor24(k,q))+'</strong>'+icon(k,'remove','Убрать','×')+'</div>').join('')||'<p>Найдите товары в каталоге выше.</p>'
   total()
  }
  query.oninput=()=>{let q=query.value.trim();found.innerHTML=q?(Object.keys(db).filter(k=>canonicalKey(k)===k&&itemHref(k)!=='katalog/'&&matches(q,db[k][0])).slice(0,20).map(k=>'<div class="line91">'+name(k)+icon(k,'add','Добавить','Добавить')+'</div>').join('')||'<p>Попробуйте другое название.</p>'):''}
  rows.oninput=e=>{let b=e.target,k=b.dataset.key;if(b.validity.valid){chosen[k]=+b.value;b.closest('.line91').querySelector('.sum91').textContent=price(amountFor24(k,+b.value))}total()}
  m.onclick=e=>{let b=e.target.closest('[data-do]');if(!b)return;let k=b.dataset.key,op=b.dataset.do
   if(op==='remove')delete chosen[k];else chosen[k]=Math.max(1,Math.min(9999,(chosen[k]||0)+(op==='less'?-1:1)))
   if(op==='add'){query.value='';found.innerHTML='';notify('Добавлено · '+db[k][0])}redraw()
  }
  buy.onclick=()=>{if(buy.disabled)return;buy.disabled=true;add(chosen);hide();stack(refreshCart)}
  redraw()
 })
}

/* Пример на фото товара. Надпись остаётся в этом окне, заказ не меняется. */
;(()=>{
 const btn=document.querySelector('.preview216')
 if(!btn)return
 const source=document.querySelector('.mainPhoto img')
 const photo=source.getAttribute('src')
 btn.addEventListener('click',()=>stack(()=>{
  show('Пример брендинга','<div class="demo216"><div class="mock216"><img alt=""><button type="button" class="mark216" aria-describedby="hint216">Ваш логотип</button></div><label>Надпись на макете<input maxlength="32" autocomplete="off" placeholder="Например, название компании"></label><div class="tools216" role="group" aria-label="Цвет подложки"><button type="button" aria-label="Вишнёвый" aria-pressed="true" style="--tone:#b41340"><i></i></button><button type="button" aria-label="Бирюзовый" aria-pressed="false" style="--tone:#006d68"><i></i></button><button type="button" aria-label="Белый" aria-pressed="false" style="--tone:#fff"><i></i></button><button type="button" class="reset216">Сбросить</button></div><p id="hint216">Перетащите надпись или сдвиньте её стрелками. Это эскиз. Место нанесения согласуем, печать рассчитаем отдельно.</p></div>')
  const root=modal.querySelector('.demo216'),box=root.querySelector('.mock216'),label=box.querySelector('button'),input=root.querySelector('input'),tones=[...root.querySelectorAll('[aria-pressed]')]
  box.querySelector('img').src=photo
  let x=0.5,y=0.24,drag=null
  function move(a,b){
   const w=box.clientWidth,h=box.clientHeight
   if(!w||!h)return
   const c=label.offsetWidth/(2*w),d=label.offsetHeight/(2*h)
   x=Math.min(1-c,Math.max(c,a));y=Math.min(1-d,Math.max(d,b))
   label.style.left=x*100+'%';label.style.top=y*100+'%'
  }
  input.oninput=()=>{label.textContent=input.value.trim()||'Ваш логотип';move(x,y)}
  label.onpointerdown=e=>{
   if(e.button!==0)return
   label.setPointerCapture(e.pointerId)
   drag={id:e.pointerId,x:e.clientX-x*box.clientWidth,y:e.clientY-y*box.clientHeight}
  }
  label.onpointermove=e=>{if(drag?.id===e.pointerId)move((e.clientX-drag.x)/box.clientWidth,(e.clientY-drag.y)/box.clientHeight)}
  label.onlostpointercapture=()=>drag=null
  label.onkeydown=e=>{
   const delta={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowDown:[0,1],ArrowUp:[0,-1]}[e.key]
   if(delta){e.preventDefault();move(x+delta[0]*.04,y+delta[1]*.04)}
  }
  tones.forEach((b,i)=>b.onclick=()=>{
   tones.forEach(t=>t.setAttribute('aria-pressed',String(t===b)))
   label.style.backgroundColor=b.style.getPropertyValue('--tone')
   label.style.color=i===2?'#19192c':'white'
  })
  root.querySelector('.reset216').onclick=()=>{input.value='';input.oninput();tones[0].click();move(.5,.24)}
  const observer=new ResizeObserver(()=>move(x,y))
  observer.observe(box)
  modal.addEventListener('close',()=>observer.disconnect(),{once:true})
 }))
})()
;(()=>{
 const album=document.querySelector('.holiday216')?.closest('.album')
 if(!album)return
 const main=album.querySelector('.mainPhoto')
 document.addEventListener('click',event=>{
  if(!main.contains(event.target))return
  if(album.querySelector('.frame:first-child.active')&&modal.open){
   const zoom=modal.querySelector('.zoomPhoto')
   if(!zoom)return
   const frame=document.createElement('div')
   frame.className='zoom216'
   zoom.before(frame);frame.append(zoom,main.querySelector('.holiday216').cloneNode(true))
   modal.querySelector('#panelTitle').textContent='Пример оформления'
  }
 },false)
})()

;(()=>{
const section=document.querySelector('#order.evening47')
const form=section?.querySelector('form.mock46'), head=form?.querySelector('.night46'), card=form?.querySelector('.light46'), consent=head?.querySelector('label.legal')
if(!consent||!card||!head||form.dataset.compact226)return
form.dataset.compact226='1'
const media=matchMedia('(max-width:760px)')
const prefix=consent.querySelector('span')?.firstChild
const wording=prefix?.nodeType===3?prefix.nodeValue:''
function place(){
 if(media.matches)card.append(consent);else head.append(consent)
 if(wording.trim()==='Я даю согласие на')prefix.nodeValue=media.matches?'Даю согласие на ':wording
}
place()
media.addEventListener('change',place)
const css=document.createElement('style')
css.textContent=`@media(max-width:760px){
#top #order.evening47{scroll-margin-top:0px!important;min-height:0!important;padding:0!important}
#top #order.evening47 .quickForm.mock46{--pad:clamp(12px,4vw,18px);--dia:clamp(56px,16vw,72px);position:relative;display:grid!important;grid-template-columns:100%!important;grid-template-rows:auto auto!important;gap:12px!important;padding:var(--pad)!important;min-height:0!important;border-radius:22px!important}
#top #order.evening47 .mock46 .night46{grid-area:1/1!important;display:block!important;min-height:0;width:100%;padding:0!important}
#top #order.evening47 .mock46 .night46 h2{display:flex;align-items:center;margin:0;min-height:var(--dia);padding-right:calc(var(--dia) + 10px);font-size:clamp(20px,5.8vw,26px)!important;line-height:1.12;text-wrap:balance;overflow-wrap:anywhere;box-sizing:border-box}
#top #order.evening47 .mock46 .night46>p{display:none}
#top #order.evening47 .mock46 .portrait{position:absolute!important;grid-area:auto!important;inset:var(--pad) var(--pad) auto auto!important;width:var(--dia)!important;min-height:0!important;height:var(--dia)!important;margin:0!important;transform:none!important;overflow:hidden;border-radius:50%}
#top #order.evening47 .mock46 .manager47{width:150%!important;height:150%!important;bottom:-54%!important;left:-25%!important}
#top #order.evening47 .mock46 .orderButtons{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0 0!important}
#top #order.evening47 .mock46 .orderButtons .channel{min-height:44px!important;height:44px!important;padding:4px!important;font-size:15px}
#top #order.evening47 .mock46 .orderButtons img{width:22px;height:22px}
#top #order.evening47 .mock46 .light46{grid-area:2/1!important;display:flex;flex-direction:column;gap:12px!important;width:100%;padding:14px!important;border-radius:16px;min-height:0}
#top #order.evening47 .mock46 .coupon46:not([data-booking94]){display:flex;align-items:center;justify-content:center;gap:7px;min-height:34px!important;padding:5px!important;border-radius:10px;margin:0!important}
#top #order.evening47 .mock46 .coupon46:not([data-booking94]) :is(strong,span){font-size:16px!important;line-height:1.2;padding:0!important;border:0;width:auto;min-width:0}
#top #order.evening47 .mock46 .coupon46:not([data-booking94]) strong{font-size:20px!important}
#top #order.evening47 .mock46 .coupon46:not([data-booking94]) :is(small),#top #order.evening47 .coupon46:not([data-booking94])::before,#top #order.evening47 .coupon46:not([data-booking94])::after{display:none!important}
#top #order.evening47 .mock46 .coupon46:not([data-booking94]) :is(span,strong)::before,#top #order.evening47 .mock46 .coupon46:not([data-booking94]) :is(span,strong)::after{display:none!important}
#top #order.evening47 .mock46 .fields15{gap:10px;margin:0}
#top #order.evening47 .mock46 .fields15 label{font-size:14px;line-height:18px;gap:4px}
#top #order.evening47 .mock46 .fields15 input{margin:0;min-height:44px!important;height:46px!important;font-size:16px}
#top #order.evening47 .mock46 #quoteText{margin:0;font-size:14px;line-height:1.3}
#top #order.evening47 .mock46 .light46 button[type=submit]{margin:0!important;min-height:46px!important;height:auto!important;padding:10px 6px!important;font-size:16px;line-height:1.2}
#top #order.evening47 .mock46 .light46 .legal{display:flex;align-items:center;justify-content:center;gap:6px;color:#535567;font-size:12px!important;font-weight:400;line-height:1.35;min-height:32px;margin:0!important;width:100%}
#top #order.evening47 .mock46 .light46 .legal :is(span,a){font-size:12px!important;font-weight:400!important;line-height:1.35!important}
#top #order.evening47 .mock46 .light46 .legal span{min-height:0!important;display:block!important;height:auto!important;padding:0!important}
#top #order.evening47 .mock46 .light46 .legal a{display:inline!important;min-height:0;color:#00665d;text-decoration:underline}
#top #order.evening47 .mock46 .light46 .legal input{width:16px!important;height:16px!important;min-height:16px!important;min-width:16px!important;flex-shrink:0;margin:0}
}
@media(max-width:760px) and (max-height:680px){
#top #order.evening47 .quickForm.mock46{--pad:10px;--dia:48px;gap:8px!important}
#top #order.evening47 .mock46 .night46 h2{font-size:20px!important}
#top #order.evening47 .mock46 .orderButtons{margin-top:8px!important}
#top #order.evening47 .mock46 .light46{gap:7px!important;padding:10px!important}
#top #order.evening47 .mock46 .fields15{gap:6px}
}`
document.head.append(css)
})()
