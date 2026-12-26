// Блок «Planet FM»: вариант 1 по умолчанию, остальные по ссылке ?planetfm=0|2|3|6
(()=>{'use strict';
const q=new URLSearchParams(location.search).get('planetfm'),vyb=/^[01236]$/.test(q),n0=vyb?q:'1',glb=document.getElementById('globus');
// на главной сразу вариант 1 (выбор Маши 26.12), переключатель только по ?planetfm=
if(!glb||(!vyb&&/\/kejsy\//.test(location.pathname)))return;
const baza=glb.dataset.img.replace('globus/img/','planetfm/');
const st=document.createElement('style');
st.textContent=`.pfm{--v:64px;--n:110px;position:relative;margin-top:clamp(72px,10vw,140px)}.pfm .glb{margin-top:0}.pfm .glb[hidden],.pfm iframe[hidden]{display:none}
.pfm iframe{display:block;width:100%;border:0;height:max(100svh,670px);-webkit-mask:linear-gradient(transparent,#000 var(--v),#000 calc(100% - var(--n)),transparent);mask:linear-gradient(transparent,#000 var(--v),#000 calc(100% - var(--n)),transparent)}
.pfm-kn{position:sticky;bottom:max(16px,env(safe-area-inset-bottom));z-index:5;display:flex;gap:4px;width:max-content;margin:-72px auto 16px;padding:4px;border-radius:36px;background:#070924e6;border:1px solid #ffffff40}
.pfm-kn button{min-width:48px;height:48px;padding:0 18px;border:0;border-radius:24px;background:none;color:#fff;font:500 18px/1 Geologica,Arial,sans-serif;cursor:pointer}
.pfm-kn button:hover{background:#ffffff30}.pfm-kn button[aria-pressed=true]{background:#fff;color:#090e30}.pfm-kn button:focus-visible{outline:3px solid #ffd21a}
.pfm[data-n="6"]{--n:70px}.pfm[data-n="0"] .pfm-kn{margin-top:16px}
@media(max-width:900px){.pfm{--v:22px;--n:60px}.pfm iframe{height:max(100svh,740px)}.pfm[data-n="3"] iframe{height:max(100svh,840px)}}`;
st.textContent+=`.pfm[data-n="1"]{--n:0px}.pfm-main{position:relative;display:flow-root}
.pfm [data-tour]{display:none}.pfm[data-n="1"] [data-tour]{display:block}
.pfm-kn button{width:86px;padding:0}
@media(max-width:490px){.pfm-kn button{width:calc((100vw - 40px)/5);letter-spacing:-.045em}}
@media(max-width:365px){.pfm[data-n="1"] iframe{height:max(100svh,820px)}}`;
document.head.append(st);
const d=document.createElement('div');d.className='pfm';glb.before(d);
const f=document.createElement('iframe');f.title='Planet FM';f.allow='autoplay';f.setAttribute('scrolling','no');
const nav=document.createElement('div');nav.className='pfm-kn';nav.setAttribute('role','group');nav.setAttribute('aria-label','Варианты блока');
const hero=document.createElement('div');hero.className='pfm-main';
hero.append(f,glb,nav);d.append(hero);nav.hidden=!vyb;if(!vyb)nav.style.display='none';
f.addEventListener('load',()=>{
  for(const e of inputs)f.contentWindow.addEventListener(e,interact,{once:true,passive:true});
  f.contentWindow.planeta?.variant(+d.dataset.n||1);
});
const kn=[0,1,2,3,6].map(i=>{const b=document.createElement('button');b.type='button';b.textContent=i||'Сейчас';b.dataset.v=i;b.onclick=()=>{pokaz(i);vverh()};nav.append(b);return b});
const vverh=()=>scrollTo({top:d.getBoundingClientRect().top+scrollY,behavior:'instant'});
function pokaz(n){
  d.dataset.n=n;glb.hidden=n>0;f.hidden=!n;kn.forEach(b=>b.setAttribute('aria-pressed',+b.dataset.v===n));
  const p=f.contentWindow&&f.contentWindow.planeta;
  if(!n){if(p)p.stop()}else if(p)p.variant(n);else f.src=baza+'blok.html?v='+n;
  if(vyb){const u=new URL(location);u.searchParams.set('planetfm',n);history.replaceState(history.state,'',u)}
}
new IntersectionObserver(z=>{const p=f.contentWindow&&f.contentWindow.planeta;if(!z[0].isIntersecting&&p)p.stop()}).observe(d);
pokaz(+n0);
// страница выше блока догружается и сдвигает его: держу блок на месте, пока Маша сама не начала листать
const inputs=['wheel','touchstart','keydown','pointerdown'],interact=()=>{svoj=false};
let svoj=true;for(const e of inputs)addEventListener(e,interact,{once:true,passive:true});
addEventListener('load',()=>{glb.id='globus-prezhnij';d.id='globus'});
if(vyb||location.hash==='#globus'){const t=setInterval(()=>{if(!svoj)return clearInterval(t);vverh()},250);setTimeout(()=>clearInterval(t),6000)}
})();
