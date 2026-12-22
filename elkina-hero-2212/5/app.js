(()=>{'use strict';
const $=s=>document.querySelector(s),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;};
const tiho=matchMedia('(prefers-reduced-motion:reduce)'),mysh=matchMedia('(hover:hover) and (pointer:fine)');
const hero=$('#hero');

// сцена: слои за курсором, без мыши плавают сами
{let vid=false,id=0,mx=0,my=0,cx=0,cy=0,est=false;
 const shag=t=>{id=0;if(!vid||tiho.matches||document.hidden)return;const s=t/1000;
  const tx=est?cx:Math.sin(s*.42)*.42,ty=est?cy:Math.cos(s*.33)*.38;mx+=(tx-mx)*.055;my+=(ty-my)*.055;
  hero.style.setProperty('--mx',mx.toFixed(4));hero.style.setProperty('--my',my.toFixed(4));id=requestAnimationFrame(shag);};
 const go=()=>{if(!id)id=requestAnimationFrame(shag);};
 hero.addEventListener('pointermove',e=>{if(!mysh.matches||e.pointerType!=='mouse')return;est=true;cx=e.clientX/innerWidth*2-1;cy=e.clientY/innerHeight*2-1;});
 hero.addEventListener('pointerleave',()=>est=false);
 new IntersectionObserver(e=>{vid=e[0].isIntersecting;hero.classList.toggle('vidno',vid);if(vid)go();}).observe(hero);
 document.addEventListener('visibilitychange',go);
 tiho.addEventListener('change',()=>{hero.style.removeProperty('--mx');hero.style.removeProperty('--my');go();});
}

// чат бота и воронка: разметка уже содержит конечный вид, движение только поверх
const zhdu=ms=>new Promise(r=>setTimeout(r,ms));
// реплика, которая ушла под шапку хотя бы частью, гаснет целиком
const srez=()=>{const l=$('#chat');for(const n of l.children)n.classList.toggle('srez',l.offsetTop+n.offsetTop<0);};
srez();addEventListener('resize',srez);document.fonts&&document.fonts.ready.then(srez);
const vidno=async()=>{while(!hero.classList.contains('vidno')||document.hidden)await zhdu(400);};
(async()=>{
 if(tiho.matches)return;
 const c=$('#chat'),st=$('#stat'),konec=[...c.children].map(n=>n.cloneNode(true));
 const tochki=()=>{const p=el('p','b tochki');p.append(el('i'),el('i'),el('i'));return p;};
 const put=n=>{n.classList.add('nov');c.append(n);while(c.children.length>7)c.firstChild.remove();srez();};
 const bot=async(n,ms)=>{st.textContent='печатает';const t=tochki();put(t);await zhdu(ms);t.remove();st.textContent='бот';put(n);};
 const ya=async t=>{const p=el('p','ya');put(p);for(const b of t){p.textContent+=b;srez();await zhdu(48);}};
 // переписка не начинается с пустого окна: первые реплики уже на месте, дальше она только прирастает
 c.lastElementChild.remove();c.lastElementChild.remove();await zhdu(1600);
 for(let i=0;;i++){await vidno();
  if(i){await ya('КП на Кулинарный баттл, 100 чел');if(tiho.matches)break;await zhdu(500);
   await bot(konec[1].cloneNode(true),1300);await zhdu(900);await ya('ок');await zhdu(400);
   await bot(konec[3].cloneNode(true),1200);await zhdu(900);}
  await ya('Пропустить');await zhdu(400);await bot(konec[5].cloneNode(true),1900);await zhdu(6500);
  if(tiho.matches)break;}
 c.replaceChildren(...konec);srez();
})();
(async()=>{
 if(tiho.matches)return;const v=$('#vor'),b=[...v.querySelectorAll('b')],k=b.map(x=>+x.textContent);
 for(;;){await vidno();if(tiho.matches)break;v.classList.add('nol');await zhdu(60);v.classList.remove('nol');
  await new Promise(r=>{const t0=performance.now();(function f(t){const p=Math.max(0,Math.min(1,(t-t0)/2200)),q=1-Math.pow(1-p,3);b.forEach((x,i)=>x.textContent=Math.round(k[i]*q));p<1?requestAnimationFrame(f):r();})(t0);});
  await zhdu(9000);}
})();
// экран сайта: предмет на витрине меняется
(async()=>{const s=$('.sajt');for(;;){await zhdu(6000);await vidno();if(!tiho.matches)s.classList.toggle('vtoroj');}})();

// бегущие строки: первый элемент уходит в конец, копий нет
$('#snimki').append(...LENTA.map(([f,t])=>{const li=el('li'),im=new Image(880,495);im.loading='lazy';im.decoding='async';im.src=`img/l-${f}.webp`;im.alt=t;im.draggable=false;im.dataset.uiSnimok='';li.append(im,el('p','',t));return li;}));
let stop=false;const kn=$('#pauza');
kn.addEventListener('click',()=>{stop=!stop;kn.setAttribute('aria-pressed',stop);kn.textContent=stop?'Запустить ленту':'Остановить ленту';});
document.querySelectorAll('.lenta').forEach(l=>{
  const u=l.firstElementChild,v0=+l.dataset.skorost;let x=0,v=v0,navel=false,fok=false,tyan=null,vid=false,id=0,t0=0;
  const krug=()=>{let n=0;while(x<0&&n++<20){const f=u.firstElementChild,w=f.offsetWidth+parseFloat(getComputedStyle(f).marginRight);if(-x<w)break;u.append(f);x+=w;}
    n=0;while(x>0&&n++<20){const f=u.lastElementChild,w=f.offsetWidth+parseFloat(getComputedStyle(f).marginRight);u.prepend(f);x-=w;}};
  const shag=t=>{id=0;if(!vid||tiho.matches||document.hidden)return;const d=Math.min(50,t-(t0||t))/1000;t0=t;
    const cel=stop||navel||fok||tyan?0:v0*(innerWidth<900?.8:1);v+=(cel-v)*Math.min(1,d*9);if(!cel&&Math.abs(v)<2)v=0;if(!tyan)x+=v*d;krug();u.style.transform=`translate3d(${x}px,0,0)`;id=requestAnimationFrame(shag);};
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
  for(const n of['pointerup','pointercancel'])l.addEventListener(n,()=>{tyan=null;l.classList.remove('tyanut');});
});
})();
