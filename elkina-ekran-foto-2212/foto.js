// Фото Марии на первом экране: четыре решения (?v=1…4). shirma.js зовёт razmer до раскладки створок и kadr в конце каждого кадра
(()=>{'use strict';
const {hero,scena,el,img,otr,mix,vyh,vhvyh,tiho}=HERO,v=document.documentElement.dataset.v,$=s=>hero.querySelector(s);
const slova=$('.slova'),h1=$('h1'),fam=$('h1 span'),px=n=>n.toFixed(2)+'px',lim=(x,a,b)=>Math.max(a,Math.min(b,x));
const pruzh=x=>1-Math.pow(1-x,3)*Math.cos(x*4.4);            // мягкий вылет с одним перехлёстом
const knopka=(c,imya)=>{const b=el('button',c);b.type='button';b.setAttribute('aria-label',imya);hero.append(b);return b;};
const CVETA=['#ffe600','#ff2e93','#4fdcff','#ff7d1a'];        // цвета створок

const V={
// 1. Цветная капсула в строке имени: раздвигает имя и фамилию, фон берёт цвет створки под курсором
1(){const ph=img('f-kadr.webp',480,480),k=el('span','kaps'),kf=el('i','kf'),kp=el('i','kp');kp.append(ph);k.append(kf,kp);h1.insertBefore(k,fam);
  let A=0,B=0,q=1,sled=5200,shir=0,mob=false,ruka=0;
  const na=c=>{if(c===B||q<1)return;A=B;B=c;q=0;};
  k.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')na((B+1)%4);});k.addEventListener('click',()=>{na((B+1)%4);ruka=1;});
  return{zhdat:[ph],razmer(W,H,m){mob=m;shir=k.offsetWidth+parseFloat(getComputedStyle(k).marginLeft)+parseFloat(getComputedStyle(k).marginRight);},
   kadr(t,d,_,{akt}){
    if(ruka){sled=t+4200;ruka=0;}
    if(akt>=0){na(akt);sled=t+2600;}else if(d&&t>sled){na((B+1)%4);sled=t+3600;}
    q=d?Math.min(1,q+d/620):1;const o=pruzh(otr(t,350,1350)),r=vhvyh(q)*110;
    const zz=lim((1-o)*50,0,50)+'%';kf.style.clipPath=`inset(0 ${zz} round 99em)`;kp.style.clipPath=`inset(-60% ${zz} 0 round 0 0 var(--kr) var(--kr))`;kf.style.background=`radial-gradient(circle at 50% 78%,${CVETA[B]} ${r}%,${CVETA[A]} ${r+.4}%)`;
    ph.style.transform=`translateY(${(1-vyh(otr(t,500,1300)))*70}%) scale(${1+.06*Math.sin(q*Math.PI)})`;
    fam.style.transform=mob?'':`translateX(${px((o-1)*shir)})`;}};},

// 2. Наклейка на створке: лежит в её перспективе, её можно снять и переклеить на любую другую
2(){const nak=()=>{const n=el('div','nak'),p=el('div','nak-p'),l=el('div','nak-l'),f=img('f-kadr.webp',480,480),z=el('div','nak-z');const kr=el('div','nak-f');kr.append(f);l.append(kr);p.append(l,z);n.append(p);return{n,l,z,f};};
  const a=nak(),b=nak();b.n.classList.add('v-ruke');hero.append(b.n);const kn=knopka('nak-kn','Наклейка с фото Марии. Стрелки переклеивают её на другую створку');
  const MESTA=[[.2,.745],[.8,.36],[.78,.66],[.8,.13]],MM=[[.24,.735],[.8,.36],[.76,.62],[.78,.2]];
  let I=null,st=0,u=0,w=0,D=100,otg=.13,ruka=null,let_=null,navel=false,svoe=false,mob=false,poslT=0,nov=true;
  // точка створки (u,w в долях) → экран и обратно
  const naEkran=(s,u,w)=>{const{P,VYS}=I,r=s.r,[x0,z0,g]=s.mesto,X=x0+u*s.w*P*Math.cos(g),Z=z0-u*s.w*P*Math.sin(g),f=r.oko[2]/(r.oko[2]-Z);
    return[r.n.offsetLeft+r.sdvig+r.oko[0]+(X-r.oko[0])*f,r.n.offsetTop+r.oko[1]+(w*VYS*P-r.oko[1])*f,f];};
  const naStvorku=(s,x,y)=>{const{P,VYS}=I,r=s.r,[x0,z0,g]=s.mesto,qx=x-r.n.offsetLeft-r.sdvig,qy=y-r.n.offsetTop,vx=qx-x0,vz=-z0,lx=vx*Math.cos(g)-vz*Math.sin(g),lz=vx*Math.sin(g)+vz*Math.cos(g),[ex,ey,ez]=s.oko,j=lz/(lz-ez);
    return[(lx+(ex-lx)*j)/(s.w*P),(qy+(ey-qy)*j)/(VYS*P)];};
  const vnutri=(s,u,w)=>{const{P,VYS}=I,hu=D*.53/(s.w*P),hw=D*.53/(VYS*P);return[lim(u,Math.min(.5,hu),Math.max(.5,1-hu)),lim(w,hw,1-hw)];};
  const prygni=(n,nu,nw)=>{const p=naEkran(I.ST[st],u,w);let_={x:p[0],y:p[1],t0:poslT};st=n;[u,w]=vnutri(I.ST[n],nu,nw);};
  const dalshe=k=>{if(let_||!I)return;const n=(st+k+4)%4,m=(mob?MM:MESTA)[n];svoe=true;navel=false;prygni(n,...m);HERO.raskryt(n,1500);if(tiho.matches)dispatchEvent(new Event('resize'));};
  kn.addEventListener('pointerenter',e=>{navel=e.pointerType==='mouse';});kn.addEventListener('pointerleave',()=>navel=false);
  kn.addEventListener('pointerdown',e=>{if(!I||let_||e.button)return;const h=hero.getBoundingClientRect(),p=naEkran(I.ST[st],u,w);ruka={x0:e.clientX,y0:e.clientY,x:p[0],y:p[1],bx:p[0],by:p[1],dv:false};kn.setPointerCapture(e.pointerId);});
  kn.addEventListener('pointermove',e=>{if(!ruka)return;const dx=e.clientX-ruka.x0,dy=e.clientY-ruka.y0;if(Math.hypot(dx,dy)>5)ruka.dv=true;ruka.x=ruka.bx+dx;ruka.y=ruka.by+dy;if(ruka.dv&&tiho.matches)dispatchEvent(new Event('resize'));});
  const otpusk=e=>{if(!ruka)return;const r=ruka;ruka=null;if(!r.dv){if(e.type==='pointerup')dalshe(1);return;}
    // куда приклеить: створка под наклейкой, иначе ближайшая
    let n=-1,l=1e9;I.ST.forEach((s,i)=>{const c=naEkran(s,.5,.5),R=I.ryady.find(r=>r.st.includes(s)),j=R.st.indexOf(s),x=r.x-R.n.offsetLeft-R.sdvig,y=r.y-R.n.offsetTop,dx=Math.max(R.kraya[j]-x,0,x-R.kraya[j+1]),dy=Math.max(-y,0,y-R.n.offsetHeight),q=Math.hypot(dx,dy)+Math.hypot(r.x-c[0],r.y-c[1])*.001;if(q<l){l=q;n=i;}});
    svoe=true;const s=I.ST[n],m=vnutri(s,...naStvorku(s,r.x,r.y));st=n;[u,w]=m;let_={x:r.x,y:r.y,t0:poslT,k:260};if(tiho.matches){let_=null;dispatchEvent(new Event('resize'));}};
  kn.addEventListener('pointerup',otpusk);kn.addEventListener('pointercancel',otpusk);
  kn.addEventListener('click',e=>{if(e.detail===0)dalshe(1);});
  kn.addEventListener('keydown',e=>{const k={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(k){e.preventDefault();dalshe(k);}});
  const list=(o,x)=>{o.l.style.clipPath=`inset(0 ${x*100}% 0 0)`;o.z.style.clipPath=`inset(0 0 0 ${(1-x)*100}%)`;o.z.style.transformOrigin=`${(1-x)*100}% 50%`;};
  return{zhdat:[a.f,b.f],razmer(W,H,m){if(m!==mob||nov){svoe=false;}mob=m;nov=false;},
   kadr(t,d,k,info){I=info;poslT=t;const{P,ST,VYS}=info;D=mob?Math.max(84,11*P):10.2*P;hero.style.setProperty('--nd',px(D));
    if(!svoe){st=0;[u,w]=vnutri(ST[0],...(mob?MM:MESTA)[0]);}
    const s=ST[st];if(a.n.parentNode!==s.n)s.n.append(a.n);[u,w]=vnutri(s,u,w);
    if(!d)let_=null;
    const cel=ruka&&ruka.dv?.24:navel?.27:.13;otg+=(cel-otg)*(d?1-Math.pow(.86,d/16.7):1);
    const p=naEkran(s,u,w),vh=otr(t,1500,2050);let X=0,Y=0,M=1,vis=false,x=otg;
    if(ruka&&ruka.dv){vis=true;X=ruka.x;Y=ruka.y;M=1.12;}
    else if(let_){const T=let_.k||620,q=(t-let_.t0)/T;if(q>=1)let_=null;else{vis=true;const e=vhvyh(q);X=mix(let_.x,p[0],e);Y=mix(let_.y,p[1],e)-(let_.k?0:Math.sin(q*Math.PI)*D*.55);M=1+.14*Math.sin(q*Math.PI);x=mix(otg,.3,Math.sin(q*Math.PI));}}
    a.n.style.visibility=vis?'hidden':'';b.n.style.visibility=vis?'visible':'hidden';
    if(vis){b.n.style.transform=`translate(${px(X-D/2)},${px(Y-D/2)}) scale(${M})`;list(b,x);}
    else{const[ex,ey,ez]=s.oko,cx=u*s.w*P,cy=w*VYS*P,g=3.2*P/ez;a.n.style.opacity=Math.min(1,vh*4);
      a.n.style.transform=`translate3d(${cx-D/2+(ex-cx)*g}px,${cy-D/2+(ey-cy)*g}px,${ez*g}px) rotateY(${mob?-s.mesto[2]*.8:0}rad) scale(${(1-g)*mix(1.7,1,pruzh(vh))})`;list(a,mix(.45,x,vh));}
    if(!ruka)kn.style.transform=`translate(${px(p[0]-D/2)},${px(p[1]-D/2)})`;}};},

// 3. Мария выглядывает из-за ширмы над сгибом: тянется за курсором, по нажатию прячется и появляется с другой стороны
3(){const f=img('f-figura.webp',560,560,'vyg');scena.prepend(f);const kn=knopka('vyg-kn','Фото Марии: спрятаться за ширму');
  let S=0,mob=false,a=0,b=0,x=null,nak=0,vys=0,st=1,pr=-1e4,T=0,navel=false,svoya=0;
  kn.addEventListener('pointerenter',e=>navel=e.pointerType==='mouse');kn.addEventListener('pointerleave',()=>navel=false);
  kn.addEventListener('click',()=>{if(T-pr<1500||tiho.matches)return;pr=T;});
  return{zhdat:[f],razmer(W,H,m){mob=m;const R=hero.getBoundingClientRect(),g=document.createRange();g.selectNodeContents($('.slova>p'));const p=g.getBoundingClientRect(),k=$('.knopki').getBoundingClientRect();
     if(m){S=W>600?W*.23:Math.min(168,W*.42);const kr=slova.getBoundingClientRect().right-R.left;a=b=Math.min(kr-S*.47,W-S*.5);}
     else{S=Math.min(W*.155,H*.248);a=p.right-R.left+S*.56;b=k.left-R.left-S*.56;if(b<a)a=b=(a+b)/2;}
     f.style.width=S+'px';x=null;},
   kadr(t,d,k,{ryady,akt,ST}){T=t;const r=ryady[0],e=d?1-Math.pow(.93,d/16.7):1;
    const q=t-pr;if(q>=420&&svoya!==pr){svoya=pr;st*=-1;x=null;}
    const niz=q<420?vhvyh(q/420):q<560?1:1-pruzh(Math.min(1,(q-560)/760)),vh=pruzh(otr(t,1250,2150));
    const sred=(a+b)/2,pol=(b-a)/2,cel=lim(sred+pol*(st*.35+(k.est?k.x*.9:k.x*.25)),a,b);
    if(x===null)x=cel;x+=(cel-x)*e*.6;nak+=((mob?st*-3:lim((cel-x)*.12,-7,7)+k.x*4-st*2)-nak)*e;vys+=((navel?1:0)-vys)*e;
    // верхний край ширмы под этой точкой
    const X=x-r.n.offsetLeft-r.sdvig;let i=0;while(i<r.kraya.length-2&&X>r.kraya[i+1])i++;const kr=r.n.offsetTop+mix(r.verh[i],r.verh[i+1],otr(X,r.kraya[i],r.kraya[i+1]||1));
    const vid=S*(.775+.05*vys)*Math.max(0,Math.min(1.06,vh*(1-niz)));
    f.style.transform=`translate(${px(x-S*.505)},${px(kr-vid)}) rotate(${nak.toFixed(2)}deg)`;f.style.visibility=vid<1?'hidden':'';
    Object.assign(kn.style,{width:px(S*.8),height:px(S*.78),transform:`translate(${px(x-S*.4)},${px(kr-S*.79)})`});}};},

// 4. Бейдж на ленте: висит между именем и фамилией, качается от курсора, его можно оттянуть и отпустить
4(){const lenta=el('div','bej-lenta'),bj=el('div','bej'),v0=el('div','bej-v'),l=el('div','bej-l'),o=el('div','bej-o','Привет!'),ph=img('f-kadr.webp',480,480);
  const foto=el('div','bej-f');foto.append(ph);l.append(el('i'),foto);v0.append(l,o);bj.append(el('b'),v0);hero.append(lenta,bj);const kn=knopka('bej-kn','Бейдж с фото Марии: перевернуть');
  let X0=0,Y0=-30,L=0,w=0,h=0,x=0,y=0,vx=0,vy=0,ruka=null,fl=0,cel=0,obr=0,T=0,mx=null;
  const povorot=()=>{cel=cel?0:1;obr=cel?T+2600:0;if(tiho.matches){fl=cel;obr=0;dispatchEvent(new Event('resize'));}};
  kn.addEventListener('pointerdown',e=>{if(e.button)return;ruka={x0:e.clientX,y0:e.clientY,bx:x,by:y,x,y,dv:false};kn.setPointerCapture(e.pointerId);});
  kn.addEventListener('pointermove',e=>{if(!ruka)return;const dx=e.clientX-ruka.x0,dy=e.clientY-ruka.y0;if(Math.hypot(dx,dy)>5)ruka.dv=true;ruka.x=ruka.bx+dx;ruka.y=ruka.by+dy;});
  const otp=e=>{if(!ruka)return;const d=ruka.dv;ruka=null;if(!d&&e.type==='pointerup')povorot();};kn.addEventListener('pointerup',otp);kn.addEventListener('pointercancel',otp);
  kn.addEventListener('click',e=>{if(e.detail===0)povorot();});
  // курсор, пролетая мимо, толкает бейдж
  hero.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||ruka)return;if(mx!==null){const R=hero.getBoundingClientRect(),dx=e.clientX-mx,ex=e.clientX-R.left-X0-x,ey=e.clientY-R.top-Y0-y;if(Math.abs(ex)<w*.8&&ey>-h*.6&&ey<h*1.1)vx+=lim(dx,-40,40)*7;}mx=e.clientX;});
  return{zhdat:[ph],razmer(W,H,m){const R=hero.getBoundingClientRect(),g=document.createRange();g.setStart(h1.firstChild,0);g.setEnd(h1.firstChild,h1.firstChild.data.trimEnd().length);const a=g.getBoundingClientRect(),b=fam.getBoundingClientRect(),u=Math.min(W/100,H/62.5);
     if(m){w=lim(W*.19,70,120);h=w*1.16;X0=Math.min(W-w/2-14,(a.right-R.left+W)/2);L=Math.max(30,a.top-R.top+a.height*.44-h/2-7)-Y0;}
     else{w=9.5*u;h=w*1.17;X0=(a.right+b.left)/2-R.left;L=14.3*u-Y0;}
     x=0;y=L;vx=vy=0;hero.style.setProperty('--bw',px(w));hero.style.setProperty('--bh',px(h));},
   kadr(t,d){T=t;
    if(!d){x=0;y=L;fl=cel;}else{
     for(let n=4,s=d/4000;n--;){if(ruka&&ruka.dv){const k=1-Math.exp(-s*26),nx=mix(x,ruka.x*Math.min(1,L*1.14/Math.hypot(ruka.x,Math.max(L*.45,ruka.y))),k),ry=Math.max(L*.45,ruka.y),kl=Math.min(1,L*1.14/Math.hypot(ruka.x,ry)),ny=mix(y,ry*kl,k);vx=(nx-x)/s;vy=(ny-y)/s;x=nx;y=ny;continue;}
       const r=Math.hypot(x,y)||1,rr=(vx*x+vy*y)/r,na=r>L?(r-L)*420+Math.max(rr*24,-(r-L)*420):0;vx+=(-x/r*na-vx*1.3+Math.sin(t*.0011)*26)*s;vy+=(2600-y/r*na-vy*2.2)*s;x+=vx*s;y+=vy*s;}
     x=lim(x,-L*1.4,L*1.4);if(obr&&t>obr){cel=0;obr=0;}fl+=(cel-fl)*(1-Math.pow(.88,d/16.7));}
    const vh=pruzh(otr(t,300,1500)),r=Math.hypot(x,y),ug=Math.atan2(-x,y),pod=(1-vh)*(L+h);
    lenta.style.transform=`translate(${px(X0)},${px(Y0-pod)}) rotate(${ug}rad)`;lenta.style.height=px(r+2);
    bj.style.transform=`translate(${px(X0+x-w/2)},${px(Y0+y-pod)}) rotate(${ug*1.15}rad)`;v0.style.transform=`rotateY(${fl*180+lim(vx*.012,-24,24)}deg)`;
    if(!ruka)kn.style.transform=`translate(${px(X0+x-w/2)},${px(Y0+y-pod)}) rotate(${ug*1.15}rad)`;}};}
};
HERO.foto=V[v]();
})();
