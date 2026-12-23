// Блок «Папка»: каждая карточка это галочка. Нажатие, пробел или перетаскивание кладут её в папку.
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
function zamer(){
  if(!K.length)return;
  if(faza==='stol'&&shirok())F.style.setProperty('--pap-st',($('.pap-t').offsetHeight+24)+'px');
  const W=stol.clientWidth,uzk=innerWidth<=640,shir=shirok();
  if(faza==='stol'){
    let kw=uzk?W*.47:Math.min(W*.35,400);
    if(shir)kw=Math.min(kw,((stol.clientHeight+48)/3-46)*16/9);
    F.style.setProperty('--pap-kw',Math.round(kw)+'px');
    const h=K[0].l.offsetHeight;
    if(!shir)F.style.setProperty('--pap-sh',Math.round(uzk?h*4+4*18+82:h*3+70)+'px');
    F.style.setProperty('--pap-zw',Math.round(uzk?W*.52:Math.min(kw*.74,h*1.04))+'px');
  }
  for(const k of K){k.w=k.l.offsetWidth;k.h=k.l.offsetHeight;}
  const s=stol.getBoundingClientRect(),p=papka.getBoundingClientRect();
  G={W,H:stol.clientHeight,uzk,px:p.left-s.left,py:p.top-s.top,pw:p.width,ph:p.height};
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

const plav=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,mjag=t=>1-Math.pow(1-t,3);
/* полёт по дуге: b.y в середине пути выше края папки, поэтому карточка входит сверху */
function leti(k,o={}){
  const a={...k.cur},b=cel(k);
  if(tiho.matches){k.cur=b;k.an=null;sloj(k);if(k.uhod)ubrat(k);pusk();return;}
  let c=null;
  if(o.duga){const verh=G.py-k.h*.92-14,y5=Math.min(verh,(a.y+b.y)/2-40);c={x:o.duga==='v'?b.x:a.x*.35+b.x*.65,y:2*y5-(a.y+b.y)/2};if(o.duga==='iz')c.x=a.x;}
  k.an={a,b,c,t0:performance.now()+(o.zad||0),d:o.d||620,duga:o.duga};pusk();
}
function ubrat(k){const i=K.indexOf(k);if(i>=0)K.splice(i,1);k.l.remove();}
// на столе верхние ряды лежат поверх нижних, чтобы подпись не закрывалась
const sloj=k=>{let z=G.uzk?4:6-Math.floor(k.i/3);if(k.uhod)z=8;else if(k.tyanu)z=9;else if(faza==='itog')z=1;else if(faza==='tonet')z=k.inp.checked?2:4;else if(k.an&&k.an.duga){const t=k.an.p||0;z=k.an.duga==='v'?(t>.5?2:8):(t<.5?2:8);}else if(lezhit(k))z=2;if(k.z!==z)k.l.style.zIndex=k.z=z;};
function kadr(t){
  id=0;let zh=false;
  cx+=(mx-cx)*.09;cy+=(my-cy)*.09;if(Math.abs(mx-cx)+Math.abs(my-cy)>.002)zh=true;
  for(const k of[...K]){
    if(k.an){const q=k.an,p=Math.max(0,Math.min(1,(t-q.t0)/q.d)),e=q.duga?plav(p):mjag(p),u=1-e;q.p=e;zh=true;
      for(const n of['rx','ry','rz','s','o'])k.cur[n]=q.a[n]*u+q.b[n]*e;
      for(const n of['x','y'])k.cur[n]=q.c?u*u*q.a[n]+2*u*e*q.c[n]+e*e*q.b[n]:q.a[n]*u+q.b[n]*e;
      if(q.duga){const v=Math.sin(Math.PI*e);k.cur.rx=-26*v;k.cur.ry=(q.b.x>q.a.x?22:-22)*v;k.cur.s+=.07*v;}
      if(p>=1){k.cur={...q.b};k.an=null;if(k.uhod){ubrat(k);continue;}}
    }
    sloj(k);
    const c=k.cur,gl=faza==='stol'&&!lezhit(k)&&!k.tyanu&&!k.an&&!k.uhod?1:0;k.g=(k.g||0)+(gl-(k.g||0))*(tiho.matches?1:.14);if(Math.abs(gl-k.g)>.01)zh=true;
    const g=k.g*(8+(k.i*5)%11);
    k.l.style.transform=`translate3d(${(c.x+cx*g).toFixed(2)}px,${(c.y+cy*g*.7).toFixed(2)}px,0) perspective(900px) rotateX(${(c.rx-cy*k.g*7).toFixed(2)}deg) rotateY(${(c.ry+cx*k.g*9).toFixed(2)}deg) rotateZ(${c.rz.toFixed(2)}deg) scale(${c.s.toFixed(3)})`;
    k.l.style.opacity=c.o;
  }
  if(zh)pusk();
}
const pusk=()=>{if(!id)id=requestAnimationFrame(kadr);};

const spisok=()=>{const v=vPapke().map(k=>k.r.gost?`пример «${k.r.n}»`:k.r.s);return v.length>6?`${v.slice(0,5).join(', ')} и ещё ${v.length-5}`:v.join(', ');};
const PUSTO=chto.textContent,schet=$('.pap-schet');
function chislo(n){if(schet.textContent===String(n))return;schet.textContent=n;schet.classList.toggle('pap-est',n>0);O.dvig(schet,[{scale:'1'},{scale:'1.6'},{scale:'1'}],{duration:480});}
function sostav(){const s=spisok();chto.textContent=s?'В заявке: '+s:PUSTO;chislo(vPapke().length);}
/* Один раз показываем, что делать: карточка нажимается, летит в папку и возвращается. Любое действие человека отменяет показ, заявку он не трогает */
let mozhno=false,vidnaP=false,pokazan=false,obr=0;
function pokazat(){if(pokazan||!mozhno||!vidnaP)return;pokazan=true;if(tiho.matches)return;
  const zhdat=ms=>new Promise(r=>obr=setTimeout(r,ms));
  (async()=>{await zhdat(500);const k=K[G.uzk?7:shirok()?2:7];if(!k||faza!=='stol'||zanyat||vPapke().length)return;
    k.l.classList.add('pap-tap');await zhdat(560);k.l.classList.remove('pap-tap');
    k.pokaz=true;papka.classList.add('pap-zhdet');leti(k,{duga:'v',d:1000});await zhdat(820);papka.classList.remove('pap-zhdet');chislo(1);
    await zhdat(1300);domoj();})();}
function domoj(){pokazan=true;clearTimeout(obr);const k=K.find(q=>q.pokaz);K.forEach(q=>q.l.classList.remove('pap-tap'));if(!k)return;
  k.pokaz=false;papka.classList.remove('pap-zhdet');chislo(vPapke().length);if(!k.inp.checked)leti(k,{duga:'iz',d:860});}
for(const t of['pointerdown','keydown','focusin'])S.addEventListener(t,domoj,true);
new IntersectionObserver((z,io)=>{if(z[z.length-1].isIntersecting){io.disconnect();vidnaP=true;pokazat();}},{rootMargin:'0px 0px -120px 0px'}).observe(papka);
function izm(k){
  const nado=k.inp.checked;
  if(!nado&&k.r.gost){k.uhod=true;k.inp.disabled=true;k.l.style.pointerEvents='none';const byl=document.activeElement===k.inp||document.activeElement===document.body;
    leti(k,{d:520});if(byl)(vPapke()[0]||K[0]).inp.focus({preventScroll:true});}
  else leti(k,{duga:nado?'v':'iz',d:760});
  sostav();if(vPapke().length)O.osh(chtoO,null,'');
  for(const q of K)if(q!==k&&q.inp.checked)leti(q,{d:420});}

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

/* перетаскивание мышью или пером; пальцем карточку просто нажимают, чтобы страница прокручивалась */
const nad=k=>{const x=k.cur.x+k.w/2,y=k.cur.y+k.h/2;return x>G.px-30&&x<G.px+G.pw+30&&y>G.py-170&&y<G.py+G.ph;};
function slushat(k){
  let s=null,nekl=false;
  k.inp.addEventListener('change',()=>izm(k));
  k.inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();k.inp.click();}});
  k.l.addEventListener('dragstart',e=>e.preventDefault());
  k.l.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'||e.button||faza!=='stol'||zanyat||k.uhod)return;konec({type:'pointercancel'});s={id:e.pointerId,x:e.clientX,y:e.clientY,kx:k.cur.x,ky:k.cur.y,lx:e.clientX};
    /* слушаем окно: в папке видна только верхушка карточки, быстрый указатель уходит с неё первым же шагом */
    for(const [t,f] of okno)addEventListener(t,f);});
  const dvig=e=>{if(!s||e.pointerId!==s.id)return;if(!e.buttons){konec({type:'pointercancel'});return;}const dx=e.clientX-s.x,dy=e.clientY-s.y;
    if(!k.tyanu){if(Math.hypot(dx,dy)<7)return;k.tyanu=true;k.an=null;k.l.setPointerCapture(e.pointerId);k.l.classList.add('pap-beru');}
    k.cur.x=s.kx+dx;k.cur.y=s.ky+dy;const v=Math.max(-1,Math.min(1,(e.clientX-s.lx)/22));s.lx=e.clientX;k.cur.ry+=(v*26-k.cur.ry)*.3;k.cur.rz+=(v*7-k.cur.rz)*.3;k.cur.s=1.05;
    papka.classList.toggle('pap-zhdet',nad(k));pusk();};
  const konec=e=>{if(!s||(e.pointerId!==undefined&&e.pointerId!==s.id))return;s=null;for(const [t,f] of okno)removeEventListener(t,f);if(!k.tyanu)return;k.tyanu=false;k.l.classList.remove('pap-beru');papka.classList.remove('pap-zhdet');
    nekl=true;setTimeout(()=>nekl=false,60);
    const v=e.type==='pointerup'?nad(k):k.inp.checked,byl=k.inp.checked;k.inp.checked=v;
    if(v!==byl)izm(k);else leti(k,{duga:v?'v':0,d:v?640:520});};
  const okno=[['pointermove',dvig],['pointerup',konec],['pointercancel',konec]];
  k.l.addEventListener('click',e=>{if(nekl||faza!=='stol'||zanyat||k.uhod)e.preventDefault();});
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
  zanyat=true;const v=vPapke();
  const ot=await O.otpravka(kn,ne,{forma:'papka',nuzhno:v.filter(k=>!k.r.gost).map(k=>k.r.s),primery:v.filter(k=>k.r.gost).map(k=>k.r.n),imya:nImya.tekst,svyaz:nSv.dannye});
  if(!ot){zanyat=false;razobrat();return;}
  itog.replaceChildren();
  const a=el('div'),b=el('div'),kz=el('button','kn kn-sin','Заполнить заново');kz.type='button';kz.addEventListener('click',zanovo);
  const o=el('p','','Ответ придёт сюда: ');o.append(el('span','nb',nSv.tekst));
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
const perelozh=()=>{zamer();for(const k of K)if(!k.tyanu&&!k.uhod){k.an=null;k.cur=cel(k);}pusk();};
let sh=innerWidth;addEventListener('resize',()=>{if(innerWidth!==sh||shirok()){sh=innerWidth;if(!zanyat)perelozh();}});
// ошибки меняют высоту папки: веер едет за её краем
new ResizeObserver(()=>{if(zanyat||faza!=='stol')return;const y=G.py;zamer();if(Math.abs(y-G.py)>.5)for(const k of K)if(k.inp.checked&&!k.an&&!k.tyanu){k.cur.y+=G.py-y;pusk();}}).observe(papka);

RAB.forEach((r,i)=>K.push(karta(r,i)));sostav();perelozh();
(document.fonts?.ready||Promise.resolve()).then(()=>{if(!zanyat&&!K.some(k=>k.an))perelozh();});
/* въехали в экран: карточки раздаются из папки, если их ещё никто не видел и не трогал */
O.vidno(srazu=>{if(zanyat||faza!=='stol'||S.contains(document.activeElement)||K.some(k=>k.tyanu||k.inp.checked&&!k.r.gost))return;
  let t=0;if(srazu||K[0].l.getBoundingClientRect().top>innerHeight-60){razdat();t=1550;}setTimeout(()=>{mozhno=true;pokazat();},tiho.matches?0:t);});
})();
