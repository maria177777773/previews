// Блок «Социальные проекты»: слово в тексте и фото сменяются вместе; короткая заявка. Нужен ../formy-obshee.js до этого файла.
(()=>{'use strict';
const S=document.getElementById('social');if(!S||!window.ElkinaFormy)return;
const O=window.ElkinaFormy.dlya(S,'soc-'),{$,$$,el,tiho}=O;

/* смена: новое фото раскрывается кругом поверх прежнего, слово подчёркивается */
const foto=$$('.soc-foto img'),slova=$$('.soc-sl');let n=0,t=0,vid=false;
function dalshe(){
  const j=(n+1)%foto.length,im=foto[j],st=foto[n];
  if(!im.complete||!im.naturalWidth){im.loading='eager';return;} // ещё не загрузилось: ждём следующего круга
  foto.forEach(x=>x.classList.remove('soc-bylo'));st.classList.add('soc-bylo');st.classList.remove('soc-est');im.classList.add('soc-est');
  slova.forEach((s,i)=>s.classList.toggle('soc-est',i===j));n=j;
  O.dvig(im,[{clipPath:'circle(0% at 22% 100%)'},{clipPath:'circle(130% at 22% 100%)'}],{duration:1100,easing:'cubic-bezier(.6,0,.2,1)'});
}
/* идёт, только пока блок на экране; человек пишет в форме: фото стоит */
const hod=()=>{clearInterval(t);t=0;if(vid&&!tiho.matches&&!document.hidden&&!$('.soc-karta').contains(document.activeElement))t=setInterval(dalshe,3400);};
new IntersectionObserver(z=>{vid=z[z.length-1].isIntersecting;if(vid)foto.forEach(i=>i.loading='eager');hod();},{threshold:.15}).observe(S);
document.addEventListener('visibilitychange',hod);tiho.addEventListener('change',hod);
$('.soc-karta').addEventListener('focusin',hod);$('.soc-karta').addEventListener('focusout',()=>setTimeout(hod,0));

/* заявка */
const F=$('.soc-f'),itog=$('.soc-itog'),o=$('#soc-o'),oO=$('.soc-o-o'),kn=$('.soc-kn'),ne=$('.soc-ne');
const oT=()=>/[a-zа-яё]{3}/i.test(o.value)?'':'Напишите пару слов о проекте';
const proekt={prov:()=>O.osh(oO,o,oT()),fokus(){o.focus();}};
o.addEventListener('input',()=>{if(oO.textContent&&!oT())O.osh(oO,o,'');});
const imya=O.imya($('#soc-im'),$('.soc-im-o')),h=$('.soc-sv'),sv=O.svyaz(h),sg=O.soglasie($('.soc-sg'));
// телефон первым и сразу открыт: сюда чаще пишут те, кому привычнее звонок
const r=$('input[value=tel]',h);r.closest('.soc-sv-t').prepend(r.closest('label'));r.checked=true;r.dispatchEvent(new Event('change'));
h.setAttribute('aria-label','Куда ответить: телефон, Telegram или Max');

F.addEventListener('submit',async e=>{
  e.preventDefault();if(kn.classList.contains('soc-idet')||!O.vse(proekt,imya,sv,sg))return;
  // приёмник хранит только имя, связь и nuzhno, поле forma он отбрасывает: пометка идёт первым словом в nuzhno
  const z={forma:'social',nuzhno:['Социальный проект',o.value.trim()],primery:[],imya:imya.tekst,svyaz:sv.dannye};
  if(!await O.otpravka(kn,ne,z))return;
  // номер целиком в одной строке; длинный ник Telegram может переноситься
  const kuda=el('p','kuda','Отвечу сюда: ');kuda.append(el('span',sv.dannye.vid==='tg'?'nik':'nom',sv.tekst));
  itog.append(el('p','spas',`Спасибо, ${imya.tekst}!`),el('p','','Прочитаю и отвечу, смогу ли взяться.'),kuda);
  if(innerWidth>1000)F.parentElement.style.minHeight=F.parentElement.offsetHeight+'px';
  F.hidden=true;itog.hidden=false;itog.focus({preventScroll:true});O.skaji(`Спасибо, ${imya.tekst}! Заявка отправлена.`);
  O.dvig(itog,[{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'none'}],{duration:500});
  if(itog.getBoundingClientRect().top<0)itog.scrollIntoView({block:'center',behavior:tiho.matches?'auto':'smooth'});
});
})();
