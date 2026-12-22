// Общее для трёх концепций. Описание: _src/KONTRAKT.md
(()=>{'use strict';
const $=s=>document.querySelector(s),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;};
const tiho=matchMedia('(prefers-reduced-motion:reduce)'),mysh=matchMedia('(hover:hover) and (pointer:fine)'),mobQ=matchMedia('(max-width:900px),(max-aspect-ratio:1/1)');
const hero=$('#hero'),scena=$('#scena'),v=+document.documentElement.dataset.v;
document.querySelectorAll('.nomera a').forEach((a,i)=>{if(i+1===v)a.setAttribute('aria-current','page');});

// время сцены: ?t=1200 замораживает кадр, ?mx=-1..1&my= ставит курсор (для съёмки)
const q=new URLSearchParams(location.search),chislo=k=>q.has(k)&&isFinite(q.get(k))?+q.get(k):null;
const stoit=chislo('t'),KONEC=9000;
const otr=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))),mix=(a,b,k)=>a+(b-a)*k;
const vyh=x=>1-Math.pow(1-x,3),vhvyh=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
let shag=null,razm=null,id=0,T=0,pt=0,vid=true,est=false,cx=0,cy=0;
const k={x:0,y:0,est:false};
const kadr=(t,d)=>{shag(t,d,k);};
const zamer=()=>{const W=hero.clientWidth,H=hero.clientHeight;razm&&razm(W,H,mobQ.matches);};
const cikl=now=>{id=0;if(!shag||!vid||document.hidden||tiho.matches||stoit!==null)return;
  const d=Math.min(50,now-(pt||now));pt=now;T+=d;const s=T/1000;
  const tx=est?cx:Math.sin(s*.42)*.42,ty=est?cy:Math.cos(s*.33)*.38-.38*Math.max(0,1-s);
  const p=1-Math.pow(.945,d/16.7);k.x+=(tx-k.x)*p;k.y+=(ty-k.y)*p;k.est=est;kadr(T,d);id=requestAnimationFrame(cikl);};
const go=()=>{if(!shag)return;if(tiho.matches||stoit!==null){k.x=chislo('mx')||0;k.y=chislo('my')||0;k.est=q.has('mx')||q.has('my');kadr(stoit!==null&&!tiho.matches?stoit:KONEC,0);return;}
  if(!id){pt=0;id=requestAnimationFrame(cikl);}};
hero.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;est=true;const r=hero.getBoundingClientRect();cx=(e.clientX-r.left)/r.width*2-1;cy=(e.clientY-r.top)/r.height*2-1;});
hero.addEventListener('pointerleave',()=>est=false);
new IntersectionObserver(e=>{vid=e[0].isIntersecting;if(vid)go();}).observe(hero);
document.addEventListener('visibilitychange',go);tiho.addEventListener('change',go);
let rid=0;addEventListener('resize',()=>{cancelAnimationFrame(rid);rid=requestAnimationFrame(()=>{zamer();go();});});

// чат бота как функция времени: chat(узел,сценарий) возвращает f(t)
const chat=(uzel,sc)=>{
  uzel.classList.add('chat');const h=el('header'),st=el('small','','бот');h.append(el('b','',sc.imya),st);
  const o=el('div','chat-o'),l=el('div','chat-l');o.append(l);uzel.append(h,o);
  let vsego=0;const sob=sc.repliki.map((r,i)=>{const est0=i<(sc.srazu||0);let a,b;
    if(est0){a=b=0;}else{a=vsego;b=a+(r.ya?Math.max(260,r.ya.length*42):(r.dumaet||1100));vsego=b+(r.pauza||650);}
    return{r,a:a+(est0?0:sc.nachalo||0),b:b+(est0?0:sc.nachalo||0),est0};});
  const period=vsego+(sc.nachalo||0)+(sc.derzhat||6500);
  const uzly=sob.map(({r})=>{let p;if(r.ya!=null)p=el('p','ya',r.ya);else if(r.fajl){p=el('p','b fajl');p.append(el('i','','PDF'),el('span','',r.fajl),el('strong','',r.itog));}else p=el('p','b',r.b);p.hidden=true;return p;});
  const toch=el('p','b tochki');for(let i=0;i<3;i++)toch.append(el('i'));toch.hidden=true;l.append(...uzly,toch);
  let kl='',vl;
  return t=>{let tt=t%period,ks='';const sost=sob.map(({r,a,b,est0},i)=>est0||tt>=b?2:tt>=a?(r.ya!=null?1+Math.floor((tt-a)/(b-a)*r.ya.length)/1000:1):0);
    ks=sost.join();const dum=sost.findIndex((x,i)=>x===1&&sob[i].r.ya==null);
    if(ks!==kl){kl=ks;sost.forEach((x,i)=>{const p=uzly[i],r=sob[i].r,vidn=x>0&&!(r.ya==null&&x<2);p.hidden=!vidn;p.style.display=vidn?'':'none';if(r.ya!=null)p.textContent=x<2?r.ya.slice(0,Math.round((x-1)*1000)):r.ya;});
      toch.style.display=dum<0?'none':'';toch.hidden=dum<0;st.textContent=dum<0?'бот':'печатает';vl=NaN;}
    if(vl!==l.offsetTop){vl=l.offsetTop;for(const p of uzly)if(!p.hidden)p.classList.toggle('srez',vl+p.offsetTop<0);} // створка сжалась: верхнее сообщение прячем целиком, а не режем
    if(dum>=0)[...toch.children].forEach((n,i)=>n.style.opacity=.4+.6*Math.max(0,Math.sin(tt/160-i*.9)));
    sob.forEach((s,i)=>{if(s.est0)return;const n=s.r.ya!=null?s.a:s.b,x=vyh(otr(tt,n,n+300));uzly[i].style.transform=x<1?`translateY(${(1-x)*14}px)`:'';});
  };};
const SC={
 kp:{imya:'Бот КП',srazu:4,nachalo:1500,repliki:[{ya:'КП на Кулинарный баттл, 100 чел'},{b:'Логистика 20К, ок?'},{ya:'ок'},{b:'Персональная скидка?'},{ya:'Пропустить'},{fajl:'КП Кулинарный баттл.pdf',itog:'ИТОГО: 352 000 руб.',dumaet:1500}]},
 dogovor:{imya:'Бот договоров',srazu:2,nachalo:2200,repliki:[{ya:'Карточка компании.pdf'},{b:'Вот что распознал: ООО «Пример», ИНН 0000000000. Всё верно?'},{ya:'Да'},{fajl:'Договор.pdf',itog:'Договор и счёт готовы',dumaet:1600}]}};

window.HERO={v,hero,scena,$,el,tiho,mysh,KONEC,k,otr,mix,vyh,vhvyh,chat,SC,
  mob:()=>mobQ.matches,dpr:()=>Math.min(2,devicePixelRatio||1),
  img:(f,w,h,c)=>{const i=new Image(w,h);i.decoding='async';i.alt='';i.src='img/'+f;if(c)i.className=c;return i;},
  start:async({zhdat=[],razmer,kadr:f})=>{await Promise.race([Promise.allSettled([...zhdat.map(i=>i.decode()),document.fonts?document.fonts.ready:0]),new Promise(r=>setTimeout(r,stoit!==null?15000:1500))]);
    shag=f;razm=razmer;zamer();go();hero.dataset.gotovo='1';}};

// бегущие строки: первый элемент уходит в конец, копий нет; стоят при наведении, касании (и 2,5 с после) и фокусе
$('#snimki').append(...LENTA.map(([f,t])=>{const li=el('li'),im=new Image(880,495);im.loading='lazy';im.decoding='async';im.src=`img/l-${f}.webp`;im.alt=t;im.draggable=false;im.dataset.uiSnimok='';li.append(im,el('p','',t));return li;}));
document.querySelectorAll('.lenta').forEach(l=>{
  const u=l.firstElementChild,v0=+l.dataset.skorost;let x=0,v=v0,zhdu=0,navel=false,fok=false,tyan=null,vid=false,id=0,t0=0;
  const krug=()=>{let n=0;while(x<0&&n++<20){const f=u.firstElementChild,w=f.offsetWidth+parseFloat(getComputedStyle(f).marginRight);if(-x<w)break;u.append(f);x+=w;}
    n=0;while(x>0&&n++<20){const f=u.lastElementChild,w=f.offsetWidth+parseFloat(getComputedStyle(f).marginRight);u.prepend(f);x-=w;}};
  const shag=t=>{id=0;if(!vid||tiho.matches||document.hidden)return;const d=Math.min(50,t-(t0||t))/1000;t0=t;
    const cel=navel||fok||tyan||t<zhdu?0:v0*(innerWidth<900?.8:1);v+=(cel-v)*Math.min(1,d*9);if(!cel&&Math.abs(v)<2)v=0;if(!tyan)x+=v*d;krug();u.style.transform=`translate3d(${x}px,0,0)`;id=requestAnimationFrame(shag);};
  const go=()=>{if(!id){t0=0;id=requestAnimationFrame(shag);}};
  new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){l.querySelectorAll('img').forEach(i=>i.loading='eager');o.disconnect();}},{rootMargin:'500px'}).observe(l);
  new IntersectionObserver(e=>{vid=e[0].isIntersecting;if(vid)go();},{rootMargin:'80px'}).observe(l);
  document.addEventListener('visibilitychange',go);
  tiho.addEventListener('change',()=>{u.style.transform='';x=0;go();});
  l.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')navel=true;});l.addEventListener('pointerleave',()=>navel=false);
  l.addEventListener('focus',()=>fok=l.matches(':focus-visible'));l.addEventListener('blur',()=>fok=false);
  l.addEventListener('keydown',e=>{const k={ArrowLeft:120,ArrowRight:-120}[e.key];if(k&&!tiho.matches){e.preventDefault();x+=k;}});
  l.addEventListener('pointerdown',e=>{if(tiho.matches)return;tyan={x:e.clientX,b:x};l.setPointerCapture(e.pointerId);l.classList.add('tyanut');});
  l.addEventListener('pointermove',e=>{if(tyan){x+=e.clientX-tyan.x;tyan.x=e.clientX;}});
  for(const n of['pointerup','pointercancel'])l.addEventListener(n,e=>{if(e.pointerType!=='mouse')zhdu=performance.now()+2500;tyan=null;l.classList.remove('tyanut');});
});
})();
