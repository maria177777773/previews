(function(){var v=(new URLSearchParams(location.search).get('sost')||'b').toLowerCase();document.documentElement.setAttribute('data-sost','abc'.indexOf(v)<0?'b':v);})();
/* shell.js: поведение оболочки проката v4 */
(function(){
var ROOT='/previews/prokat-v5-2026-12-01/',SITE='/previews/prokat-sajt/',KEY='prokat-smeta';
/* Контакты берутся из shared/kontakty.js (window.PROKAT_KONTAKT, собирается шагом t_okno_kontakty.py из pr/tools/kontakty.json). Запасное значение только на случай, если файл не загрузился. */
var KON=window.PROKAT_KONTAKT||{tel_text:'',tel_href:'',tg:'https://telegram.me/irek_stn'},PHONE=KON.tel_text;if(!PHONE)document.documentElement.classList.add('no-tel');
window.PROKAT_KONTAKT=KON;
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var fmt=function(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')};
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
/* ---------- переключатели вариантов (?v3=, ?v14=, ?clean=1) ---------- */
(function(){var q=new URLSearchParams(location.search),h=document.documentElement;
 if(q.get('clean')==='1')h.classList.add('clean');
 function apply(){['v3','v14'].forEach(function(k){var ok='abc',d=ok[0],v=(q.get(k)||d).toLowerCase();if(v.length!==1||ok.indexOf(v)<0)v=d;h.setAttribute('data-'+k,v);
  $$('.vbar [data-k="'+k+'"]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.v===v)});});}
 apply();
 $$('.vbar [data-k]').forEach(function(b){b.addEventListener('click',function(){q.set(b.dataset.k,b.dataset.v);try{history.replaceState(null,'','?'+q.toString())}catch(e){}apply();var tg={cov:'#katalog'}[b.dataset.k],el=tg&&document.querySelector(tg);if(el){var o=0;$$('.vbar,header.top').forEach(function(x){var r=x.getBoundingClientRect();if(getComputedStyle(x).position.match(/fixed|sticky/))o+=r.height});window.scrollTo({top:el.getBoundingClientRect().top+scrollY-o-12,behavior:'smooth'});var H=document.documentElement;H.classList.add('vb-jump');setTimeout(function(){document.addEventListener('mousemove',function f(){H.classList.remove('vb-jump');document.removeEventListener('mousemove',f)})},900);el.style.transition='box-shadow .3s';el.style.boxShadow='0 0 0 4px #e9a51f';setTimeout(function(){el.style.boxShadow=''},1600);}});});
})();
/* ---------- меню ---------- */
var nav=$('#nav'),burger=$('#burger');
if(burger){burger.addEventListener('click',function(){var o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o);});}
$$('.mn>li.has-dd').forEach(function(li){var b=$('.dd-b',li);b.addEventListener('click',function(e){e.stopPropagation();var o=!li.classList.contains('open');$$('.mn>li.open').forEach(function(x){x.classList.remove('open');$('.dd-b',x).setAttribute('aria-expanded',false)});if(o){li.classList.add('open');b.setAttribute('aria-expanded',true)}});});
document.addEventListener('click',function(e){if(!e.target.closest('.mn')){$$('.mn>li.open').forEach(function(x){x.classList.remove('open');$('.dd-b',x).setAttribute('aria-expanded',false)});}
 if(nav&&nav.classList.contains('open')&&e.target.closest('.nav a')){nav.classList.remove('open');burger.setAttribute('aria-expanded',false);}});
var gl=$('#garland');if(gl)gl.innerHTML='<i></i>'.repeat(64);
/* ---------- маска телефона: весь шаблон «+7 (___) ___-__-__» виден сразу, цифры встают на места (правило 61.3) ---------- */
var TPL='+7 (___) ___-__-__';
function maskInit(inp){var prev='';
 function digs(v){var d=v.replace(/\D/g,'');if(/^\s*\+7/.test(v))d=d.slice(1);else if(d.length>=11&&/^[78]/.test(d))d=d.slice(1);else if(d.length===11)d=d.slice(1);return d.slice(0,10);}
 function draw(d){var s='',k=0;for(var i=0;i<TPL.length;i++){var c=TPL[i];if(c==='_'){s+=k<d.length?d[k]:'_';k++;}else s+=c;}inp.value=s;
  var pos=s.indexOf('_');if(pos<0)pos=s.length;try{if(document.activeElement===inp)inp.setSelectionRange(pos,pos)}catch(_){}}
 function mask(e){var d=digs(inp.value);
  if(!prev&&e&&e.inputType==='insertText'&&(d==='8'||d==='7')){draw('');return;}
  if(e&&e.inputType&&e.inputType.indexOf('delete')===0&&d===prev&&d.length)d=d.slice(0,-1);
  prev=d;draw(d);}
 inp.addEventListener('input',mask);
 inp.addEventListener('paste',function(e){var t=(e.clipboardData||window.clipboardData);if(!t)return;var v=t.getData('text');if(!v)return;e.preventDefault();
  var d=v.replace(/\D/g,'');if(d.length>=11&&/^[78]/.test(d))d=d.slice(1);d=(d.length>=10?d:prev+d).slice(0,10);prev=d;draw(d);});
 inp.addEventListener('focus',function(){draw(prev);});
 inp.addEventListener('click',function(){var pos=inp.value.indexOf('_');if(pos>=0)try{inp.setSelectionRange(pos,pos)}catch(_){}});
 inp.addEventListener('blur',function(){if(!prev){inp.value='';}});
 if(inp.value){prev=digs(inp.value);draw(prev);}
 inp.digits=function(){return prev.length};}
$$('input[data-tel]').forEach(maskInit);
/* ---------- формы заявок (в превью без отправки) ---------- */
$$('form[data-lead]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();
 var t=$('input[data-tel]',f),m=$('.fmsg',f),n=$('input[data-name]',f);
 var sv=window.ProkatSvyaz&&$('.svz-sp',f);
 if(sv){var se=ProkatSvyaz.err(f);if(se){if(m)m.textContent=se;return;}if(!f.classList.contains('nb-f'))ProkatSvyaz.lead(f);}
 else if(t&&t.digits()<10){t.focus({preventScroll:true});if(m)m.textContent='Введите телефон полностью';return;}
 var dk=f.dataset.ok||'Спасибо, заявка принята. Перезвоним в течение 15 минут.';
 if(m)m.textContent=sv?ProkatSvyaz.ok(f,dk):dk;
 var b=$('button[type=submit]',f);if(b){b.textContent='Принято';b.disabled=true;}});});
/* ---------- Max: копирует номер ---------- */
document.addEventListener('click',function(e){var b=e.target.closest('[data-max]');if(!b)return;
 if(PHONE)try{navigator.clipboard.writeText(PHONE).catch(function(){})}catch(_){}
 var box=b.closest('.msgs')||b.parentNode,n=box.nextElementSibling;
 if(!n||!n.classList.contains('max-note')){n=document.createElement('p');n.className='max-note';n.setAttribute('role','status');box.parentNode.insertBefore(n,box.nextSibling);}
 n.textContent=PHONE?'Напишите в Max на номер '+PHONE+' (номер скопирован)':'Напишите нам в Max';});
/* ---------- поиск ---------- */
var stem=function(w){w=w.toLowerCase().replace(/ё/g,'е');if(/ер$/.test(w)&&w.length>4)w=w.slice(0,-2)+'р';if(w.length>4)w=w.replace(/[аяыиеуюоьй]$/,'');return w;};
var IDX=null,loading=null;
function load(){if(IDX)return Promise.resolve(IDX);return loading||(loading=fetch(ROOT+'shared/data/search.json').then(function(r){return r.json()}).then(function(a){IDX=a.map(function(r){return {n:r[0],p:r[1],g:r[2],s:r[3]||'',w:r[0].toLowerCase().replace(/ё/g,'е').split(/[^a-zа-я0-9]+/).filter(Boolean).map(stem)}});return IDX;}));}
function find(q){var t=q.toLowerCase().split(/[^a-zа-яё0-9]+/).filter(Boolean).map(stem);if(!t.length)return[];var r=[];
 IDX.forEach(function(it){var s=0;for(var k=0;k<t.length;k++){var x=t[k],b=0;for(var i=0;i<it.w.length;i++){var w=it.w[i];if(w===x)b=Math.max(b,4);else if(w.indexOf(x)===0)b=Math.max(b,i===0?3:2);else if(x.length>=4&&w.indexOf(x)>0)b=Math.max(b,1);}if(!b){s=0;break;}s+=b;}if(s)r.push([s,it]);});
 r.sort(function(a,b){return b[0]-a[0]||a[1].p-b[1].p});return r.slice(0,8).map(function(x){return x[1]});}
var NONE='<div class="sg-none"><b>Не нашли? Подберём за вас</b><p>'+(PHONE?'Напишите или позвоните':'Напишите')+', менеджер найдёт нужное и назовёт цену.</p><div class="msgs"><a class="btn btn-msg" href="'+KON.tg+'" target="_blank" rel="noopener">Telegram</a><button class="btn btn-msg" type="button" data-max>Max</button>'+(PHONE?'<a class="btn btn-msg" href="'+KON.tel_href+'">'+PHONE+'</a>':'')+'</div></div>';
function bindSearch(f){var inp=$('input',f),box=$('.sug',f),cur=-1,list=[];
 function close(){box.hidden=true;cur=-1;}
 function render(){var q=inp.value.trim();if(q.length<2){close();return;}
  load().then(function(){list=find(q);box.innerHTML=list.length?list.map(function(it){return '<a class="sg" href="'+(it.g.charAt(0)==='/'?it.g:SITE+it.g)+'"><b>'+esc(it.n)+'</b><i>от '+fmt(it.p)+' ₽</i><span>'+esc(it.s)+'</span></a>'}).join(''):NONE;box.hidden=false;cur=-1;});}
 inp.addEventListener('input',render);inp.addEventListener('focus',function(){load();if(inp.value.trim().length>=2)render();});
 inp.addEventListener('keydown',function(e){var a=$$('.sg',box);
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){if(!a.length)return;e.preventDefault();cur=(cur+(e.key==='ArrowDown'?1:-1)+a.length)%a.length;a.forEach(function(x,i){x.classList.toggle('on',i===cur)});}
  else if(e.key==='Enter'){e.preventDefault();var t=a[cur>=0?cur:0];if(t)location.href=t.href;}else if(e.key==='Escape')close();});
 document.addEventListener('click',function(e){if(!f.contains(e.target))close();});}
$$('[data-srch]').forEach(bindSearch);
/* ---------- корзина (localStorage prokat-smeta: [{id,name,price,qty}]) ---------- */
var cart=$('#cart'),pan=$('#cartPan');
function getC(){var a=[];try{a=JSON.parse(localStorage.getItem(KEY)||'[]')}catch(_){}return Array.isArray(a)?a:[];}
function setC(a){try{localStorage.setItem(KEY,JSON.stringify(a))}catch(_){}drawCart();}
function addC(items){var a=getC();items.forEach(function(it){var x=a.find(function(r){return r.id===it.id});if(x)x.qty+=it.qty;else a.push({id:it.id,name:it.name,price:it.price,qty:it.qty});});setC(a);}
function drawCart(){if(!cart)return;var a=getC(),n=a.reduce(function(s,r){return s+r.qty},0);
 cart.hidden=false;$('.cart-n',cart).textContent=a.length;cart.setAttribute('aria-label','Корзина: позиций '+a.length);
 var e0=!a.length,cs=$('.cart-sum',pan),gs=$('[data-getsmeta]',pan),cf=$('.cart-f',pan),cn=$('.cart-note',pan);if(cs)cs.hidden=e0;if(gs)gs.hidden=e0||(cf&&!cf.hidden);if(cn)cn.hidden=e0;if(cf&&e0)cf.hidden=true;
 var sum=a.reduce(function(s,r){return s+r.qty*r.price},0);
 $('.cl',pan).innerHTML=a.map(function(r,i){return '<li><span>'+esc(r.name)+'<small>'+r.qty+' шт × '+fmt(r.price)+' ₽</small></span><b>'+fmt(r.qty*r.price)+' ₽</b><button class="rm" type="button" data-rm="'+i+'" aria-label="Убрать позицию">×</button></li>'}).join('')||'<li class="cl-empty">Корзина пока пустая. Добавьте позиции из каталога или готовый набор.</li>';
 $('.cart-sum b',pan).textContent=fmt(sum)+' ₽';}
if(cart){drawCart();
 cart.addEventListener('click',function(e){e.stopPropagation();var o=pan.hidden;pan.hidden=!o;cart.setAttribute('aria-expanded',o);});
 pan.addEventListener('click',function(e){e.stopPropagation();var r=e.target.closest('[data-rm]');if(r){var a=getC();a.splice(+r.dataset.rm,1);setC(a);return;}
  if(e.target.closest('[data-getsmeta]')){var f=$('.cart-f',pan);f.hidden=false;e.target.closest('[data-getsmeta]').hidden=true;}});
 document.addEventListener('click',function(e){if(!e.target.closest('.cartw')){pan.hidden=true;cart.setAttribute('aria-expanded',false);}});
 window.addEventListener('storage',drawCart);}
/* ---------- наборы ---------- */
document.addEventListener('click',function(e){
 var m=e.target.closest('.sc-more');if(m){var c=m.closest('.sc,.nb'),o=c.classList.toggle('open');m.setAttribute('aria-expanded',o);$('span',m).textContent=o?'Свернуть':'Подробнее';return;}
 var mb=e.target.closest('.more-b');if(mb){var l=$(mb.dataset.target),o2=l.classList.toggle('all');mb.setAttribute('aria-expanded',o2);$('span',mb).textContent=o2?'Свернуть':'Ещё наборы';return;}
 var dt=e.target.closest('.sc-date');if(dt){var df=$('.sc-df',dt.closest('.sc'));df.classList.toggle('show');dt.setAttribute('aria-expanded',df.classList.contains('show'));
  var di=$('input[aria-label="Дата мероприятия"]',df);try{var g=JSON.parse(localStorage.getItem('prokat-gd')||'{}');if(g.d&&!di.value){di.type='date';di.value=g.d}}catch(_){}return;}
 var bb=e.target.closest('.bud-b');if(bb){var f=$('#'+bb.getAttribute('aria-controls')),o3=f.hidden;f.hidden=!o3;bb.setAttribute('aria-expanded',o3);return;}
});
/* ---------- гости и даты ---------- */
$$('form[data-gd]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();
 var g=$('select',f).value,d=$('input[aria-label="Дата мероприятия"]',f).value,gt=$('select',f).selectedOptions[0].text;
 try{localStorage.setItem('prokat-gd',JSON.stringify({g:g,d:d}))}catch(_){}
 var s=$('.gd-msg',f.closest('.gd'));var dd=d?d.split('-').reverse().join('.'):'дата не указана';s.textContent='Запомнили: '+gt+', '+dd+'. Наборы подберём под эти данные.';});});
var gdp=$('#gdPill');if(gdp){gdp.addEventListener('click',function(){var o=gdp.closest('.gd-c').classList.toggle('open');gdp.setAttribute('aria-expanded',o);});}
/* ---------- попап позиции ---------- */
var bg=$('#pbg'),ITEMS=window.PROKAT_ITEMS||{};
if(bg){var w=$('.pw',bg),last=null,cur=null;
 var ci=0,show=function(i){var n=cur.photos.length;if(!n)return;ci=(i+n)%n;$('.pm img',bg).src=cur.photos[ci];$('.pm img',bg).alt=cur.name+(n>1?', фото '+(ci+1):'');$$('.pt button',bg).forEach(function(b,k){b.setAttribute('aria-current',k===ci)});var c=$('.pm-n',bg);if(c)c.textContent=n>1?(ci+1)+' / '+n:'';$$('.pm-a',bg).forEach(function(a){a.hidden=n<2});};
 (function(){var pm=$('.pm',bg);if(!pm||$('.pm-a',pm))return;pm.insertAdjacentHTML('beforeend','<button class="pm-a pm-prev" type="button" aria-label="Предыдущее фото">‹</button><button class="pm-a pm-next" type="button" aria-label="Следующее фото">›</button><span class="pm-n" aria-live="polite"></span>');
  $('.pm-prev',pm).onclick=function(){show(ci-1)};$('.pm-next',pm).onclick=function(){show(ci+1)};
  var x0=null;pm.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});pm.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>40)show(ci+(dx<0?1:-1));},{passive:true});})();
 var open=function(k,from){cur=ITEMS[k];if(!cur)return;last=from;
  $('#pTitle').textContent=cur.name;var uu=cur.u&&cur.u!=='сутки'?cur.u:'';$('#pCost').innerHTML='от '+fmt(cur.price)+' ₽<small>'+(uu?'за '+uu:'за сутки, без доставки и монтажа')+'</small>';
  $('#pWhat').textContent=cur.what;var sp=$('#pSpec');sp.hidden=!cur.spec;$('dd',sp).textContent=cur.spec||'';var pg=$('#pGrp');if(pg){pg.hidden=!cur.grp;$('dd',pg).textContent=cur.grp||'';}var pq=$('#pQty'),q=from&&from.dataset&&+from.dataset.q;if(pq){pq.hidden=!q;$('dd',pq).textContent=q?q+' шт, '+fmt(q*cur.price)+' ₽ за '+(uu||'сутки'):'';}
  $('.pt',bg).innerHTML=cur.photos.length>1?cur.photos.map(function(p,i){return '<button type="button" aria-label="Фото '+(i+1)+'"><img src="'+p+'" alt=""></button>'}).join(''):'';
  $$('.pt button',bg).forEach(function(b,i){b.onclick=function(){show(i)}});
  $('#pAll').href=cur.sec||(ROOT+'katalog/');$('#pAdd').textContent='В корзину';$('#pAdd').disabled=false;$('#pMsg').textContent='';
  show(0);bg.hidden=false;document.body.style.overflow='hidden';$('.px',bg).focus({preventScroll:true});};
 var close=function(){bg.hidden=true;document.body.style.overflow='';if(last)last.focus({preventScroll:true});};
 document.addEventListener('click',function(e){var b=e.target.closest('[data-item]');if(b){e.preventDefault();open(b.dataset.item,b);return;}if(e.target===bg||e.target.closest('.px'))close();});
 document.addEventListener('keydown',function(e){if(bg.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowRight')show(ci+1);if(e.key==='ArrowLeft')show(ci-1);
  if(e.key==='Tab'){var f=$$('button,a[href]',w).filter(function(x){return !x.disabled&&x.offsetParent});var i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus();}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus();}}});
 var q0=new URLSearchParams(location.search);if(q0.get('nabor')==='1'){var c0=$('.sc,.nb');if(c0){var m0=$('.sc-more',c0);if(m0)m0.click();setTimeout(function(){var hd=$('header'),y=c0.getBoundingClientRect().top+scrollY-((hd?hd.getBoundingClientRect().height:70)+16);scrollTo(0,Math.max(0,y));},350);}}if(q0.get('item')){var b0=$('[data-item="'+q0.get('item')+'"]');setTimeout(function(){open(q0.get('item'),b0)},300);}
 $('#pAdd').onclick=function(){addC([{id:cur.id,name:cur.name,price:cur.price,qty:1}]);this.textContent='В корзине';$('#pMsg').textContent='Позиция в корзине. Корзина сверху справа.';};}
/* ---------- подвал на мобильной: разделы свёрнуты ---------- */
if(window.matchMedia('(max-width:760px)').matches)$$('.f-cols details').forEach(function(d){d.open=false});
/* ---------- FAQ: открыт один вопрос ---------- */
$$('.faq-col details').forEach(function(d){d.addEventListener('toggle',function(){if(d.open)$$('.faq-col details').forEach(function(x){if(x!==d)x.open=false});});});
/* ---------- бейджи «через N недель» ---------- */
var DAY=864e5,now=new Date(),today=new Date(now.getFullYear(),now.getMonth(),now.getDate());
var pl=function(n,a,b,c){var m=n%10,h=n%100;return m===1&&h!==11?a:(m>=2&&m<=4&&(h<12||h>14))?b:c};
var pd=function(s){var a=s.split('-');return new Date(+a[0],+a[1]-1,+a[2])};
function left(s,f){if(s<=today&&f>=today)return 'сезон уже идёт';var n=Math.round((s-today)/DAY);if(n<=0)return null;if(n===1)return 'завтра';
 if(n<=6)return 'через '+n+' '+pl(n,'день','дня','дней');if(n<=10)return 'через неделю';if(n<=13)return 'через '+n+' '+pl(n,'день','дня','дней');
 if(n<35){var k=Math.round(n/7);return 'через '+k+' '+pl(k,'неделю','недели','недель');}
 var m=Math.round(n/30.4);if(m<=1)return 'через месяц';if(m>=12)return 'через год';return 'через '+m+' '+pl(m,'месяц','месяца','месяцев');}
$$('[data-s]').forEach(function(el){var t=left(pd(el.dataset.s),pd(el.dataset.f||el.dataset.s));if(t)el.textContent=t;});
window.ProkatShell={cart:{get:getC,add:addC},ctx:function(){try{return JSON.parse(localStorage.getItem('prokat-gd')||'{}')}catch(_){return {}}}};
})();

(function(){var b=document.querySelector('.mbar');if(!b)return;function t(){b.classList.toggle('on',scrollY>innerHeight*.8)}addEventListener('scroll',t,{passive:true});t()})();
/* ===== P6: форма v2, «Заказать набор», полоса акций ===== */
(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var fmt=function(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')};
window.P6LEADS=window.P6LEADS||[];
function check(f){var t=$('input[data-tel]',f),m=$('.fmsg',f),a=$('input[data-agree]',f);
 if(window.ProkatSvyaz&&$('.svz-sp',f)){var se=ProkatSvyaz.err(f);if(se){m.textContent=se;return false;}return true;}
 if(t&&t.digits&&t.digits()<10){t.focus({preventScroll:true});m.textContent='Введите телефон полностью';return false;}
 if(a&&!a.checked){m.textContent='Отметьте согласие на обработку данных';return false;}return true;}
function data(f){if(window.ProkatSvyaz&&$('.svz-sp',f))return ProkatSvyaz.data(f);var o={};$$('input,select,textarea',f).forEach(function(i){if(i.type==='radio'){if(i.checked)o.sposob=i.value;}else if(i.type==='checkbox'){o.agree=i.checked}else if(i.dataset.tel!==undefined){o.tel=i.value}else if(i.dataset.name!==undefined){o.name=i.value}else if(i.name){o[i.name]=i.value}else if(i.type==='date'){o.date=i.value}});return o;}
/* форма консультации v2 (в превью без отправки) */
$$('form[data-lead2]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();if(!check(f))return;
 var o=data(f);window.P6LEADS.push(o);var m=$('.fmsg',f);m.textContent=(window.ProkatSvyaz&&$('.svz-sp',f)?ProkatSvyaz.ok(f,f.dataset.ok):f.dataset.ok)+(o.akciya?' Акция: '+o.akciya+'.':'');
 var b=$('button[type=submit]',f);b.textContent='Принято';b.disabled=true;});});
/* акция в заявку (страница акций) */
document.addEventListener('click',function(e){var a=e.target.closest('[data-akciya]');if(!a)return;var f=$('form[data-lead2]');if(!f)return;
 var h=$('input[name=akciya]',f);if(h)h.value=a.dataset.akciya;$$('[data-akciya]').forEach(function(x){x.setAttribute('aria-pressed',x===a)});});
/* окно «Заказать набор» */
var bg=$('#obg');
if(bg){var last=null,fo=$('form[data-order]',bg);
 var open=function(b){last=b;var n=b.dataset.set,s=+b.dataset.sum||0;$('#oTitle').textContent=n;$('#oSum').textContent=s?fmt(s)+' ₽ за сутки, доставку и монтаж посчитает менеджер':'';
  $('input[name=nabor]',fo).value=n;$('.fmsg',fo).textContent='';var go=$('.o-go',fo);go.disabled=false;go.textContent='Отправить заявку';
  /* n09-svyaz: в окне набора даты нет */
  bg.hidden=false;document.body.style.overflow='hidden';$('#oName').focus({preventScroll:true});};
 var close=function(){bg.hidden=true;document.body.style.overflow='';if(last)last.focus({preventScroll:true});};
 document.addEventListener('click',function(e){var b=e.target.closest('.sc-order');if(b){e.preventDefault();open(b);return;}if(e.target===bg||e.target.closest('#obg .px'))close();});
 document.addEventListener('keydown',function(e){if(!bg.hidden&&e.key==='Escape')close();});
 fo.addEventListener('submit',function(e){e.preventDefault();if(!check(fo))return;var o=data(fo);window.P6LEADS.push(o);
  var ms='Спасибо, заявка на набор «'+o.nabor+'» принята. Перезвоним в рабочее время.';$('.fmsg',fo).textContent=window.ProkatSvyaz?ProkatSvyaz.ok(fo,ms):ms;var go=$('.o-go',fo);go.textContent='Принято';go.disabled=true;});}
/* главная: при «Подробнее» карточки ряда держат высоту, кнопки не прыгают */
document.addEventListener('click',function(e){var m=e.target.closest('.nb .sc-more');if(!m)return;var c=m.closest('.nb'),g=c.closest('.nbg')||document;
 if(!c.classList.contains('open')){if(!$('.nb.open',g)){$$('.nb-a',g).forEach(function(x){x.style.minHeight=x.getBoundingClientRect().height+'px'});if(g.classList)g.classList.add('nb-pin');}}
 else if($$('.nb.open',g).length===1){$$('.nb-a',g).forEach(function(x){x.style.minHeight=''});if(g.classList)g.classList.remove('nb-pin');}},true);
/* полоса акций убрана 01.12 по слову Маши */
})();
/* ===== P6 конец */
/* n08k1:start */
/* n08k1: «Связаться» в окне, номер копируется на компьютере */
(function(){var PH=(window.PROKAT_KONTAKT||{}).tel_text,fine=window.matchMedia&&matchMedia('(hover:hover) and (pointer:fine)').matches;
function note(box,txt){var n=box.nextElementSibling;if(!n||!n.classList.contains('max-note')){n=document.createElement('p');n.className='max-note';n.setAttribute('role','status');box.parentNode.insertBefore(n,box.nextSibling);}n.textContent=txt;}
document.addEventListener('click',function(e){var s=e.target.closest('[data-svz]');if(s){var b=s.closest('.pb'),x=b&&b.parentNode.querySelector('.svz-box');if(x){x.hidden=!x.hidden;s.setAttribute('aria-expanded',!x.hidden);}return;}
 var t=e.target.closest('[data-tel-copy]');if(t&&fine&&PH){e.preventDefault();try{navigator.clipboard.writeText(PH).catch(function(){})}catch(_){}note(t.closest('.msgs')||t.parentNode,'Номер '+PH+' скопирован. Позвоните с телефона, ответим сразу.');}});
var bg=document.getElementById('pbg');if(bg){new MutationObserver(function(){if(!bg.hidden)return;var x=bg.querySelector('.svz-box');if(!x)return;x.hidden=true;var s=bg.querySelector('[data-svz]');if(s)s.setAttribute('aria-expanded','false');var n=x.nextElementSibling;if(n&&n.classList.contains('max-note'))n.remove();}).observe(bg,{attributes:true,attributeFilter:['hidden']});}
})();
/* n08k1:end */

(function(){var st=document.createElement('style');st.id='vb-jump-css';st.textContent='html.vb-jump .has-dd:hover>.dd{display:none!important}.vbar{position:fixed!important;left:0;right:0;bottom:0;top:auto!important;z-index:200;box-shadow:0 -4px 16px rgba(0,0,0,.25)}body:has(.vbar){padding-bottom:72px}';document.head.appendChild(st)})();
