(()=>{
const $=s=>document.querySelector(s),P=window.Potoki,form=$('#poisk'),q=$('#q'),itog=$('#itog'),spisok=$('#spisok'),hero=$('#hero');
const mob=matchMedia('(max-width:900px)'),tiho=matchMedia('(prefers-reduced-motion:reduce)');

// поиск
const norm=s=>s.toLowerCase().replace(/ё/g,'е').replace(/[^a-zа-я0-9]/g,' ');
const osnova=w=>w.length>4?w.slice(0,Math.max(4,w.length-2)):w.length>3?w.slice(0,3):w;
const mimo=new Set('мне нужен нужна нужно нужны хочу сделать для на и в с по из под или надо как что это сделайте разработать разработка'.split(' '));
const baza=RABOTY.map(r=>({r,k:norm(r.k).split(' '),t:norm(r.t).split(' '),d:norm(r.d).split(' ')}));
function najti(s){const w=norm(s).split(/\s+/).filter(x=>x&&!mimo.has(x)).map(osnova);if(!w.length)return[];
  return baza.map((b,i)=>{let n=0;for(const x of w){const p=b.k.findIndex(y=>y.startsWith(x));if(p>=0)n+=p<3?4:2;if(b.t.some(y=>y.startsWith(x)))n+=3;if(b.d.some(y=>y.startsWith(x)))n+=1;}return{r:b.r,n,i};})
    .filter(x=>x.n).sort((a,b)=>b.n-a.n||a.i-b.i).slice(0,3).filter((x,_,a)=>x.n*2>=a[0].n).map(x=>x.r);}
function el(t,c,x){const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
function pokazat(vse){const s=q.value.trim();
  if(!s&&!vse){itog.hidden=true;form.classList.remove('otkryt');sdvig();return;}
  const n=s?najti(s):[RABOTY[5],RABOTY[0],RABOTY[8]];spisok.replaceChildren();
  for(const r of n){const li=el('li'),a=el(r.u?'a':'div');if(r.u){a.href=r.u;a.target='_blank';a.rel='noopener';}
    const im=new Image(88,55);im.src=`img/p-${r.m}.webp`;im.alt='';im.dataset.uiSnimok='';const d=el('div');d.append(el('b','',r.t),el('span','',r.d));a.append(im,d);if(r.u)a.append(el('i','','Открыть'));li.append(a);spisok.append(li);}
  if(!n.length){const li=el('li');li.append(el('p','pusto','Похожей работы нет. Попробуйте «бот», «сайт» или «смета».'));spisok.append(li);}
  $('#skolko').textContent=n.length?'Похожие работы: '+n.map(r=>r.t).join(', '):'Похожей работы нет';
  itog.hidden=false;form.classList.add('otkryt');sdvig();}
// на телефоне результаты раздвигают сцену, лицо остаётся открытым
const obych=()=>$('#podskazki').offsetHeight;let podH=0;
function sdvig(){if(!podH&&!form.classList.contains('otkryt'))podH=obych();
  hero.style.setProperty('--sdvig',mob.matches&&!itog.hidden?Math.max(0,itog.offsetHeight+8-(podH||46))+'px':'0px');P&&P.pusk();}
podH=obych();mob.addEventListener('change',()=>{podH=0;sdvig();});addEventListener('resize',sdvig);
q.addEventListener('input',()=>{P&&P.bukva();pokazat();});
q.addEventListener('focus',()=>P&&P.fokus(true));q.addEventListener('blur',()=>P&&P.fokus(false));
q.addEventListener('keydown',e=>{if(e.key==='Escape'){q.value='';pokazat();}});
form.addEventListener('submit',e=>{e.preventDefault();P&&P.otpravka();pokazat(true);if(mob.matches)q.blur();});
$('#podskazki').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;q.value=b.textContent;P&&P.otpravka();pokazat();if(!mob.matches)q.focus();});
document.addEventListener('pointerdown',e=>{if(!itog.hidden&&!mob.matches&&!form.contains(e.target)){itog.hidden=true;form.classList.remove('otkryt');}});
q.addEventListener('click',()=>{if(q.value)pokazat();});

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
