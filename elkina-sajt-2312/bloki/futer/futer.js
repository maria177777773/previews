// Футер: живой верхний край, фото в кляксе, имя с волной толщины букв. Стоит, когда ушёл с экрана
(()=>{'use strict';
const ft=document.getElementById('futer');if(!ft)return;
const $=s=>ft.querySelector(s),tiho=matchMedia('(prefers-reduced-motion:reduce)'),myshka=matchMedia('(hover:hover)');
const put=$('.ft-kraj path'),foto=$('.ft-foto'),plasty=foto?[...foto.querySelectorAll(':scope>i,:scope>img')]:[],rama=$('.ft-rama'),imya=$('.ft-imya'),slova=[...imya.children];
imya.setAttribute('role','text');
const bukvy=slova.flatMap(s=>{const t=s.textContent;s.textContent='';return[...t].map(c=>{const b=document.createElement('b');b.textContent=c;s.append(b);return b;});});
let mesta=[],vidno=false,id=0,kx=-1e4,ky=-1e4,sila=0,cel=0;
let rx=0,ry=0,crx=0,cry=0;
const TOL=[250,700],PLOTNO=.955;
// ширина каждой буквы закреплена по жирному начертанию: при волне строка не дёргается
const razmer=()=>{
  imya.style.fontSize='100px';for(const b of bukvy){b.style.width='';b.style.margin='';b.style.fontWeight=600;}
  const w=bukvy.map(b=>b.getBoundingClientRect().width*PLOTNO);bukvy.forEach((b,i)=>{b.style.width=(w[i]/100).toFixed(4)+'em';});
  const est=imya.clientWidth,stolb=getComputedStyle(slova[0]).display==='block',shir=slova.map(s=>s.getBoundingClientRect().width);
  const nado=stolb?Math.max(...shir):slova[1].getBoundingClientRect().right-slova[0].getBoundingClientRect().left;imya.style.fontSize=(100*est/nado).toFixed(2)+'px';
  const o=ft.getBoundingClientRect();mesta=bukvy.map(b=>{const r=b.getBoundingClientRect();return[r.left+r.width/2-o.left,r.top+r.height/2-o.top];});};
const kontur=(t,n)=>{const N=28,P=[],fw=plasty[n].offsetWidth,fh=plasty[n].offsetHeight;let d='';
  for(let i=0;i<N;i++){const a=i/N*Math.PI*2,k=.925+.032*Math.sin(3*a+t/1500+n*2)+.024*Math.sin(4*a-t/1150+n)+.018*Math.sin(2*a+t/2100-n);P.push([fw/2*(1+Math.cos(a)*k),fh/2*(1+Math.sin(a)*k)]);}
  for(let i=0;i<=N;i++){const a=P[i%N],b=P[(i+1)%N],x=((a[0]+b[0])/2).toFixed(1),y=((a[1]+b[1])/2).toFixed(1);d+=i?`Q${a[0].toFixed(1)} ${a[1].toFixed(1)} ${x} ${y}`:`M${x} ${y}`;}
  return`path("${d}Z")`;};
const kraj=t=>{const N=12,Y=i=>70+30*Math.sin(i*.95+t/1700)+22*Math.sin(i*1.7-t/2300)+12*Math.sin(i*2.9+t/1300);let d=`M0 150V${Y(0).toFixed(1)}`;
  for(let i=0;i<N;i++){const a=i*1440/N,b=(i+1)*1440/N,x=(a+b)/2;d+=`C${x} ${Y(i).toFixed(1)} ${x} ${Y(i+1).toFixed(1)} ${b} ${Y(i+1).toFixed(1)}`;}put.setAttribute('d',d+'V150Z');};
const visit=t=>{if(!rama)return;rx+=(crx-rx)*.07;ry+=(cry-ry)*.07;const q=Math.sin(t/1500);
  rama.style.transform=`rotateX(${rx.toFixed(2)}deg) rotateY(${(ry+q*2.2).toFixed(2)}deg) rotate(${(Math.sin(t/1900)*.7).toFixed(2)}deg)`;
  rama.style.setProperty('--ft-blik',(.5+ry/22+Math.sin(t/2600)*.42).toFixed(3));};
const kadr=t=>{kraj(t);visit(t);plasty.forEach((p,i)=>{p.style.clipPath=kontur(t,i);});
  sila+=(cel-sila)*.08;const r=imya.offsetHeight*1.1||200;
  bukvy.forEach((b,i)=>{const v=.5+.5*Math.sin(t/900-i*.55),m=mesta[i],d=Math.hypot(m[0]-kx,m[1]-ky),u=Math.exp(-d*d/(r*r*.5)),k=v*(1-sila)+u*sila;b.style.fontWeight=Math.round(TOL[0]+(TOL[1]-TOL[0])*k);});};
const shag=t=>{id=0;kadr(t);if(vidno&&!tiho.matches)id=requestAnimationFrame(shag);};
const pusk=()=>{if(tiho.matches){kraj(0);plasty.forEach((p,i)=>{p.style.clipPath=kontur(0,i);});bukvy.forEach(b=>{b.style.fontWeight=500;});}else if(vidno&&!id)id=requestAnimationFrame(shag);};
ft.addEventListener('pointermove',e=>{if(!foto||!myshka.matches)return;const r=foto.getBoundingClientRect(),z=v=>Math.max(-1,Math.min(1,v));cry=9*z((e.clientX-r.left-r.width/2)/(innerWidth*.5));crx=-7*z((e.clientY-r.top-r.height/2)/(innerHeight*.5));});
ft.addEventListener('pointerleave',()=>{crx=cry=0;});
imya.addEventListener('pointermove',e=>{if(!myshka.matches)return;const o=ft.getBoundingClientRect();kx=e.clientX-o.left;ky=e.clientY-o.top;cel=1;});
imya.addEventListener('pointerleave',()=>{cel=0;});
new IntersectionObserver(z=>{vidno=z[z.length-1].isIntersecting;ft.toggleAttribute('data-idet',vidno&&!tiho.matches);pusk();},{rootMargin:'80px'}).observe(ft);
let sh=0;new ResizeObserver(()=>{if(ft.clientWidth===sh)return;sh=ft.clientWidth;razmer();kraj(0);pusk();}).observe(ft);
document.fonts?.load('600 40px Geologica','Мария').then(()=>{razmer();pusk();}).catch(()=>{});
tiho.addEventListener('change',pusk);
})();

// Мультяшная Мария: меняет позы, поворачивается к курсору; без курсора слегка покачивается. Стоит, когда футера не видно
(()=>{'use strict';
const ft=document.getElementById('futer'),m=ft&&ft.querySelector('.ft-m');if(!m)return;
const telo=m.querySelector('.ft-m-telo'),pozy=[...m.querySelectorAll('.ft-m-poza')],tab=m.querySelector('.ft-m-tab'),tiho=matchMedia('(prefers-reduced-motion:reduce)'),myshka=matchMedia('(hover:hover)');
const DOLGO=[3400,3000,1700]; // машет, показывает на табличку, подмигивает
let id=0,taimer=0,n=0,vidno=false,x=0,y=0,cx=0,cy=0,kursor=false,nadTab=false;
const poza=k=>{if(k===n)return;n=k;
  Promise.all([...pozy[k].querySelectorAll('img')].map(i=>{i.loading='eager';return i.decode().catch(()=>{});})).then(()=>{if(n===k)pozy.forEach((p,i)=>p.classList.toggle('ft-m-est',i===k));});
  if(!tiho.matches)telo.animate([{scale:'1 1'},{scale:'1.012 .985'},{scale:'.996 1.01'},{scale:'1 1'}],{duration:420,easing:'ease-out'});};
const dalshe=()=>{clearTimeout(taimer);if(!vidno||tiho.matches)return;taimer=setTimeout(()=>{if(!nadTab)poza((n+1)%pozy.length);dalshe();},DOLGO[n]);};
const kadr=t=>{id=0;const q=Math.sin(t/1700);x+=((kursor?cx:q*.45)-x)*.07;y+=((kursor?cy:0)-y)*.07;
  telo.style.transform=`translateX(${(x*1.1).toFixed(2)}%) rotateY(${(x*9).toFixed(2)}deg) rotateX(${(-y*3).toFixed(2)}deg)`;
  if(vidno&&!tiho.matches)id=requestAnimationFrame(kadr);};
const pusk=()=>{if(tiho.matches){clearTimeout(taimer);telo.style.transform='';poza(0);return;}if(vidno&&!id)id=requestAnimationFrame(kadr);dalshe();};
addEventListener('pointermove',e=>{if(!vidno||!myshka.matches||e.pointerType==='touch')return;const r=m.getBoundingClientRect(),z=v=>Math.max(-1,Math.min(1,v));
  kursor=true;cx=z((e.clientX-r.left-r.width/2)/(innerWidth*.5));cy=z((e.clientY-r.top-r.height*.35)/(innerHeight*.6));},{passive:true});
document.documentElement.addEventListener('pointerleave',()=>{kursor=false;});
const nad=v=>()=>{nadTab=v;if(v&&!tiho.matches)poza(1);dalshe();};
tab.addEventListener('pointerenter',nad(true));tab.addEventListener('pointerleave',nad(false));tab.addEventListener('focus',nad(true));tab.addEventListener('blur',nad(false));
new IntersectionObserver(z=>{vidno=z[z.length-1].isIntersecting;pusk();},{threshold:.15}).observe(m);
tiho.addEventListener('change',pusk);
})();
