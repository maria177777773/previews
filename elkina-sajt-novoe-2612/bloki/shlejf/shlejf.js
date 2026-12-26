// Звёздный шлейф только в подвале (#futer, крупное «Мария Варламова»): выше него и на страницах без подвала искр нет.
// За мышью тянутся искры, на тач-экране разлетаются от касания.
// Нет искр: холст спрятан, кадры не запрашиваются. При reduced-motion выключен.
(()=>{'use strict';
const tiho=matchMedia('(prefers-reduced-motion:reduce)'),MAKS=110,R=32;
const c=document.createElement('canvas'),g=c.getContext('2d');if(!g)return;
c.className='shlejf';c.setAttribute('aria-hidden','true');c.hidden=true;
const sloj='popover'in c;if(sloj)c.setAttribute('popover','manual'); // верхний слой: шлейф виден и над открытым окном
document.body.append(c);
// готовые картинки звёзд: в кадре только drawImage
const zvezdy=['#ffffff','#ffe14a','#ff6fae','#8fe3ff'].map(cvet=>{
  const s=document.createElement('canvas');s.width=s.height=R*2;const k=s.getContext('2d');k.translate(R,R);
  const o=k.createRadialGradient(0,0,0,0,0,R);o.addColorStop(0,cvet+'99');o.addColorStop(.35,cvet+'2e');o.addColorStop(1,cvet+'00');
  k.fillStyle=o;k.fillRect(-R,-R,R*2,R*2);
  k.fillStyle=cvet;k.beginPath();k.moveTo(0,-R*.92);let ox=0,oy=-1;
  for(const[x,y]of[[1,0],[0,1],[-1,0],[0,-1]]){k.quadraticCurveTo(R*.1*(x+ox),R*.1*(y+oy),R*.92*x,R*.92*y);ox=x;oy=y;}
  k.fill();return s;});
let iskry=[],id=0,bylo=0,m=1,okno=null,px=0,py=0,est=false,put=0,ekonom=1,gr=null;
const sl=(a,b)=>a+Math.random()*(b-a);
const podval=document.getElementById.bind(document,'futer');
const vPodvale=e=>!!(e.target instanceof Element&&e.target.closest('#futer'));
const verh=()=>{const f=podval();return f?f.getBoundingClientRect().top:Infinity;};
const razmer=()=>{m=Math.min(devicePixelRatio||1,1.5);c.width=Math.round(innerWidth*m);c.height=Math.round(innerHeight*m);gr=null;};
const naverh=()=>{okno=document.querySelector('dialog[open]');if(sloj){if(c.matches(':popover-open'))c.hidePopover();c.showPopover();}};
const pusk=()=>{
  if(id){if(document.querySelector('dialog[open]')!==okno)naverh();return;}
  if(c.width!==Math.round(innerWidth*m)||c.height!==Math.round(innerHeight*m)||bylo===0)razmer();
  c.hidden=false;naverh();bylo=performance.now();id=requestAnimationFrame(kadr);};
const stop=()=>{cancelAnimationFrame(id);id=0;iskry=[];g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);gr=null;if(sloj&&c.matches(':popover-open'))c.hidePopover();c.hidden=true;};
const iskra=(x,y,vx,vy,r,zhizn)=>{if(iskry.length>=MAKS)iskry.shift();
  iskry.push({x,y,vx,vy,r,zhizn,t:0,u:sl(0,1.6),w:sl(-2.4,2.4),z:zvezdy[Math.random()<.45?0:1+Math.floor(Math.random()*3)],f:sl(0,6)});};
function kadr(t){
  const sh=t-bylo,dt=Math.min(50,Math.max(0,sh))/1000;bylo=t;
  ekonom+=((sh>30?.4:1)-ekonom)*.1; // страница занята: искр меньше
  g.setTransform(m,0,0,m,0,0);
  if(gr)g.clearRect(gr[0],gr[1],gr[2]-gr[0],gr[3]-gr[1]);gr=null;
  const kraj=verh();
  iskry=iskry.filter(i=>(i.t+=dt)<i.zhizn&&i.y-i.r>=kraj); // выше подвала искры гаснут
  if(!iskry.length){stop();return;}
  const tr=Math.exp(-2.6*dt);let a=1e9,b=1e9,d=-1e9,e=-1e9;
  for(const i of iskry){
    i.vx*=tr;i.vy=i.vy*tr+70*dt;i.x+=i.vx*dt;i.y+=i.vy*dt;i.u+=i.w*dt;
    const q=i.t/i.zhizn,r=i.r*Math.min(1,q*8+.35)*(1-q*q)*(.82+.18*Math.sin(i.t*22+i.f));
    if(r<.3)continue;
    const cs=Math.cos(i.u)*m,sn=Math.sin(i.u)*m;
    g.setTransform(cs,sn,-sn,cs,i.x*m,i.y*m);g.globalAlpha=Math.min(1,(1-q)*1.6);g.drawImage(i.z,-r,-r,r*2,r*2);
    const p=r*1.45+2;a=Math.min(a,i.x-p);b=Math.min(b,i.y-p);d=Math.max(d,i.x+p);e=Math.max(e,i.y+p);
  }
  g.globalAlpha=1;if(d>a)gr=[a,b,d,e];
  id=requestAnimationFrame(kadr);
}
const vzryv=(x,y,n)=>{for(let i=0;i<n;i++){const u=i/n*6.283+sl(-.3,.3),v=sl(70,250);iskra(x,y,Math.cos(u)*v,Math.sin(u)*v-30,sl(7,17),sl(.45,.95));}pusk();};
addEventListener('pointermove',e=>{
  if(tiho.matches)return;
  if(!vPodvale(e)){est=false;return;}
  const x=e.clientX,y=e.clientY;
  if(!est){est=true;px=x;py=y;return;}
  const dx=x-px,dy=y-py,l=Math.hypot(dx,dy);
  if(l>500){px=x;py=y;return;}
  const shag=15/ekonom;put+=l;const n=Math.min(10,Math.floor(put/shag));
  if(n){put=0;for(let i=1;i<=n;i++){const k=i/n;iskra(px+dx*k+sl(-5,5),py+dy*k+sl(-5,5),dx*1.2+sl(-26,26),dy*1.2+sl(-26,26),sl(5,15),sl(.4,.95));}pusk();}
  px=x;py=y;
},{passive:true,capture:true});
addEventListener('pointerdown',e=>{if(tiho.matches||!vPodvale(e))return;est=true;px=e.clientX;py=e.clientY;put=0;vzryv(px,py,e.pointerType==='mouse'?8:14);},{passive:true,capture:true});
document.documentElement.addEventListener('pointerleave',()=>{est=false;});
addEventListener('pointercancel',()=>{est=false;},{passive:true});
addEventListener('resize',()=>{if(id)razmer();else bylo=0;},{passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&id)stop();});
tiho.addEventListener('change',()=>{if(tiho.matches&&id)stop();});
})();
