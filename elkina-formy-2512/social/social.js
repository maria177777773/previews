// Блок «Социальные проекты»: попап по ссылке «…#social» с заявкой в два шага. Нужен ../formy-obshee.js до этого файла.
(()=>{'use strict';
const S=document.getElementById('social');if(!S||!S.showModal||!window.ElkinaFormy)return;
const O=window.ElkinaFormy.dlya(S,'soc-'),{$,$$,el,tiho}=O;

/* заявка в два шага: рассказ, потом связь; наружу уходит один запрос со второго шага */
const F=$('.soc-f'),itog=$('.soc-itog'),o=$('#soc-o'),oO=$('.soc-o-o'),kn=$('.soc-kn2'),ne=$('.soc-ne'),shagi=$$('.soc-shag');
const oT=()=>/[a-zа-яё]{3}/i.test(o.value)?'':'Напишите пару слов о проекте';
const proekt={prov:()=>O.osh(oO,o,oT()),fokus(){o.focus();}};
o.addEventListener('input',()=>{if(oO.textContent&&!oT())O.osh(oO,o,'');});
const h=$('.soc-sv'),sv=O.svyaz(h),sg=O.soglasie($('.soc-sg'));
// имени здесь не спрашиваем, поэтому и согласие только на контакт
$('.soc-sogl span').firstChild.data='Даю согласие на обработку контакта, чтобы получить ответ. ';
// телефон первым и сразу открыт: сюда чаще пишут те, кому привычнее звонок
const r=$('input[value=tel]',h);r.closest('.soc-sv-t').prepend(r.closest('label'));
const telefon=()=>{r.checked=true;r.dispatchEvent(new Event('change'));};telefon();
h.setAttribute('aria-label','Куда ответить: телефон, Telegram или Max');

let shag=1;
const vyezd=(e,k)=>O.dvig(e,[{opacity:0,transform:`translateX(${k*36}px)`},{opacity:1,transform:'none'}],{duration:420});
function idi(n){
  const k=n>shag?1:-1;shag=n;S.dataset.shag=n;
  shagi.forEach(e=>{e.hidden=+e.dataset.shag!==n;});S.scrollTop=0;
  vyezd(shagi[n-1],k);$('.soc-zag',shagi[n-1]).focus({preventScroll:true});
}
$('.soc-nazad').addEventListener('click',()=>idi(1));

F.addEventListener('submit',async e=>{
  e.preventDefault();if(kn.classList.contains('soc-idet'))return;
  if(shag===1){if(O.vse(proekt))idi(2);return;}
  if(!O.vse(sv,sg))return;
  // приёмник хранит только имя, связь и nuzhno и требует непустое имя: пометка идёт первым словом в nuzhno и в имени
  const z={forma:'social',nuzhno:['Социальный проект',o.value.trim()],primery:[],imya:'Социальный проект (имя не указано)',svyaz:sv.dannye};
  if(!await O.otpravka(kn,ne,z))return;
  // номер целиком в одной строке; длинный ник Telegram может переноситься
  const kuda=el('p','kuda','Отвечу сюда: ');kuda.append(el('span',sv.dannye.vid==='tg'?'nik':'nom',sv.tekst));
  itog.append(el('p','spas','Спасибо!'),el('p','','Прочитаю и отвечу, смогу ли взяться.'),kuda);
  F.hidden=true;itog.hidden=false;S.dataset.shag=3;itog.focus({preventScroll:true});O.skaji('Спасибо! Заявка отправлена.');
  vyezd(itog,1);S.scrollTop=0;
});

/* окно: открывается ссылкой на #social и адресом с #social; закрывается крестиком, Esc и нажатием мимо */
let otkuda=null;
function otkryt(ssylka){
  if(S.open)return;
  otkuda=ssylka||document.activeElement;
  // после удачной отправки следующий раз открывается чистая форма
  if(!itog.hidden){itog.replaceChildren();itog.hidden=true;F.hidden=false;F.parentElement.style.minHeight='';o.value='';sv.sbros();telefon();sg.sbros();idi(1);}
  S.showModal();S.scrollTop=0;$('.soc-zag',shagi[shag-1]).focus({preventScroll:true});
}
S.addEventListener('close',()=>{
  if(location.hash==='#social')history.replaceState(history.state,'',location.pathname+location.search);
  if(otkuda&&otkuda!==document.body&&otkuda.isConnected)otkuda.focus({preventScroll:true});
});
$('.soc-x').addEventListener('click',()=>S.close());
const mimo=e=>{const k=S.getBoundingClientRect();return e.target===S&&(e.clientX<k.left||e.clientX>k.right||e.clientY<k.top||e.clientY>k.bottom);};
let vniz=false;
S.addEventListener('pointerdown',e=>{vniz=mimo(e);});
S.addEventListener('click',e=>{if(vniz&&mimo(e))S.close();vniz=false;});
document.addEventListener('click',e=>{
  const a=e.target.closest?.('a[href$="#social"]');
  if(!a||e.button||e.metaKey||e.ctrlKey||e.shiftKey||a.pathname!==location.pathname)return;
  e.preventDefault();otkryt(a);
});
const poAdresu=()=>{if(location.hash==='#social')otkryt();};
addEventListener('hashchange',poAdresu);poAdresu();
})();
