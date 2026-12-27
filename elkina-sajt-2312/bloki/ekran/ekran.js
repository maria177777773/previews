// Блок «Первый экран»: «Ширма» (четыре створки раскладываются гармошкой, створка под курсором шире) и бегущие строки.
// Работает только внутри #ekran, глобальных имён нет. Папка со снимками: data-img на #ekran.
(()=>{'use strict';
const blok=document.getElementById('ekran');if(!blok)return;
const $=s=>blok.querySelector(s),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;};
const tiho=matchMedia('(prefers-reduced-motion:reduce)'),mobQ=matchMedia('(max-width:900px),(max-aspect-ratio:1/1)');
const hero=$('.ek-hero'),scena=$('.ek-scena'),BAZA=blok.dataset.img||'img/';

// время сцены: ?ek-t=1200 замораживает кадр, ?ek-mx=-1..1&ek-my= ставит курсор (для съёмки)
const q=new URLSearchParams(location.search),chislo=k=>q.has(k)&&isFinite(q.get(k))?+q.get(k):null;
const stoit=chislo('ek-t'),KONEC=9000;
const otr=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))),mix=(a,b,k)=>a+(b-a)*k;
const vyh=x=>1-Math.pow(1-x,3),vhvyh=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
let shag=null,razm=null,id=0,T=0,pt=0,vid=true,est=false,cx=0,cy=0;
const k={x:0,y:0,est:false};
const zamer=()=>{const W=hero.clientWidth,H=hero.clientHeight;razm&&razm(W,H,mobQ.matches);};
const cikl=now=>{id=0;if(!shag||!vid||document.hidden||tiho.matches||stoit!==null)return;
  const d=Math.min(50,now-(pt||now));pt=now;T+=d;const s=T/1000;
  const tx=est?cx:Math.sin(s*.42)*.42,ty=est?cy:Math.cos(s*.33)*.38-.38*Math.max(0,1-s);
  const p=1-Math.pow(.945,d/16.7);k.x+=(tx-k.x)*p;k.y+=(ty-k.y)*p;k.est=est;shag(T,d,k);id=requestAnimationFrame(cikl);};
const go=()=>{if(!shag)return;if(tiho.matches||stoit!==null){k.x=chislo('ek-mx')||0;k.y=chislo('ek-my')||0;k.est=q.has('ek-mx')||q.has('ek-my');shag(stoit!==null&&!tiho.matches?stoit:KONEC,0,k);return;}
  if(!id){pt=0;id=requestAnimationFrame(cikl);}};
hero.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;est=true;const r=hero.getBoundingClientRect();cx=(e.clientX-r.left)/r.width*2-1;cy=(e.clientY-r.top)/r.height*2-1;});
hero.addEventListener('pointerleave',()=>est=false);
new IntersectionObserver(e=>{vid=e[e.length-1].isIntersecting;if(vid)go();}).observe(hero);
document.addEventListener('visibilitychange',go);tiho.addEventListener('change',go);
let rid=0;addEventListener('resize',()=>{cancelAnimationFrame(rid);rid=requestAnimationFrame(()=>{zamer();go();});});

// чат бота как функция времени: chat(узел,сценарий) возвращает f(t)
const chat=(uzel,sc)=>{
  uzel.classList.add('ek-chat');const h=el('header'),st=el('small','','бот');h.append(el('b','',sc.imya),st);
  const o=el('div','ek-chat-o'),l=el('div','ek-chat-l');o.append(l);uzel.append(h,o);
  let vsego=0;const sob=sc.repliki.map((r,i)=>{const est0=i<(sc.srazu||0);let a,b;
    if(est0){a=b=0;}else{a=vsego;b=a+(r.ya?Math.max(260,r.ya.length*42):(r.dumaet||1100));vsego=b+(r.pauza||650);}
    return{r,a:a+(est0?0:sc.nachalo||0),b:b+(est0?0:sc.nachalo||0),est0};});
  const period=vsego+(sc.nachalo||0)+(sc.derzhat||6500);
  const uzly=sob.map(({r})=>{let p;if(r.ya!=null)p=el('p','ek-ya',r.ya);else if(r.fajl){p=el('p','ek-fajl');if(r.moj)p.classList.add('ek-ya');p.append(el('i','',r.tip||'PDF'),el('span','',r.fajl));if(r.itog)p.append(el('strong','',r.itog));}else p=el('p','',r.b);p.hidden=true;return p;});
  const toch=el('p','ek-tochki');for(let i=0;i<3;i++)toch.append(el('i'));toch.hidden=true;l.append(...uzly,toch);
  let kl='',vl;
  const kadrChata=t=>{let tt=t%period,ks='';const sost=sob.map(({r,a,b,est0},i)=>est0||tt>=b?2:tt>=a?(r.ya!=null?1+Math.floor((tt-a)/(b-a)*r.ya.length)/1000:1):0);
    ks=sost.join();const dum=sost.findIndex((x,i)=>x===1&&sob[i].r.ya==null&&!sob[i].r.moj);
    if(ks!==kl){kl=ks;sost.forEach((x,i)=>{const p=uzly[i],r=sob[i].r,vidn=x>0&&!(r.ya==null&&x<2);p.hidden=!vidn;p.style.display=vidn?'':'none';if(r.ya!=null)p.textContent=x<2?r.ya.slice(0,Math.round((x-1)*1000)):r.ya;});
      toch.style.display=dum<0?'none':'';toch.hidden=dum<0;st.textContent=dum<0?'бот':'печатает';vl=NaN;}
    if(vl!==l.offsetTop){vl=l.offsetTop;for(const p of uzly)if(!p.hidden)p.classList.toggle('ek-srez',vl+p.offsetTop<0);} // створка сжалась: верхнее сообщение прячем целиком, а не режем
    if(dum>=0)[...toch.children].forEach((n,i)=>n.style.opacity=.4+.6*Math.max(0,Math.sin(tt/160-i*.9)));
    sob.forEach((s,i)=>{if(s.est0)return;const n=s.r.ya!=null?s.a:s.b,x=vyh(otr(tt,n,n+300));uzly[i].style.transform=x<1?`translateY(${(1-x)*14}px)`:'';});
  };kadrChata.period=period;kadrChata.sob=sob;return kadrChata;};
const SC={
 kp:{imya:'Бот КП',srazu:4,nachalo:1500,repliki:[{ya:'КП на Формулу 1, 100 чел'},{b:'Логистика 20К, ок?'},{ya:'ок'},{b:'Персональная скидка?'},{ya:'Пропустить'},{fajl:'КП Формула 1.pdf',itog:'ИТОГО: 352 000 руб.',dumaet:1500}]}};

const dpr=()=>Math.min(2,devicePixelRatio||1);
const img=(f,w,h,c)=>{const i=new Image(w,h);i.decoding='async';i.alt='';i.src=BAZA+f;if(c)i.className=c;return i;};
const start=async({zhdat=[],razmer,kadr:f})=>{await Promise.race([Promise.allSettled([...zhdat.map(i=>i.decode()),document.fonts?document.fonts.ready:0]),new Promise(r=>setTimeout(r,stoit!==null?15000:1500))]);
  shag=f;razm=razmer;zamer();go();hero.dataset.gotovo='1';};

// ---------- ширма
const PI=Math.PI,NS='http://www.w3.org/2000/svg';
const znak=(id,vb,c)=>{const s=document.createElementNS(NS,'svg'),u=document.createElementNS(NS,'use');s.setAttribute('viewBox',vb);if(c)s.setAttribute('class',c);u.setAttribute('href','#ek-z-'+id);s.append(u);return s;};
const sloj=(c,...d)=>{const e=el('div','z '+c);e.append(...d);return e;};
const stvorka=c=>{const n=el('div','ek-st '+c),f=el('div','f'),s=el('i','svet');n.append(f);return{n,f,s,c};};

const znaki=fetch(BAZA+'znaki.svg').then(r=>r.text()).then(t=>{const d=el('div');d.hidden=true;d.style.display='none';d.innerHTML=t;scena.prepend(d);}).catch(()=>{});

// Че
// исходный снимок обрезан по плечу: продолжаю силуэт до низа створки
const plecho=znak('che','0 0 1092 1400'),pl=document.createElementNS(NS,'path');pl.setAttribute('d','M3 928C-80 950-170 1000-215 1110-250 1200-268 1300-276 1400L3 1400Z');pl.setAttribute('fill','#111');plecho.prepend(pl);
// и справа у сгиба: плечо уходит вниз дугой, а не обрывается по линейке
const pr2=pl.cloneNode();pr2.setAttribute('d','M1080 1096C1124 1112 1158 1150 1174 1218 1188 1280 1194 1340 1196 1400L1080 1400Z');plecho.prepend(pr2);
const che=stvorka('che'),lico=sloj('lico',plecho),z1=sloj('z1',znak('che1','0 0 4726 1031')),z2=sloj('z2',znak('che2','0 0 4206 810'));
che.n.append(z1,z2,lico);
// фон, круг, блик на лице
const CVET=[['#d4ff3a','#ff2e88'],['#ffe600','#ff3b1f'],['#38e1ff','#ffe600'],['#ffffff','#ff2a1a']];
// «Человеки»
const chel=stvorka('chel'),l1=img('l1.webp',540,539,'l1'),l2=img('l2.webp',540,419,'l2'),l3=img('l3.webp',540,468,'l3'),slovo=sloj('slovo',znak('chel','0 0 6217 607')),podpis=el('div','podp','BTL-персонал на ивенты'),podp=sloj('podp-sloj',podpis);
chel.n.append(slovo,l1,l3,l2,podp);
// HR-панель
const hr=stvorka('hr'),cv=document.createElement('canvas'),c2=document.createElement('canvas');hr.f.append(cv,c2);
const zg=sloj('zg');zg.innerHTML='<svg viewBox="0 0 40 40" fill="none" stroke-width="5.6" stroke-linecap="round"><path stroke="#78e6da" d="M4 7C22 7 12 20 34 20"/><path stroke="#ab97ff" d="M4 20C14 2 23 20 34 20"/><path stroke="#ff805f" d="M4 33C22 33 12 20 34 20"/></svg><span>HR-панель</span>';
const ETAPY=[['Отклики',640],['Беседы',186],['Встречи',52],['Вышли',8]].map(([t,n])=>{const b=el('b','','0'),e=sloj('et',b,el('span','',t));return{e,b,n};});
const pole=sloj('pole','менеджер продаж',el('i'));
hr.n.append(zg,...ETAPY.map(x=>x.e),pole);
// боты
const boty=stvorka('boty'),okno=el('div');const chatF=chat(okno,{...SC.kp,srazu:3,nachalo:1500});
const zb=sloj('zg','Боты');boty.n.append(zb,okno);

const ST=[che,chel,hr,boty];for(const s of ST)s.n.append(s.s);
let ql=1,qp=1,ryady=[],P=14,VYS=32,mob=false,akt=-1,D=18,tochki=[];
const ryad=(st,znak0)=>{const n=el('div','ek-ryad'),t=el('i','ek-ten'),sh=el('div','ek-sh');sh.append(...st.map(s=>s.n));n.append(t,sh);scena.append(n);return{n,sh,t,st,znak0};};

const razmer=(W,H,m)=>{
  const R=hero.getBoundingClientRect();mob=m&&W<=600;scena.querySelectorAll('.ek-ryad').forEach(x=>x.remove());akt=-1;
  if(m&&!mob){ // планшет и лежачий телефон: все четыре створки в одну строку под словами
    const y=$('.ek-knopki').getBoundingClientRect().bottom-R.top,u=W/97;P=u;VYS=Math.max(31.4,Math.min(41,(H-y)/u-7));ryady=[ryad(ST,-1)];const r=ryady[0];r.sum=88.5;r.dol=[21,22,24.3,21.2];r.d=17;
    Object.assign(r.n.style,{left:(W-88.5*u)/2+'px',top:y+Math.max(3.5*u,(H-y-VYS*u)/2)+'px',width:88.5*u+'px',height:VYS*u+'px'});
  }else if(!m){const u=Math.min(W/100,H/62.5);P=u;VYS=31.4;ryady=[ryad(ST,-1)];const r=ryady[0];r.sum=88.5;r.dol=[21,22,24.3,21.2];r.d=17;
    Object.assign(r.n.style,{left:(W-88.5*u)/2+'px',top:Math.max(27.4*u,H-(VYS+3.4)*u)+'px',width:88.5*u+'px',height:VYS*u+'px'});
  }else{const y=$('.ek-knopki').getBoundingClientRect().bottom-R.top,zaz=Math.max(12,W*.035);
    const sum=26.2;P=W/2/sum*1.055;const h=Math.min((H-y-zaz*3.2-14)/2,31*P);VYS=h/P;
    ryady=[ryad([che,chel],1),ryad([hr,boty],1)];ryady.forEach((r,i)=>{r.sum=2*sum;r.dol=i?[27.4,25]:[25.6,26.8];r.d=11;
      Object.assign(r.n.style,{left:(W-2*sum*P)/2+'px',top:y+zaz*1.9+i*(h+zaz)+'px',width:2*sum*P+'px',height:h+'px'});});}
  ql=mob?Math.min(1,(VYS-12.6)/15.7):1;qp=mob?Math.min(1,(VYS-9.4)/17.5):1; // низкий экран: фигуры меньше, чтобы не заходили на надписи
  scena.style.setProperty('--ek-p',P+'px');
  for(const r of ryady){r.X=r.dol.slice();r.D=r.d;r.sh.style.perspective=(mob?62:100)*P+'px';
    Object.assign(r.t.style,{left:'-2%',width:'104%',height:9*P+'px',bottom:-4.6*P+'px'});}
  const top=mob?6.2:7.6,shag=(VYS-top-(mob?5.4:6.4))/4;ETAPY.forEach((x,i)=>{x.y=top+i*shag;x.e.style.top=x.y*P+'px';x.s=(x.y+1.4)/(VYS-(mob?4.9:6.2));});
  c2.width=Math.round(30*P*dpr());c2.height=Math.round(VYS*P*dpr());cv.width=300;cv.height=Math.round(300*VYS/30);bufer=null;
};

// ленты: три широкие ленты закручены вокруг оси воронки и сходятся в строку вакансии
const LEN=[[103,212,226,120,190,250],[150,140,250,250,170,236],[250,96,150,255,150,40]];let bufer=null,x2=null,x1=null;
const os=s=>mix(.73,.5,vhvyh(Math.max(0,(s-.35)/.65)));              // ось: доля ширины
const rad=s=>.028+.30*Math.pow(1-Math.min(1,s),1.35);                  // радиус витка, доля ширины
const ugol=(i,s,t)=>i*2*PI/3+4.6*s+4.2*s*s-t*.00062;
const lenty=(t,rost,k)=>{
  const w=cv.width,h=cv.height;x1=x1||cv.getContext('2d',{alpha:false});bufer=bufer||x1.createImageData(w,h);const b=bufer.data;new Uint32Array(b.buffer).fill(0xfffdf7f4);
  const niz=h*(1-(mob?3:4)/VYS),y1=Math.min(niz,niz*rost);
  for(let y=0;y<y1;y++){const s=y/niz,R=rad(s)*w*(1+.10*k.y),cx=os(s)*w+k.x*w*.035*Math.sin(s*PI),gas=Math.min(1,(y1-y)/26+(rost>=1?1:0));
    const sl=[0,1,2].map(i=>{const f=ugol(i,s,t);return{i,f,z:Math.sin(f)};}).sort((a,c)=>a.z-c.z);
    for(const{i,f,z}of sl){const dx=R*Math.sin(f)*(4.6+8.4*s)/niz,x=cx+R*Math.cos(f)*1.0,per=(z+1)/2;
      const r=(w*(.010+.088*Math.pow(1-s,1.15)))*(.42+.58*Math.abs(z))*Math.sqrt(1+dx*dx*.55),m=mix(5+16*(1-s),1.6,per)*Math.sqrt(1+dx*dx*.55); // край мягкий поперёк ленты: на пологих витках без ступенек
      const c=LEN[i],q=.5+.5*Math.sin(s*7+i*2.1-t*.0009),glint=70*Math.exp(-Math.pow((s-((t*.00033+i/3)%1.5-.2))/.07,2));
      const a0=Math.max(0,Math.floor(x-r-m*2)),a1=Math.min(w-1,Math.ceil(x+r+m*2)),al=gas*mix(.62,.97,per),bel=mix(.42,0,per);
      let cr=mix(c[0],c[3],q),cg=mix(c[1],c[4],q),cb=mix(c[2],c[5],q);cr=mix(cr,244,bel);cg=mix(cg,247,bel);cb=mix(cb,253,bel);
      for(let j=a0,p=4*(y*w+a0);j<=a1;j++,p+=4){const e=Math.max(0,Math.abs(j-x)-r)/m,o=al/(1+e*e*(2+e*e*2)),v=(j-x)/r,sv=v<-.15?46*Math.max(0,1-Math.pow((v+.58)/.4,2)):v>.3?-34*Math.min(1,(v-.3)/.8):0;
        b[p]+=(Math.min(255,cr+glint+sv)-b[p])*o;b[p+1]+=(Math.min(255,cg+glint+sv)-b[p+1])*o;b[p+2]+=(Math.min(255,cb+glint+sv*.6)-b[p+2])*o;}
    }}
  x1.putImageData(bufer,0,0);
};
// карточки кандидатов едут по лентам; на каждом этапе часть сходит вбок
const IM=['АС','ДВ','МК','ЕЛ','ИТ','ОН','ПР','СГ','ЛБ','ВЖ','НК','РА','ТЮ','КФ'];
const lyudi=(t,rost)=>{const g=x2=c2.getContext('2d'),w=c2.width,h=c2.height,niz=h*(1-(mob?3:4)/VYS),e=w/30;g.clearRect(0,0,w,h);g.textAlign='center';g.textBaseline='middle';
  const n=mob?9:14;for(let i=0;i<n;i++){const kr=(t*.00011+i/n)%1,s=.2+kr*.8,do_=[.45,.66,1.2,.5,.42,.8,.62][i%7];if(s>rost*1.02)continue;
    const f=ugol(i%3,s,t)+.12,z=Math.sin(f),uh=Math.max(0,(s-do_)/.13);if(uh>=1||s>.97)continue;
    const x=(os(s)+rad(s)*Math.cos(f))*w+uh*uh*w*.2,y=s*niz,r=e*mix(1.5,.85,s)*mix(.82,1.08,(z+1)/2)*(1-uh*.3),a=Math.min(1,(s-.2)/.06)*(1-uh)*Math.min(1,(.97-s)/.06)*mix(.55,1,(z+1)/2)*Math.min(1,Math.max(0,(y-r-6.6*e)/e))*Math.min(1,Math.max(0,(x-r-mix(20.5,11.5,s)*w/hr.w)/e));if(a<=0)continue;
    g.globalAlpha=a;g.shadowColor='rgba(50,40,120,.3)';g.shadowBlur=e*.9;g.shadowOffsetY=e*.3;g.fillStyle='#fff';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.shadowColor='transparent';
    g.fillStyle='#1c2440';g.font=`600 ${r*.86}px Geologica,sans-serif`;g.fillText(IM[i],x,y+r*.05);}
  g.globalAlpha=1;};

// какая створка под курсором: по видимым краям
const popal=(x,y)=>{for(const r of ryady){if(!r.kraya)continue;const b=r.n.getBoundingClientRect();if(y<b.top-P||y>b.bottom+2*P)continue;for(let i=0;i<r.st.length;i++)if(x>=b.left+r.kraya[i]&&x<b.left+r.kraya[i+1])return ST.indexOf(r.st[i]);}return -1;};
hero.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')akt=e.target.closest('a')?-1:popal(e.clientX,e.clientY);});
hero.addEventListener('pointerleave',()=>akt=-1);
hero.addEventListener('click',e=>{if(!mob||e.target.closest('a'))return;const n=popal(e.clientX,e.clientY);akt=n===akt?-1:n;});

let naz=ST.map(()=>0);
const kadr=(t,d,k)=>{
  if(!d&&k.est){const b=hero.getBoundingClientRect();akt=popal(b.left+(k.x+1)/2*b.width,b.top+(k.y+1)/2*b.height);}
  const pr=d?1-Math.pow(.9,d/16.7):1;
  for(let povt=!d&&k.est?2:1;povt--;)for(const r of ryady){
    const ia=r.st.indexOf(ST[akt]),n=r.st.length,shir=n===4?32:r.sum*.585,ost=ia<0?0:(r.sum-shir)/(r.sum-r.dol[ia]);
    r.D+=((ia<0?r.d:r.d*.8)-r.D)*pr;
    let x=0,z=0;const T=[[0,0]];
    r.st.forEach((s,i)=>{r.X[i]+=((ia<0?r.dol[i]:i===ia?shir:r.dol[i]*ost)-r.X[i])*pr;
      const j=ST.indexOf(s),q=otr(t,120+j*130,1420+j*130),o=1-Math.pow(1-q,3.4)*Math.cos(q*3.6),w=Math.hypot(r.X[i],r.D),a=mix(88*PI/180,Math.atan2(r.D,r.X[i]),o),zn=(i%2?-1:1)*r.znak0;
      s.w=w;s.a=a;s.zn=zn;x+=w*Math.cos(a);z+=zn*w*Math.sin(a);T.push([x,z]);});
    const zs=T.map(p=>p[1]),zc=(Math.min(...zs)+Math.max(...zs))/2+(mob?1.5:0),pers=mob?62:100,oy=.36,ox=.5+k.x*.13;
    r.sh.style.perspectiveOrigin=`${ox*100}% ${(oy+k.y*.16)*100}%`;
    r.kraya=T.map(([x,z])=>(ox*r.sum+(x-ox*r.sum)/(1-(z-zc)/pers))*P);
    // раскрытая ширма всегда с равными полями слева и справа
    r.n.style.transform=`translateX(${(r.sum*P-r.kraya[0]-r.kraya[r.st.length])/2*vyh(otr(t,1300,2100))}px)`;
    r.st.forEach((s,i)=>{const[x,z]=T[i],ug=-s.zn*s.a;s.n.style.width=s.w*P+'px';s.n.style.transform=`translate3d(${x*P}px,0,${(z-zc)*P}px) rotateY(${ug}rad)`;
      // створки не в общей 3D-сцене (Chrome без видеоускорения терял их низ при прокрутке), порядок задаю сам: ближняя к камере сверху
      s.n.style.zIndex=Math.round(1000-10*Math.max(0,x-ox*r.sum,ox*r.sum-T[i+1][0]));
      s.s.style.opacity=(s.zn>0?.5:.16)*Math.min(1,Math.sin(s.a)*1.35)*(s.zn>0?1-k.x*.5:1+k.x*.35);s.n.classList.toggle('vn',s.zn>0);
      // камера в координатах створки: нужна слоям, которые должны совпасть с её краями
      const dx=ox*r.sum-x,dz=pers-(z-zc),cu=Math.cos(ug),su=Math.sin(ug);s.kam={x:(dx*cu-dz*su)*P,y:(oy+k.y*.16)*VYS*P,z:(dx*su+dz*cu)*P};});
    r.t.style.transform=`scaleX(${Math.max(.04,x/r.sum)})`;r.t.style.transformOrigin='0 50%';
  }
  ST.forEach((s,i)=>naz[i]+=((i===akt?1:0)-naz[i])*pr);
  const srez=(n,vniz,niz,m)=>{const x=(vniz-niz)/m;n.style.clipPath=x>0?`inset(-40% -40% ${x*P}px -40%)`:'none';};
  const Z=(n,z,dop='')=>n.style.transform=`translateZ(${z*P}px) ${dop}`,poyav=(a,b)=>vyh(otr(t,a,b));
  // Че: лицо поднимается, цвета плаката сменяются кругом
  {const e=poyav(620,1500),n=naz[0];srez(lico,(1-e)*24,0,ql);Z(lico,.9+n*1.6,`translate(${(k.x*.4-n*1.5)*P}px,${(1-e)*24*P}px) scale(${ql*(1+n*.1)})`);const uz=Math.min(1,(che.w-2.2)/22.4);Z(z1,.5+n*.8,`scale(${uz})`);Z(z2,.8+n*1.2,`rotate(${-1.6*vyh(otr(t,1300,1900))}deg) scale(${uz})`);
   const per=3600,tt=Math.max(0,t-3000),c=Math.floor(tt/per)%4,q=t<3000?0:vhvyh(otr(tt%per,per-900,per)),A=CVET[c],B=CVET[(c+1)%4],w=che.w*P,cx=w-(mob?7.6:9.9)*P,cy=(VYS-(mob?7.6*ql:10))*P,r0=(mob?7.8*ql:10.4)*P*e*(1+n*.12),R=r0+(Math.hypot(w,VYS*P)*1.05-r0)*q,rn=r0*otr(q,.55,1);
   const kr=`circle at ${cx}px ${cy}px`;che.f.style.background=e<.02?A[0]:q>0?`radial-gradient(${kr},${B[1]} ${rn}px,${B[0]} ${rn+1}px,${B[0]} ${R}px,${A[0]} ${R+1}px)`:`radial-gradient(${kr},${A[1]} ${r0}px,${A[0]} ${r0+1}px)`;
   // пока новый фон растёт от круга, внутри него уже новая схема
   const S=q>.5?B:A;lico.style.cssText+=`;--mid:#111;--ink:#111;--hi:${S[0]}`;z2.style.fill=S[0];}
  // «Человеки»: выезжают по одному, под курсором расступаются
  {const n=naz[1],a=poyav(700,1500),b=poyav(860,1660),c=poyav(1000,1800);srez(l1,(1-a)*26,2,qp);srez(l3,(1-b)*22,1.6,qp);srez(l2,(1-c)*22,1.6,qp);
   Z(l1,.4+n*.6,`translate(${k.x*.4*P}px,${(1-a)*26*P}px) scale(${qp*(1+n*.08)})`);Z(l3,.55+n*.7,`translate(${k.x*.8*P}px,${(1-b)*22*P}px) rotate(${-2-n*3}deg) scale(${qp})`);Z(l2,.7+n*.9,`translate(${k.x*1*P}px,${(1-c)*22*P}px) rotate(${1.5+n*3+Math.sin(t/420)*1.2*c}deg) scale(${qp})`);{const h=(.8+n)*P,K=chel.kam,f=(K.z-h)/K.z;podp.style.transform=`translate3d(${K.x*(1-f)}px,${K.y*(1-f)}px,${h}px) scale(${f})`;}Z(slovo,.6+n);}
  // HR
  {const rost=vhvyh(otr(t,700,2300)),n=naz[2];lenty(t*(1)+0,rost,k);lyudi(t,rost);Z(zg,.5+n,`scale(${Math.min(1,(hr.w-2.8)/24.7)})`);Z(pole,1+n*1.6);
   ETAPY.forEach((x,i)=>{const q=otr(t,900+i*230,1650+i*230+100);x.b.textContent=Math.round(x.n*vyh(q));x.e.style.opacity=Math.min(1,otr(t,500,900));Z(x.e,.6+n*1.2);});}
  // боты
  {const n=naz[3];chatF(t);zb.style.opacity=okno.style.opacity=otr(t,560,820);Z(zb,.6+n*.8);Z(okno,.7+n*1.5);}
};
start({zhdat:[l1,l2,l3,{decode:()=>znaki}],razmer,kadr});

// ---------- живые плитки: каждая сцена это функция времени f(t), вне экрана стоит. Кадр для съёмки: ?ek-pl=4000
const TP=(q.get('tp')||'').match(/^[123]$/)?+q.get('tp'):2,plStoit=chislo('ek-pl');
const rub=n=>Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g,'\u00a0'),puh=x=>{const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2);};
const sm=(n,x,y,s=1,r=0,o=1)=>{n.style.transform=`translate(${x}cqw,${y}cqw) rotate(${r}deg) scale(${s})`;n.style.opacity=o;};
const duga=(a,b,h,k)=>[mix(a[0],b[0],k),mix(a[1],b[1],k)-h*4*k*(1-k)];
// ролики на CDN: ленты и сайта
const CDN='https://cdn.kp-catalyst.ru/previews/elkina-lenta-2412/',SAJT='https://cdn.kp-catalyst.ru/previews/elkina-sajt-2312/';
// смена кадров: камера медленно едет по кадру, следующий накрывает его. K: [файл,высота при ширине 960,начало,конец[,слои]], положение камеры [масштаб,x,y] в cqw
// kak: 'vbok' и 'vverh' шторкой, 'taet' наплывом. Кадр, который ещё не скачался, ждём на предыдущем
// вместо картинки можно дать ролик: полный адрес .mp4 16:9 без звука; играет с начала каждый раз, когда его кадр на экране
const lim=(f,w,h,c='')=>Object.assign(new Image(w,h),{loading:'lazy',decoding:'async',alt:'',className:c,src:BAZA+f});
const rol=(src,w,h)=>Object.assign(el('video'),{width:w,height:h,muted:true,loop:true,playsInline:true,preload:'none',src});
const smena=(K,kak,shag=3000,per=750)=>v=>{
  v.classList.add('ek-sk');const n=K.length,U=K.map(([f,h,a,b,sloi])=>{const d=el('div','ek-sk-k'),r=/\.mp4$/.test(f),im=r?rol(f,960,h):lim(f,960,h);d.append(im);v.append(d);const s=sloi&&sloi(d);return{d,im,r,a,b,s,vse:[...d.querySelectorAll('img')]};});
  const got=u=>u.vse.every(i=>i.complete&&i.naturalWidth)&&(!u.r||u.im.readyState>1),ease=x=>x*x*(3-2*x);let cur=0,krug=-1;const R=U.filter(u=>u.r);
  // ролик начинает качаться, когда плитка впервые на экране; короткий play нужен айфону, иначе он не отдаёт кадры
  const gruz=()=>R.forEach(u=>{if(u.gr)return;u.gr=1;u.im.preload='auto';u.im.play().then(()=>{if(!u.igr)u.im.pause();}).catch(()=>{});});
  const igra=(u,vid)=>{if(vid===!!u.igr)return;u.igr=vid;if(vid){u.im.currentTime=0;if(plStoit===null)u.im.play().catch(()=>{});}else u.im.pause();};
  const kam=(u,x)=>{const e=ease(kak==='vverh'?otr(x,.45,.95):x);u.im.style.transform=`translate(${mix(u.a[1],u.b[1],e)}cqw,${mix(u.a[2],u.b[2],e)}cqw) scale(${mix(u.a[0],u.b[0],e)})`;if(u.s)u.s(x);};
  return{konec:shag*.1,stop:()=>R.forEach(u=>igra(u,false)),f:t=>{if(t>0&&!tiho.matches)gruz();const c=Math.floor(t/shag),tl=t%shag;if(c!==krug||plStoit!==null){krug=c;if(got(U[c%n]))cur=c%n;}
    const i=c%n,j=(c+1)%n,q=cur===i&&got(U[j])?vhvyh(otr(tl,shag-per,shag)):0,x=(tl+per)/(shag+per);
    U.forEach((u,m)=>{const vid=m===cur||m===j&&q>0;u.d.style.visibility=vid?'visible':'hidden';if(u.r)igra(u,vid);if(!vid)return;const nov=m===j&&m!==cur;u.d.style.zIndex=nov?2:1;kam(u,nov?(tl-shag+per)/(shag+per):x);
      const s=(nov?1-q:q)*100;
      if(kak==='taet'){u.d.style.opacity=nov?q:1;return;}
      // новый кадр ещё и сдвинут на .3 s, поэтому обрезаем на .7 s: край встаёт ровно на s, без щели с фоном
      const y=kak==='vverh';u.d.style.clipPath=nov?(y?`inset(${s*.7}% 0 0 0)`:`inset(0 0 0 ${s*.7}%)`):'none';u.d.style.transform=y?`translateY(${(nov?.3:-.3)*s}%)`:`translateX(${(nov?.3:-.3)*s}%)`;});}};};
const SCENY={
// «Джентльмены»: Эдди, Сьюзи, её брат-боксёр, Сьюзи с Эдди в дверях. Камера держится за верх кадра, чтобы не резать головы
dzhentlmeny:smena([['ls-dzh-eddi.webp',540,[1,0,0],[1.07,0,1.9]],['ls-dzh-syuzi.webp',540,[1.12,3,2],[1.02,0,0]],['ls-dzh-bokser.webp',540,[1.02,0,.5],[1.12,0,3]],['ls-dzh-dveri.webp',540,[1.07,0,1.9],[1,0,0]]],'vbok',2800),
// книжный клуб: камера спускается по плакату от слов к лицу Че
klub:smena([['ls-klub-sempre.webp',853,[1,0,0],[1,0,-32.4]],['ls-klub-beret.webp',853,[1,0,0],[1,0,-32.4]],['ls-klub-karta.webp',853,[1,0,0],[1,0,-32.4]]],'vverh',3400),
// Байкал: нерпа поднимается к проруби, шаги по прозрачному льду, юрты ночью, люди на закате
// МЕСТО ПОД ПОКУПНОЙ РОЛИК «режут лёд»: вместо адреса ls-bk-lyod-2512n.mp4 поставить новый mp4
baikal:smena([['ls-bk-prorub.webp',540,[1.02,0,0],[1.14,0,2],d=>{const s=el('b','ek-sk-sl','Байкал'),n=lim('ls-bk-nerpa.webp',460,763,'ek-sk-nerpa');d.append(s,n);return x=>{n.style.transform=`translate(${mix(6,-7,x)}cqw,${mix(30,-3,vyh(x))}cqw) rotate(${mix(-10,4,x)+Math.sin(x*14)*2.5}deg) scaleX(-1)`;};}],
  [SAJT+'ls-bk-lyod-2512n.mp4',540,[1,0,0],[1.05,0,0]],['ls-bk-yurty.webp',540,[1.18,-3,-3],[1.02,0,0]],['ls-bk-zakat.webp',540,[1.02,0,0],[1.14,5,-2]]],'taet',3300,900),
// HR-панель: те же три ленты, что в живой панели (raboty.js, frame), палитра «Фарфор», холст мельче
hr:v=>{
  const c=document.createElement('canvas'),W=c.width=440,H=c.height=248,g=c.getContext('2d'),B=g.createImageData(W,H),b=B.data,F=new Uint32Array(b.buffer),pole=el('div','ek-hr-pole','менеджер продаж'),kn=el('div','ek-hr-kn','Создать вакансию'),zag=el('div','ek-hr-zag');
  zag.append(el('span','','Новая вакансия'),el('b','','Кого ищем?'));pole.append(el('i'));v.append(c,zag,pole,kn);
  const L=W*.29,R=W-L,cy=H/2,S=Math.min(W*.53,H),C=[[0x5c,0xbd,0xdd,0x8b,0x95,0xfa],[0x8b,0x95,0xfa,0xfb,0x96,0xcc],[0xfb,0x96,0xcc,0xfd,0x93,0x51]],sin=Math.sin,PI2=Math.PI;
  const line=(x,y,r,bl,cr,cg,cb,al)=>{const q=r+2.35*bl,z=Math.min(H,Math.ceil(y+q));for(let j=Math.max(0,Math.floor(y-q)),k=4*(j*W+x);j<z;j++,k+=W*4){const u=(j-y)/Math.max(r,.01),d=Math.max(0,(Math.abs(j-y)-r)/bl),e=d*d,o=al/(1+e*(1.9+e*(1.65+e*1.3))),n=1-o,w=o*(5+35*Math.max(0,Math.min(1,-u-.12)));b[k]=n*b[k]+cr*o+w;b[k+1]=n*b[k+1]+cg*o+w;b[k+2]=n*b[k+2]+cb*o+w;}};
  let bylo=-99;const end=Math.ceil(L+(R-L)*.26);
  const f=ms=>{if(ms&&ms-bylo<33&&ms>bylo)return;bylo=ms;const t=2+ms*.00085;F.fill(0xfffcf8f4);
    for(let x=0;x<end;x++){const q=x/L,s=Math.min(1,q),u=1-s,dy=.044*sin(t*1.56)*sin(s*PI2),r=S*(.025+.027*u*u+.005*sin(t*1.22-s*4)),bl=S*(.009+.116*u*u+.002*sin(t+s*6)),op=Math.min(1,Math.max(0,(end-x)/(end-L)))*(.8+.18*s);
      for(let i=0;i<3;i++){const c=C[i],val=i===0?-.295-.105*sin(s*4.6+.35+sin(t*.72)*1.42)-.039*sin(t*1.25+s*5):i===1?-.129+.19*Math.cos(s*5.25+.12+sin(t*.73)*1.14)+.035*sin(t*1.44):.295+.137*sin(s*5.12+.38-sin(t*.7)*1.28)+.037*sin(t*1.43-s*5),
        y=cy+S*(dy+val*(1-s*s)*(1-.18*s)*(i===1?.96:1)+(i-1)*s*.024),m=i===1?.5+.48*sin(4.65*s-1.42+.4*sin(t)):s*s,cr=c[0]+(c[3]-c[0])*m,cg=c[1]+(c[4]-c[1])*m,cb=c[2]+(c[5]-c[2])*m,d=(s-((t*.58+i/3)%1.6-.32))/.18,gl=40/(1+d*d);
        line(x,y,r*1.1,bl+S*.069,cr,cg,cb,.16*op);line(x,y,r,bl,cr+gl,cg+gl,cb+gl,op);}}
    for(let x=Math.round(R);x<W;x++){const u=(x-R)/(W-R);line(x,cy,S*.009,S*(.002+u*u*.048),139,149,250,(.82-.8*u)*.94);line(x,cy,0,S*(.026+u*.062),139,149,250,.35);}
    g.putImageData(B,0,0);};
  return{f,konec:0};},
// переписка собирает договор: каждый ответ открывает следующую часть листа, в конце прилетают договор и счёт
dogovor:v=>{
  const ch=el('div','ek-db-chat'),list=img('bot-dogovor.webp',560,792,'ek-db-dog'),sch=el('div','ek-db-sch');
  sch.append(el('b','','Счёт № 1'),el('span','','Заказчик'),el('em','','ООО «Пример»'),el('span','','Дата'),el('em','','20 декабря'));
  v.append(list,sch,ch);
  const f=chat(ch,{imya:'Бот договоров',srazu:1,nachalo:500,derzhat:5200,repliki:[{b:'Пришлите карточку заказчика'},{fajl:'Карточка.docx',tip:'DOC',moj:1,dumaet:900},{b:'ООО «Пример», верно?',dumaet:1300},{ya:'Да'},{b:'Дата мероприятия?',dumaet:800},{ya:'20 декабря'},{b:'Место проведения?',dumaet:800},{ya:'Лофт «Пример»',pauza:500},{fajl:'Договор.docx',tip:'DOC',dumaet:1500,pauza:500},{fajl:'Счёт.pdf',dumaet:700}]});
  const b=f.sob.map(s=>s.b),K=f.period;
  return{konec:K-900,f:t0=>{const t=t0%K,x=1-otr(t,K-450,K);f(t);v.style.opacity=Math.min(x,.0+otr(t,0,350));
    const chast=[.16,.38,.6,.8,1],m=[b[1],b[3],b[5],b[7],b[8]];let o=.0;m.forEach((z,i)=>o=mix(o,chast[i],vyh(otr(t,z,z+700))));
    list.style.clipPath=`inset(0 0 ${(1-o)*100}% 0 round 1.2cqw)`;
    const d=puh(otr(t,b[8]+100,b[8]+800)),s=puh(otr(t,b[9]+50,b[9]+800)),kach=Math.sin(t/900)*.8;
    sm(list,mix(0,-2.6,d)-3.4*s,mix(0,-1,d)-1.4*s,1+.03*d,-5*d*s+kach*d);sm(sch,mix(46,4,s),mix(16,9,s),1,mix(24,6,s)+kach,s>0?1:0);}};},
// вариант 1: фразы из задания перелетают в смету
tp1:v=>{
  v.classList.add('ek-t1');const R=[['Сцена с крышей 8х6 м','Сцена и свет',178000],['Шатёр, столы, стулья','Зона гостей',119000],['Техники площадки','Персонал',26000]];
  const tz=el('div','ek-t1-tz'),st=el('div','ek-t1-sm'),it=el('div','ek-t1-it'),iv=el('b','','0');tz.append(el('b','','Задание'));st.append(el('b','','Смета'));it.append(el('span','','Итого, руб.'),iv);
  const u=R.map(([a,b,s],i)=>{const p=el('p','',a),r=el('p'),z=el('em','','0');r.append(el('span','',b),z);tz.append(p);st.append(r);const g=el('i','ek-t1-g');v.append(g);return{p,r,z,g,s,i};});v.prepend(tz,st);st.append(it);
  const K=9500;return{konec:8000,f:t0=>{const t=t0%K;v.style.opacity=Math.min(1-otr(t,K-400,K),otr(t,0,300));let sum=0;
    u.forEach(o=>{const a=700+o.i*1500,m=otr(t,a,a+500),l=vhvyh(otr(t,a+500,a+1150)),n=vyh(otr(t,a+1100,a+1900)),y=[15+o.i*11.4,14.6+o.i*9.6];
      o.p.style.backgroundSize=`${m*100}% 100%`;const[x,yy]=duga([8,y[0]],[46,y[1]],6,l);sm(o.g,x,yy,1,Math.sin(l*Math.PI)*-10,l>0&&l<1?1:0);
      o.r.style.opacity=n;o.z.textContent=rub(o.s*n);sum+=o.s*n;});
    iv.textContent=rub(sum);it.style.transform=`scale(${1+.05*Math.sin(Math.PI*otr(t,5600,6100))})`;}};},
// вариант 2: задание улетает в трубу печи, из устья вылетает смета
tp2:v=>{
  v.classList.add('ek-t2');const k=img('tp-pech.webp',678,614,'ek-t2-k'),o1=el('i','ek-t2-o ek-t2-u'),o2=el('i','ek-t2-o ek-t2-t'),kad=el('div','ek-t2-kad'),tz=el('div','ek-t2-tz','Задание');kad.append(k,o1,o2);
  const R=[['Сцена и свет',178000],['Зона гостей',119000],['Персонал',26000]],it=el('div','ek-t2-r ek-t2-it'),iv=el('b','');it.append(el('span','','Итого, руб.'),iv);
  const u=R.map(([a,s])=>{const r=el('div','ek-t2-r');r.append(el('span','',a),el('b','',rub(s)));return r;});v.append(kad,...u,it,tz);
  const K=9000;return{konec:7600,f:t0=>{const t=t0%K,z=1-otr(t,K-500,K);
    const l=otr(t,500,1700),lv=l*l*(3-2*l),[x,y]=duga([66,8],[33.6,9.5],7,lv);sm(tz,x,y,1-.82*Math.pow(lv,3),-22*lv,l<1?otr(t,150,450):0);
    const udar=Math.exp(-Math.pow((t-1950)/330,2)),strel=[0,1,2,3].reduce((a,i)=>a+Math.exp(-Math.pow((t-2750-i*750)/170,2)),0),m=.5+.16*Math.sin(t/83)+.12*Math.sin(t/47+1)+.1*Math.sin(t/131);
    o1.style.opacity=Math.min(1,m*.75+strel*.5+udar*.6);o1.style.transform=`scale(${1+m*.16+strel*.35+udar*.3})`;o2.style.opacity=Math.min(1,m*.6+udar*.8);o2.style.transform=`scale(${1+m*.2+udar*.9})`;
    kad.style.transform=`translate(${udar*Math.sin(t/19)*.45}cqw,${udar*Math.cos(t/23)*.35}cqw) scale(${1.03+.03*Math.sin(t/2600)+udar*.03})`;
    [...u,it].forEach((r,i)=>{const n=otr(t,2750+i*750,3500+i*750),e=puh(n),[rx,ry]=duga([27,40],[53.4,i<3?6+i*10.6:39.4],5*(1-n),vyh(n));sm(r,rx,ry,mix(.15,1,Math.min(1.04,e)),mix(-28,0,vyh(n)),Math.min(otr(n,0,.12),z));});
    iv.textContent=rub(323000*vyh(otr(t,5100,6100)));}};},
// вариант 3: настоящая работа в панели, курсор и наезд
tp3:v=>{
  v.classList.add('ek-t3');const k=['zadanie','chernovik','pravki'].map(n=>img(`tp-${n}.webp`,1200,750)),s=el('div','ek-t3-s'),kur=el('i','ek-t3-kur'),kr=el('i','ek-t3-kr');s.append(...k);v.append(s,kr,kur);
  const K=11000,KAM=[[0,1.55,31,41],[1700,1.55,31,41],[2500,1,50,28],[4600,1.7,66,24],[6200,1.7,66,40],[7100,1,50,30],[8300,2.3,33,54],[K,2.3,33,54]];
  return{konec:10200,f:t0=>{const t=t0%K;v.style.opacity=Math.min(1-otr(t,K-400,K),otr(t,0,300));let i=0;while(i<KAM.length-2&&t>=KAM[i+1][0])i++;
    const a=KAM[i],b=KAM[i+1],e=vhvyh(otr(t,a[0],b[0])),z=mix(a[1],b[1],e),cx=mix(a[2],b[2],e),cy=mix(a[3],b[3],e);
    s.style.transform=`translate(${Math.min(0,Math.max(100-100*z,50-cx*z))}cqw,${Math.min(0,Math.max(56.25-62.5*z,28-cy*z))}cqw) scale(${z})`;
    k[1].style.opacity=otr(t,1900,2300);k[2].style.opacity=otr(t,6500,6900);
    const p=vhvyh(otr(t,300,1300)),kl=otr(t,1400,1900);sm(kur,mix(92,51,p),mix(50,36,p),1-.15*Math.sin(Math.PI*otr(t,1350,1550)),0,1-otr(t,2000,2300));sm(kr,51,36,kl*2.4,0,kl>0&&kl<1?1-kl:0);}};},
// игра: фраза, еда летит тигру, шкалы растут, тигр отвечает
tigry:v=>{
  v.classList.add('ek-ig');const F='два яйца, сыр и огурец',pole=el('div','ek-ig-pole'),tx=el('span'),kar=el('i'),rech=el('div','ek-ig-rech','Так держать. Я даже перестал ворчать, заметила?'),tg=el('i','ek-ig-tg');pole.append(tx,kar);
  const SH=[['Белок',25,96,' г','#3ddc84'],['Калории',302,2080,'','#4b8dff'],['Жир',20,58,' г','#ff9f1a']].map(([n,z,m,e,c])=>{const r=el('div','ek-ig-sh'),b=el('b'),p=el('i'),w=el('u');w.style.background=c;p.append(w);r.append(el('span','',n),b,p);return{r,b,w,z,m,e};}),sh=el('div','ek-ig-shk');sh.append(...SH.map(s=>s.r));
  const E=[[1,.23,[.55,.28,.58]],[1,.46,[.55,.28,.58]],[2,1,[.42,.39,.42]],[3,1,[.03,.05,.01]]].map((x,i)=>{const n=el('i','ek-ig-eda');n.style.backgroundPosition=`${x[0]*25}% 0`;return n;});
  // доля каждой порции по граммам из игры: яйцо 6,9/85/5,8, сыр 10,5/117/8,4, огурец 0,7/15/0,1
  const D=[[6.9,85,5.8],[6.9,85,5.8],[10.5,117,8.4],[.7,15,.1]],SUM=[25,302,20.1];
  v.append(sh,tg,pole,rech,...E);const K=9800,A=2600,SH_=620;
  return{konec:8000,f:t0=>{const t=t0%K,z=1-otr(t,K-500,K);tx.textContent=F.slice(0,Math.round(otr(t,300,2000)*F.length));kar.style.opacity=t<2300&&t%700<380?1:0;
    const ush=vyh(otr(t,2300,2600)),r=puh(otr(t,5700,6200));sm(pole,0,-16*otr(t,5450,5750),1-.04*Math.sin(Math.PI*otr(t,2200,2450)),0,1-otr(t,5450,5700));sm(rech,0,0,mix(.4,1,r),mix(-6,0,r),Math.min(otr(t,5700,5850),z));
    let pr=0,kus=0;const dol=[0,0,0];E.forEach((n,i)=>{const a=A+i*SH_,l=otr(t,a,a+620),[x,y]=duga([14+i*14,5],[14,38],9,l);sm(n,x,y,t<A?0:(l<.2?puh(l*5):1-.55*otr(l,.75,1)),l*260-40,ush&&l>0&&l<1?1:0);
      const g=vyh(otr(t,a+600,a+1100));D[i].forEach((w,j)=>dol[j]+=w/SUM[j]*g);kus+=Math.sin(Math.PI*otr(t,a+560,a+820));});
    SH.forEach((s,j)=>{const d=Math.min(1,dol[j])*z;s.b.textContent=`${Math.round(s.z*d)} / ${rub(s.m)}${s.e}`;s.w.style.transform=`scaleX(${s.z/s.m*d})`;});
    const rad=t>5650&&z>.5,sk=rad?Math.abs(Math.sin((t-5650)/190))*Math.max(0,1-(t-5650)/1900):0;tg.style.backgroundPosition=`${(rad?1:0)/7*100}% 0`;
    tg.style.transform=`translateY(${-sk*4+Math.sin(t/420)*.5}cqw) scale(${1+kus*.12},${1-kus*.1+sk*.05})`;}};}
};
const zhivie=new Set();let plId=0,plT=0;
const plKadr=n=>{plId=0;const d=Math.min(50,n-(plT||n));plT=n;let est1=false;for(const p of zhivie)if(p.vid){p.t+=d;p.f(p.t);est1=true;}if(est1&&!document.hidden&&!tiho.matches&&plStoit===null)plId=requestAnimationFrame(plKadr);};
const plGo=()=>{if(tiho.matches||plStoit!==null){for(const p of zhivie)p.f(plStoit!==null?plStoit:p.konec);return;}if(!plId){plT=0;plId=requestAnimationFrame(plKadr);}};
const plGl=new IntersectionObserver(e=>{for(const x of e){const p=x.target.ekPl;x.target.classList.toggle('ek-zh',x.isIntersecting);if(p){p.vid=x.isIntersecting;if(!p.vid&&p.stop)p.stop();}const vd=x.target.ekVd;if(vd){if(x.isIntersecting&&!tiho.matches)vd.play().catch(()=>{});else vd.pause();}}plGo();});
// f: имя картинки img/l-<f>.webp, t: подпись, vid1: чем живёт плитка (см. LENTA), skor: скорость ролика, n: номер по порядку
const plitka=([f,t,vid1,skor=1,knopka],n)=>{const li=el('li'),o=el('div','ek-pl'),rolik=/\.mp4$/.test(vid1||'')&&vid1;if(n%2)o.classList.add('ek-pl-proezd');
  if(rolik){const vd=el('video');Object.assign(vd,{muted:true,loop:true,playsInline:true,preload:'none',poster:f==='kover'?rolik.replace('.mp4','.webp'):`${BAZA}l-${f}.webp?v=5`});vd.setAttribute('aria-label',t);vd.src=/^https?:/.test(rolik)?rolik:CDN+rolik;vd.defaultPlaybackRate=vd.playbackRate=skor;o.append(vd);o.ekVd=vd;}
  else if(SCENY[vid1]){const v=el('div','ek-pl-v ek-pl-'+f);o.append(v);o.setAttribute('aria-hidden','true');const s=SCENY[vid1](v);o.ekPl={t:0,vid:false,...s};zhivie.add(o.ekPl);s.f(0);}
  else{if(vid1==='stoit')o.classList.add('ek-pl-stoit');const im=new Image(880,495);im.loading='lazy';im.decoding='async';im.src=`${BAZA}l-${f}.webp`;im.alt=t;im.draggable=false;im.dataset.uiSnimok='';o.append(im);}
  plGl.observe(o);let kuda=li;
  // пятым можно дать селектор кнопки на главной: плитка ведёт туда же, куда она
  if(knopka){kuda=el('a','ek-pl-ssyl');kuda.href=document.querySelector(knopka)?.href||'#kover';kuda.draggable=false;li.append(kuda);}
  kuda.append(o,el('p','',t));return li;};

// ---------- бегущие строки
// новая плитка = одна строка: ['имя','Подпись','чем живёт']; картинка 16:9 лежит в img/l-<имя>.webp
// чем живёт: пусто = снимок с медленным наездом; 'stoit' = снимок целиком, без наезда; 'x.mp4' = ролик с CDN (или полный адрес), картинка служит обложкой; имя из SCENY = живая сцена; четвёртым можно дать скорость ролика, 1 = как снято
// лента едет влево: плитки идут в том порядке, что в списке (порядок первых восьми дала Маша 26.12)
const LENTA=[
['lev','Африка: сайт путешествия','lev.mp4'],
['volna-fm','Радио Planet FM',SAJT+'l-planet-fm-2512.mp4',.75],
['kniga','Обложка книги','kniga-4.mp4'],
['tigry','Игра «Голодные тигры»','tigry'],
['dzhentlmeny','«Джентльмены»: путеводитель по сериалу','dzhentlmeny'],
// МЕСТО ПОД ПОКУПНОЙ РОЛИК «пингвины идут на камеру»: поменять адрес mp4 в строке ниже, обложка img/l-antarktida-2512n.webp
['antarktida-2512n','Антарктида: сайт экспедиции',SAJT+'l-antarktida-2512n.mp4'],
['ogonek','Новогодний мультфильм «Огонёк»',SAJT+'l-ogonek-2.mp4'],
['kover','Игра «Мур. Питер» с котом Барсиком','https://cdn.kp-catalyst.ru/previews/elkina-sajt-2712/barsik-2712.mp4',1,'.rb-kv-kn'],
['propuska','«Человеки»: персонал на ивенты'],
['tender','Автоматизация для тендерного отдела, бот для составления КП','tp'+TP],
['ekrany','Корпоративный книжный клуб «Че»','klub'],
['bot-kp','Бот делает КП из одной фразы'],
['baikal','Байкал: зимний тур','baikal'],
['stena','Книжный клуб Че'],
['dogovor','Бот собирает договор и счёт из переписки','dogovor'],
['hr-panel','HR-панель','hr'],
];
// бегущие строки: первый элемент уходит в конец, копий нет
$('.ek-lenta-raboty ul').append(...LENTA.map(plitka));
tiho.addEventListener('change',plGo);document.addEventListener('visibilitychange',plGo);
blok.querySelectorAll('.ek-lenta').forEach(l=>{
  const u=l.firstElementChild,v0=+l.dataset.skorost;let x=0,v=v0,navel=false,fok=false,tyan=null,vid=false,id=0,t0=0;
  const krug=()=>{let n=0;while(x<0&&n++<20){const f=u.firstElementChild,w=f.offsetWidth+parseFloat(getComputedStyle(f).marginRight);if(-x<w)break;u.append(f);x+=w;}
    n=0;while(x>0&&n++<20){const f=u.lastElementChild,w=f.offsetWidth+parseFloat(getComputedStyle(f).marginRight);u.prepend(f);x-=w;}};
  const shag=t=>{id=0;if(!vid||tiho.matches||document.hidden)return;const d=Math.min(50,t-(t0||t))/1000;t0=t;
    const cel=navel||fok||tyan?0:v0*(innerWidth<900?.8:1);v+=(cel-v)*Math.min(1,d*9);if(!cel&&Math.abs(v)<2)v=0;if(!tyan)x+=v*d;krug();u.style.transform=`translate3d(${x}px,0,0)`;id=requestAnimationFrame(shag);};
  const go=()=>{if(!id){t0=0;id=requestAnimationFrame(shag);}};
  new IntersectionObserver((e,o)=>{if(e[e.length-1].isIntersecting){l.querySelectorAll('img').forEach(i=>i.loading='eager');o.disconnect();}},{rootMargin:'500px'}).observe(l);
  new IntersectionObserver(e=>{vid=e[e.length-1].isIntersecting;if(vid)go();},{rootMargin:'80px'}).observe(l);
  document.addEventListener('visibilitychange',go);
  tiho.addEventListener('change',()=>{u.style.transform='';x=0;go();});
  l.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')navel=true;});l.addEventListener('pointerleave',()=>navel=false);
  l.addEventListener('focus',()=>fok=l.matches(':focus-visible'));l.addEventListener('blur',()=>fok=false);
  l.addEventListener('keydown',e=>{const k={ArrowLeft:120,ArrowRight:-120}[e.key];if(k&&!tiho.matches){e.preventDefault();x+=k;}});
  l.addEventListener('pointerdown',e=>{if(tiho.matches)return;tyan={x:e.clientX,b:x,x0:e.clientX,a:e.button?null:e.target.closest('a')};l.setPointerCapture(e.pointerId);l.classList.add('ek-tyanut');});
  l.addEventListener('pointermove',e=>{if(tyan){x+=e.clientX-tyan.x;tyan.x=e.clientX;}});
  for(const n of['pointerup','pointercancel'])l.addEventListener(n,e=>{if(n==='pointerup'&&tyan&&tyan.a&&Math.abs(e.clientX-tyan.x0)<6)location.href=tyan.a.href;tyan=null;l.classList.remove('ek-tyanut');});
});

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
// Ортографическая проекция из atlas.js. Долгота карты и точек смещается синхронно.
let zem=null;
const zemlya=()=>{
  const map=sceny[1].querySelector('[data-src="m-zemlya.webp"]');
  if(!map.naturalWidth)return;
  const w=1024,h=512,c=document.createElement('canvas');
  c.width=w;c.height=h;
  const q=c.getContext('2d');
  q.drawImage(map,0,0,w,h);
  const pixels=q.getImageData(0,0,w,h).data;
  // Сохраняем рельеф и облака, высветляем тёмную воду до лазурной.
  for(let i=0;i<pixels.length;i+=4){
    const b=pixels[i+2],sea=b>pixels[i]*1.3&&b>pixels[i+1]*1.12;
    pixels[i]=pixels[i]*1.15+5;
    pixels[i+1]=pixels[i+1]*1.17+(sea?85:25);
    pixels[i+2]=b*1.12+(sea?146:40);
  }
  const tex=new Uint32Array(pixels.buffer),n=shar.width,r=n/2,ctx=shar.getContext('2d');
  const frame=ctx.createImageData(n,n),out=new Uint32Array(frame.data.buffer);
  const indices=[],sn=Math.sin(.25),cs=Math.cos(.25),rad=Math.PI/180;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const a=(x+.5-r)/r,b=(y+.5-r)/r,k=a*a+b*b;
    if(k>=1)continue;
    const lon=Math.atan2(a*cs+b*sn,Math.sqrt(1-k)),lat=Math.asin(b*cs-a*sn);
    indices.push(y*n+x,Math.floor((lat/Math.PI+.5)*h)*w,Math.floor((lon/(2*Math.PI)+.5)*w));
  }
  const I=Int32Array.from(indices);
  const cities=([[48.857,2.352,"paris"],[35.676,139.65,"tokyo"],[41.903,12.496,"rome"],[41.021,28.926,"istanbul"],[40.417,-3.704,"madrid"],[40.861,-73.884,"newyork"],[30.044,31.236,"cairo"],[19.434,-99.133,"mexico"],[19.076,72.877,"mumbai"],[52.52,13.405,"berlin"],[-22.907,-43.173,"rio"],[-33.87,151.21,"sydney"],[55.788,37.578,"moskva"],[51.507,-0.128,"london"],[48.208,16.373,"vienna"],[-34.602,-58.437,"buenosaires"],[1.295,103.792,"singapore"],[37.738,127.034,null],[13.726,100.508,"bangkok"],[34.052,-118.244,"losangeles"],[38.707,-9.141,"lisbon"],[31.629,-7.981,"marrakesh"],[-36.878,174.767,"auckland"],[25.205,55.271,"dubai"],[55.03,82.92,"novosibirsk"],[56.839,60.606,"ekaterinburg"],[52.37,4.895,"amsterdam"],[55.796,49.109,"kazan"],[28.678,77.18,null],[33.305,44.386,null],[-6.202,106.821,null],[24.795,67.071,null],[36.748,3.068,null],[12.939,77.622,null],[59.327,18.015,null],[41.192,40.99,null],[-1.287,36.815,null],[6.595,-1.406,null],[5.051,-75.505,null],[-8.215,114.374,null],[14.711,-17.456,null],[-23.87,29.432,null],[32.894,13.18,null],[-12.05,-77.04,null],[7.543,99.062,null],[14.574,121.003,null],[15.553,48.516,null],[23.683,90.417,null],[21.486,39.193,null],[9.935,-84.08,null],[21.153,79.081,null],[33.658,73.085,null],[53.909,27.541,null],[41.31,69.28,null],[21.931,110.853,null],[-13.001,-38.472,null],[1.554,110.341,null],[25.685,-100.318,null],[-8.83,13.227,null],[47.412,28.37,null],[21.522,-77.781,null],[-51.722,-57.81,null],[18.454,-66.711,null],[-30.787,23.994,null],[-33.437,-70.651,null],[-8.616,120.456,null],[32.428,53.688,null],[64.14,-21.903,null],[40.387,49.797,null],[13.702,-89.203,null],[9.345,39.08,null],[6.872,79.959,null],[27.497,-82.574,null],[12.686,-2.021,null],[56.196,95.706,null],[-0.229,-78.519,null],[36.921,34.885,null],[32.308,-64.751,null],[-20.223,57.623,null],[-9.46,147.192,null],[-15.633,-5.823,null],[27.681,85.322,null],[-17.646,-149.485,null],[-18.913,47.554,null],[-6.432,20.791,null],[-17.376,-66.158,null],[13.096,-59.609,null],[-22.577,17.075,null],[-4.619,55.451,null],[5.773,-55.129,null],[60.791,-161.755,null],[22.789,5.531,null],[62.231,-6.598,null],[-25.3,-57.594,null],[-17.741,168.316,null],[44.949,-93.095,null],[-27.606,-48.527,null],[-37.799,144.99,null],[13.448,144.756,null],[62.452,-114.377,null],[6.421,6.297,null],[-20.415,-49.974,null],[12.521,-69.968,null],[53.498,-113.492,null],[-43.532,172.636,null],[-11.646,43.333,null],[16.613,-24.297,null],[-3.373,29.919,null],[-7.085,-41.474,null],[67.283,14.378,null],[-24.224,-64.865,null],[-0.228,15.828,null],[37.51,22.372,null],[30.542,-111.116,null],[-39.861,-72.816,null],[-20.005,148.236,null],[45.094,-63.489,null],[-3.135,-59.986,null],[33.063,-16.331,null],[59.389,5.304,null],[-32.012,115.851,null],[-6.767,39.232,null],[35.238,-97.119,null],[-30.981,-64.098,null],[-17.713,178.065,null],[52.03,113.5,null],[64.06,-139.432,null],[43.24,76.9,null],[48.698,-122.914,null],[-14.235,-51.925,null],[-15.42,28.28,null],[37.567,126.978,null],[32.079,20.058,null],[12.88,121.774,null],[3.137,101.689,null],[47.006,28.862,null],[20.026,-75.825,null],[18.465,-66.117,null],[9.745,80.031,null],[-4.68,55.492,null],[62.114,-6.724,null],[13.444,144.794,null],[5.673,7.801,null],[37.974,23.733,null],[-6.156,35.792,null],[52.298,76.932,null]]).map(([lat,lon,file])=>{
    const img=file?new Image():null;
    if(img){
      img.onload=()=>{if(tiho.matches)zem(0)};
      img.src=BAZA+'../../planetfm/img/krug/'+file+'.webp';
    }
    return {lon:lon*rad,cos:Math.cos(lat*rad),y:-Math.sin(lat*rad),img};
  });
  const circle=(x,y,radius)=>{ctx.beginPath();ctx.arc(x,y,radius,0,Math.PI*2)};
  zem=t=>{
    const u=Math.floor((t/11200+.91)*w),angle=u/w*Math.PI*2;
    for(let i=0;i<I.length;i+=3)out[I[i]]=tex[I[i+1]+(I[i+2]+u)%w];
    ctx.putImageData(frame,0,0);
    const photos=[];
    for(const city of cities){
      const {lon,cos,y,img}=city,z=Math.cos(lon-angle)*cos;
      if(z<.16)continue;
      const a=Math.sin(lon-angle)*cos,x1=r*(1+a*cs-y*sn),y1=r*(1+y*cs+a*sn);
      ctx.shadowColor='#ffb700';ctx.shadowBlur=9;ctx.fillStyle='#ffda2e';
      circle(x1,y1,4.2);ctx.fill();ctx.shadowBlur=0;ctx.fillStyle='#fffde3';
      circle(x1,y1,2);ctx.fill();
      if(img?.naturalWidth&&z>.58&&photos.length<4&&!photos.some(p=>Math.hypot(p.x-x1,p.y-y1)<90))
        photos.push({x:x1,y:y1,img,z});
    }
    for(const {x,y,img,z} of photos){
      const size=41*Math.min(1,(z-.58)*10);
      ctx.save();circle(x,y,size);ctx.lineWidth=7;ctx.strokeStyle='#fff';ctx.stroke();
      ctx.clip();ctx.drawImage(img,x-size,y-size,2*size,2*size);ctx.restore();
    }
  };
  zem(0);
};
const kot=kl.querySelector('.ek-polet'),barsik=kot.querySelector('img'),myau=kl.querySelector('.ek-myau');
let voice,hideVoice,flip,nextFlip=0,globeAt=0,entered=0;
const turn=()=>{
  if(tiho.matches||!barsik.animate)return;
  flip?.cancel();
  flip=barsik.animate([{transform:'rotate(0) scale(1)'},{transform:'rotate(-180deg) scale(.79)'},{transform:'rotate(-360deg) scale(1)'}],
    {duration:950,easing:'cubic-bezier(.55,.05,.25,1)'});
};
const resetCat=()=>{
  kot.disabled=true;kot.style.removeProperty('--mx');kot.style.removeProperty('--my');
  clearTimeout(hideVoice);myau.textContent='';flip?.cancel();voice?.pause();
};
kot.addEventListener('click',e=>{
  e.stopPropagation();
  if(kot.disabled)return;
  sm2=0;nextFlip=vr+9000;turn();
  if(!voice)voice=new Audio('data:audio/mpeg;base64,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LdLZMrTBk25S7MPW5axIllJSfRpMrFGhTzTsrMpj3Ly/LiTIm1bp5VPdXe+DTyvYtfBgHM8Cn7HUcAglknx5k0lRyXaqrDSMzjmkaqq31/M1VeWpyKPLAKtc5Kjtn+jSOPNJHEiKNbOf81Fq1qcikbBJKbfor8oECAa6n5pxLGmwsZUH5gsWCEIllED0gVSukqqOkBoybp/kaPjni0AdYsqxqA2BJ6p3Ic0xxIoFEf/7cMTzg5SxROgu5YvKLJ6bybwZuCDL+DQxIphAFljISYCCy+Xcb5rrhN1euHJHRX52XSmSUggg8koeRCD2GoCQZB/DwOSbZwdQEIFQSBBgmjunakkmx9blYhqSZw83+2x2dJRAmJou13///9xdOmrqNzYmtzUVJZfLkUVJhkaaqlv+pZVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+3LE7QAPuTrW7DzLyp4nEJXMLXlVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ==');
  voice.currentTime=0;voice.play().catch(()=>{});
  myau.textContent='Мяу!';clearTimeout(hideVoice);
  hideVoice=setTimeout(()=>myau.textContent='',1500);
});
dlg.addEventListener('pointermove',e=>{
  if(kot.disabled||tiho.matches||e.pointerType!=='mouse')return;
  const r=kl.getBoundingClientRect();
  if(!r.width)return;
  const shift=(v,center)=>Math.max(-1,Math.min(1,(v-center)*2/r.width))*r.width*.045+'px';
  kot.style.setProperty('--mx',shift(e.clientX,r.left+r.width/2));
  kot.style.setProperty('--my',shift(e.clientY,r.top+r.height/2));
});
tiho.addEventListener('change',()=>{
  if(!dlg.open)return;
  if(tiho.matches){flip?.cancel();kot.style.removeProperty('--mx');kot.style.removeProperty('--my')}
  else pusk();
});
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
const pokaz=i=>{if(i===akt)return;akt=i;ssyl.forEach((a,j)=>a.classList.toggle('ek-tut',j===i));cherta(vr);const da=()=>{if(akt!==i)return;
  if(i===1){kot.disabled=false;entered=vr;nextFlip=vr+5700}else resetCat();
  sceny.forEach((s,j)=>s.classList.toggle('ek-da',j===i));dlg.classList.add('ek-got');};if(sceny[i].gotova)da();else gruz(i).then(da);};
const forma=t=>{const w=kl.offsetWidth,h=kl.offsetHeight;if(!w)return;let d='',N=26,P=[];for(let i=0;i<N;i++){const a=i/N*Math.PI*2,k=.905+.04*Math.sin(3*a+t/1100)+.03*Math.sin(4*a-t/800)+.022*Math.sin(2*a+t/1700);P.push([w/2*(1+Math.cos(a)*k),h/2*(1+Math.sin(a)*k)]);}
  for(let i=0;i<N;i++){const a=P[i],b=P[(i+1)%N],x=((a[0]+b[0])/2).toFixed(1),y=((a[1]+b[1])/2).toFixed(1);d+=i?`Q${a[0].toFixed(1)} ${a[1].toFixed(1)} ${x} ${y}`:`M${x} ${y}`;}
  const a=P[0],b=P[1];kl.style.clipPath=`path("${d}Q${a[0].toFixed(1)} ${a[1].toFixed(1)} ${((a[0]+b[0])/2).toFixed(1)} ${((a[1]+b[1])/2).toFixed(1)}Z")`;};
const konec=()=>{resetCat();nap=0;m=0;cancelAnimationFrame(id);id=0;dlg.classList.remove('ek-est','ek-sl','ek-uh','ek-got');sceny.forEach(s=>s.classList.remove('ek-da'));ssyl.forEach(a=>a.classList.remove('ek-klik'));if(dlg.open)dlg.close();kn.setAttribute('aria-expanded','false');kn.focus({preventScroll:true});
  if(cel){const c=cel;cel=null;if(Math.abs(c.getBoundingClientRect().top)>4)c.scrollIntoView({behavior:'instant',block:'start'});}};
const shag2=n=>{id=0;const d=Math.min(90,n-(t0||n));t0=n;vr+=d;if(nap){if(nap>0&&m>430)dlg.classList.add('ek-sl');m+=d*(nap>0?1:-1.45);if(nap>0&&m>=VSEGO){m=VSEGO;nap=0;}if(nap<0&&m<=0){g.clearRect(0,0,W,H);konec();return;}ris();}
  if(!tiho.matches){forma(vr);cherta(vr);
    if(!kot.disabled){
      if(zem&&vr>=globeAt){zem(vr-entered);globeAt=vr+33}
      if(vr>=nextFlip){turn();nextFlip=vr+10800}
    }
    if(!matchMedia('(hover:hover)').matches){sm2+=d;if(sm2>(akt===1?7800:3400)){sm2=0;pokaz((akt+1)%ssyl.length);}}}if(dlg.open&&(nap||!tiho.matches))id=requestAnimationFrame(shag2);};
const pusk=()=>{t0=0;if(!id)id=requestAnimationFrame(shag2);};
const otkr=()=>{if(dlg.open)return;cel=null;razmer();dlg.showModal();dlg.scrollTop=0;kn.setAttribute('aria-expanded','true');const r=kn.getBoundingClientRect();zk.style.left=r.left+'px';zk.style.top=r.top+'px';akt=-1;zaranee();mesto();sm2=0;pokaz(tiho.matches&&!matchMedia('(hover:hover)').matches?1:0);forma(0);zk.focus({preventScroll:true});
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
