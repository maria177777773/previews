/* Превью 01.12.2026: форма «Рассчитать стоимость», жёлтая или зелёная шапка. ?f=yellow | ?f=green */
(function(){
  var T='Рассчитаем стоимость за\u00a010\u00a0минут',L='Ответьте на несколько вопросов о мероприятии, и мы пришлём вам расчёт стоимости.',B='Рассчитать стоимость';
  var st=document.createElement('style');st.textContent=
   'html.f-green body #contact-dialog .cf-quiz-promise{background:#0aba59!important;color:#fff!important}'+
   'html.f-green body #contact-dialog .cf-quiz-promise :is(h2,p,span){color:#fff!important}'+
   '@media (max-width:560px){dialog[open] #cw-switch{top:12px!important;bottom:auto!important}}';
  document.head.appendChild(st);
  var q=new URLSearchParams(location.search),f=q.get('f')==='green'?'green':'yellow';
  function setF(x,push){f=x;document.documentElement.classList.toggle('f-green',x==='green');
    var sw=document.getElementById('cw-switch');if(sw)[].forEach.call(sw.querySelectorAll('button'),function(b){b.setAttribute('aria-pressed',String(b.dataset.f===x))});
    document.title=(x==='green'?'Зелёная':'Жёлтая')+' шапка формы «Рассчитать стоимость»';
    if(push){var u=new URL(location.href);u.searchParams.set('f',x);history.replaceState(null,'',u)}}
  function texts(){var d=document.getElementById('contact-dialog');if(!d)return;
    var h=d.querySelector('.cf-quiz-promise h2'),p=d.querySelector('.cf-quiz-promise p');
    if(h&&h.textContent!==T)h.textContent=T;if(p&&p.textContent!==L)p.textContent=L;
    var sw=document.getElementById('cw-switch');if(sw){var want=d.open?d:document.body;if(sw.parentNode!==want)want.appendChild(sw)}
    d.querySelectorAll('button').forEach(function(b){if(/Получить расч[её]т/.test(b.textContent))b.textContent=B})}
  window.cwOpenBrief=function(){var b=document.querySelector('.hero-actions [data-brief]');if(b)b.click();setTimeout(texts,0)};
  setF(f,false);
  document.addEventListener('DOMContentLoaded',function(){
    var sw=document.getElementById('cw-switch');
    if(sw)sw.addEventListener('click',function(e){var b=e.target.closest('button[data-f]');if(!b)return;e.stopPropagation();setF(b.dataset.f,true);var d=document.getElementById('contact-dialog');if(!d||!d.open)window.cwOpenBrief()});
    setF(f,false);
    new MutationObserver(texts).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['open']});
    if(q.get('open')!=='0'){var n=0;(function w(){var b=document.querySelector('.hero-actions [data-brief]');if(b&&window.__ccFormsReady!==false&&n>3){window.cwOpenBrief();}else if(n<60){n++;setTimeout(w,250);return}
      setTimeout(function(){var d=document.getElementById('contact-dialog');if(!d||!d.open){window.cwOpenBrief()}},900)})()}
  });
})();
