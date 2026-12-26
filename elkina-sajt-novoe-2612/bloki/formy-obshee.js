// Общее для форм «Диалог» и «Папка»: маска телефона, поле связи, согласие, показ ошибок, отправка.
// Подключается один раз, до dialog.js и papka.js. Единственное глобальное имя: ElkinaFormy.
window.ElkinaFormy=window.ElkinaFormy||(()=>{'use strict';
const tiho=matchMedia('(prefers-reduced-motion:reduce)');
const zhdu=ms=>new Promise(r=>setTimeout(r,ms));

/* ТОЧКА ПОДКЛЮЧЕНИЯ ОТПРАВКИ, одна на обе формы.
   zayavka = {forma:'dialog'|'papka', nuzhno:['сайт',…], primery:['Клуб Че',…], imya:'Анна', svyaz:{vid:'tg'|'max'|'tel', znachenie:'@nik' или '+7 (916) …'}}
   vid 'max': ответить в Max на этот номер; 'tel': позвонить.
   Приём: https://maria-works.ru/zayavka (Hetzner, служба maria-zayavki, исходник ~/projects/maria-works/zayavki).
   Успех: вернуть {}. Не дошло: бросить ошибку, форма сама попросит повторить, введённое останется. */
async function otpravit(zayavka){
  const st=new AbortController(),t=setTimeout(()=>st.abort(),20000);
  try{const [r]=await Promise.all([fetch('https://maria-works.ru/zayavka',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(zayavka),signal:st.signal}),zhdu(700)]);
    if(!r.ok)throw new Error(r.status);return{};}finally{clearTimeout(t);}
}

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
const nehv=n=>`Не хватает ${n} ${n===1?'цифры':'цифр'}`;

/* Помощники одной формы: ищут только внутри своей секции S, классы и переменные с приставкой pr */
function dlya(S,pr){
  const $=(s,k=S)=>k.querySelector(s),$$=(s,k=S)=>[...k.querySelectorAll(s)];
  const kl=c=>c.split(' ').map(x=>pr+x).join(' ');
  /* текст, где «15-минутную» не рвётся на дефисе (неразрывного дефиса в шрифте нет) */
  const pisat=(e,t)=>{e.replaceChildren(...String(t).split(/(\d+-минутную)/).map(s=>{if(!/^\d+-м/.test(s))return s;const n=document.createElement('span');n.className=pr+'nb';n.textContent=s;return n;}));return e;};
  const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=kl(c);if(x!=null)pisat(e,x);return e;};
  const dvig=(e,k,o)=>{if(tiho.matches||!e.animate)return Promise.resolve();return e.animate(k,{easing:'cubic-bezier(.2,.8,.2,1)',...o}).finished.catch(()=>{});};
  const golos=el('p','chtec');golos.setAttribute('role','status');S.append(golos);
  const skaji=t=>{golos.textContent='';setTimeout(()=>golos.textContent=t,60);};
  const fon=n=>S.style.setProperty(`--${pr}sm`,n);
  /* один раз, когда блок въехал в экран. srazu: он был виден уже при загрузке */
  function vidno(fn){let perv=true;const io=new IntersectionObserver(z=>{const v=z[z.length-1].isIntersecting;if(v){io.disconnect();fn(perv);}perv=false;},{rootMargin:'0px 0px -22% 0px'});io.observe(S);}

  /* Показ ошибки у поля: текст рядом, поле помечено для чтеца */
  function osh(p,pole,t){p.textContent=t||'';if(!p.id)p.id=pr+'o'+(++nom);if(pole){pole.setAttribute('aria-invalid',t?'true':'false');if(t)pole.setAttribute('aria-describedby',p.id);else pole.removeAttribute('aria-describedby');}
    if(t){const k=pole&&pole.closest(`.${pr}sv-p,.${pr}sogl`)||pole||p;dvig(k,[{translate:'0'},{translate:'-7px'},{translate:'6px'},{translate:'-3px'},{translate:'0'}],{duration:340,easing:'ease-out'});}return!t;}

  /* Куда ответить: Telegram, Max, телефон последним. Для Max нужен номер, поэтому поле и маска у него те же, что у телефона */
  function svyaz(h){
    const id=pr+'sv'+(++nom);
    h.className=kl('sv');h.setAttribute('role','group');h.setAttribute('aria-label','Куда ответить: Telegram, Max или телефон');
    h.innerHTML=`<div class="${pr}sv-t"><label><input type="radio" name="${id}" value="tg" checked><span>Telegram</span></label><label><input type="radio" name="${id}" value="max"><span>Max</span></label><label><input type="radio" name="${id}" value="tel"><span>Телефон</span></label></div>
    <label class="${pr}sv-p ${pr}sv-tel" hidden><span class="${pr}chtec">Телефон</span><svg class="${pr}flag" viewBox="0 0 30 20" aria-hidden="true"><path fill="#fff" d="M0 0h30v7H0z"/><path fill="#0039a6" d="M0 6.67h30v7H0z"/><path fill="#d52b1e" d="M0 13.33h30V20H0z"/></svg><input type="tel" name="tel" inputmode="tel" autocomplete="tel"></label>
    <label class="${pr}sv-p ${pr}sv-tg"><span class="${pr}chtec">Ник в Telegram</span><span class="${pr}sobaka" aria-hidden="true">@</span><input type="text" name="telegram" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="vash_nik" maxlength="60"></label><p class="${pr}osh"></p>`;
    const q=c=>$('.'+pr+c,h),bTel=q('sv-tel'),bTg=q('sv-tg'),vyb=$$(`.${pr}sv-t input`,h);
    const tel=$('input',bTel),tg=$('input',bTg),p=q('osh'),M=maska(tel);let bylo=false;
    const kak=()=>vyb.find(r=>r.checked).value,nik=()=>tg.value.trim().replace(/^(https?:\/\/)?(www\.)?(t\.me|telegram\.me)\//i,'').replace(/^@+/,'').replace(/[/?].*$/,'');
    const tekst=()=>{if(kak()!=='tg'){const n=M.d.length;return!n?(kak()==='max'?'Напишите номер, который привязан к Max':'Напишите телефон'):n<10?nehv(10-n):/^[3489]/.test(M.d)?'':'Проверьте код номера';}
      const s=nik();return!s?'Напишите ник в Telegram':/^\+?[\d\s()-]{10,}$/.test(tg.value.trim())?'Это номер: выберите «Max» или «Телефон»':/^[a-z][a-z0-9_]{4,31}$/i.test(s)?'':'Ник: от 5 латинских букв, цифр или _';};
    const pole=()=>kak()==='tg'?tg:tel;
    const prov=()=>{bylo=true;return osh(p,pole(),tekst());};
    const zhiv=()=>{if(bylo){const t=tekst();if(!t||p.textContent){p.textContent=t;pole().setAttribute('aria-invalid',!!t);}}};
    const smena=()=>{const t=kak()!=='tg';$(`.${pr}chtec`,bTel).textContent=kak()==='max'?'Номер в Max':'Телефон';bTel.hidden=!t;bTg.hidden=t;bylo=false;osh(p,tel,'');osh(p,tg,'');};
    vyb.forEach(r=>r.addEventListener('change',()=>{smena();dvig(pole().parentElement,[{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:320});}));
    tel.addEventListener('nomer',zhiv);tel.addEventListener('chuzhoj',()=>{bylo=true;osh(p,tel,'Номер не российский. Можно выбрать Telegram');});tg.addEventListener('input',zhiv);
    return{h,prov,pole,kak,fokus(){pole().focus();},sbros(){M.sbros();tg.value='';vyb[0].checked=true;smena();},
      get tekst(){return kak()==='tg'?'Telegram, @'+nik():(kak()==='max'?'Max, ':'')+M.tekst;},get dannye(){return{vid:kak(),znachenie:kak()==='tg'?'@'+nik():M.tekst};}};
  }
  function soglasie(h){
    h.className=kl('sg');h.innerHTML=`<label class="${pr}sogl"><input type="checkbox"><i aria-hidden="true"><svg viewBox="0 0 20 20"><path d="m4 10.5 4 4 8-9"/></svg></i><span>Даю согласие на обработку имени и контакта, чтобы получить ответ. <a href="politika/" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline">Политика обработки данных</a></span></label><p class="${pr}osh"></p>`;
    const i=$('input',h),p=$(`.${pr}osh`,h),prov=()=>osh(p,i,i.checked?'':'Без согласия ответить не получится');
    i.addEventListener('change',()=>{if(i.checked)osh(p,i,'');});
    return{prov,pole:()=>i,fokus(){i.focus();},sbros(){i.checked=false;osh(p,i,'');}};
  }
  /* поле имени */
  function imya(i,p){const t=()=>/[a-zа-яё]{2}/i.test(i.value)?'':i.value.trim()?'Напишите имя буквами':'Напишите имя';let b=false;
    const prov=()=>{b=true;return osh(p,i,t());};i.addEventListener('input',()=>{if(b&&!t())osh(p,i,'');});
    return{prov,pole:()=>i,fokus(){i.focus();},sbros(){i.value='';b=false;osh(p,i,'');},get tekst(){const s=i.value.trim().replace(/\s+/g,' ');return s.charAt(0).toUpperCase()+s.slice(1);}};}
  /* проверяем всё, курсор ставим на первую ошибку */
  function vse(...k){const pl=k.filter(x=>!x.prov());if(pl.length){pl[0].fokus();return false;}return true;}
  /* отправка с кнопки kn: ответ функции otpravit или null, если не дошло; тогда текст ошибки в p */
  async function otpravka(kn,p,zayavka){
    const t=kn.textContent;osh(p,null,'');kn.classList.add(pr+'idet');kn.setAttribute('aria-disabled','true');kn.textContent='Отправляю';skaji('Отправляю');
    let r=null;try{r=await window.ElkinaFormy.otpravit(zayavka)||{};}catch(e){r=null;}
    kn.classList.remove(pr+'idet');kn.removeAttribute('aria-disabled');kn.textContent=t;
    if(!r){const s='Не отправилось. Проверьте интернет и нажмите ещё раз';osh(p,null,s);skaji(s);}
    return r;
  }
  return{$,$$,el,pisat,tiho,zhdu,dvig,skaji,fon,vidno,osh,svyaz,soglasie,imya,vse,otpravka,PRIMER:'Это пример: заявка не отправлена, данные никуда не ушли.'};
}
return{otpravit,dlya};
})();
