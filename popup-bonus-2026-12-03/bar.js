/* Панель выбора варианта (внизу страницы): номера, компьютер/телефон 390, «Открыть окно». Данные вариантов тут же. */
(function(){
  var BASE='https://maria177777773.github.io/previews/popup-bonus-2026-12-03/';
  var REC=window.__BAR_REC||4;
  var V=window.__BAR_V||[];
  var MODE=window.__BAR_MODE||'desk';
  var B=document.createElement('div');B.id='pb-bar';
  var items='<a data-n="0" href="'+BASE+(MODE==='tel'?'tel/':'')+'#v0">Сейчас</a>';
  for(var i=1;i<=8;i++)items+='<a data-n="'+i+'" href="'+BASE+(MODE==='tel'?'tel/':'')+'#v'+i+'">'+i+(i===REC?' ★':'')+'</a>';
  B.innerHTML='<div class="pb-in"><div class="pb-head"><span class="pb-t"></span><span class="pb-rec">★ Рекомендую вариант '+REC+'</span></div><div class="pb-line"></div><div class="pb-row"><div class="pb-grp pb-v">'+items+'</div><div class="pb-grp pb-view"><a data-m="desk" href="'+BASE+'#v1">Компьютер</a><a data-m="tel" href="'+BASE+'tel/#v1">Телефон 390</a></div><div class="pb-grp pb-open"><button type="button"><span class="pb-lg">Открыть окно</span><span class="pb-sm">Окно</span></button></div></div></div>';
  function cur(){var m=/^#v(\d)/.exec(location.hash);var v=m?+m[1]:REC;return v>=0&&v<=8?v:REC}
  function sync(){
    var n=cur(),d=V[n]||{};
    [].forEach.call(B.querySelectorAll('.pb-v a'),function(a){a.setAttribute('aria-current',(+a.dataset.n===n)?'true':'false')});
    [].forEach.call(B.querySelectorAll('.pb-view a'),function(a){a.setAttribute('aria-current',a.dataset.m===MODE?'true':'false');a.href=BASE+(a.dataset.m==='tel'?'tel/':'')+'#v'+n});
    B.querySelector('.pb-t').textContent=n===0?'Сейчас: окно без бонуса':'Вариант '+n+': '+d.name;
    B.querySelector('.pb-line').innerHTML=n===0?'Так окно выглядит на сайте сейчас. Для сравнения.':'<b>Плюс:</b> '+d.plus+' <b>Минус:</b> '+d.minus+' <b>Оценка:</b> '+d.score;
    var f=window.__BAR_FRAME&&window.__BAR_FRAME();
    if(f&&f.contentWindow){try{f.contentWindow.location.hash='#v'+n}catch(e){}}
  }
  B.querySelector('.pb-open button').addEventListener('click',function(){
    var f=window.__BAR_FRAME&&window.__BAR_FRAME();
    try{(f&&f.contentWindow?f.contentWindow:window).__bonusOpen()}catch(e){}
  });
  B.querySelector('.pb-v').addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;e.preventDefault();location.hash='#v'+a.dataset.n});
  addEventListener('hashchange',function(){sync();pbh()});
  function pbh(){document.documentElement.style.setProperty('--pbh',B.offsetHeight+'px')}
  function mount(){document.body.appendChild(B);sync();pbh();addEventListener('resize',pbh);setTimeout(pbh,500);setTimeout(pbh,2000)}
  if(document.body)mount();else document.addEventListener('DOMContentLoaded',mount);
  window.__barSync=sync;
})();
