'use strict';
const $=s=>document.querySelector(s);
const all=s=>[...document.querySelectorAll(s)];
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
const pop=el=>{
  if(reduced.matches)return;
  el.classList.remove('react');
  void el.offsetWidth;
  el.classList.add('react');
};
// Контур, акцент, цвета и пропорции реплик из v15-vybor/vybor.js, styles[0] и accents[0].
const arc='M52 136 C-16 100 -1 39 78 20 C152 -2 328 1 374 50 C429 110 359 168 248 171 Q160 176 100 158';
const accent='M364 26l12 -13 M379 38l18 -6 M348 18l4 -12';
all('.say').forEach(el=>{
  const span=el.querySelector('span')||document.createElement('span');
  if(!span.parentElement){span.innerHTML=el.innerHTML;el.replaceChildren(span)}
  const tail=el.closest('.maria')?' Q 48 173 3 164 Q 12 154 52 136Z':el.closest('.question')?' Q 48 184 4 179 Q 12 164 52 136Z':' Q 48 195 -24 185 Q 12 176 52 136Z';
  el.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" viewBox="0 0 400 180" preserveAspectRatio="none"><path d="'+arc+tail+'" fill="#fff9dc" stroke="#191432" stroke-width="4.183"/><path d="'+accent+'" fill="none" stroke="#fff9dc" stroke-width="4.5" stroke-linecap="round"/></svg>');
});
const about=$('#comic'),food=$('#food'),detail=$('#detail'),order=$('#order');
function showPage(event){
  const isFood=location.hash==='#2';
  for(const box of [order,detail])if(box.open)box.close();
  document.body.classList.toggle('night',isFood);
  about.hidden=isFood;food.hidden=!isFood;
  document.title=(isFood?'Поддержать проект':'О проекте')+' | Мур. Питер';
  $('meta[name="theme-color"]').content=isFood?'#130f43':'#ffcb2d';
  if(event)(isFood?$('#support'):$('#about')).focus({preventScroll:true});
  window.scrollTo(0,0);
}
addEventListener('hashchange',showPage);
showPage();
const amounts=all('.sums button'),own=$('#own'),field=$('#own input'),menu=$('#menu');
const replies=[
 ['На корюшку!<br>И хвостик.',0,'в жёлтых очках','Корюшка на одного. Хвостик заверните, я в полёт.'],
 ['Две рыбки.<br>Обе мне?',1,'в очках с сердечками','Две корюшки. Одну съем сейчас, вторую тоже сейчас.'],
 ['Беру столик<br>у окна!',5,'во фраке','Судак на пару. Пара у нас уже есть!'],
 ['Официант!<br>Всю Неву!',3,'в треуголке','Вся корюшка Невы. И миску побольше, пожалуйста.'],
 ['Считаю лапами.<br>Поможешь?',2,'в ушанке','Улов дня на двоих. Делим по-честному. Тебе вид на Неву, мне рыбу.']
];
let current=-1;
function update(){
  const custom=field.value.replace(/[\s₽]/g,'');
  const good=/^\d+$/.test(custom)&&Number(custom)>0;
  const amount=current===4?(good?+custom:0):[49,99,299,1000][current];
  menu.textContent=amount?'Что в меню за '+amount.toLocaleString('ru-RU')+' руб.?':'Что в меню?';
  field.setAttribute('aria-invalid',String(!!custom&&!good));
  menu.disabled=current===4&&!good;
}
amounts.forEach((b,i)=>b.addEventListener('click',()=>{
  current=i;
  amounts.forEach((option,j)=>option.setAttribute('aria-pressed',String(j===i)));
  own.hidden=i!==4;
  amounts[4].setAttribute('aria-expanded',String(!own.hidden));
  const [line,look,name]=replies[i];
  $('#remark span').innerHTML=line;
  $('#mood').src='img/look'+look+'.webp';
  $('#mood').alt='Барсик '+name;
  pop($('#mood'));pop($('#remark'));
  update();
  if(!own.hidden)field.focus();
}));
field.addEventListener('input',()=>{
  field.value=field.value.replace(/[^0-9]/g,'').replace(/^0+(?=\d)/,'');
  update();
});
field.addEventListener('keydown',e=>{if(e.key==='Enter')menu.click()});
menu.onclick=()=>{
  $('#dish').textContent=current<0?'На первое корюшка, на второе корюшка. Десерт угадаешь?':replies[current][3];
  order.showModal();
};
$('#back').onclick=()=>order.close();
const stickers=all('.stickers button');
let position=0;
function display(i){
  position=(i+stickers.length)%stickers.length;
  const item=stickers[position],img=item.querySelector('img');
  $('#where').textContent=item.dataset.place;
  $('.large img').src=img.getAttribute('src');$('.large img').alt=img.alt;
  $('.large span').textContent=item.querySelector('span').textContent;
  pop($('.large'));
}
stickers.forEach((button,i)=>button.onclick=()=>{display(i);detail.showModal()});
$('#prev').onclick=()=>display(position-1);
$('#next').onclick=()=>display(position+1);
for(const box of [order,detail]){
  box.querySelector('.close').onclick=()=>box.close();
  box.addEventListener('click',e=>{
    if(e.target!==box)return;
    const r=box.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)box.close()
  });
}
document.addEventListener('keydown',e=>{
  if(detail.open){
    if(e.key==='ArrowRight')display(position+1);
    if(e.key==='ArrowLeft')display(position-1);
    return;
  }
  if(e.key==='Escape'&&!order.open&&!e.repeat){
    e.preventDefault();
    if(!food.hidden)location.hash='1';
    else $('#comic .close').click();
  }
});

if(window.parent!==window){
  all('[data-return]').forEach(link=>link.addEventListener('click',event=>{
    event.preventDefault();
    window.parent.postMessage('mur-close-about',location.origin);
  }));
}
