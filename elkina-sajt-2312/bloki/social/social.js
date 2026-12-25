// Блок «Социальные проекты»: попап по ссылке «…#social» с короткой заявкой. Нужен ../formy-obshee.js до этого файла.
(()=>{'use strict';
const S=document.getElementById('social');if(!S||!S.showModal||!window.ElkinaFormy)return;
const O=window.ElkinaFormy.dlya(S,'soc-'),{$,$$,el,tiho}=O;

/* заявка */
const F=$('.soc-f'),itog=$('.soc-itog'),o=$('#soc-o'),oO=$('.soc-o-o'),kn=$('.soc-kn'),ne=$('.soc-ne');
const oT=()=>/[a-zа-яё]{3}/i.test(o.value)?'':'Напишите пару слов о проекте';
const proekt={prov:()=>O.osh(oO,o,oT()),fokus(){o.focus();}};
o.addEventListener('input',()=>{if(oO.textContent&&!oT())O.osh(oO,o,'');});
const imya=O.imya($('#soc-im'),$('.soc-im-o')),h=$('.soc-sv'),sv=O.svyaz(h),sg=O.soglasie($('.soc-sg'));
// телефон первым и сразу открыт: сюда чаще пишут те, кому привычнее звонок
const r=$('input[value=tel]',h);r.closest('.soc-sv-t').prepend(r.closest('label'));
const telefon=()=>{r.checked=true;r.dispatchEvent(new Event('change'));};telefon();
h.setAttribute('aria-label','Куда ответить: телефон, Telegram или Max');

F.addEventListener('submit',async e=>{
  e.preventDefault();if(kn.classList.contains('soc-idet')||!O.vse(proekt,imya,sv,sg))return;
  // приёмник хранит только имя, связь и nuzhno, поле forma он отбрасывает: пометка идёт первым словом в nuzhno
  const z={forma:'social',nuzhno:['Социальный проект',o.value.trim()],primery:[],imya:imya.tekst,svyaz:sv.dannye};
  if(!await O.otpravka(kn,ne,z))return;
  // номер целиком в одной строке; длинный ник Telegram может переноситься
  const kuda=el('p','kuda','Отвечу сюда: ');kuda.append(el('span',sv.dannye.vid==='tg'?'nik':'nom',sv.tekst));
  itog.append(el('p','spas',`Спасибо, ${imya.tekst}!`),el('p','','Прочитаю и отвечу, смогу ли взяться.'),kuda);
  if(innerWidth>760)F.parentElement.style.minHeight=F.parentElement.offsetHeight+'px';
  F.hidden=true;itog.hidden=false;itog.focus({preventScroll:true});O.skaji(`Спасибо, ${imya.tekst}! Заявка отправлена.`);
  O.dvig(itog,[{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'none'}],{duration:500});
  S.scrollTop=0;
});

/* окно: открывается ссылкой на #social и адресом с #social; закрывается крестиком, Esc и нажатием мимо */
let otkuda=null;
function otkryt(ssylka){
  if(S.open)return;
  otkuda=ssylka||document.activeElement;
  // после удачной отправки следующий раз открывается чистая форма
  if(!itog.hidden){itog.replaceChildren();itog.hidden=true;F.hidden=false;F.parentElement.style.minHeight='';o.value='';imya.sbros();sv.sbros();telefon();sg.sbros();}
  S.showModal();S.scrollTop=0;$('.soc-zag').focus({preventScroll:true});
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
