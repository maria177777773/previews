addEventListener("DOMContentLoaded",()=>{(()=>{const k=document.querySelector('.k2'),D=JSON.parse(k.querySelector('script[type="application/json"]').textContent),els=[...k.querySelectorAll('.k2-item')],tags=[...k.querySelectorAll('.k2-tag')],q=document.querySelector('#mainQuery'),form=document.querySelector('#mainSearch'),n=D.length;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;const order=[1,2,4,0,3,5,6];let cur=order[0],hold=false,typer,timer,user=false;
const mob=()=>innerWidth<731;
q.scrollIntoView=()=>{};
function place(){const m=mob(),H=m?454:innerWidth<1101?440:405,s=parseFloat(getComputedStyle(els[0].parentNode).height)/H,half=k.clientWidth/2/s;
 const size=d=>{const[l,t,r,b]=d.box,a=(b-t)*d.r/(r-l);return{a,iw:1/(r-l),cx:(l+r)/2-.5,low:1-b}};
 const c=D[cur],ca=size(c).a,mw=m?Math.min(300,180/ca):Math.min(c.w,half*.95),floor=m?184+(180-mw*ca)*.45:14;
 D.forEach((d,i)=>{let o=((i-cur)%n+n)%n;if(o>n/2)o-=n;const a=Math.abs(o),sg=Math.sign(o),z=size(d),e=els[i],t=tags[i],far=a>1;t.classList.toggle('main',a===0);
 const full=m?Math.min(300,180/z.a):Math.min(d.w,half*.95),nw=m?Math.min(160,100/z.a):Math.min(330,half-mw/2-35,215/z.a),vw=a?nw:full,W=full*z.iw,sc=vw/full;
 const x=a===0?0:sg*(m?(o>0?84:98):Math.min(Math.max(mw/2+nw/2+50,330),half-nw/2-14))*(far?2.2:1),hw=t.offsetWidth/2/s,tx=m?(o>0?Math.min(x,half-78-hw):Math.max(x,hw+8-half)):sg*Math.min(Math.abs(x),half-110/s-14),f=a===0?floor:m?78:14,h=vw*z.a;
 e.style.cssText=`--w:${W};--lo:${z.low*100}%;--l:${d.box[0]*100}%;--r:${100-d.box[2]*100}%;--px:${x-z.cx*W*sc};--py:${z.low*W*d.r*sc-f};--sc:${sc};--o:${far?0:1}`;e.dataset.slot=far?'far':a;e.tabIndex=far?-1:0;e.setAttribute('aria-current',a===0?'true':'false');
 const tw=t.offsetWidth/2/s+14,top=H-t.offsetHeight/s-6;t.style.cssText=`--tx:${a===0?(m?0:Math.min(d.tx,half-tw,140)):tx};--ty:${a===0?(m?-f-h-10:-Math.min(d.ty,top)):m?-70:-f-h-12};--tb:${m&&a?'100%':'0%'};--o:${far?0:1}`});
 k.classList.toggle('long',c.word.length>12);
 k.style.setProperty('--bg',D[cur].bg);k.style.setProperty('--fg',D[cur].fg)}
function word(fast){clearInterval(typer);const w=D[cur].word;if(still||fast){q.placeholder=w;return}let i=0;q.placeholder='';typer=setInterval(()=>{q.placeholder=w.slice(0,++i);if(i>=w.length)clearInterval(typer)},Math.min(70,650/w.length))}
function go(i,fast){cur=(i+n)%n;place();word(fast)}
const paused=()=>hold||user||document.hidden||q===document.activeElement||q.value;
if(!still)timer=setInterval(()=>{if(!paused())go(order[(order.indexOf(cur)+1)%order.length])},2700);
k.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hold=true});k.addEventListener('pointerleave',()=>hold=false);k.addEventListener('focusin',()=>hold=true);k.addEventListener('focusout',()=>hold=false);
els.forEach((e,i)=>e.addEventListener('click',()=>{if(i===cur){location.assign(new URL(D[i].href || itemHref(D[i].id),document.baseURI));return}user=true;go(i)}));
q.addEventListener('input',()=>{const v=q.value.toLowerCase().replaceAll('ё','е').trim();if(v.length<2)return;user=true;const i=D.findIndex(d=>d.keys.some(x=>x.startsWith(v)||v.startsWith(x)||v.split(/\s+/).some(p=>p.length>2&&(x.startsWith(p)||p.startsWith(x)))));if(i>=0&&i!==cur)go(i,true)});
form.addEventListener('submit',()=>{if(!q.value.trim()){q.value=D[cur].word;q.dispatchEvent(new Event('input',{bubbles:true}))}},true);
let sx=null;k.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});k.addEventListener('touchend',e=>{if(sx===null)return;const dx=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(dx)>45&&!e.target.closest('form')){user=true;go(cur+(dx<0?1:-1))}},{passive:true});
addEventListener('resize',place);place();word(true);setTimeout(()=>{if(!q.value)word(true)},900);
})();
});
