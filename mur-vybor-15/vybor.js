'use strict';
const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const sections = ['oblako','zvuk','zastavka'];
const remembered = [1,1,1];
const sounds = [{"name": "Бархат", "wave": [2, 16, 19, 40, 46, 67, 83, 67, 91, 90, 100, 80, 78, 83, 91, 86, 75, 70, 63, 53, 48, 42, 35, 29, 23, 21, 17, 14, 11, 10, 9, 7, 6, 5, 5, 4, 3, 2, 2, 1, 1, 0, 0, 0, 0, 0]}, {"name": "Взмах", "wave": [1, 7, 11, 19, 24, 32, 42, 45, 55, 54, 67, 74, 72, 90, 89, 79, 92, 88, 100, 100, 76, 84, 58, 29, 29, 30, 17, 12, 11, 10, 9, 8, 6, 6, 5, 5, 4, 3, 2, 1, 1, 0, 0, 0, 0, 0]}, {"name": "Бахрома", "wave": [5, 12, 17, 35, 41, 24, 54, 99, 81, 74, 75, 100, 82, 79, 73, 71, 75, 77, 68, 75, 63, 54, 47, 39, 39, 36, 29, 24, 21, 21, 20, 16, 13, 11, 11, 11, 8, 6, 4, 3, 2, 1, 0, 0, 0, 0]}, {"name": "По Неве", "wave": [2, 23, 72, 89, 93, 87, 80, 74, 73, 67, 61, 72, 100, 77, 91, 87, 72, 67, 61, 55, 52, 45, 46, 38, 37, 30, 26, 24, 21, 19, 17, 15, 14, 12, 11, 10, 8, 7, 5, 4, 2, 1, 1, 0, 0, 0]}, {"name": "Ковёр-самолёт", "wave": [2, 13, 20, 26, 35, 40, 74, 80, 90, 70, 100, 91, 89, 94, 82, 89, 89, 75, 66, 79, 76, 59, 70, 52, 45, 52, 37, 35, 35, 27, 21, 26, 16, 17, 17, 12, 11, 10, 5, 5, 3, 1, 1, 0, 0, 0]}, {"name": "Подхват", "wave": [0, 3, 8, 15, 31, 40, 62, 64, 68, 44, 42, 35, 32, 39, 62, 61, 56, 97, 100, 95, 83, 76, 60, 51, 41, 40, 34, 30, 27, 24, 21, 19, 17, 15, 14, 12, 10, 8, 6, 4, 2, 1, 1, 0, 0, 0]}, {"name": "Ночной аккорд", "wave": [0, 1, 35, 84, 88, 88, 85, 98, 100, 80, 83, 83, 78, 70, 69, 60, 57, 53, 49, 42, 33, 36, 30, 29, 25, 20, 19, 20, 16, 13, 13, 11, 9, 9, 9, 8, 6, 5, 3, 2, 2, 1, 0, 0, 0, 0]}, {"name": "Шёлк", "wave": [2, 10, 18, 33, 53, 73, 64, 86, 89, 90, 83, 100, 100, 96, 82, 86, 77, 61, 45, 42, 34, 31, 23, 15, 11, 6, 3, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]}, {"name": "Пуговка", "wave": [2, 13, 14, 21, 76, 86, 76, 62, 56, 53, 41, 43, 99, 100, 85, 80, 61, 56, 42, 36, 30, 25, 20, 16, 14, 11, 9, 7, 6, 5, 4, 3, 3, 2, 2, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0]}, {"name": "Молния", "wave": [2, 18, 22, 22, 45, 38, 48, 74, 58, 76, 81, 76, 78, 97, 100, 90, 89, 67, 59, 59, 55, 77, 84, 68, 54, 45, 37, 30, 24, 20, 16, 13, 10, 9, 7, 6, 4, 3, 2, 1, 1, 0, 0, 0, 0, 0]}, {"name": "Мягкие лапы", "wave": [1, 9, 21, 68, 100, 99, 92, 77, 64, 56, 49, 44, 42, 45, 61, 94, 97, 81, 66, 66, 44, 48, 32, 30, 28, 18, 20, 14, 13, 12, 8, 8, 7, 5, 5, 3, 3, 2, 1, 1, 1, 0, 0, 0, 0, 0]}, {"name": "Примерка", "wave": [1, 8, 25, 83, 100, 95, 79, 73, 74, 92, 95, 83, 64, 59, 90, 88, 69, 71, 58, 51, 41, 40, 27, 29, 21, 20, 17, 15, 11, 11, 9, 7, 7, 5, 5, 4, 3, 2, 2, 1, 1, 0, 0, 0, 0, 0]}];
const signs = [
  ['Ночной Питер. Летим куда хотим.\nА я по пути расскажу про город.', 'В чём летим?'],
  ['Заданий нет. Весь Питер наш!\nЗнаешь, зачем по ночам разводят мосты?', 'Что наденем?'],
  ['Сегодня без плана. Покажу тебе\nПитер ночью и расскажу пару баек.', 'Какой сегодня образ?'],
  ['Просто полетаем?\nУ ночного Питера\nстолько историй!', 'В чём выйдем в свет?']
];
const speech = $('#speech'), bubble = $('#bubble'), player = $('#player'), intro = $('#intro');
const numbers = $('#numbers'), modes = $('#modes'), types = $('#types');
let section = 0, n = 1, long = false, currentFrame = 0;
function frame(index) {
  currentFrame = index;
  all('picture').forEach((el,i)=>el.hidden = i!==index);
}
function mark(items, index, attr='aria-current') {
  [...items].forEach((el,i)=>el.setAttribute(attr, String(index===i)));
}
const styles = [
  ['#fff9dc','#191432',4.7,'M52 136 C-16 100 -1 39 78 20 C152 -2 328 1 374 50 C429 110 359 168 248 171 Q160 176 100 158'],
  ['#fffdf7','#1e1642',4.3,'M52 136 C6 138 -5 93 26 75 C5 40 52 12 90 26 Q119 -6 165 14 Q202 -8 242 13 C284 -1 317 10 324 31 C369 19 398 52 379 77 C414 100 387 142 351 137 Q342 170 290 157 Q260 185 218 163 Q172 186 145 162 Q119 176 100 158'],
  ['#fffbed','#23172b',3.3,'M52 136 Q18 132 24 109 L16 114 Q23 35 93 28 L73 24 Q169 4 256 16 Q339 7 379 24 L369 28 Q400 50 372 104 L385 100 Q367 146 265 151 L291 154 Q196 172 100 158'],
  ['#ffdc39','#1a102a',4.2,'M52 136 L5 146 36 113 2 96 35 78 8 40 62 48 50 9 108 28 136 2 177 21 220 1 241 19 305 4 299 26 370 13 351 49 397 39 369 80 399 105 364 113 385 145 334 138 329 168 285 147 245 177 221 158 166 179 163 160 113 174 100 158'],
  ['#ffd9e6','#351533',4.1,'M52 136 C-16 76 9 4 109 7 Q156 7 199 36 Q237 6 293 8 C402 13 432 117 296 151 Q239 163 199 178 Q167 165 100 158'],
  ['#c8f4ff','#191538',4,'M52 136 Q9 147 33 117 Q-5 110 28 88 Q-6 75 40 62 Q9 36 68 39 Q51 9 113 26 Q120 1 161 18 Q191 -6 218 16 Q261 -5 268 20 Q327 3 312 29 Q368 14 352 43 Q406 45 371 68 Q418 81 375 99 Q415 121 363 123 Q384 155 334 141 Q345 170 294 154 Q277 183 248 162 Q212 190 185 162 Q151 184 142 159 Q115 177 100 158'],
  ['#16133c','#9efaff',3.2,'M52 136 Q8 102 42 58 L47 3 Q48 -3 56 1 L113 32 Q185 16 284 32 L346 2 Q353 -2 354 4 L359 57 Q414 133 301 158 Q207 183 100 158']
];
const accents = [
  'M364 26l12 -13 M379 38l18 -6 M348 18l4 -12',
  'M12 46q4 -16 23 -23 M365 153q14 -1 21 -11',
  'M12 105Q22 28 102 22 M119 13Q260 5 306 10 M375 18Q413 41 381 94 M123 166Q221 175 291 158 M324 149Q365 141 386 114',
  'M11 16l17 12M375 158l17 12M383 18l10 -10',
  'M359 19 C341 1 369 -4 370 9 C381 -5 405 9 366 27Z M370 132l14 5M361 141l7 9',
  'M6 55l-4 -7 M376 143l13 6 M349 17l6 -6',
  'M33 94L4 87 M33 104L3 108 M368 94L396 87 M368 104L398 109 M74 28L59 19L57 37 M329 28L343 19L344 37'
];
const tiny = matchMedia('(max-aspect-ratio:4/5)');
const reduce = matchMedia('(prefers-reduced-motion:reduce)');
function say(animate=true) {
  const w=innerWidth,h=innerHeight,phone=tiny.matches;
  const scale = phone? Math.max(w/390,h/844) : Math.max(w/1440,h/900);
  const tipX = w/2+(phone?53:-164)*scale;
  const tipY = h/2+(phone?-18:-82)*scale;
  const left = phone ? 0 : tipX + Math.min(w*.06,95);
  const width = phone ? Math.min(w*(long?.952:.78),460) :
    Math.min(w-left-24, (long?565:402)*Math.min(1.22,scale));
  const height=phone ? (long?Math.min(h*.204,184):Math.min(h*.156,150)) :
    Math.max(width*.45,long?218:150);
  const x=phone?(w-width)/2:left;
  const y=phone?Math.max($('header').getBoundingClientRect().bottom+8, h*.314-height-12):
    Math.max($('header').getBoundingClientRect().bottom+22,tipY-height*.93);
  const X=(tipX-x)*400/width,Y=(tipY-y)*180/height;
  const [fill,ink,stroke,outline]=styles[n-1];
  const ex=phone?400-X:X;
  let tail;
  if(phone) {
    const outer=long?18:-4;
    tail=' C '+outer+' 202 '+(outer-3)+' '+(Y-9)+' '+ex+' '+Y+' C '+(outer-14)+' '+(Y+8)+' '+(outer-18)+' 201 52 136Z';
  } else {
    tail=' Q 48 '+(Y+10)+' '+ex+' '+Y+' Q 12 '+(Y-9)+' 52 136Z';
  }
  if(n===4 && phone) tail=' L40 219 57 215 Q 12 '+(Y-28)+' '+ex+' '+Y+' Q -3 '+(Y-5)+' 23 238 L 1 245 52 136Z';
  if(n===4 && !phone) tail=' L42 176 52 157 '+ex+' '+Y+' 24 147 52 136Z';
  const inkWidth=stroke*(phone?1.05:.89);
  const path=outline+tail;
  const svg=$('#bubble svg');
  svg.innerHTML='<g transform="'+(phone?'translate(400 0) scale(-1 1)':'')+'">'+
    (n===4?'<path transform="translate(4 5)" fill="#f35c59" stroke="'+ink+'" stroke-width="3" d="'+path+'"/>':'')+
    '<path d="'+path+'" fill="'+fill+'" stroke="'+ink+'" stroke-width="'+inkWidth+'"/>'+
    '<path d="'+accents[n-1]+'" fill="none" stroke="'+(n===7?'#fff6a7':n===3?ink:fill)+'" stroke-width="'+(n===3?2.4:4.5)+'"/></g>';
  bubble.dataset.style=n;
  bubble.classList.toggle('long',long);
  Object.assign(bubble.style,{left:x+'px',top:y+'px',width:width+'px',height:height+'px'});
  bubble.style.setProperty('--x',tipX-x+'px');
  bubble.style.setProperty('--y',tipY-y+'px');
  bubble.style.setProperty('--size',Math.max(18,Math.min(30,width*.047))+'px');
  $('#bubble p').textContent=long?'Вот где пригодился бы мой ковёр! Замок со всех сторон окружали реки и каналы.':'Усы целы?';
  mark(modes.children,long?1:0,'aria-pressed');
  if(animate&&!reduce.matches) {
    bubble.getAnimations().forEach(a=>a.cancel());
    bubble.animate([{transform:'scale(.48) rotate(-5deg)',opacity:0},{transform:'scale(1.035) rotate(1deg)',opacity:1,offset:.71},{transform:'scale(1)',opacity:1}],{duration:290,easing:'ease-out'});
  }
}
const play=$('#play'), wave=$('#wave');
const clips=sounds.map((sound,i)=>{
  const clip=new Audio('zvuk/'+(i+1)+'.wav');
  clip.preload='auto';
  return clip;
});
function loadSound() {
  const sound=sounds[n-1];
  $('#player h1').textContent=sound.name;
  wave.classList.remove('playing');
  wave.replaceChildren(...sound.wave.map((v,i)=>{
    const bar=document.createElement('i');
    bar.style.height=v+'%';
    bar.style.setProperty('--delay',i*8+'ms');
    return bar;
  }));
  mark(types.children,n>7?1:0);
  types.children[n>7?1:0].href='#zvuk-'+n;
  $('#warning').hidden=true;
}
let active=null;
function listen() {
  if(active && !active.ended && !active.paused) return;
  active=clips[n-1];
  active.currentTime=0;
  active.play().catch(e=>{if(e.name!=='AbortError')$('#warning').hidden=false});
  frame(currentFrame?0:n>7?2:1);
  wave.classList.remove('playing');
  void wave.offsetWidth;
  wave.classList.add('playing');
}
play.onclick=listen;
function fitting(open) {
  $('#sign').hidden=$('#fit').hidden=open;
  $('#fitting').hidden=!open;
  frame(0);
  mark($('#fitting .pair').children,0,'aria-pressed');
}
$('#fit').onclick=()=>fitting(true);
$('#return').onclick=()=>fitting(false);
all('#fitting .pair button').forEach((button,i)=>button.onclick=()=>{
  frame(i?2:0);mark(button.parentNode.children,i,'aria-pressed');
});
function route() {
  const match=/^#(oblako|zvuk|zastavka)-(\d+)$/.exec(location.hash);
  section=match?sections.indexOf(match[1]):0;
  n=Number(match?.[2])||1;
  if(n>[7,12,4][section])n=1;
  remembered[section]=n;
  all('header a').forEach((a,i)=>a.href='#'+sections[i]+'-'+remembered[i]);
  mark($('header nav').children,section);
  modes.hidden=speech.hidden=section!==0;
  player.hidden=types.hidden=section!==1;
  intro.hidden=section!==2;
  const start=section===1&&n>7?8:1;
  const count=section===2?4:start===8?5:7;
  const previous=document.activeElement?.closest('#numbers');
  numbers.replaceChildren(...Array.from({length:count},(_,i)=>{
    const link=document.createElement('a');
    link.href='#'+sections[section]+'-'+(start+i);
    link.textContent=start+i;
    link.setAttribute('aria-label','Вариант '+(start+i));
    if(n===start+i)link.setAttribute('aria-current','true');
    return link;
  }));
  if(previous)numbers.querySelector('[aria-current]').focus({preventScroll:true});
  frame(0);
  if(!section)say();
  else if(section===1)loadSound();
  else {
    intro.dataset.style=n;
    $('#sign p').textContent=signs[n-1][0];
    $('#fit span').textContent=$('#fitting h1').textContent=signs[n-1][1];
    fitting(false);
  }
}
all('#modes button').forEach((button,i)=>button.onclick=()=>{long=!!i;say()});
addEventListener('hashchange',route);
addEventListener('resize',()=>{if(!section)say(false)});
addEventListener('keydown',event=>{
  if(event.altKey||event.metaKey||event.ctrlKey)return;
  if(event.key==='Escape'&&section===2)fitting(false);
  if(event.key!=='ArrowLeft'&&event.key!=='ArrowRight')return;
  const links=[...numbers.children],i=links.findIndex(a=>a.hasAttribute('aria-current'));
  links[(i+links.length+(event.key==='ArrowLeft'?-1:1))%links.length].click();
});
route();
