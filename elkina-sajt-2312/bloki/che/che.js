// Блок «Читай как Чегевара»: книга-слайдер и голос. Зависимостей и глобальных имён нет.
(()=>{'use strict';
const S=document.querySelector('section.che');if(!S)return;
const BAZA=S.dataset.baza||new URL('.',document.currentScript.src).href;
const $=s=>S.querySelector(s),el=(t,c)=>{const e=document.createElement(t);if(c)e.className=c;return e;};
const tiho=matchMedia('(prefers-reduced-motion:reduce)'),odna=matchMedia('(max-width:759px)');
const ogr=(x,a,b)=>Math.min(b,Math.max(a,x)),gl=x=>{x=ogr(x,0,1);return x*x*(3-2*x);},zhdu=ms=>new Promise(r=>setTimeout(r,ms));

// ---- содержание книги ----
const P={b1:'Читай как Чегевара',b9:'Аста ла виста, скука',b13:'Берет не выдаём. Книги да',b16:'Че читаем?',b17:'Устрой переворот страницы',b18:'Банк клуба Че: 5 песо за главу',b19:'Вива ла книга!',b20:'Вызов принят',b21:'Хочешь изменить мир? Начни с оглавления',b23:'Аста ла глава, сьемпре!',b24:'Не листай ленту, листай книгу',b25:'Книга на 400 страниц? Вызов принят',b27:'Вся власть читателям',b28:'Книжный суп',
 v2:'Товарищ! Вступай в книжный клуб',v3:'Увидимся в книжном клубе',v4:'Вступай в книжный клуб!',v6:'Книжный клуб ищет читателей',v7:'Книжный клуб Че открыт',v8:'Книжный клуб Че открыт. Вступай!',v9:'Вступай в клуб и получи карту банка Че',v10:'Всё это ты прочитаешь',v11:'Вступай в клуб и получи чёрную карту Че',
 g3:'Чегевара. Читай до победы!',g4:'Революция начинается с одной страницы',g11:'Корешки, кореша по книгам',g15:'А ты читаешь?',g16:'Читай! Книжный клуб Чегевара',g17:'Вести книжного клуба',g18:'Чегевара, книжный клуб',g20:'Вождь смотрит, что ты читаешь'};
const p=i=>({t:'p',i}),a=(i,slovo,fon,cv)=>({t:'a',i,slovo,fon,cv}),G=(i,fon)=>({G:1,i,fon});
const RAZV=[
 [p('b17'),p('b24')],G('g4','#e6007d'),
 [a('golosa','Голоса','#ff2e88'),p('b28')],[p('b19'),p('v4')],G('g18','#ffe600'),
 [p('b21'),a('kniga','Книга','#00bfff')],[p('v10'),p('b18')],G('g20','#ff2e88'),
 [p('b23'),p('b20')],[a('vstrecha','Встреча','#ffe600'),p('v6')],G('g11','#1f46ff'),
 [p('b25'),p('b13')],[{t:'s',i:['g3','g16']},p('b16')],[a('glavnaya','Вызовы','#d2231c','#fff'),p('v9')],G('g17','#f0eadb'),
 [p('b27'),a('nagrady','Награды','#6a2cf5','#fff')],[{t:'v',i:'g15-slovo'},{t:'v',i:'g15-lica'}]];// g15 по частям: вопрос и один крупный портрет, портреты сменяются
// плакаты лежат дугой вокруг книги: слева «(», справа «)». Угол на дуге даёт и место, и наклон, поэтому ряд ровный
const DUGA=[['b23','b9','v2','v11'],['v8','v9','v3','v7']],UG=[-1,-.36,.3,.9];
const STENA=DUGA.flatMap((r,j)=>r.map((i,n)=>[i,j?1:-1,UG[n]]));// плакат, сторона, место на дуге от -1 (верх) до 1 (низ)
const EKR={golosa:'голосование за книгу',kniga:'чтение книги по главам',vstrecha:'встреча клуба по сценарию',glavnaya:'вызов недели',nagrady:'песо и коллекция портретов'};
const imya=o=>o.t==='a'?'Экран клуба: '+EKR[o.i]:o.t==='s'?o.i.map(imya0).join('. '):o.t==='0'?'':imya0(o.t==='v'?'g15':o.i),imya0=i=>'Плакат «'+P[i]+'»';
let KN=[];// [{l,r}]
const sobrat=()=>{
 if(!odna.matches)return RAZV.map(r=>r.G?{l:{t:'g',i:r.i,fon:r.fon},r:{t:'g',i:r.i,fon:r.fon}}:{l:r[0],r:r[1]});
 const v=[],pust={t:'0'};let zh=null;
 for(const r of RAZV){if(r.G){if(zh){v.push({t:'s',i:[zh,r.i]});zh=null;}else zh=r.i;}else v.push(...r);}
 if(zh)v.push({t:'s',i:[zh]});
 const est=new Set(RAZV.flatMap(r=>r.G?[]:r.map(o=>o.i)));for(const s of STENA)if(!est.has(s[0]))v.push(p(s[0]));
 return v.map(r=>({l:pust,r}));
};
const kart=(f,alt,c)=>{const i=el('img',c);i.decoding='sync';i.draggable=false;i.alt=alt||'';if(!f.startsWith('a-'))i.dataset.uiSnimok='';/* плакат, не фото: вертикальный формат законный */i.src=BAZA+'img/'+f+'.webp';return i;};
const list=(o,st,alt)=>{const d=el('div','che-s che-'+st);
 if(o.t==='p')d.append(kart(o.i,alt&&imya(o),'che-polno'));
 else if(o.t==='g'){d.style.background=o.fon;d.append(kart(o.i,alt&&st==='lev'&&imya(o),'che-shir'));}
 else if(o.t==='s'){d.style.background='#f0e9db';for(const i of o.i)d.append(kart(i,alt&&imya0(i),'che-para'));}
 else if(o.t==='v'){if(o.i==='g15-slovo')d.append(kart(o.i,alt&&imya(o),'che-polno'));else{const l=el('div','che-lica');l.style.backgroundImage=`url("${BAZA}img/${o.i}.webp")`;l.style.animationDelay=-(performance.now()%19200)+'ms';d.append(l);}}/* задержка от общих часов: у копий страницы тот же портрет */
 else if(o.t==='a'){d.style.background=o.fon;d.style.color=o.cv||'#111';const s=el('span','che-slovo'),e=el('div','che-ekran');s.textContent=o.slovo;s.setAttribute('aria-hidden','true');e.append(kart('a-'+o.i,alt&&imya(o)));d.append(s,e);}
 return d;};
const fajly=o=>o.t==='0'?[]:o.t==='s'?o.i:[o.t==='a'?'a-'+o.i:o.i];
const keh=new Map(),gruz=f=>{if(!keh.has(f)){const i=new Image();i.src=BAZA+'img/'+f+'.webp';keh.set(f,i.decode().then(()=>i,()=>i));}return keh.get(f);};
const zaranee=s=>{for(const d of[0,1,-1,2])for(const st of'lr')fajly(KN[mod(s+d)][st]).forEach(gruz);};
const mod=i=>(i%KN.length+KN.length)%KN.length;

// ---- сцена ----
const sc=$('.che-scena'),mir=el('div','che-mir'),kn=el('div','che-kniga');
const doskL=el('div','che-dosk che-dosk-l'),doskP=el('div','che-dosk che-dosk-p'),obL=el('div','che-obrez che-obrez-l'),obP=el('div','che-obrez che-obrez-p'),
 stL=el('div','che-st che-st-l'),stP=el('div','che-st che-st-p'),tL=el('div','che-ten che-ten-l'),tP=el('div','che-ten che-ten-p');
kn.append(doskL,doskP,obL,obP,stL,stP,tL,tP);
for(const[i,x,u]of STENA){const e=el('div','che-plakat'),f=u*.92;e.style.cssText=`--che-x:${x};--che-s:${(Math.sin(f)/Math.sin(.92)).toFixed(3)};--che-g:${((1-Math.cos(f))/(1-Math.cos(.92))).toFixed(3)};--che-r:${(x*u*21).toFixed(1)}deg`;e.setAttribute('aria-hidden','true');mir.append(e);e.dataset.i=i;}
mir.append(kn);sc.append(mir);
const schet=$('.che-schet'),chtec=$('.che-chtec');
let W=0,H=0,s=0,hod=null,intro=null,otkryta=false;
const mer=()=>{W=stL.offsetParent?parseFloat(getComputedStyle(tP).width):0;H=kn.offsetHeight;};
const podpis=govorit=>{const n=KN.length;schet.textContent=(intro?1:s+1)+' / '+n;
 kn.style.setProperty('--che-op',(3+7*(1-s/n)).toFixed(1)+'px');kn.style.setProperty('--che-ol',(3+7*s/n).toFixed(1)+'px');
 if(govorit){const k=KN[s];chtec.textContent=(odna.matches?'Страница ':'Разворот ')+(s+1)+' из '+n+'. '+[...new Set([imya(k.l),imya(k.r)])].filter(Boolean).join('. ');}};
// страницу, которая уже лежит на месте, не пересоздаём: иначе слой мигает пустым
const polozhit=(st,k)=>{const o=KN[k][st===stL?'l':'r'];if(st.cheO===o)return;st.cheO=o;st.replaceChildren(list(o,st===stL?'lev':'prav',1));};
const pokaz=()=>{polozhit(stL,s);polozhit(stP,s);};
// отлистанный лист ещё мгновение лежит сверху, пока под ним рисуется страница
let staryj=[];const ubrat=()=>{staryj.forEach(e=>e.remove());staryj=[];},pozzhe=(...e)=>{ubrat();staryj=e;
 e.forEach(x=>x.querySelectorAll('.che-fors,.che-gr').forEach(y=>y.style.opacity=.99));// непрозрачный слой браузер считает заслонкой и не рисует то, что под ним
 setTimeout(()=>{if(staryj===e)ubrat();},140);};

// ---- лист, который гнётся ----
const naklon=(u,p)=>Math.PI*gl(p*1.42-.42*(1-u));// край листа идёт первым, корешок догоняет
const sdelat=(sa,sb)=>{const N=odna.matches?12:16,w=W/N,L=el('div','che-list'),pl=[];L.setAttribute('aria-hidden','true');
 for(let i=0;i<N;i++){const zap=i<N-1?1.6:0,q=el('div','che-pl'),f=el('div','che-gr'),z=el('div','che-gr che-gr-z'),fu=el('u'),zu=el('u');
  q.style.width=w+zap+'px';
  const a=list(KN[sa].r,'prav'),b=list(KN[sb].l,'lev');a.style.left=-i*w+'px';b.style.left=-(W-(i+1)*w-zap)+'px';
  f.append(a,fu);z.append(b,zu);q.append(f,z);L.append(q);pl.push({q,fu,zu});}
 return{L,pl,N,w};};
const svet=(u,ug)=>{const v=.52*(1-Math.cos(ug))-.13*Math.sin(2*ug);u.style.background=v<0?'#fff':'#000';u.style.opacity=Math.abs(v).toFixed(3);};
const risuj=()=>{const h=hod;if(!h)return;const vp=h.d>0;let x=0,z=1;
 h.pl.forEach((o,i)=>{const u=(i+.5)/h.N,A=vp?naklon(u,h.p):Math.PI-naklon(u,1-h.p);
  o.q.style.transform=`translate3d(${x.toFixed(2)}px,0,${z.toFixed(2)}px) rotateY(${(-A*180/Math.PI).toFixed(2)}deg)`;
  svet(o.fu,Math.min(A,Math.PI/2));svet(o.zu,Math.min(Math.PI-A,Math.PI/2));x+=h.w*Math.cos(A);z+=h.w*Math.sin(A);});
 const k=Math.sin(Math.PI*h.p),dx=x/W;
 tP.style.opacity=(k*.75).toFixed(3);tP.style.transform=`translateZ(.4px) scaleX(${ogr(dx+.22,.05,1).toFixed(3)})`;
 tL.style.opacity=(k*.75).toFixed(3);tL.style.transform=`translateZ(.4px) scaleX(${ogr(-dx+.22,.05,1).toFixed(3)})`;};
const nachat=d=>{// d=1 вперёд, -1 назад
 mer();ubrat();const iz=s,k=mod(s+d),sa=d>0?iz:k,sb=d>0?k:iz;
 hod={d,iz,k,p:d>0?0:1,...sdelat(sa,sb),anim:0};
 risuj();kn.append(hod.L);
 // под листом: слева страница «до», справа страница «после»
 polozhit(d>0?stP:stL,k);
 S.dataset.cheHod='1';zaranee(k);};
const konec=da=>{const h=hod;if(!h)return;cancelAnimationFrame(h.anim);hod=null;delete S.dataset.cheHod;if(da)s=h.k;
 pokaz();pozzhe(h.L);tL.style.opacity=tP.style.opacity=0;podpis(da&&!intro);h.gotovo&&h.gotovo();};
const dovesti=(da,ms)=>new Promise(r=>{const h=hod,ot=h.p,k=(h.d>0)===da?1:0,t0=performance.now();h.gotovo=r;h.da=da;
 const shag=t=>{if(hod!==h)return;const q=ogr((t-t0)/ms,0,1),e=h.tyan?1-(1-q)**3:q<.5?2*q*q:1-(2-2*q)**2/2;h.p=ot+(k-ot)*e;risuj();if(q<1)h.anim=requestAnimationFrame(shag);else konec(da);};
 h.anim=requestAnimationFrame(shag);});
const dosrochno=()=>{if(hod)konec(hod.da!==false);};
const idti=(d,ms)=>{if(!KN.length)return;if(intro)prervat();if(!otkryta)srazu();dosrochno();
 if(tiho.matches){s=mod(s+d);pokaz();podpis(true);zaranee(s);return Promise.resolve();}
 nachat(d);return dovesti(true,ms||(odna.matches?720:900));};

// ---- вылет и раскрытие ----
const polozh=(x,y,z,rx,ry,rz,zakr)=>{const o=W/2*zakr;kn.style.transform=`translate3d(${x+(odna.matches?o:0)}px,${y}px,${z}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) translate3d(${-o}px,0,0)`;};
const POKOJ=[0,0,0,5,0,0,0];
const sobratZakrytuyu=()=>{const T=Math.round(W*.1),kr=el('div','che-krysh'),ob=el('div','che-obl'),fo=el('div','che-fors'),to=el('div','che-tolsh');
 ob.append(kart('b1'));fo.append(list(KN[s].l,'lev'));kr.append(ob,fo);
 const lin=(u,c1='#f6efdf',c2='#c3b699')=>`repeating-linear-gradient(${u}deg,${c1} 0 1px,${c2} 1px 3px)`;
 const gran=(css,c)=>{const i=el('i',c);i.style.cssText+=css;to.append(i);};
 gran(`transform:translateZ(${-T-3}px)`,'che-zad');
 gran(`left:0;top:-9px;width:${T+4}px;height:${H+18}px;transform-origin:0 50%;transform:translateZ(1px) rotateY(90deg);background:linear-gradient(90deg,#8d110d,#d2231c 30%,#d2231c 70%,#8d110d)`);
 gran(`left:${W}px;top:0;width:${T}px;height:${H}px;transform-origin:0 50%;transform:rotateY(90deg);background:${lin(90)}`);
 gran(`left:0;top:0;width:${W}px;height:${T}px;transform-origin:50% 0;transform:rotateX(-90deg);background:${lin(180)}`);
 gran(`left:0;top:${H}px;width:${W}px;height:${T}px;transform-origin:50% 0;transform:rotateX(-90deg);background:${lin(180)}`);
 return{kr,to};};
const prervat=()=>{const i=intro;if(!i)return;intro=null;cancelAnimationFrame(i.anim);if(hod)konec(true);s=0;srazu();};
const srazu=plavno=>{const z=S.querySelectorAll('.che-krysh,.che-tolsh');plavno?pozzhe(...z):z.forEach(e=>e.remove());for(const e of[doskL,doskP,obL,obP,stL,stP])e.classList.remove('che-net');
 otkryta=true;doskL.style.opacity='';polozh(...POKOJ);S.classList.add('che-gotov','che-mesto');pokaz();podpis();zaranee(s);};
const vylet=async()=>{const ya=intro={anim:0};
 // для полёта нужна только обложка, остальное догружается, пока книга летит
 s=mod(-2);const obl=gruz('b1'),nutro=Promise.all([...['l','r'].flatMap(k=>fajly(KN[s][k]).map(gruz)),...STENA.map(x=>gruz(x[0]))]);zaranee(s);zaranee(0);
 await Promise.race([obl,zhdu(3500)]);
 if(intro!==ya)return;mer();pokaz();
 const{kr,to}=sobratZakrytuyu();kn.append(to,kr);for(const e of[doskL,doskP,obL,obP,stL])e.classList.add('che-net');stP.classList.remove('che-net');
 const kadry=(ms,f)=>new Promise(r=>{const t0=performance.now(),g=t=>{if(intro!==ya)return;const q=ogr((t-t0)/ms,0,1);f(q);if(q<1)ya.anim=requestAnimationFrame(g);else r();};ya.anim=requestAnimationFrame(g);});
 const vv=innerWidth;kr.style.transform='translateZ(3px)';
 S.classList.add('che-gotov');S.dataset.cheIntro='1';
 // 1. книга прилетает из глубины с оборотом и подлетает к зрителю
 await kadry(odna.matches?1300:1500,q=>{const e=1-(1-q)**3,k=Math.sin(Math.PI*gl((q-.35)/.65));
  kn.style.opacity=ogr(q*8,0,1);polozh((1-e)*vv*.42,(1-e)*H*.75-k*H*.03,-2600*(1-e)+k*(odna.matches?60:190),5+(1-e)*52,-400*(1-e)-14*k,(1-e)*-34,1);});
 if(intro!==ya)return;
 await Promise.race([nutro,zhdu(2500)]);if(intro!==ya)return;
 // 2. обложка открывается, из книги разлетаются плакаты
 S.classList.add('che-vylet');setTimeout(()=>S.classList.remove('che-vylet'),2800);// иначе поворот экрана запустит разлёт заново
 doskL.classList.remove('che-net');doskL.style.opacity=0;
 await kadry(odna.matches?850:1000,q=>{const e=q<.5?4*q**3:1-(2-2*q)**3/2;polozh(0,0,70*Math.sin(Math.PI*q),5+9*Math.sin(Math.PI*q),0,0,1-e);
  kr.style.transform=`translateZ(3px) rotateY(${-180*e}deg)`;});
 if(intro!==ya)return;
 doskL.style.opacity='';srazu(true);await zhdu(160);if(intro!==ya)return;
 // 3. два быстрых листа до первого разворота
 for(let i=0;i<2;i++){nachat(1);await dovesti(true,560);if(intro!==ya)return;}
 intro=null;delete S.dataset.cheIntro;podpis();
 // 4. край листа приподнимается: книгу можно тянуть
 await zhdu(900);if(hod||!otkryta||s||tyan)return;nachat(1);const h=hod;h.namek=1;
 const t0=performance.now();const g=t=>{if(hod!==h||!h.namek)return;const q=(t-t0)/1100;h.p=.2*Math.sin(Math.PI*ogr(q,0,1));risuj();if(q<1)h.anim=requestAnimationFrame(g);else konec(false);};h.anim=requestAnimationFrame(g);h.da=false;};

// ---- управление ----
S.querySelectorAll('[data-che]').forEach(b=>b.addEventListener('click',()=>idti(+b.dataset.che)));
let tyan=null,vidno=false;
sc.addEventListener('pointerdown',e=>{if(e.button||!e.isPrimary)return;tyan={x:e.clientX,y:e.clientY,x1:e.clientX,t1:e.timeStamp,v:0,h:null};});
sc.addEventListener('pointermove',e=>{const t=tyan;if(!t){myshka(e);return;}const dx=e.clientX-t.x,dy=e.clientY-t.y;
 if(!t.h){if(Math.abs(dx)<7||Math.abs(dx)<Math.abs(dy))return;if(tiho.matches){tyan=null;idti(dx<0?1:-1);return;}
  if(intro)prervat();if(!otkryta)srazu();dosrochno();try{sc.setPointerCapture(e.pointerId);}catch(_){}
  nachat(dx<0?1:-1);t.h=hod;hod.tyan=1;t.x=e.clientX;sc.classList.add('che-tyanet');}
 if(hod!==t.h)return;const dt=e.timeStamp-t.t1;if(dt>0)t.v=.6*(e.clientX-t.x1)/dt+.4*t.v;t.x1=e.clientX;t.t1=e.timeStamp;
 const put=ogr(-(e.clientX-t.x)*t.h.d/(W*(odna.matches?.95:1.7)),0,1);t.h.p=t.h.d>0?put:1-put;risuj();});
const otpustil=(e,otmena)=>{const t=tyan;tyan=null;sc.classList.remove('che-tyanet');if(!t)return;
 if(!t.h){if(otmena||Math.hypot(e.clientX-t.x,e.clientY-t.y)>8)return;const r=kn.getBoundingClientRect(),x=e.clientX-(odna.matches?innerWidth*.3:sc.getBoundingClientRect().left+sc.clientWidth/2);
  if(!odna.matches&&Math.abs(x)>W*1.05)return;idti(x<0?-1:1);return;}
 if(hod!==t.h)return;const put=t.h.d>0?t.h.p:1-t.h.p,sk=e.timeStamp-t.t1<90?-t.v*t.h.d:0,da=!otmena&&(put>.3&&sk>-.3||sk>.35);
 dovesti(da,ogr(620*(da?1-put:put)+160,200,700));};
sc.addEventListener('pointerup',e=>otpustil(e));sc.addEventListener('pointercancel',e=>otpustil(e,true));
sc.addEventListener('dragstart',e=>e.preventDefault());
S.addEventListener('keydown',e=>{if(!vidno||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.defaultPrevented)return;const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
 if(!d||e.target.closest&&e.target.closest('input,textarea,select,[contenteditable],audio,video'))return;e.preventDefault();idti(d);});
// книга чуть поворачивается за мышью
let mx=0,my=0,cx=0,cy=0,mid=0;
const kach=()=>{mid=0;cx+=(mx-cx)*.09;cy+=(my-cy)*.09;if(otkryta&&!intro)polozh(0,0,0,5-cy*3,cx*5,0,0);if(Math.abs(mx-cx)+Math.abs(my-cy)>.004)mid=requestAnimationFrame(kach);};
const myshka=e=>{if(e.pointerType!=='mouse'||tiho.matches)return;const r=sc.getBoundingClientRect();mx=(e.clientX-r.left)/r.width*2-1;my=(e.clientY-r.top)/r.height*2-1;if(!mid)mid=requestAnimationFrame(kach);};
sc.addEventListener('pointerleave',()=>{if(tyan)return;mx=my=0;if(!mid)mid=requestAnimationFrame(kach);});

// ---- запуск ----
KN=sobrat();mer();for(const e of[doskL,doskP,obL,obP,stL,stP])e.classList.add('che-net');podpis();
const plak=()=>mir.querySelectorAll('.che-plakat').forEach((e,i)=>{if(!e.firstChild)e.append(kart(e.dataset.i));e.style.setProperty('--che-d',(.18+i*.09)+'s');});
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();gruz('b1');plak();zaranee(0);zaranee(mod(-2));}},{rootMargin:'900px 0px'}).observe(sc);
new IntersectionObserver(e=>{vidno=e[0].isIntersecting&&e[0].intersectionRatio>=.45;if(!e[0].isIntersecting&&intro)prervat();if(vidno&&!otkryta&&!intro){if(tiho.matches)srazu();else vylet();}},{threshold:[0,.45,.6]}).observe(sc);
odna.addEventListener('change',()=>{if(intro)prervat();dosrochno();KN=sobrat();s=0;if(otkryta){pokaz();zaranee(0);polozh(...POKOJ);}podpis();});
let rt=0;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{const w=W;mer();if(Math.abs(w-W)>.5){if(intro)prervat();dosrochno();}},120);});

// ---- голос ----
const FR=[
 {i:'hola',k:'Привет',es:'¡Hola, compañero! ¡Bienvenido al club!',ru:'Привет, товарищ! Добро пожаловать в клуб!',v:'sptm105uozorro50000000000lyqrsqqqmrm100000000000'},
 {i:'venceremos',k:'Победа',es:'¡Venceremos! ¡Página por página!',ru:'Мы победим! Страница за страницей!',v:'ytostrtmoa0000000000izltppvpyiwqqn40000000000000'},
 {i:'r-buena-pregunta',k:'Вопрос',es:'¡Buena pregunta! ¡Sigue pensando!',ru:'Хороший вопрос! Думай дальше!',v:'rwvvvuxtszg200000000008gxwtxrvzuut50000000000000'},
 {i:'desafio',k:'Вызов',es:'¡Desafío aceptado! ¡Vamos con todo!',ru:'Вызов принят! Погнали на полную!',v:'tppmqnlphzuro60000000000ksnnosmuorl1000000000000'}];
const pleer=$('.che-pleer'),play=$('.che-play'),es=$('.che-es'),ru=$('.che-ru'),vol=$('.che-volna'),fr=$('.che-frazy'),podp=$('.che-podp');
let zv=null,fi=0,gid=0;
const vybor=i=>{fi=i;const f=FR[i];f.o=f.o||[...f.v].map(c=>parseInt(c,36)/35);
 es.replaceChildren();ru.textContent=f.ru;const sl=f.es.split(' ');sl.forEach((w,j)=>{const n=el('span');n.textContent=w;es.append(n,j<sl.length-1?' ':'');});
 // какое слово звучит: доля букв внутри своей половины фразы, границы половин видны по паузе в звуке
 const gr=[[0,0],[0,0]];let c=0;f.o.forEach((x,j)=>{if(x>.12){if(j>16&&c===0)c=1;if(!gr[c][1])gr[c][0]=j;gr[c][1]=j+1;}});
 const pol=[[],[]];let g=0;sl.forEach((w,j)=>{pol[g].push(j);if(/[!?]$/.test(w))g=1;});f.kon=[];f.nach=[];
 pol.forEach((q,m)=>{const vs=q.reduce((x,j)=>x+sl[j].length,0);let x=0;for(const j of q){f.nach[j]=(gr[m][0]+(gr[m][1]-gr[m][0])*x/vs)/48;x+=sl[j].length;}});
 vol.replaceChildren(...f.o.map(x=>{const b=el('b');b.style.height=Math.max(7,x*100)+'%';return b;}));
 fr.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));};
const kadr=()=>{gid=0;const q=zv&&zv.duration?zv.currentTime/zv.duration:0,f=FR[fi];
 const ig=zv&&!zv.paused&&!tiho.matches,gr=ig?f.o[Math.min(47,Math.floor(q*48))]||0:0,tt=performance.now()/90;
 [...vol.children].forEach((b,j)=>{b.classList.toggle('che-byl',j/48<q);b.style.scale=ig?'1 '+(1+gr*1.1*Math.abs(Math.sin(tt+j*1.9))).toFixed(2):'';});[...es.children].forEach((n,j)=>n.classList.toggle('che-skaz',q>=f.nach[j]));
 play.style.setProperty('--che-gr',zv&&!zv.paused?(f.o[Math.min(47,Math.floor(q*48))]||0).toFixed(2):0);
 if(zv&&!zv.paused)gid=requestAnimationFrame(kadr);};
const stop=()=>{pleer.classList.remove('che-igraet');play.setAttribute('aria-label','Послушай Че');podp.textContent='Послушай';cancelAnimationFrame(gid);kadr();};
const igrat=async()=>{const f=FR[fi],src='https://cdn.kp-catalyst.ru/previews/elkina-sajt-2312/'+f.i+'.mp3';
 if(!zv){zv=new Audio();zv.preload='none';zv.addEventListener('pause',stop);zv.addEventListener('ended',()=>{zv.currentTime=0;stop();});
  zv.addEventListener('playing',()=>{pleer.classList.add('che-igraet');play.setAttribute('aria-label','Пауза');podp.textContent='Пауза';if(!gid)gid=requestAnimationFrame(kadr);});S.cheZvuk=zv;}
 if(zv.src!==src)zv.src=src;try{await zv.play();}catch(e){if(e.name!=='AbortError'){stop();ru.textContent=f.ru+' (звук не загрузился, нажмите ещё раз)';}}};
FR.forEach((f,i)=>{const b=el('button');b.type='button';b.textContent=f.k;b.addEventListener('click',()=>{if(zv&&!zv.paused)zv.pause();if(zv)zv.currentTime=0;vybor(i);igrat();});fr.append(b);});
play.addEventListener('click',()=>{if(zv&&!zv.paused)zv.pause();else igrat();});
new IntersectionObserver(e=>{if(!e[e.length-1].isIntersecting&&zv&&!zv.paused)zv.pause();}).observe($('.che-verh')||S);// блок ушёл с экрана, голос замолкает
vybor(0);
})();

// Тетрадь по алфавиту: буква на краю открывает запись, старый лист уходит через пружину. Работает только внутри своего блока.
(()=>{'use strict';
const S=document.querySelector('section.che'),T=S&&S.querySelector('.che-tetr');if(!T)return;
const baza=S.dataset.baza;
if(baza){S.querySelector('.che-foto img').src=baza+'img/che-gazeta-1961.webp';S.querySelector('.che-rasskaz .che-otkr').href=baza+'pochemu-che/';}
const L=T.querySelector('.che-listy'),z=[...T.querySelectorAll('.che-zap')],k=[...T.querySelectorAll('.che-bukvy button')],tiho=matchMedia('(prefers-reduced-motion:reduce)');
let n=0,uhod=null;
const snyat=e=>{// лист переворачивается вокруг пружины и исчезает
 if(uhod)uhod.remove();uhod=e;e.classList.add('che-uhod');e.setAttribute('aria-hidden','true');T.append(e);
 e.addEventListener('animationend',()=>{e.remove();if(uhod===e)uhod=null;});};
const otkr=i=>{i=(i+z.length)%z.length;if(i===n)return;
 if(!tiho.matches){const e=document.createElement('div');e.className='che-staryj';e.append(...[...z[n].childNodes].map(x=>x.cloneNode(true)));snyat(e);}
 z[n].hidden=true;z[i].hidden=false;k.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));n=i;};
k.forEach((b,i)=>b.addEventListener('click',()=>otkr(i)));
L.addEventListener('click',()=>{if(!String(getSelection()))otkr(n+1);});
T.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!d||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();e.stopPropagation();otkr(n+d);k[n].focus();});
// тетрадь ушла с экрана: отпускаем фокус, чтобы клавиши снова листали страницу
new IntersectionObserver(z=>{const a=document.activeElement;if(!z[z.length-1].isIntersecting&&T.contains(a))a.blur();}).observe(T);
// обложка открывается, когда тетрадь доехала до экрана
if(!tiho.matches&&'IntersectionObserver'in window){const o=document.createElement('div');o.className='che-staryj che-oblozhka';o.setAttribute('aria-hidden','true');o.innerHTML='<b>Че</b><i>от А до Я</i>';T.append(o);
 new IntersectionObserver((e,io)=>{if(e[e.length-1].isIntersecting){io.disconnect();setTimeout(()=>{if(o.isConnected&&!uhod)snyat(o);else o.remove();},350);}},{threshold:.6}).observe(T);}
})();

// «Клуб в телефоне»: ?klub=2 и ?klub=3 меняют оформление, без параметра вид 2 (выбор Маши 25.12), ?klub=1 прежний. Градиент ходит так же, как в прежнем виде.
(()=>{'use strict';
const v=new URLSearchParams(location.search).get('klub')||'2',C=document.querySelector('section.che');if(!C||v!=='2'&&v!=='3')return;
const BAZA=C.dataset.baza||new URL('.',document.currentScript.src).href,APP='https://maria177777773.github.io/knizhnyy-klub/app/?brand=che&mode=member&tab=';
const E=[['glavnaya','home','вызов недели'],['golosa','vote','голосование за книгу'],['kniga','book','чтение книги по главам'],['vstrecha','meet','встреча клуба'],['nagrady','rewards','награды и портреты']];
const el=(t,c)=>{const e=document.createElement(t);if(c)e.className=c;return e;},tiho=matchMedia('(prefers-reduced-motion:reduce)');
let S=document.querySelector('#klub-ekrany');if(!S){S=el('section');S.id='klub-ekrany';C.after(S);}
S.className='chk chk-'+v;S.setAttribute('aria-labelledby','chk-z');
S.innerHTML='<div class="chk-karta">'+(v==='2'?'<div class="chk-sl">':'')+'<h2 id="chk-z"><span>Клуб'+(v==='2'?' в</span> <span>телефоне':'</span> <span>в телефоне')+'</span></h2>'
 +'<a class="chk-kn" target="_blank" rel="noopener" href="'+APP+'home">Открыть клуб</a>'+(v==='2'?'</div>':'')+'<a class="chk-tel" target="_blank" rel="noopener"></a></div>';
const karta=S.firstChild,tel=S.querySelector('.chk-tel');
const kart=i=>{const m=el('img');m.src=BAZA+'img/a-'+E[i][0]+'.webp';m.width=600;m.height=1305;m.alt='';m.decoding='async';m.dataset.uiSnimok='';return m;};
const ek=()=>el('span','chk-ek');
let n=0,vert=null,ug=0,vidno=false,takt=0,smena=0,shag=0;
const podpis=()=>{tel.href=APP+E[n][1];tel.setAttribute('aria-label','Экран клуба: '+E[n][2]);};
if(v==='2'){const e=ek();e.append(kart(0));tel.append(e);}
else{vert=el('span','chk-vert');const a=ek(),b=ek();a.append(kart(0));b.append(kart(1));vert.append(a,b);
 for(let z=-10;z<=10;z+=2){const i=el('i');i.style.transform=`translateZ(${z}px)`;vert.append(i);}tel.append(vert);}
podpis();
const dalshe=async()=>{const k=(n+1)%E.length,m=kart(k);await m.decode().catch(()=>{});if(!vidno)return;n=k;podpis();
 if(v==='2'){const e=tel.firstChild,st=e.lastChild;while(e.children.length>1)e.firstChild.remove();st.className='chk-star';m.className='chk-nov';e.append(m);const a=tel.classList.contains('chk-a');tel.classList.toggle('chk-a',!a);tel.classList.toggle('chk-b',a);}
 else{ug+=180;vert.children[ug/180%2].replaceChildren(m);vert.style.transform=`rotateY(${ug}deg)`;}};
const cvet=()=>karta.style.setProperty('--cv',(50-50*Math.cos(shag/400*Math.PI+1.1)).toFixed(2)+'%');cvet();
const hod=()=>{clearInterval(takt);clearInterval(smena);if(!vidno||tiho.matches)return;takt=setInterval(()=>{shag++;cvet();},360);smena=setInterval(dalshe,3200);};
tiho.addEventListener('change',hod);
new IntersectionObserver(e=>{vidno=e[e.length-1].isIntersecting;hod();},{threshold:.15}).observe(S);
})();
