const $ = id => document.getElementById(id)
const groups = {
  matilda: ['Матильда', ['У окна Эрмитажа','В Георгиевском зале']],
  scena: ['История', ['Барсик везёт корюшку','В окне мелькнуло ушко','Рыбка для Матильды','Матильда замурлыкала','До завтра, Барсик!']],
  noch: ['Белая ночь', ['Жемчужный свет','Абрикосовое небо','После дождя']],
  stil: ['Стиль', ['Золото Невы','Рыжий рейс','Письмо из Питера']]
}
const descriptions = {
 'matilda-1':'Барсик протягивает белой Матильде блюдце с рыбкой у открытого окна Эрмитажа.',
 'matilda-2':'Матильда выбегает из-за колонны навстречу Барсику с рыбкой в зубах.',
 'scena-1':'Ковёр летит над Невой. Рядом с Барсиком на блюдце лежит корюшка.',
 'scena-2':'Из-за оконной рамы выглядывает белая кошка.',
 'scena-4':'Матильда прикрыла глаза и трётся щекой об очки Барсика.',
 'scena-5':'С подоконника Матильда провожает Барсика. Он оборачивается над рекой.',
 'gorod':'Барсик пролетает над крышами у Мариинского дворца.',
 'polet':'Барсик на ковре летит к куполу Исаакиевского собора над ночными крышами.',
 'atlas':'Вид сверху на Неву и освещённые набережные Петербурга.'
}
const glyph = {left:'ea60',right:'ea61',down:'ea5f',map:'eae7',anchor:'eb76',paw:'eff9',feather:'ee8b',music:'eafc',go:'f2c8',pin:'f680',fish:'ef2b',back:'ea19',bank:'ebe2',moon:'eaf8',route:'eb17',ticket:'eb3d'}
const icon = id => '<i aria-hidden="true" data-glyph="&#x'+glyph[id]+';"></i>'
const tracks = ['Moon River','Питер Флоу','Тишина']
const places = [
  {label:'Эрмитаж', name:'В гости к Матильде', lead:'Эрмитаж', body:'У Матильды своё окно с видом на Неву. Захватим для неё корюшку?', x:65,y:29, to:'scena-1',cta:'К Матильде',icon:'fish'},
  {label:'Исаакиевский собор',name:'Исаакиевский собор',lead:'Над крышами',body:'У золотого купола свернём к Неве. У окна нас ждёт Матильда.',x:52,y:50,to:'stil',cta:'К собору',icon:'bank'},
  {label:'Дворцовый мост',name:'Дворцовый мост',lead:'Над Невой',body:'Створки уже поднялись. Барсик оглядывается на свет в окне.',x:52,y:32,to:'scena-5',cta:'К мосту',icon:'route'}
]
const palace={name:'Мариинский дворец',lead:'Исаакиевская площадь',body:'За дворцом свернём к Неве. Матильда уже ждёт у окна.',icon:'bank'}
const keys = Object.keys(groups)
let track=0, selected=0, mode='matilda', variant=1, map=false, cathedral=false
const count = k => groups[k][1].length
function href(group,n) {return '#'+(group==='stil'?(map?'karta':cathedral?'sobor':'stil'):group)+'-'+n}
function step(delta){
  const n = variant+delta
  if(n>0 && n<=count(mode))return href(mode,n)
  const next=keys[(keys.indexOf(mode)+delta+keys.length)%keys.length]
  return href(next,delta>0?1:count(next))
}
function nav(){
  const on=' aria-current="true"'
  $('sections').innerHTML=keys.map(k=>'<a href="'+href(k,k===mode?variant:1)+'"'+(mode===k?on:'')+'>'+groups[k][0]+'</a>').join('')
  const arrow=(dir,name)=>'<a class="arrow" aria-label="'+name+'" href="'+step(dir)+'">'+icon(dir>0?'right':'left')+'</a>'
  $('steps').innerHTML=arrow(-1,'Назад')+groups[mode][1].map((v,i)=>'<a href="'+href(mode,i+1)+'" aria-label="'+v+'"'+(variant===i+1?on:'')+'>'+(i+1)+'</a>').join('')+arrow(1,'Дальше')
}
function card(){
  const point=map?places[selected]:cathedral?places[1]:palace
  const link=map?(point.to==='stil'?'sobor-'+variant:point.to):'karta-'+variant
  const description=variant===3
    ? (point===palace?'Барсик, я открою окошко со стороны Невы. Жду тебя!':point===places[0]?'Узнаешь моё окно по огоньку. И не забудь корюшку!':point.body)
    : point.body
  const from=variant===3 && (point===palace || point===places[0])?'<span class="signed">Матильда</span>':''
  const next=variant===2 && !map?'<div class="trip">'+icon('route')+'Дальше · Эрмитаж</div>':''
  $('place').innerHTML='<div class="overline">'+icon(point.icon)+point.lead+'</div><h2>'+point.name+'</h2><p>'+description+'</p>'+from+next+'<a class="cta" href="#'+link+'">'+(map?point.cta:'К Матильде')+icon('go')+'</a>'
  document.querySelectorAll('.marker').forEach((el,i)=>el.setAttribute('aria-pressed',selected===i))
}
function interfaceView(){
  const hud=$('hud')
  hud.className='s'+variant+(map?' viewmap':'')
  const brand='<div class="brand">'+icon(['anchor','paw','feather'][variant-1])+'Мур. Питер</div>'
  const action=map?'<a class="back" href="#stil-'+variant+'">'+icon('back')+'В полёт</a>':'<a class="cta" href="#karta-'+variant+'">'+icon('map')+'Места</a>'
  hud.innerHTML='<header>'+brand+'<div class="actions"><button id="track" class="control" aria-label="Подборка музыки" aria-expanded="false">'+icon('music')+'<span>'+tracks[track]+'</span>'+icon('down')+'</button>'+action+'</div><div class="soundmenu" hidden id="soundmenu">'+tracks.map((name,i)=>'<button aria-pressed="'+(i===track)+'">'+name+'</button>').join('')+'</div></header>'+
    (map?'<div class="mapplane">'+places.map((p,i)=>'<button class="marker m'+i+'" style="left:'+p.x+'%;top:'+p.y+'%"><span class="tag">'+p.label+'</span>'+icon('pin')+'</button>').join('')+'</div>':'')+'<article class="place" id="place" aria-live="polite"></article>'
  document.querySelectorAll('.marker').forEach((el,i)=>el.onclick=()=>{selected=i;card()})
  const menu=$('soundmenu'), button=$('track')
  function toggle(open){menu.hidden=!open;button.setAttribute('aria-expanded',open)}
  button.onclick=()=>toggle(menu.hidden)
  menu.querySelectorAll('button').forEach((el,i)=>el.onclick=()=>{
    track=i;button.querySelector('span').textContent=tracks[i];toggle(false)
    menu.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
    button.focus()
  })
  card()
}
function render(){
  const match=location.hash.match(/^#(matilda|scena|noch|stil|karta|sobor)-(\d)$/)
  map=match?.[1]==='karta'
  cathedral=match?.[1]==='sobor'
  mode=(map||cathedral)?'stil':(match?.[1]||'matilda')
  variant=Math.min(count(mode),Math.max(1,Number(match?.[2])||1))
  const id=mode+'-'+variant
  const frame=mode==='stil'?(map?'atlas':cathedral?'polet':'gorod'):id==='scena-3'?'matilda-1':id
  const title=groups[mode][1][variant-1]+(mode==='stil'?(map?' · Карта':cathedral?' · Исаакий':' · Полёт'):'')
  document.title=title+' | Мур. Питер'
  $('caption').textContent=title
  $('stage').className=mode+(map?' map':'')
  const portrait=['matilda-1','matilda-2','scena-1','scena-2','scena-4','scena-5','polet','gorod'].includes(frame)
  if(portrait)$('portrait').srcset='assets/'+frame+'-mobile.webp'
  else $('portrait').removeAttribute('srcset')
  $('art').src='assets/'+frame+'.webp'
  $('art').alt=descriptions[frame]||'Барсик на ковре над Петербургом в белую ночь. '+title+'.'
  $('stage').style.setProperty('--focus',({'scena-1':'44%','scena-4':'63%'})[frame]||'50%')
  $('hud').replaceChildren()
  if(mode==='stil'){selected=0;interfaceView()}else $('hud').className=''
  nav()
}
window.addEventListener('hashchange',render)
document.addEventListener('click',e=>{
  if($('soundmenu') && !e.target.closest('#track,.soundmenu')){
    $('soundmenu').hidden=true;$('track').setAttribute('aria-expanded','false')
  }
})
document.addEventListener('keydown',e=>{
  if(e.repeat)return
  if(e.metaKey||e.ctrlKey||e.altKey)return
  if(e.key==='ArrowRight'||e.key==='ArrowLeft')location.hash=step(e.key==='ArrowRight'?1:-1)
  if(e.key==='Escape' && $('soundmenu') && !$('soundmenu').hidden){$('soundmenu').hidden=true;$('track').setAttribute('aria-expanded','false');$('track').focus()}
  else if(e.key==='Escape'&&map)location.hash='stil-'+variant
})
let start
document.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true})
document.addEventListener('touchend',e=>{
  if(!start)return
  const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY
  if(Math.abs(dx)>65 && Math.abs(dx)>2*Math.abs(dy))location.hash=step(dx<0?1:-1)
  start=null
},{passive:true})
render()

