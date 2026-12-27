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
