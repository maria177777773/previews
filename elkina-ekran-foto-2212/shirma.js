// «Ширма»: четыре створки раскладываются гармошкой, створка под курсором раскрывается шире
(()=>{'use strict';const FOTO=HERO.foto;
const {scena,hero,el,img,otr,mix,vyh,vhvyh,chat,SC,k:_k}=HERO,PI=Math.PI,NS='http://www.w3.org/2000/svg';
window.PALITRA={yarko:.5,tekstD:'1.-smoothstep(.40,.56,y)',tekstM:"1.-smoothstep(.46,.58,y)",pyatna:[
  {c:[.13,.07,.55],d:[.4,.2,.7,.5,.95],m:[.3,.2,.9,.5,.95]},{c:[.43,.16,.95],d:[.10,.10,.34,.42,.95],m:[.1,.1,.6,.3,.95]},{c:[.16,.5,1],d:[.92,.06,.34,.4,.95],m:[.95,.16,.5,.26,.9]},
  {c:[.1,.19,.98],d:[.62,.7,.6,.34,.9],m:[.6,.7,.8,.3,.9]},{c:[1,.16,.56],d:[.12,.98,.26,.26,.7],m:[.1,.9,.4,.2,.7]}]};

const znak=(id,vb,c)=>{const s=document.createElementNS(NS,'svg'),u=document.createElementNS(NS,'use');s.setAttribute('viewBox',vb);if(c)s.setAttribute('class',c);u.setAttribute('href','#v3-'+id);s.append(u);return s;};
const sloj=(c,...d)=>{const e=el('div','z '+c);e.append(...d);return e;};
const stvorka=c=>{const n=el('div','v3-st '+c),f=el('div','f'),s=el('i','svet');n.append(f);return{n,f,s,c};};

const znaki=fetch('img/v3-znaki.svg').then(r=>r.text()).then(t=>{const d=el('div');d.hidden=true;d.style.display='none';d.innerHTML=t;scena.prepend(d);}).catch(()=>{});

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
const chel=stvorka('chel'),l1=img('v3-l1.webp',540,539,'l1'),l2=img('v3-l2.webp',540,419,'l2'),l3=img('v3-l3.webp',540,468,'l3'),slovo=sloj('slovo',znak('chel','0 0 6217 607')),podp=sloj('podp','Персонал на ивенты');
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
const ryad=(st,znak0)=>{const n=el('div','v3-ryad'),t=el('i','v3-ten'),sh=el('div','v3-sh');sh.append(...st.map(s=>s.n));n.append(t,sh);scena.append(n);return{n,sh,t,st,znak0};};

const razmer=(W,H,m)=>{
  const R=hero.getBoundingClientRect();mob=m&&W<=600;FOTO.razmer(W,H,m);scena.querySelectorAll('.v3-ryad').forEach(x=>x.remove());akt=-1;
  const nizSlov=()=>Math.max(...[...document.querySelectorAll('.slova>*')].map(n=>n.getBoundingClientRect().bottom))-R.top;
  if(m&&!mob){ // планшет и лежачий телефон: все четыре створки в одну строку под словами
    const y=nizSlov(),u=W/97;P=u;VYS=Math.max(31.4,Math.min(41,(H-y)/u-7));ryady=[ryad(ST,-1)];const r=ryady[0];r.sum=88.5;r.dol=[21,22,24.3,21.2];r.d=17;
    Object.assign(r.n.style,{left:(W-88.5*u)/2+'px',top:y+Math.max(3.5*u,(H-y-VYS*u)/2)+'px',width:88.5*u+'px',height:VYS*u+'px'});
  }else if(!m){const u=Math.min(W/100,H/62.5);P=u;VYS=31.4;ryady=[ryad(ST,-1)];const r=ryady[0];r.sum=88.5;r.dol=[21,22,24.3,21.2];r.d=17;
    Object.assign(r.n.style,{left:(W-88.5*u)/2+'px',top:Math.max(27.4*u,H-(VYS+3.4)*u)+'px',width:88.5*u+'px',height:VYS*u+'px'});
  }else{const y=nizSlov(),zaz=Math.max(12,W*.035);
    const sum=26.2;P=W/2/sum*1.055;const h=Math.min((H-y-zaz*3.2-14)/2,31*P);VYS=h/P;
    ryady=[ryad([che,chel],1),ryad([hr,boty],1)];ryady.forEach((r,i)=>{r.sum=2*sum;r.dol=i?[27.4,25]:[25.6,26.8];r.d=11;
      Object.assign(r.n.style,{left:(W-2*sum*P)/2+'px',top:y+zaz*1.9+i*(h+zaz)+'px',width:2*sum*P+'px',height:h+'px'});});}
  ql=mob?Math.min(1,(VYS-12.6)/15.7):1;qp=mob?Math.min(1,(VYS-9.4)/17.5):1; // низкий экран: фигуры меньше, чтобы не заходили на надписи
  scena.style.setProperty('--p',P+'px');
  for(const r of ryady){r.X=r.dol.slice();r.D=r.d;r.sh.style.perspective=(mob?62:100)*P+'px';
    Object.assign(r.t.style,{left:'-2%',width:'104%',height:9*P+'px',bottom:-4.6*P+'px'});}
  const top=mob?6.2:7.6,shag=(VYS-top-(mob?5.4:6.4))/4;ETAPY.forEach((x,i)=>{x.y=top+i*shag;x.e.style.top=x.y*P+'px';x.s=(x.y+1.4)/(VYS-(mob?4.9:6.2));});
  c2.width=Math.round(30*P*HERO.dpr());c2.height=Math.round(VYS*P*HERO.dpr());{const h=Math.round(300*VYS/30);if(cv.width!==300||cv.height!==h){cv.width=300;cv.height=h;bufer=null;x1=x1||cv.getContext('2d',{alpha:false});x1.fillStyle='#f4f7fd';x1.fillRect(0,0,300,h);}} // иначе до следующего кадра створка чёрная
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
hero.addEventListener('click',e=>{if(!mob||e.target.closest('a,button'))return;const n=popal(e.clientX,e.clientY);akt=n===akt?-1:n;});

HERO.raskryt=(n,ms)=>{akt=n;setTimeout(()=>{if(akt===n)akt=-1;},ms);};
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
    r.verh=T.map(([,z])=>(oy+k.y*.16)*VYS*P*(1-1/(1-(z-zc)/pers)));r.oko=[ox*r.sum*P,(oy+k.y*.16)*VYS*P,pers*P];
    // раскрытая ширма всегда с равными полями слева и справа
    r.sdvig=(r.sum*P-r.kraya[0]-r.kraya[r.st.length])/2*vyh(otr(t,1300,2100));r.n.style.transform=`translateX(${r.sdvig}px)`;
    r.st.forEach((s,i)=>{const[x,z]=T[i],ug=-s.zn*s.a,vx=r.oko[0]-x*P,vz=r.oko[2]-(z-zc)*P;s.r=r;s.mesto=[x*P,(z-zc)*P,ug];s.oko=[vx*Math.cos(ug)-vz*Math.sin(ug),r.oko[1],vx*Math.sin(ug)+vz*Math.cos(ug)];s.n.style.width=s.w*P+'px';s.n.style.transform=`translate3d(${x*P}px,0,${(z-zc)*P}px) rotateY(${ug}rad)`;
      // створки не в общей 3D-сцене (Chrome без видеоускорения терял их низ при прокрутке), порядок задаю сам: ближняя к камере сверху
      s.n.style.zIndex=Math.round(1000-10*Math.max(0,x-ox*r.sum,ox*r.sum-T[i+1][0]));
      s.s.style.opacity=(s.zn>0?.5:.16)*Math.min(1,Math.sin(s.a)*1.35)*(s.zn>0?1-k.x*.5:1+k.x*.35);s.n.classList.toggle('vn',s.zn>0);});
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
   Z(l1,.4+n*.6,`translate(${k.x*.4*P}px,${(1-a)*26*P}px) scale(${qp*(1+n*.08)})`);Z(l3,.55+n*.7,`translate(${k.x*.8*P}px,${(1-b)*22*P}px) rotate(${-2-n*3}deg) scale(${qp})`);Z(l2,.7+n*.9,`translate(${k.x*1*P}px,${(1-c)*22*P}px) rotate(${1.5+n*3+Math.sin(t/420)*1.2*c}deg) scale(${qp})`);// плашка стоит впереди людей, но сжата к глазу зрителя: на экране совпадает со створкой край в край
   {const[ex,ey,ez]=chel.oko,vv=(VYS-(mob?4.2:4.6))*P,g=(1+n)*P/ez;podp.style.transform=`translate3d(${ex*g}px,${(ey-vv)*g}px,${ez*g}px) scale(${1-g})`;}
   Z(slovo,.6+n);}
  // HR
  {const rost=vhvyh(otr(t,700,2300)),n=naz[2];lenty(t*(1)+0,rost,k);lyudi(t,rost);Z(zg,.5+n,`scale(${Math.min(1,(hr.w-2.8)/24.7)})`);Z(pole,1+n*1.6);
   ETAPY.forEach((x,i)=>{const q=otr(t,900+i*230,1650+i*230+100);x.b.textContent=Math.round(x.n*vyh(q));x.e.style.opacity=Math.min(1,otr(t,500,900));Z(x.e,.6+n*1.2);});}
  // боты
  {const n=naz[3];chatF(t);zb.style.opacity=okno.style.opacity=otr(t,560,820);Z(zb,.6+n*.8);Z(okno,.7+n*1.5);}
  FOTO.kadr(t,d,k,{ST,ryady,P,VYS,mob,akt,popal,CVET});
};
HERO.start({zhdat:[l1,l2,l3,...FOTO.zhdat,{decode:()=>znaki}],razmer,kadr});
})();
