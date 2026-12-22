// Общее для четырёх форм: список задач, маска телефона, поле связи, согласие, показ ошибок.
// Данные живут только в памяти открытой страницы: ни отправки, ни сохранения нет.
window.OB=(()=>{'use strict';
const $=(s,k=document)=>k.querySelector(s),$$=(s,k=document)=>[...k.querySelectorAll(s)];
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;};
const tiho=matchMedia('(prefers-reduced-motion:reduce)');
const zhdu=ms=>new Promise(r=>setTimeout(r,ms));
const dvig=(e,k,o)=>{if(tiho.matches||!e.animate)return Promise.resolve();return e.animate(k,{easing:'cubic-bezier(.2,.8,.2,1)',...o}).finished.catch(()=>{});};
const skaji=t=>{const g=$('#govorit');g.textContent='';setTimeout(()=>g.textContent=t,60);};
const fon=s=>{window.fonS=s;dispatchEvent(new Event('fon'));};
const RAB=[
 {n:'Сайт',s:'сайт',nu:'нужен',ob:'сайт',img:'l-katalist',ch:'получать заявки'},
 {n:'Бот',s:'бот',nu:'нужен',ob:'бота',img:'l-chat',ch:'быстрее собирать сметы'},
 {n:'ИИ-инструмент',s:'ИИ-инструмент',nu:'нужен',ob:'ИИ-инструмент',img:'k-dogovor-bot',ch:'разбирать документы'},
 {n:'Приложение',s:'приложение',nu:'нужно',ob:'приложение',img:'l-ekrany',ch:'читать книги командой'},
 {n:'Панель',s:'панель',nu:'нужна',ob:'панель',img:'l-panel',ch:'быстрее находить людей'},
 {n:'Игра',s:'игра',nu:'нужна',ob:'игру',img:'l-tigry',ch:'увлечь команду'},
 {n:'Пока не знаю',s:'совет',nu:'нужен',ob:'вашу задачу',img:'l-plakat',ch:'понять, с чего начать'}];

/* Маска: шаблон виден всегда, цифры встают на места при вводе, вставке, автозаполнении и удалении */
const SH='+7 (___) ___-__-__',P=[4,5,6,9,10,11,13,14,16,17];
function maska(i){
  let d='';const kon=n=>n<10?P[n]:18,cif=s=>s.replace(/\D/g,'');
  const vid=()=>{let k=0;return SH.replace(/_/g,m=>k<d.length?d[k++]:m);};
  const norm=s=>/^[78]9/.test(s)||(s.length>10&&/^[78]/.test(s))?s.slice(1):s;
  const pokaz=c=>{i.value=vid();i.classList.toggle('polno',d.length===10);if(document.activeElement===i&&c!=null)i.setSelectionRange(c,c);};
  const stav=(s,n)=>{const q=norm(s);n-=s.length-q.length;d=q.slice(0,10);pokaz(kon(Math.max(0,Math.min(n,d.length))));};
  const zazhim=()=>{if(document.activeElement!==i||i.selectionStart!==i.selectionEnd)return;const c=Math.max(4,Math.min(i.selectionStart,kon(d.length)));if(c!==i.selectionStart)i.setSelectionRange(c,c);};
  i.addEventListener('input',e=>{
    let v=i.value,c=i.selectionStart??v.length;
    if(/^\s*(\+|00)(?!\s*7)\s*\d{2}/.test(v)&&cif(v).length>9){pokaz(kon(d.length));i.dispatchEvent(new CustomEvent('chuzhoj'));return;}
    const m=/\+7(?= \(|$)/.exec(v)||/^\s*\+7/.exec(v);
    if(m){const a=m.index+m[0].length;v=v.slice(0,m.index)+v.slice(a);c=c>=a?c-m[0].length:Math.min(c,m.index);}
    let q=cif(v),n=cif(v.slice(0,c)).length;const t=e.inputType||'';
    if(q===d&&t==='deleteContentBackward'&&n>0){q=q.slice(0,n-1)+q.slice(n);n--;}
    else if(q===d&&t==='deleteContentForward')q=q.slice(0,n)+q.slice(n+1);
    // лишняя цифра в полном номере: набрали с восьмёрки целиком (8 800…) убираем восьмёрку, иначе не принимаем
    else if(d.length===10&&q.length===11&&t==='insertText'&&!(n===11&&/^[78][3-9]/.test(q))){q=d;n=Math.max(0,n-1);}
    stav(q,n);i.dispatchEvent(new CustomEvent('nomer'));
  });
  i.addEventListener('paste',e=>{
    const t=(e.clipboardData||{getData:()=>''}).getData('text');e.preventDefault();
    if(/^\s*(\+|00)(?!\s*7)/.test(t)){i.dispatchEvent(new CustomEvent('chuzhoj'));return;}
    let q=cif(t);if(!q)return;
    if(q.length>=10)stav(q,q.length);
    else{const n0=cif(i.value.slice(2,Math.max(2,i.selectionStart))).length,n1=cif(i.value.slice(2,Math.max(2,i.selectionEnd))).length;stav(d.slice(0,n0)+q+d.slice(n1),n0+q.length);}
    i.dispatchEvent(new CustomEvent('nomer'));
  });
  i.addEventListener('focus',()=>setTimeout(()=>{if(i.selectionStart===i.selectionEnd||i.selectionEnd-i.selectionStart===18)i.setSelectionRange(kon(d.length),kon(d.length));},0));
  i.addEventListener('keyup',zazhim);
  /* номер неполный: нажатие ставит курсор в конец набранного, иначе цифры попадают в середину */
  i.addEventListener('click',()=>{if(d.length<10&&i.selectionStart===i.selectionEnd)i.setSelectionRange(kon(d.length),kon(d.length));else zazhim();});
  pokaz();
  return{get d(){return d;},get tekst(){return vid();},sbros(){d='';pokaz();}};
}

let nom=0;
/* Показ ошибки у поля: текст рядом, поле помечено для чтеца */
function osh(p,pole,t){p.textContent=t||'';if(!p.id)p.id='o'+(++nom);if(pole){pole.setAttribute('aria-invalid',t?'true':'false');if(t)pole.setAttribute('aria-describedby',p.id);else pole.removeAttribute('aria-describedby');}
  if(t){const k=pole&&pole.closest('.rost,.sv-p,.sogl')||pole||p;dvig(k,[{translate:'0'},{translate:'-7px'},{translate:'6px'},{translate:'-3px'},{translate:'0'}],{duration:340,easing:'ease-out'});}return!t;}
const nehv=n=>`Не хватает ${n} ${n===1?'цифры':'цифр'}`;

/* Телефон или Telegram */
function svyaz(h){
  const id='sv'+(++nom);
  h.className='sv';h.setAttribute('role','group');h.setAttribute('aria-label','Телефон или Telegram');
  h.innerHTML=`<div class="sv-t"><label><input type="radio" name="${id}" value="tel" checked><span>Телефон</span></label><label><input type="radio" name="${id}" value="tg"><span>Telegram</span></label></div>
  <label class="sv-p sv-tel"><span class="tolko-chtec">Телефон</span><svg class="flag" viewBox="0 0 30 20" aria-hidden="true"><path fill="#fff" d="M0 0h30v7H0z"/><path fill="#0039a6" d="M0 6.67h30v7H0z"/><path fill="#d52b1e" d="M0 13.33h30V20H0z"/></svg><input type="tel" name="tel" inputmode="tel" autocomplete="tel"></label>
  <label class="sv-p sv-tg" hidden><span class="tolko-chtec">Ник в Telegram</span><span class="sobaka" aria-hidden="true">@</span><input type="text" name="telegram" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="vash_nik" maxlength="60"></label><p class="osh"></p>`;
  const tel=$('.sv-tel input',h),tg=$('.sv-tg input',h),p=$('.osh',h),M=maska(tel);let bylo=false;
  const kak=()=>$('.sv-t input:checked',h).value,nik=()=>tg.value.trim().replace(/^(https?:\/\/)?(www\.)?(t\.me|telegram\.me)\//i,'').replace(/^@+/,'').replace(/[/?].*$/,'');
  const tekst=()=>{if(kak()==='tel'){const n=M.d.length;return!n?'Напишите телефон':n<10?nehv(10-n):/^[3489]/.test(M.d)?'':'Проверьте код номера';}
    const s=nik();return!s?'Напишите ник в Telegram':/^\+?[\d\s()-]{10,}$/.test(tg.value.trim())?'Это телефон: выберите ответ по телефону':/^[a-z][a-z0-9_]{4,31}$/i.test(s)?'':'Ник: от 5 латинских букв, цифр или _';};
  const pole=()=>kak()==='tel'?tel:tg;
  const prov=()=>{bylo=true;return osh(p,pole(),tekst());};
  const zhiv=()=>{if(bylo){const t=tekst();if(!t||p.textContent){p.textContent=t;pole().setAttribute('aria-invalid',!!t);}}h.dispatchEvent(new CustomEvent('smena'));};
  $$('.sv-t input',h).forEach(r=>r.addEventListener('change',()=>{const t=kak()==='tel';$('.sv-tel',h).hidden=!t;$('.sv-tg',h).hidden=t;bylo=false;osh(p,tel,'');osh(p,tg,'');dvig(pole().parentElement,[{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:320});h.dispatchEvent(new CustomEvent('smena'));}));
  tel.addEventListener('nomer',zhiv);tel.addEventListener('chuzhoj',()=>{bylo=true;osh(p,tel,'Номер не российский. Можно оставить Telegram');});tg.addEventListener('input',zhiv);
  return{h,prov,pole,kak,fokus(){pole().focus();},get tekst(){return kak()==='tel'?M.tekst:'@'+nik();}};
}
function soglasie(h){
  h.className='sg';h.innerHTML='<label class="sogl"><input type="checkbox"><i aria-hidden="true"><svg viewBox="0 0 20 20"><path d="m4 10.5 4 4 8-9"/></svg></i><span>Даю согласие на обработку имени и контакта, чтобы получить ответ</span></label><p class="osh"></p>';
  const i=$('input',h),p=$('.osh',h),prov=()=>osh(p,i,i.checked?'':'Без согласия ответить не получится');
  i.addEventListener('change',()=>{if(i.checked)osh(p,i,'');});
  return{prov,pole:()=>i,fokus(){i.focus();}};
}
/* поле имени */
function imya(i,p){const t=()=>/[a-zа-яё]{2}/i.test(i.value)?'':i.value.trim()?'Напишите имя буквами':'Напишите имя';let b=false;
  const prov=()=>{b=true;return osh(p,i,t());};i.addEventListener('input',()=>{if(b&&!t())osh(p,i,'');});
  return{prov,pole:()=>i,fokus(){i.focus();},get tekst(){const s=i.value.trim().replace(/\s+/g,' ');return s.charAt(0).toUpperCase()+s.slice(1);}};}
/* проверяем всё, курсор ставим на первую ошибку */
function vse(...k){const pl=k.filter(x=>!x.prov());if(pl.length){pl[0].fokus();return false;}return true;}
/* Здесь будет настоящая отправка, когда утвердят адрес. Сейчас это пауза, данные никуда не уходят */
async function otpravka(kn){const t=kn.textContent;kn.classList.add('idet');kn.setAttribute('aria-disabled','true');kn.textContent='Отправляю';skaji('Отправляю');await zhdu(1700);kn.classList.remove('idet');kn.removeAttribute('aria-disabled');kn.textContent=t;}
const PRIMER='Это пример: заявка не отправлена, данные никуда не ушли.';
const n=+document.documentElement.dataset.v;
$$('.vybor a').forEach((a,i)=>{if(i+1===n)a.setAttribute('aria-current','page');});
$$('.v').forEach(s=>{if(+s.dataset.n!==n)s.remove();});
document.title=`Форма ${n}: ${$('.vybor [aria-current] span').textContent}. Мария Элькина`;
$$('.rost>input').forEach(i=>{const u=()=>i.parentElement.dataset.v=i.value||i.placeholder;i.addEventListener('input',u);i.rost=u;u();});
return{$,$$,el,tiho,zhdu,dvig,skaji,fon,RAB,osh,svyaz,soglasie,imya,vse,otpravka,PRIMER,n};
})();
