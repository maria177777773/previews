(()=>{
const T='/previews/vybor-planetfm-2712/',K='/previews/planetfm-blok-2612/?v=';
const B=[['Прежний блок, твой текст',T+'prezhnij.html'],['Прежний, «Какое настроение?»','/previews/planetfm-akcenty-2612/?v=2'],
 ['Земля сбоку',K+1],['Рассвет',K+2],['Эфиры по миру',K+3],['Утро, день, вечер',K+4],['Жёлтая афиша',K+5],['Шкала приёмника',K+6],
 ['Сегодняшний блок, твой текст',T+'now/tekst.html'],['Сегодняшний блок, как на сайте',T+'now/']];
const G=['Что сейчас играет в Токио','Закрой глаза, и ты в Токио','Токио на одну песню','У каждого города свой голос'];
const q=new URLSearchParams(location.search),num=(k,n,d)=>{const x=+q.get(k);return x>=1&&x<=n?x:d};
let b=num('b',B.length,1),t=num('t',4,1);
const sec=document.querySelector('.vyb'),host=sec.querySelector('.goroda');let frame=sec.querySelector('iframe');
// радио городов
const au=new Audio();au.preload='none';let id=0,timer;
const tour=buildTour(host,location.origin+T,{select,stop,warm(){},text:t});
function stop(){id++;clearTimeout(timer);au.onplaying=au.onerror=null;au.pause();au.removeAttribute('src');au.load();tour.status(0,'idle')}
function select(i){
  stop();hush();const my=++id,L=[world[i],...(alternatives[i]||[])];let n=0;tour.status(i,'pending');
  const next=()=>{if(my!==id)return;clearTimeout(timer);if(n>=L.length){stop();tour.status(i,'error');return}
    au.src=L[n++][1];timer=setTimeout(next,7000);au.play().catch(e=>{if(e.name!=='AbortError')next()})};
  au.onerror=next;au.onplaying=()=>{if(my===id){clearTimeout(timer);tour.status(i,'live')}};next();
}
function hush(){try{frame.contentDocument.querySelector('.play[aria-pressed=true],.glb-pusk[aria-pressed=true]')?.click();frame.contentDocument.querySelectorAll('audio').forEach(a=>a.pause())}catch{}}
function open(){
  const f=document.createElement('iframe');f.title='Planet FM';
  f.onload=()=>{if(f!==frame)return;const d=f.contentDocument,s=d.createElement('style');
    s.textContent='nav{display:none!important}html{scroll-behavior:auto!important}@media(max-width:900px){html[data-v] body>main:has(.sky){padding-top:78px!important}.sky~.earth,.sky~.signals{top:46px!important;bottom:-46px!important}}'+(b<3||b>8?'html,body{background:transparent!important}body::before,body::after,#fon{display:none!important}':'');d.head.append(s);
    const fit=()=>{f.style.height=innerHeight+'px';const h=d.documentElement.scrollHeight;if(h>innerHeight+1)f.style.height=h+'px'};
    fit();d.fonts?.ready.then(fit);let w=innerWidth;addEventListener('resize',()=>{if(f===frame&&innerWidth!==w){w=innerWidth;fit()}});
    d.addEventListener('click',()=>setTimeout(()=>{if(d.querySelector('.play[aria-pressed=true],.glb-pusk[aria-pressed=true]'))stop()},0));
    f.classList.add('gotov')};
  f.src=B[b-1][1];frame.replaceWith(f);frame=f;
}
const bar=document.createElement('nav');bar.className='vyb-p';bar.setAttribute('aria-label','Варианты');document.body.append(bar);
let mode='b';
function paint(){
  const L=mode==='b'?B.map(x=>x[0]):G,c=mode==='b'?b:t;
  bar.innerHTML='<p></p><div></div>';bar.firstChild.textContent=c+'. '+L[c-1];
  L.forEach((n,i)=>{const a=document.createElement('a');a.textContent=i+1;a.setAttribute('aria-label',n);
    const u=new URLSearchParams({b,t});u.set(mode,i+1);a.href=location.pathname+'?'+u+(mode==='t'?'#goroda':'');if(i+1===c)a.setAttribute('aria-current','true');
    a.onclick=e=>{if(e.metaKey||e.ctrlKey)return;e.preventDefault();if(mode==='b'){b=i+1;open()}else{t=i+1;tour.text(t)}history.replaceState(null,'',a.href);paint()};
    bar.lastChild.append(a)});
}
function where(){
  const r=sec.getBoundingClientRect(),g=host.getBoundingClientRect(),m=innerHeight/2;
  bar.hidden=r.top>m||r.bottom<m;const n=g.top<m?'t':'b';if(n!==mode){mode=n;paint()}
  if(r.bottom<0||r.top>innerHeight)stop0();
}
let was=false;function stop0(){if(au.src&&!was){was=true;stop();was=false}}
addEventListener('scroll',where,{passive:true});
// якоря: у страницы <base>, поэтому прокручиваю сам
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const x=document.getElementById(a.getAttribute('href').slice(1));e.preventDefault();x?.scrollIntoView({behavior:'smooth'})});
open();paint();
history.scrollRestoration='manual';
const to=()=>{(location.hash==='#goroda'?host:sec).scrollIntoView({behavior:'instant'});where()};
let moved=false;for(const e of ['wheel','touchstart','keydown','pointerdown'])addEventListener(e,()=>moved=true,{once:true,passive:true});
to();addEventListener('load',()=>{let n=0;const k=setInterval(()=>{if(moved||n++>12)clearInterval(k);else to()},250)});
})();
