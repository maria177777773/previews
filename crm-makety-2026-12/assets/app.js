(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const pr=new URLSearchParams(location.search),S=pr.get('s')||'',m=$('#m'),B=document.body;
const get=(k,d)=>{try{return JSON.parse(sessionStorage.getItem(k))??d}catch(e){return d}},put=(k,v)=>{try{sessionStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const num=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0'),rub=n=>num(n)+'\u00a0₽',int=v=>parseInt(String(v).replace(/\D/g,''),10)||0;
if(S){const t=$(`template[data-state="${CSS.escape(S)}"]`);if(t)m.replaceChildren(t.content.cloneNode(true))}
const next=u=>location.href=u;
let tt;const toast=(x,undo)=>{const t=$('#toast');t.textContent=x;if(undo){const b=document.createElement('button');b.type='button';b.textContent='Вернуть';b.onclick=()=>{undo();t.classList.remove('on')};t.append(b)}t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),4500)};
const show=d=>{if(d&&!d.open)d.showModal()};
// роль
const ME={r:'Ольга Рябова',m:'Вера Климова'};
const role=r=>{B.dataset.role=r;const u=$('[data-user]');if(u)u.textContent=ME[r]};role(get('role','r'));
const rs=$('[data-role]:not(body)');if(rs){rs.value=B.dataset.role;rs.onchange=()=>{put('role',rs.value);role(rs.value)}}
// плашка прототипа
const pa=$('#proto');
if(pa){const k=x=>`${x[0]}|${x[1]}`,i=PATH.findIndex(x=>k(x)==PG+'|'+S);const n=$('[data-path]');if(i>=0&&i<PATH.length-1){n.href=PATH[i+1][0]+'.html'+(PATH[i+1][1]?'?s='+PATH[i+1][1]:'');n.textContent='Дальше по пути заявки'}else n.textContent='Следующий экран';
 $$('.ps a').forEach(x=>{if(x.dataset.s==S)x.setAttribute('aria-current','true')});
 const bt=$('[data-pt]'),fold=f=>{pa.classList.toggle('min',f);bt.setAttribute('aria-expanded',!f);bt.textContent=f?'Экраны и состояния':'Свернуть'};fold(true);bt.onclick=()=>fold(!pa.classList.contains('min'))}
$$('[data-zh]').forEach(f=>f.addEventListener('change',e=>{$$('tr[data-z]').forEach(r=>r.hidden=e.target.value!='Все'&&!r.dataset.z.includes(e.target.value))}));
const sp=$$('[data-spam]');if(PG=='11-podozritelnye'&&S)sp.forEach(x=>S=='pusto'?x.remove():x.textContent='2');if(S=='pusto'&&PG=='02-segodnya')sp.forEach(x=>x.remove());
// маска телефона
const mask=v=>{let d=v.replace(/\D/g,'');if(/^[78]/.test(d))d=d.slice(1);d=d.slice(0,10);const p='+7 (___) ___-__-__';let i=0;return p.replace(/_/g,()=>d[i++]||'_')};
$$('[data-tel]').forEach(e=>{const caret=()=>{const p=e.value.indexOf('_');const c=p<0?e.value.length:p;e.setSelectionRange(c,c)};
 e.value=mask(e.value);e.addEventListener('input',ev=>{let d=e.value.replace(/\D/g,'');if(ev.inputType=='deleteContentBackward'&&d==e.dataset.d)d=d.slice(0,-1);if(!e.value.startsWith('+7')&&!/^[78]/.test(d))d='7'+d;e.value=mask(d);e.dataset.d=e.value.replace(/\D/g,'');caret()});e.dataset.d=e.value.replace(/\D/g,'');e.addEventListener('focus',()=>setTimeout(caret))});
const telOk=e=>!e.value.includes('_');
const err=(e,t)=>{const f=e.closest('.f');let x=$('.err',f);f.classList.toggle('bad',!!t);if(!t){x&&x.remove();return}if(!x){x=document.createElement('em');x.className='err';f.append(x)}x.textContent=t};
// клики
document.addEventListener('click',e=>{const t=e.target.closest('button,a');if(!t)return;const d=t.dataset;
 if('open' in d){const c=t.closest('dialog');if(c)c.close();show(document.getElementById(d.open))}
 if('close' in d){const c=t.closest('dialog');if(c)c.close()}
 if('call' in d){const h=$('#m h1');if(PG=='07-zvonok')$('#call h2').textContent='Звоним на +7 (495) 000-55-20';else if(PG=='05-kartochka'&&h)$('#call h2').textContent='Звоним: '+h.textContent;else $('#call h2').textContent='Звоним: Марина Ветрова';show($('#call'))}
 if('toastGo' in d){e.preventDefault();t.closest('dialog').close();toast(d.toastGo)}
 if('toast' in d&&t.tagName!='FORM'){e.preventDefault();const c=t.closest('.err+.btns');if(c){c.previousElementSibling.remove();c.remove()}toast(d.toast)}
 if('old' in d){const r=t.closest('tr');r.dataset.p=d.old;$('[data-l="Цена за сутки"]',r).textContent=rub(+d.old);const c=t.closest('.btns');c.previousElementSibling.remove();c.remove();calc();toast('В КП осталась цена '+rub(+d.old))}
 if('del' in d){const l=t.closest('li'),p=l.parentNode,n=l.nextSibling;l.remove();const u=()=>sp.forEach(x=>{const c=$$('.sp').length;x.textContent=c;x.hidden=!c});u();toast('Заявка удалена',()=>{p.insertBefore(l,n);u()})}
 if('print' in d)window.print();
 if('seek' in d)seek(d.seek);
 if('play' in d)play();
 if('add' in d)addItem(d);
 if('sep' in d){const k=get('kp',{});['del','mon','zal','pre'].forEach(x=>{if(!k[x])k[x]={s:1}});put('kp',k);review()}
 if('send' in d)send(t);
 if('otk' in d){t.closest('dialog').close();const x=$('#m aside .next');x.classList.remove('late');x.innerHTML='<p class="next-l">Сделка в архиве</p><h2></h2><p class="next-d">Данные и звонки сохранены</p><div class="btns"><button type="button" class="btn inv">Вернуть в работу</button></div>';$('h2',x).textContent='Отказ: '+d.otk.toLowerCase();$('button',x).onclick=()=>location.reload()}
 if(t.matches('[href="09-proverka-kp.html"]')&&PG=='08-chernovik-kp'){const f=$('.note.bad form[data-toast]');if(f&&!f.dataset.ok){e.preventDefault();toast('Сначала запиши причину');$('input',f).focus()}const p=$('[data-price]');if(p&&!int(p.value)){e.preventDefault();toast('Впиши цену тента');p.focus()}}
});
document.addEventListener('submit',e=>{const f=e.target,d=f.dataset;if('go' in d){e.preventDefault();const t=$('[data-tel]',f);if(t&&!telOk(t)){err(t,t.dataset.d.length<2?'Впиши телефон':'В номере не хватает цифр');t.focus();return}next(d.go)}
 else if('lead' in d){e.preventDefault();const n=$('[name=n]',f),t=$('[data-tel]',f),a=$('[data-agree]',f);err(n,n.value.trim()?'':'Напишите имя');err(t,telOk(t)?'':t.dataset.d.length<2?'Напишите телефон':'В номере не хватает цифр');$('[data-agree-e]').hidden=a.checked;const x=$('.f.bad input',f)||(!a.checked&&a);if(x){x.focus();return}
  const b=$('[type=submit]',f);b.disabled=true;b.textContent='Отправляем заявку';put('lead',{n:n.value.trim(),w:$$('.seg input',f).findIndex(x=>x.checked)});setTimeout(()=>next('14-forma.html?s='+(navigator.onLine?'otpravleno':'net-svyazi')),700)}
 else if('toast' in d){e.preventDefault();const r=f.closest('.note.bad')&&$('input',f);if(r&&!r.value.trim()){r.focus();toast('Причина пустая');return}d.ok=1;toast(d.toast)}});
document.addEventListener('change',e=>{const t=e.target;if(t.matches('[data-nav]'))next(t.value);if(t.closest('[data-save]'))toast('Сохранено');
 if(t.matches('[data-filter]')){$$('.dc').forEach(c=>c.hidden=!!t.value&&c.dataset.src!=t.value);$$('.stg').forEach(s=>{const n=$$('.dc:not([hidden])',s).length,c=$('[data-cnt]',s);if(!$('.more',s))c.textContent=n;const sm=$('small',s);if(sm)sm.hidden=!!t.value})}});
$$('dialog[open-modal]').forEach(show);
const ln=$('[data-ln]'),ld=get('lead',null);if(ln&&ld&&ld.n){ln.textContent=ld.n;$('[data-lw]').textContent=['позвонит вам','напишет вам в Telegram','напишет вам в Max'][ld.w]||'позвонит вам'}
// поиск
const sr=$('[data-search]');if(sr){const go=()=>{const v=sr.value.trim().toLowerCase(),dg=v.replace(/\D/g,''),dig=dg.length>3&&!/[а-я]/.test(v);let n=0;$$('tr[data-find]').forEach(r=>{const h=!(r.dataset.find.includes(v)||(dig&&r.dataset.find.includes(dg)));r.hidden=h;n+=!h});const f=$('.nofind');if(f)f.hidden=n>0;const w=$('#m thead');if(w)w.hidden=!n};if(pr.get('q')){sr.value=pr.get('q');go()}if(S=='net')sr.addEventListener('change',()=>next('04-spisok.html?q='+encodeURIComponent(sr.value)));else sr.addEventListener('input',go)}
// воронка
let dg;$$('.dc').forEach(c=>c.addEventListener('dragstart',()=>dg=c));$$('.stg').forEach(s=>{s.addEventListener('dragover',e=>e.preventDefault());s.addEventListener('drop',e=>{e.preventDefault();if(dg&&dg.closest('.stg')!=s)next('03-voronka.html?s=zakryto')})});
// запись звонка
const pl=$('[data-player]');let ti;const sec=t=>t.split(':').reduce((a,b)=>a*60+ +b,0),mmss=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
function pos(s){const r=$('input',pl);r.value=s;$('[data-pos]',pl).textContent=mmss(+s);let c;$$('.talk li[id]').forEach(l=>{l.classList.remove('now');if(sec(l.id.slice(1).replace('-',':'))<=s)c=l});if(c&&s>0)c.classList.add('now')}
function play(on){const b=$('[data-play]',pl);if(ti&&!on){clearInterval(ti);ti=0;b.textContent='Слушать запись';return}clearInterval(ti);b.textContent='Остановить';ti=setInterval(()=>{const r=$('input',pl);if(+r.value>=+r.max)return play();pos(+r.value+1)},1000)}
function seek(t){pos(sec(t));play(1)}
if(pl){$('input',pl).oninput=e=>pos(+e.target.value);if(/^#t\d/.test(location.hash)){const l=$(location.hash);if(l){pos(sec(location.hash.slice(2).replace('-',':')));l.scrollIntoView({block:'center'})}}}
// черновик КП
const kpEl=$('[data-kp]'),keep=kpEl&&!S,KP=()=>get('kp',{});
function seen(x){x.classList.remove('q-ai');const m=$('.need.ai',x.closest('tr'));if(m)m.hidden=true}
function calc(){if(!kpEl)return;let rent=0,open=0;const qty={};$$('tr[data-k]',kpEl).forEach(r=>{const p=$('[data-price]',r),pr=p?int(p.value):+r.dataset.p,n=int($('[data-qty]',r).value);qty[r.dataset.k]=n;const s=$('[data-sum]',r);if(p&&!pr){open=1;s.innerHTML='<b class="need">Уточнить</b>'}else s.textContent=rub(pr*n);rent+=pr*n});
 const k={qty,add:get('kp',{}).add,disc:int($('[data-disc]').value)};let t=rent-k.disc;$$('[data-term]').forEach(x=>{const v=int($('[data-tv]',x).value),s=$('[data-ts]',x).checked,tt=$(`[data-tt="${x.dataset.term}"]`);if(tt)tt.textContent=s?'отдельно':v?rub(v):'не заполнено';$('[data-tv]',x).disabled=s;if(s)k[x.dataset.term]={s:1};else if(v){k[x.dataset.term]={v};if(/del|mon/.test(x.dataset.term))t+=v}});
 $('[data-rent]').textContent=rub(rent);$('[data-total]').textContent=rub(Math.max(0,t));k.rent=rent;k.total=Math.max(0,t);const no=[k.del?.v?'':'доставки',k.mon?.v?'':'монтажа'].filter(Boolean);$('[data-totl]').textContent=no.length?(no.length>1?'Аренда':'Итого')+', без '+no.join(' и '):'Итого';const lf=Object.entries({del:'доставка',mon:'монтаж',zal:'залог',pre:'предоплата'}).filter(([x])=>!k[x]).map(x=>x[1]),le=$('[data-left]'),nq=[...document.querySelectorAll('.need.ai')].filter(e=>!e.hidden).length,ls=[nq&&'Проверить количество: '+nq+(nq>1?' позиции':' позиция'),lf.length&&'Заполнить: '+lf.join(', ')].filter(Boolean);le.hidden=!ls.length;le.innerHTML=ls.join('<br>');if(keep)put('kp',k)}
function row(k,o){const r=document.createElement('tr');r.dataset.k=k;r.dataset.p=o.p;r.innerHTML=`<td class="ph-c"></td><td class="nm"><b></b></td><td data-l="Цена за сутки" class="nr">${rub(o.p)}</td><td data-l="Количество" class="nr"><label class="mini"><span class="sr">Количество</span><input inputmode="numeric" data-qty value="${o.q||1}"></label></td><td data-l="Сумма" class="nr sum" data-sum></td>`;$('b',r).textContent=o.n;$('.kp tbody').append(r)}
function addItem(d){if($(`tr[data-k="${d.add}"]`)){toast('Эта позиция уже в КП');return}const o={n:d.name,p:+d.pr,q:1};if(keep){const k=KP();k.add={...k.add,[d.add]:o};put('kp',k)}row(d.add,o);calc();$('#cat').close();toast('Добавлено: '+d.name)}
if(kpEl){if(keep){const k=KP();Object.entries(k.add||{}).forEach(([i,o])=>row(i,o));Object.entries(k.qty||{}).forEach(([i,n])=>{const x=$(`tr[data-k="${i}"] [data-qty]`);if(x){if(+x.value!=n)seen(x);x.value=n}});if(k.disc)$('[data-disc]').value=num(k.disc);['del','mon','zal','pre'].forEach(x=>{const e=$(`[data-term="${x}"]`);if(k[x]?.s)$('[data-ts]',e).checked=true;else if(k[x]?.v)$('[data-tv]',e).value=num(k[x].v)});calc()}
 kpEl.addEventListener('focusout',e=>{if(e.target.matches('.q-ai')){seen(e.target);calc()}});kpEl.addEventListener('input',e=>{if(e.target.matches('.q-ai'))seen(e.target);if(e.target.matches('[data-tv],[data-disc],[data-price]')){const v=int(e.target.value);e.target.value=v?num(v):''}calc()});kpEl.addEventListener('change',e=>{if(e.target.matches('[data-qty]')){e.target.value=int(e.target.value);calc()}});
 if(S=='minimum'||S=='bez-otveta'||S=='po-zaprosu'||S=='cena')calc()}
// КП глазами клиента
function docs(){const k=KP();$$('[data-kpdoc]').forEach(d=>{let rent=0;$$('li[data-k]',d).forEach(l=>{const p=int($('[data-dq]',l).textContent.split(' по ')[1]),v2=d.dataset.kpdoc==2&&l.dataset.k=='girl'&&!l.dataset.ok,q=v2&&k.qty?.girl!=null?k.qty.girl+2:l.dataset.ok||k.qty?.[l.dataset.k]==null||d.dataset.kpdoc==2&&l.dataset.k=='girl'?int($('[data-dq]',l).textContent.split('шт')[0]):k.qty[l.dataset.k];l.dataset.ok=1;l.hidden=!q;$('[data-dq]',l).textContent=num(q)+'\u00a0шт. по '+rub(p);$('[data-ds]',l).textContent=rub(p*q);rent+=p*q});
 $$('li.added',d).forEach(x=>x.remove());Object.entries(k.add||{}).forEach(([i,o])=>{const q=k.qty?.[i]??o.q;if(!q)return;const l=document.createElement('li');l.className='added';l.innerHTML=`<div><b></b><span class="mut">${num(q)}\u00a0шт. по ${rub(o.p)}</span></div><b class="nr">${rub(o.p*q)}</b>`;$('b',l).textContent=o.n;$('.doc-i',d).append(l);rent+=o.p*q});
 const set=(x,t)=>{const e=$(`[data-dt="${x}"] dd`,d);e.textContent=t;e.classList.toggle('miss',/не вписали/.test(t))};const rv=$('[data-review]'),sep=[];Object.entries({del:'доставку',mon:'монтаж',zal:'залог',pre:'предоплату'}).forEach(([x,w])=>{const v=k[x]?.v,m=!v&&rv&&!rv.dataset.review&&!k[x]?.s;$(`[data-dt="${x}"]`,d).hidden=!v&&!m;if(v||m)set(x,v?rub(v):'сумму ещё не вписали');else sep.push(w)});const sp=$('[data-dsep]',d);sp.hidden=!sep.length;if(sep.length){const w=sep.length>1?sep.slice(0,-1).join(', ')+' и '+sep.at(-1):sep[0];sp.textContent=w[0].toUpperCase()+w.slice(1)+' согласуем отдельно.'}const no=[k.del?.v?'':'доставки',k.mon?.v?'':'монтажа'].filter(Boolean);$('[data-allx]',d).textContent=no.length?'без '+no.join(' и '):'';if(k.disc){$('[data-dt="disc"]',d).hidden=false;set('disc','−'+rub(k.disc))}
 const x=(k.del?.v||0)+(k.mon?.v||0);$('[data-all]',d).textContent=rub(Math.max(0,rent-(k.disc||0)+x));if(x)$('[data-alll]',d).textContent='Итого';$$('[data-r-sum]').forEach(e=>e.textContent=rub(Math.max(0,rent-(k.disc||0)))) })}
if(S!='mozhno')docs();
// проверка КП
const NM=['кому','дата, место, гости','состав','цена и условия','письмо'];
function review(){const r=$('[data-review]');if(!r)return;docs();const k=KP(),L={del:'доставка',mon:'монтаж',zal:'залог',pre:'предоплата'},miss=r.dataset.review?[]:Object.keys(L).filter(x=>!k[x]);const c=$$('[data-ck]',r);
 $('[data-mt]').textContent=miss.length?'Черновик КП':'Так увидит клиент';if(!r.dataset.review){const t=$('[data-r-terms]'),sum=$('[data-r-sum]').textContent;const ok=Object.keys(L).filter(x=>k[x]).map(x=>L[x]+(k[x].v?' '+rub(k[x].v):' отдельно'));t.innerHTML=`Аренда <span data-r-sum>${sum}</span>.${ok.length?' Условия: '+ok.join(', ')+'.':''}${miss.length?' <span class="err">Не заполнено: '+miss.map(x=>L[x]).join(', ')+'.</span>':''}`;$('[data-fix]').hidden=!miss.length;c[3].disabled=!!miss.length;if(miss.length)c[3].checked=false}
 const left=c.map((x,i)=>x.checked?0:NM[i]).filter(Boolean);const b=$('[data-send]',r);b.disabled=!!left.length;$('[data-why]').textContent=left.length?'Не проверено: '+left.join('; '):'Всё проверено'}
const rv=$('[data-review]');if(rv){review();rv.addEventListener('change',e=>{if(e.target.name=='Куда'){const v=e.target.value,b=$('[data-send]');e.target.closest('.next').querySelector('.seg+p').textContent=v=='Почта'?'m.vetrova@example.com':'+7 (495) 000-12-18';b.textContent=v=='Почта'?'Отправить КП':'Скопировать ссылку';delete b.dataset.c}review()});$$('input[name="Куда"]').forEach((x,i)=>x.value=['Почта','Telegram','Max'][i])}
function send(b){const v=$('input[name="Куда"]:checked')?.value||'Почта';if(v!='Почта'&&!b.dataset.c){b.dataset.c=1;b.textContent='Отправил в '+v;toast('Ссылка скопирована, отправь её клиенту в '+v);return}put('kan',v);next('09-proverka-kp.html?s=otpravleno'+(S=='novaya'?'-2':''))}
if(S.startsWith('otpravleno')&&PG=='09-proverka-kp'){const v=get('kan','Почта');if(v!='Почта'){$('.note h2').textContent='Ссылка на КП ушла Марине Ветровой';$('.note p').textContent='18 января в '+(S=='otpravleno'?'11:04':'11:40')+' в '+v+' на +7 (495) 000-12-18'}}
const nd=$$('[data-need]');if(nd.length)nd.forEach(x=>x.addEventListener('input',()=>{const ok=nd.every(y=>y.type=='checkbox'?y.checked:int(y.value));$('[data-send]').disabled=!ok;$('[data-why2]').textContent=ok?'Файл проверен':'Впиши сумму и подтверди файл'}));
// этап на телефоне, разговор целиком, пустые поля карточки
const ss=$('[data-stsel]');if(ss){const go=()=>{$$('.stg').forEach(x=>x.classList.toggle('on',x.dataset.st==ss.value));$$('.bc').forEach(x=>x.classList.toggle('on',!!$('.stg.on',x)))};ss.addEventListener('change',go);go();$('[data-filter]')?.addEventListener('change',()=>setTimeout(()=>[...ss.options].forEach(o=>o.textContent=o.dataset.n+', '+$(`[data-st="${o.value}"] [data-cnt]`).textContent)))}
const tk=$('.talk.short');if(tk){const full=()=>{tk.classList.remove('short');$('[data-allt]').hidden=true};if(/^#t\d/.test(location.hash)){full();$(location.hash)?.scrollIntoView({block:'center'})}addEventListener('click',e=>{if(e.target.closest('[data-allt],[data-seek],a[href*="#t"]'))full()},true)}
addEventListener('click',e=>{const b=e.target.closest('[data-setown]');if(!b)return;document.querySelectorAll('[data-own]').forEach(x=>x.textContent=b.textContent);document.querySelectorAll('.own').forEach(x=>x.textContent='Изменить');b.closest('dialog').close();toast('Ответственный: '+b.textContent)});
addEventListener('click',e=>{const b=e.target.closest('[data-ed]');if(!b)return;const i=document.createElement('input');i.className='edi';i.setAttribute('aria-label',b.textContent);b.replaceWith(i);i.focus();let done;const end=()=>{if(done)return;done=1;const v=i.value.trim();if(v){const t=document.createElement('span');t.textContent=v;i.replaceWith(t);toast('Сохранено')}else i.replaceWith(b)};i.addEventListener('blur',end);i.addEventListener('keydown',x=>{if(x.key=='Enter'){x.preventDefault();end()}})});

})();
