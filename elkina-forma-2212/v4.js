// Форма 4 «Полёт»: зритель внутри кольца карточек; выбор проносит камеру сквозь карточку, каждый ответ на своём экране
if(OB.n===4)(()=>{'use strict';
const{$,$$,el,tiho,RAB}=OB,V=$('.v4'),F=$('form',V),pan=$('#v4-pan'),kol=$('#v4-kol'),itog=$('#v4-itog'),imya=$('#v4-imya'),shagi=$('#v4-shagi'),SB=$$('button',shagi),E=$$('.ekran',V);
const N=RAB.length,mod=(a,n)=>((a%n)+n)%n;
let e=0,dost=0,vyb=-1,w=400,h=280,R=840,P=960,pos=0,cel=0,cam=0,ca=null,mx=0,my=0,cy=0,mysh=false,tyan=null,id=0,pt=0,zanyat=false,vhod=null;

const K=RAB.map((r,i)=>{
  const b=el('button','k4'+(i===N-1?' zap':'')),l=el('span','lico');b.type='button';
  if(i<N-1){const im=el('img');im.src=`img/${r.img==='l-panel'?'l-hr':r.img}.webp`;im.alt='';im.width=880;im.height=495;im.draggable=false;l.append(im);}
  l.append(el('b','',r.n));b.append(l);kol.append(b);
  b.addEventListener('click',()=>{if(tyan&&tyan.byl)return;if(e===0&&!ca)vybor(i);});
  b.addEventListener('focus',()=>{if(e===0&&b.matches(':focus-visible')){mysh=false;cel=blizh(i);pusk();}});
  b.addEventListener('keydown',q=>{const d=q.key==='ArrowRight'?1:q.key==='ArrowLeft'?-1:0;if(d){q.preventDefault();K[mod(i+d,N)].focus({preventScroll:true});}});
  return b;
});
/* ближайший по кругу поворот, при котором карточка i стоит прямо перед зрителем */
const blizh=i=>{const d=mod(i-pos+N/2,N)-N/2;return pos+d;};

function razmer(){
  const W=V.clientWidth,H=V.clientHeight,top=V.getBoundingClientRect().top,uz=W<=900;
  const niz=x=>x.offsetTop+x.offsetHeight;
  const E0=e===3?itog:E[0],posl=E0.lastElementChild,ver=E0.offsetTop+(posl?niz(posl):0)+(uz?22:34),dno=H-(e===3?24:uz?84:96);
  w=Math.min(uz?W*.68:W*.29,520,Math.max(150,(dno-ver)*.86)/.72);if(tiho.matches)w=uz?Math.min(W/2-kraj()-8,220):Math.min(W*.2,(dno-ver-20)/2/.74);
  h=w*9/16+Math.max(46,w*.155);R=w*2.1;P=w*2.42;
  V.style.setProperty('--w',w.toFixed(1)+'px');V.style.setProperty('--h',h.toFixed(1)+'px');V.style.setProperty('--cy',(ver+(dno-ver)/2).toFixed(1)+'px');V.style.setProperty('--vb',ver+'px');
  pan.style.perspective=P+'px';pan.classList.toggle('rovno',tiho.matches);
  // в спокойном режиме на телефоне карточки идут ниже экрана: сцена растёт под них
  V.style.height=tiho.matches&&e===0?Math.max(innerHeight,ver+kol.offsetHeight+110)+'px':'';
  podgon();pusk();
}
const kraj=()=>parseFloat(getComputedStyle(E[0]).left)||20;

function kadr(t){
  id=0;const dt=Math.min(.05,(t-pt)/1000||.016);pt=t;let zh=false;
  if(tiho.matches){pan.style.opacity=e===0?1:0;pan.style.visibility=e===0?'':'hidden';return;}
  if(vhod){const p=Math.min(1,(t-vhod.t0)/1700);pos=vhod.a*(1-(1-Math.pow(1-p,3)));if(p>=1){vhod=null;cel=pos=0;}zh=true;}
  else{
    if(e===3){cel+=dt*.16;zh=true;}else if(e===0&&!ca&&mysh)cel=mx*2.7;
    const k=1-Math.exp(-dt*5.2);pos+=(cel-pos)*k;if(Math.abs(cel-pos)>.0008)zh=true;
  }
  cy+=(my-cy)*.08;if(Math.abs(my-cy)>.002&&e===0)zh=true;
  if(ca){const p=Math.min(1,(t-ca.t0)/ca.d),q=ca.v?p*p*p:1-Math.pow(1-p,3);cam=ca.a+(ca.b-ca.a)*q;zh=true;if(p>=1){cam=ca.b;ca=null;}}
  const vid=cam<.93||e===0;pan.style.visibility=vid?'':'hidden';pan.style.opacity=cam<.5?1:Math.max(0,1-(cam-.5)/.4).toFixed(3);
  if(vid){
    kol.style.transform=`translateZ(${(cam*P).toFixed(1)}px) rotateX(${(-cy*3.2*(1-cam)).toFixed(2)}deg)`;
    K.forEach((b,i)=>{const d=mod(i-pos+N/2,N)-N/2,a=Math.abs(d),o=a<2.3?1:Math.max(0,1-(a-2.3)/.5);
      b.style.transform=`translateZ(${R}px) rotateY(${(-d*30).toFixed(3)}deg) translateZ(${-R}px)`;b.style.opacity=o.toFixed(2);b.style.pointerEvents=o<.5?'none':'';});
  }
  if(zh)pusk();
}
const pusk=()=>{if(!id)id=requestAnimationFrame(kadr);};
const lechu=(b,d,v)=>{ca={a:cam,b,d,v,t0:performance.now()};pusk();};

/* переход между экранами: вперёд сквозь картинку, назад обратно */
function na(n,fokus=true){
  const bylo=e;e=n;if(n<3)dost=Math.max(dost,n);
  E.forEach((x,i)=>{x.inert=i!==n;x.classList.toggle('tut',i===n);x.classList.toggle('do',i>n);x.classList.toggle('posle',i<n);});
  pan.inert=n!==0;
  if(n===3||(n===0&&bylo===3))razmer();else if(tiho.matches)razmer();
  if(n===0||n===3)lechu(0,900,false);else if(bylo===0)lechu(.95,820,true);
  OB.fon(4.55+n*.62);
  SB.forEach((b,i)=>{b.disabled=i>dost;if(i===n)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');});
  shagi.classList.toggle('net',n===3);shagi.inert=n===3;
  podpis();if(scrollY)scrollTo(0,0);
  if(n===0)pan.style.visibility=''; // спрятанной карточке фокус не поставить
  if(fokus){const c=n===0?K[Math.max(0,vyb)]:n===1?imya:n===2?nSv.pole():itog;c.focus({preventScroll:true});}
}
function podpis(){
  const t=[vyb<0?'':vyb===N-1?'Совет':RAB[vyb].n,dost>1?nImya.tekst:'',''],d=['Задача','Имя','Связь'];
  SB.forEach((b,i)=>{const s=t[i]&&i!==e?t[i]:'';b.textContent=s||d[i];if(s)b.setAttribute('aria-label',`${d[i]}: ${s}. Изменить`);else b.removeAttribute('aria-label');});
}
function vybor(i){vyb=i;cel=blizh(i);mysh=false;vhod=null;OB.skaji(`Выбрано: ${RAB[i].n}`);na(1);}
SB.forEach((b,i)=>b.addEventListener('click',()=>{if(i===e||zanyat)return;if(i>e&&e===1&&!nImya.prov()){imya.focus();return;}na(i);}));

/* имя во всю ширину экрана: кегль считаем по ширине слова */
const cx=document.createElement('canvas').getContext('2d');
function podgon(){
  cx.font='500 100px Geologica';const s=imya.value||imya.placeholder,em=cx.measureText(s).width/100-s.length*.05+.12;
  const W=imya.clientWidth||V.clientWidth-2*kraj();imya.style.fontSize=Math.max(22,Math.min(W/em,(imya.clientHeight||200)*.8)).toFixed(1)+'px';
}
imya.addEventListener('input',podgon);

/* мышь поворачивает голову, палец крутит кольцо */
V.addEventListener('pointermove',q=>{
  if(tyan&&q.pointerId===tyan.id){const d=q.clientX-tyan.x;if(Math.abs(d)>8)tyan.byl=true;if(tyan.byl){cel=tyan.p-d/(w*.95);tyan.v=(q.clientX-tyan.lx)*.5+tyan.v*.5;tyan.lx=q.clientX;pusk();}return;}
  if(q.pointerType!=='mouse'||tiho.matches||vhod)return;
  mx=q.clientX/innerWidth*2-1;my=q.clientY/innerHeight*2-1;mysh=true;pusk();
},{passive:true});
pan.addEventListener('pointerdown',q=>{if(q.pointerType==='mouse'||e!==0||tiho.matches)return;vhod=null;cel=pos;tyan={id:q.pointerId,x:q.clientX,lx:q.clientX,p:pos,v:0,byl:false};});
const otp=q=>{if(!tyan||q.pointerId!==tyan.id)return;const z=tyan;if(z.byl)cel=Math.round(cel-z.v*4/w);setTimeout(()=>{if(tyan===z)tyan=null;},60);pusk();};
addEventListener('pointerup',otp);addEventListener('pointercancel',otp);

/* поля */
const nImya=OB.imya(imya,$('#v4-imya-o')),nSv=OB.svyaz($('#v4-sv')),nSg=OB.soglasie($('#v4-sogl')),kn=$('button[type=submit]',F);
$('#v4-sv').setAttribute('aria-labelledby','v4-kuda');
const dalshe=()=>{if(nImya.prov())na(2);else imya.focus();};
$('#v4-dalshe').addEventListener('click',dalshe);
imya.addEventListener('keydown',q=>{if(q.key==='Enter'){q.preventDefault();dalshe();}});
F.addEventListener('submit',async q=>{
  q.preventDefault();if(e!==2||zanyat)return;
  if(!nImya.prov()){na(1);return;}
  if(!OB.vse(nSv,nSg))return;
  zanyat=true;shagi.inert=true;await OB.otpravka(kn);
  const o=el('p','',`${RAB[vyb].ob.charAt(0).toUpperCase()+RAB[vyb].ob.slice(1)} обсудим за 15\u00a0минут, бесплатно. Ответ придёт сюда: `);o.append(el('span','nb',nSv.tekst));
  const z=el('button','kn','Заполнить заново');z.type='button';z.addEventListener('click',zanovo);
  itog.replaceChildren(el('h2','',`${nImya.tekst}, до связи!`),o,el('p','primer',OB.PRIMER),z);
  zanyat=false;na(3);OB.skaji('Готово. '+OB.PRIMER);
});
function zanovo(){
  vyb=-1;dost=0;imya.value='';podgon();
  const t=$('#v4-sv input[type=tel]');t.value='';t.dispatchEvent(new Event('input'));$('#v4-sv input[name=telegram]').value='';
  const r=$('#v4-sv input[value=tel]');if(!r.checked){r.checked=true;r.dispatchEvent(new Event('change'));}nSg.pole().checked=false;
  pos=mod(pos,N);cel=blizh(0);na(0);OB.skaji('Можно заполнить заново');
}
addEventListener('resize',razmer);tiho.addEventListener('change',razmer);
na(0,false);cam=0;ca=null;razmer();
if(!tiho.matches)vhod={a:-3.4,t0:performance.now()+150};
(document.fonts?.ready||Promise.resolve()).then(razmer);
})();
