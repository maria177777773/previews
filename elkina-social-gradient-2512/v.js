// Превью: заявка никуда не уходит. Файл стоит перед social.js.
(()=>{const F=window.ElkinaFormy,d=F.dlya;F.dlya=(...a)=>{const o=d.apply(F,a);if(a[0].id==='social')o.otpravka=async()=>true;return o;};
const S=document.getElementById('social'),L=S.querySelector('.soc-list'),k=document.createElement('div');k.className='dek';k.setAttribute('aria-hidden','true');k.innerHTML='<i class="a"></i><i class="b"></i><i class="c"></i><b><span>М</span><span>Я</span><span>У</span></b>';L.prepend(k);
const V=document.createElement('div');V.id='vyb';V.setAttribute('role','group');V.setAttribute('aria-label','Варианты формы');
const postav=n=>{S.dataset.v=n;[...V.children].forEach((b,i)=>b.setAttribute('aria-pressed',i+1===n));const u=new URL(location);u.searchParams.set('v',n);history.replaceState(null,'',u);};
for(let i=1;i<7;i++){const b=document.createElement('button');b.type='button';b.textContent=i;b.setAttribute('aria-label','Вариант '+i);b.onclick=()=>{postav(i);if(!S.open)otkr();};V.append(b);}
const otkr=()=>{S.showModal();S.scrollTop=0;};
new MutationObserver(()=>(S.open?S:document.body).append(V)).observe(S,{attributes:true,attributeFilter:['open']});
document.addEventListener('click',e=>{const a=e.target.closest?.('a[href$="#social"]');if(a){e.preventDefault();e.stopImmediatePropagation();otkr();}},true);
S.addEventListener('pointermove',e=>{S.style.setProperty('--mx',(e.clientX/innerWidth*2-1).toFixed(3));});
// печатаешь: из ноутбука кота вылетают сердечки и звёзды
const tiho=matchMedia('(prefers-reduced-motion:reduce)').matches,FG=['M12 21S2 14.500 2 8a5.500 5.500 0 0 1 10-3 5.500 5.500 0 0 1 10 3c0 6.500-10 13-10 13Z','M12 1c1 7 4 10 11 11-7 1-10 4-11 11-1-7-4-10-11-11 7-1 10-4 11-11Z'],C=['#ff2f92','#ffe600','#fff','#5ff0ff','#2430e8'];let t=0,n=0;
S.addEventListener('input',e=>{if(tiho||e.target.tagName!=='TEXTAREA'||e.timeStamp-t<70)return;t=e.timeStamp;const r=S.querySelector('.soc-kot img').getBoundingClientRect(),i=document.createElement('i');i.className='v-isk';i.innerHTML=`<svg viewBox="0 0 24 24"><path fill="${C[n%5]}" d="${FG[n++%2]}"/></svg>`;i.style.left=r.left+r.width*.72+'px';i.style.top=r.top+r.height*.72+'px';S.append(i);const x=(Math.random()-.6)*260,y=-220-Math.random()*200;i.animate([{transform:'scale(.2)',opacity:1},{transform:`translate(${x*.6}px,${y*.7}px) scale(1.3) rotate(${x/6}deg)`,opacity:1,offset:.6},{transform:`translate(${x}px,${y}px) scale(.8) rotate(${x/3}deg)`,opacity:0}],{duration:1500,easing:'cubic-bezier(.2,.7,.3,1)'}).onfinish=()=>i.remove();});
postav(Math.min(6,Math.max(1,+new URLSearchParams(location.search).get('v')||1)));document.body.append(V);addEventListener('load',()=>{if(!S.open)otkr();});
})();
