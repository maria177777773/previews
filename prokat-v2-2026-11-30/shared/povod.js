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
})();
