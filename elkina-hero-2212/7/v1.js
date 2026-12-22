// v=1 «Веер работ»: плакаты раскрываются за Марией, спереди бот и HR-панель с лентами. Всё движение считается от времени.
(()=>{'use strict';
const {scena,el,img,otr,mix,vyh,vhvyh}=HERO,uz=matchMedia('(max-width:900px),(max-aspect-ratio:1/1)').matches;
// плакаты снизу вверх по слоям: файл, пропорция, поза на широком экране (центр x y, ширина в u, наклон), поза на узком (px при 390), очередь раскрытия
const P=[
 ['che-popart',.905,[62.5,11.5,24,-2],[186,92,176,-2],3],
 ['che-perevorot',.905,[74.5,11.2,23,4],[236,86,170,4],2],
 ['che-listay',.905,[94.5,32,22,21],[356,268,176,20],0],
 ['che-viva',.905,[31,11.8,22,-10],[36,300,170,-22],1],
 ['che-vyzov',.905,[17.2,15.4,21,-15],[24,196,176,-17],0],
 ['che-chitay',.905,[90,16.4,25,8],[308,146,186,8],1],
 ['chel-plakat',.625,[41.5,13.6,33,-6],[111,76,212,-6],2]];
const MW=1100,vysh=86/MW;                     // верх волос в вырезе
const pl=P.map(([f,r])=>{const i=img(f+'.webp',f==='chel-plakat'?1040:800,f==='chel-plakat'?650:724,'v1-pl');scena.append(i);return i;});
const m=img(uz?'maria-m.webp':'maria.webp',uz?720:MW,uz?720:MW,'v1-m');m.fetchPriority='high';scena.append(m);

// панель: шапка из кадров настоящей панели, ниже воронка
const p=el('div','v1-p'),sh=el('div','v1-sh');sh.append(el('i','v1-lg'),el('i','v1-vk'));
const et=el('div','v1-et'),N=[480,210,96,64],ch=['Отклики','Позвали','Записались','Пришли'].map((s,i)=>{const d=el('div'),b=el('b','','0');d.append(b,el('span','',s));et.append(d);return b;});
const c=el('canvas');p.append(sh,el('div','v1-z','Воронка кандидатов'),et,c);scena.append(p);const g=c.getContext('2d');
const chd=el('div','v1-c');scena.append(chd);const chat=HERO.chat(chd,HERO.SC.kp);

const CV=['#46C8EC','#8F8BFF','#F7A0E6','#FF9A62'],IM=['Анна','Олег','София','Вера','Артём','Иван','Дарья','Павел','Нина','Егор'];
let W,H,mob,u,x0,y0,k0,cw,chh,dp,poz=[],M,osi,pn,ct,ladr='';
const razmer=(w,h,mo)=>{W=w;H=h;mob=mo;const sl=HERO.$('.slova').getBoundingClientRect(),hr=HERO.hero.getBoundingClientRect(),kn=HERO.$('.knopki').getBoundingClientRect();
  if(mob){const niz=sl.top-hr.top;k0=Math.min(W/390,niz/640);x0=(W-390*k0)/2;const dy=Math.max(0,niz-640*k0);u=k0;
    poz=P.map(a=>[x0+a[3][0]*k0,a[3][1]*k0+dy*.4,a[3][2]*k0,a[3][3]]);
    const mw=404*k0,vh=Math.max(150*k0+dy*.5,H*.19-6);M={w:mw,x:x0+158*k0-mw/2,y:vh-vysh*mw};
    pn={w:Math.min(W-24,560*k0),h:166*k0};pn.x=(W-pn.w)/2;pn.y=niz-pn.h-16;if(M.y+M.w<pn.y+20)M.y=pn.y+20-M.w;
    ct={w:158*k0,h:158*k0,f:Math.max(11.5,11.8*k0)};ct.x=Math.min(W-12,x0+380*k0)-ct.w;ct.y=pn.y-ct.h+3*k0;
    osi=[x0+168*k0,M.y+M.w*.9];
  }else{u=Math.min(W/100,H/62.5);k0=u;x0=(W-100*u)/2;y0=H-62.5*u;const v=y0*.45;
    poz=P.map(a=>[x0+a[2][0]*u,v+a[2][1]*u,a[2][2]*u,a[2][3]]);
    M={w:54.5*u,x:x0+43.6*u,y:H-54.2*u};
    const l=Math.max(x0+39*u,kn.right-hr.left+18),nado=Math.max(0,22.4*Math.max(12.5,.9*u)-(x0+65.5*u-l));M.x+=nado*.6;pn={x:l,w:x0+65.5*u-l+nado,h:23.4*u};pn.y=H-pn.h-2.6*u;
    ct={w:17*u,h:27*u,f:Math.max(12,.9*u)};ct.x=x0+98*u-ct.w;ct.y=H-ct.h-3.4*u;osi=[x0+70*u,H-4*u];}
  pl.forEach((e,i)=>{e.style.width=poz[i][2]+'px';e.style.height=poz[i][2]*P[i][1]+'px';});
  m.style.width=m.style.height=M.w+'px';
  p.style.width=pn.w+'px';p.style.height=pn.h+'px';p.style.fontSize=(mob?Math.max(12,12*k0):Math.max(12.5,.9*u))+'px';
  chd.style.width=ct.w+'px';chd.style.height=ct.h+'px';chd.style.fontSize=ct.f+'px';
  dp=HERO.dpr();cw=c.clientWidth;chh=c.clientHeight;c.width=cw*dp;c.height=chh*dp;ladr='';};

// ленты: сверху дошедшие до конца, ниже те, кто выбыл на этапе 3, 2, 1. Толщина точно по числам
const dol=[N[3],N[2]-N[3],N[1]-N[2],N[0]-N[1]].map(x=>x/N[0]),nit=[3,2,4,7];
const tochka=(gr,off,q,t)=>{const kol=cw/4,B=chh*.86,T=chh*.07,y=T+off*B,xe=gr?kol*(3.62-gr):cw+20,rx=kol*1.15,ry=chh+14-y;
  const L1=xe+12,L2=gr?(rx+ry)*.8:0,s=q*(L1+L2);
  if(s<=L1){const x=s-12;return[x,y+Math.sin(x*.016+t*.0013+off*7)*chh*.018,0];}
  const a=(s-L1)/L2*Math.PI/2;return[xe+rx*Math.sin(a),y+ry*(1-Math.cos(a))+Math.sin(xe*.016+t*.0013+off*7)*chh*.018,(s-L1)/L2];};
const lenty=t=>{g.setTransform(dp,0,0,dp,0,0);g.clearRect(0,0,cw,chh);const vid=vhvyh(otr(t,950,2350));if(!vid)return;
  g.save();g.beginPath();g.rect(0,0,cw*1.02*vid,chh+2);g.clip();g.lineCap='butt';g.lineJoin='round';
  let n0=0,no=0;const kol=cw/4;
  for(let gr=0;gr<4;gr++){const d=dol[gr],n=nit[gr];
    for(let j=n-1;j>=0;j--){const off=n0+d*(j+.5)/n,sm=no+j,xk=gr?kol*(3.62-gr)+kol*1.15:cw;
      const gd=g.createLinearGradient(0,0,xk,0),c1=CV[sm%4],c2=CV[(sm+1)%4];
      gd.addColorStop(0,c1);if(gr){gd.addColorStop(Math.max(.05,1-kol*.62/xk),c2);gd.addColorStop(1,c2+'00');}else{gd.addColorStop(.5,c2);gd.addColorStop(1,CV[(sm+2)%4]);}
      g.beginPath();for(let i=0;i<=44;i++){const[a,b]=tochka(gr,off,i/44,t);i?g.lineTo(a,b):g.moveTo(a,b);}
      g.globalAlpha=.8;g.strokeStyle=gd;g.lineWidth=d*chh*.86/n*1.22+.6;g.stroke();
      g.globalAlpha=.42;g.strokeStyle='#fff';g.lineWidth=Math.max(.8,d*chh*.86/n*.16);g.save();g.translate(0,-d*chh*.86/n*.3);if(!gr)g.stroke();else{const gw=g.createLinearGradient(0,0,xk,0);gw.addColorStop(0,'#fff');gw.addColorStop(Math.max(.05,1-kol*.7/xk),'#fff');gw.addColorStop(1,'#fff0');g.strokeStyle=gw;g.stroke();}g.restore();}
    n0+=d;no+=n;}
  g.globalAlpha=1;g.restore();
  // имена плывут по лентам: часть доходит до конца, часть сходит вниз
  const f=mob?12:Math.max(12,.86*u),hh=f*1.85;g.font=`500 ${f}px Geologica,sans-serif`;g.textBaseline='middle';
  const put=mob?[[0,.05,0],[3,.42,.4],[2,.27,.72]]:[[0,.05,0],[3,.72,.2],[2,.32,.45],[0,.06,.55],[3,.5,.72]];
  put.forEach(([gr,off,f0],i)=>{const q0=(t-1500)/(gr===0?15000:11000)+f0;if(t<1500)return;const q=q0%1,[x,y,e]=tochka(gr,off,q,t),s=IM[(i+Math.floor(q0)%2*5)%10],w=g.measureText(s).width+hh*.95;
    const a=otr(x-w/2,-2,16)*(1-otr(e,.35,.85))*(gr?1:1-otr(q,.9,.97))*otr(t,1500,2100);if(a<.01)return;
    g.globalAlpha=a;g.shadowColor='rgba(40,40,110,.22)';g.shadowBlur=8*dp;g.shadowOffsetY=2*dp;g.fillStyle='#fff';const yy=Math.max(hh/2+2,y);g.beginPath();g.roundRect(x-w/2,yy-hh/2,w,hh,hh/2);g.fill();g.shadowColor='transparent';g.fillStyle='#171a2b';g.fillText(s,x-w/2+hh*.475,yy+f*.06);});
  g.globalAlpha=1;};

const upr=x=>{const s=.55;x-=1;return 1+(s+1)*x*x*x+s*x*x;};   // лёгкий перелёт
const tyaga=P.map(()=>0);let lt=-99;
const kadr=(t,d,k)=>{const kx=k.x,ky=k.y,mx=(kx+1)/2*W,my=(ky+1)/2*H,sil=(k.est?1:.45)*otr(t,1500,2400);
  // веер: из стопки за спиной по дуге вокруг точки под Марией, курсор вытягивает ближний плакат и раздвигает соседей
  const sr=mob?120*k0:15*u;let bl=-1,bd=1e9;const dist=poz.map((a,i)=>{const q=Math.hypot(mx-a[0],(my-a[1])*1.15);if(q<bd){bd=q;bl=i;}return q;});
  P.forEach((a,i)=>{const[x,y,w,r]=poz[i],h=w*a[1],t0=180+a[4]*70,q=otr(t,t0,t0+1320),e=q<=0?0:upr(vyh(q)*.3+q*.7),pod=vyh(otr(t,0,520));
    const dx=x-osi[0],dy=y-osi[1],R=Math.hypot(dx,dy),A=Math.atan2(dx,-dy),aa=A*e,rr=mix(R*.52,R,Math.min(1.03,.25+.75*e));
    const g0=Math.exp(-Math.pow(dist[i]/sr,2))*sil;tyaga[i]=g0;
    const tol=bl>=0&&i!==bl?Math.exp(-Math.pow((x-poz[bl][0])/(sr*1.7),2))*Math.sign(x-poz[bl][0]||1)*Math.exp(-Math.pow(bd/sr,2))*sil:0;
    const vd=(mob?9*k0:2.4*u)*g0,gl=(i+2)/9;
    const X=osi[0]+Math.sin(aa)*(rr+vd)+tol*(mob?7*k0:1.9*u)-kx*gl*(mob?5*k0:.9*u),Y=osi[1]-Math.cos(aa)*(rr+vd)-ky*gl*(mob?3*k0:.5*u)+(1-pod)*H*.5+Math.sin(t*.0007+i*1.7)*(mob?1.5:.16*u)*otr(t,1600,2600);
    pl[i].style.opacity=otr(t,60,260);
    pl[i].style.transform=`translate3d(${X-w/2}px,${Y-h/2}px,0) perspective(${w*4}px) rotate(${mix((i-3)*1.6,r,e)+tol*2}deg) rotateY(${kx*5+(1-Math.min(1,e))*A*30}deg) rotateX(${-ky*4}deg) scale(${1+.07*g0})`;});
  const mp=vyh(otr(t,0,850));m.style.opacity=otr(t,0,240);
  m.style.transform=`translate3d(${M.x-kx*(mob?2:.45*u)}px,${M.y+(1-mp)*H*.16+Math.max(0,-ky)*(mob?0:.12*u)}px,0)`;
  // панель и чат влетают с глубины и встают под небольшим углом
  const e1=vyh(otr(t,620,1650)),e2=vyh(otr(t,820,1880)),pr=mob?1100:90*u;
  p.style.opacity=otr(t,620,900);p.style.transform=`translate3d(${pn.x+kx*(mob?2:.9*u)}px,${pn.y+(1-e1)*H*(mob?.05:.3)+ky*(mob?1:.5*u)}px,0) perspective(${pr}px) rotateY(${mix(-46,mob?0:5,e1)+kx*(mob?2:5)}deg) rotateX(${mix(38,0,e1)-ky*(mob?2:4)}deg) rotate(${mix(mob?-3:-9,mob?0:-1.2,e1)}deg) scale(${mob?mix(.72,1,e1):1})`;
  chd.style.opacity=otr(t,820,1100);chd.style.transform=`translate3d(${ct.x+kx*(mob?3:1.2*u)+(1-e2)*W*.12}px,${ct.y+(1-e2)*H*(mob?.06:.34)+ky*(mob?2:.7*u)}px,0) perspective(${pr}px) rotateY(${mix(52,mob?0:-6,e2)+kx*(mob?2:6)}deg) rotateX(${mix(30,0,e2)-ky*(mob?2:4)}deg) rotate(${mix(12,2.2,e2)}deg)`;
  chat(t);
  const s=N.map((n,i)=>Math.round(n*vyh(otr(t,1000+i*170,1950+i*170)))).join();if(s!==ladr){ladr=s;s.split(',').forEach((x,i)=>ch[i].textContent=x);}
  if(!d||t-lt>30||t<lt){lt=t;lenty(t);}};
HERO.start({zhdat:[m,...pl],razmer,kadr});
})();
