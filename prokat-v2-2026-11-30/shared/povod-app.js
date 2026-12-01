/* Прокат Столица, v2: каталог, фильтр, попап, смета-калькулятор, поиск, формы. Работает на window.PS_ITEMS / PS_RAZDELY. */
(function(){
'use strict';
var ROOT='/previews/prokat-v2-2026-11-30/',SITE='/previews/prokat-sajt/',PHONE='+7 991 150-10-01',TEL='+79911501001';
var akP=function(it){var u=ROOT+'akcii/';if(it.razdel==='shatry'&&it.id!=='46206ced')return '<a class="ak-pl" href="'+u+'">Мебель −20% к шатру</a>';if(it.razdel==='mebel')return '<a class="ak-pl" href="'+u+'">−20% при аренде шатра</a>';return '';};
var CATN={shatry:'Шатры и тенты',fotozony:'Фотозоны',fotobudki:'Фотобудки',stseny:'Сцены',ekrany:'Экраны',zvuk:'Звук',svet:'Свет',mebel:'Мебель',stoly:'Столы',stulya:'Стулья',dekor:'Декор',elki:'Ёлки',attrakciony:'Аттракционы',kejtering:'Кейтеринг',tekstil:'Текстиль',posuda:'Посуда',tendery:'Тендеры',prazdniki:'Праздники'};
var $=function(s,r){return (r||document).querySelector(s);},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
var fmt=function(n){return String(Math.round(+n||0)).replace(/\B(?=(\d{3})+(?!\d))/g,' ');};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
var IC={
 m:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/></svg>',
 p:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14M12 5v14"/></svg>',
 x:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
 l:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg>',
 r:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>'
};
var ITEMS=(window.PS_ITEMS||[]).filter(function(i){return !i.hidden;});
ITEMS=ITEMS.filter(function(i){return i.foto&&i.foto.length>1;}).concat(ITEMS.filter(function(i){return !(i.foto&&i.foto.length>1);}));
var RAZ=window.PS_RAZDELY||[];
var BY={};ITEMS.forEach(function(i){BY[i.id]=i;});
var norm=function(id){return String(id).replace(/^ps-/,'');};
var RN={};RAZ.forEach(function(r){RN[r.key]=r.name;});

/* ---------- хранилище сметы ---------- */
var KEY='prokat-smeta',OKEY='prokat-smeta-opt';
function rj(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v;}catch(e){return d;}}
function wj(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
var store={
 get:function(){var a=rj(KEY,[]);if(!Array.isArray(a))a=[];return a.filter(function(r){return r&&r.id!=null;}).map(function(r){return {id:String(r.id),name:String(r.name||''),price:+r.price||0,qty:Math.max(1,Math.floor(+r.qty||1))};});},
 opt:function(){var o=rj(OKEY,{});if(!o||typeof o!=='object')o={};return {dni:Math.max(1,Math.min(30,Math.floor(+o.dni||1))),gosti:o.gosti==null?50:Math.max(0,Math.min(5000,Math.floor(+o.gosti||0))),data:o.data||'',povod:o.povod||''};},
 setOpt:function(p){var o=store.opt();for(var k in p)o[k]=p[k];wj(OKEY,o);notify();},
 qty:function(id){var n=norm(id),r=store.get().filter(function(x){return norm(x.id)===n;})[0];return r?r.qty:0;},
 set:function(id,q){var n=norm(id),a=store.get().filter(function(x){return norm(x.id)!==n;}),it=BY[n];q=Math.floor(q);
  if(q>0){var old=store.get().filter(function(x){return norm(x.id)===n;})[0];a.push({id:old?old.id:'ps-'+n,name:it?it.name:(old?old.name:''),price:it?it.price:(old?old.price:0),qty:Math.min(q,999)});}
  wj(KEY,a);notify();},
 add:function(id,q){store.set(id,store.qty(id)+(q||1));},
 count:function(){return store.get().reduce(function(s,r){return s+r.qty;},0);},
 sum:function(){return store.get().reduce(function(s,r){return s+r.price*r.qty;},0);},
 total:function(){return store.sum()*store.opt().dni;}
};
function notify(){
 var n=store.count();
 $$('[data-smeta-count]').forEach(function(e){e.textContent=n;e.hidden=!n;});
 document.dispatchEvent(new CustomEvent('ps:change'));
}
window.addEventListener('storage',function(e){if(e.key===KEY||e.key===OKEY)notify();});

/* ---------- высота шапки ---------- */
function setHH(){var h=$('.top');document.documentElement.style.setProperty('--hh',(h?h.offsetHeight:90)+'px');}
setHH();window.addEventListener('resize',setHH);window.addEventListener('load',setHH);

/* ---------- меню, гирлянда ---------- */
(function(){
 var bg=$('#burger'),nav=$('#nav');
 if(bg&&nav){bg.addEventListener('click',function(){var o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o);});
  nav.addEventListener('click',function(e){if(e.target.closest('a')){nav.classList.remove('open');bg.setAttribute('aria-expanded','false');}});}
 var g=$('#garland');if(g)g.innerHTML=new Array(65).join('<i></i>');
})();

/* ---------- тост и Max ---------- */
var toastT=0;
function toast(t){var e=$('.toast');if(!e){e=document.createElement('div');e.className='toast';e.setAttribute('role','status');document.body.appendChild(e);}
 e.textContent=t;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(function(){e.classList.remove('on');},5000);}
document.addEventListener('click',function(e){var b=e.target.closest('[data-max]');if(!b)return;e.preventDefault();
 try{if(navigator.clipboard)navigator.clipboard.writeText(TEL).catch(function(){});}catch(_){}
 toast('Напишите в Max на номер '+PHONE);});

/* ---------- маска телефона и формы ---------- */
function mask(el,ev){var d=el.value.replace(/\D/g,'');if(d[0]==='7'||d[0]==='8')d=d.slice(1);d=d.slice(0,10);
 var prev=el.dataset.prev||'';if(ev&&ev.inputType&&ev.inputType.indexOf('delete')===0&&d===prev)d=d.slice(0,-1);
 el.dataset.prev=d;var s='';if(d.length){s='+7 ('+d.slice(0,3);if(d.length>=3)s+=') ';if(d.length>3)s+=d.slice(3,6);if(d.length>6)s+='-'+d.slice(6,8);if(d.length>8)s+='-'+d.slice(8,10);}
 el.value=s;}
document.addEventListener('input',function(e){if(e.target.matches&&e.target.matches('input[type=tel]'))mask(e.target,e);});
document.addEventListener('focusin',function(e){var t=e.target;if(t.matches&&t.matches('input[type=tel]')&&!t.value)t.value='+7 (';});
document.addEventListener('focusout',function(e){var t=e.target;if(t.matches&&t.matches('input[type=tel]')&&(t.value==='+7 ('||t.value==='+7')){t.value='';t.dataset.prev='';}});
document.addEventListener('submit',function(e){var f=e.target;if(!f.matches||!f.matches('form[data-form]'))return;e.preventDefault();
 var tel=$('input[type=tel]',f),ag=$('input[name=agree]',f),nm=$('input[name=name]',f),bad=null;
 if(nm&&nm.required&&!nm.value.trim())bad=nm;
 if(!bad&&tel&&tel.value.replace(/\D/g,'').length<11)bad=tel;
 if(!bad&&ag&&!ag.checked)bad=ag;
 $$('[aria-invalid]',f).forEach(function(x){x.removeAttribute('aria-invalid');});
 if(bad){bad.setAttribute('aria-invalid','true');bad.focus();var er=$('.f-err',f);if(er)er.textContent=bad===tel?'Укажите телефон полностью':bad===ag?'Нужно согласие на обработку данных':'Укажите имя';return;}
 var er2=$('.f-err',f);if(er2)er2.textContent='';
 if(f.id==='callForm'){var b=$('button',f);if(b)b.textContent='Принято';}
 else{f.innerHTML='<p class="f-ok" role="status">Принято, перезвоним</p>';}
});

/* ---------- FAQ: открыта одна ---------- */
document.addEventListener('toggle',function(e){var d=e.target;if(!d.matches||!d.matches('.faq details')||!d.open)return;
 $$('.faq details[open]',d.closest('.faq')).forEach(function(x){if(x!==d)x.open=false;});},true);

/* ---------- поиск в шапке ---------- */
(function(){
 var stem=function(w){w=w.toLowerCase().replace(/ё/g,'е');if(/ер$/.test(w)&&w.length>4)w=w.slice(0,-2)+'р';if(w.length>4)w=w.replace(/[аяыиеуюоьй]$/,'');return w;};
 var IDX=null,loading=null;
 function load(){if(IDX)return Promise.resolve(IDX);return loading||(loading=fetch(ROOT+'shared/data/search.json').then(function(r){return r.json();}).then(function(a){IDX=a.map(function(r){return {n:r[0],p:r[1],g:r[2],w:r[0].toLowerCase().replace(/ё/g,'е').split(/[^a-zа-я0-9]+/).filter(Boolean).map(stem)};});return IDX;}));}
 function find(q){var t=q.toLowerCase().split(/[^a-zа-яё0-9]+/).filter(Boolean).map(stem);if(!t.length)return [];var r=[];
  IDX.forEach(function(it){var s=0;for(var k=0;k<t.length;k++){var x=t[k],b=0;for(var i=0;i<it.w.length;i++){var w=it.w[i];if(w===x)b=Math.max(b,4);else if(w.indexOf(x)===0)b=Math.max(b,i===0?3:2);else if(x.length>=4&&w.indexOf(x)>0)b=Math.max(b,1);}if(!b){s=0;break;}s+=b;}if(s)r.push([s,it]);});
  r.sort(function(a,b){return b[0]-a[0]||a[1].p-b[1].p;});return r.slice(0,8).map(function(x){return x[1];});}
 function bind(f){var inp=$('input',f),box=$('.sug',f);if(!inp||!box)return;var cur=-1;
  var close=function(){box.hidden=true;cur=-1;};
  var render=function(){var q=inp.value.trim();if(q.length<2){close();return;}
   load().then(function(){var list=find(q);
    box.innerHTML=list.length?list.map(function(it){return '<a class="sg" href="'+SITE+it.g+'"><b>'+esc(it.n)+'</b><i>от '+fmt(it.p)+' ₽</i><span>'+esc(CATN[it.g.split('/')[0]]||'')+'</span></a>';}).join(''):'<p class="sg-none">Такого в списке нет. <a href="tel:'+TEL+'">Позвоните '+PHONE+'</a>, менеджер подберёт.</p>';
    box.hidden=false;cur=-1;}).catch(function(){close();});};
  inp.addEventListener('input',render);inp.addEventListener('focus',function(){load().catch(function(){});if(inp.value.trim().length>=2)render();});
  inp.addEventListener('keydown',function(e){var a=$$('.sg',box);
   if(e.key==='ArrowDown'||e.key==='ArrowUp'){if(!a.length)return;e.preventDefault();cur=(cur+(e.key==='ArrowDown'?1:-1)+a.length)%a.length;a.forEach(function(x,i){x.classList.toggle('on',i===cur);});a[cur].scrollIntoView({block:'nearest'});}
   else if(e.key==='Enter'){e.preventDefault();var t=a[cur>=0?cur:0];if(t)location.href=t.href;}
   else if(e.key==='Escape')close();});
  document.addEventListener('click',function(e){if(!f.contains(e.target))close();});}
 $$('[data-srch]').forEach(bind);
})();

/* ---------- попап позиции ---------- */
var pop=null,pit=null,pph=0,pqty=1,plast=null;
var smetaUrl=function(){return ROOT+'smeta/';};
function buildPop(){
 if(pop)return pop;
 pop=document.createElement('div');pop.className='pbg';pop.hidden=true;
 pop.innerHTML='<div class="pw" role="dialog" aria-modal="true" aria-labelledby="pTitle"><button type="button" class="px" aria-label="Закрыть">'+IC.x+'</button>'+
 '<div class="pg"><div class="pm"><img alt=""><button type="button" class="pa pa-p" aria-label="Предыдущее фото">'+IC.l+'</button><button type="button" class="pa pa-n" aria-label="Следующее фото">'+IC.r+'</button></div><div class="pt"></div></div>'+
 '<div class="pi"><div class="p-t" id="pTitle"></div><div class="p-c" id="pCost"></div><dl class="p-s" id="pSpec"><dt>Размеры и характеристики</dt><dd></dd></dl><p class="p-o" id="pOpis"></p>'+
 '<p class="p-d">Доставка и монтаж по Москве и области, стоимость посчитает менеджер.</p>'+
 '<div class="p-q"><span class="p-ql">Количество</span><div class="qty"><button type="button" data-pq="-1" aria-label="Меньше">'+IC.m+'</button><output>1</output><button type="button" data-pq="1" aria-label="Больше">'+IC.p+'</button></div></div>'+
 '<div class="p-a"><button type="button" class="btn btn-red" id="pAdd">В смету</button><a class="btn btn-line" href="tel:'+TEL+'">Позвонить</a></div><p class="p-m" id="pMsg" aria-live="polite"></p></div></div>';
 document.body.appendChild(pop);
 pop.addEventListener('click',function(e){
  if(e.target===pop||e.target.closest('.px')){closePop();return;}
  var pa=e.target.closest('.pa');if(pa){pshow(pph+(pa.classList.contains('pa-n')?1:-1));return;}
  var th=e.target.closest('.pt button');if(th){pshow($$('.pt button',pop).indexOf(th));return;}
  var q=e.target.closest('[data-pq]');if(q){pqty=Math.max(1,Math.min(99,pqty+(+q.dataset.pq)));$('.p-q output',pop).textContent=pqty;return;}
  if(e.target.closest('#pAdd')){store.add(pit.id,pqty);var n=store.qty(pit.id);$('#pAdd',pop).textContent='Добавлено';
   $('#pMsg',pop).innerHTML='В смете: '+n+' шт. <a href="'+smetaUrl()+'" data-close>Открыть смету</a>';}
  if(e.target.closest('[data-close]'))closePop();
 });
 return pop;
}
function pshow(i){var n=pit.foto.length;if(!n)return;pph=(i+n)%n;var im=$('.pm img',pop);im.src=pit.foto[pph];im.alt=pit.name;
 $$('.pt button',pop).forEach(function(b,k){b.setAttribute('aria-current',k===pph?'true':'false');});}
function openPopup(id,from){
 var it=BY[norm(id)];if(!it)return;buildPop();pit=it;plast=from||document.activeElement;pqty=1;
 $('#pTitle',pop).textContent=it.name;
 $('#pCost',pop).innerHTML='от '+fmt(it.price)+' ₽<small> за сутки, без доставки и монтажа</small>';
 var sp=$('#pSpec',pop);sp.hidden=!it.spec;$('dd',sp).textContent=(it.spec||'').replace(/\.$/,'');
 var op=$('#pOpis',pop);op.textContent=it.opis||'';op.hidden=!it.opis;
 var many=it.foto.length>1;
 $('.pt',pop).innerHTML=many?it.foto.map(function(p,i){return '<button type="button" aria-label="Фото '+(i+1)+'"><img src="'+p+'" alt=""></button>';}).join(''):'';
 $$('.pa',pop).forEach(function(b){b.hidden=!many;});
 $('.pm img',pop).hidden=!it.foto.length;
 $('.p-q output',pop).textContent='1';$('#pAdd',pop).textContent='В смету';$('#pMsg',pop).innerHTML='';
 pshow(0);pop.hidden=false;document.body.style.overflow='hidden';$('.px',pop).focus();
}
function closePop(){if(!pop||pop.hidden)return;pop.hidden=true;document.body.style.overflow='';if(plast&&plast.focus)try{plast.focus();}catch(_){}}
document.addEventListener('keydown',function(e){
 if(!pop||pop.hidden)return;
 if(e.key==='Escape'){closePop();return;}
 if(e.key==='ArrowRight')pshow(pph+1);if(e.key==='ArrowLeft')pshow(pph-1);
 if(e.key==='Tab'){var f=$$('button,a[href]',$('.pw',pop)).filter(function(x){return !x.disabled&&!x.hidden&&x.offsetParent;});if(!f.length)return;var i=f.indexOf(document.activeElement);
  if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus();}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus();}}
});

/* ---------- каталог с фильтром ---------- */
var PR=[['','Любая цена'],['0-1000','До 1 000 ₽'],['1000-5000','От 1 000 до 5 000 ₽'],['5000-20000','От 5 000 до 20 000 ₽'],['20000-','От 20 000 ₽']];
function inPr(p,k){if(!k)return true;var a=k.split('-'),lo=+a[0]||0,hi=a[1]?+a[1]:1e12;return p>=lo&&p<hi;}
function cardH(it){var q=store.qty(it.id);
 return '<div class="pc" data-id="'+it.id+'"><button type="button" class="pc-img" data-open aria-label="Открыть: '+esc(it.name)+'"><img src="'+it.foto[0]+'" alt="'+esc(it.name)+'" loading="lazy" width="400" height="300"></button><div class="pc-b"><div class="pc-n" data-open>'+esc(it.name)+'</div><div class="pc-p">от '+fmt(it.price)+' ₽<small> за сутки</small></div>'+akP(it)+'<div class="pc-act"><button type="button" class="btn btn-line pc-more" data-open>Подробнее</button><button type="button" class="btn btn-red" data-add>'+(q?'В смете: '+q:'В смету')+'</button></div></div></div>';}
function initCatalog(m){
 var step=+m.dataset.step||18,pool=ITEMS.slice(0,+m.dataset.pool||ITEMS.length);
 var st={raz:'',pr:'',shown:step};
 m.innerHTML='<div class="cat"><button type="button" class="btn btn-line cat-fbtn" aria-expanded="false" aria-controls="catF">Фильтр<span class="cat-fn" hidden></span></button><aside class="cat-f" id="catF" aria-label="Фильтр каталога"><div class="cf-top"><div class="cf-h">Фильтр</div><button type="button" class="cf-x" aria-label="Закрыть фильтр">'+IC.x+'</button></div><div class="cf-g" data-g="raz"></div><div class="cf-g" data-g="pr"></div><button type="button" class="btn btn-line cf-reset">Сбросить</button><button type="button" class="btn btn-red cf-done">Показать</button></aside><div class="cat-main"><div class="cat-bar"><div class="cat-info" aria-live="polite"></div><label class="cat-sort"><span>Сортировка</span><select data-sort><option value="">Сначала популярные</option><option value="up">Сначала дешевле</option><option value="down">Сначала дороже</option></select></label></div><div class="cat-grid"></div><div class="cat-more"><button type="button" class="btn btn-line" hidden>Показать ещё</button></div></div></div><div class="cat-ov" hidden></div>';
 var aside=$('.cat-f',m),ov=$('.cat-ov',m),fb=$('.cat-fbtn',m),grid=$('.cat-grid',m),more=$('.cat-more button',m),info=$('.cat-info',m);
 function list(r,p){return pool.filter(function(i){return (r===''||i.razdel===r)&&inPr(i.price,p);});}
 function ro(name,val,label,cnt,on){return '<label class="cf-o"><input type="radio" name="'+name+'" value="'+val+'"'+(on?' checked':'')+'><span>'+esc(label)+'</span><em>'+cnt+'</em></label>';}
 function renderF(){
  var rs=[['','Все подразделы']].concat(RAZ.filter(function(r){return pool.some(function(i){return i.razdel===r.key;});}).map(function(r){return [r.key,r.name];}));
  $('[data-g=raz]',m).innerHTML='<div class="cf-h">Подраздел</div>'+rs.map(function(r){return ro('cf-raz',r[0],r[1],list(r[0],st.pr).length,st.raz===r[0]);}).join('');
  $('[data-g=pr]',m).innerHTML='<div class="cf-h">Цена за сутки</div>'+PR.map(function(r){return ro('cf-pr',r[0],r[1],list(st.raz,r[0]).length,st.pr===r[0]);}).join('');
  var n=(st.raz?1:0)+(st.pr?1:0),b=$('.cat-fn',m);b.hidden=!n;b.textContent=n;
 }
 function renderG(){
  var l=list(st.raz,st.pr);if(st.so)l=l.slice().sort(function(x,y){return st.so==='up'?x.price-y.price:y.price-x.price;});
  info.textContent='Найдено: '+l.length;
  grid.innerHTML=l.length?l.slice(0,st.shown).map(cardH).join(''):'<div class="cat-empty"><p>По этим условиям ничего нет.</p><button type="button" class="btn btn-line" data-reset>Сбросить фильтр</button></div>';
  more.hidden=l.length<=st.shown;$('.cf-done',m).textContent='Показать: '+l.length;
 }
 function all(){renderF();renderG();}
 function drawer(o){aside.classList.toggle('open',o);ov.hidden=!o;fb.setAttribute('aria-expanded',o);document.body.classList.toggle('no-scroll',o&&matchMedia('(max-width:900px)').matches);if(o)aside.focus();else if(matchMedia('(max-width:900px)').matches)fb.focus();}
 aside.tabIndex=-1;
 aside.addEventListener('change',function(e){var t=e.target;if(t.name==='cf-raz')st.raz=t.value;else if(t.name==='cf-pr')st.pr=t.value;else return;st.shown=step;all();});
 aside.addEventListener('click',function(e){if(e.target.closest('.cf-reset')){st.raz='';st.pr='';st.shown=step;all();}if(e.target.closest('.cf-x,.cf-done'))drawer(false);});
 fb.addEventListener('click',function(){drawer(!aside.classList.contains('open'));});
 ov.addEventListener('click',function(){drawer(false);});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&aside.classList.contains('open')&&(!pop||pop.hidden))drawer(false);});
 more.addEventListener('click',function(){st.shown+=step;renderG();});
 var so=$('[data-sort]',m);if(so)so.addEventListener('change',function(){st.so=so.value;st.shown=step;renderG();});
 m.addEventListener('click',function(e){
  if(e.target.closest('[data-reset]')){st.raz='';st.pr='';st.shown=step;all();return;}
  var c=e.target.closest('.pc');if(!c)return;
  if(e.target.closest('[data-add]')){store.add(c.dataset.id,1);return;}
  if(e.target.closest('[data-open]'))openPopup(c.dataset.id,e.target.closest('button')||c);
 });
 document.addEventListener('ps:change',function(){$$('.pc',m).forEach(function(c){var q=store.qty(c.dataset.id),b=$('[data-add]',c);b.textContent=q?'В смете: '+q:'В смету';});});
 all();
}

/* ---------- калькулятор сметы ---------- */
function qtyH(v,a){return '<div class="qty"><button type="button" '+a+'="-1" aria-label="Меньше">'+IC.m+'</button><output>'+v+'</output><button type="button" '+a+'="1" aria-label="Больше">'+IC.p+'</button></div>';}
function renderCalc(m){
 m=m||$('[data-calc]');if(!m)return;
 var step=12,st={raz:'',shown:step},o0=store.opt();
 var rs=RAZ.filter(function(r){return ITEMS.some(function(i){return i.razdel===r.key;});});
 m.innerHTML='<div class="calc"><div class="calc-l"><div class="calc-opt">'+
  '<div class="co"><span class="co-l">Дней аренды</span>'+qtyH(o0.dni,'data-dni')+'</div>'+
  '<label class="co"><span class="co-l">Гостей</span><input class="co-i" type="number" min="0" max="5000" inputmode="numeric" data-gosti value="'+o0.gosti+'"></label>'+
  '<label class="co"><span class="co-l">Дата мероприятия</span><input class="co-i" type="text" inputmode="numeric" maxlength="10" placeholder="дд.мм.гггг" autocomplete="off" data-datemask data-data value="'+esc(o0.data)+'"></label></div>'+
  '<div class="calc-tabs" role="group" aria-label="Подраздел"><button type="button" class="ctab" data-r="" aria-pressed="true">Всё</button>'+rs.map(function(r){return '<button type="button" class="ctab" data-r="'+r.key+'" aria-pressed="false">'+esc(r.name)+'</button>';}).join('')+'</div>'+
  '<div class="calc-grid"></div><div class="cat-more"><button type="button" class="btn btn-line calc-more" hidden>Показать ещё</button></div></div>'+
  '<aside class="calc-r" aria-label="Ваша смета"><div class="cs"><div class="cs-h">Ваша смета</div><ul class="cs-l"></ul><p class="cs-e">'+(m.hasAttribute('data-steps')?'Выберите позиции на шаге 2.':'Добавьте позиции кнопкой «+» в списке.')+'</p><div class="cs-hint"></div>'+
  '<div class="cs-t">Итого от <b data-total>0</b> ₽</div><div class="cs-g" hidden></div><p class="cs-d">Доставку и монтаж посчитает менеджер по адресу.</p>'+
  '<button type="button" class="btn btn-red cs-send">Отправить смету</button>'+
  '<form class="of cs-form" data-form novalidate hidden><label class="of-f"><span>Имя</span><input name="name" autocomplete="name" required></label><label class="of-f"><span>Телефон</span><input type="tel" name="tel" inputmode="tel" autocomplete="tel" placeholder="+7 (925) 123-45-67"></label><label class="of-f"><span>Дата</span><input type="date" name="data"></label>'+
  '<label class="of-a"><input type="checkbox" name="agree"><span>Согласен на обработку персональных данных, <a href="'+SITE+'politika/" target="_blank" rel="noopener">политика</a></span></label><p class="f-err" role="alert"></p><button class="btn btn-red" type="submit">Отправить</button></form>'+
  '</div></aside></div><div class="calc-bar" hidden><div class="cb-t">Итого от <b data-total>0</b> ₽</div><button type="button" class="btn btn-red cb-go">Смета</button></div>';
 var nof=m.hasAttribute('data-nofoto'),grid=$('.calc-grid',m),mb=$('.calc-more',m),side=$('.cs',m),bar=$('.calc-bar',m),go=null;
 function tileH(it){var q=store.qty(it.id);if(nof)return '<div class="ct ct-nf" data-id="'+it.id+'"><div class="ct-n">'+esc(it.name)+'</div><div class="ct-p">от '+fmt(it.price)+' ₽ за сутки</div>'+akP(it)+qtyH(q,'data-tq')+'</div>';return '<div class="ct" data-id="'+it.id+'"><button type="button" class="ct-img" data-open aria-label="Открыть: '+esc(it.name)+'"><img src="'+(it.foto[1]||it.foto[0])+'" alt="'+esc(it.name)+'" loading="lazy" width="300" height="225"></button><div class="ct-n">'+esc(it.name)+'</div><div class="ct-p">от '+fmt(it.price)+' ₽ за сутки</div>'+akP(it)+qtyH(q,'data-tq')+'</div>';}
 function tiles(){var l=ITEMS.filter(function(i){return !st.raz||i.razdel===st.raz;});grid.innerHTML=l.slice(0,st.shown).map(tileH).join('');mb.hidden=l.length<=st.shown;}
 function side_(){
  var a=store.get(),o=store.opt(),tot=store.total();
  $('.cs-l',m).innerHTML=a.map(function(r){var it=BY[norm(r.id)],th=!nof&&it&&it.foto&&it.foto[0];
   return '<li class="cs-r" data-id="'+esc(norm(r.id))+'">'+(th?'<img class="cs-th" src="'+th+'" alt="">':nof?'':'<span class="cs-th"></span>')+'<div class="cs-rn">'+esc(r.name)+'<small>'+fmt(r.price)+' ₽ × '+r.qty+(o.dni>1?' × '+o.dni+' дн.':'')+'</small></div>'+qtyH(r.qty,'data-sq')+'</li>';}).join('');
  $('.cs-e',m).hidden=!!a.length;
  $$('[data-total]',m).forEach(function(e){e.textContent=fmt(tot);});
  var g=$('.cs-g',m);if(o.gosti>0&&tot>0){g.hidden=false;g.textContent='≈ '+fmt(tot/o.gosti)+' ₽ на гостя';}else g.hidden=true;
  var h=$('.cs-hint',m),ch=BY['817ecafe'],hs='';
  if(o.gosti>0){var cq=store.qty('817ecafe');if(ch&&cq<o.gosti)hs+='<button type="button" class="cs-lnk" data-chairs>Добавить стулья по числу гостей: '+(o.gosti-cq)+' шт.</button>';
   hs+='<p>Столов нужно около '+Math.ceil(o.gosti/8)+', менеджер уточнит.</p>';}
  h.innerHTML=hs;
  $('.cs-send',m).disabled=!a.length;
  var cnt=$$('.ct',m);cnt.forEach(function(t){$('output',t).textContent=store.qty(t.dataset.id);});
  bar.hidden=!(a.length&&inView());
 }
 function inView(){var r=m.getBoundingClientRect();return r.top<innerHeight*0.7&&r.bottom>innerHeight*0.3;}
 m.addEventListener('click',function(e){var t=e.target;
  var d=t.closest('[data-dni]');if(d){store.setOpt({dni:store.opt().dni+(+d.dataset.dni)});$('[data-dni]',m).parentNode.querySelector('output').textContent=store.opt().dni;return;}
  var tq=t.closest('[data-tq]');if(tq){var id=tq.closest('.ct').dataset.id;store.set(id,store.qty(id)+(+tq.dataset.tq));return;}
  var sq=t.closest('[data-sq]');if(sq){var i2=sq.closest('.cs-r').dataset.id;store.set(i2,store.qty(i2)+(+sq.dataset.sq));return;}
  var tab=t.closest('.ctab');if(tab){st.raz=tab.dataset.r;st.shown=step;$$('.ctab',m).forEach(function(b){b.setAttribute('aria-pressed',b===tab);});tiles();return;}
  if(t.closest('.calc-more')){st.shown+=step;tiles();return;}
  if(t.closest('.ct-img')){openPopup(t.closest('.ct').dataset.id,t.closest('button'));return;}
  if(t.closest('[data-chairs]')){var need=store.opt().gosti-store.qty('817ecafe');if(need>0)store.add('817ecafe',need);return;}
  if(t.closest('.cs-send')&&go){go(3);return;}
  if(t.closest('.cs-send')){var f=$('.cs-form',m);f.hidden=false;var dt=$('[name=data]',f);if(dt&&!dt.value)dt.value=store.opt().data;$('[name=name]',f).focus();return;}
  if(t.closest('.cb-go')){side.scrollIntoView({behavior:'smooth',block:'start'});return;}
 });
 $('[data-gosti]',m).addEventListener('input',function(e){store.setOpt({gosti:Math.max(0,Math.floor(+e.target.value||0))});});
 $('[data-data]',m).addEventListener('change',function(e){store.setOpt({data:e.target.value});});
 document.addEventListener('ps:change',side_);
 var rq=0;function chk(){if(rq)return;rq=requestAnimationFrame(function(){rq=0;bar.hidden=!(store.count()&&inView());});}
 window.addEventListener('scroll',chk,{passive:true});window.addEventListener('resize',chk);
 tiles();side_();
 if(m.hasAttribute('data-steps')){
  var calc=$('.calc',m),cl=$('.calc-l',m),opt=$('.calc-opt',m),tabs=$('.calc-tabs',m),more=$('.cat-more',m),fm=$('.cs-form',m);
  var PV=['Свадьба','Корпоратив','День компании','Выпускной','Праздник на улице','Другое'],pv0=store.opt().povod;
  var ST=['Повод и гости','Позиции','Отправка'];
  var strip=document.createElement('div');strip.className='stp';strip.setAttribute('role','group');strip.setAttribute('aria-label','Шаги сметы');
  strip.innerHTML=ST.map(function(n,i){return '<button type="button" class="stp-b" data-step="'+(i+1)+'"><span class="stp-n">'+(i+1)+'</span>'+n+'</button>';}).join('');
  var p1=document.createElement('div'),p2=document.createElement('div'),p3=document.createElement('div');
  p1.className='pane';p1.dataset.p='1';p2.className='pane';p2.dataset.p='2';p3.className='pane';p3.dataset.p='3';
  p1.innerHTML='<div class="pane-h">Какой повод</div><div class="pv-g" role="group" aria-label="Повод">'+PV.map(function(n){return '<button type="button" class="pv" data-pv="'+n+'" aria-pressed="'+(n===pv0)+'">'+n+'</button>';}).join('')+'</div><div class="pane-h">Гости и срок</div>';
  p1.appendChild(opt);
  p1.insertAdjacentHTML('beforeend','<div class="stp-nav"><button type="button" class="btn btn-red" data-go="2">Далее: позиции</button></div>');
  p2.appendChild(tabs);p2.appendChild(grid);p2.appendChild(more);
  p2.insertAdjacentHTML('beforeend','<div class="stp-nav"><button type="button" class="btn btn-line" data-go="1">Назад</button><button type="button" class="btn btn-red" data-go="3">Далее: отправка</button></div>');
  fm.hidden=false;fm.classList.add('cs-form3');
  p3.innerHTML='<div class="pane-h">Отправить смету менеджеру</div><p class="pane-s">Менеджер проверит наличие на вашу дату и рассчитает доставку.</p>';
  p3.appendChild(fm);
  p3.insertAdjacentHTML('beforeend','<div class="pane-h">Или напишите сами</div><div class="msgr"><a class="btn btn-line" href="https://t.me/+79911501001" target="_blank" rel="noopener">Telegram</a><button class="btn btn-line" type="button" data-max>Max</button><a class="btn btn-line" href="tel:+79911501001">Позвонить</a></div><div class="stp-nav"><button type="button" class="btn btn-line" data-go="2">Назад</button></div>');
  while(cl.firstChild)cl.removeChild(cl.firstChild);
  cl.appendChild(strip);cl.appendChild(p1);cl.appendChild(p2);cl.appendChild(p3);
  go=function(n){calc.dataset.st=n;$$('.stp-b',m).forEach(function(b){b.setAttribute('aria-pressed',b.dataset.step==n);});
   if(n==3){var dt=$('[name=data]',fm);if(dt&&!dt.value)dt.value=store.opt().data;}
   var r=strip.getBoundingClientRect(),hh=(parseInt(getComputedStyle(document.documentElement).getPropertyValue('--hh'))||90)+12;
   if(r.top<hh||r.top>innerHeight*0.6)window.scrollTo({top:scrollY+r.top-hh,behavior:'smooth'});};
  m.addEventListener('click',function(e){var t=e.target,sb=t.closest('[data-step]'),g=t.closest('[data-go]'),pb=t.closest('[data-pv]');
   if(sb){go(+sb.dataset.step);return;}if(g){go(+g.dataset.go);return;}
   if(pb){var v=pb.getAttribute('aria-pressed')==='true'?'':pb.dataset.pv;store.setOpt({povod:v});$$('.pv',m).forEach(function(b){b.setAttribute('aria-pressed',b.dataset.pv===v);});}});
  go(1);
 }
}

/* ---------- запуск ---------- */
$$('[data-catalog]').forEach(initCatalog);
$$('[data-calc]').forEach(renderCalc);
notify();

window.PS={store:store,fmt:fmt,items:ITEMS,razdely:RAZ,openPopup:openPopup,closePopup:closePop,renderCalc:renderCalc,toast:toast,smetaUrl:smetaUrl};
})();

document.addEventListener('input',function(e){var t=e.target;if(!t.matches||!t.matches('input[data-datemask]'))return;var d=t.value.replace(/\D/g,'').slice(0,8),s=d.slice(0,2);if(d.length>2)s+='.'+d.slice(2,4);if(d.length>4)s+='.'+d.slice(4);t.value=s;});
