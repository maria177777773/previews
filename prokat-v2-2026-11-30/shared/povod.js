/* Страницы поводов v3: «Взять набор», вещь из набора отдельно, «Смотреть ещё наборы», «Подобрать» специалиста. Работает поверх window.PS. */
(function(){
'use strict';
var PS=window.PS;if(!PS)return;
var $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
document.addEventListener('click',function(e){
 var t=e.target,b;
 if(b=t.closest('[data-take]')){
  var a;try{a=JSON.parse(b.getAttribute('data-take'));}catch(_){return;}
  a.forEach(function(r){var q=PS.store.qty(r[0]);if(q<r[1])PS.store.set(r[0],r[1]);});
  if(b.dataset.povod)PS.store.setOpt({povod:b.dataset.povod});
  try{localStorage.setItem('prokat-smeta-nabor-stranica',JSON.stringify({name:b.dataset.name,povod:b.dataset.povod,skidka:10,sostav:a}));}catch(_){}
  b.textContent='Набор в смете';b.classList.remove('btn-red');b.classList.add('btn-line');
  PS.toast('Набор «'+b.dataset.name+'» в смете');
  var go=document.createElement('a');go.className='btn btn-red nb-take';go.href=PS.smetaUrl();go.textContent='Открыть смету';
  if(!b.nextElementSibling||!b.nextElementSibling.matches('a.nb-take'))b.after(go);
  return;
 }
 if(b=t.closest('[data-one]')){PS.openPopup(b.dataset.one,b);return;}
 if(b=t.closest('[data-nb-more]')){$$('.nb[data-more]').forEach(function(x){x.hidden=false;});b.parentNode.hidden=true;return;}
 if(b=t.closest('[data-ly]')){var c=document.querySelector('#konsult [name=comment]');if(c)c.value='Нужен специалист: '+b.dataset.ly;}
});

/* Правки 5: «Рассчитать бюджет» раскрывает калькулятор под кнопкой. Наборы берём из карточек .nb страницы, страница не прыгает. */
(function(){
var NB=' ',FREE=350000;
var rub=function(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,NB)+NB+'₽';};
var sets=function(){return [].slice.call(document.querySelectorAll('.nb')).map(function(c,i){
 var tk=c.querySelector('[data-take]'),pr=c.querySelector('.nb-pr b'),t=c.querySelector('.nb-t'),a=[];
 try{a=JSON.parse(tk.getAttribute('data-take'));}catch(_){}
 return {i:i,name:t?t.textContent:'',price:pr?parseInt(pr.textContent.replace(/\D/g,''),10)||0:0,sostav:a,povod:tk?tk.dataset.povod:''};
}).filter(function(s){return s.price>0;});};
var build=function(p){
 var S=sets();if(!S.length){p.innerHTML='<p class="bud-n">Наборы на странице не нашлись, откройте смету.</p>';return;}
 var id=p.id,h='<div class="bud-t">Предварительный бюджет</div><div class="bud-g"><label class="bud-fl"><span>Гостей</span><input type="number" min="1" max="3000" value="50" inputmode="numeric" data-bud-g></label></div><fieldset class="bud-s"><legend>Что берём</legend>';
 S.forEach(function(s,k){h+='<label class="bud-o"><input type="checkbox" value="'+k+'"'+(k===0?' checked':'')+'><span class="bud-on">'+s.name.replace(/</g,'&lt;')+'</span><span class="bud-op">'+rub(s.price)+'</span></label>';});
 h+='</fieldset><dl class="bud-r"><div><dt>Итого за сутки</dt><dd data-bud-sum></dd></div><div><dt>На гостя</dt><dd data-bud-per></dd></div></dl><p class="bud-d" data-bud-dost></p><a class="btn btn-red bud-go" href="'+PS.smetaUrl()+'" data-bud-go>Открыть смету</a>';
 p.innerHTML=h;p._sets=S;calc(p);
};
var calc=function(p){
 var S=p._sets||[],sum=0,g=Math.max(0,Math.floor(+p.querySelector('[data-bud-g]').value||0));
 [].forEach.call(p.querySelectorAll('.bud-o input'),function(c){if(c.checked)sum+=S[+c.value].price;});
 p.querySelector('[data-bud-sum]').textContent=rub(sum);
 p.querySelector('[data-bud-per]').textContent=g&&sum?rub(sum/g):'укажите гостей';
 p.querySelector('[data-bud-dost]').textContent=sum>=FREE?'Доставка по Москве и области бесплатно.':'Доставка по Москве и области считается по адресу, бесплатно от '+rub(FREE)+', осталось '+rub(FREE-sum)+'.';
};
document.addEventListener('click',function(e){
 var b=e.target.closest('[data-bud-btn]');
 if(b){var p=document.getElementById(b.getAttribute('aria-controls'));if(!p)return;
  var open=b.getAttribute('aria-expanded')!=='true';
  if(open&&!p._sets)build(p);
  b.setAttribute('aria-expanded',open?'true':'false');p.hidden=!open;return;}
 var go=e.target.closest('[data-bud-go]');
 if(go){var q=go.closest('[data-bud]'),S=q._sets||[],m={},nm=[],pv='';
  [].forEach.call(q.querySelectorAll('.bud-o input'),function(c){if(!c.checked)return;var s=S[+c.value];nm.push(s.name);pv=pv||s.povod;s.sostav.forEach(function(r){m[r[0]]=Math.max(m[r[0]]||0,r[1]);});});
  var a=Object.keys(m).map(function(k){return [k,m[k]];});
  a.forEach(function(r){var n=PS.store.qty(r[0]);if(n<r[1])PS.store.set(r[0],r[1]);});
  var g=+q.querySelector('[data-bud-g]').value;if(g>0)PS.store.setOpt({gosti:Math.floor(g)});
  if(pv)PS.store.setOpt({povod:pv});
  if(a.length)try{localStorage.setItem('prokat-smeta-nabor-stranica',JSON.stringify({name:nm.join(', '),povod:pv,skidka:10,sostav:a}));}catch(_){}
 }
});
document.addEventListener('input',function(e){var q=e.target.closest&&e.target.closest('[data-bud]');if(q&&q._sets)calc(q);});
document.addEventListener('change',function(e){var q=e.target.closest&&e.target.closest('[data-bud]');if(q&&q._sets)calc(q);});
})();
})();
