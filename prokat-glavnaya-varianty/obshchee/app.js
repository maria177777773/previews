/* Прокат Столица: общий скрипт концепций главной */
(function(){
var PS=window.PS||{};
var nb=' ';
PS.fmt=function(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,nb)+nb+'₽'};
PS.item=function(id){for(var i=0;i<PS.items.length;i++)if(PS.items[i].id===id)return PS.items[i];return null};
PS.src=function(id,l){return 'https://cdn.kp-catalyst.ru/previews/prokat-glavnaya-varianty/img/'+id+'-'+(l||'c')+'.webp'};
PS.qty=function(s){return s.replace(/ ×1$/,'').replace(/ ×(\d+)$/,', $1 шт.')};
PS.price=function(it){
  if(!it||!it.price)return '<p class="card-n">Цену назовёт менеджер</p>';
  return '<p class="card-p">от '+PS.fmt(it.price)+' <small>за '+(it.unit||'сутки')+'</small></p>'};
PS.card=function(id,l){var it=PS.item(id);if(!it)return '';
  return '<article class="card"><img src="'+PS.src(id,l)+'" alt="'+it.name+'" width="'+(it.w||960)+'" height="'+(it.h||640)+'" loading="lazy" decoding="async">'+
  '<div class="card-b"><h3 class="card-t">'+it.name+'</h3>'+(it.spec?'<p class="card-s">'+it.spec+'</p>':'')+PS.price(it)+
  '<button class="btn btn-line" type="button" data-add="'+id+'">В смету</button></div></article>'};
PS.fill=function(sel,html){var el=document.querySelector(sel);if(el)el.innerHTML=html};

/* смета: счётчик в шапке и в нижней панели */
var smeta=[];
function upd(){var n=smeta.length;document.querySelectorAll('[data-smeta-n]').forEach(function(e){e.textContent=n;e.hidden=!n})}
document.addEventListener('click',function(e){
  var b=e.target.closest('[data-add]');if(!b)return;
  var id=b.getAttribute('data-add');
  if(smeta.indexOf(id)<0){smeta.push(id);b.textContent='В смете';b.classList.add('btn-main')}
  else{smeta.splice(smeta.indexOf(id),1);b.textContent='В смету';b.classList.remove('btn-main')}
  upd()});

/* маска телефона: +7 (925) 123-45-67 */
function mask(v){var d=v.replace(/\D/g,'');
  if(d.length>10&&(d[0]==='7'||d[0]==='8'))d=d.slice(1);
  d=d.slice(0,10);var o='';
  if(d.length)o='('+d.slice(0,3);
  if(d.length>=3)o+=') '+d.slice(3,6);
  if(d.length>=6)o+='-'+d.slice(6,8);
  if(d.length>=8)o+='-'+d.slice(8,10);
  return o}
document.addEventListener('input',function(e){if(e.target.matches('[data-tel]'))e.target.value=mask(e.target.value)});
document.addEventListener('paste',function(e){if(!e.target.matches('[data-tel]'))return;e.preventDefault();
  e.target.value=mask((e.clipboardData||window.clipboardData).getData('text'))});

/* заявка: в макете не отправляется, показываем ответ */
document.addEventListener('submit',function(e){var f=e.target;if(!f.matches('[data-zayavka]'))return;e.preventDefault();
  var t=f.querySelector('[data-tel]');if(t&&t.value.replace(/\D/g,'').length<10){t.focus();return}
  f.innerHTML='<p class="zf-done">Спасибо. Менеджер перезвонит, подтвердит дату и состав.</p>'});
document.addEventListener('DOMContentLoaded',upd);
})();
