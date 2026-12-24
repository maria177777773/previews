// Блок «Диалог»: Мария спрашивает по одному, ответ улетает из пульта в разговор. Нужен ../formy-obshee.js до этого файла.
(()=>{'use strict';
const S=document.querySelector('.dlg');if(!S||!window.ElkinaFormy)return;
const BAZA=S.dataset.baza||new URL('.',document.currentScript.src).href;
const O=window.ElkinaFormy.dlya(S,'dlg-'),{$,$$,el,tiho}=O;
const log=$('.dlg-log'),pult=$('.dlg-pult'),foto=$('.dlg-foto'),len=el('div','lenta');log.append(len);
const RAB=[
 {n:'Сайт',s:'сайт',nu:'нужен',img:'sajt'},
 {n:'Бот',s:'бот',nu:'нужен',img:'bot'},
 {n:'ИИ-сервис',s:'ИИ-сервис',nu:'нужен',img:'ii'},
 {n:'Приложение',s:'приложение',nu:'нужно',img:'prilozhenie'},
 {n:'Автоматизация',s:'автоматизация',nu:'нужна',img:'avtomatizaciya'},
 {n:'Игра',s:'игра',nu:'нужна',img:'igra'}];
const KAR='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m3 17 .8-3.8L13.5 3.5l3 3-9.7 9.7z"/></svg>';
const pauza=ms=>O.zhdu(tiho.matches?0:ms),uzk=()=>innerWidth<=900;
let shag=0,prav=null,zanyat=true,otv=[],repl=[],pan=[],chto=null,nom,sv,sg,stoit=true;
const dvig=(...a)=>stoit?Promise.resolve():O.dvig(...a);
const knop=(t,a)=>{const b=el('button','kn',t);b.setAttribute('aria-label',`${t}: ${a}`);return b;};
const snimok=n=>{const g=new Image(560,315);g.alt='';g.dataset.uiSnimok='';g.src=`${BAZA}img/${n}.webp`;return g;};

/* четыре пульта собираются один раз и хранят введённое */
function sobrat(){
  const p0=el('div'),pl=el('div','plitki');pl.setAttribute('role','group');pl.setAttribute('aria-label','Что нужно сделать');
  RAB.forEach(r=>{const b=el('button','plitka');b.type='button';b.append(snimok(r.img),el('span','',r.n));b.onclick=()=>{if(!zanyat)otvet({t:r.n,r},b);};pl.append(b);});
  const pole=(id,imya,podp,podsk,dop)=>`<div><label class="dlg-chtec" for="${id}">${podp}</label><input class="dlg-pole" id="${id}" name="${imya}" ${dop} placeholder="${podsk}"><p class="dlg-osh"></p></div><button class="dlg-kn" aria-label="Погнали: следующий вопрос">Погнали</button>`;
  const s0=el('div','stroka');s0.innerHTML=pole('dlg-svoe','zadacha','Своими словами','Или своими словами','autocomplete="off" maxlength="160"');p0.append(pl,s0);
  const p1=el('div','stroka');p1.innerHTML=pole('dlg-imya','given-name','Имя','Ваше имя','autocomplete="given-name" maxlength="40"');
  const p2=el('div','stroka pult-3'),h2=el('div');p2.append(h2,knop('Погнали','следующий вопрос'));
  const p3=el('div','stroka pult-4'),h3=el('div');p3.append(h3,knop('Лови заявку','закончить форму'),el('p','osh ne'));
  pan=[p0,p1,p2,p3];nom=O.imya($('.dlg-pole',p1),$('.dlg-osh',p1));sv=O.svyaz(h2);sg=O.soglasie(h3);
  const sp=$('.dlg-pole',p0);sp.addEventListener('input',()=>{if(sp.value.trim())O.osh($('.dlg-osh',p0),sp,'');});
}
/* телефон: разговору достаётся то, что осталось от высоты первого шага */
function merka(){
  if(!uzk()){S.style.removeProperty('--dlg-lh');return;}
  const mh=parseFloat(S.style.getPropertyValue('--dlg-mh'))||0;if(!mh)return;
  const ost=mh-(log.getBoundingClientRect().top-S.getBoundingClientRect().top)-pult.offsetHeight-10-44;
  S.style.setProperty('--dlg-lh',Math.max(200,Math.round(ost))+'px');
}
function vysota(){ // только на первом шаге, пока в разговоре один вопрос
  if(shag||prav!=null||otv.length)return;S.style.removeProperty('--dlg-mh');S.style.removeProperty('--dlg-lh');
  if(uzk())S.style.setProperty('--dlg-mh',S.offsetHeight+'px');
}
/* на виду последняя реплика или ответ, который правят */
const vid=()=>{merka();const b=prav!=null&&otv[prav];log.scrollTop=b?b.offsetTop-(log.clientHeight-b.offsetHeight)/2:log.scrollHeight;log.classList.toggle('dlg-est',len.offsetHeight>log.clientHeight-8);};
/* разговор едет плавно, когда меняется высота пульта или добавляется реплика */
function plavno(f){const bylo=len.lastElementChild,a=bylo&&bylo.getBoundingClientRect().top;f();vid();
  if(bylo&&bylo.isConnected){const d=a-bylo.getBoundingClientRect().top;if(Math.abs(d)>1)dvig(len,[{translate:`0 ${d}px`},{translate:'0 0'}],{duration:480});}}
async function skazat(t,k,cl){const d=el('div','tochki');d.setAttribute('aria-hidden','true');d.innerHTML='<i></i><i></i><i></i>';if(!tiho.matches){plavno(()=>len.append(d));await pauza(750);}
  const p=el('p',cl,t);plavno(()=>{d.remove();len.append(p);});dvig(p,[{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:450});if(k!=null)repl[k]=p;}
const vletet=(p,k)=>$$(k?':scope>*':'.dlg-plitka,.dlg-stroka',p).forEach((x,i)=>dvig(x,[{opacity:0,transform:'translateY(30px) scale(.96)'},{opacity:1,transform:'none'}],{duration:480,delay:i*45,fill:'backwards'}));
function pokaz(k,fokus=true){const p=pan[k];if(!k)O.osh($('.dlg-osh',p),$('.dlg-pole',p),'');plavno(()=>pult.replaceChildren(p));vletet(p,k);
  zanyat=false;if(fokus)[()=>$('.dlg-plitka',p),()=>nom.pole(),()=>sv.pole(),()=>sg.pole()][k]().focus({preventScroll:!uzk()});}
const VOPR=[
 ()=>'Здравствуйте, меня зовут Мария, я занимаюсь разработкой. Хотите, вам тоже что-нибудь навайбкодим? Или какой-то прикольчик?',
 ()=>`Записала${chto&&chto.r?`: ${chto.r.nu} ${chto.r.s}`:''}. Как вас зовут?`,
 ()=>`${nom.tekst}, куда вам ответить? Могу провести бесплатную 15-минутную консультацию.`,
 ()=>'Проверьте ответы: любой можно исправить, если нажать на него.'];
function oblik(b,x){b.replaceChildren();if(x.r)b.append(snimok(x.r.img));b.append(el('span','',x.t));b.insertAdjacentHTML('beforeend',KAR);b.setAttribute('aria-label',`Исправить ответ: ${x.t}`);}
/* ответ вылетает из того места, где его дали */
async function otvet(x,otkuda){dopechatat();zanyat=true;const k=prav??shag,o=otkuda.getBoundingClientRect();if(!k)chto=x;
  let b=otv[k];const nov=!b;if(nov){b=otv[k]=el('button','otvet');b.type='button';b.onclick=()=>ispravit(k);}
  oblik(b,x);if(nov)plavno(()=>{len.append(b);pult.replaceChildren();});b.classList.remove('dlg-prav');log.focus({preventScroll:true});
  const d=b.getBoundingClientRect();
  dvig(b,[{transform:`translate(${o.left-d.left}px,${o.top-d.top}px) scale(${Math.min(2,o.width/d.width)},${Math.min(2,o.height/d.height)})`},{transform:'none'}],{duration:620,easing:'cubic-bezier(.45,0,.1,1)'});
  for(const n of[1,2])if(repl[n])O.pisat(repl[n],VOPR[n]());
  if(!nov){prav=null;await pauza(420);pokaz(shag);return;}
  shag++;O.fon(shag);await pauza(480);await skazat(VOPR[shag](),shag);pokaz(shag);}
function ispravit(k){if(zanyat)return;otv.forEach(b=>b.classList.remove('dlg-prav'));if(k===prav){prav=null;pokaz(shag);return;}prav=k;otv[k].classList.add('dlg-prav');pokaz(k);O.skaji('Исправьте ответ');}
pult.addEventListener('submit',async e=>{e.preventDefault();if(zanyat)return;const k=prav??shag,p=pan[k];
  if(k===0){const i=$('.dlg-pole',p),t=i.value.trim();if(!O.osh($('.dlg-osh',p),i,t.length>1?'':'Выберите работу или напишите задачу')){i.focus();return;}otvet({t},i);}
  else if(k===1){if(O.vse(nom))otvet({t:nom.tekst},nom.pole());}
  else if(k===2){if(O.vse(sv))otvet({t:sv.tekst},sv.pole().parentElement);}
  else{if(!O.vse(sg))return;zanyat=true;otv.forEach(b=>b.disabled=true);const kn=$('.dlg-kn',p);
    const r=await O.otpravka(kn,$('.dlg-ne',p),{forma:'dialog',nuzhno:[chto.r?chto.r.s:chto.t],primery:[],imya:nom.tekst,svyaz:sv.dannye});
    if(!r){otv.forEach(b=>b.disabled=false);zanyat=false;vid();return;}
    log.focus({preventScroll:true});plavno(()=>pult.replaceChildren());O.fon(4);
    $$('img,svg',foto).forEach(x=>dvig(x,[{scale:'1'},{scale:'1.05'},{scale:'1'}],{duration:1100}));
    await skazat(`${nom.tekst}, спасибо! Вот и вся форма.`);if(r.primer)await skazat(O.PRIMER,null,'primer');
    const z=el('button','kn','Заполнить заново');z.type='button';z.onclick=nachat;plavno(()=>pult.replaceChildren(z));dvig(z,[{opacity:0,translate:'0 20px'},{opacity:1,translate:'0 0'}],{duration:450});z.focus({preventScroll:true});}
});
/* без e: первый показ, всё стоит на месте и ждёт, пока блок въедет в экран */
async function nachat(e){zanyat=true;shag=0;prav=null;chto=null;otv=[];repl=[];len.replaceChildren();log.classList.remove('dlg-est');if(e)log.focus({preventScroll:true});pult.replaceChildren();sobrat();O.fon(0);
  if(e)await skazat(VOPR[0](),0);else len.append(repl[0]=el('p','',VOPR[0]()));pokaz(0,!!e);}
if(matchMedia('(hover:hover)').matches)S.addEventListener('pointermove',e=>{if(tiho.matches||e.pointerType!=='mouse')return;foto.style.setProperty('--dlg-mx',(e.clientX/innerWidth*2-1).toFixed(3));foto.style.setProperty('--dlg-my',(e.clientY/innerHeight*2-1).toFixed(3));},{passive:true});
nachat();stoit=false;vysota();
(document.fonts?.ready||Promise.resolve()).then(()=>{vysota();vid();});
let sh=innerWidth;addEventListener('resize',()=>{if(innerWidth===sh)return;sh=innerWidth;vysota();vid();});
let kadr=0;const ro=new ResizeObserver(()=>{cancelAnimationFrame(kadr);kadr=requestAnimationFrame(vid);});ro.observe(log);ro.observe(pult);
/* Вопрос печатается, когда доехал до середины экрана или когда нажали «Написать».
   Текст всё время целиком в разметке: место под него занято сразу, чтец читает его целиком. */
let pech=null; // null: ещё не начинали, объект: ждёт или идёт, false: закончено
const kuski=()=>$$('.dlg-plitka,.dlg-stroka',pult);
function gotov(povtor){if(pech!==null||tiho.matches||shag||prav!=null||!repl[0]||S.contains(document.activeElement))return;
  const t=repl[0].textContent,w=el('span'),a=el('span','pech'),b=el('span','nepech',t);w.setAttribute('aria-hidden','true');w.append(a,b);
  pech={t,a,b,n:0,id:0,idet:false,karty:!povtor};log.setAttribute('aria-live','off');repl[0].replaceChildren(el('span','chtec',t),w);if(!povtor)S.classList.add('dlg-zhdet');}
function dopechatat(){if(!pech)return;const p=pech;pech=false;clearTimeout(p.id);if(repl[0])repl[0].textContent=p.t;S.classList.remove('dlg-zhdet');log.removeAttribute('aria-live');
  kuski().forEach(x=>x.getAnimations().forEach(a=>a.finish()));}
function karty(){pech.karty=false;S.classList.remove('dlg-zhdet');
  kuski().forEach((x,i)=>dvig(x,[{opacity:0,transform:`translateY(56px) scale(.6) rotate(${i%2?7:-7}deg)`},{opacity:1,offset:.45},{opacity:1,transform:'none'}],{duration:640,delay:i*150,easing:'cubic-bezier(.3,1.65,.5,1)',fill:'backwards'}));}
function pechatat(){const p=pech;if(!p)return;p.n++;p.a.textContent=p.t.slice(0,p.n);p.b.textContent=p.t.slice(p.n);
  const c=p.t[p.n-1],tochka=/[.!?]/.test(c);if(p.karty&&tochka)karty();
  if(p.n<p.t.length)p.id=setTimeout(pechatat,tochka?430:c===','?210:(c===' '?45:26)+Math.random()*44);
  else p.id=setTimeout(dopechatat,1200);}
function start(){if(!pech||pech.idet)return;pech.idet=true;pech.id=setTimeout(pechatat,350);}
/* click, а не pointerdown: касание для прокрутки печать не обрывает */
for(const t of['click','keydown','focusin'])S.addEventListener(t,dopechatat,true);
/* строка прошла середину экрана; или видна целиком 1,5 секунды, если до середины страница не доезжает */
new IntersectionObserver(z=>{if(z[z.length-1].isIntersecting){gotov();start();}},{rootMargin:'0px 0px -45% 0px'}).observe(len);
let zhd=0;new IntersectionObserver(z=>{clearTimeout(zhd);if(z[z.length-1].intersectionRatio>.98)zhd=setTimeout(()=>{gotov();start();},1500);},{threshold:[0,.99]}).observe(len);
/* нажали «Написать»: ждём, пока страница доедет, и печатаем. Нетронутую форму печатаем заново, ответы не трогаем */
function prishli(){
  if(pech===false&&!zanyat&&!shag&&prav==null&&!otv.length&&!$('.dlg-pole',pan[0]).value){if(S.contains(document.activeElement))document.activeElement.blur();pech=null;gotov(true);}else gotov();
  if(!pech||pech.idet)return;
  let y=-1,stoim=0;const t0=performance.now(),shagom=()=>{if(!pech||pech.idet)return;const r=len.getBoundingClientRect();stoim=scrollY===y?stoim+1:0;y=scrollY;
    if(stoim>8&&r.top<innerHeight*.95&&r.bottom>0)start();else if(performance.now()-t0<6000)requestAnimationFrame(shagom);};requestAnimationFrame(shagom);}
document.addEventListener('click',e=>{if(e.target.closest?.('a[href$="#dialog"]'))prishli();},true);
addEventListener('hashchange',()=>{if(location.hash==='#dialog'&&pech!==false)prishli();});
/* прячем вопрос и варианты, как только показался самый край блока: их самих ещё не видно */
const kraj=new IntersectionObserver(z=>{if(z.some(x=>x.isIntersecting)){kraj.disconnect();gotov();}});kraj.observe(S);
O.vidno(srazu=>{
  if(shag||zanyat||S.contains(document.activeElement))return;gotov();
  if(srazu)$$('.dlg-zag,.dlg-vvod').forEach((x,i)=>dvig(x,[{opacity:0,translate:'0 34px'},{opacity:1,translate:'0 0'}],{duration:700,delay:i*90,fill:'backwards'}));
  if(srazu||foto.getBoundingClientRect().top>innerHeight-30||!uzk()){
    dvig($('i',foto),[{opacity:0,translate:'0 80px',rotate:'-14deg'},{opacity:1,translate:'0 0',rotate:'0deg'}],{duration:1000,delay:80,fill:'backwards'});
    dvig($('span',foto),[{opacity:0,translate:'0 120px',scale:'.9'},{opacity:1,translate:'0 0',scale:'1'}],{duration:1000,delay:200,fill:'backwards'});
    dvig($('.dlg-podp',foto),[{opacity:0,translate:'0 26px'},{opacity:1,translate:'0 0'}],{duration:600,delay:780,fill:'backwards'});}
  $$('.dlg-oprava path,.dlg-blik path',foto).forEach((x,i)=>dvig(x,[{strokeDashoffset:'1',opacity:0},{opacity:1,offset:.08},{strokeDashoffset:'0',opacity:1}],{duration:i<3?620:340,delay:1100+i*230,easing:'ease-in-out',fill:'backwards'}));
  dvig($('.dlg-stekla',foto),[{opacity:0},{opacity:1}],{duration:500,delay:2300,fill:'backwards'});
});
})();
