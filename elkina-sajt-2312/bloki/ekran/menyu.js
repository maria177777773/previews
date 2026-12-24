(()=>{'use strict';const blok=document.getElementById('menyu');if(!blok)return;const BAZA=blok.dataset.img,tiho=matchMedia('(prefers-reduced-motion:reduce)');
const $=s=>blok.querySelector(s),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;};
const otr=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))),mix=(a,b,k)=>a+(b-a)*k;
const vyh=x=>1-Math.pow(1-x,3),vhvyh=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const dpr=()=>Math.min(2,devicePixelRatio||1);
// ---------- меню-клякса: кнопка всегда под рукой, по нажатию клякса растекается на весь экран
{const kn=$('.ek-m-kn:not(.ek-m-zakr)'),dlg=$('.ek-m'),zk=$('.ek-m-zakr'),cv=dlg.querySelector('canvas'),g=cv.getContext('2d'),sp=dlg.querySelector('.ek-m-sp'),kl=dlg.querySelector('.ek-m-kl'),ssyl=[...dlg.querySelectorAll('.ek-m-sp a')];
const SLOI=['#ff3d8b','#ffd21a','#38e1ff','#4a17e0'],ZAD=95,DL=760,VSEGO=DL+ZAD*3;
let W,H,X,Y,R,m=0,nap=0,id=0,t0=0,cel=null,vr=0,sm2=0,akt=-1;
const sceny=[...kl.querySelectorAll('.ek-sc')],GOT=[],shar=kl.querySelector('.ek-sc-shar canvas');
// картинки сцены: скачать и раскодировать заранее; клякса показывает только готовую сцену
// loading='eager' обязателен: сборка ставит всем картинкам lazy, а скрытая (hidden) ленивая картинка не грузится никогда, и сцена «Игры» не наступала
const gruz=i=>GOT[i]||(GOT[i]=Promise.all([...[...sceny[i].querySelectorAll('img')].map(s=>{s.loading='eager';s.src=BAZA+s.dataset.src;return s.decode().catch(()=>{});}),...(i>1&&document.fonts?[document.fonts.load('700 40px EkRuka','Мария?').catch(()=>{})]:[])]).then(()=>{if(i===1)zemlya();sceny[i].gotova=true;}));
const zaranee=()=>sceny.forEach((_,i)=>gruz(i));
{const f=()=>setTimeout(zaranee,600);document.readyState==='complete'?f():addEventListener('load',f,{once:true});for(const n of['pointerenter','touchstart','focus'])kn.addEventListener(n,zaranee,{once:true,passive:true});}
// Земля: настоящая карта, натянутая на шар, крутится под лапами тигра
let zem=null;
const zemlya=()=>{try{const s=sceny[1].querySelector('img'),w=1024,h=512,c=document.createElement('canvas');c.width=w;c.height=h;const q=c.getContext('2d',{willReadFrequently:true});q.drawImage(s,0,0,w,h);const T=new Uint32Array(q.getImageData(0,0,w,h).data.buffer),n=shar.width,r=n/2,gg=shar.getContext('2d'),D=gg.createImageData(n,n),O=new Uint32Array(D.data.buffer),M=[],sn=Math.sin(.38),cs=Math.cos(.38);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const X1=(x+.5-r)/r,Y1=(y+.5-r)/r,k=X1*X1+Y1*Y1;if(k>=1)continue;const Z=Math.sqrt(1-k),X2=X1*cs+Y1*sn,Y2=Y1*cs-X1*sn;M.push(y*n+x,Math.min(h-1,(Math.asin(Y2)/Math.PI+.5)*h|0)*w,(Math.atan2(X2,Z)/Math.PI/2+1)*w|0);}
  const I=Int32Array.from(M);zem=t=>{const u=t*.075|0;for(let i=0;i<I.length;i+=3)O[I[i]]=T[I[i+1]+(I[i+2]+u)%w];gg.putImageData(D,0,0);};zem(0);}catch(_){}};
// живая черта под пунктом
const NS='http://www.w3.org/2000/svg',cherty=ssyl.map(a=>{const s=document.createElementNS(NS,'svg'),p=document.createElementNS(NS,'path');s.setAttribute('class','ek-m-ch');s.setAttribute('aria-hidden','true');p.setAttribute('pathLength','1');s.append(p);a.append(s);return p;});
const cherta=t=>{const a=ssyl[akt];if(!a)return;const w=a.offsetWidth,h=Math.max(12,Math.min(26,w*.05)),n=Math.max(6,Math.round(w/46)),s=w/n;let d='';for(let i=0;i<=n;i++){const x=i*s,y=h/2+h*.3*Math.sin(i*1.25+t/210)*(.55+.45*Math.sin(i*.6-t/530));d+=i?`Q${(x-s/2).toFixed(1)} ${(y+h*.16*Math.sin(i*2.1+t/300)).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`:`M0 ${y.toFixed(1)}`;}
  const v=cherty[akt].parentNode;v.setAttribute('viewBox',`0 0 ${w} ${h}`);v.style.height=h+'px';cherty[akt].setAttribute('d',d);};
// слева список, справа от него с воздухом клякса; на узком экране список сверху
const mesto=()=>{const s=sp.getBoundingClientRect(),st=kl.style,uz=W<=900&&W<H;let r,x,y;
  if(uz){const niz=ssyl.at(-1).offsetTop+ssyl.at(-1).offsetHeight,ost=H-niz;r=Math.min(W*1.04,ost*1.12);x=(W-r)/2;y=niz+(ost-r)/2+r*.015;}
  else{const pr=s.left+Math.max(...ssyl.map(a=>a.offsetLeft+a.offsetWidth)),zaz=Math.max(34,Math.min(120,W*.05)),ost=W-pr-zaz;r=Math.min(H*1.02,ost*.98);x=pr+zaz+(ost-r)/2;y=(H-r)/2;}
  st.left=x+'px';st.top=y+'px';st.width=r+'px';};
const razmer=()=>{const d=Math.min(1.5,dpr());W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0);const r=kn.getBoundingClientRect();X=r.left+r.width/2;Y=r.top+r.height/2;R=Math.hypot(Math.max(X,W-X),Math.max(Y,H-Y));};
const klyaksa=(c,p,n)=>{if(p<=0)return;const e=vhvyh(p),r0=mix(kn.offsetWidth*.42,R*1.3,e),A=.3*Math.sin(Math.PI*Math.min(1,p*1.04))*(p<1?1:0),N=84,P=[];g.fillStyle=c;
  for(let i=0;i<N;i++){const a=i/N*Math.PI*2,k=1+A*(.5*Math.sin(3*a+n*1.7+e*2)+.34*Math.sin(5*a-n*2.3-e*3)+.24*Math.sin(8*a+n*4+e*2));P.push([X+Math.cos(a)*r0*k,Y+Math.sin(a)*r0*k]);}
  g.beginPath();for(let i=0;i<N;i++){const a=P[i],b=P[(i+1)%N],x=(a[0]+b[0])/2,y=(a[1]+b[1])/2;i?g.quadraticCurveTo(a[0],a[1],x,y):g.moveTo(x,y);}const a=P[0],b=P[1];g.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2);g.fill();
  if(p<1)for(let i=0;i<9;i++){const f=i*2.4+n*1.3,d=r0*(1.12+.2*Math.sin(i*5.1+n))*(1+A*.7),q2=r0*(.035+.03*(i%3))*Math.sin(Math.PI*p);g.beginPath();g.arc(X+Math.cos(f)*d,Y+Math.sin(f)*d,Math.max(0,q2),0,7);g.fill();}};
const ris=()=>{g.clearRect(0,0,W,H);SLOI.forEach((c,i)=>klyaksa(c,otr(m,i*ZAD,i*ZAD+DL),i));};
const pokaz=i=>{if(i===akt)return;akt=i;ssyl.forEach((a,j)=>a.classList.toggle('ek-tut',j===i));cherta(vr);const da=()=>{if(akt!==i)return;sceny.forEach((s,j)=>s.classList.toggle('ek-da',j===i));dlg.classList.add('ek-got');};if(sceny[i].gotova)da();else gruz(i).then(da);};
const forma=t=>{const w=kl.offsetWidth,h=kl.offsetHeight;if(!w)return;let d='',N=26,P=[];for(let i=0;i<N;i++){const a=i/N*Math.PI*2,k=.905+.04*Math.sin(3*a+t/1100)+.03*Math.sin(4*a-t/800)+.022*Math.sin(2*a+t/1700);P.push([w/2*(1+Math.cos(a)*k),h/2*(1+Math.sin(a)*k)]);}
  for(let i=0;i<N;i++){const a=P[i],b=P[(i+1)%N],x=((a[0]+b[0])/2).toFixed(1),y=((a[1]+b[1])/2).toFixed(1);d+=i?`Q${a[0].toFixed(1)} ${a[1].toFixed(1)} ${x} ${y}`:`M${x} ${y}`;}
  const a=P[0],b=P[1];kl.style.clipPath=`path("${d}Q${a[0].toFixed(1)} ${a[1].toFixed(1)} ${((a[0]+b[0])/2).toFixed(1)} ${((a[1]+b[1])/2).toFixed(1)}Z")`;};
const konec=()=>{nap=0;m=0;cancelAnimationFrame(id);id=0;dlg.classList.remove('ek-est','ek-sl','ek-uh','ek-got');sceny.forEach(s=>s.classList.remove('ek-da'));ssyl.forEach(a=>a.classList.remove('ek-klik'));if(dlg.open)dlg.close();kn.setAttribute('aria-expanded','false');kn.focus({preventScroll:true});
  if(cel){const c=cel;cel=null;if(Math.abs(c.getBoundingClientRect().top)>4)c.scrollIntoView({behavior:'instant',block:'start'});}};
const shag2=n=>{id=0;const d=Math.min(90,n-(t0||n));t0=n;vr+=d;if(nap){if(nap>0&&m>430)dlg.classList.add('ek-sl');m+=d*(nap>0?1:-1.45);if(nap>0&&m>=VSEGO){m=VSEGO;nap=0;}if(nap<0&&m<=0){g.clearRect(0,0,W,H);konec();return;}ris();}
  if(!tiho.matches){forma(vr);cherta(vr);if(zem&&sceny[1].classList.contains('ek-da'))zem(vr);if(!matchMedia('(hover:hover)').matches){sm2+=d;if(sm2>3400){sm2=0;pokaz((akt+1)%ssyl.length);}}}if(dlg.open&&(nap||!tiho.matches))id=requestAnimationFrame(shag2);};
const pusk=()=>{t0=0;if(!id)id=requestAnimationFrame(shag2);};
const otkr=()=>{if(dlg.open)return;cel=null;razmer();dlg.showModal();dlg.scrollTop=0;kn.setAttribute('aria-expanded','true');const r=kn.getBoundingClientRect();zk.style.left=r.left+'px';zk.style.top=r.top+'px';akt=-1;zaranee();mesto();pokaz(0);forma(0);zk.focus({preventScroll:true});
  if(tiho.matches){m=VSEGO;nap=0;ris();dlg.classList.add('ek-est','ek-sl');return;}m=0;nap=1;requestAnimationFrame(()=>dlg.classList.add('ek-est'));pusk();};
const zakr=()=>{if(!dlg.open||nap<0)return;dlg.classList.remove('ek-est','ek-sl');dlg.classList.add('ek-uh');if(tiho.matches){konec();return;}nap=-1;pusk();};
kn.addEventListener('click',otkr);zk.addEventListener('click',zakr);
dlg.addEventListener('cancel',e=>{e.preventDefault();zakr();});
dlg.addEventListener('close',()=>{if(nap||m)konec();});
// вернулись «назад» со страницы из меню: оно не должно остаться открытым
addEventListener('pageshow',e=>{if(e.persisted&&dlg.open)konec();});
ssyl.forEach((a,i)=>{a.addEventListener('pointerenter',()=>{sm2=0;pokaz(i);});a.addEventListener('focus',()=>{sm2=0;pokaz(i);});
  a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();
    if(!a.getAttribute('href').startsWith('#')){pokaz(i);a.classList.add('ek-klik');setTimeout(()=>location.assign(a.href),tiho.matches?0:320);return;}
    const t=(a.dataset.tochno&&document.getElementById(a.dataset.tochno))||document.getElementById(a.hash.slice(1));
    if(t){t.scrollIntoView({behavior:'instant',block:'start'});try{history.pushState(null,'','#'+t.id);}catch(_){}cel=t;}pokaz(i);a.classList.add('ek-klik');tiho.matches?zakr():setTimeout(zakr,320);});});
dlg.addEventListener('keydown',e=>{const n=[...ssyl,zk],i=n.indexOf(document.activeElement),k={ArrowDown:1,ArrowUp:-1}[e.key];if(k){e.preventDefault();n[(i+k+n.length)%n.length].focus();}});
// страница под меню стоит на месте
const derzhi=e=>{if(dlg.scrollHeight<=dlg.clientHeight+1)e.preventDefault();};dlg.addEventListener('wheel',derzhi,{passive:false});dlg.addEventListener('touchmove',derzhi,{passive:false});
addEventListener('resize',()=>{if(dlg.open){razmer();ris();mesto();forma(vr);cherta(vr);const r=kn.getBoundingClientRect();zk.style.left=r.left+'px';zk.style.top=r.top+'px';}});}

})();
