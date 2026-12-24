(()=>{'use strict';
const blok=document.getElementById('ekran'),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;},tiho=matchMedia('(prefers-reduced-motion:reduce)'),BAZA='img/';
const q=new URLSearchParams(location.search),chislo=k=>q.has(k)&&isFinite(q.get(k))?+q.get(k):null;
const otr=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))),mix=(a,b,k)=>a+(b-a)*k;
const vyh=x=>1-Math.pow(1-x,3),vhvyh=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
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

const img=(f,w,h,c)=>{const i=new Image(w,h);i.decoding='async';i.alt='';i.src=BAZA+f;if(c)i.className=c;return i;};
// ---------- живые плитки: каждая сцена это функция времени f(t), вне экрана стоит. Кадр для съёмки: ?ek-pl=4000
const TP=(q.get('tp')||'').match(/^[123]$/)?+q.get('tp'):2,plStoit=chislo('ek-pl');
const rub=n=>Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g,'\u00a0'),puh=x=>{const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2);};
const sm=(n,x,y,s=1,r=0,o=1)=>{n.style.transform=`translate(${x}cqw,${y}cqw) rotate(${r}deg) scale(${s})`;n.style.opacity=o;};
const duga=(a,b,h,k)=>[mix(a[0],b[0],k),mix(a[1],b[1],k)-h*4*k*(1-k)];
const SCENY={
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
const plGl=new IntersectionObserver(e=>{for(const x of e){const p=x.target.ekPl;x.target.classList.toggle('ek-zh',x.isIntersecting);if(p){p.vid=x.isIntersecting;}const vd=x.target.ekVd;if(vd){if(x.isIntersecting&&!tiho.matches)vd.play().catch(()=>{});else vd.pause();}}plGo();});
const CDN='https://cdn.kp-catalyst.ru/previews/elkina-lenta-2412/';
// f: имя картинки img/l-<f>.webp, t: подпись, vid1: чем живёт плитка (см. LENTA), n: номер по порядку
const plitka=([f,t,vid1],n)=>{const li=el('li'),o=el('div','ek-pl'),rolik=/\.mp4$/.test(vid1||'')&&vid1;if(n%2)o.classList.add('ek-pl-proezd');
  if(rolik){const vd=el('video');Object.assign(vd,{muted:true,loop:true,playsInline:true,preload:'none',poster:`${BAZA}l-${f}.webp?v=3`});vd.setAttribute('aria-label',t);vd.src=/^https?:/.test(rolik)?rolik:CDN+rolik;o.append(vd);o.ekVd=vd;}
  else if(SCENY[vid1]){const v=el('div','ek-pl-v ek-pl-'+f);o.append(v);o.setAttribute('aria-hidden','true');const s=SCENY[vid1](v);o.ekPl={t:0,vid:false,...s};zhivie.add(o.ekPl);s.f(0);}
  else{if(vid1==='stoit')o.classList.add('ek-pl-stoit');const im=new Image(880,495);im.loading='lazy';im.decoding='async';im.src=`${BAZA}l-${f}.webp`;im.alt=t;im.draggable=false;im.dataset.uiSnimok='';o.append(im);}
  plGl.observe(o);li.append(o,el('p','',t));return li;};


const LENTA=[
['lev','Африка: сайт путешествия','lev.mp4'],
['volna-fm','Планета «Волна FM»'],
['kniga','Живая книга','kniga-3.mp4'],
['tigry','Игра «Голодные тигры»','tigry'],
['dzhentlmeny','«Джентльмены»: путеводитель по сериалу'],
['antarktida','Антарктида: сайт экспедиции','antarktida.mp4'],
['propuska','«Человеки»: персонал на ивенты'],
['tender','«Тендер-Печь»: из задания в смету','tp'+TP],
['ekrany','Корпоративный книжный клуб'],
['bot-kp','Бот делает КП из одной фразы'],
['baikal','Байкал: зимний тур'],
['stena','Книжный клуб Че'],
['trenazher','Игра: тренажёр продаж'],
['dogovor','Бот собирает договор и счёт из переписки','dogovor'],
['prokat','Каталог оборудования','stoit'],
['hr-panel','HR-панель','hr'],
];

const ryad=(n,t,li)=>{const s=el('article','ob'),h=el('h3');if(n)h.append(el('b','',n));h.append(el('span','',t));li.lastElementChild.remove();const u=el('ul','ek-lenta-raboty');u.append(li);s.append(h,u);if(n)s.id='n'+n;return s;};
document.getElementById('kniga').append(ryad('','Страницы собираются в книгу',plitka(['kniga-4','Книга собирается из страниц и вращается',new URL('kniga-4.mp4',location).href],0)));
[['volna-1','Наушники',1],['volna-2','Планета вместо буквы',1],['volna-3','Рассвет над Африкой']].forEach(([f,t,v],i)=>document.getElementById('volna').append(ryad(i+1,t,plitka([f,t,v?new URL(f+'.mp4',location).href:'stoit'],0))));
LENTA.forEach((x,i)=>document.getElementById('seichas').append(ryad(i+4,x[1],plitka(x,i))));
tiho.addEventListener('change',plGo);document.addEventListener('visibilitychange',plGo);
})();