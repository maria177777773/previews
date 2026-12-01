/* events.js: фильтр наборов по числу гостей (на месте, без перезагрузки) */
(function(){
var $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
$$('.chips[data-for]').forEach(function(box){
 var ul=document.getElementById(box.dataset.for);if(!ul)return;
 var row=ul.parentNode.querySelector('.more-row'),btn=row&&row.querySelector('.more-b'),none=document.getElementById(box.dataset.for+'-none');
 box.addEventListener('click',function(e){var b=e.target.closest('.chip');if(!b)return;
  var g=b.dataset.g,n=0;
  $$('.chip',box).forEach(function(c){c.setAttribute('aria-pressed',c===b)});
  $$('li[data-g]',ul).forEach(function(li){var ok=g==='all'||li.dataset.g===g;li.classList.toggle('nf',!ok);if(ok)n++;});
  /* при фильтре показываем все подходящие, кнопка «Ещё наборы» прячется */
  if(g==='all'){ul.classList.toggle('all',!!(btn&&btn.getAttribute('aria-expanded')==='true'));}else{ul.classList.add('all');}
  if(row)row.style.display=g!=='all'?'none':'';
  if(none)none.hidden=n>0;
  ul.scrollLeft=0;});
});
})();
