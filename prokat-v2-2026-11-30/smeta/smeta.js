/* Прокат Столица: смета v3. Шаги: гости и дата, повод, готовые наборы, позиции по отдельности, получить смету.
   Работает поверх window.PS (shared/app.js): store, openPopup, toast. Свой контейнер [data-smeta3]. */
(function(){
'use strict';
var PS=window.PS,root=document.querySelector('[data-smeta3]');if(!PS||!root)return;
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
var FOTO_MIN=500000,DELIV_MIN=350000,EARLY_DAYS=30,AKCII_URL='/previews/prokat-v2-2026-11-30/akcii/',ZKEY='prokat-smeta-zayavka';
var DNAME={mebel20:'Скидка 20% на мебель при аренде шатра',early:'Ранняя бронь: скидка 7%',zayavka:'Скидка 5% за заявку и звонок'};
/* дней до мероприятия из «дд.мм.гггг»; пусто или неверная дата: null */
function daysTo(str){
 var m=String(str||'').match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/);if(!m)return null;
 var y=+m[3],mo=+m[2]-1,d=+m[1],t=new Date(y,mo,d);if(t.getFullYear()!==y||t.getMonth()!==mo||t.getDate()!==d)return null;
 var n=new Date();return Math.round((t-new Date(n.getFullYear(),n.getMonth(),n.getDate()))/864e5);
}
function curOpt(){return {days:daysTo(S.data),zayavka:!!rj(ZKEY,false)};}
/* На заказ действует ОДНА скидка, самая большая: мебель −20% к шатру, ранняя бронь −7% (от 30 дней), заявка и звонок −5%. Не суммируются. */
function discounts(list,turnkey,opt){
 opt=opt||curOpt();
 var gross=sumOf(list),tent=list.some(function(r){return r.q>0&&isTent(r.it);}),mb=0;
 if(tent)list.forEach(function(r){if(r.it.razdel==='mebel')mb+=lineSum(r.it,r.q);});
 var c={mebel20:tent?Math.round(mb*0.2):0,early:(opt.days!=null&&opt.days>=EARLY_DAYS)?Math.round(gross*0.07):0,zayavka:opt.zayavka?Math.round(gross*0.05):0};
 var best='',bs=0;['mebel20','early','zayavka'].forEach(function(k){if(c[k]>bs){bs=c[k];best=k;}});
 var net=gross-bs;
 return {gross:gross,tent:tent,mebelBase:mb,cand:c,best:best,off:bs,applied:best?{k:best,name:DNAME[best],sum:bs}:null,
  mebel20:best==='mebel20'?bs:0,early7:best==='early'?bs:0,zayavka5:best==='zayavka'?bs:0,net:net,
  obedy:!!turnkey&&list.length>0,foto:net>=FOTO_MIN,fotoLeft:Math.max(0,FOTO_MIN-net),
  deliv:net>=DELIV_MIN,delivLeft:Math.max(0,DELIV_MIN-net)};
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
 if(d.applied)r+='<li class="sm-dl"><span>'+d.applied.name+'</span><b>−'+fmt(d.applied.sum)+' ₽</b></li>';
 if(d.deliv)r+='<li class="sm-dl"><span>Доставка</span><b>бесплатно</b></li>';
 if(d.obedy)r+='<li class="sm-dl"><span>Обеды для персонала</span><b>за наш счёт</b></li>';
 if(d.foto)r+='<li class="sm-dl"><span>Фотоотчёт с мероприятия</span><b>в подарок</b></li>';
 return r?'<ul class="sm-disc">'+r+'</ul>':'';
}
function fotoHint(a){var d=cartDisc(a),h='';
 if(d.net>0&&!d.deliv)h+='<p class="sm-fh">До бесплатной доставки: '+fmt(d.delivLeft)+' ₽</p>';
 if(d.net>0&&!d.foto)h+='<p class="sm-fh">До фотоотчёта в подарок: '+fmt(d.fotoLeft)+' ₽</p>';
 if(d.net>0&&!d.cand.early&&!d.cand.zayavka&&!d.applied)h+='<p class="sm-fh">Бронь за 30 дней и раньше: скидка 7%. Заявка и звонок: скидка 5%.</p>';
 else if(d.net>0&&!d.cand.early)h+='<p class="sm-fh">Бронь за 30 дней и раньше: скидка 7%.</p>';
 var n=(d.cand.mebel20?1:0)+(d.cand.early?1:0)+(d.cand.zayavka?1:0);
 if(n>1)h+='<p class="sm-fh">Скидки не суммируются, действует большая.</p>';
 return h;}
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
 return {t:t,name:names[t],tier:TIER[t],L:L,d:d,sum:d.net,foto:(L.filter(function(r){return !r.it.lyudi&&r.it.foto&&r.it.foto.length&&(r.it.razdel==='fotozony'||r.it.razdel==='shatry');}).pop()||L[0]).it};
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
function navH(back,mid,next){return '<div class="sm-nav"><div>'+(back?'<button type="button" class="btn btn-line" data-go="'+back+'">Назад</button>':'')+'</div><div class="sm-nav-m">'+(mid||'')+'</div><div>'+(next?'<button type="button" class="btn btn-red" data-go="'+next+'">Далее</button>':'')+'</div></div>';}

function paneH(n){
 if(n===1)return '<h2 class="sm-h">Гости и дата</h2><p class="sm-s">По числу гостей подберём шатёр, стулья, столы и звук.</p>'+
  '<div class="sm-f"><label class="sm-fl"><span>Сколько гостей</span><input class="sm-in" type="number" min="1" max="5000" inputmode="numeric" data-g value="'+S.g+'"></label>'+
  '<div class="sm-chips" role="group" aria-label="Быстрый выбор">'+[20,50,100,200].map(function(v){return '<button type="button" class="sm-chip" data-gq="'+v+'" aria-pressed="'+(S.g===v)+'">'+v+'</button>';}).join('')+'</div></div>'+
  '<div class="sm-f2"><label class="sm-fl"><span>Дата праздника</span><input class="sm-in" type="text" inputmode="numeric" maxlength="10" placeholder="дд.мм.гггг" autocomplete="off" data-datemask data-date value="'+esc(S.data)+'"></label>'+
  '<div class="sm-fl"><span>Срок аренды, суток</span>'+'<div class="sm-q sm-q-big" data-dni><button type="button" data-dd="-1" aria-label="Меньше">'+IC.m+'</button><output>'+S.dni+'</output><button type="button" data-dd="1" aria-label="Больше">'+IC.p+'</button></div></div></div>'+
  navH(0,'',2);
 if(n===2)return '<h2 class="sm-h">Выберите повод</h2><p class="sm-s">Под повод соберём готовые наборы.</p><div class="sm-pv" role="group" aria-label="Повод">'+POV.map(function(p){return '<button type="button" class="sm-pvb" data-pv="'+p+'" aria-pressed="'+(p===S.povod)+'">'+p+'</button>';}).join('')+'</div>'+
  '<div class="sm-where"><span>Где праздник</span><div class="sm-seg" role="group" aria-label="Где праздник"><button type="button" data-out="1" aria-pressed="'+outdoor()+'">На улице, нужен шатёр</button><button type="button" data-out="0" aria-pressed="'+!outdoor()+'">В помещении</button></div></div>'+
  navH(1,'',3);
 if(n===3){var cn=curNabor();return '<h2 class="sm-h">Готовые наборы'+(S.povod?': '+esc(S.povod.toLowerCase()):'')+' на '+S.g+' гостей</h2><p class="sm-s">Всё нужное уже собрано и посчитано. Возьмите набор и поменяйте любую позицию в смете.</p>'+
  '<div class="sm-nb">'+[0,1,2].map(function(t){var nb=nabor(t),on=cn&&cn.t===t&&cn.povod===S.povod&&cn.g===S.g,it=nb.foto,shown=nb.L.slice(0,4);
   return '<article class="sm-n'+(t===1?' sm-n-mid':'')+'"><div class="sm-ni"><img src="'+(it.foto[1]||it.foto[0])+'" alt="'+esc(it.name)+'" loading="lazy" width="400" height="300"><span class="sm-nt">'+nb.tier+'</span></div>'+
   '<div class="sm-nbd"><h3 class="sm-nn">'+esc(nb.name)+'</h3><p class="sm-np">от '+fmt(nb.sum)+' ₽</p><p class="sm-ng">≈ '+fmt(nb.sum/(S.g||1))+' ₽ на гостя'+(S.dni>1?', '+S.dni+' сут.':'')+'</p>'+(nb.d.applied?'<p class="sm-ng">'+nb.d.applied.name+': −'+fmt(nb.d.applied.sum)+' ₽</p>':'')+(nb.d.obedy?'<a class="sm-ak sm-ak-n" href="'+AKCII_URL+'">Обеды для персонала за наш счёт</a>':'')+
   '<ul class="sm-nl">'+shown.map(function(r){return '<li>'+esc(r.it.name)+(r.q>1?' <b>× '+r.q+'</b>':'')+'</li>';}).join('')+'</ul>'+
   '<details class="sm-nd"><summary>Весь состав и цены: '+nb.L.length+' поз.</summary><ul>'+nb.L.map(function(r){var it=r.it;return '<li class="sm-ndl">'+(it.lyudi?'<span class="sm-ndb"><span class="sm-ndt sm-ndt-ic">'+(IC[it.ic]||'')+'</span><span class="sm-ndn">'+esc(it.name)+' × '+r.q+' '+it.per+'</span></span>':'<button type="button" class="sm-ndb" data-open="'+esc(it.id)+'" aria-label="Открыть: '+esc(it.name)+'"><span class="sm-ndt">'+(it.foto&&it.foto[0]?'<img src="'+it.foto[0]+'" alt="" loading="lazy" width="72" height="72">':'')+'</span><span class="sm-ndn">'+esc(it.name)+' × '+r.q+'</span></button>')+'<b>'+(r.it.lyudi&&!r.it.rate?'по запросу':fmt(lineSum(r.it,r.q))+' ₽')+'</b></li>';}).join('')+(nb.d.applied?'<li><span>'+nb.d.applied.name+'</span><b>−'+fmt(nb.d.applied.sum)+' ₽</b></li>':'')+(nb.d.obedy?'<li><span>Обеды для персонала</span><b>за наш счёт</b></li>':'')+'</ul></details>'+
   '<button type="button" class="btn '+(on?'btn-line':'btn-red')+' sm-take" data-take="'+t+'">'+(on?'Набор в смете':'Взять набор')+'</button></div></article>';}).join('')+'</div>'+
  navH(2,'<button type="button" class="sm-lnk" data-go="4">Не подошло? Наберите по отдельности</button>',4);}
 if(n===4)return '<h2 class="sm-h">Позиции в аренду</h2><p class="sm-s">В каждом разделе три варианта под '+S.g+' гостей: дешевле, середина и лучше. Остальное по кнопке «Показать ещё».</p><p class="sm-akb">Закажите кейтеринг: доставка еды бесплатно. <a href="'+AKCII_URL+'">Все акции</a></p>'+
  CATS.map(function(c){var l=pool(c.k),k=S.shown[c.k]||3;if(!l.length)return '';
   return '<section class="sm-cat" data-cat="'+c.k+'"><h3 class="sm-ch">'+c.n+'</h3><div class="sm-g">'+l.slice(0,k).map(cardH).join('')+'</div>'+(l.length>k?'<div class="sm-more"><button type="button" class="btn btn-line" data-more="'+c.k+'">Показать ещё</button></div>':'')+'</section>';}).join('')+
  navH(3,'',5);
 if(n===5){var a=cartLines();return '<h2 class="sm-h">Получить смету</h2>'+(a.length?'<p class="sm-s">Смета № '+nomer()+' готова. Выберите, куда её прислать: менеджер проверит наличие на '+(S.data||'вашу дату')+' и посчитает доставку.</p>'+
  '<div class="sm-ch3"><button type="button" class="sm-chn sm-tg" data-ch="tg">'+IC.tg+'<span>Telegram</span></button><button type="button" class="sm-chn sm-mx" data-ch="max">'+IC.max+'<span>Max</span></button><button type="button" class="sm-chn sm-ph" data-ch="ph" aria-expanded="false">'+IC.ph+'<span>Телефон</span></button></div>'+
  '<form class="sm-phf" data-form novalidate hidden><label class="sm-fl"><span>Ваш телефон</span><input class="sm-in" type="tel" inputmode="tel" autocomplete="tel" placeholder="+7 (___) ___-__-__"></label><label class="sm-agree"><input type="checkbox" name="agree"><span>Согласен на обработку персональных данных, <a href="/previews/prokat-sajt/politika/" target="_blank" rel="noopener">политика</a></span></label><p class="f-err" role="alert"></p><button class="btn btn-red" type="submit">Жду звонка</button></form>'+
  '<p class="sm-s sm-or">Или позвоните: <a href="tel:'+TEL+'">'+PHONE+'</a></p>'+
  '<div class="sm-recap"><h3 class="sm-ch">Ваша смета</h3><ul>'+a.map(function(r){return '<li><span>'+esc(r.it.name)+' × '+r.q+'</span><b>'+(r.it.lyudi&&!r.it.rate?'по запросу':fmt(lineSum(r.it,r.q))+' ₽')+'</b></li>';}).join('')+discH(a).replace('<ul class="sm-disc">','').replace('</ul>','')+'</ul><p class="sm-rt">Итого от <b>'+fmt(totalOf(a))+' ₽</b></p>'+fotoHint(a)+'</div>'
  :'<p class="sm-s">В смете пока пусто. Возьмите готовый набор или добавьте позиции.</p><div class="sm-nav"><div><button type="button" class="btn btn-line" data-go="4">Назад</button></div><div class="sm-nav-m"></div><div><button type="button" class="btn btn-red" data-go="3">К наборам</button></div></div>')+
  (a.length?navH(4,'',0):'');}
 return '';
}

/* ---------- сводка справа: как корзина билетов ---------- */
function asideH(){
 var a=cartLines(),tot=totalOf(a),g=S.g,nb=curNabor(),groups={},order=[];
 a.forEach(function(r){var k=catOf(r.it);if(!groups[k]){groups[k]=[];order.push(k);}groups[k].push(r);});
 order.sort(function(x,y){return CATS.map(function(c){return c.k;}).indexOf(x)-CATS.map(function(c){return c.k;}).indexOf(y);});
 var meta=[g+' '+gw(g),S.data,S.povod,S.dni+' '+(S.dni===1?'сутки':'сут.')].filter(Boolean).join(' · ');
 return '<div class="sm-sh"><h2 class="sm-st">Ваша смета</h2><button type="button" class="sm-lnk sm-meta" data-go="1">'+esc(meta)+'</button></div>'+
  (nb?'<div class="sm-sn"><span>Набор «'+esc(nb.name)+'»</span><button type="button" class="sm-lnk" data-drop>Убрать набор</button></div>':'')+
  (a.length?'<div class="sm-sl">'+order.map(function(k){var l=groups[k],s=sumOf(l);
   return '<section class="sm-sg" data-g="'+k+'"><button type="button" class="sm-sgh" data-tog="'+k+'" aria-expanded="true"><span>'+CN[k]+'</span><em>'+(l.some(function(r){return r.it.lyudi&&!r.it.rate;})&&!s?'по запросу':fmt(s)+' ₽')+'</em></button><ul>'+l.map(function(r){var it=r.it,th=it.lyudi?'<span class="sm-rth sm-rth-ic">'+IC[it.ic]+'</span>':(it.foto&&it.foto[0]?'<button type="button" class="sm-rthb" data-open="'+esc(it.id)+'" aria-label="Открыть: '+esc(it.name)+'"><img class="sm-rth" src="'+it.foto[0]+'" alt="" loading="lazy" width="64" height="64"></button>':'<span class="sm-rth"></span>');
    var unit=it.lyudi?(it.rate?fmt(it.rate)+' ₽ × '+r.q+' '+it.per:r.q+' '+it.per+', по запросу'):fmt(it.price)+' ₽ × '+r.q+(S.dni>1?' × '+S.dni+' сут.':'');
    return '<li class="sm-r">'+th+'<div class="sm-rn"><span>'+esc(it.name)+'</span><small>'+unit+'</small></div><div class="sm-rr"><b>'+(it.lyudi&&!it.rate?'':fmt(lineSum(it,r.q))+' ₽')+'</b>'+qtyH(it.id,r.q)+'</div><button type="button" class="sm-rx" data-x="'+esc(it.id)+'" aria-label="Убрать: '+esc(it.name)+'">'+IC.x+'</button></li>';}).join('')+'</ul></section>';}).join('')+'</div>'
   :'<p class="sm-se">Пока пусто. Возьмите готовый набор на шаге 3 или добавьте позиции на шаге 4.</p>')+
  discH(a)+
  '<div class="sm-tot"><span>Итого от</span><b>'+fmt(tot)+' ₽</b></div>'+
  (tot&&g?'<p class="sm-pg">≈ '+fmt(tot/g)+' ₽ на гостя</p>':'')+fotoHint(a)+
  '<p class="sm-sd">'+(onRequest(a)?'Цены по запросу и ':'')+(cartDisc(a).deliv?'монтаж':'доставку с монтажом')+' посчитает менеджер по адресу.</p>'+
  (S.step<5?'<button type="button" class="btn btn-red sm-get" data-go="5"'+(a.length?'':' disabled')+'>Получить смету</button>':'');
}
function gw(n){var a=n%10,b=n%100;return a===1&&b!==11?'гость':a>=2&&a<=4&&(b<10||b>=20)?'гостя':'гостей';}

/* ---------- каркас ---------- */
root.innerHTML='<div class="sm"><div class="sm-l"><div class="sm-prog"><p class="sm-pn" aria-live="polite"></p><ol class="sm-ps">'+STEPS.map(function(n,i){return '<li><button type="button" data-go="'+(i+1)+'"><i></i><span>'+n+'</span></button></li>';}).join('')+'</ol></div><div class="sm-pane"></div></div>'+
 '<aside class="sm-r-col" aria-label="Ваша смета"><div class="sm-side"></div></aside></div>'+
 '<div class="sm-bar" hidden><div class="sm-bt"><small data-bn></small><b data-bt></b></div><button type="button" class="btn btn-red" data-go="5">Получить смету</button></div>';
var pane=$('.sm-pane',root),side=$('.sm-side',root),bar=$('.sm-bar',root),prog=$('.sm-prog',root),openG={};

function renderPane(){pane.innerHTML=paneH(S.step);pane.dataset.st=S.step;$('.sm',root).dataset.st=S.step;
 $('.sm-pn',root).textContent='Шаг '+S.step+' из '+STEPS.length+' · '+STEPS[S.step-1];
 $$('.sm-ps li',root).forEach(function(li,i){li.className=i+1<S.step?'done':i+1===S.step?'on':'';$('button',li).setAttribute('aria-current',i+1===S.step?'step':'false');});}
function renderSide(){side.innerHTML=asideH();fitSide();renderBar();}
/* сводка не крутится внутри: если не влезает в экран, сворачиваем разделы, кроме последнего тронутого */
var lastG='';
function fitSide(){
 side.classList.remove('sm-compact');
 if(matchMedia('(max-width:900px)').matches)return;
 var hh=parseInt(getComputedStyle(document.documentElement).getPropertyValue('--hh'))||90;
 if(side.offsetHeight>innerHeight-hh-32){side.classList.add('sm-compact');
  $$('.sm-sg',side).forEach(function(s){var k=s.dataset.g,on=openG[k]!=null?openG[k]:k===lastG;s.classList.toggle('open',on);$('.sm-sgh',s).setAttribute('aria-expanded',on);});}
 longSide();
}
function longSide(){var c=side.parentNode,hh=parseInt(getComputedStyle(document.documentElement).getPropertyValue('--hh'))||90;var lg=!matchMedia('(max-width:900px)').matches&&side.offsetHeight>innerHeight-hh-32;c.classList.toggle('sm-long',lg);c.style.top=lg?(innerHeight-side.offsetHeight-16)+'px':'';}
function renderBar(){var a=cartLines(),n=a.length;bar.hidden=!n||S.step===5;$('[data-bn]',bar).textContent=n+' поз.';$('[data-bt]',bar).textContent='от '+fmt(totalOf(a))+' ₽';document.body.classList.toggle('sm-has-bar',!bar.hidden);}
function updCards(){$$('.sm-c',pane).forEach(function(c){var it=BY[c.dataset.id]||PB[c.dataset.id];if(it)$('.sm-cc',c).innerHTML=ctrlH(it);});}
function updTake(){var cn=curNabor();$$('[data-take]',pane).forEach(function(b){var t=+b.dataset.take,on=cn&&cn.t===t&&cn.povod===S.povod&&cn.g===S.g;b.className='btn '+(on?'btn-line':'btn-red')+' sm-take';b.textContent=on?'Набор в смете':'Взять набор';});}
var busy=0;
function changed(){if(busy)return;busy=1;requestAnimationFrame(function(){busy=0;renderSide();if(S.step===4)updCards();if(S.step===3)updTake();});}
document.addEventListener('ps:change',changed);

function go(n){if(!n||n===S.step)return;
 if(n>=3&&!S.g){S.g=50;}
 S.step=n;renderPane();renderSide();
 var r=prog.getBoundingClientRect(),hh=(parseInt(getComputedStyle(document.documentElement).getPropertyValue('--hh'))||90)+12;
 if(r.top<hh||r.top>innerHeight*0.5)window.scrollTo({top:scrollY+r.top-hh,behavior:'smooth'});
 var h=$('.sm-h',pane);if(h){h.setAttribute('tabindex','-1');h.focus({preventScroll:true});}
}
function nomer(){var n=rj(NUMKEY,0);if(!n){n=1000+Math.floor(Math.random()*9000);wj(NUMKEY,n);}return n;}
function smetaText(){
 var a=cartLines(),d=cartDisc(a),ex=[];
 if(d.applied)ex.push(d.applied.name+': −'+fmt(d.applied.sum)+' ₽');
 if(d.deliv)ex.push('Доставка: бесплатно');
 if(d.obedy)ex.push('Обеды для персонала: за наш счёт');
 if(d.foto)ex.push('Фотоотчёт с мероприятия: в подарок');
 return ['Смета № '+nomer(),[S.povod,S.g+' '+gw(S.g),S.data,S.dni+' сут.'].filter(Boolean).join(', ')].concat(a.map(function(r){return r.it.name+' × '+r.q+(r.it.lyudi?' '+r.it.per:'')+' = '+(r.it.lyudi&&!r.it.rate?'по запросу':fmt(lineSum(r.it,r.q))+' ₽');}),ex,['Итого от '+fmt(totalOf(a))+' ₽']).join('\n');
}
function copy(t){try{if(navigator.clipboard){navigator.clipboard.writeText(t).catch(function(){});return;}}catch(e){}
 var x=document.createElement('textarea');x.value=t;x.style.position='fixed';x.style.opacity='0';document.body.appendChild(x);x.select();try{document.execCommand('copy');}catch(e){}x.remove();}

function setG(v){S.g=Math.max(1,Math.min(5000,Math.floor(+v||0)));store.setOpt({gosti:S.g});}

root.addEventListener('click',function(e){var t=e.target,b;
 if(b=t.closest('[data-go]')){e.preventDefault();go(+b.dataset.go);return;}
 if(b=t.closest('[data-gq]')){setG(b.dataset.gq);$('[data-g]',pane).value=S.g;$$('[data-gq]',pane).forEach(function(x){x.setAttribute('aria-pressed',x===b);});return;}
 if(b=t.closest('[data-dd]')){S.dni=Math.max(1,Math.min(30,S.dni+(+b.dataset.dd)));store.setOpt({dni:S.dni});$('[data-dni] output',pane).textContent=S.dni;return;}
 if(b=t.closest('[data-pv]')){S.povod=b.getAttribute('aria-pressed')==='true'?'':b.dataset.pv;store.setOpt({povod:S.povod});S.vnutri=null;try{localStorage.removeItem(VKEY);}catch(_){}
  $$('[data-pv]',pane).forEach(function(x){x.setAttribute('aria-pressed',x.dataset.pv===S.povod);});$$('[data-out]',pane).forEach(function(x){x.setAttribute('aria-pressed',(x.dataset.out==='1')===outdoor());});return;}
 if(b=t.closest('[data-out]')){S.vnutri=b.dataset.out==='0';wj(VKEY,S.vnutri);$$('[data-out]',pane).forEach(function(x){x.setAttribute('aria-pressed',x===b);});return;}
 if(b=t.closest('[data-take]')){var nb=nabor(+b.dataset.take),cn=curNabor();if(cn&&cn.t===nb.t&&cn.povod===S.povod&&cn.g===S.g)return;takeNabor(nb);PS.toast('Набор «'+nb.name+'» в смете. Любую позицию можно поменять в смете.');return;}
 if(t.closest('[data-drop]')){dropNabor();return;}
 if(b=t.closest('[data-add]')){var id=b.dataset.add,it=BY[id]||PB[id];lastG=catOf(it);setQty(id,+b.dataset.q||1);return;}
 if(b=t.closest('.sm-q [data-d]')){var q=b.closest('.sm-q'),id2=q.dataset.id,it2=BY[id2]||PB[id2];if(it2)lastG=catOf(it2);setQty(id2,qtyOf(id2)+(+b.dataset.d));return;}
 if(b=t.closest('[data-x]')){setQty(b.dataset.x,0);return;}
 if(b=t.closest('[data-tog]')){var s=b.closest('.sm-sg'),on=!s.classList.contains('open');openG[s.dataset.g]=on;s.classList.toggle('open',on);b.setAttribute('aria-expanded',on);longSide();return;}
 if(b=t.closest('[data-more]')){var k=b.dataset.more,sec=b.closest('.sm-cat'),l=pool(k),cur=S.shown[k]||3,nx=Math.min(l.length,cur+3);S.shown[k]=nx;
  $('.sm-g',sec).insertAdjacentHTML('beforeend',l.slice(cur,nx).map(cardH).join(''));if(nx>=l.length)b.parentNode.remove();return;}
 if(b=t.closest('[data-open]')){PS.openPopup(b.dataset.open,b);return;}
 if(b=t.closest('[data-ch]')){var ch=b.dataset.ch;
  if(ch==='ph'){var f=$('.sm-phf',pane);f.hidden=!f.hidden;b.setAttribute('aria-expanded',!f.hidden);if(!f.hidden)$('input[type=tel]',f).focus({preventScroll:true});return;}
  copy(smetaText());
  if(ch==='tg'){window.open('https://t.me/'+TEL,'_blank','noopener');PS.toast('Смета № '+nomer()+' скопирована. Вставьте её в чат Telegram.');}
  else PS.toast('Смета № '+nomer()+' скопирована. Вставьте её в чат Max на номер '+PHONE+'.');
  return;}
});
root.addEventListener('input',function(e){var t=e.target;if(t.matches('[data-g]')){if(t.value!==''){setG(t.value);$$('[data-gq]',pane).forEach(function(x){x.setAttribute('aria-pressed',+x.dataset.gq===S.g);});}}});
root.addEventListener('change',function(e){var t=e.target;if(t.matches('[data-g]')){setG(t.value);t.value=S.g;}if(t.matches('[data-date]')){S.data=t.value;store.setOpt({data:S.data});renderSide();}});
root.addEventListener('submit',function(e){if(!e.target.matches('.sm-phf'))return;setTimeout(function(){if(e.target.isConnected&&!e.target.querySelector('.f-ok'))return;wj(ZKEY,true);renderSide();},0);});
root.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.matches('.sm-in:not([type=tel])')){e.preventDefault();go(S.step+1);}});
bar.addEventListener('click',function(e){if(e.target.closest('[data-go]'))go(5);});
window.addEventListener('resize',function(){fitSide();});

renderPane();renderSide();
window.PS_SMETA={daysTo:daysTo,nabor:function(t){return nabor(t);},cart:cartLines,sum:totalOf,gross:sumOf,disc:discounts,cartDisc:cartDisc,go:go,state:S,pool:pool,cap:cap,text:smetaText};
})();
