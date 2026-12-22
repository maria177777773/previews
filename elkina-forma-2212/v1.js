// Форма 1 «Фраза»
if(OB.n===1)(()=>{'use strict';
const {$,$$,el,tiho,dvig,RAB}=OB,N=RAB.length,SHAG=34;
const sek=$('.v1'),form=$('form',sek),bar=$('#v1-bar'),snim=$('#v1-snim'),itog=$('#v1-itog'),nu=$('#v1-nu'),chto=$('#v1-chto');
const im=OB.imya($('#v1-imya'),$('#v1-imya-o'));
/* во фразе подписи согласованы: «Ответьте мне по телефону / в Telegram» */
function svz(){const o=OB.svyaz($('#v1-sv')),s=$$('.sv-t span',sek);s[0].textContent='по телефону';s[1].textContent='в Telegram';return o;}
let sv=svz(),sg=OB.soglasie($('#v1-sogl'));

/* барабан: слова по кругу, позиция дробная, считаем по модулю, поэтому крутится без конца */
const os=el('div','os');
RAB.forEach((r,i)=>{const l=el('label');const p=el('input');p.type='radio';p.name='chto';p.value=r.s;p.checked=!i;l.append(p,el('span','',r.s));os.append(l);p.addEventListener('change',()=>k(i));});
bar.append(os);bar.insertAdjacentHTML('beforeend','<svg viewBox="0 0 10 20" aria-hidden="true"><path d="M1.5 7 5 3l3.5 4M1.5 13 5 17l3.5-4"/></svg>');
const slova=$$('label',os),knop=$$('input',os);
let pos=0,cel=0,n=0,id=0;
const mod=x=>((x%N)+N)%N;
const ris=()=>{const h=bar.clientHeight,R=h/2/Math.tan(SHAG/2*Math.PI/180);bar.style.setProperty('--r',R+'px');
  slova.forEach((l,i)=>{const d=mod(i-pos+N/2)-N/2,u=d*SHAG,a=Math.abs(d);l.style.transform=`rotateX(${-u}deg) translateZ(${R}px)`;l.style.opacity=a<.5?1:Math.min(1,Math.max(0,1.9-a*1.02));l.style.pointerEvents=Math.abs(u)>84?'none':'';});};
const shir=()=>bar.style.setProperty('--w',Math.ceil($('span',slova[n]).offsetWidth+parseFloat(getComputedStyle(bar).fontSize)*1.22)+'px');
const shag=()=>{id=0;if(tyan)return;const d=cel-pos;if(Math.abs(d)<.002){pos=cel;ris();return;}pos+=d*.16;ris();id=requestAnimationFrame(shag);};
const ehat=()=>{if(tiho.matches){pos=cel;ris();return;}if(!id)id=requestAnimationFrame(shag);};
function k(i,vsegda){ // к слову i кратчайшей дорогой
  const d=mod(i-mod(cel)+N/2)-N/2;cel=Math.round(cel+d);if(i!==n||vsegda){n=i;knop[i].checked=true;const r=RAB[i];nu.textContent=r.nu;chto.placeholder=r.ch;chto.rost();shir();kadr(r.img);}ehat();}
/* снимок переворачивается следом за словом */
let kart=null,och=0;
async function kadr(f){const t=++och,g=new Image();g.src=`img/${f}.webp`;g.alt='';await g.decode().catch(()=>{});if(t!==och)return;
  if(!kart){kart=el('div');kart.append(g);snim.append(kart);return;}
  await dvig(kart,[{rotate:'y 0deg'},{rotate:'y 90deg'}],{duration:170,easing:'ease-in'});if(t!==och)return;kart.replaceChildren(g);dvig(kart,[{rotate:'y -90deg'},{rotate:'y 0deg'}],{duration:420});}
/* перетаскивание */
let tyan=null,sdvig=0;
bar.addEventListener('pointerdown',e=>{if(e.button)return;tyan={y:e.clientY,p:pos,v:0,py:e.clientY,t:e.timeStamp};sdvig=0;});
addEventListener('pointermove',e=>{if(!tyan)return;const dy=e.clientY-tyan.y;sdvig=Math.max(sdvig,Math.abs(dy));if(sdvig<5)return;bar.classList.add('tyanut');const dt=Math.max(1,e.timeStamp-tyan.t);tyan.v=.6*tyan.v+.4*(e.clientY-tyan.py)/dt;tyan.py=e.clientY;tyan.t=e.timeStamp;pos=tyan.p-dy/bar.clientHeight;ris();});
const pusk=()=>{if(!tyan)return;const v=tyan.v;tyan=null;bar.classList.remove('tyanut');if(sdvig<5){ehat();return;}cel=Math.round(pos-v*140/bar.clientHeight);const i=mod(cel);if(i!==n)k(i);else ehat();};
addEventListener('pointerup',pusk);addEventListener('pointercancel',pusk);
bar.addEventListener('click',e=>{if(sdvig>=5){e.preventDefault();sdvig=0;}},true);
bar.addEventListener('dragstart',e=>e.preventDefault());
/* нажатие на само окошко: следующее слово */
bar.addEventListener('click',e=>{const l=e.target.closest('label');if(sdvig<5&&e.detail&&(!l||l===slova[n])&&e.target.tagName!=='INPUT'){e.preventDefault();k(mod(n+1));knop[n].focus({preventScroll:true});}});
addEventListener('resize',()=>{ris();shir();});
if(matchMedia('(hover:hover)').matches)sek.addEventListener('pointermove',e=>{if(tiho.matches)return;snim.style.setProperty('--mx',(e.clientX/innerWidth*2-1).toFixed(3));snim.style.setProperty('--my',(e.clientY/innerHeight*2-1).toFixed(3));});

/* появление: строки собираются, барабан делает один оборот */
const start=()=>{ris();shir();if(!tiho.matches){pos=cel-N;const t0=performance.now(),a=pos;const f=t=>{if(tyan||cel!==a+N){ehat();return;}const q=Math.min(1,(t-t0-250)/1500);pos=a+N*(q<=0?0:1-Math.pow(1-q,4));ris();if(q<1)requestAnimationFrame(f);};requestAnimationFrame(f);}};
$$('.vvod,.fraza>h2,.ryad,.niz',form).forEach((s,i)=>dvig(s,[{opacity:0,translate:'0 34px'},{opacity:1,translate:'0 0'}],{duration:700,delay:i*70,fill:'backwards'}));
kadr(RAB[0].img);document.fonts.ready.then(start);ris();

/* отправка: фраза складывается в ответ */
let idet=false;
form.addEventListener('submit',async e=>{e.preventDefault();if(idet||!OB.vse(im,sv,sg))return;idet=true;
  await OB.otpravka($('.kn',form));idet=false;
  const r=RAB[n],ot=[$('#v1-imya').parentElement.getBoundingClientRect(),bar.getBoundingClientRect(),snim.getBoundingClientRect()],kg=parseFloat(getComputedStyle($('.fraza')).fontSize);
  itog.replaceChildren();const t=el('div'),h=el('h2'),a=el('span','',im.tekst+','),b=el('span','',r.ob+'.');
  h.append(a,document.createElement('br'),'обсудим ',b,document.createElement('br'),el('span','hv','15 минут, бесплатно.'));
  const z=el('button','kn','Заполнить заново');z.type='button';z.onclick=zanovo;
  const fg=el('figure'),g=new Image();g.src=`img/${r.img}.webp`;g.alt='';fg.append(g);t.append(h,el('p','primer',OB.PRIMER),z);itog.append(t,fg);
  form.hidden=true;itog.hidden=false;scrollTo(0,0);itog.focus({preventScroll:true});OB.fon(2.9);OB.skaji(`${h.textContent} ${OB.PRIMER}`);
  const kn=parseFloat(getComputedStyle(h).fontSize);
  [a,b,fg].forEach((x,i)=>{const d=x.getBoundingClientRect(),o=ot[i],m=i<2?kg/kn:o.width/d.width;dvig(x,[{transform:`translate(${o.left-d.left}px,${o.top-d.top}px) scale(${m})`},{transform:'none'}],{duration:900,easing:'cubic-bezier(.5,0,.1,1)'});});
  fg.style.transformOrigin='0 0';
  [$('.hv',h),$('.primer',t),z].forEach((x,i)=>dvig(x,[{opacity:0,translate:'0 26px'},{opacity:1,translate:'0 0'}],{duration:600,delay:520+i*110,fill:'backwards'}));
});
function zanovo(){form.reset();itog.hidden=true;form.hidden=false;sv=svz();sg=OB.soglasie($('#v1-sogl'));$('#v1-imya').rost();chto.rost();k(0,true);OB.fon(2.35);scrollTo(0,0);$('#v1-imya').focus({preventScroll:true});dvig(form,[{opacity:0,translate:'0 24px'},{opacity:1,translate:'0 0'}],{duration:500});}
})();
