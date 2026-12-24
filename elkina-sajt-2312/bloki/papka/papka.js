// Блок «Папка»: каждая карточка это галочка. Её перетаскивают в папку и обратно мышью или пальцем; нажатие, пробел и Enter делают то же.
// Работу из другого блока принимает событие window 'elkina:rabota' с detail {imya, img}. Нужен ../formy-obshee.js до этого файла.
(()=>{'use strict';
const S=document.querySelector('.pap');if(!S||!window.ElkinaFormy)return;
const BAZA=S.dataset.baza||new URL('.',document.currentScript.src).href;
const O=window.ElkinaFormy.dlya(S,'pap-'),{$,el,tiho,zhdu}=O;
const F=$('.pap-f'),stol=$('.pap-stol'),papka=$('.pap-papka'),pered=$('.pap-pered'),itog=$('.pap-itog'),chto=$('.pap-chto'),chtoO=$('.pap-chto-o'),ne=$('.pap-ne'),kn=$('button[type=submit]');
// порядок на столе: три ряда по три, на телефоне два столбца
const RAB=[
 {n:'Сайт',s:'сайт',img:'sajt'},{n:'Плакаты',s:'плакаты',img:'plakaty'},{n:'Бот',s:'бот',img:'bot'},
 {n:'Автоматизация',s:'автоматизация',img:'avtomatizaciya'},{n:'Фирменный стиль',s:'фирменный стиль',img:'stil'},{n:'Приложение',s:'приложение',img:'prilozhenie'},
 {n:'Игра',s:'игра',img:'igra'},{n:'ИИ-инструмент',s:'ИИ-инструмент',img:'ii'},{n:'Пока не знаю',s:'совет'}];
const yaz=$('.pap-yaz'),YAZ=yaz.textContent;let yazT=0;
function yazyk(s,ms){clearTimeout(yazT);if(!yaz.style.minWidth)yaz.style.minWidth=yaz.offsetWidth+'px';yaz.textContent=s||YAZ;if(ms)yazT=setTimeout(()=>yaz.textContent=YAZ,ms);}
let faza='stol',mx=0,my=0,cx=0,cy=0,id=0,zanyat=false,nomer=0;
const ZAP=8,shirok=()=>innerWidth>1100,vidna=()=>{const r=S.getBoundingClientRect();return r.top<innerHeight&&r.bottom>0;};

function karta(r,i){
  const l=el('label','karta'+(i===ZAP?' zapiska':'')),inp=el('input'),lico=el('span','lico');
  inp.type='checkbox';inp.name='chto';inp.value=r.s;
  if(r.img){const im=new Image(720,405);im.alt='';im.dataset.uiSnimok='';im.draggable=false;im.onerror=()=>{im.remove();l.classList.add('pap-bezfoto');zamer();pusk();};im.src=r.gost?r.img:`${BAZA}img/${r.img}.webp`;lico.append(im);}
  else if(r.gost)l.classList.add('pap-bezfoto');
  lico.append(el('b','',r.n));l.append(inp,lico);stol.append(l);
  const k={i,r,l,inp,cur:{x:0,y:0,rx:0,ry:0,rz:0,s:1,o:1},an:null,tyanu:false,w:0,h:0};slushat(k);return k;
}
const K=[];

/* где что лежит: координаты считаем от стола. Сдвиг по высоте в px и поворот, ряды ровные */
const SHIR=[[6,-3],[0,2.5],[8,-2],[0,2],[6,-2.5],[-4,3],[-4,-2.5],[2,2],[0,-5]];
const UZK=[-3,2.5,2.5,-3,-2,3,2.5,-2.5,-2];
let G={};
/* на узком экране папка ниже стола: пока карточку тянут, она подъезжает к нижнему краю экрана.
   Двигаем через bottom, а не transform: иначе карточки перестанут лежать между её стенками.
   pod: на сколько поднята сейчас, podC: куда едет. G.py считается без подъёма, лежащие в папке едут вместе с ней (k.vp=1) */
let pod=0,podC=0,podT=0;
function stavPod(v){pod=v;papka.style.bottom=v?v.toFixed(1)+'px':'';}
function podnyat(){if(shirok())return;podC=Math.max(0,Math.min(stol.getBoundingClientRect().top+G.py-(innerHeight-130),G.py-40));if(tiho.matches)stavPod(podC);}
function opustit(ms){clearTimeout(podT);podT=setTimeout(()=>{podC=0;pusk();},ms);}
function vp(k,v){k.vp=k.vp||0;if(k.vp!==v){k.cur.y+=(v-k.vp)*pod;k.vp=v;}}
const lozh=k=>vp(k,faza==='stol'&&lezhit(k)?1:0);
function zamer(){
  if(!K.length)return;
  if(faza==='stol'&&shirok())F.style.setProperty('--pap-st',($('.pap-t').offsetHeight+24)+'px');
  const W=stol.clientWidth,uzk=innerWidth<=640,shir=shirok();
  if(faza==='stol'){
    let kw=uzk?W*.47:Math.min(W*.35,400);
    if(shir)kw=Math.min(kw,((stol.clientHeight-44)/3-46)*16/9);
    F.style.setProperty('--pap-kw',Math.round(kw)+'px');
    const h=K[0].l.offsetHeight;
    if(!shir)F.style.setProperty('--pap-sh',Math.round(uzk?h*4+4*18+82:h*3+70)+'px');
    F.style.setProperty('--pap-zw',Math.round(uzk?W*.52:Math.min(kw*.74,h*1.04))+'px');
  }
  for(const k of K){k.w=k.l.offsetWidth;k.h=k.l.offsetHeight;}
  const s=stol.getBoundingClientRect(),p=papka.getBoundingClientRect();
  G={W,H:stol.clientHeight,uzk,px:p.left-s.left,py:p.top-s.top+pod,pw:p.width,ph:p.height};
}
const vPapke=()=>K.filter(k=>k.inp.checked);
// в папке по виду: выбранные и та, что летит туда для показа. В заявку попадают только выбранные
const lezhit=k=>k.inp.checked||k.pokaz;
function cel(k){
  if(k.uhod)return{x:k.cur.x,y:k.cur.y-innerHeight*.5,rx:0,ry:0,rz:14,s:.8,o:0};
  if(faza==='stol'&&!lezhit(k)){
    const h0=K[0].h;
    if(G.uzk){const r=k.i>>1,x=k.i===ZAP?.5:k.i%2?.75:.25;return{x:x*G.W-k.w/2,y:r*(h0+18)+(k.i===ZAP?8:k.i%2?7:0),rx:0,ry:0,rz:UZK[k.i],s:1,o:1};}
    const st=k.i%3,r=Math.floor(k.i/3),[d,rz]=SHIR[k.i],x=(st===0?.16:st===1?.5:.84)*G.W-k.w/2;
    return{x:Math.max(-6,Math.min(x,G.W-k.w+6)),y:r*(G.H-h0)/2+(h0-k.h)/2+d,rx:0,ry:0,rz,s:1,o:1};
  }
  const v=faza==='stol'?K.filter(lezhit):vPapke(),n=v.length,j=v.indexOf(k),c=j-(n-1)/2;
  if(faza==='itog'){ // веер за перевёрнутой папкой
    if(j<0)return{x:k.cur.x+(k.i%3-1)*260,y:k.cur.y-innerHeight*.4,rx:0,ry:0,rz:k.cur.rz*4,s:.8,o:0};
    const m=G.uzk?1:1.15,ww=K[0].w*m,shag=n>1?Math.min(ww*.6,(G.pw*(G.uzk?.98:1.4)-ww)/(n-1)):0;
    return{x:G.px+G.pw/2+c*shag-k.w/2,y:G.py-64-(G.uzk&&k.i===ZAP?40:0)-k.h*(.3*m+.5)+c*c*(26/Math.max(1,n)),rx:0,ry:0,rz:c*Math.min(8,30/n)+(n===1?-3:0),s:m,o:1};
  }
  if(faza==='tonet')return j<0?{...k.cur}:{x:G.px+G.pw/2-k.w/2+c*12,y:G.py+90,rx:0,ry:0,rz:c*2,s:.8,o:1};
  // веер торчит справа от язычка «Моя заявка»
  const l=G.px+(G.uzk?182:190),pr=G.px+G.pw-14,sv=pr-l-k.w*.84,shag=n>1?Math.min(56,sv/(n-1)):0;
  const x=(l+pr)/2+c*shag-k.w/2,vid=G.uzk?92:112;
  return{x,y:G.py-vid-k.h*.08+c*c*(18/Math.max(2,n)),rx:0,ry:0,rz:c*Math.min(7,26/n)+(n===1?3:0),s:.84,o:1};
}

/* отпустили: пружина с той скоростью, с какой бросили. В папку: сначала над край, потом падение и отскок */
function brosit(k,v,vx,vy){const o=x=>Math.max(-2600,Math.min(2600,x*1000));lozh(k);k.an=null;
  if(tiho.matches){k.cur=cel(k);pusk();return;}
  k.fiz={v,pad:false,t:0,vx:o(vx),vy:o(vy),u:{rx:0,ry:0,rz:0,s:0},otsk:0};pusk();}
function shagFiz(k,dt){const f=k.fiz,c=k.cur,b=cel(k),pr=(p,to,v,K,C)=>v+((to-p)*K-v*C)*dt;f.t+=dt;
  f.vx=pr(c.x,b.x,f.vx,f.v?240:150,f.v?26:17);c.x+=f.vx*dt;
  for(const n in f.u){f.u[n]=pr(c[n],b[n],f.u[n],170,17);c[n]+=f.u[n]*dt;}
  if(!f.v){f.vy=pr(c.y,b.y,f.vy,150,17);c.y+=f.vy*dt;if(f.t>.35&&Math.hypot(f.vx,f.vy)<14&&Math.hypot(b.x-c.x,b.y-c.y)<1)k.fiz=null;return;}
  if(!f.pad){const v=G.py-k.h*.92-14;f.vy=pr(c.y,v,f.vy,260,25);c.y+=f.vy*dt;if(c.y<v+10&&Math.abs(b.x-c.x)<46||f.t>.6){f.pad=true;f.vy=Math.max(-300,Math.min(f.vy,200));}return;}
  f.vy+=5200*dt;c.y+=f.vy*dt;
  if(c.y>=b.y){c.y=b.y;const u=f.vy;f.vy=u>260&&f.otsk<2?-u*.3:0;if(!f.otsk++)posadka(k,u);}
  if(f.otsk>0&&!f.vy&&Math.abs(b.x-c.x)<1&&Math.abs(f.vx)<14)k.fiz=null;}
/* карточка легла: мнётся, папка вздрагивает, искры, язычок доволен */
function posadka(k,sila=900){if(tiho.matches)return;k.sv=Math.min(5,2+sila/500);
  for(const x of[pered,$('.pap-zad')])O.dvig(x,[{scale:'1 1'},{scale:'1.018 .965',offset:.25},{scale:'.994 1.014',offset:.6},{scale:'1 1'}],{duration:460,easing:'ease-out'});
  if(!k.pokaz)yazyk('Ням',1100);
  const x0=k.cur.x+k.w/2-G.px;for(let i=0;i<7;i++){const u=(i-3)*24,d=el('i','iskra'),p=n=>`translate(${x0+(i-3)*13}px,-86px) rotate(${u}deg) translateY(${n}px)`;d.style.background=['#ffe27a','#fff','#ff5fa8'][i%3];papka.append(d);
    O.dvig(d,[{transform:p(-60)+' scaleY(.2)',opacity:1},{transform:p(-118)+' scaleY(1)',opacity:1,offset:.5},{transform:p(-150)+' scaleY(.1)',opacity:0}],{duration:520+i%2*90,easing:'ease-out',fill:'both'}).then(()=>d.remove());}}

const plav=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,mjag=t=>1-Math.pow(1-t,3);
/* полёт по дуге: b.y в середине пути выше края папки, поэтому карточка входит сверху */
function leti(k,o={}){
  k.fiz=null;lozh(k);const a={...k.cur},b=cel(k);
  if(tiho.matches){k.cur=b;k.an=null;sloj(k);if(k.uhod)ubrat(k);pusk();return;}
  let c=null;
  if(o.duga){const verh=G.py-k.h*.92-14,y5=Math.min(verh,(a.y+b.y)/2-40);c={x:o.duga==='v'?b.x:a.x*.35+b.x*.65,y:2*y5-(a.y+b.y)/2};if(o.duga==='iz')c.x=a.x;}
  k.an={a,b,c,t0:performance.now()+(o.zad||0),d:o.d||620,duga:o.duga};pusk();
}
function ubrat(k){const i=K.indexOf(k);if(i>=0)K.splice(i,1);k.l.remove();}
// на столе верхние ряды лежат поверх нижних, чтобы подпись не закрывалась
const sloj=k=>{let z=G.uzk?4:6-Math.floor(k.i/3);if(k.uhod)z=8;else if(k.tyanu)z=k.vyshla?9:2;else if(k.fiz)z=k.fiz.pad?2:9;else if(faza==='itog')z=1;else if(faza==='tonet')z=k.inp.checked?2:4;else if(k.an&&k.an.duga){const t=k.an.p||0;z=k.an.duga==='v'?(t>.5?2:8):(t<.5?2:8);}else if(lezhit(k))z=2;else if(pod>1)z=0;if(k.z!==z)k.l.style.zIndex=k.z=z;};
function kadr(t){
  id=0;let zh=false;const dt=Math.min(.034,Math.max(.001,(t-(pusk.t||t-16))/1000));pusk.t=t;
  if(pod!==podC){const d=podC-pod;stavPod(Math.abs(d)<.6?podC:pod+d*(1-Math.exp(-dt*11)));zh=true;}
  cx+=(mx-cx)*.09;cy+=(my-cy)*.09;if(Math.abs(mx-cx)+Math.abs(my-cy)>.002)zh=true;
  for(const k of[...K]){
    if(k.an){const q=k.an,p=Math.max(0,Math.min(1,(t-q.t0)/q.d)),e=q.duga?plav(p):mjag(p),u=1-e;q.p=e;zh=true;
      for(const n of['rx','ry','rz','s','o'])k.cur[n]=q.a[n]*u+q.b[n]*e;
      for(const n of['x','y'])k.cur[n]=q.c?u*u*q.a[n]+2*u*e*q.c[n]+e*e*q.b[n]:q.a[n]*u+q.b[n]*e;
      if(q.duga){const v=Math.sin(Math.PI*e);k.cur.rx=-26*v;k.cur.ry=(q.b.x>q.a.x?22:-22)*v;k.cur.s+=.07*v;}
      if(p>=1){k.cur={...q.b};k.an=null;if(q.duga==='v')posadka(k);if(k.uhod){ubrat(k);continue;}}
    }
    if(k.fiz){for(let i=0;i<4&&k.fiz;i++)shagFiz(k,dt/4);zh=true;}
    if(k.tyanu){const c=k.cur,q=1-Math.exp(-dt*14),lim=(v,m)=>Math.max(-m,Math.min(m,v));k.vx*=.94;c.ry+=(lim(k.vx*16,26)-c.ry)*q;c.rx+=(lim(-k.vy*12,20)-c.rx)*q;c.rz+=(lim(k.vx*6,9)-c.rz)*q;c.s+=(1.05-c.s)*q;k.vy*=.94;zh=true;}
    /* мнётся: k.sq сжатие по высоте, k.sv его скорость */
    if(k.sv||k.sq){k.sq=k.sq||0;for(let i=0;i<4;i++){k.sv+=(-620*k.sq-19*k.sv)*dt/4;k.sq+=k.sv*dt/4;}if(Math.abs(k.sq)<.001&&Math.abs(k.sv)<.03)k.sq=k.sv=0;zh=true;}
    const hv=k.hov&&faza==='stol'&&lezhit(k)&&!k.tyanu&&!k.fiz&&!k.an?24:0;k.hv=(k.hv||0)+(hv-(k.hv||0))*(tiho.matches?1:.2);if(Math.abs(hv-k.hv)>.3)zh=true;
    sloj(k);
    const c=k.cur,sq=k.sq||0,kos=k.tyanu?Math.max(-7,Math.min(7,-k.vx*5)):0,gl=faza==='stol'&&!lezhit(k)&&!k.tyanu&&!k.an&&!k.fiz&&!k.uhod?1:0;k.g=(k.g||0)+(gl-(k.g||0))*(tiho.matches?1:.14);if(Math.abs(gl-k.g)>.01)zh=true;
    const g=k.g*(8+(k.i*5)%11);
    k.l.style.transform=`translate3d(${(c.x+cx*g).toFixed(2)}px,${(c.y-(k.vp||0)*pod-k.hv+cy*g*.7).toFixed(2)}px,0) perspective(900px) rotateX(${(c.rx-cy*k.g*7).toFixed(2)}deg) rotateY(${(c.ry+cx*k.g*9).toFixed(2)}deg) rotateZ(${c.rz.toFixed(2)}deg) skewX(${kos.toFixed(2)}deg) scale(${(c.s*(1+sq)).toFixed(3)},${(c.s*(1-sq)).toFixed(3)})`;
    k.l.style.opacity=c.o;
  }
  if(zh)pusk();else pusk.t=0;
}
const pusk=()=>{if(!id)id=requestAnimationFrame(kadr);};

const spisok=()=>{const v=vPapke().map(k=>k.r.gost?`пример «${k.r.n}»`:k.r.s);return v.length>6?`${v.slice(0,5).join(', ')} и ещё ${v.length-5}`:v.join(', ');};
const PUSTO=chto.textContent,schet=$('.pap-schet');
function chislo(n){if(schet.textContent===String(n))return;schet.textContent=n;schet.classList.toggle('pap-est',n>0);O.dvig(schet,[{scale:'1'},{scale:'1.6'},{scale:'1'}],{duration:480});}
function sostav(){const s=spisok();chto.textContent=s?'В заявке: '+s:PUSTO;chislo(vPapke().length);}
/* Один раз показываем, что делать: карточку берут, несут в папку и возвращается. Любое действие человека отменяет показ, заявку он не трогает */
let mozhno=false,vidnaP=false,pokazan=false,obr=0;
function pokazat(){if(pokazan||!mozhno||!vidnaP)return;pokazan=true;if(tiho.matches)return;
  const zhdat=ms=>new Promise(r=>obr=setTimeout(r,ms));
  (async()=>{await zhdat(500);const k=K[G.uzk?7:shirok()?2:7];if(!k||faza!=='stol'||zanyat||vPapke().length)return;
    k.l.classList.add('pap-tap');await zhdat(480);
    k.pokaz=true;papka.classList.add('pap-zhdet');leti(k,{duga:'v',d:1150});await zhdat(560);k.l.classList.remove('pap-tap');await zhdat(420);papka.classList.remove('pap-zhdet');chislo(1);
    await zhdat(1300);domoj();})();}
function domoj(){pokazan=true;clearTimeout(obr);const k=K.find(q=>q.pokaz);K.forEach(q=>q.l.classList.remove('pap-tap'));if(!k)return;
  k.pokaz=false;papka.classList.remove('pap-zhdet');chislo(vPapke().length);if(!k.inp.checked)leti(k,{duga:'iz',d:860});}
for(const t of['pointerdown','keydown','focusin'])S.addEventListener(t,domoj,true);
new IntersectionObserver((z,io)=>{if(z[z.length-1].isIntersecting){io.disconnect();vidnaP=true;pokazat();}},{rootMargin:'0px 0px -120px 0px'}).observe(papka);
function izm(k,brosili){
  const nado=k.inp.checked;
  if(!nado&&k.r.gost){k.uhod=true;k.inp.disabled=true;k.l.style.pointerEvents='none';const byl=document.activeElement===k.inp||document.activeElement===document.body;
    leti(k,{d:520});if(byl)(vPapke()[0]||K[0]).inp.focus({preventScroll:true});}
  else if(!brosili)leti(k,{duga:nado?'v':'iz',d:760});
  sostav();if(vPapke().length)O.osh(chtoO,null,'');
  for(const q of K)if(q!==k&&q.inp.checked&&!q.fiz)leti(q,{d:420});}

/* работа из «Полёта»: сразу лежит в папке. Во время отправки и на экране успеха ждёт новую папку */
const ochered=[],klyuch=s=>s.toLowerCase().replace(/ё/g,'е').replace(/[«»"]/g,'').trim();
function prinyat(d){
  const n=String(d&&d.imya||'').replace(/\s+/g,' ').trim().slice(0,60),img=typeof d?.img==='string'?d.img.trim():'';if(!n)return;
  if(zanyat||faza!=='stol'){ochered.push({imya:n,img});return;}domoj();
  if(K.some(k=>k.r.gost&&!k.uhod&&klyuch(k.r.n)===klyuch(n)))return;
  const k=karta({n,s:n,img,gost:true},ZAP+ ++nomer);k.inp.checked=true;K.push(k);zamer();
  k.cur={x:G.px+G.pw/2-k.w/2,y:G.py-k.h-260,rx:0,ry:0,rz:-8,s:1,o:0};
  sostav();O.osh(chtoO,null,'');O.skaji(`В папке пример «${n}»`);
  for(const q of vPapke()){if(vidna())leti(q,q===k?{duga:'v',d:760}:{d:420});else{q.an=null;q.cur=cel(q);}}pusk();
}
const razobrat=()=>ochered.splice(0).forEach(prinyat);
addEventListener('elkina:rabota',e=>prinyat(e.detail));

/* перетаскивание мышью, пером и пальцем. Пальцем: прижать на миг или повести вбок; быстрый свайп вверх и вниз прокручивает страницу */
const ZAH=170;
let aktiv=null; // одновременно тянется одна карточка
/* браузер подправляет касание и на узком краю отдаёт его соседней карточке: берём ту, что видна под пальцем */
let podPalcem=null;
const kartaPod=e=>{const l=document.elementFromPoint(e.clientX,e.clientY)?.closest('.pap-karta');return l&&K.find(q=>q.l===l);};
const vZone=(k,x,y)=>x>G.px-30&&x<G.px+G.pw+30&&y>G.py-pod-(G.uzk?120:170);
/* насколько карточка близко к папке: 0 далеко, 1 над ней */
function blizko(k){const x=k.cur.x+k.w/2,y=k.cur.y+k.h/2,dx=Math.max(0,G.px-x,x-G.px-G.pw),dy=Math.max(0,G.py-pod-(G.uzk?120:170)-y);return Math.max(0,Math.min(1,1-Math.hypot(dx,dy)/(G.uzk?200:320)));}
function slushat(k){
  let s=null,nekl=false,tajm=0;
  k.inp.addEventListener('change',()=>izm(k));
  k.inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();k.inp.click();}});
  k.l.addEventListener('dragstart',e=>e.preventDefault());
  k.l.addEventListener('contextmenu',e=>{if(podPalcem||k.tyanu||s&&s.palec)e.preventDefault();});
  k.l.addEventListener('touchmove',e=>{if((k.tyanu||podPalcem?.tyanu)&&e.cancelable)e.preventDefault();},{passive:false});
  k.l.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){k.hov=true;pusk();}});
  k.l.addEventListener('pointerleave',()=>{k.hov=false;pusk();});
  k.l.addEventListener('pointerdown',e=>{if(!e.isPrimary)return;const v=e.pointerType==='touch'&&kartaPod(e);podPalcem=v&&v!==k?v:null;(v||k).nachat(e);});
  k.nachat=e=>{if(e.button||!e.isPrimary||faza!=='stol'||zanyat||k.uhod)return;if(aktiv)aktiv({type:'pointercancel'});aktiv=konec;
    s={id:e.pointerId,palec:e.pointerType==='touch',x0:e.clientX,y0:e.clientY,x:e.clientX,y:e.clientY,lx:e.clientX,ly:e.clientY,lt:e.timeStamp,vx:0,vy:0,dal:0,iz:k.inp.checked};
    if(s.palec)tajm=setTimeout(vzyat,ZAH);
    /* слушаем окно: в папке видна только верхушка карточки, быстрый указатель уходит с неё первым же шагом */
    for(const [t,f] of okno)addEventListener(t,f);};
  function vzyat(){clearTimeout(tajm);if(!s||k.tyanu)return;clearTimeout(podT);
    k.an=k.fiz=null;vp(k,0);k.tyanu=true;k.vx=k.vy=0;k.vyshla=!s.iz;s.x=s.palec?s.lx:s.x0;s.y=s.palec?s.ly:s.y0;s.kx=k.cur.x;s.ky=k.cur.y;s.scr=stol.getBoundingClientRect().top;k.sv=(k.sv||0)-1.6;
    try{k.l.setPointerCapture(s.id);}catch(_){}
    k.l.classList.add('pap-beru');papka.classList.add('pap-tyanut');if(s.palec)navigator.vibrate?.(10);
    podnyat();pusk();}
  const dvig=e=>{if(!s||e.pointerId!==s.id)return;if(!e.buttons){konec({type:'pointercancel'});return;}
    const X=e.clientX-s.x0,Y=e.clientY-s.y0,dt=Math.max(1,e.timeStamp-s.lt);s.dal=Math.max(s.dal,Math.hypot(X,Y));
    const q=Math.min(1,dt/40);s.vx+=((e.clientX-s.lx)/dt-s.vx)*q;s.vy+=((e.clientY-s.ly)/dt-s.vy)*q;s.lx=e.clientX;s.ly=e.clientY;s.lt=e.timeStamp;
    if(!k.tyanu){if(s.palec){if(Math.abs(X)>8&&Math.abs(X)>Math.abs(Y)*1.2)vzyat();else if(s.dal>10)konec({type:'pointercancel'});if(!k.tyanu)return;}
      else{if(s.dal<7)return;vzyat();}}
    k.cur.x=s.kx+e.clientX-s.x;k.cur.y=s.ky+e.clientY-s.y+s.scr-stol.getBoundingClientRect().top;k.vx=s.vx;k.vy=s.vy;
    if(!k.vyshla&&(k.cur.y+k.h*.92<G.py-pod||s.ky-k.cur.y>120||Math.abs(k.cur.x-s.kx)>140))k.vyshla=true;
    podnyat();const b=blizko(k);papka.style.setProperty('--pap-ot',b.toFixed(2));yazyk(b>.45?(s.iz&&b===1?'':'Давай сюда'):'');pusk();};
  function konec(e){if(!s||(e.pointerId!==undefined&&e.pointerId!==s.id))return;const q=s;s=null;aktiv=null;clearTimeout(tajm);for(const [t,f] of okno)removeEventListener(t,f);if(!k.tyanu)return;
    k.tyanu=false;k.vx=k.vy=0;k.l.classList.remove('pap-beru');papka.classList.remove('pap-tyanut');papka.style.removeProperty('--pap-ot');yazyk('');
    nekl=true;setTimeout(()=>nekl=false,q.palec?350:60);
    const stoit=performance.now()-q.lt>90,vx=stoit?0:q.vx,vy=stoit?0:q.vy;let v=q.iz;
    if(e.type==='pointerup'){
      if(q.palec&&q.dal<8)v=!q.iz; // просто долго нажимали
      else if(q.iz){const x=k.cur.x+k.w/2;v=!(q.ky-k.cur.y>70||x<G.px-20||x>G.px+G.pw+20||vy<-.6);}
      else{const x=k.cur.x+k.w/2,y=k.cur.y+k.h/2;v=q.dal>=30&&(vZone(k,x,y)||vZone(k,x+vx*160,y+vy*160));} // отпустили над папкой или бросили в её сторону
    }
    k.inp.checked=v;brosit(k,v,vx,vy);if(v!==q.iz)izm(k,true);opustit(v?1000:260);}
  const okno=[['pointermove',dvig],['pointerup',konec],['pointercancel',konec]];
  k.l.addEventListener('click',e=>{if(podPalcem&&e.detail){const v=podPalcem;podPalcem=null;e.preventDefault();v.l.click();return;}const x=nekl;nekl=false;if(x||faza!=='stol'||zanyat||k.uhod)e.preventDefault();});
}
F.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||tiho.matches)return;mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1;pusk();},{passive:true});

/* поля и отправка */
const pImya=$('#pap-imya'),nImya=O.imya(pImya,$('.pap-imya-o')),nSv=O.svyaz($('.pap-sv')),nSg=O.soglasie($('.pap-sg'));
const nChto={prov(){const ok=!!vPapke().length;O.osh(chtoO,null,ok?'':'Положите в папку хотя бы одну карточку');
    if(!ok&&!tiho.matches)K.forEach((k,i)=>{const a={...k.cur};k.an={a,b:cel(k),c:{x:a.x,y:a.y-46},t0:performance.now()+i*45,d:520};pusk();});return ok;},
  fokus(){K[0].inp.focus({preventScroll:true});O.skaji(chtoO.textContent);const r=chtoO.getBoundingClientRect();if(r.bottom>innerHeight-20||r.top<90)scrollBy({top:r.top<90?r.top-innerHeight*.75:r.bottom-innerHeight+28,behavior:tiho.matches?'auto':'smooth'});}};
/* папка с веером не на виду: ставим начало своего блока к верху экрана, чужие блоки не трогаем */
function navid(e,zapas){const r=e.getBoundingClientRect();if(r.top<zapas||r.bottom>innerHeight+8)scrollBy({top:S.getBoundingClientRect().top,behavior:'instant'});}

F.addEventListener('submit',async e=>{
  e.preventDefault();if(zanyat||faza!=='stol')return;
  if(!O.vse(nChto,nImya,nSv,nSg))return;
  if(aktiv)aktiv({type:'pointercancel'});clearTimeout(podT);podC=0;stavPod(0);
  zanyat=true;const v=vPapke();for(const k of K)if(k.fiz)leti(k,{d:300});
  const ot=await O.otpravka(kn,ne,{forma:'papka',nuzhno:v.filter(k=>!k.r.gost).map(k=>k.r.s),primery:v.filter(k=>k.r.gost).map(k=>k.r.n),imya:nImya.tekst,svyaz:nSv.dannye});
  if(!ot){zanyat=false;razobrat();return;}
  itog.replaceChildren();
  const a=el('div'),b=el('div'),kz=el('button','kn kn-sin','Заполнить заново');kz.type='button';kz.addEventListener('click',zanovo);
  const o=el('p','',ot.primer?'Контакт: ':'Ответ придёт сюда: ');o.append(el('span','nb',nSv.tekst));
  a.append(el('h3','spas',`${nImya.tekst}, папка собрана`),el('p','',`Внутри: ${spisok()}.`),o,el('p','','Могу провести бесплатную 15-минутную консультацию.'));
  if(ot.primer)b.append(el('p','primer',O.PRIMER));b.append(kz);itog.append(a,b);
  // карточки проваливаются в папку, лишние остаются на столе до поворота
  faza='tonet';for(const k of v)leti(k,{d:520});await zhdu(tiho.matches?0:430);
  const r0=papka.getBoundingClientRect(),s0=stol.getBoundingClientRect();
  itog.hidden=false;pered.style.minHeight=Math.max(pered.offsetHeight,itog.scrollHeight-64)+'px';
  pered.inert=true;stol.inert=true;F.classList.add('pap-gotovo');navid(papka,shirok()?60:150);
  const r1=papka.getBoundingClientRect(),s1=stol.getBoundingClientRect();
  faza='itog';zamer();
  for(const k of K){k.an=null;k.cur.x+=s0.left-s1.left;k.cur.y+=s0.top-s1.top;if(k.inp.checked){k.cur.o=0;k.cur.x=G.px+G.pw/2-k.w/2;k.cur.y=G.py+60;}else leti(k,{d:620});}
  papka.classList.add('pap-krut','pap-perev');O.fon(3);pusk();
  const P='perspective(1800px) ';
  await O.dvig(papka,[{translate:`${r0.left-r1.left}px ${r0.top-r1.top}px`,transform:P+'rotateY(0deg)'},{translate:'0 0',transform:P+'rotateY(180deg)'}],{duration:1050,easing:'cubic-bezier(.6,0,.2,1)'});
  v.forEach((k,i)=>{k.cur.o=1;leti(k,{d:760,zad:i*70});});
  itog.focus({preventScroll:true});O.skaji('Папка собрана. '+(ot.primer?O.PRIMER:''));zanyat=false;
});

function razdat(){ // карточки вылетают из папки на стол
  zamer();const c={x:G.px+G.pw/2,y:G.py-20};
  K.forEach((k,i)=>{if(k.inp.checked)return;k.cur={x:c.x-k.w/2,y:c.y,rx:0,ry:0,rz:0,s:.84,o:1};leti(k,{duga:'iz',d:860,zad:160+i*65});});
}
function zanovo(){
  faza='stol';F.classList.remove('pap-gotovo');papka.classList.remove('pap-krut','pap-perev');itog.hidden=true;pered.inert=false;stol.inert=false;pered.style.minHeight='';
  K.filter(k=>k.r.gost).forEach(ubrat);K.forEach(k=>k.inp.checked=false);nImya.sbros();nSv.sbros();nSg.sbros();
  sostav();O.fon(0);navid(shirok()?F:$('.pap-t'),0);razdat();K[0].inp.focus({preventScroll:true});O.skaji('Можно собрать заново');razobrat();
}
const perelozh=()=>{zamer();for(const k of K)if(!k.tyanu&&!k.uhod){k.an=k.fiz=null;k.vp=lezhit(k)&&faza==='stol'?1:0;k.cur=cel(k);}pusk();};
let sh=innerWidth;addEventListener('resize',()=>{if(innerWidth!==sh||shirok()){sh=innerWidth;if(!zanyat)perelozh();}});
// ошибки меняют высоту папки: веер едет за её краем
new ResizeObserver(()=>{if(zanyat||faza!=='stol')return;const y=G.py;zamer();if(Math.abs(y-G.py)>.5)for(const k of K)if(k.inp.checked&&!k.an&&!k.fiz&&!k.tyanu){k.cur.y+=G.py-y;pusk();}}).observe(papka);

RAB.forEach((r,i)=>K.push(karta(r,i)));sostav();perelozh();
(document.fonts?.ready||Promise.resolve()).then(()=>{if(!zanyat&&!K.some(k=>k.an||k.fiz||k.tyanu))perelozh();});
/* въехали в экран: карточки раздаются из папки, если их ещё никто не видел и не трогал */
O.vidno(srazu=>{if(zanyat||faza!=='stol'||S.contains(document.activeElement)||K.some(k=>k.tyanu||k.inp.checked&&!k.r.gost))return;
  let t=0;if(srazu||K[0].l.getBoundingClientRect().top>innerHeight-60){razdat();t=1550;}setTimeout(()=>{mozhno=true;pokazat();},tiho.matches?0:t);});
})();
