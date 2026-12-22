// Форма 3 «Папка»: каждая карточка это галочка. Нажатие, пробел или перетаскивание кладут её в папку.
if(OB.n===3)(()=>{'use strict';
const{$,$$,el,tiho,zhdu,RAB}=OB;
const F=$('.v3-f'),stol=$('#v3-stol'),papka=$('#v3-papka'),pered=$('#v3-pered'),itog=$('#v3-itog'),chto=$('#v3-chto'),kn=$('button[type=submit]',F);
const KART=n=>n==='l-panel'?'l-hr':n;
let faza='stol',mx=0,my=0,cx=0,cy=0,id=0,zanyat=false;

const K=RAB.map((r,i)=>{
  const l=el('label','karta'+(i===6?' zapiska':'')),inp=el('input'),lico=el('span','lico');
  inp.type='checkbox';inp.name='chto';inp.value=r.s;
  if(i<6){const im=el('img');im.src=`img/${KART(r.img)}.webp`;im.alt='';im.width=880;im.height=495;im.draggable=false;lico.append(im);}
  lico.append(el('b','',r.n));l.append(inp,lico);stol.append(l);
  return{i,r,l,inp,cur:{x:0,y:0,rx:0,ry:0,rz:0,s:1,o:1},an:null,tyanu:false,w:0,h:0};
});

/* где что лежит: координаты считаем от стола */
// широкий стол: доля ширины, ряд (0 верхний, 1 нижний, 2 записка между ними), сдвиг в px, поворот
const SHIR=[[.16,0,12,-4],[.5,0,2,3],[.84,0,16,-3],[.16,1,4,3],[.5,1,14,-3],[.84,1,2,3],[.36,2,0,-5]];
const UZK=[[.25,0,-3],[.75,0,2.5],[.25,1,2.5],[.75,1,-3],[.25,2,-2],[.75,2,3],[.5,3,-2]];
let G={};
function zamer(){
  if(faza==='stol'&&innerWidth>1100)F.style.setProperty('--st',($('.v3-t',F).offsetHeight+22)+'px');
  const W=stol.clientWidth,uzk=innerWidth<=640,shir=innerWidth>1100;
  if(faza==='stol'){
    let kw=uzk?W*.47:Math.min(W*.305,340);
    if(shir)kw=Math.min(kw,(stol.clientHeight/2-40)*16/9);
    F.style.setProperty('--kw',Math.round(kw)+'px');
    if(!shir){const h=K[0].l.offsetHeight;F.style.setProperty('--sh',Math.round(uzk?h*3+118:h*2+130)+'px');}
    // записка квадратная, если между рядами хватает места, иначе в одну строку
    const mesto=stol.clientHeight-K[0].l.offsetHeight*2-56,kv=!uzk&&mesto>=125;
    K[6].l.classList.toggle('plosk',!kv);F.style.setProperty('--zw',Math.round(uzk?W*.52:kv?Math.min(kw*.66,mesto/.92):190)+'px');
  }
  for(const k of K){k.w=k.l.offsetWidth;k.h=k.l.offsetHeight;}
  const s=stol.getBoundingClientRect(),p=papka.getBoundingClientRect();
  G={W,H:stol.clientHeight,uzk,px:p.left-s.left,py:p.top-s.top,pw:p.width,ph:p.height};
}
const vPapke=()=>K.filter(k=>k.inp.checked);
function cel(k){
  if(faza==='stol'&&!k.inp.checked){
    const h0=K[0].h;let a,b,r,d=0;if(G.uzk)[a,b,r]=UZK[k.i];else[a,b,d,r]=SHIR[k.i];
    const x=a*G.W-k.w/2,y=G.uzk?(b<3?b*(h0+18)+(k.i%2?7:0):3*(h0+18)+10):b===0?d:b===1?G.H-k.h-d:(G.H-k.h)/2;
    return{x:Math.max(-6,Math.min(x,G.W-k.w+6)),y,rx:0,ry:0,rz:r,s:1,o:1};
  }
  const v=vPapke(),n=v.length,j=v.indexOf(k),c=j-(n-1)/2;
  if(faza==='itog'){ // веер за перевёрнутой папкой
    if(j<0)return{x:k.cur.x+(k.i%3-1)*260,y:k.cur.y-innerHeight*.4,rx:0,ry:0,rz:k.cur.rz*4,s:.8,o:0};
    const m=G.uzk?1:1.25,ww=K[0].w*m,shag=n>1?Math.min(ww*.6,(G.pw*(G.uzk?.98:1.4)-ww)/(n-1)):0;
    return{x:G.px+G.pw/2+c*shag-k.w/2,y:G.py-64-(G.uzk&&k.i===6?40:0)-k.h*(.3*m+.5)+c*c*(26/Math.max(1,n)),rx:0,ry:0,rz:c*Math.min(8,30/n)+(n===1?-3:0),s:m,o:1};
  }
  if(faza==='tonet')return j<0?cel2(k):{x:G.px+G.pw/2-k.w/2+c*12,y:G.py+90,rx:0,ry:0,rz:c*2,s:.8,o:1};
  // веер торчит справа от язычка «Моя заявка»
  const l=G.px+(G.uzk?148:172),pr=G.px+G.pw-14,sv=pr-l-k.w*.84,shag=n>1?Math.min(56,sv/(n-1)):0;
  const x=(l+pr)/2+c*shag-k.w/2,vid=G.uzk?92:112;
  return{x,y:G.py-vid-k.h*.08+c*c*(18/Math.max(2,n)),rx:0,ry:0,rz:c*Math.min(7,26/n)+(n===1?3:0),s:.84,o:1};
}
const cel2=k=>({...k.cur});

const plav=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,mjag=t=>1-Math.pow(1-t,3);
/* полёт по дуге: b.y в середине пути выше края папки, поэтому карточка входит сверху */
function leti(k,o={}){
  const a={...k.cur},b=cel(k);
  if(tiho.matches){k.cur=b;k.an=null;sloj(k);pusk();return;}
  let c=null;
  if(o.duga){const verh=G.py-k.h*.92-14,y5=Math.min(verh,(a.y+b.y)/2-40);c={x:o.duga==='v'?b.x:a.x*.35+b.x*.65,y:2*y5-(a.y+b.y)/2};if(o.duga==='iz')c.x=a.x;}
  k.an={a,b,c,t0:performance.now()+(o.zad||0),d:o.d||620,duga:o.duga,ploho:o.ploho};pusk();
}
const sloj=k=>{let z=4;if(k.tyanu)z=8;else if(faza==='itog')z=1;else if(faza==='tonet')z=k.inp.checked?2:4;else if(k.an&&k.an.duga){const t=k.an.p||0;z=k.an.duga==='v'?(t>.5?2:7):(t<.5?2:7);}else if(k.inp.checked)z=2;if(k.z!==z)k.l.style.zIndex=k.z=z;};
function kadr(t){
  id=0;let zh=false;
  cx+=(mx-cx)*.09;cy+=(my-cy)*.09;if(Math.abs(mx-cx)+Math.abs(my-cy)>.002)zh=true;
  for(const k of K){
    if(k.an){const q=k.an,p=Math.max(0,Math.min(1,(t-q.t0)/q.d)),e=q.duga?plav(p):mjag(p),u=1-e;q.p=e;zh=true;
      for(const n of['rx','ry','rz','s','o'])k.cur[n]=q.a[n]*u+q.b[n]*e;
      for(const n of['x','y'])k.cur[n]=q.c?u*u*q.a[n]+2*u*e*q.c[n]+e*e*q.b[n]:q.a[n]*u+q.b[n]*e;
      if(q.duga){const v=Math.sin(Math.PI*e);k.cur.rx=-26*v;k.cur.ry=(q.b.x>q.a.x?22:-22)*v;k.cur.s+=.07*v;}
      if(p>=1){k.cur={...q.b};k.an=null;}
    }
    sloj(k);
    const c=k.cur,gl=faza==='stol'&&!k.inp.checked&&!k.tyanu&&!k.an?1:0;k.g=(k.g||0)+(gl-(k.g||0))*(tiho.matches?1:.14);if(Math.abs(gl-k.g)>.01)zh=true;
    const g=k.g*(8+(k.i*5)%11);
    k.l.style.transform=`translate3d(${(c.x+cx*g).toFixed(2)}px,${(c.y+cy*g*.7).toFixed(2)}px,0) perspective(900px) rotateX(${(c.rx-cy*k.g*7).toFixed(2)}deg) rotateY(${(c.ry+cx*k.g*9).toFixed(2)}deg) rotateZ(${c.rz.toFixed(2)}deg) scale(${c.s.toFixed(3)})`;
    k.l.style.opacity=c.o;
  }
  if(zh)pusk();
}
const pusk=()=>{if(!id)id=requestAnimationFrame(kadr);};

function sostav(){const v=vPapke();chto.textContent=v.length?'В папке: '+v.map(k=>k.r.s).join(', '):'Папка пустая: выберите карточки';}
function izm(k){sostav();if(vPapke().length)OB.osh($('#v3-chto-o'),null,'');
  leti(k,{duga:k.inp.checked?'v':'iz',d:760});for(const q of K)if(q!==k&&q.inp.checked)leti(q,{d:420});}

/* перетаскивание мышью или пером; пальцем карточку просто нажимают, чтобы страница прокручивалась */
const nad=k=>{const x=k.cur.x+k.w/2,y=k.cur.y+k.h/2;return x>G.px-30&&x<G.px+G.pw+30&&y>G.py-170&&y<G.py+G.ph;};
for(const k of K){
  let s=null,nekl=false;
  k.inp.addEventListener('change',()=>izm(k));
  k.inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();k.inp.click();}});
  k.l.addEventListener('dragstart',e=>e.preventDefault());
  k.l.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'||e.button||faza!=='stol'||zanyat)return;s={x:e.clientX,y:e.clientY,kx:k.cur.x,ky:k.cur.y,lx:e.clientX};});
  k.l.addEventListener('pointermove',e=>{if(!s)return;const dx=e.clientX-s.x,dy=e.clientY-s.y;
    if(!k.tyanu){if(Math.hypot(dx,dy)<7)return;k.tyanu=true;k.an=null;k.l.setPointerCapture(e.pointerId);k.l.classList.add('beru');}
    k.cur.x=s.kx+dx;k.cur.y=s.ky+dy;const v=Math.max(-1,Math.min(1,(e.clientX-s.lx)/22));s.lx=e.clientX;k.cur.ry+=(v*26-k.cur.ry)*.3;k.cur.rz+=(v*7-k.cur.rz)*.3;k.cur.s=1.05;
    papka.classList.toggle('zhdet',nad(k));pusk();});
  const konec=e=>{if(!s)return;s=null;if(!k.tyanu)return;k.tyanu=false;k.l.classList.remove('beru');papka.classList.remove('zhdet');
    nekl=true;setTimeout(()=>nekl=false,60);
    const v=e.type==='pointerup'&&nad(k),byl=k.inp.checked;k.inp.checked=v;
    if(v!==byl)izm(k);else leti(k,{duga:v?'v':0,d:v?640:520});};
  k.l.addEventListener('pointerup',konec);k.l.addEventListener('pointercancel',konec);
  k.l.addEventListener('click',e=>{if(nekl||faza!=='stol'||zanyat)e.preventDefault();});
}
F.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||tiho.matches)return;mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1;pusk();},{passive:true});

/* поля и отправка */
const nImya=OB.imya($('#v3-imya'),$('#v3-imya-o')),nSv=OB.svyaz($('#v3-sv')),nSg=OB.soglasie($('#v3-sogl'));
const nChto={prov(){const ok=!!vPapke().length;OB.osh($('#v3-chto-o'),null,ok?'':'Положите в папку хотя бы одну карточку');
    if(!ok&&!tiho.matches)K.forEach((k,i)=>{const a={...k.cur};k.an={a,b:cel(k),c:{x:a.x,y:a.y-46},t0:performance.now()+i*45,d:520};pusk();});return ok;},
  fokus(){K[0].inp.focus({preventScroll:true});const o=$('#v3-chto-o'),r=o.getBoundingClientRect();if(r.bottom>innerHeight-20||r.top<90)scrollBy({top:r.top<90?r.top-innerHeight*.75:r.bottom-innerHeight+28,behavior:tiho.matches?'auto':'smooth'});}};

F.addEventListener('submit',async e=>{
  e.preventDefault();if(zanyat||faza!=='stol')return;
  if(!OB.vse(nChto,nImya,nSv,nSg))return;
  zanyat=true;await OB.otpravka(kn);
  const v=vPapke();itog.replaceChildren();
  const a=el('div'),b=el('div'),kz=el('button','kn kn-sin','Заполнить заново');kz.type='button';kz.addEventListener('click',zanovo);
  const o=el('p','','Ответ придёт сюда: ');o.append(el('span','nb',nSv.tekst));
  a.append(el('h3','',`${nImya.tekst}, папка собрана`),el('p','',`Внутри: ${v.map(k=>k.r.s).join(', ')}.`),o,el('p','','Консультация 15\u00a0минут, бесплатно.'));
  b.append(el('p','primer',OB.PRIMER),kz);itog.append(a,b);
  // карточки проваливаются в папку, лишние остаются на столе до поворота
  faza='tonet';for(const k of v)leti(k,{d:520});await zhdu(tiho.matches?0:430);
  const r0=papka.getBoundingClientRect(),s0=stol.getBoundingClientRect();
  itog.hidden=false;pered.inert=true;stol.inert=true;F.classList.add('gotovo');scrollTo(0,0);
  const r1=papka.getBoundingClientRect(),s1=stol.getBoundingClientRect();
  faza='itog';zamer();
  for(const k of K){k.an=null;k.cur.x+=s0.left-s1.left;k.cur.y+=s0.top-s1.top;if(k.inp.checked){k.cur.o=0;k.cur.x=G.px+G.pw/2-k.w/2;k.cur.y=G.py+60;}else leti(k,{d:620});}
  papka.classList.add('krut','perev');OB.fon(3.75);pusk();
  const P='perspective(1800px) ';
  const pov=OB.dvig(papka,[{translate:`${r0.left-r1.left}px ${r0.top-r1.top}px`,transform:P+'rotateY(0deg)'},{translate:'0 0',transform:P+'rotateY(180deg)'}],{duration:1050,easing:'cubic-bezier(.6,0,.2,1)'});
  await pov;
  v.forEach((k,i)=>{k.cur.o=1;leti(k,{d:760,zad:i*70});});
  itog.focus({preventScroll:true});OB.skaji('Папка собрана. '+OB.PRIMER);zanyat=false;
});

function razdat(){ // карточки вылетают из папки на стол
  zamer();const c={x:G.px+G.pw/2,y:G.py-20};
  K.forEach((k,i)=>{k.l.classList.add('est');k.cur={x:c.x-k.w/2,y:c.y,rx:0,ry:0,rz:0,s:.84,o:1};leti(k,{duga:'iz',d:860,zad:160+i*75});});
}
function zanovo(){
  faza='stol';F.classList.remove('gotovo');papka.classList.remove('krut','perev');itog.hidden=true;pered.inert=false;stol.inert=false;
  K.forEach(k=>k.inp.checked=false);$('#v3-imya').value='';
  const t=$('#v3-sv input[type=tel]');t.value='';t.dispatchEvent(new Event('input'));$('#v3-sv input[name=telegram]').value='';
  const r=$('#v3-sv input[value=tel]');if(!r.checked){r.checked=true;r.dispatchEvent(new Event('change'));}nSg.pole().checked=false;
  sostav();OB.fon(3.3);scrollTo(0,0);razdat();K[0].inp.focus({preventScroll:true});OB.skaji('Папка пустая, можно собрать заново');
}
let sh=0;const perelozh=()=>{zamer();for(const k of K)if(!k.tyanu){k.an=null;k.cur=cel(k);}pusk();};
addEventListener('resize',()=>{if(innerWidth!==sh||innerWidth>1100){sh=innerWidth;if(!zanyat)perelozh();}});sh=innerWidth;
// ошибки меняют высоту папки: веер едет за её краем
new ResizeObserver(()=>{if(zanyat||faza!=='stol')return;const y=G.py;zamer();if(Math.abs(y-G.py)>.5)for(const k of K)if(k.inp.checked&&!k.an&&!k.tyanu){k.cur.y+=G.py-y;pusk();}}).observe(papka);
sostav();(document.fonts?.ready||Promise.resolve()).then(()=>zhdu(0)).then(razdat);
})();
