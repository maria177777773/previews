// Rates are independent basket items. Non-enumerable variants keep search and category counts unchanged.
const printRates155={"ps-cc9a2e4d":29500,"ps-aa8041c0":104500,"ps-e8e27d72":36000,"ps-044eff34":26500,"ps-356a83ff":28000,"ps-9e616826":35000,"ps-d8ab5288":35000,"ps-a8755c0e":105000,"ps-4d1b38c2":28500,"ps-be5dad0c":28000,"ps-ccc05ba8":35000,"ps-5baff39b":39000,"ps-611034ca":105000,"ps-852ca74f":29500,"ps-176b2dba":40000,"ps-1feed940":28000,"ps-74632f05":34000,"ps-38d539a2":35000,"ps-939cab86":35000,"ps-fbae0269":49000,"ps-c45faa49":34000,"ps-2c8a72d1":35000,"ps-2fe386cf":49000,"ps-4ebabbf3":36000,"ps-42e8e5c3":36000,"ps-ba7b4625":28500,"ps-8241f697":49000,"ps-ef1eda6e":95000,"ps-1b19f4d3":26500}
for(const [id,p] of Object.entries(printRates155)){
 if(!db[id]||!route17[id])continue
 const key='print-'+id,variant=db[id].slice()
 variant[0]+=' · '+(variant[4]==='сеанс'?'Club с печатью':id==='ps-ef1eda6e'?'с печатью, готовый персонаж':'с печатью')
 variant[1]=p
 Object.defineProperty(db,key,{value:variant})
 Object.defineProperty(route17,key,{value:route17[id]+'?tariff=print'})
}
document.documentElement.classList.add('app16')
const $=q=>document.querySelector(q),$$=q=>Array.from(document.querySelectorAll(q)),modal=$('dialog'),toast=$('.toast')
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}}
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}}
const getcart=()=>{const c=get('prokat-smeta',[]);return Array.isArray(c)?c.filter(r=>r&&typeof r.id==='string'&&typeof r.name==='string'&&(Number(r.price)>0||quote24(r.id))&&Number.isInteger(r.qty)&&r.qty>0).map(r=>studio[r.id]?{...r,name:db[r.id][0]}:r).map(cartRate21):[]}
const logos=Number(new URLSearchParams(location.search).get('logo')??0)
if(Number.isInteger(logos)&&logos>=0&&logos<=5)$$('.logo img').forEach(im=>im.src='assets/l'+logos+'.svg')
let cart=getcart(),fav=new Set(get('ps-heart-v5',[])),topGroup=0,mode='pick',nGuests='',listMode='top',snapshot=[],selCat=-1,query='',sort='default',sub='',maxRows=20
let eventDate='',noteTimer,panels=[],drawing=false,photoData,orderComment=''
const nf=n=>new Intl.PluralRules('ru').select(n)
const word=(n,a,b,c)=>n+' '+({one:a,few:b,many:c}[nf(n)]||c)
const total=()=>cart.reduce((s,r)=>s+(db[r.id]?(amountFor24(r.id,r.qty)??0):r.qty*r.price),0)
const someQuote24=()=>cart.some(r=>quote24(r.id))
const cartSum24=()=>someQuote24()?(total()?price(total())+' + аренда тента':req24):price(total())
const summary24=()=>someQuote24()?(total()?'Без аренды тента':'Итого'):'Итого от'

const unit=k=>db[k]?.[4]||'по тарифу'
const fullDate=d=>d?d.split('-').reverse().join('.'):''
function notify(t){(modal.open?modal:document.body).append(toast);toast.textContent=t;toast.classList.add('visible');clearTimeout(noteTimer);noteTimer=setTimeout(()=>toast.classList.remove('visible'),2400)}
function sync(){window.refreshBag26?.();
 const n=cart.reduce((s,r)=>s+r.qty,0)
 $('.bag').classList.toggle('filled',n>0);$('.bag strong').textContent=n;$('.bag span').textContent='Корзина'
 $('.bag').setAttribute('aria-label','Корзина · '+cartSum24())
 $('.action[data-act="fav"]').classList.toggle('has',!!fav.size)
 $$('[data-act^="like:"]').forEach(b=>{let yes=fav.has(b.dataset.act.split(':')[1]);b.classList.toggle('liked',yes);if(b.getAttribute('aria-pressed')!==String(yes))b.setAttribute('aria-pressed',String(yes))})
 $$('[data-act^="add:"]').forEach(b=>{let r=cart.find(x=>x.id===b.dataset.act.split(':')[1]);const had=b.classList.contains('has')
  if(r){
   if(!had)b.classList.add('has')
   if(b.textContent!==String(r.qty))b.textContent=r.qty
  }else if(had||b.firstElementChild?.firstElementChild?.getAttribute('d')!==paths.cart16){
   b.classList.remove('has');b.innerHTML=I('cart16')
  }})
 $$('.amount').forEach(el=>el.textContent=cartSum24())
}
function add(ids){
 for(const [key17,q] of Object.entries(ids)){
  const id=canonicalKey(key17)
  const [name,p]=db[id],r=cart.find(x=>x.id===id)
  if(r){r.qty+=q;if(hasBrand18(id))r.brand=true}else cart.push({id,name,price:p,qty:q,brand:hasBrand18(id)})
  cartRate21(r||cart.at(-1))
  if(hasBrand18(id)&&$('#brand18')?.dataset.print)cart.find(x=>x.id===id).print=$('#brand18').dataset.print
 }
 save('prokat-smeta',cart);sync()
}
window.addEventListener('storage',e=>{if(e.key==='prokat-smeta'){cart=getcart();sync();if(modal.open&&$('.cartLines'))refreshCart()}})
function show(title,html,wide=false){
 document.body.append(toast)
 modal.className=wide?'big':'';modal.innerHTML='<div class="sheet"><div class="panelHead">'+(panels.length>1?B('return',I('back'),'circle muted','Назад'):'')+'<h2 id="panelTitle">'+safe(title)+'</h2>'+B('close',I('x'),'circle muted','Закрыть')+'</div>'+html+'</div>'
 if(!modal.open)modal.showModal()
 modal.scrollTop=0;sync()
}
function stack(draw,replace=false){
 if(!modal.open)panels=[]
 else if(!drawing&&panels.length)panels.at(-1).y=modal.scrollTop
 if(replace)panels.pop()
 panels.push({draw,y:0});draw()
}
const hide=()=>{modal.close();panels=[];document.body.append(toast);modal.replaceChildren()}
const prev=()=>{if(panels.length<2)return hide();panels.pop();let {draw,y}=panels.at(-1);drawing=true;draw();drawing=false;modal.scrollTop=y}
modal.addEventListener('cancel',e=>{e.preventDefault();hide()})
modal.addEventListener('click',e=>{if(e.target===modal)hide()})
const normalized=t=>String(t).toLowerCase().replace(/\b[xх][- ]?32\b/g,'x32').replaceAll('ё','е').replace(/([0-9])\s*[xх×]\s*(?=\d)/g,'$1x').trim()
const matches=(q,s)=>normalized(q).split(/\s+/).every(w=>{
 const v=normalized(s)
 if(/^\d+x\d+$/.test(w))return new RegExp('(^|[^0-9])'+w+'(?![0-9])').test(v)
 return v.includes(w)||(w.length>=5&&v.includes(w.replace(/[аяыеийуь]$/,'')))
})
const aliases=dup17
catList[14]=catList[14].map(k=>aliases.get(k)||k)
const allIds=Object.keys(db).filter(k=>!aliases.has(k)&&(typeof groupedSound86==="undefined"||!groupedSound86.has(k))),lookup=Object.fromEntries(allIds.map(k=>[k,[db[k][0],pastNames[k],categories[db[k][2]],chairTypes[k]?'Кьявари Чивари Кьявари Модель Chiavari '+(k==='ps-817ecafe'?'Кристалл ':'')+chairTypes[k]:'',catList[14].includes(k)?'Диджитал':'',db[k][6],db[k][5]].filter(Boolean).join(' ')]))
// Only the two global product searches use this index. Local filters keep matches().
// Обрабатываем только явные количества. Размеры и технические характеристики остаются в поиске.
const colors146=["Тёмно-розовый", "Ярко-розовый", "Красный", "Оранжевый", "Жёлтый", "Зелёный", "Изумрудный", "Бирюзовый", "Голубой", "Синий", "Фиолетовый", "Бордо", "Белый", "Серый", "Чёрный"]
function direct146(raw){
 const s=raw.replace(/[‐‑–—-]+/g,' ').replace(/\s+/g,' ').trim()
 const layout=t=>t.replace(/[a-z\[\];',.]/g,c=>'йцукенгшщзхъфывапролджэячсмитьбю'["qwertyuiop[]asdfghjkl;'zxcvbnm,.".indexOf(c)])
 const catalog=(url,title,i=0)=>({to20:'katalog/'+url,title20:title,i,kind:'Раздел каталога'})
 for(const str of [s,layout(s)]){
  const q=str.replace(/^(?:аренда|арендовать|взять в аренду|прокат) /,'').replace(/ (?:в аренду|напрокат|в москве)$/,'')
  const tent=q.match(/^(?:шатер|шатры|шатра|шатров|тент|тента|тенты|тентов|tent|shater|shatry) (?:на |для )?([1-9]\d{0,3})\s*(чел\.?|человек[а]?|гостей|гостя|гость|персон|мест[а]?|м[²2]|кв\.? ?м\.?)?$/)
  if(tent&&(tent[2]||/ (?:на|для) \d/.test(q))){
   const count=tent[1],area=/^(м|кв)/.test(tent[2]||'')
   if(area)return {route:catalog('shatry/?areaMin='+count+'#goods17','Шатры от '+count+' м²'),info:'По площади основания'}
   const guests=word(+count,'гость','гостя','гостей')
   const packs={i:0,to20:'gotovye-nabory/?includes=0&gosti='+count,title20:'Наборы с шатрами · '+guests,kind:'Готовые наборы'}
   if(+count>750)return {route:catalog('shatry/#order','Подобрать шатры · '+guests),info:'Уточним планировку и количество шатров'}
   return {route:catalog('shatry/?guests='+count+'#goods17','Шатры и тенты · '+guests),extra146:packs,info:'По указанной вместимости. Рассадку уточним по плану.'}
  }
  const bags=/^(?:кресл(?:о|а|у|е|ом|ами|ах)|кресел|пуф(?:ик)?(?:а|ы|и|ов)?) ?(?:меш(?:ок|ки|ка|ков|ке|ку|ками)|груш(?:а|и|у)|б[еэ]г[аи]?)$|^(?:bean ?bags?|binb[eаa]g|kresl[oa] ?mesh(?:ok|ki)|мешки для сидения)$/
  const clean=q.replace(/^(?:бескаркасн(?:ое|ые|ых)|мягк(?:ое|ие|их)) /,'')
  const stem=c=>c.replace(/(?:ый|ий|ое|ее|ые|ие|ая|яя|ого|его|ых|их)$/,'')
  if(!/меш|груш|bean|бинб|binb|mesh|бескаркасн/.test(clean))continue
  const color=colors146.find(c=>{
   const name=normalized(c).replace('-',' ')
   return [name,name==='бордо'?'бордовый':name].some(n=>{
    const len=n.split(' ').length,terms=clean.split(' ')
    return stem(terms.slice(0,len).join(' '))===stem(n)&&bags.test(terms.slice(len).join(' '))||
     stem(terms.slice(-len).join(' '))===stem(n)&&bags.test(terms.slice(0,-len).join(' '))
   })
  })
  if(color||bags.test(clean)||/^(?:бинб[еэ]г[и]?|бескаркасн(?:ое кресло|ые кресла))$/.test(q)){
   const route=catalog('pufy/'+(color?'?bag='+encodeURIComponent(color):'')+'#bags138',color?'Кресло-мешок · '+color:'Кресла-мешки · '+colors146.length+' цветов',1)
   return {route,info:'Цена и наличие на дату по запросу'}
  }
 }
}

function intent107(raw){
 const s=normalized(raw).replace(/\s+/g,' ')
 const direct=direct146(s)
 if(direct)return direct
 const n=s.match(/^(свадьба|свадьбу|лофт|лофты|шатер|шатры|тент|тенты) на ([1-9]\d{0,3}) (?:чел\.?|человек[а]?|гостей|гостя|гость|персон)$/)
 if(n){
  const count=n[2],loft=n[1].startsWith('лофт'),wedding=n[1].startsWith('свадьб')
  const to20=loft?'ploshchadki/?guests='+count+'&kind='+encodeURIComponent('Лофт'):'gotovye-nabory/?'+(wedding?'povod=svadba':'includes=0')+'&gosti='+count
  const title20=(loft?'Лофты':wedding?'Наборы для свадьбы':'Наборы с шатрами и тентами')+' · '+word(+count,'гость','гостя','гостей')
  return {route:{i:0,to20,title20,kind:loft?'Площадки':'Готовые наборы'},info:loft?'Фильтр по вместимости':'Наборы на указанное число гостей или больше'}
 }
 if(/^(?:сладк(?:ая|ой|ую)|сахарн(?:ая|ой|ую)) ват[аыу]$|^вата (?:сахарная|сладкая)$/.test(s))return {route:{i:3,title20:'Сахарная вата',to20:'fankeytering/?menu=cotton#stations',kind:'Выездной кейтеринг'}}
 if(/^поп ?корн$/.test(s))return {route:{i:3,title20:'Фан-кейтеринг и стритфуд',to20:'fankeytering/?menu=popcorn#stations',kind:'Раздел каталога'}}
 if(/^оборудование (?:для|на) конференци[ию]$/.test(s))return {route:{i:6,title20:'Оборудование для конференций и выставок',to20:'konferenciya-vystavka/',kind:'Готовые наборы'}}
 if(/^(?:фотозон[ауы]|фото зона|фото) (?:на выпускной|для выпускного)$/.test(s))return {text:'фотозона школьная',category:9,info:'Вариант для школьного выпускного'}
 const chair=/(?:^| )(?:стул|стула|стулья|стульев)(?: |$)/
 const qty=s.match(/^(?:([1-9]\d{0,4}) (?:шт\.? )?([а-яa-z ]+)|([а-яa-z ]+) ([1-9]\d{0,4})\s*(?:шт\.?|штук[аи]?))$/)
 if(qty){
  const text=(qty[2]||qty[3]).trim(),count=qty[1]||qty[4]
  if(chair.test(text)&&!/(^| )(?:мм|см|м|кг|метр[аы]?|метров|сантиметр[аы]?|сантиметров|гостей|человек|чел)( |$)/.test(text))return {text:text.replace(/(^| )(стульев|стулья|стула)(?= |$)/,'$1стул'),qty:count,category:8,info:'В карточке товара будет выбрано '+count+' шт.'}
 }
 return {}
}

const search33 = (() => {
 const groups = [
  'тент тенты тента тентов tent tents шатер шатры шатра шатров shater shatyor shatr shatry палатка палатки навес marquee canopy',
  'стул стулья стульев стула стульчик stul stulya chair chairs',
  'стол столы стола столов table tables stol stoly',
  'диван диваны sofa couch', 'кресло кресла armchair', 'пуф пуфы пуфик пуфики пуфов pouf puf pufy',
  'звезда звезды звездой star stars', 'пагода pagoda', 'арочный арочные arch',
  'сцена сцены stage', 'свет освещение light lighting', 'звук акустика sound audio',
  'экран экраны screen screens', 'микрофон микрофоны mic microphone', 'колонка колонки speaker speakers',
  'телевизор телевизоры tv', 'проектор проекторы projector', 'диджей dj', 'мебель furniture',
  'фотобудка фотобудки photobooth', 'фотозона фотозоны photozone backdrop', 'кейтеринг catering',
  'попкорн popcorn', 'елка елки елку christmas', 'бар bar', 'декор decor', 'барная барные барную барный',
  'кьявари кьяври чивари киавари къявари кьяварри chiavari kiavari kyavari',
  'yamaha ямаха', 'bose боз боуз', 'pioneer пионер', 'behringer берингер бехрингер',
  'apple эппл эпл', 'ipad айпад айпэд', 'macbook макбук', 'samsung самсунг', 'sony сони',
  'chesterfield честерфилд', 'микшер микшеры mixer', 'ноутбук ноутбуки laptop', 'планшет планшеты tablet',
  'имз имс eames', 'лофт loft', 'лед led', 'мароли maroli', 'толикс tolix', 'кристалл crystal',
  'акапулько acapulco', 'белый белая белые белое white', 'черный черная черные черное black',
  'прозрачный прозрачная прозрачные transparent', 'подиум podium'
 ].map(line => [...new Set(line.split(' '))])
 const aliases = new Map(groups.flatMap(g=>g.map(t=>[t,g])))
 const keys = "qwertyuiop[]asdfghjkl;'zxcvbnm,."
 const cyr = "йцукенгшщзхъфывапролджэячсмитьбю"
 const latin = 'a b v g d e zh z i y k l m n o p r s t u f h ts ch sh sch _ y _ e yu ya'.split(' ')
 const translit = t=>t.replace(/[а-я]/g,c=>latin[c.charCodeAt(0)-1072].replace('_',''))
 const layout = t=>Array.from(t,c=>cyr[keys.indexOf(c)]||keys[cyr.indexOf(c)]||c).join('')
 function clean(s) {
  return normalized(s).replace(/(\d),(?=\d)/g,'$1.')
   .replace(/(\d)\s*м?\s*(?:на|[хx×*])\s*(?=\d)/g,'$1x').replace(/(\dx\d+(?:\.\d+)?)\s*[мm](?![а-яa-z0-9])/g,'$1')
   .replace(/photo\s+booth/g,'photobooth').replace(/photo\s+zone/g,'photozone')
   .replace(/\bbar\s+(?:counter|stand)\b/g,'барная стойка').replace(/[^а-яa-z0-9.]+/g,' ').trim()
 }
 const cache = new Map(), vocab = new Set(aliases.keys()), roman = new Map()
 function words(s) {
  if (!cache.has(s)) cache.set(s,clean(s).split(' '))
  return cache.get(s)
 }
 function init(){
  if(roman.size)return
  for(const k of allIds) for(const t of words(db[k][0])) {
   if (t.length<3 || /\d/.test(t)) continue
   vocab.add(t)
   if (/[а-я]/.test(t)) roman.set(translit(t),t)
  }
 }
 function close(a,b) {
  if(Math.abs(a.length-b.length)>1)return false
  if(a.length>b.length)return close(b,a)
  let i=0
  while(i<a.length&&a[i]===b[i])i++
  if(a.length<b.length)return a.slice(i)===b.slice(i+1)
  return a.slice(i+1)===b.slice(i+1)||(a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2))
 }
 function fix(w) {
  if(/\d/.test(w)||w.length<3||vocab.has(w))return w
  const sw=layout(w)
  if(vocab.has(sw))return sw
  if(roman.has(w))return roman.get(w)
  if(vocab.has(translit(w)))return translit(w)
  if(w.length>=4&&w.length<=32){
   for(const t of vocab)if(t.startsWith(w))return w
   for(const t of vocab)if(t.length>=4&&close(w,t))return t
  }
  return w
 }
 function catalogToken(w) {
  if(!/^[a-z]{4,32}$/.test(w)||vocab.has(w)||roman.has(w))return fix(w)
  const switched=layout(w)
  if(vocab.has(switched))return switched
  // Для опечатки в другой раскладке принимаем перестановку только при однозначном совпадении.
  const candidates=new Set()
  for(let i=0;i<switched.length-1;i++){
   const candidate=switched.slice(0,i)+switched[i+1]+switched[i]+switched.slice(i+2)
   if(vocab.has(candidate))candidates.add((aliases.get(candidate)||[candidate])[0])
  }
  return candidates.size===1?[...candidates][0]:fix(w)
 }
 return (raw,catalogCorrections=false)=>{
  init()
  const intent=intent107(raw)
  if(/^(?:пуф(?:ы|ик|ики|ов)?|pufy?|pouf|gea|geas|geabr|geabrb)$/.test(normalized(raw)))intent.pouf146=direct146('кресло-мешок').route
  let text=clean(intent.text||raw)
  if(/^[a-z ]+$/.test(text)&&text.includes(' ')){
   const joined=text.replaceAll(' ','')
   if(vocab.has(layout(joined)))text=joined
  }
  if(catalogCorrections)text=text.replace(/(^| )фото +будк([аеиу])(?=$| )/g,'$1фотобудк$2')
  const terms=text.split(' ').filter(Boolean).map(catalogCorrections?catalogToken:fix)
  const sets=terms.map(w=>aliases.get(w)||[w])
  const label=terms.map((w,i)=>/^shat/.test(w)?'шатер':/^[a-z]+$/.test(w)?sets[i][0]:w).join(' ')
  function test(s) {
   if(!terms.length)return !raw.trim()
   const row=words(s)
   if(terms.includes('x32')&&!row.includes('x32'))return false
   return sets.every((options,i)=>{
    const w=terms[i]
    if(/^\d/.test(w))return row.some(t=>t===w||t.startsWith(w+'x')||t.endsWith('x'+w))
    if(options.length>1)return row.some(t=>options.includes(t))
    const part=w.length>=5?w.replace(/[аяыеийуь]$/,''):w
    return row.some(t=>t.includes(part))
   })
  }
  function score(s){
   const row=words(s)
   if(terms.includes('x32')&&!row.includes('x32'))return false
   return row.join(' ')===label?5:row[0]===label?4:terms.every(t=>row.includes(t))?3:test(s)?2:0
  }
  const accepts=k=>!intent.route&&(intent.category==null||db[k][2]===intent.category)&&(!intent.qty||/(^| )стул( |$)/i.test(db[k][0])&&!/подуш|чехол/i.test(db[k][0]))&&test(lookup[k])
  return {test,score,label,accepts,...intent}
 }
})()


// Load the same directory as the venue picker on first search only.
const hallSearch40 = (() => {
 const compact=s=>String(s||'').toLowerCase().replaceAll('ё','е').replace(/[^а-яa-z0-9]/g,'')
 const chars=Object.fromEntries([...'абвгдежзийклмнопрстуфхцчшщъыьэюя'].map((c,i)=>[c,'a b v g d e zh z i i k l m n o p r s t u f h ts ch sh shch - y - e yu ya'.split(' ')[i]]))
 const fold=s=>compact(s).replace(/[а-я]/g,c=>chars[c]).replaceAll('-','').replace(/club|klub/g,'klab').replace(/moscow/g,'moskva').replace(/kh/g,'h')

 let rows, loading
 function ready() {
  if (!loading) loading=fetch(new URL('venues.json?v=105hall',document.baseURI)).then(r=>{
   if(!r.ok)throw Error('venues')
   return r.json()
  }).then(data=>{
   rows=data.map(([slug,name,,,,,,city,metro,,,,,vid,,address])=>({
    slug:slug||({"4504128908360649":"baccarat-cristal-room","70000001024468462":"khlebozavod-9-gorodskoe-prostranstvo","70000001029885452":"prostranstvo-vesna","70000001041294919":"petrovskiy","70000001056711880":"reka-19","ap-andy-hall":"andy-hall","ap-arhitayp":"arkhitayp","ap-art-prostranstvo-s-terrasoy-cloud-nine":"art-prostranstvo-s-terrasoy-cloud-nine","ap-backyard-hall":"backyard-hall","ap-banketnyj-zal-arhitektor":"banketnyy-zal-arkhitektor","ap-banketnyy-zal-accenti":"banketnyy-zal-accenti","ap-banketnyy-zal-imenie":"banketnyy-zal-imenie","ap-biblioteka-anglijskogo-kluba":"biblioteka-angliyskogo-kluba","ap-blade-loft":"blade-loft","ap-bogema-loft-frame":"bogema-loft-frame","ap-chateau-loft":"chateau-loft","ap-cindy-hall":"cindy-hall","ap-crimea-loft":"krym-loft","ap-crimea-white":"krym-white","ap-cross-hall-v-loft8":"cross-hall-v-loft-8","ap-demonstracionnyj-zal-gum":"demonstratsionnyy-zal-gum","ap-dvorec-sporta-dinamo":"dvorets-sporta-dinamo","ap-grace-loft":"grace-loft","ap-greenwich-hall":"greenwich-hall","ap-happy-people-bolshoj-zal":"happy-people-bol-shoy-zal","ap-hooks-loft":"hooks-loft","ap-iskraholl-konferenc-zal":"iskrakholl-konferents-zal","ap-itten-hall":"itten-hall","ap-ivent-ploshchadka-efir":"ivent-ploshchadka-efir","ap-kaminnyy-zal-osobnyaka-yusupovyh":"kaminnyy-zal-osobnyaka-yusupovykh","ap-konferents-zal-admiralskiy":"konferents-zal-admiral-skiy","ap-konferentszal-na-krasnom-oktyabre":"konferents-zal-na-krasnom-oktyabre","ap-loft-angeles":"loft-angeles","ap-loft-gustav-klimt":"loft-gustav-klimt","ap-loft-klod-mone":"loft-klod-mone","ap-loft-krasnyy-oktyabr":"loft-krasnyy-oktyabr","ap-loft-malevich":"loft-malevich","ap-loft-salvador-dali":"loft-sal-vador-dali","ap-loft-svoe-pole":"loft-svoe-pole","ap-loft-the-portal":"loft-the-portal","ap-loft-van-gog":"loft-van-gog","ap-long-hall":"long-hall","ap-lyumer-holl":"lyum-er-kholl","ap-meshcherskiy-park":"meshcherskiy-park","ap-mondrian-loft":"mondrian-loft","ap-montblanc-hall":"montblanc-hall","ap-morrison-loft":"morrison-loft","ap-moskovskiy-rechnoy-yaht-klub":"moskovskiy-rechnoy-yakht-klub","ap-olimp-holl-kolonnyj-zal":"olimp-kholl-kolonnyy-zal","ap-outloft":"outloft","ap-ploshchadka-vesna-krasnyy-zal":"ploshchadka-vesna-krasnyy-zal","ap-ploshchadka-vesna-siniy-zal":"ploshchadka-vesna-siniy-zal","ap-ploshchadka-vesna-zelenyy-zal":"ploshchadka-vesna-zelenyy-zal","ap-ratusha-hall":"ratusha-hall","ap-rothschild-s-hall":"rothschild-s-hall","ap-royal-blanc-loft":"royal-blanc-loft","ap-secret-loft":"secret-loft","ap-sky-loft":"sky-loft","ap-stolovaya-anglijskogo-kluba":"stolovaya-angliyskogo-kluba","ap-town-hall":"town-hall","ap-villa-mr-pinky":"villa-mr-pinky","ap-welcome-hall-v-loft8":"welcome-hall-v-loft-8","ap-wood-hall":"wood-hall","ap-yarovit-hall":"yarovit-kholl"})[vid],name,address,title:fold(name),index:fold([name,address,city,metro].join(' '))
   }))
   return true
  }).catch(()=>{loading=null;return false})
  return loading
 }
 const url=raw=>'ploshchadki/#pick=place='+encodeURIComponent(raw)
 function hits(raw){
  if(!rows||raw.trim().length<3)return []
  const q=fold(raw),terms=raw.split(/[^а-яА-ЯёЁa-zA-Z0-9]+/).map(fold).filter(Boolean)
  if(!q)return []
  const similar=/^(?:x|h|iks)river(?:klab)?$/.test(q)&&!rows.some(r=>r.title===q)
  const rank=r=>r.title===q?0:r.title.startsWith(q)?1:r.title.includes(q)?2:3
  return rows.filter(r=>r.index.includes(q)||terms.every(t=>r.index.includes(t))||similar&&r.title.includes('riverklab'))
   .sort((a,b)=>rank(a)-rank(b))
   .filter(r=>r.slug||r.address&&r.address!=='Адрес уточним'||!rows.some(x=>x.slug&&x.title===r.title))
   .slice(0,3).map(r=>{
    const same=!r.slug&&r.address&&r.address!=='Адрес уточним'&&rows.some(x=>x!==r&&x.title===r.title)
    const name=same?r.name+' '+r.address:r.name
    return {i:0,isVenue:true,title20:name,to20:r.slug?'ploshchadki/'+r.slug+'/':url(name)}
   })
 }
 return {ready,hits,url,loaded:()=>!!rows}
})()

function menu(){show('Меню','<div class="menuList">'+[
 B('catalog','Каталог проката '+I('next')),L('gotovye-nabory/','Готовые наборы '+I('next')),L('#holidays','Ближайшие праздники '+I('next')),B('calendar','Все поводы '+I('next')),L('#popular','Чаще всего заказывают '+I('next')),
 L('fankeytering/','Кейтеринг '+I('next')),L('katalog/barnye-stoyki/','Барные стойки '+I('next')),B('cat:15','Персонал '+I('next')),L('brending/','Брендинг '+I('out')),L('ploshchadki/','Площадки '+I('next')),B('fav','Избранное '+I('heart')),B('how','Как заказать '+I('next')),B('about','О компании '+I('next')),B('contact','Связаться с нами '+I('chat'))].join('')+'</div>')}
function categoryList(){
 show('Каталог проката',B('search',I('find')+'Поиск по всему каталогу','wideSearch')+'<div class="chooser">'+order.map(i=>category(i,true)).join('')+'</div>'+B('all','Смотреть все позиции '+I('arrow'),'btn ink full'),true)
}
const select=(id,label,arr,val)=>'<label>'+label+'<select id="'+id+'">'+arr.map(([k,t])=>'<option value="'+safe(k)+'" '+(k==val?'selected':'')+'>'+safe(t)+'</option>').join('')+'</select></label>'
const dock=()=>'<div class="dock">'+B('cart',I('cart16')+'Корзина <span class="amount">'+cartSum24()+'</span>','btn ink')+'</div>'
function catalog(c=-1,faves=false,focus=false,replace=false){
 selCat=c;query='';sort='default';sub='';maxRows=20
 let state=null
 stack(()=>{
 if(state){({selCat,query,sort,sub,maxRows}=state)}
 const listIds=faves?allIds.filter(k=>fav.has(k)):selCat<0?allIds:catList[selCat]
 const subs=[...new Set(listIds.map(k=>db[k][6]).filter(Boolean))]
 const title=faves?'Избранное':selCat>=0?categories[selCat]:'Поиск по каталогу'
 const menu21=(id,label,arr,val)=>select(id,label,arr,val).replace('<select','<span><select').replace('</select>','</select>'+I('down')+'</span>')
 const scoped=selCat>=0&&!faves,active=scoped||sort!=='default'
 const extras21=[
  !faves?menu21('scope','Раздел',[[-1,'Любой раздел'],...order.map(i=>[i,categories[i]])],selCat):'',
  scoped&&subs.length>1?menu21('sub','Вид оборудования',[['','Все виды'],...subs.map(n=>[n,n])],sub):'',
  menu21('sort','Сортировка',[['default','По совпадению'],['low','Сначала дешевле'],['high','Сначала дороже']],sort)
 ].join('')
 show(title,`<div class="catalogSearch21"><label class="findInput">${I('find')}<input id="query" type="search" placeholder="Поиск" aria-label="Поиск по каталогу" value="${safe(query)}" autocomplete="off"></label>
 <details class="options21"${active?' open':''}><summary>${I('tune')}${faves?'Сортировка':'Фильтры и сортировка'}${I('down')}</summary><div class="menuRow21">${extras21}</div></details></div>
 <div id="found"></div><div class="grid" id="results"></div><div id="more"></div>${dock()}`,true)
 const catalogCorrections=!faves&&!$('#mainSearch')
 const refresh=()=>{
 state={selCat,query,sort,sub,maxRows};const match=search33(query,catalogCorrections);let ids=listIds.filter(k=>(!sub||db[k][6]===sub)&&match.accepts(k))
 if(sort!=='default')ids.sort((a,b)=>orderCost24(db[a][1],db[b][1],sort==='low'?1:-1))
 else if(query.trim())ids.sort((a,b)=>match.score(db[b][0])-match.score(db[a][0]))
 const route107=!faves&&match.route&&(selCat===-1||match.route.i===selCat)&&match.route
 const tentsOnly=ids.length>0&&/^(?:шатер|шатры|шатров|тент|тенты|тентов)$/.test(normalized(query))
 let hits=!tentsOnly&&!match.route&&!match.category&&!faves&&selCat===-1&&query.trim()?packs.map((v,i)=>[i,v]).filter(([i,v])=>match.test(v[0]+' '+v[1])).slice(0,5):[]
 const chairQuery=catalogCorrections&&match.label==='стул'
 const hallOptions=route107?[route107,match.extra146].filter(Boolean):match.pouf146&&!faves&&(selCat===-1||selCat===1)?[match.pouf146]:(!match.category&&!faves&&selCat===-1&&!tentsOnly&&!(ids.length&&(chairQuery||/(?:\dx\d|\d\s*см|^стул$)/.test(normalized(query))))?hallSearch40.hits(query):[])
 $('#found').innerHTML=(hallOptions.length?'<div class="matchpacks">'+hallOptions.map(h=>'<a class="soft" href="'+safe(h.to20)+'">'+safe(h.title20)+(h.kind?'':' · Площадка')+' '+I('next')+'</a>').join('')+'</div>':'')+(hits.length?'<div class="matchpacks">'+hits.map(([i,v])=>B('pack:'+i,safe(v[0])+' · '+price(v[6])+' '+I('next'))).join('')+'</div>':'')+(route107?'':word(ids.length,'позиция','позиции','позиций'))+(match.info&&(ids.length||route107)?' '+safe(match.info):'')
 $('#results').innerHTML=ids.slice(0,maxRows).map(k=>product(k)).join('')||(hallOptions.length?'':'<div class="empty">'+(faves&&!fav.size?'Нажмите сердечко на товаре, и он появится здесь.':'Подходящих позиций нет. Попробуйте другое название или раздел.')+B('all','Весь каталог','soft')+'</div>')
 if(match.qty)for(const link of $$('#results a[data-act^="item:"]')){
  const url=new URL(link.href)
  url.searchParams.set('qty',match.qty)
  link.href=url.href
  link.removeAttribute('data-act')
 }
 $('#more').innerHTML=ids.length>maxRows?'<button class="soft full">Показать ещё</button>':''
 if($('#more button'))$('#more button').onclick=()=>{maxRows+=20;refresh()}
 sync()
 }
 $('#found').onclick=e=>{
  const venueLink40=e.target.closest('a')
  if(!venueLink40||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return
  e.preventDefault()
  const url=venueLink40.href
  hide()
  if(url===location.href)(document.getElementById(location.hash.slice(1))||document.querySelector('.hallSummary'))?.scrollIntoView()
  else location.assign(url)
 }
 const field40=$('#query')
 if(!faves&&selCat===-1&&!hallSearch40.loaded())hallSearch40.ready().then(ok=>{
  if(ok&&field40===$('#query')&&query.trim().length>=3)refresh()
 })
 field40.addEventListener('keydown',e=>{
  if(e.key==='Enter'&&!e.isComposing&&!faves&&intent107(field40.value).route){
   const a=$('#found a')
   if(a){e.preventDefault();a.click()}
  }
 })
 $('#query').oninput=e=>{query=e.target.value;maxRows=20;refresh()}
 if($('#scope'))$('#scope').onchange=e=>{const q=query;selCat=+e.target.value;sub='';maxRows=20;query=q;state=null;panels.at(-1).draw()}
 if($('#sub'))$('#sub').onchange=e=>{sub=e.target.value;maxRows=20;refresh()}
 $('#sort').onchange=e=>{sort=e.target.value;maxRows=20;refresh()}
 refresh()
 if(focus&&!drawing&&selCat<0)$('#query').focus()
 },replace)
}
const quickGroups=[['pick','Подборка'],['svadba','Свадьба'],['den-rozhdeniya','День рождения'],['detskij-prazdnik','Детский праздник'],['korporativ','Корпоратив'],['vypusknoj','Выпускной']]
function reasonsBar(){
 $('#reasons').innerHTML=quickGroups.map(([k,t])=>B('reason:'+k,t,'tab'+(mode===k?' on':''))).join('')+B('calendar','Все поводы '+I('down'),'tab'+(mode!=='pick'&&!quickGroups.some(([s])=>s===mode)?' on':''))
}
function renderPacks(slug,guests='',scroll=false){
 mode=slug;nGuests=guests
 $('#setsTitle').textContent=genitive[slug]?'Готовые наборы для '+genitive[slug]:'Готовые наборы'
 reasonsBar()
 let ids=slug==='pick'?starter.slice():packs.map((p,i)=>i).filter(i=>slug==='any'||packs[i][8]===slug||occasion22.get(i)===slug).sort((a,b)=>packs[a][6]-packs[b][6])
 const hints=[]
 if(slug!=='pick')hints.push(slug==='any'?'Все поводы':'')
 if(guests){
  hints.push(word(+guests,'гость','гостя','гостей'))
  const hit=ids.filter(i=>packs[i][2]>=+guests).sort((a,b)=>packs[a][2]-packs[b][2]||packs[a][6]-packs[b][6])
  if(hit.length)ids=hit
  else{ids=[];hints.push('Готового набора такой вместимости нет')}
 }
 $('#sets .batch22')?.remove()
 $('#kits').classList.add('grid22')
 const options=slug==='pick'&&!guests?start22:ids
 const shown=Math.min(innerWidth>1000?6:innerWidth>680?4:2,ids.length)
 $('#kits').innerHTML=ids.length?ids.slice(0,shown).map(card).join(''):'<div class="empty">Соберём комплект под ваше число гостей.</div>'
 $('#kits').insertAdjacentHTML('afterend',batch22(options,'',shown))
 $('#pickInfo').hidden=!hints.length
 if(hints.length)$('#pickInfo').innerHTML=(genitive[slug]?L(occHref(slug),'Открыть страницу события '+I('out'),'eventMore'):'')+safe(hints.filter(Boolean).join(' · '))+' '+B('reason:pick','Сбросить выбор','reset')
 $('#kits').scrollLeft=0;updateArrows()
 if(scroll)$('#sets').scrollIntoView()
}
function picker(){
 show('Подобрать набор','<div class="form">'+select('occasion','Что празднуете?',[['any','Все поводы'],...reasons],mode==='pick'?'any':mode)+'<label>Сколько гостей?<input id="guests" type="number" min="1" max="100000" inputmode="numeric" placeholder="Например, 50" value="'+safe(nGuests)+'"></label>'+B('match','Показать наборы '+I('arrow'),'btn red full')+'</div>')
}
const why='Стоимость доставки и монтажа менеджер рассчитает отдельно. Наличие на выбранную дату нужно подтвердить.'
const sharing=url=>B('share:'+url,I('copy')+'Скопировать ссылку','textLink full')
function related(k){
 const ids=packs.flatMap((p,i)=>Object.keys(p[7]).some(id=>canonicalKey(id)===k)?[i]:[])
 return ids.length?'<div class="examples"><h3>'+(profiles22[k]?'Готовые программы '+profiles22[k][0]:'В готовых наборах')+'</h3>'+related22(ids)+'</div>':''
}
function detail(k){
 const [title,p,c,src,period,spec,subcat]=db[k]
 show(title,'<div class="gallery">'+pic(src,title,'detailImage',false)+'</div><div id="galleryRail"></div><div class="total">'+cardRate24(k)+'</div><p class="desc">'+safe([subcat,spec].filter(Boolean).join(' · '))+'</p><p class="fine">'+why+'</p>'+'<div class="chooseQty"><input type="number" id="quickUnits" aria-label="Количество" min="1" step="1" max="99999" required value="1" inputmode="numeric">'+B('purchase:'+k,'В корзину · '+price(p),'btn ink')+'</div>'+B('orderOne:'+k,'Заказать '+I('arrow'),'btn ink full')+related(k)+(c>=0?B('cat:'+c,'В раздел «'+categories[c]+'»','soft full'):'')+sharing(itemHref(k)))
 const qty=$('#quickUnits'),purchase=$('.chooseQty button')
 const record=panels.at(-1)
 qty.value=record.count||1
 qty.oninput=()=>{record.count=qty.value;const rate=unitRate21(k,qty.valueAsNumber);purchase.textContent=qty.validity.valid?'В корзину · '+price(amountFor24(k,Number(qty.value))):'В корзину'}
 qty.oninput()
 const el=$('#galleryRail')
 if(k===whiteBar21){el.innerHTML=ph18[k].slice(0,2).map((u,i)=>B('photo:'+i,pic(u),'thumbnail','Фото '+(i+1))).join('');return}
 if(!photoData)photoData=fetch(new URL('photos.json',document.baseURI)).then(r=>r.json()).catch(()=>({}))
 photoData.then(d=>{if(el.isConnected&&d[k])el.innerHTML=[src,...d[k]].map((u,i)=>B('photo:'+i,pic(u),'thumbnail','Фото '+(i+1))).join('')})
}
function topSet(i){
 topGroup=i
 document.querySelectorAll('#topTabs button').forEach((el,j)=>{el.classList.toggle('on',i===j);el.setAttribute('aria-pressed',String(i===j))})
 $('#popularItems').innerHTML=popular20(i).slice(0,12).map((k,j)=>product(k)).join('')
 $('#popularItems').scrollLeft=0;sync();updateArrows()
}

const dateField=()=>'<label>Дата мероприятия<input type="date" id="when" min="'+new Date(Date.now()+10800000).toISOString().slice(0,10)+'" value="'+safe(eventDate)+'"></label>'
const checkoutList=()=>cart.map(({id,name,price:p,qty},i)=>{
 const art=ph18[id]?'<div class="phbox18">'+front18(id)+'</div>':db[id]?pic(db[id][3],name):I('cart16')
 const visual=db[id]?L(itemHref(id),art,'thumb19'):art
 return '<div class="cartLine">'+visual+'<div class="productCart19">'+(db[id]?L(itemHref(id),safe(name)):safe(name))+'<small>'+price(p)+' '+(db[id]?safe(tariff22(id)):'')+'</small>'+(typeof kitTerms98!=='undefined'&&kitTerms98[id]?'<small>'+safe(kitTerms98[id])+'</small>':'')+cartBrand18(cart[i],i)+'</div><div class="qty">'+B('minus:'+i,I('sub'),'','Уменьшить количество')+'<b>'+qty+'</b>'+B('plus:'+i,I('add'),'','Увеличить количество')+'</div><b class="linePrice19">'+price(db[id]?amountFor24(id,qty):qty*p)+'</b>'+B('remove:'+i,I('bin'),'action','Убрать из корзины')+'</div>'
}).join('')
function staffOnly98(){
 return cart.length>0&&cart.every(r=>db[r.id]?.[2]===15)
}
function orderNote98(){
 if(!staffOnly98())return shipping16(total())
 if(cart.every(r=>db[r.id][4]==='час'))return 'Расчёт за один час. Укажите длительность программы и место проведения.'
 if(cart.every(r=>db[r.id][4]==='сутки'))return 'Укажите площадку и время выступлений. Условия выезда согласуем отдельно.'
 return 'Укажите площадку и часы работы каждого специалиста. Условия выезда согласуем отдельно.'
}
function refreshCart(){
 if(!cart.length)window.drawFreight37?.()
 if(!cart.length)return show('Корзина','<div class="empty">Выберите оборудование в каталоге или добавьте готовый набор.'+B('build','Каталог проката','btn ink full')+L('gotovye-nabory/','Готовые наборы','soft full')+'</div>')
 show('Корзина','<div class="cartLines">'+checkoutList()+'</div><div class="receipt19"><div class="total">'+summary24()+' <b>'+(someQuote24()&&!total()?req24:price(total()))+'</b></div><p>' +orderNote98()+(cart.some(x=>x.brand)?' Печать рассчитаем отдельно.':'')+'</p>'+
 '<div class="finish19">'+B('build',I('add')+'Добавить ещё','btn white')+B('contact','Оформить заказ '+I('arrow'),'btn ink')+'</div></div>'+B('copy',I('copy')+'Скопировать заказ','textLink full'),true)
 modal.classList.add('cart19');renderClear();window.drawFreight37?.()
}

function orderText(){
 return ['Здравствуйте! Хочу '+(staffOnly98()?'заказать персонал на мероприятие.':cart.length?'уточнить наличие и стоимость аренды.':'подобрать оборудование для мероприятия.'),eventDate?'Дата: '+fullDate(eventDate):'',nGuests?'Гостей: '+nGuests:'',reasons.find(([s])=>s===mode)?.[1]||'',...cart.map(r=>r.name+(r.brand?' с брендингом':'')+(r.qty>1&&db[r.id]?.[4]==='проектор'?' · '+r.qty+' шт. по '+price(db[r.id][1])+' = '+price(amountFor24(r.id,r.qty)):db[r.id]?.[2]===15?' · '+askText24(r.id,r.qty):r.id===whiteBar21?' · '+barEstimate21(r.qty):' × '+r.qty+' = '+price(db[r.id]?amountFor24(r.id,r.qty):r.price*r.qty)+(db[r.id]&&!quote24(r.id)&&!qtyPrice24[r.id]?' за '+unit(r.id):''))+(r.brand?'. Печать отдельно.'+(r.print?' '+r.print:''):'')),cart.length?(someQuote24()?'Стоимость ':'Итого от ')+cartSum24()+'. '+(window.cartDelivery37?.()||orderNote98()):'',orderComment].filter(Boolean).join('\n')
}
async function clipboard(text){
 try{await navigator.clipboard.writeText(text);notify('Скопировано');return true}
 catch{stack(()=>{show('Скопируйте текст','<textarea rows="7">'+safe(text)+'</textarea>'+chatlinks());$('dialog textarea').select()});return false}
}
function about(){
 show('Прокат Столица','<p>Сдаём оборудование для мероприятий в Москве и области. Работаем по договору, принимаем оплату по счёту.</p>'+companyContacts()+chatlinks()+L('usloviya/#delivery','Рассчитать доставку '+I('arrow'),'btn ink full'))
}
function how(){
 show('Как заказать','<ol class="steps">'+['Добавьте готовый набор или отдельные позиции в корзину.','Сообщите дату менеджеру и отправьте запрос в Telegram или Max. Менеджер проверит наличие и рассчитает доставку.','Согласуйте расчёт, подпишите договор и оплатите счёт.','Мы привезём и установим оборудование, а после праздника заберём его.'].map(s=>'<li>'+s+'</li>').join('')+'</ol>'+B(cart.length?'cart':'picker',cart.length?'К корзине':'Подобрать набор','btn ink full'))
}
function softSeating(){
 show('Мягкие диваны','<p class="desc">Подберите модель для зоны отдыха. Цвет и размеры смотрите в карточке каждого дивана.</p><div class="grid trio">'+sofas.map(k=>product(k)).join('')+'</div>'+dock(),true)
}
function decoration(){
 const k='ps-ea9ba6bf'
 show('Оформление шарами','<p class="desc">Можно подобрать связки шаров к шатру или оформить целую фотозону. Для оформления в цветах компании укажите нужные оттенки и нужен ли логотип.</p>'+B('decorBrief','Обсудить оформление '+I('arrow'),'btn red full')+'<div class="examples"><h3>Готовая фотозона</h3>'+B('item:'+k,pic(db[k][3])+'<span>'+safe(db[k][0])+'<small>от '+price(db[k][1])+' за сутки</small></span>'+I('next'),'piece')+'</div>'+L('brending/','Варианты брендинга '+I('out'),'textLink full'))
}
function updateArrows(){
 if(!$('#kits'))return
 for(const id of ['kits','popularItems','holidayStrip']){
  const rail=$('#'+id),buttons=rail.closest('section').querySelector('.arrows')
  const space=rail.scrollWidth-rail.clientWidth
  buttons.hidden=space<=2||rail.classList.contains('grid22')
  buttons.firstElementChild.disabled=rail.scrollLeft<2
  buttons.lastElementChild.disabled=rail.scrollLeft>=space-2
 }
}
if(!$('#kits')){
 document.querySelectorAll('a[href^="#"]').forEach(a=>{if(a.matches('.bottom a:last-child')||a.hasAttribute('data-local'))return; a.href=new URL('./'+a.getAttribute('href'),document.baseURI).href})
}
const checkDate=()=>!$('#when')||$('#when').reportValidity()
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]')
 if(!b){if(e.target.closest('dialog a[href^="#"]'))hide();return}
 if(b.tagName==='A'&&(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey))return
 e.preventDefault()
 const [act,k,dir]=b.dataset.act.split(':'),i=+k
 switch(act){
 case 'close':return hide()
 case 'return':return prev()
 case 'catalog':return stack(categoryList)
 case 'build':hide();return stack(categoryList)
 case 'cat':if(categories[i])location.assign(new URL(catURL(i),document.baseURI));return
 case 'venues':location.assign(new URL('ploshchadki/',document.baseURI));return
 case 'sofas':return stack(softSeating)
 case 'balloons':return stack(decoration)
 case 'decorBrief':
  if(!orderComment.includes('Оформление шарами'))orderComment=(orderComment?orderComment+'\n':'')+'Оформление шарами. Цвета и пожелания: '
  return stack(contactPanel)
 case 'all':return catalog(-1)
 case 'fav':return catalog(-1,true)
 case 'search':return catalog(-1,false,true)
 case 'menu':return stack(menu)
 case 'picker':return stack(picker)
 case 'calendar':return stack(calendar)
 case 'toOrder':if(modal.open)hide();if($('#order'))$('#order').scrollIntoView({block:'center'});else location.href=new URL('./#order',document.baseURI);return
 case 'top':return topSet(i)

 case 'occasion':if(!$('#kits')){location.assign(new URL('?occasion='+k+'#sets',document.baseURI));return}hide();return renderPacks(k,'',true)
 case 'reason':return renderPacks(k)
 case 'match':{
  if(!$('dialog #guests').reportValidity())return
  const slug=$('dialog #occasion').value,g=$('dialog #guests').value
  if(!$('#kits')){location.assign(new URL('?occasion='+slug+'&guests='+encodeURIComponent(g)+'#sets',document.baseURI));return}hide();return renderPacks(slug,g,true)
 }
 case 'pack':return stack(()=>kit(i))
 case 'item':if(Object.hasOwn(db,k))location.assign(new URL(itemHref(k),document.baseURI));return
 case 'photo':$('.detailImage').src=b.querySelector('img').src;return
 case 'like':
  if(fav.has(k))fav.delete(k);else fav.add(k)
  save('ps-heart-v5',[...fav]);sync()
  if($('#panelTitle')?.textContent==='Избранное')panels.at(-1).draw()
  return
 case 'add':add({[k]:1});return notify('В корзине · '+cartSum24())
 case 'purchase':if(!$('#quickUnits').reportValidity())return;add({[k]:Number($('#quickUnits').value)});return stack(refreshCart,true)
 case 'append':add(packs[i][7]);return stack(refreshCart,true)
 case 'cartBrand':{const r=cart[i];if(!r)return;const y=modal.scrollTop;r.brand=!r.brand;save('prokat-smeta',cart);refreshCart();modal.scrollTop=y;const b18=$('#brand18');if(b18&&$('.seatDetail').dataset.key===r.id&&hasBrand18(r.id)!==r.brand)b18.click();return}
 case 'cart':return stack(refreshCart)
 case 'plus':case 'minus':case 'remove':{
  const pos=modal.scrollTop
  if(!cart[i])return
  cart[i].qty+=act==='plus'?1:-1
  if(act==='remove'||!cart[i].qty)cart.splice(i,1)
  else cartRate21(cart[i])
  save('prokat-smeta',cart);refreshCart();modal.scrollTop=pos;return
 }
 case 'share':clipboard(new URL(k,document.baseURI).href);return
 case 'copy':if(checkDate())clipboard(orderText());return
 case 'draft':clipboard($('.draft').value);return
 case 'contact':if(checkDate())stack(()=>contactPanel(undefined,'cart'));return
 case 'prepare':return stack(contactPanel)
 case 'about':return stack(about)
 case 'how':return stack(how)
 case 'faq':if(modal.open)hide();if($('#questions'))$('#questions').scrollIntoView();else location.href=new URL('./#questions',document.baseURI);return
 case 'expand':{
  const open=$('.cats').classList.toggle('open')
  b.innerHTML=(open?'Свернуть':'Все категории')+I('down')
  b.setAttribute('aria-expanded',String(open));return
 }
 case 'slide':{
  const r=$('#'+k)
  if(r.children.length>1)r.scrollBy({left:+dir*(r.children[1].offsetLeft-r.firstElementChild.offsetLeft),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 }
 }
})
document.addEventListener('input',e=>{
 if(e.target.id==='when')eventDate=e.target.value
 if(e.target.id==='comment')orderComment=e.target.value
})
document.addEventListener('error',e=>{
 const img=e.target
 if(img.tagName==='IMG'&&!img.classList.contains('missing')){
  img.classList.add('missing');img.removeAttribute('src');img.alt='Фото недоступно'
 }
},true)
window.addEventListener('resize',updateArrows)
window.addEventListener('scroll',()=>$('header').classList.toggle('raised',scrollY>0),{passive:true})
$$('.rail').forEach(r=>r.addEventListener('scroll',updateArrows,{passive:true}))
if($('#kits')){
 if(packs[187]?.[8]==='personal')packs[187][5]='media/home41/dj36-4.webp'
 $('.expand').setAttribute('aria-expanded','false')
 {
   const strip=$('.holidayList'),next=document.createElement('template')
   next.innerHTML=holidayList()
   for (const chosen of strip.querySelectorAll('img[data-pick41]')) {
    const href=chosen.closest('a').getAttribute('href')
    const card=Array.from(next.content.querySelectorAll('a')).find(a=>a.getAttribute('href')===href)
    if(card)card.querySelector('img')?.replaceWith(chosen.cloneNode(false))
   }
   const attrs=new Map(Array.from(strip.querySelectorAll('img[srcset]'),im=>[im.getAttribute('src'),im]))
   for(const im of next.content.querySelectorAll('img')){
    const prior=attrs.get(im.getAttribute('src'))
    if(prior)for(const attr of ['sizes','srcset','width','height'])if(prior.hasAttribute(attr))im.setAttribute(attr,prior.getAttribute(attr))
   }
   strip.replaceChildren(next.content)
  }
 reasonsBar();updateArrows();document.querySelectorAll('#topTabs button').forEach((el,j)=>el.setAttribute('aria-pressed',String(j===0)))
}
sync()
window.addEventListener('pageshow',()=>{cart=getcart();fav=new Set(get('ps-heart-v5',[]));sync()})

if(!$('#kits')){const up=$('.bottom a:last-child');up.href=location.pathname+'#top'}
const deep=new URLSearchParams(location.search),requestedItem=deep.get('item'),requestedKit=packs.findIndex((p,i)=>p[8]+'/'+p[9]===deep.get('kit'))
if($('#kits') && (reasons.some(([k])=>k===deep.get('occasion'))||deep.get('occasion')==='any')){
 const g=Number(deep.get('guests'));renderPacks(deep.get('occasion'),Number.isInteger(g)&&g>0&&g<=100000?String(g):'',true)
}
if(Object.hasOwn(db,requestedItem))location.replace(new URL(itemHref(requestedItem),document.baseURI))

else if(requestedKit>=0)document.addEventListener('DOMContentLoaded',()=>stack(()=>kit(requestedKit)),{once:true})
if(deep.has('item')||deep.has('kit'))modal.addEventListener('close',()=>{deep.delete('item');deep.delete('kit');history.replaceState(null,'',location.pathname+(deep.size?'?'+deep:'')+location.hash)},{once:true})

;(function(){
 const chosen=new URLSearchParams(location.search).get('search')
 if(chosen==='plain'||chosen==='frame')document.documentElement.dataset.search=chosen
 if(document.getElementById('mainSearch')&&window.parent!==window){
   window.addEventListener('message',e=>{
    if(e.origin!==location.origin||e.source!==window.parent||!['plain','frame'].includes(e.data?.search22))return
    document.documentElement.dataset.search=e.data.search22
   })
 }
})()

  function confirmClear(button) {
    const prompt = document.createElement('dialog')
    prompt.className = 'cartPrompt33'
    prompt.setAttribute('role', 'alertdialog')
    prompt.setAttribute('aria-labelledby', 'cartQuestion33')
    prompt.setAttribute('aria-describedby', 'cartCount33')
    prompt.innerHTML = `
      <h2 id="cartQuestion33">Очистить корзину?</h2>
      <p id="cartCount33">Удалить ${word(cart.length, 'позицию', 'позиции', 'позиций')} из корзины?</p>
      <div>
        <button type="button" class="btn soft" autofocus>Отмена</button>
        <button type="button" class="btn ink">Очистить</button>
      </div>`
    // The prompt belongs to this render only. A change in another tab replaces it.
    button.closest('.sheet').append(prompt)
    prompt.addEventListener('close', () => prompt.remove(), {once: true})
    prompt.onclick = e => { if (e.target === prompt) prompt.close() }
    prompt.querySelector('.soft').onclick = () => prompt.close()
    prompt.querySelector('.ink').onclick = () => {
      prompt.close()
      cart.length = 0
      save('prokat-smeta', cart)
      toast.classList.remove('visible')
      refreshCart() // show() also synchronises the header and product controls.
      modal.querySelector('[data-act="build"]').focus({preventScroll: true})
    }
    prompt.showModal()
  }

  function renderClear() {
    const close = modal.querySelector('.panelHead [data-act="close"]')
    if (!close || !modal.querySelector('.cartLines') || modal.querySelector('.cartClear33')) return
    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'soft cartClear33'
    button.innerHTML = I('bin') + 'Очистить корзину'
    button.setAttribute('aria-haspopup', 'dialog')
    button.onclick = () => confirmClear(button)
    close.before(button)
  }


/* delivery37 start */
;(()=>{
const norm=v=>String(v||'').normalize('NFKC').toLowerCase().replaceAll('ё','е').replace(/[^а-яa-z0-9]/g,'').replace(/нахабин[ао]/g,'нахабино')
const chars=Object.fromEntries([...'абвгдежзийклмнопрстуфхцчшщъыьэюя'].map((c,i)=>[c,'a b v g d e zh z i i k l m n o p r s t u f h ts ch sh shch - y - e yu ya'.split(' ')[i]]))
const fold=s=>norm(s).replace(/[а-я]/g,c=>chars[c]).replaceAll('-','').replace(/club|klub/g,'klab').replace(/moscow/g,'moskva').replace(/kh/g,'h')
const club='Iksha River Club'
const fmtKm37=n=>Number(n).toLocaleString('ru-RU')
function distance(r){
 return r[4]==null?'Уточните зону и маршрут':r[4]===0?'В пределах МКАД':'Около '+fmtKm37(r[4])+' км от МКАД по прямой'
}
function index(rows){
 const data=rows.map(r=>[r,norm(r[0]),fold(r[0]),norm(r[1]),fold([r[1],r[5],r[6]].join(' '))])
 return term=>{
  const raw=norm(term),q=fold(term),parts=term.split(/[^а-яА-ЯёЁa-zA-Z0-9]+/).map(fold).filter(Boolean)
  const similar=['x','h','iks'].some(p=>q.startsWith(p+'r')&&['riverklab','riverclub','riverklub'].some(w=>(p+w).startsWith(q)))
  if(!raw||!q)return []
  const hits=[]
  for(const [r,a,f,b,g] of data){
   let score=a===raw?0:f===q?1:similar&&r[0]===club?2:similar&&f.includes('riverklab')?3:a.startsWith(raw)?4:f.startsWith(q)?5:a.includes(raw)?6:f.includes(q)?7:b.startsWith(raw)?8:b.includes(raw)?9:g.includes(q)?10:parts.length>1&&parts.every(p=>f.includes(p)||g.includes(p))?11:12
   if(score<12)hits.push([score,r])
  }
  return hits.sort((x,y)=>x[0]-y[0]).slice(0,40).map(x=>x[1])
 }
}
function label(r){return (r[0]===club?'Икша Ривер Клаб · ':'')+r[0]}
window.places37={norm,index,distance,label}
if(typeof refreshCart!=='function'||typeof orderText!=='function')return
let lookup,loading
function load(){
 if(!loading)loading=(fetch(new URL('venues.json?v=105hall',document.baseURI)).then(r=>r.json()).then(rows=>rows.map(r=>[r[1],r[15]||r[5],r[14]?.[0],r[14]?.[1],r[14]?.[3],r[8],r[7]]))).then(rows=>lookup=index(rows)).catch(()=>{loading=null})
 return loading
}
const rates=[['Грузовая',8000,75],['С гидробортом',30000,150],['Фура до 10 т',45000,200],['Фура от 10 до 15 т',50000,225]]
const initial=()=>({open:false,address:'',zone:'city',km:'',vehicle:'auto',approx:'',picked:''})
let state=initial()
function calculate(){
 const n=cart.reduce((a,r)=>a+r.qty,0)
 const unknown=someQuote24()||cart.some(r=>!db[r.id]),print=cart.some(r=>r.brand)
 const light=cart.every(r=>/^(Стулья|Столы банкетные и фуршетные|Посуда и приборы|Текстиль|Пуфы)/i.test(db[r.id]?.[6]||'')||/^Подушка на стул/.test(r.name))
 const auto=state.vehicle==='auto',v=auto?(light&&!unknown?0:null):Number(state.vehicle)
 const [car,base,rate]=rates[v]||['Машину уточнит менеджер']
 const km=state.zone==='far'?Number(state.km):0
 const incomplete=state.zone==='ask'||state.zone==='far'&&(!Number.isSafeInteger(km*10)||km<0.1)
 const cost=total(),free=cost>=350000
 const fee=incomplete||km>200?null:free?0:v===null?null:base+km*rate
 const final=fee===null||unknown?'Отдельный расчёт':'от '+price(cost+fee)+(print?' + печать':'')
 const math=incomplete?'Уточните зону и километры от МКАД.':km>200?'Свыше 200 км нужен отдельный расчёт.':free?'Аренда от 350 000 ₽.':v===null?'Можно выбрать машину и сравнить тарифы.':price(base)+(km?' + '+fmtKm37(km)+' км × '+price(rate)+'/км':' в пределах МКАД')
 const why=auto?(v===null?'Для этого состава нужны размеры груза и условия погрузки.':'Для мебели и сервировки выбрали базовый грузовой тариф. Менеджер проверит, поместится ли заказ в одну машину.'):'Вы выбрали машину вручную. Вместимость уточнит менеджер.'
 const route=state.zone==='ask'?'Зона не выбрана':state.zone==='far'?incomplete?'За МКАД, километраж уточнить':fmtKm37(km)+' км от МКАД'+(state.approx==='line'?' по прямой':' по дороге'):'В пределах МКАД'
 const delivery=fee===null?'Отдельный расчёт':fee===0?'Бесплатно':price(fee)
 return {n,why,car,route,delivery,final,math,unknown,print}
}
function summary(){
 if(!state.open||!cart.length||staffOnly98()||!modal.open||!modal.querySelector('.cartLines'))return ''
 const r=calculate()
 return ['Предварительная доставка · '+r.car,state.address,r.route+' · '+r.delivery,'Аренда с доставкой · '+r.final,'Монтаж, подъём и точный маршрут уточнить.'].filter(Boolean).join('\n')
}
window.cartDelivery37=summary
window.drawFreight37=function(){
 if(!cart.length||staffOnly98()){state=initial();return}
 const note=modal.querySelector('.receipt19 > p')
 if(!note)return
 const wrap=document.createElement('details')
 wrap.className='freight37';wrap.open=state.open
 note.after(wrap);note.hidden=state.open
 wrap.innerHTML='<summary>Рассчитать доставку</summary><div class="grid37"><label class="address37">Площадка или адрес<input type="text" maxlength="400" placeholder="Например, Икша Ривер Клаб" autocomplete="off" role="combobox" aria-controls="cartPlaces37" aria-expanded="false"><span id="cartPlaces37" role="listbox" aria-label="Подходящие площадки" hidden></span></label><small class="info37"></small><label>Зона доставки<select name="region37"><option value="city">В пределах МКАД</option><option value="far">За МКАД</option><option value="ask">Уточнить зону</option></select></label><label>От МКАД, км<input type="number" step="0.1" min="0.1" inputmode="decimal" name="km37" placeholder="Пробег по дороге"></label><label class="type37">Машина<select name="car37"><option value="auto">Подобрать по корзине</option>'+rates.map(([v],i)=>'<option value="'+i+'">'+v+'</option>').join('')+'</select></label><div class="cost37" role="status"></div></div>'
 const find=s=>wrap.querySelector(s),field=find('.address37 input'),results=find('#cartPlaces37'),zone=find('[name=region37]'),km=find('[name=km37]'),type=find('[name=car37]'),info=find('.info37')
 field.value=state.address;km.value=state.km;zone.value=state.zone;type.value=state.vehicle
 let matches=[],active=-1
 function update(){
  const r=calculate()
  km.disabled=state.zone!=='far'
  info.textContent=state.picked?state.picked+' · '+r.route:state.address?'Проверьте зону и укажите пробег по дороге.':'Сумму пересчитаем при изменении корзины.'
  find('.cost37').innerHTML='<b>'+r.car+' · Всего в заказе '+r.n+' ед.</b><small>'+r.why+'</small><div>Доставка <b>'+r.delivery+'</b></div><small>'+r.math+'</small><div>Аренда с доставкой <b>'+r.final+'</b></div><small>Предварительно. Маршрут, подъём и монтаж согласуем отдельно.'+(r.unknown?' В корзине есть позиции без цены.':'')+'</small>'
 }
 function close(){results.hidden=true;field.setAttribute('aria-expanded','false');field.removeAttribute('aria-activedescendant');active=-1}
 function pick(r){
  if(!r)return
  field.value=state.address=r[0]+', '+r[1]
  state.picked=r[1];state.km=km.value=r[4]||'';state.zone=zone.value=r[4]==null?'ask':r[4]?'far':'city'
  state.approx=r[7]||'line';close();update()
 }
 async function search(){
  if(!norm(field.value).length||state.picked)return close()
  if(!lookup){info.textContent='Ищем площадки…';await load()}
  if(!wrap.isConnected||document.activeElement!==field||state.picked||!norm(field.value).length)return
  if(!lookup){info.textContent='Список недоступен. Укажите адрес и зону вручную.';return close()}
  matches=lookup(field.value);active=-1
  if(!matches.length){results.replaceChildren();info.textContent='Совпадений нет. Укажите адрес и зону вручную.';return close()}
  results.innerHTML=matches.map((r,i)=>'<button role="option" aria-selected="false" type="button" id="cartOpt37-'+i+'" data-i="'+i+'">'+safe(label(r))+'<small>'+safe(r[1])+' · '+safe(distance(r))+'</small></button>').join('')
  results.hidden=false;results.scrollTop=0;field.setAttribute('aria-expanded','true')
 }
 field.onfocus=search
 field.oninput=()=>{
  if(state.picked){state.picked=state.approx='';state.km=km.value=''}
  state.zone=zone.value=field.value.trim()?'ask':'city'
  state.address=field.value.trim();update();search()
 }
 field.onkeydown=e=>{
  if(results.hidden)return
  if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close()}
  if(e.key==='Enter'){e.preventDefault();pick(matches[Math.max(0,active)])}
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){
   e.preventDefault();active=active<0?(e.key==='ArrowUp'?matches.length-1:0):(active+(e.key==='ArrowDown'?1:-1)+matches.length)%matches.length
   Array.from(results.children).forEach((el,i)=>el.setAttribute('aria-selected',String(i===active)))
   const b=results.children[active];field.setAttribute('aria-activedescendant',b.id)
   if(b.offsetTop<results.scrollTop)results.scrollTop=b.offsetTop
   else if(b.offsetTop+b.offsetHeight>results.scrollTop+results.clientHeight)results.scrollTop=b.offsetTop+b.offsetHeight-results.clientHeight
  }
  if(e.key==='Tab')close()
 }
 results.onmousedown=e=>e.preventDefault()
 results.onclick=e=>{const b=e.target.closest('button');if(b)pick(matches[b.dataset.i])}
 field.onblur=e=>{if(!results.contains(e.relatedTarget))close()}
 zone.onchange=()=>{state.zone=zone.value;state.approx='';state.km=km.value='';update()}
 km.oninput=()=>{state.km=km.value;state.approx='';update()}
 type.onchange=()=>{state.vehicle=type.value;update()}
 wrap.ontoggle=()=>{state.open=wrap.open;note.hidden=state.open;if(state.open)load();update()}
 update()
}
})()
/* delivery37 end */

;(()=>{
 'use strict'
 const q=s=>document.querySelector(s), seen='ps-invite225-seen', mute='ps-invite225-until', state='ps-invite225'
 const read=(k,local=false)=>{try{return (local?localStorage:sessionStorage).getItem(k)}catch{return null}}
 const save=(k,v,local=false)=>{try{(local?localStorage:sessionStorage).setItem(k,v)}catch{}}
 const blocked=()=>read(seen)||Number(read(mute,true))>Date.now()
 const snooze=days=>{save(seen,'1');if(days)save(mute,String(Math.max(Number(read(mute,true))||0,Date.now()+days*86400000)),true)}
 let card,clock,avoid=false
 function dismiss(days=0){
  snooze(days)
  clearInterval(clock)
  card?.remove()
  card=null
  document.body.classList.remove('hasInvite225')
 }
 // A draft is not proof of delivery. Keep contact attempts quiet without reporting a sale.
 document.addEventListener('click',e=>{
  if(e.target.closest('#invite225 a')){setTimeout(()=>dismiss(),0);return}
  if(e.target.closest('.guide20 .open20,.channel,a[href^="tel:"],a[href^="https://t.me/"],a[href^="https://telegram.me/"],a[href^="https://max.ru/"]'))dismiss()
 },true)
 document.addEventListener('submit',e=>{if(e.target.matches('form.quickForm'))dismiss(30)},true)
 if(blocked()||!q('main .seatDetail,main .goodsGrid,main #goods17')||!q('.guide20 .open20'))return
 let data
 try{data=JSON.parse(read(state))}catch{}
 if(!data||!Array.isArray(data.views))data={views:[],filters:0,ms:0}
 const id=q('main .seatDetail')?.dataset.key
 if(id&&!data.views.includes(id)&&data.views.length<2)data.views.push(id)
 const persist=()=>save(state,JSON.stringify(data))
 persist()
 let last=performance.now(),tick=last,down=false
 const hold=()=>{last=performance.now();avoid=false}
 function busy(){
  return document.hidden||down||q('dialog[open],.guide20 .open20[aria-expanded=true],#filters138.expanded,#filterToggle138[aria-expanded=true],.hamburger[aria-expanded=true],[aria-modal=true]:not([hidden]):not(dialog)')||
   document.activeElement?.matches('input,textarea,select,[contenteditable=true]')||
   (window.visualViewport&&window.visualViewport.height<innerHeight*.8)||
   [...document.querySelectorAll('form.quickForm')].some(el=>{const r=el.getBoundingClientRect();return r.height&&r.top<innerHeight&&r.bottom>0})
 }
 function changed(){data.filters=Math.min(2,data.filters+1);persist();hold()}
 document.addEventListener('click',e=>{
  if(e.target.closest('[data-filter17]:not([aria-pressed=true]),[data-filter]:not([aria-pressed=true])'))changed()
 },true)
 document.addEventListener('change',e=>{if(e.target.matches('#filters138 input,#filters138 select,#sort17'))changed()})
 addEventListener('pointerdown',()=>{down=true;hold()},{passive:true})
 for(const event of ['pointerup','pointercancel','blur'])addEventListener(event,()=>{down=false;hold()},{passive:true})
 for(const event of ['scroll','resize','wheel','touchstart','input','keydown'])addEventListener(event,hold,{passive:true,capture:true})
 document.addEventListener('visibilitychange',()=>{tick=performance.now();hold();persist()})
 addEventListener('pagehide',()=>{persist();if(card)dismiss()})
 addEventListener('pageshow',e=>{if(e.persisted){try{data=JSON.parse(read(state))||data}catch{}tick=performance.now();hold()}})
 addEventListener('keydown',e=>{if(card&&e.key==='Escape')dismiss(14)})
 function overlaps(el){
  const r=el.getBoundingClientRect()
  for(const a of document.querySelectorAll('main button:not(.mainPhoto),main input,main select,main a.btn')){
   const b=a.getBoundingClientRect()
   if(b.height&&b.bottom>r.top&&b.top<r.bottom&&b.left<r.right&&b.right>r.left)return true
  }
  return false
 }
 function show(){
  const phone=q('header a.call39[href^="tel:"]'),chat=q('.guide20 .open20')
  if(!phone||!chat||typeof openLead20!=='function'||innerHeight<520)return
  const el=document.createElement('aside')
  el.id='invite225'
  el.setAttribute('aria-label','Помощь с заказом')
  el.innerHTML=`<style>
body.hasInvite225 .guide20{visibility:hidden!important;pointer-events:none}
#invite225{position:fixed;inset:auto max(16px,env(safe-area-inset-right)) max(16px,env(safe-area-inset-bottom)) auto;box-sizing:border-box;width:min(394px,calc(100vw - 32px));padding:16px;z-index:90;box-shadow:0 6px 32px #161b3130;border:1px solid #dfe5ec;border-radius:22px;background:#fff;color:#161b2e;font:500 16px/1.26 var(--face,sans-serif);text-align:left}
#invite225 .who225{display:grid;grid-template-columns:66px 1fr 44px;align-items:center;gap:10px}
#invite225 img{width:100%;height:auto;aspect-ratio:1;object-fit:cover;object-position:50% 20%;border-radius:50%;background:#dbf6f3}
#invite225 strong{display:block;font:800 19px/1.1 var(--face,sans-serif);margin:0 0 4px;letter-spacing:-.03em}
#invite225 .links225{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:12px}
#invite225 :is(a,button){box-sizing:border-box;cursor:pointer;display:flex;justify-content:center;align-items:center;text-align:center;min-height:44px;background:#daf5f2;color:#006560;border:none;border-radius:12px;padding:0;text-decoration:none;font:700 15px/1.12 var(--face,sans-serif)}
#invite225 .lead225{color:white;background:#171c30}
#invite225 .close225{width:44px;align-self:start;background:#f4f5f8;color:#171c30;font:400 27px/1 sans-serif;border-radius:50%}
#invite225 :is(a,button):focus-visible{outline:3px solid #006f68;outline-offset:2px}
@media(max-width:700px){
 #invite225{width:calc(100vw - 16px);right:8px;bottom:max(8px,env(safe-area-inset-bottom));padding:7px;font-size:14px;line-height:1.13}
 #invite225 .who225{grid-template-columns:44px 1fr 44px;gap:4px}
 #invite225 strong{font-size:16px;margin-bottom:2px}
 #invite225 .links225{margin-top:7px;gap:4px}
 #invite225 .links225 :is(a,button){font-size:14px}
}
</style><div class="who225"><img width="66" height="66" alt="" src="manager45.webp"><div><strong>Помочь с заказом?</strong>Созвонимся или спишемся. В рабочее время пришлём предложение за 20 минут.</div><button type="button" class="close225" aria-label="Закрыть приглашение">×</button></div><div class="links225"><a>Позвонить</a><button type="button" class="write225">Написать</button><button type="button" class="lead225">Заявка</button></div>`
  el.querySelector('a').href=phone.href
  el.querySelector('.close225').onclick=()=>dismiss(14)
  el.querySelector('.write225').onclick=()=>{dismiss();chat.click()}
  el.querySelector('.lead225').onclick=()=>{dismiss();openLead20()}
  document.body.append(el)
  if((innerWidth<=700&&el.offsetHeight>innerHeight*.25)||overlaps(el)){el.remove();avoid=true;return}
  card=el
  document.body.classList.add('hasInvite225')
  snooze(0)
 }
 clock=setInterval(()=>{
  const now=performance.now(),dt=now-tick
  tick=now
  if(card){if((busy()||overlaps(card))&&!card.matches(':focus-within')&&!down&&!document.hidden)dismiss();return}
  if(blocked()){clearInterval(clock);return}
  if(document.hidden)return
  data.ms+=Math.min(1200,dt)
  if(data.ms<45000||(data.views.length<2&&data.filters<2)||avoid||now-last<3000||busy())return
  show()
 },500)
})()

