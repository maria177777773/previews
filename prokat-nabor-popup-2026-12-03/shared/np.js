/* Сравнение вариантов блока «Готовые наборы», 03.12.2026 */
(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var fmt=function(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')};
var esc=function(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var V={
 1:{n:'V1 Раскрытие с кнопками',h:'V1 «Раскрытие на месте» с кнопками внизу',
  w:'Самый знакомый вариант: раскрытие и цена внизу как сейчас, в конце списка две большие кнопки заявки.',
  p:['Раскрытие и цена внизу остаются такими, как нравятся сейчас','Кнопка заявки стоит ровно там, где человек дочитал состав и увидел итог','Ничего не перекрывает страницу, соседние наборы рядом'],
  m:['На телефоне набор из 13 позиций растягивает страницу на несколько экранов','Пока листаешь длинный состав, кнопок заявки не видно до самого низа'],o:'7 из 10'},
 2:{n:'V2 Набор в окне',h:'V2 «Набор в окне»',
  w:'Набор открывается красивым окном: фото, состав плитками по 3 в ряд, цена и кнопки всегда закреплены внизу.',
  p:['Состав с крупными фото читается за один взгляд, страница не растягивается','Цена и две кнопки видны всё время, листать до конца не нужно','Закрыл окно и остался на том же месте среди наборов'],
  m:['Лишний шаг: сначала открыть окно, два набора рядом не сравнить','Раскрытия на месте, которое нравится сейчас, больше нет'],o:'8 из 10'},
 3:{n:'V3 Раскрытие и итог внизу экрана',h:'V3 «Раскрытие на месте» с закреплённым итогом',
  w:'Раскрытие как сейчас, но пока листаешь открытый набор, внизу экрана едет плашка с ценой и двумя кнопками.',
  p:['Сохраняет то, что нравится: раскрытие на месте и цену внизу','На телефоне цена и «Заказать набор» видны на каждом экране длинного состава','Без окон и лишних шагов, кнопки внизу набора тоже есть'],
  m:['Плашка появляется только при открытом наборе, кто не раскрыл, её не увидит','На телефоне плашка на время заменяет нижние кнопки связи'],o:'9 из 10'}
};
var REC='Рекомендую V3: оставляет любимое раскрытие на месте и держит цену с кнопкой заявки перед глазами. Второй по силе V2, если важнее короткая страница.';
var q=new URLSearchParams(location.search),v=+q.get('v');if(!V[v])v=1;
document.documentElement.setAttribute('data-npv',v);

/* полоса переключателя и оценки */
var base=location.pathname;
var strip=document.createElement('div');strip.className='npv';strip.setAttribute('role','region');strip.setAttribute('aria-label','Варианты блока наборов');
var sw=Object.keys(V).map(function(k){return '<a href="'+base+'?v='+k+'#nabor-svadba-na-100-gostej" aria-current="'+(+k===v)+'">'+V[k].n+'</a>'}).join('');
var c=V[v];
strip.innerHTML='<div class="npv-in"><span class="npv-t">Готовые наборы: выберите вариант</span><nav class="npv-sw">'+sw+'</nav><div class="npv-go"><a href="#nabor-svadba-na-100-gostej">К наборам</a><button type="button" class="npv-ob" aria-expanded="true" aria-controls="npvO">Оценка</button></div></div>'+
 '<div class="npv-o" id="npvO"><h3>'+c.h+'. Оценка '+c.o+'</h3><p>'+c.w+'</p><div class="npv-cols"><div><b>Плюсы</b><ul>'+c.p.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul></div><div><b>Минусы</b><ul>'+c.m.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul></div></div><p class="npv-r">'+REC+'</p></div>';
document.body.insertBefore(strip,document.body.firstChild);
$('.npv-ob',strip).addEventListener('click',function(){var o=$('#npvO'),h=!o.hidden;o.hidden=h;this.setAttribute('aria-expanded',!h)});

var cards=$$('#nabory .sc');
var setOf=function(card){var b=$('.sc-order',card);return b?{n:b.dataset.set,s:b.dataset.sum}:{n:$('h3',card).textContent,s:''}};
var leadBtns=function(card,talkTxt){var s=setOf(card);
 return '<button class="btn btn-red sc-order" type="button" data-set="'+esc(s.n)+'" data-sum="'+esc(s.s)+'">Заказать набор</button>'+
        '<button class="btn btn-line sc-order np-talk" type="button" data-set="'+esc(s.n)+'" data-sum="'+esc(s.s)+'" data-mode="talk">'+talkTxt+'</button>';};

/* утверждённое окно заявки: режим «обсудить» */
var obg=$('#obg'),fo=obg&&$('form[data-order]',obg);
if(fo){var hid=document.createElement('input');hid.type='hidden';hid.name='tema';fo.appendChild(hid);
 document.addEventListener('click',function(e){var b=e.target.closest('.sc-order');if(!b)return;var t=b.dataset.mode==='talk';
  $('.o-k',fo).textContent=t?'Вопрос по набору':'Заявка на набор';hid.value=t?'Обсудить набор':'Заказать набор';
  $('.o-go',fo).textContent=t?'Жду звонка менеджера':'Отправить заявку';});}

/* V1 и V3: кнопки внизу раскрытого набора */
if(v===1||v===3){cards.forEach(function(card){var tot=$('.sc-tot',card);if(!tot)return;var d=document.createElement('div');d.className='np-lead';d.innerHTML=leadBtns(card,'Обсудить с менеджером');tot.parentNode.insertBefore(d,tot.nextSibling);});}

/* V3: закреплённый итог внизу экрана */
if(v===3){var dock=document.createElement('div');dock.className='np-dock';dock.setAttribute('aria-hidden','true');document.body.appendChild(dock);var cur=null;
 var paint=function(card){var s=setOf(card);dock.innerHTML='<div class="np-dock-in"><div class="np-dock-t"><span class="np-dock-n">'+esc(s.n)+'</span><span class="np-dock-p">'+fmt(s.s)+' ₽<small>за сутки</small></span></div>'+leadBtns(card,'Обсудить')+'</div>';};
 var upd=function(){var vh=innerHeight,pick=null;$$('#nabory .sc.open').forEach(function(card){var so=$('.sc-sost',card),ld=$('.np-lead',card);if(!so||!ld)return;var r=so.getBoundingClientRect(),l=ld.getBoundingClientRect();
   if(r.top<vh*0.8&&r.bottom>vh*0.3&&!(l.top<vh&&l.bottom>0))pick=card;});
  if(pick!==cur){cur=pick;if(pick)paint(pick);}var on=!!pick;dock.classList.toggle('on',on);dock.setAttribute('aria-hidden',!on);document.body.classList.toggle('np-dock-on',on);};
 addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);document.addEventListener('click',function(e){if(e.target.closest('.sc-more'))setTimeout(upd,60)});upd();}

/* V2: набор в окне */
if(v===2){
 var m=document.createElement('div');m.className='npm';m.hidden=true;
 m.innerHTML='<div class="npm-w" role="dialog" aria-modal="true" aria-labelledby="npmH"><div class="npm-top"></div><button class="npm-x" type="button" aria-label="Закрыть">×</button><div class="npm-s"></div><div class="npm-f"></div></div>';
 document.body.appendChild(m);var last=null;
 cards.forEach(function(card){var b=$('.sc-more',card);if(!b)return;var n=document.createElement('button');n.type='button';n.className='btn btn-line np-see';n.textContent='Смотреть набор';b.parentNode.replaceChild(n,b);});
 var open=function(card,from){last=from;var s=setOf(card),img=$('.sc-img img',card),meta=$$('.sc-m span',card).map(function(x){return x.textContent});
  if(!meta.length){var mt=$('.sc-m',card);if(mt)meta=[mt.textContent];}
  var items=$$('.sc-i li',card).map(function(li){var th=$('.r-th img',li);return{id:li.dataset.id,n:li.dataset.n,p:+li.dataset.p,q:+li.dataset.q,img:th?th.getAttribute('src'):''}});
  var tiles=items.map(function(it){return '<li><button class="npm-t" type="button" data-item="'+esc(it.id)+'" data-q="'+it.q+'"><span class="npm-t-i"><img src="'+esc(it.img)+'" alt="" width="400" height="300" loading="lazy"></span><span class="npm-t-b"><span class="npm-t-n">'+esc(it.n)+'</span><span class="npm-t-c">'+it.q+' × '+fmt(it.p)+' ₽ = <b>'+fmt(it.q*it.p)+' ₽</b></span></span></button></li>'}).join('');
  $('.npm-s',m).innerHTML='<div class="npm-hd"><div class="npm-im"><img src="'+esc(img?img.getAttribute('src'):'')+'" alt="'+esc(img?img.alt:'')+'" width="900" height="600"></div><div class="npm-tx"><p class="npm-k">Готовый набор</p><h2 class="npm-h" id="npmH">'+esc(s.n)+'</h2><ul class="npm-m">'+meta.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul><p class="npm-p">'+fmt(s.s)+' ₽<small>за сутки</small></p></div></div><h3 class="npm-sh">Что входит в набор</h3><ul class="npm-g">'+tiles+'</ul>';
  $('.npm-top',m).textContent=s.n;
  $('.npm-f',m).innerHTML='<div class="npm-f-t"><span class="npm-f-l">Цена набора</span><span class="npm-f-p">'+fmt(s.s)+' ₽<small>за сутки</small></span></div>'+leadBtns(card,'Связаться');
  m.hidden=false;document.documentElement.classList.add('np-lock');$('.npm-s',m).scrollTop=0;$('.npm-x',m).focus({preventScroll:true});};
 var close=function(){m.hidden=true;document.documentElement.classList.remove('np-lock');document.body.style.overflow='';if(last)last.focus({preventScroll:true});};
 document.addEventListener('click',function(e){var b=e.target.closest('.np-see');if(b){e.preventDefault();open(b.closest('.sc'),b);return;}
  if(!m.hidden&&(e.target===m||e.target.closest('.npm-x')))close();});
 /* Esc закрывает только верхнее окно: форма заявки и карточка позиции лежат выше */
 addEventListener('keydown',function(e){if(m.hidden||e.key!=='Escape')return;var pbg=$('#pbg');if((obg&&!obg.hidden)||(pbg&&!pbg.hidden))return;close();},true);
 /* после закрытия формы или карточки позиции страница под окном остаётся неподвижной */
 [obg,$('#pbg')].forEach(function(x){if(!x)return;new MutationObserver(function(){if(!m.hidden&&x.hidden)document.body.style.overflow='hidden';}).observe(x,{attributes:true,attributeFilter:['hidden']});});
 if(q.get('open')){var t=$('#'+q.get('open')+' .np-see');if(t)setTimeout(function(){open(t.closest('.sc'),t)},200);}
}
})();
