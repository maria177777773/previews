/* Прокат Столица: варианты сметы (одна страница, 3 шага, готовый расчёт сразу). Расчёт, наборы и скидки как в смете v3. */
(function(){
'use strict';
var PS=window.PS,root=document.querySelector('[data-smv]');if(!PS||!root)return;
var store=PS.store,fmt=PS.fmt,ITEMS=PS.items,TEL='+79911501001',PHONE='+7 991 150-10-01';
var $=function(s,r){return (r||document).querySelector(s);},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
var norm=function(id){return String(id).replace(/^ps-/,'');};
var BY={};ITEMS.forEach(function(i){BY[i.id]=i;});
function rj(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v;}catch(e){return d;}}
function wj(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}

/* ---------- вместимость: банкет 1,5 м² на гостя (допущение, на ОК) ---------- */
var M2=1.5,CAPX={'b01f0c42':42,'5f3431bd':0,'46206ced':0};
function cap(it){
 if(it.id in CAPX)return CAPX[it.id];
 var n=it.name,m=n.match(/(\d+)\s*[xх×]\s*(\d+)/i);
 if(it.razdel==='shatry'&&m)return Math.floor((+m[1])*(+m[2])/M2);
 var s=n.match(/на\s+(\d+)\s*-\s*(\d+)\s+челов/i)||n.match(/на\s+(\d+)\s+челов/i);
 if(s)return +(s[2]||s[1]);
 return 0;
}

/* ---------- категории ---------- */
var SEATS={'8e6c4d68':6,'4a47e378':4,'a5f3f947':4,'0aa046b0':10,'d65da534':10,'d457a6a0':10,'62c76949':0};
var isChair=function(i){return i.razdel==='mebel'&&/^Стул/.test(i.name);};
var isTable=function(i){return i.razdel==='mebel'&&/стол/i.test(i.name);};
var isSound=function(i){return i.razdel==='svet'&&/Звуков|Колонк|колонки/i.test(i.name);};
var isTent=function(i){return i.razdel==='shatry'&&i.id!=='46206ced';};
var CATS=[
 {k:'shatry',n:'Шатры',f:isTent},
 {k:'stulya',n:'Стулья',f:isChair},
 {k:'stoly',n:'Столы',f:isTable},
 {k:'divany',n:'Диваны и кресла',f:function(i){return i.razdel==='mebel'&&!isChair(i)&&!isTable(i);}},
 {k:'arki',n:'Арки',f:function(i){return i.razdel==='dekor'&&/^Арка|арка/.test(i.name);}},
 {k:'fotozony',n:'Фотозоны',f:function(i){return i.razdel==='fotozony';}},
 {k:'zvuk',n:'Звук',f:isSound},
 {k:'svet',n:'Свет',f:function(i){return i.razdel==='svet'&&!isSound(i);}},
 {k:'dekor',n:'Декор',f:function(i){return i.razdel==='dekor'&&!/^Арка|арка/.test(i.name);}},
 {k:'tekstil',n:'Текстиль и обогрев',f:function(i){return i.razdel==='tekstil'||i.id==='46206ced';}},
 {k:'lyudi',n:'Люди',f:function(){return false;}}
];
function catOf(it){if(it.lyudi)return 'lyudi';for(var c=0;c<CATS.length;c++)if(CATS[c].f(it))return CATS[c].k;return 'dekor';}
var CN={};CATS.forEach(function(c){CN[c.k]=c.n;});

/* ---------- люди: цена только там, где единица подтверждена ---------- */
var IC={
 mic:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10v1a7 7 0 0 0 14 0v-1M12 18v4M8 22h8"/></svg>',
 tray:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 17h18M5 17a7 7 0 0 1 14 0M12 8V6M10 6h4M4 20h16"/></svg>',
 star:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>',
 knob:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/></svg>',
 glass:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12l-1 7a5 5 0 0 1-10 0zM12 15v6M8 21h8"/></svg>',
 tg:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.6 3.3 2.9 10.5c-1.3.5-1.3 1.2-.2 1.6l4.8 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.5l2.3-2.2 4.8 3.5c.9.5 1.5.2 1.7-.8l3.1-14.7c.3-1.3-.5-1.9-1.4-1.5zM8.3 13.2l9.6-6c.5-.3.9-.1.5.2l-8 7.2-.3 3.4z"/></svg>',
 max:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z"/><path d="M8 15V9l4 4 4-4v6"/></svg>',
 ph:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
 m:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 12h12"/></svg>',
 p:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 12h12M12 6v12"/></svg>',
 x:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17"/></svg>'
};
var PPL=[
 {id:'l-ved',name:'Ведущий',rate:5500,unit:'час',per:'ч',ic:'mic',q:function(){return 5;},why:'Ведёт программу, 5 часов'},
 {id:'l-ofic',name:'Официант',rate:0,unit:'',per:'чел.',ic:'tray',q:function(g){return Math.max(1,Math.ceil(g/20));},why:'Один на 20 гостей'},
 {id:'l-anim',name:'Аниматор',rate:5500,unit:'час',per:'ч',ic:'star',q:function(){return 3;},why:'Для детей и игр, 3 часа'},
 {id:'l-zvuk',name:'Звукорежиссёр',rate:0,unit:'',per:'чел.',ic:'knob',q:function(){return 1;},why:'Ведёт звук весь вечер'},
 {id:'l-bar',name:'Бармен',rate:0,unit:'',per:'чел.',ic:'glass',q:function(g){return Math.max(1,Math.ceil(g/60));},why:'Один на 60 гостей'}
];
var PB={};PPL.forEach(function(p){p.lyudi=true;PB[p.id]=p;});
var LKEY='prokat-smeta-lyudi',NKEY='prokat-smeta-nabor',NUMKEY='prokat-smeta-nomer',VKEY='prokat-smeta-vnutri';
var ppl={get:function(){var o=rj(LKEY,{});return o&&typeof o==='object'?o:{};},
 qty:function(id){return +(ppl.get()[id]||0);},
 set:function(id,q){var o=ppl.get();q=Math.max(0,Math.min(999,Math.floor(q)));if(q)o[id]=q;else delete o[id];wj(LKEY,o);changed();}};
function qtyOf(id){return PB[id]?ppl.qty(id):store.qty(id);}
function setQty(id,q){if(PB[id])ppl.set(id,q);else store.set(id,q);}

/* ---------- состояние ---------- */
var o0=store.opt();
var S={step:1,g:o0.gosti>0?o0.gosti:50,data:o0.data||'',dni:o0.dni||1,povod:o0.povod||'',vnutri:rj(VKEY,null),shown:{}};
var POV=['Свадьба','Корпоратив','День компании','Выпускной','Праздник на улице','Другое'];
var ULICA={'Свадьба':1,'День компании':1,'Праздник на улице':1};
function outdoor(){return S.vnutri==null?!!ULICA[S.povod]:!S.vnutri;}
var STEPS=['Гости и дата','Выберите повод','Готовые наборы','Позиции в аренду','Получить смету'];

/* ---------- расчёт: одна функция и для набора, и для сводки ---------- */
function lineSum(it,q){if(it.lyudi)return it.rate*q;return it.price*q*S.dni;}
function sumOf(list){return list.reduce(function(s,r){return s+lineSum(r.it,r.q);},0);}
function cartLines(){
 var a=store.get().map(function(r){var it=BY[norm(r.id)]||{id:norm(r.id),name:r.name,price:r.price,razdel:'',foto:[]};return {it:it,q:r.qty};});
 var p=ppl.get();Object.keys(p).forEach(function(k){if(PB[k])a.push({it:PB[k],q:p[k]});});
 return a;
}
/* ---------- акции: ОДНА функция скидок, её берут набор, сводка, итог, строка на гостя, текст сметы ---------- */
var FOTO_MIN=500000,AKCII_URL='/previews/prokat-v2-2026-11-30/akcii/';
function discounts(list,turnkey){
 var gross=sumOf(list),tent=list.some(function(r){return r.q>0&&isTent(r.it);}),mb=0;
 if(tent)list.forEach(function(r){if(r.it.razdel==='mebel')mb+=lineSum(r.it,r.q);});
 var m20=tent?Math.round(mb*0.2):0,net=gross-m20;
 return {gross:gross,tent:tent,mebelBase:mb,mebel20:m20,net:net,obedy:!!turnkey&&list.length>0,foto:net>=FOTO_MIN,fotoLeft:Math.max(0,FOTO_MIN-net)};
}
function curTurnkey(){var nb=rj(NKEY,null);return !!nb&&nb.t===2;}
function cartDisc(a){return discounts(a||cartLines(),curTurnkey());}
function totalOf(a){return cartDisc(a).net;}
function akH(it){
 if(it.lyudi)return '';
 if(isTent(it))return '<a class="sm-ak" href="'+AKCII_URL+'">Мебель −20% к шатру</a>';
 if(it.razdel==='mebel')return '<a class="sm-ak" href="'+AKCII_URL+'">−20% при аренде шатра</a>';
 return '';
}
function discH(a){
 var d=cartDisc(a),r='';
 if(d.mebel20)r+='<li class="sm-dl"><span>Скидка 20% на мебель при аренде шатра</span><b>−'+fmt(d.mebel20)+' ₽</b></li>';
 if(d.obedy)r+='<li class="sm-dl"><span>Обеды для персонала</span><b>за наш счёт</b></li>';
 if(d.foto)r+='<li class="sm-dl"><span>Фотоотчёт с мероприятия</span><b>в подарок</b></li>';
 return r?'<ul class="sm-disc">'+r+'</ul>':'';
}
function fotoHint(a){var d=cartDisc(a);return d.net>0&&!d.foto?'<p class="sm-fh">До фотоотчёта в подарок: '+fmt(d.fotoLeft)+' ₽</p>':'';}
function onRequest(list){return list.some(function(r){return r.it.lyudi&&!r.it.rate;});}

/* ---------- подбор «лучших под гостей» ---------- */
function presetQty(it){
 var g=S.g||1;if(it.lyudi)return it.q(g);
 if(isTent(it)){var c=cap(it);return c?Math.max(1,Math.ceil(g/c)):1;}
 if(isChair(it))return g;
 if(isTable(it)){var s=SEATS[it.id];return s?Math.max(1,Math.ceil(g/s)):1;}
 if(isSound(it)){var cs=cap(it);if(/Колонк|колонки/i.test(it.name))return 2;return cs?Math.max(1,Math.ceil(g/cs)):1;}
 if(/Канделябр|Подставка-подсвечник/.test(it.name))return Math.max(1,Math.ceil(g/8));
 if(it.razdel==='tekstil')return /Наперон/.test(it.name)?Math.max(1,Math.ceil(g/8)):1;
 if(it.id==='46206ced')return Math.max(1,Math.ceil(g/20));
 if(it.id==='198f47ec')return Math.max(2,Math.ceil(g/10));
 return 1;
}
function why(it){
 if(it.lyudi)return it.why;
 var g=S.g,q=presetQty(it);
 if(isTent(it)){var c=cap(it);if(!c)return 'Навес над входом или зоной';return q>1?q+' шт. на '+g+' гостей, каждый до '+c:'Вмещает до '+c+' гостей за столами';}
 if(isChair(it))return 'По числу гостей: '+q+' шт.';
 if(isTable(it)){var s=SEATS[it.id];return s?q+' шт. на '+g+' гостей, по '+s+' за столом':'Один на праздник';}
 if(isSound(it)){var cs=cap(it);return cs?(cs>=g?'Хватит на '+g+' гостей':q+' комплекта на '+g+' гостей'):'Пара колонок для музыки';}
 if(q>1)return q+' шт. на '+g+' гостей';
 return it.spec?it.spec:'Одна на праздник';
}
function pool(k){
 if(k==='lyudi')return PPL.slice();
 var c=CATS.filter(function(x){return x.k===k;})[0],l=ITEMS.filter(c.f);
 var g=S.g||1,photo=function(i){return i.foto&&i.foto.length>1?0:1;};
 if(k==='shatry'||k==='zvuk'){
  var fit=l.filter(function(i){var c2=cap(i);return c2&&c2>=g;}).sort(function(a,b){return a.price-b.price;});
  var many=l.filter(function(i){var c2=cap(i);return c2&&c2<g;}).sort(function(a,b){return a.price*presetQty(a)-b.price*presetQty(b);});
  var rest=l.filter(function(i){return !cap(i);});
  fit=spread(fit.filter(function(i){return !photo(i);})).concat(fit.filter(photo));
  return fit.concat(many,rest);
 }
 return spread(l.filter(function(i){return !photo(i);}).sort(function(a,b){return a.price-b.price;})).concat(l.filter(photo));
}
/* три лучших = по одной на уровень цены: дешёвый, средний, верхний; остальные следом */
function spread(a){if(a.length<4)return a;var i=[0,Math.floor((a.length-1)/2),a.length-1],top=i.map(function(x){return a[x];});return top.concat(a.filter(function(x,j){return i.indexOf(j)<0;}));}

/* ---------- готовые наборы ---------- */
var NAMES={'Свадьба':['Камерная','Классика','Свадьба под ключ'],'Корпоратив':['Вечер для своих','Корпоратив с огоньком','Корпоратив под ключ'],'День компании':['Пикник','Летний фестиваль','День компании под ключ'],'Выпускной':['Выпускной вечер','Выпускной на все сто','Выпускной под ключ'],'Праздник на улице':['Праздник во дворе','Гулянье','Праздник под ключ'],'Другое':['Базовый','Оптимальный','Под ключ']};
var TIER=['Базовый','Оптимальный','Под ключ'];
function pick(k,t){var l=pool(k).slice(0,3);return l[Math.min(t,l.length-1)];}
function byId(id){return BY[id];}
/* шатёр по уровню: среди вмещающих гостей по цене берём 0, 1/3 и 2/3 списка, чтобы цена набора росла с уровнем */
function tentTier(t){var g=S.g||1,l=ITEMS.filter(function(i){return isTent(i)&&cap(i);});
 var fit=l.filter(function(i){return cap(i)>=g;}).map(function(i){return {it:i,q:1};});
 if(!fit.length)fit=l.map(function(i){return {it:i,q:Math.ceil(g/cap(i))};});
 fit.sort(function(a,b){return a.it.price*a.q-b.it.price*b.q;});
 return fit[[0,Math.floor(fit.length/3),Math.floor(fit.length*2/3)][t]];}
function nabor(t){
 var g=S.g||1,pv=S.povod||'Другое',out=outdoor(),L=[],add=function(it,q){if(!it)return;q=q||presetQty(it);var e=L.filter(function(r){return r.it.id===it.id;})[0];if(e)e.q+=q;else L.push({it:it,q:q});};
 if(out){var tf=tentTier(t);if(tf)add(tf.it,tf.q);}
 var stand=pv==='Выпускной'||pv==='Корпоратив'&&t===0;
 if(stand){add(byId('0aa046b0'));add(byId(t===2?'e436c774':'dc8e7a64'),Math.max(1,Math.ceil(g/30)));}
 else{add(byId(['780419d7','817ecafe','3c8cff42'][t]));add(byId('8e6c4d68'));}
 add(pick('zvuk',0));
 if(pv==='Свадьба'){add(byId(['15346657','c0f1753a','1631e080'][t]));if(t>0&&!stand)add(byId(t===2?'7067bc23':'f753d299'));if(t===2){add(byId('62c76949'));add(byId('c1e5ff17'));}}
 if(t>0){
  var fz={'Свадьба':['8d27360f','452a8a03'],'Корпоратив':['185a771a','66e69ba2'],'День компании':['76039872','66e69ba2'],'Выпускной':['185a771a','452a8a03'],'Праздник на улице':['76039872','42ff1a21'],'Другое':['185a771a','66e69ba2']}[pv]||['185a771a','66e69ba2'];
  add(byId(fz[t-1]));
  add(byId(out?'8d34879d':'198f47ec'));
 }
 if(t===2){
  if(pv!=='Свадьба')add(byId('d5d4ae68'));
  add(byId('dd921b56'));
  if(out)add(byId('46206ced'));
  add(PB['l-ved']);
  if(pv==='День компании'||pv==='Праздник на улице')add(PB['l-anim']);
 }
 var names=NAMES[pv]||NAMES['Другое'];
 var d=discounts(L,t===2);
 return {t:t,name:names[t],tier:TIER[t],L:L,d:d,sum:d.net,foto:nbFoto(L)};
}
/* «Взять набор»: прежний набор снимаем ровно на то, что он добавил; позиции, лежавшие до него, не задваиваем */
function takeNabor(n){
 dropNabor(true);
 var added={};
 n.L.forEach(function(r){var cur=qtyOf(r.it.id);if(r.q>cur){added[r.it.id]=r.q-cur;setQty(r.it.id,r.q);}});
 wj(NKEY,{name:n.name,t:n.t,povod:S.povod,g:S.g,added:added});changed();
}
function dropNabor(silent){
 var nb=rj(NKEY,null);if(!nb)return;
 Object.keys(nb.added||{}).forEach(function(id){setQty(id,Math.max(0,qtyOf(id)-nb.added[id]));});
 try{localStorage.removeItem(NKEY);}catch(e){}
 if(!silent)changed();
}
function curNabor(){return rj(NKEY,null);}

/* ---------- разметка ---------- */
function qtyH(id,q){return '<div class="sm-q" data-id="'+esc(id)+'"><button type="button" data-d="-1" aria-label="Меньше">'+IC.m+'</button><output>'+q+'</output><button type="button" data-d="1" aria-label="Больше">'+IC.p+'</button></div>';}
function ctrlH(it){var q=qtyOf(it.id),p=presetQty(it);return q?qtyH(it.id,q):'<button type="button" class="sm-add" data-add="'+esc(it.id)+'" data-q="'+p+'">Добавить'+(p>1?' '+p+' '+(it.lyudi?it.per:'шт.'):'')+'</button>';}
function priceH(it){if(it.lyudi)return it.rate?'от '+fmt(it.rate)+' ₽ за '+it.unit:'Цена по запросу';return 'от '+fmt(it.price)+' ₽ за сутки';}
function cardH(it){
 var img=it.lyudi?'<div class="sm-ci sm-ci-ic">'+IC[it.ic]+'</div>':'<button type="button" class="sm-ci" data-open="'+esc(it.id)+'" aria-label="Открыть: '+esc(it.name)+'"><img src="'+(it.foto[1]||it.foto[0])+'" alt="'+esc(it.name)+'" loading="lazy" width="400" height="300"></button>';
 return '<article class="sm-c" data-id="'+esc(it.id)+'">'+img+'<div class="sm-cb"><h4 class="sm-cn">'+esc(it.name)+'</h4><p class="sm-cw">'+esc(why(it))+'</p><p class="sm-cp">'+priceH(it)+'</p>'+akH(it)+'<div class="sm-cc">'+ctrlH(it)+'</div></div></article>';
}

/* ================= варианты: общая разметка ================= */
var MODE=root.dataset.mode||'odna';
var TRI=['Гости, дата и повод','Аренда','Получить смету'];
S.tab=S.tab||'shatry';S.send=false;S.step=1;
function gw(n){var a=n%10,b=n%100;return a===1&&b!==11?'гость':a>=2&&a<=4&&(b<10||b>=20)?'гостя':'гостей';}
function hh(){return parseInt(getComputedStyle(document.documentElement).getPropertyValue('--hh'))||90;}
function mob(){return matchMedia('(max-width:900px)').matches;}
function navH(back,mid,next,nextTxt){return '<div class="sm-nav"><div>'+(back?'<button type="button" class="btn btn-line" data-go="'+back+'">Назад</button>':'')+'</div><div class="sm-nav-m">'+(mid||'')+'</div><div>'+(next?'<button type="button" class="btn btn-red" data-go="'+next+'">'+(nextTxt||'Далее')+'</button>':'')+'</div></div>';}

function paramsH(){
 return '<div class="sv-par">'+
  '<div class="sv-row"><label class="sm-fl"><span>Сколько гостей</span><input class="sm-in sv-g" type="number" min="1" max="5000" inputmode="numeric" data-g value="'+S.g+'"></label>'+
  '<div class="sm-chips" role="group" aria-label="Быстрый выбор гостей">'+[20,50,100,200].map(function(v){return '<button type="button" class="sm-chip" data-gq="'+v+'" aria-pressed="'+(S.g===v)+'">'+v+'</button>';}).join('')+'</div>'+
  '<label class="sm-fl"><span>Дата</span><input class="sm-in sv-d" type="text" inputmode="numeric" maxlength="10" placeholder="дд.мм.гггг" autocomplete="off" data-datemask data-date value="'+esc(S.data)+'"></label></div>'+
  '<div class="sv-pvw"><span class="sv-lb">Повод</span><div class="sv-pv" role="group" aria-label="Повод">'+POV.map(function(p){return '<button type="button" class="sv-pvb" data-pv="'+p+'" aria-pressed="'+(p===S.povod)+'">'+p+'</button>';}).join('')+'</div></div>'+
  '<div class="sm-where"><span>Где праздник</span><div class="sm-seg" role="group" aria-label="Где праздник"><button type="button" data-out="1" aria-pressed="'+outdoor()+'">На улице, нужен шатёр</button><button type="button" data-out="0" aria-pressed="'+!outdoor()+'">В помещении</button></div></div>'+
 '</div>';
}
function nbTitle(){return 'Готовые наборы'+(S.povod?': '+esc(S.povod.toLowerCase()):'')+' на '+S.g+' '+gw(S.g);}
function nbFoto(L){var ok=function(it){return it&&!it.lyudi&&it.foto&&it.foto.length&&/^(fotozony|shatry|arki|dekor)$/.test(it.razdel);};
 var r=L.filter(function(r){return ok(r.it);}).pop();if(r)return r.it;
 var any=(window.PS_ITEMS||[]).filter(function(it){return ok(it)&&it.razdel==='shatry';});return any[0]||L[0].it;}
function naboryH(){var cn=curNabor();
 return '<p class="sm-s">Всё нужное уже собрано и посчитано. Набором выгоднее, любую позицию можно поменять в смете.</p><div class="sm-nb">'+[0,1,2].map(function(t){var nb=nabor(t),on=cn&&cn.t===t&&cn.povod===S.povod&&cn.g===S.g,it=nb.foto,shown=nb.L.slice(0,4);
   return '<article class="sm-n'+(t===1?' sm-n-mid':'')+'"><div class="sm-ni"><img src="'+(it.foto[1]||it.foto[0])+'" alt="'+esc(it.name)+'" loading="lazy" width="400" height="300"><span class="sm-nt">'+nb.tier+'</span></div>'+
   '<div class="sm-nbd"><h3 class="sm-nn">'+esc(nb.name)+'</h3><p class="sm-np">от '+fmt(nb.sum)+' ₽</p><p class="sm-ng">≈ '+fmt(nb.sum/(S.g||1))+' ₽ на гостя</p>'+
   '<ul class="sm-nl">'+shown.map(function(r){return '<li>'+esc(r.it.name)+(r.q>1?' <b>× '+r.q+'</b>':'')+'</li>';}).join('')+'</ul>'+
   '<details class="sm-nd"><summary>Весь состав и цены</summary><ul>'+nb.L.map(function(r){var it=r.it;return '<li class="sm-ndl">'+(it.lyudi?'<span class="sm-ndb"><span class="sm-ndt sm-ndt-ic">'+(IC[it.ic]||'')+'</span><span class="sm-ndn">'+esc(it.name)+' × '+r.q+' '+it.per+'</span></span>':'<button type="button" class="sm-ndb" data-open="'+esc(it.id)+'" aria-label="Открыть: '+esc(it.name)+'"><span class="sm-ndt">'+(it.foto&&it.foto[0]?'<img src="'+it.foto[0]+'" alt="" loading="lazy" width="72" height="72">':'')+'</span><span class="sm-ndn">'+esc(it.name)+' × '+r.q+'</span></button>')+'<b>'+(r.it.lyudi&&!r.it.rate?'по запросу':fmt(lineSum(r.it,r.q))+' ₽')+'</b></li>';}).join('')+(nb.d.mebel20?'<li><span>Скидка 20% на мебель при аренде шатра</span><b>−'+fmt(nb.d.mebel20)+' ₽</b></li>':'')+(nb.d.obedy?'<li><span>Обеды для персонала</span><b>за наш счёт</b></li>':'')+'</ul></details>'+
   '<button type="button" class="btn '+(on?'btn-line':'btn-red')+' sm-take" data-take="'+t+'">'+(on?'Набор в смете':'Взять набор')+'</button></div></article>';}).join('')+'</div>';
}
function gridH(){var l=pool(S.tab),k=S.shown[S.tab]||3;
 return '<div class="sm-g">'+l.slice(0,k).map(cardH).join('')+'</div><div class="sv-more">'+(l.length>k?'<button type="button" class="btn btn-line" data-more="'+S.tab+'">Показать ещё</button>':'')+'</div>';}
function tabsH(){
 return '<div class="sv-tabs" role="tablist" aria-label="Разделы">'+CATS.map(function(c){if(!pool(c.k).length)return '';return '<button type="button" role="tab" class="sv-tab" data-tab="'+c.k+'" aria-selected="'+(c.k===S.tab)+'">'+c.n+'</button>';}).join('')+'</div>'+
  '<p class="sv-tip">Три варианта под '+S.g+' '+gw(S.g)+': дешевле, середина и лучше.</p><div class="sv-tg">'+gridH()+'</div>';
}
function sendH(inAside){var a=cartLines();
 return '<div class="sv-send'+(inAside?' sv-send-in':'')+'"><p class="sv-sendh">Куда прислать смету?</p>'+
  '<div class="sm-ch3"><button type="button" class="sm-chn sm-tg" data-ch="tg">'+IC.tg+'<span>Telegram</span></button><button type="button" class="sm-chn sm-mx" data-ch="max">'+IC.max+'<span>Max</span></button><button type="button" class="sm-chn sm-ph" data-ch="ph" aria-expanded="false">'+IC.ph+'<span>Телефон</span></button></div>'+
  '<form class="sm-phf" data-form novalidate hidden><label class="sm-fl"><span>Ваш телефон</span><input class="sm-in" type="tel" inputmode="tel" autocomplete="tel" placeholder="+7 (925) 123-45-67"></label><label class="sm-agree"><input type="checkbox" name="agree"><span>Согласен на обработку персональных данных, <a href="/previews/prokat-sajt/politika/" target="_blank" rel="noopener">политика</a></span></label><p class="f-err" role="alert"></p><button class="btn btn-red" type="submit">Жду звонка</button></form>'+
  '<p class="sv-or">Менеджер проверит наличие на вашу дату и посчитает доставку. Или позвоните: <a href="tel:'+TEL+'">'+PHONE+'</a></p></div>';
}
function recapH(){var a=cartLines();if(!a.length)return '';
 return '<div class="sm-recap"><h3 class="sm-ch">Ваша смета</h3><ul>'+a.map(function(r){return '<li><span>'+esc(r.it.name)+' × '+r.q+'</span><b>'+(r.it.lyudi&&!r.it.rate?'по запросу':fmt(lineSum(r.it,r.q))+' ₽')+'</b></li>';}).join('')+discH(a).replace('<ul class="sm-disc">','').replace('</ul>','')+'</ul><p class="sm-rt">Итого от <b>'+fmt(totalOf(a))+' ₽</b></p></div>';}
function tiersH(){var cn=curNabor();
 return '<div class="sv-tiers" role="group" aria-label="Уровень набора">'+[0,1,2].map(function(t){var nb=nabor(t),on=cn&&cn.t===t;
  return '<button type="button" class="sv-tier" data-tier="'+t+'" aria-pressed="'+!!on+'"><span class="sv-tn">'+nb.tier+'</span><b>от '+fmt(nb.sum)+' ₽</b><small>'+esc(nb.name)+' · '+nb.L.length+' поз.</small></button>';}).join('')+'</div>';
}

/* ---------- сводка справа ---------- */
function rowH(r){var it=r.it,th=it.lyudi?'<span class="sm-rth sm-rth-ic">'+IC[it.ic]+'</span>':(it.foto&&it.foto[0]?'<button type="button" class="sm-rthb" data-open="'+esc(it.id)+'" aria-label="Открыть: '+esc(it.name)+'"><img class="sm-rth" src="'+it.foto[0]+'" alt="" loading="lazy" width="64" height="64"></button>':'<span class="sm-rth"></span>');
 var unit=it.lyudi?(it.rate?fmt(it.rate)+' ₽ за '+it.unit:'по запросу'):fmt(it.price)+' ₽ за сутки';
 return '<li class="sv-r">'+th+'<div class="sv-rn"><span'+(it.lyudi?'':' class="sm-rnl" data-open="'+esc(it.id)+'"')+'>'+esc(it.name)+'</span><small>'+unit+'</small><div class="sv-rq">'+qtyH(it.id,r.q)+'<b>'+(it.lyudi&&!it.rate?'':fmt(lineSum(it,r.q))+' ₽')+'</b></div></div><button type="button" class="sm-rx" data-x="'+esc(it.id)+'" aria-label="Убрать: '+esc(it.name)+'">'+IC.x+'</button></li>';}
function asideH(){
 var a=cartLines(),tot=totalOf(a),g=S.g,nb=curNabor(),groups={},order=[],ks=CATS.map(function(c){return c.k;});
 a.forEach(function(r){var k=catOf(r.it);if(!groups[k]){groups[k]=[];order.push(k);}groups[k].push(r);});
 order.sort(function(x,y){return ks.indexOf(x)-ks.indexOf(y);});
 var meta=[g+' '+gw(g),S.data,S.povod].filter(Boolean).join(' · ');
 var btn='';
 if(MODE==='tri'){if(S.step<3)btn='<button type="button" class="btn btn-red sv-get" data-go="3"'+(a.length?'':' disabled')+'>Получить смету</button>';}
 else btn=S.send&&a.length?sendH(true):'<button type="button" class="btn btn-red sv-get" data-send'+(a.length?'':' disabled')+'>Получить смету</button>';
 return '<div class="sm-sh"><div class="sv-sht"><h2 class="sm-st">Ваша смета</h2><button type="button" class="sv-close" data-close aria-label="Свернуть смету">'+IC.x+'</button></div><button type="button" class="sm-lnk sm-meta" data-par>'+esc(meta)+'</button></div>'+
  (nb?'<div class="sm-sn"><span>Набор «'+esc(nb.name)+'»</span><button type="button" class="sm-lnk" data-drop>Убрать набор</button></div>':'')+
  (a.length?'<div class="sm-sl">'+order.map(function(k){var l=groups[k],s=sumOf(l);
   return '<section class="sm-sg" data-g="'+k+'"><button type="button" class="sm-sgh" data-tog="'+k+'" aria-expanded="true"><span>'+CN[k]+'</span><em>'+(l.some(function(r){return r.it.lyudi&&!r.it.rate;})&&!s?'по запросу':fmt(s)+' ₽')+'</em></button><ul>'+l.map(rowH).join('')+'</ul></section>';}).join('')+'</div>'
   :'<p class="sm-se">Пока пусто. Возьмите готовый набор или добавьте позиции.</p>')+
  discH(a)+'<div class="sm-tot"><span>Итого от</span><b>'+fmt(tot)+' ₽</b></div>'+
  (tot&&g?'<p class="sm-pg">≈ '+fmt(tot/g)+' ₽ на гостя</p>':'')+fotoHint(a)+
  '<p class="sm-sd">'+(onRequest(a)?'Цены по запросу и ':'')+'доставку с монтажом посчитает менеджер по адресу.</p>'+btn;
}

/* ---------- каркас ---------- */
function sec(n,id,title,body){return '<section class="sv-sec" data-sec="'+id+'"><h2 class="sv-h">'+(n?'<i>'+n+'</i>':'')+'<span data-st="'+id+'">'+title+'</span></h2><div data-body="'+id+'">'+body+'</div></section>';}
function leftH(){
 if(MODE==='odna')return sec(1,'par','Гости, дата и повод',paramsH())+sec(2,'nb',nbTitle(),naboryH())+sec(3,'tabs','Или наберите по отдельности',tabsH());
 if(MODE==='srazu')return sec(0,'par','Гости, дата и повод',paramsH())+sec(0,'tier','Готовый расчёт: выберите уровень',tiersH())+sec(0,'tabs','Добавить или заменить',tabsH());
 return '<div class="sm-prog"><p class="sm-pn" aria-live="polite"></p><ol class="sm-ps sv-ps3">'+TRI.map(function(n,i){return '<li><button type="button" data-go="'+(i+1)+'"><i></i><span>'+n+'</span></button></li>';}).join('')+'</ol></div><div class="sm-pane"></div>';
}
function triH(n){
 if(n===1)return '<h2 class="sm-h">Гости, дата и повод</h2><p class="sm-s">По числу гостей подберём шатёр, стулья, столы и звук.</p>'+paramsH()+navH(0,'',2);
 if(n===2)return '<h2 class="sm-h" data-st="nb">'+nbTitle()+'</h2><div data-body="nb">'+naboryH()+'</div><h3 class="sv-h3">Не подошло? Наберите по отдельности</h3><div data-body="tabs">'+tabsH()+'</div>'+navH(1,'',3,'Далее');
 var a=cartLines();
 return '<h2 class="sm-h">Получить смету</h2>'+(a.length?sendH(false)+recapH()+navH(2,'',0):'<p class="sm-s">В смете пока пусто. Возьмите готовый набор или добавьте позиции.</p>'+navH(2,'',0));
}
root.innerHTML='<div class="sm sv" data-mode="'+MODE+'"><div class="sm-l">'+leftH()+'</div>'+
 '<aside class="sm-r-col" aria-label="Ваша смета"><div class="sm-side"></div></aside></div><div class="sv-bd" data-close></div>'+
 '<div class="sm-bar" hidden><div class="sm-bt"><small data-bn></small><b data-bt></b></div><button type="button" class="btn btn-red" data-bar>Получить смету</button></div>';
var L=$('.sm-l',root),side=$('.sm-side',root),bar=$('.sm-bar',root),pane=$('.sm-pane',root),openG={},lastG='';

function body(id){return $('[data-body="'+id+'"]',root);}
function renderPane(){if(MODE!=='tri')return;pane.innerHTML=triH(S.step);$('.sm',root).dataset.st=S.step;
 $('.sm-pn',root).textContent='Шаг '+S.step+' из 3 · '+TRI[S.step-1];
 $$('.sm-ps li',root).forEach(function(li,i){li.className=i+1<S.step?'done':i+1===S.step?'on':'';$('button',li).setAttribute('aria-current',i+1===S.step?'step':'false');});
 keepTg();}
function renderSide(){side.innerHTML=asideH();fitSide();renderBar();}
function fitSide(){side.classList.remove('sm-compact');if(mob())return;
 if(side.offsetHeight>innerHeight-hh()-32){side.classList.add('sm-compact');
  $$('.sm-sg',side).forEach(function(s){var k=s.dataset.g,on=openG[k]!=null?openG[k]:k===lastG;s.classList.toggle('open',on);$('.sm-sgh',s).setAttribute('aria-expanded',on);});}
 longSide();}
function longSide(){var c=side.parentNode,lg=!mob()&&side.offsetHeight>innerHeight-hh()-32;c.classList.toggle('sm-long',lg);c.style.top=lg?(innerHeight-side.offsetHeight-16)+'px':'';}
function renderBar(){var a=cartLines(),n=a.length;bar.hidden=!n||(MODE==='tri'&&S.step===3)||document.body.classList.contains('sv-sheet');$('[data-bn]',bar).textContent=n+' поз.';$('[data-bt]',bar).textContent='от '+fmt(totalOf(a))+' ₽';document.body.classList.toggle('sm-has-bar',!!n&&!(MODE==='tri'&&S.step===3));}
/* без прыжков: высота сетки разделов не уменьшается при смене вкладки */
var tgMin=0;function keepTg(){var t=$('.sv-tg',root);if(!t)return;t.style.minHeight='';var h=t.offsetHeight;tgMin=Math.max(tgMin,h);t.style.minHeight=tgMin+'px';}
function updCards(){$$('.sm-c',root).forEach(function(c){var it=BY[c.dataset.id]||PB[c.dataset.id];if(it)$('.sm-cc',c).innerHTML=ctrlH(it);});}
function updTake(){var cn=curNabor();$$('[data-take]',root).forEach(function(b){var t=+b.dataset.take,on=cn&&cn.t===t&&cn.povod===S.povod&&cn.g===S.g;b.className='btn '+(on?'btn-line':'btn-red')+' sm-take';b.textContent=on?'Набор в смете':'Взять набор';});
 $$('[data-tier]',root).forEach(function(b){b.setAttribute('aria-pressed',!!(cn&&cn.t===+b.dataset.tier));});}
var busy=0;
function changed(){if(busy)return;busy=1;requestAnimationFrame(function(){busy=0;if(!cartLines().length)S.send=false;renderSide();updCards();updTake();});}
document.addEventListener('ps:change',changed);
/* параметры поменялись: пересчитать наборы и подбор; поле, в котором человек печатает, не трогаем */
var pt=0;function paramsChanged(){clearTimeout(pt);pt=setTimeout(function(){
 if(MODE==='srazu'){var cn=curNabor();if(cn)takeNabor(nabor(cn.t));var b=body('tier');if(b)b.innerHTML=tiersH();}
 var nb=body('nb');if(nb){nb.innerHTML=naboryH();var st=$('[data-st="nb"]',root);if(st)st.innerHTML=nbTitle();}
 var tb=body('tabs');if(tb){var y=scrollY;tb.innerHTML=tabsH();keepTg();}
 renderSide();},250);}

function go(n){if(MODE!=='tri'||!n||n===S.step)return;closeSheet();S.step=n;renderPane();renderSide();
 var p=$('.sm-prog',root),r=p.getBoundingClientRect(),h=hh()+12;
 if(r.top<h||r.top>innerHeight*0.5)window.scrollTo({top:scrollY+r.top-h,behavior:'smooth'});
 var hd=$('.sm-h',pane);if(hd){hd.setAttribute('tabindex','-1');hd.focus({preventScroll:true});}}
function openSheet(){document.body.classList.add('sv-sheet');renderBar();}
function closeSheet(){document.body.classList.remove('sv-sheet');renderBar();}
function toPar(){if(MODE==='tri'){go(1);return;}closeSheet();var s=$('[data-sec="par"]',root);if(s)window.scrollTo({top:scrollY+s.getBoundingClientRect().top-hh()-12,behavior:'smooth'});}
function nomer(){var n=rj(NUMKEY,0);if(!n){n=1000+Math.floor(Math.random()*9000);wj(NUMKEY,n);}return n;}
function smetaText(){
 var a=cartLines(),d=cartDisc(a),ex=[];
 if(d.mebel20)ex.push('Скидка 20% на мебель при аренде шатра: −'+fmt(d.mebel20)+' ₽');
 if(d.obedy)ex.push('Обеды для персонала: за наш счёт');
 if(d.foto)ex.push('Фотоотчёт с мероприятия: в подарок');
 return ['Смета № '+nomer(),[S.povod,S.g+' '+gw(S.g),S.data].filter(Boolean).join(', ')].concat(a.map(function(r){return r.it.name+' × '+r.q+(r.it.lyudi?' '+r.it.per:'')+' = '+(r.it.lyudi&&!r.it.rate?'по запросу':fmt(lineSum(r.it,r.q))+' ₽');}),ex,['Итого от '+fmt(totalOf(a))+' ₽']).join('\n');
}
function copy(t){try{if(navigator.clipboard){navigator.clipboard.writeText(t).catch(function(){});return;}}catch(e){}
 var x=document.createElement('textarea');x.value=t;x.style.position='fixed';x.style.opacity='0';document.body.appendChild(x);x.select();try{document.execCommand('copy');}catch(e){}x.remove();}
function setG(v){S.g=Math.max(1,Math.min(5000,Math.floor(+v||0)));store.setOpt({gosti:S.g});}

root.addEventListener('click',function(e){var t=e.target,b;
 if(b=t.closest('[data-go]')){e.preventDefault();go(+b.dataset.go);return;}
 if(t.closest('[data-par]')){toPar();return;}
 if(t.closest('[data-close]')){closeSheet();return;}
 if(t.closest('[data-bar]')){if(MODE==='tri')go(3);else{S.send=true;renderSide();openSheet();}return;}
 if(t.closest('[data-send]')){S.send=true;renderSide();return;}
 if(b=t.closest('[data-gq]')){setG(b.dataset.gq);var gi=$('[data-g]',root);if(gi)gi.value=S.g;$$('[data-gq]',root).forEach(function(x){x.setAttribute('aria-pressed',x===b);});paramsChanged();return;}
 if(b=t.closest('[data-pv]')){S.povod=b.getAttribute('aria-pressed')==='true'?'':b.dataset.pv;store.setOpt({povod:S.povod});S.vnutri=null;try{localStorage.removeItem(VKEY);}catch(_){}
  $$('[data-pv]',root).forEach(function(x){x.setAttribute('aria-pressed',x.dataset.pv===S.povod);});$$('[data-out]',root).forEach(function(x){x.setAttribute('aria-pressed',(x.dataset.out==='1')===outdoor());});paramsChanged();return;}
 if(b=t.closest('[data-out]')){S.vnutri=b.dataset.out==='0';wj(VKEY,S.vnutri);$$('[data-out]',root).forEach(function(x){x.setAttribute('aria-pressed',x===b);});paramsChanged();return;}
 if(b=t.closest('[data-take]')){var nb=nabor(+b.dataset.take),cn=curNabor();if(cn&&cn.t===nb.t&&cn.povod===S.povod&&cn.g===S.g)return;takeNabor(nb);PS.toast('Набор «'+nb.name+'» в смете. Любую позицию можно поменять.');return;}
 if(b=t.closest('[data-tier]')){var nt=nabor(+b.dataset.tier);takeNabor(nt);return;}
 if(t.closest('[data-drop]')){dropNabor();return;}
 if(b=t.closest('[data-tab]')){S.tab=b.dataset.tab;$$('[data-tab]',root).forEach(function(x){x.setAttribute('aria-selected',x===b);});$('.sv-tg',root).innerHTML=gridH();keepTg();return;}
 if(b=t.closest('[data-add]')){var id=b.dataset.add,it=BY[id]||PB[id];lastG=catOf(it);setQty(id,+b.dataset.q||1);return;}
 if(b=t.closest('.sm-q [data-d]')){var q=b.closest('.sm-q'),id2=q.dataset.id,it2=BY[id2]||PB[id2];if(it2)lastG=catOf(it2);setQty(id2,qtyOf(id2)+(+b.dataset.d));return;}
 if(b=t.closest('[data-x]')){setQty(b.dataset.x,0);return;}
 if(b=t.closest('[data-tog]')){var s=b.closest('.sm-sg'),on=!s.classList.contains('open');openG[s.dataset.g]=on;s.classList.toggle('open',on);b.setAttribute('aria-expanded',on);longSide();return;}
 if(b=t.closest('[data-more]')){var k=b.dataset.more,l=pool(k),cur=S.shown[k]||3,nx=Math.min(l.length,cur+3);S.shown[k]=nx;
  $('.sv-tg .sm-g',root).insertAdjacentHTML('beforeend',l.slice(cur,nx).map(cardH).join(''));if(nx>=l.length)b.remove();keepTg();return;}
 if(b=t.closest('[data-open]')){PS.openPopup(b.dataset.open,b);return;}
 if(b=t.closest('[data-ch]')){var ch=b.dataset.ch,box=b.closest('.sv-send');
  if(ch==='ph'){var f=$('.sm-phf',box);f.hidden=!f.hidden;b.setAttribute('aria-expanded',!f.hidden);if(!f.hidden)$('input[type=tel]',f).focus({preventScroll:true});longSide();return;}
  copy(smetaText());
  if(ch==='tg'){window.open('https://t.me/'+TEL,'_blank','noopener');PS.toast('Смета № '+nomer()+' скопирована. Вставьте её в чат Telegram.');}
  else PS.toast('Смета № '+nomer()+' скопирована. Вставьте её в чат Max на номер '+PHONE+'.');
  return;}
});
root.addEventListener('input',function(e){var t=e.target;if(t.matches('[data-g]')&&t.value!==''){setG(t.value);$$('[data-gq]',root).forEach(function(x){x.setAttribute('aria-pressed',+x.dataset.gq===S.g);});paramsChanged();}});
root.addEventListener('change',function(e){var t=e.target;if(t.matches('[data-g]')){setG(t.value);t.value=S.g;paramsChanged();}if(t.matches('[data-date]')){S.data=t.value;store.setOpt({data:S.data});renderSide();}});
root.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.matches('.sm-in:not([type=tel])')){e.preventDefault();e.target.blur();if(MODE==='tri'&&S.step===1)go(2);}});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeSheet();});
window.addEventListener('resize',function(){fitSide();});

/* «Готовый расчёт сразу»: открываемся с посчитанным набором, как калькулятор Аренды Плюс */
if(MODE==='srazu'&&!cartLines().length){if(!S.povod){S.povod='Свадьба';store.setOpt({povod:S.povod});}takeNabor(nabor(1));var tb0=body('tier');if(tb0)tb0.innerHTML=tiersH();var pb=body('par');if(pb)pb.innerHTML=paramsH();var nb0=body('nb');}
renderPane();renderSide();keepTg();
window.PS_SMETA={nabor:function(t){return nabor(t);},cart:cartLines,sum:totalOf,state:S,mode:MODE,go:go,text:smetaText};
})();
