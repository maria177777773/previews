// Форма 2 «Диалог»
if(OB.n===2)(()=>{'use strict';
const {$,$$,el,tiho,dvig,RAB}=OB,sek=$('.v2'),log=$('#v2-log'),pult=$('#v2-pult'),foto=$('#v2-foto');
const len=el('div','lenta-r');log.append(len);
const KAR='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m3 17 .8-3.8L13.5 3.5l3 3-9.7 9.7z"/></svg>';
const pauza=ms=>OB.zhdu(tiho.matches?0:ms);
let shag=0,prav=null,zanyat=true,otv=[],repl=[],pan=[],nom,sv,sg;

/* четыре пульта собираются один раз и хранят введённое */
function sobrat(){
  const p0=el('div'),pl=el('div','plitki');pl.setAttribute('role','group');pl.setAttribute('aria-label','Что нужно сделать');
  RAB.slice(0,6).forEach(r=>{const b=el('button','plitka');b.type='button';const g=new Image();g.src=`img/${r.img}.webp`;g.alt='';const t=r.n==='ИИ-инструмент'?'ИИ-сервис':r.n;b.append(g,el('span','',t));b.onclick=()=>{if(!zanyat)otvet({t,img:r.img},b);};pl.append(b);});
  const s0=el('div','stroka-p');s0.innerHTML='<div><label class="tolko-chtec" for="v2-svoe">Своими словами</label><input class="pole" id="v2-svoe" name="zadacha" autocomplete="off" maxlength="160" placeholder="Или своими словами"><p class="osh"></p></div><button class="kn">Дальше</button>';p0.append(pl,s0);
  const p1=el('div','stroka-p');p1.innerHTML='<div><label class="tolko-chtec" for="v2-imya">Имя</label><input class="pole" id="v2-imya" name="given-name" autocomplete="given-name" maxlength="40" placeholder="Ваше имя"><p class="osh"></p></div><button class="kn">Дальше</button>';
  const p2=el('div','stroka-p pult-3'),h2=el('div');p2.append(h2,el('button','kn','Дальше'));
  const p3=el('div','stroka-p pult-4'),h3=el('div');p3.append(h3,el('button','kn','Отправить заявку'));
  pan=[p0,p1,p2,p3];nom=OB.imya($('.pole',p1),$('.osh',p1));sv=OB.svyaz(h2);sg=OB.soglasie(h3);
  const sp=$('#v2-svoe',p0)||$('.pole',p0);sp.addEventListener('input',()=>{if(sp.value.trim())OB.osh($('.osh',p0),sp,'');});
}
/* на виду последняя реплика или ответ, который правят */
const vid=()=>{const b=prav!=null&&otv[prav];log.scrollTop=b?b.offsetTop-(log.clientHeight-b.offsetHeight)/2:log.scrollHeight;log.classList.toggle('est',log.scrollHeight>log.clientHeight+4);};
/* разговор едет плавно, когда меняется высота пульта или добавляется реплика */
function plavno(f){const bylo=len.lastElementChild,a=bylo&&bylo.getBoundingClientRect().top;f();vid();
  if(bylo&&bylo.isConnected){const d=a-bylo.getBoundingClientRect().top;if(Math.abs(d)>1)dvig(len,[{translate:`0 ${d}px`},{translate:'0 0'}],{duration:480});}}
async function skazat(t,k,cl){const d=el('div','tochki');d.setAttribute('aria-hidden','true');d.innerHTML='<i></i><i></i><i></i>';if(!tiho.matches){plavno(()=>len.append(d));await pauza(750);}
  const p=el('p',cl,t);plavno(()=>{d.remove();len.append(p);});dvig(p,[{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:450});if(k!=null)repl[k]=p;}
function pokaz(k,fokus=true){const p=pan[k];if(!k)OB.osh($('.osh',p),$('.pole',p),'');plavno(()=>pult.replaceChildren(p));
  $$(k?':scope>*':'.plitka,.stroka-p',p).forEach((x,i)=>dvig(x,[{opacity:0,transform:'translateY(30px) scale(.96)'},{opacity:1,transform:'none'}],{duration:480,delay:i*45,fill:'backwards'}));
  zanyat=false;if(fokus)[()=>$('.plitka',p),()=>nom.pole(),()=>sv.pole(),()=>sg.pole()][k]().focus({preventScroll:innerWidth>900});}
const VOPR=[
 ()=>'Здравствуйте! Здесь только часть работ, проектов намного больше. Что вам нужно сделать?',
 ()=>'Записала. Как вас зовут?',
 ()=>`${nom.tekst}, куда вам ответить? Договоримся о консультации: 15\u00a0минут, бесплатно.`,
 ()=>'Проверьте ответы: любой можно исправить, если нажать на него.'];
const FON=[3.3,3.75,4.2,4.65,5.4];
function oblik(b,x){b.replaceChildren();if(x.img){const g=new Image();g.src=`img/${x.img}.webp`;g.alt='';b.append(g);}b.append(el('span','',x.t));b.insertAdjacentHTML('beforeend',KAR);b.setAttribute('aria-label',`Исправить ответ: ${x.t}`);}
/* ответ вылетает из того места, где его дали */
async function otvet(x,otkuda){zanyat=true;const k=prav??shag,o=otkuda.getBoundingClientRect();
  let b=otv[k];const nov=!b;if(nov){b=otv[k]=el('button','otvet');b.type='button';b.onclick=()=>ispravit(k);}
  oblik(b,x);if(nov)plavno(()=>{len.append(b);pult.replaceChildren();});b.classList.remove('prav');log.focus({preventScroll:true});
  const d=b.getBoundingClientRect();
  dvig(b,[{transform:`translate(${o.left-d.left}px,${o.top-d.top}px) scale(${Math.min(2,o.width/d.width)},${Math.min(2,o.height/d.height)})`},{transform:'none'}],{duration:620,easing:'cubic-bezier(.45,0,.1,1)'});
  if(repl[2])repl[2].textContent=VOPR[2]();
  if(!nov){prav=null;await pauza(420);pokaz(shag);return;}
  shag++;OB.fon(FON[shag]);await pauza(480);await skazat(VOPR[shag](),shag);pokaz(shag);}
function ispravit(k){if(zanyat)return;otv.forEach(b=>b.classList.remove('prav'));if(k===prav){prav=null;pokaz(shag);return;}prav=k;otv[k].classList.add('prav');pokaz(k);OB.skaji('Исправьте ответ');}
pult.addEventListener('submit',async e=>{e.preventDefault();if(zanyat)return;const k=prav??shag,p=pan[k];
  if(k===0){const i=$('.pole',p),t=i.value.trim();if(!OB.osh($('.osh',p),i,t.length>1?'':'Выберите работу или напишите задачу')){i.focus();return;}otvet({t},i);}
  else if(k===1){if(OB.vse(nom))otvet({t:nom.tekst},nom.pole());}
  else if(k===2){if(OB.vse(sv))otvet({t:sv.tekst},sv.pole().parentElement);}
  else{if(!OB.vse(sg))return;zanyat=true;otv.forEach(b=>b.disabled=true);await OB.otpravka($('.kn',p));
    log.focus({preventScroll:true});plavno(()=>pult.replaceChildren());OB.fon(FON[4]);
    dvig($('img',foto),[{scale:'1'},{scale:'1.05'},{scale:'1'}],{duration:1100});
    await skazat(`${nom.tekst}, спасибо! До связи.`);await skazat(OB.PRIMER,null,'primer');
    const z=el('button','kn','Заполнить заново');z.type='button';z.onclick=nachat;plavno(()=>pult.replaceChildren(z));dvig(z,[{opacity:0,translate:'0 20px'},{opacity:1,translate:'0 0'}],{duration:450});z.focus({preventScroll:true});}
});
async function nachat(e){zanyat=true;shag=0;prav=null;otv=[];repl=[];len.replaceChildren();pult.replaceChildren();log.classList.remove('est');if(e)log.focus({preventScroll:true});sobrat();OB.fon(FON[0]);await skazat(VOPR[0](),0);pokaz(0,!!e);}
if(matchMedia('(hover:hover)').matches)sek.addEventListener('pointermove',e=>{if(tiho.matches)return;foto.style.setProperty('--mx',(e.clientX/innerWidth*2-1).toFixed(3));foto.style.setProperty('--my',(e.clientY/innerHeight*2-1).toFixed(3));});
dvig($('.v2-l h2'),[{opacity:0,translate:'0 34px'},{opacity:1,translate:'0 0'}],{duration:700});
dvig($('i',foto),[{opacity:0,translate:'0 80px'},{opacity:1,translate:'0 0'}],{duration:800,delay:80,fill:'backwards'});
dvig($('img',foto),[{opacity:0,translate:'0 120px'},{opacity:1,translate:'0 0'}],{duration:1000,delay:200,fill:'backwards'});
new ResizeObserver(vid).observe(log);
nachat();
})();
