/* Блок «Тренажёр кросс-продаж»: два звонка, в каждом три верных ответа. Глобальных имён нет, сервера нет. */
(()=>{"use strict";
const R=document.getElementById("volki");if(!R)return;
const q=s=>R.querySelector(s),kart=v=>R.querySelector(`.vlk-sklad [data-v=${v}]`).src;
const mq=matchMedia("(prefers-reduced-motion:reduce)"),tiho=()=>mq.matches;

/* [картинка, название, фраза менеджера (первые три верны) или ответ клиента, ответ клиента на верное] */
const RAUNDY=[
 {zak:"shater",n:"Шатёр на свадьбу",start:["«Алло! Нужен шатёр на свадьбу.»","Предложите клиенту три вещи, которые пригодятся вместе с шатром."],
  v:[["stul","Стулья","Сразу посчитаю стулья на всех гостей?","Точно, гостям же надо сидеть!"],
     ["svet","Гирлянды","Стемнеет ещё до торта. Добавим гирлянды?","О, красиво. Беру!"],
     ["obogrev","Обогреватели","Вечером станет прохладно. Поставить обогреватели?","Про вечер я и не подумал. Беру!"],
     ["kolonka","Колонка","Музыку привезёт диджей."],
     ["generator","Генератор","Там рядом есть розетка."],
     ["dorozhka","Дорожка","Красиво, но мы по траве."],
     ["pled","Пледы","Пледы у нас свои."],
     ["veshalka","Вешалка","Летом все придут без пальто."]]},
 {zak:"stol",n:"Столы на юбилей",start:["«Здравствуйте! Столы на юбилей.»","Второй звонок. Что клиент забыл? Снова нужны три вещи."],
  v:[["skatert","Скатерти","Подобрать скатерти под цвет праздника?","Голые столы и правда не то. Беру!"],
     ["tarelki","Посуда","Привезти посуду вместе со столами, одной машиной?","Одной машиной? Давайте!"],
     ["bokaly","Бокалы","На тосты нужны бокалы. Добавить с запасом?","С запасом, гости шумные!"],
     ["chehol","Чехлы на стулья","Стулья в зале уже нарядные."],
     ["svet","Гирлянды","Мы в зале, света хватает."],
     ["podushka","Подушки","Это же юбилей, а не пижамная вечеринка."],
     ["veshalka","Вешалка","В зале есть гардероб."],
     ["generator","Генератор","Генератор в ресторан? Нет."]]}
];
const KRIK=["БЕРУ!","В ЗАКАЗ!","ДА!"],MIMO=["Не подошло","Мимо","Не сейчас"];
const E={pl:q(".vlk-pl"),m:q(".vlk-mesta"),r1:q(".vlk-r1"),r2:q(".vlk-r2"),rech:q(".vlk-rech"),ava:q(".vlk-ava img"),st:q("[role=status]"),dal:q(".vlk-dal"),och:q(".vlk-och b"),zh:[...R.querySelectorAll(".vlk-zh i")],
  t:q(".vlk-gm"),v:q(".vlk-gk"),ger:q(".vlk-geroi"),zak:q(".vlk-zak"),pan:q(".vlk-pan"),l:q(".vlk-luchi")};
const otkr=new Set();let r=0,ochki=0,ugad=0,nash=0,mimo=0,podr=0,gotov=false,nomer=0,vid=false,tm=[],zvonil=false;

const zanovo=(el,k)=>{el.classList.remove(k);void el.offsetWidth;el.classList.add(k)};
function govorit(kto,a,b=""){
  E.r1.textContent=a;E.r2.textContent=b;E.st.textContent=a+" "+b;E.ava.src=kart(kto);E.ava.parentNode.classList.toggle("vlk-avk",kto[0]==="k");
  E.t.classList.toggle("vlk-gov",kto[0]==="m");E.v.classList.toggle("vlk-gov",kto[0]==="k");zanovo(E.rech,"vlk-pop");
}
const mesto=(el,b)=>{const a=el.getBoundingClientRect(),c=R.getBoundingClientRect();return [a.left-c.left+a.width/2-b/2,a.top-c.top+a.height/2-b/2]};
function letit(src,ot,kuda){
  if(tiho())return;const i=new Image();i.src=src;i.alt="";i.className="vlk-let";R.append(i);
  const b=i.offsetWidth,[x,y]=mesto(ot,b),[X,Y]=mesto(kuda,b);
  i.animate([{transform:`translate(${x}px,${y}px)`},{transform:`translate(${(x+X)/2}px,${Math.min(y,Y)-90}px) rotate(200deg) scale(1.5)`,offset:.5},{transform:`translate(${X}px,${Y}px) rotate(360deg) scale(.6)`}],{duration:620,easing:"cubic-bezier(.4,0,.5,1)"}).finished.then(()=>i.remove(),()=>i.remove());
}
/* салют из самих стикеров */
function salyut(src,ot,n){
  if(tiho())return;
  for(let k=0;k<n;k++){const i=new Image();i.src=src[k%src.length];i.alt="";i.className="vlk-let";R.append(i);
    const [x,y]=mesto(ot,i.offsetWidth),a=k/n*6.283+Math.random()*.4,s=170+Math.random()*260,X=x+Math.cos(a)*s,Y=y+Math.sin(a)*s*.8,o=Math.random()*720-360;
    i.animate([{transform:`translate(${x}px,${y}px) scale(.2)`,opacity:1},{transform:`translate(${X}px,${Y}px) rotate(${o}deg)`,opacity:1,offset:.45},{transform:`translate(${X*1.02}px,${Y+320}px) rotate(${o*2}deg) scale(.8)`,opacity:0}],{duration:1500+Math.random()*500,easing:"cubic-bezier(.2,.7,.5,1)"}).finished.then(()=>i.remove(),()=>i.remove())}
}
function krik(t,u){
  if(tiho())return;const k=document.createElement("span");k.className="vlk-krik";k.textContent=t;k.setAttribute("aria-hidden","true");R.append(k);
  const c=R.getBoundingClientRect(),a=u.getBoundingClientRect(),w=k.offsetWidth,x=Math.max(8,Math.min(c.width-w-8,a.left-c.left+a.width/2-w/2)),y=a.top-c.top+a.height/2-k.offsetHeight/2;
  k.animate([{transform:`translate(${x}px,${y}px) scale(.2) rotate(-18deg)`,opacity:0},{transform:`translate(${x}px,${y}px) scale(1.15) rotate(-6deg)`,opacity:1,offset:.2},{transform:`translate(${x}px,${y-10}px) scale(1) rotate(-6deg)`,opacity:1,offset:.75},{transform:`translate(${x}px,${y-60}px) scale(.9) rotate(-6deg)`,opacity:0}],{duration:1100,easing:"ease-out"}).finished.then(()=>k.remove(),()=>k.remove());
}
function schet(){
  const ot=+E.och.textContent.replace(/\D/g,""),vid0=x=>x.toLocaleString("ru-RU"),k=ochki,t0=performance.now();
  if(tiho()){E.och.textContent=vid0(k);return}
  const sh=t=>{const p=Math.max(0,Math.min(1,(t-t0)/500));E.och.textContent=vid0(Math.round(ot+(k-ot)*p));if(p<1&&k===ochki)requestAnimationFrame(sh)};requestAnimationFrame(sh);
}
function otkryt(i,sam){
  const [v,n]=RAUNDY[r].v[i],li=E.m.querySelector(".vlk-m:not(.vlk-otk):not(.vlk-sam)");
  const im=new Image();im.src=kart(v);im.alt="";li.children[1].replaceChildren(im);li.children[2].textContent=n;li.children[3].textContent=sam?"":"+"+100*podr;
  li.classList.add(sam?"vlk-sam":"vlk-otk");otkr.add(i);return li;
}
const emocii=da=>{E.t.classList.toggle("vlk-rad",da);E.v.classList.toggle("vlk-rad",da)};
function zvonok(){const z=RAUNDY[r];zanovo(E.zak,"vlk-zvon");krik("ДЗЫНЬ!",E.zak);emocii(false);govorit("klient",...z.start)}
function raund(){
  const z=RAUNDY[r];tm.forEach(clearTimeout);tm=[];nash=mimo=podr=0;gotov=false;nomer++;otkr.clear();emocii(false);
  E.pan.classList.remove("vlk-konec");E.dal.classList.remove("vlk-on");E.zh.forEach(x=>x.classList.remove("vlk-off"));
  q(".vlk-mal").textContent=`Звонок ${r+1} из ${RAUNDY.length}`;q(".vlk-zn").textContent=z.n;q(".vlk-zk img").src=kart(z.zak);
  E.m.innerHTML=[1,2,3].map(i=>`<li class="vlk-m"><b>${i}</b><span>+</span><i>Свободно</i><em></em></li>`).join("");
  const p=z.v.map((x,i)=>i);for(let i=p.length-1;i;i--){const j=Math.floor(Math.random()*(i+1));[p[i],p[j]]=[p[j],p[i]]}
  E.pl.replaceChildren(...p.map(i=>{const [v,n]=z.v[i],b=document.createElement("button"),s=document.createElement("span"),t=document.createElement("span"),im=new Image();
    b.type="button";b.className="vlk-p";b.dataset.i=i;im.src=kart(v);im.alt="";s.append(im);t.textContent=n;b.append(s,t);b.onclick=()=>hod(i,b);return b}));
}
function hod(i,b){
  if(gotov||b.getAttribute("aria-disabled")==="true")return;
  const [v,n,f,ok]=RAUNDY[r].v[i];b.setAttribute("aria-disabled","true");
  if(i<3){
    b.classList.add("vlk-da");podr++;nash++;ugad++;ochki+=100*podr;letit(kart(v),b,otkryt(i));
    emocii(true);zanovo(E.t,"vlk-ura");zanovo(E.v,"vlk-ura");krik(podr>1?`ПОДРЯД ×${podr}`:KRIK[(ugad-1)%3],E.m);
    if(!tiho())E.l.animate([{opacity:.45},{opacity:1,offset:.2},{opacity:.45}],{duration:800});
    govorit("menedzher-ura",`«${f}»`,`Клиент: «${ok}»`);schet();
  }else{
    b.classList.add("vlk-mimo");podr=0;E.zh[2-mimo].classList.add("vlk-off");mimo++;emocii(false);zanovo(E.v,"vlk-net");
    govorit("klient",`«${f}»`,`${MIMO[(mimo-1)%3]}: ${n.toLowerCase()}. ${mimo<3?"Предложите другое.":""}`.trim());
  }
  if(nash===3||mimo===3)konec();
}
function konec(){
  gotov=true;E.pan.classList.add("vlk-konec");[...E.pl.children].forEach(b=>b.setAttribute("aria-disabled","true"));
  const zakr=[0,1,2].filter(i=>!otkr.has(i)),posl=r===RAUNDY.length-1,n0=nomer;
  zakr.forEach((i,k)=>tm.push(setTimeout(()=>otkryt(i,true),tiho()?0:700+k*450)));
  tm.push(setTimeout(()=>{if(n0!==nomer)return;
    const vF=E.pl.contains(document.activeElement);
    E.dal.textContent=posl?"Сыграть ещё раз":"Следующий звонок";E.dal.classList.add("vlk-on");if(vF)E.dal.focus({preventScroll:true});
    if(posl){const [k,a,b]=ugad===6?["menedzher-ura","Шесть из шести! Оба заказа собраны.","Можно звонить настоящим клиентам."]:ugad>3?["menedzher-ura",`Угадано ${ugad} из 6. Сильно!`,"Ещё один круг, и ответы останутся в голове."]:["menedzher",`Угадано ${ugad} из 6.`,"Верные ответы открыты в заказе. Сыграйте ещё раз, уже зная их."];
      emocii(ugad>3);govorit(k,a,b);salyut(RAUNDY[r].v.slice(0,3).map(x=>kart(x[0])),E.m,ugad>3?20:9);if(ugad>3)krik(ugad===6?"ВСЁ ПРОДАНО!":"ПОЧТИ ВСЁ!",E.pan)}
    else if(nash===3){salyut(RAUNDY[r].v.slice(0,3).map(x=>kart(x[0])),E.m,14)}
    else govorit("menedzher","Попытки кончились, открываю ответы.","Запомните тройку: в следующий раз пригодится.");
  },tiho()?0:nash===3?1500:800+zakr.length*450));
}
E.dal.onclick=()=>{if(!gotov)return;if(r===RAUNDY.length-1){r=0;ochki=ugad=0;E.och.textContent=0}else r++;raund();zvonok();
  E.pl.firstElementChild.focus({preventScroll:true});
  const t=E.pan.getBoundingClientRect().top;if(t<-20)E.pan.scrollIntoView({block:"start",behavior:tiho()?"auto":"smooth"})};
raund();E.r1.textContent=RAUNDY[0].start[0];E.r2.textContent=RAUNDY[0].start[1];E.v.classList.add("vlk-gov");
/* герои и плоскости чуть поворачиваются за мышью */
if(matchMedia("(hover:hover) and (pointer:fine)").matches){let zh=0;R.addEventListener("pointermove",e=>{if(zh||tiho())return;zh=requestAnimationFrame(()=>{zh=0;const c=R.getBoundingClientRect();
  E.ger.style.setProperty("--vx",((e.clientX-c.left)/c.width*2-1).toFixed(3));E.ger.style.setProperty("--vy",((e.clientY-c.top)/c.height*2-1).toFixed(3))})},{passive:true})}
const smena=()=>R.classList.toggle("vlk-vid",vid&&!document.hidden);
new IntersectionObserver(a=>{const z=a[a.length-1];vid=z.isIntersecting;smena()},{threshold:0}).observe(R);
new IntersectionObserver((a,o)=>{if(a[a.length-1].isIntersecting&&!zvonil){zvonil=true;o.disconnect();if(!nash&&!mimo)zvonok()}},{threshold:.5}).observe(E.zak);
document.addEventListener("visibilitychange",smena);
})();
