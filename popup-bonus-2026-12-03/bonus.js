/* Предпросмотр: вставляет в окно ухода (#kv-help-pop) бонус выбранного варианта (#v0..#v8) */
(function(){
  var GIFT='<svg class="gi" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/></svg>';
  var IC='<span class="ic">'+GIFT+'</span>', N='<b class="n">−5%</b>', T='при бронировании через эту форму';
  var DEF=window.__BONUS_DEFAULT||window.__BAR_REC||4;
  function cur(){var m=/^#v(\d)/.exec(location.hash);var v=m?+m[1]:DEF;return v>=0&&v<=8?v:DEF}
  function wipe(root){[].forEach.call(root.querySelectorAll('.bn,.bn-bi'),function(e){e.remove()})}
  function html(v){
    switch(v){
      case 1:return '<div class="bn bn1" role="note">'+IC+'<span>'+N+' '+T+'</span></div>';
      case 2:return '<div class="bn bn2" role="note">'+IC+'<span>'+N+' '+T+'</span></div>';
      case 3:return '<div class="bn bn3" role="note">'+IC+'<span>'+N+' '+T+'</span></div>';
      case 4:return '<div class="bn bn4" role="note"><i class="k k1"></i><i class="k k2"></i><i class="k k3"></i><i class="k k4"></i><i class="p"></i><div class="l n">−5%</div><div class="r">'+IC+'<span>'+T+'</span></div></div>';
      case 5:return '<div class="bn bn5" role="note">'+IC+N+'<span class="t">'+T+'</span></div>';
      case 6:return '<div class="bn bn6" role="note">'+IC+'<span>'+N+' '+T+'</span></div>';
      case 7:return '<div class="bn bn7" role="note">'+IC+'<div><div class="t1 n">Дарим −5%</div><div class="t2">'+T+'</div></div></div>';
      case 8:return '<div class="bn bn8" role="note">'+IC+'<span>'+N+' '+T+'</span></div>';
    }return '';
  }
  function mk(h){var d=document.createElement('div');d.innerHTML=h;return d.firstChild}
  function apply(){
    var root=document.getElementById('kv-help-pop');if(!root)return;
    var v=cur();root.setAttribute('data-bv',v);wipe(root);
    var pop=root.querySelector('.pop'),f=root.querySelector('.f');if(!pop||!f)return;
    if(v===0)return;
    var el=mk(html(v));
    if(v===1||v===2)pop.appendChild(el);
    else if(v===3){f.querySelector('.row').insertAdjacentElement('afterend',el);var s=f.querySelector('.send');var g=mk('<svg class="bn-bi" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/></svg>');s.insertBefore(g,s.firstChild)}
    else if(v===6)f.querySelector('.row').insertAdjacentElement('afterend',el);
    else if(v===8)f.querySelector('h3').insertAdjacentElement('afterend',el);
    else f.querySelector('.cons').insertAdjacentElement('afterend',el);
  }
  window.__bonusApply=apply;
  window.__bonusOpen=function(){if(window.ccFormaV1&&window.ccFormaV1.open){window.ccFormaV1.open();apply();return true}return false};
  new MutationObserver(function(){var r=document.getElementById('kv-help-pop');if(r&&r.getAttribute('data-bv')!==String(cur()))apply()}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['data-bv']});
  addEventListener('hashchange',function(){if(!window.__bonusOpen())return;apply()});
  /* окно открывается само один раз после загрузки */
  var of=window.fetch;window.fetch=function(u){if(String(u).indexOf('/api/lead')>-1){return Promise.resolve(new Response('{"ok":true}',{status:200,headers:{'Content-Type':'application/json'}}))}return of.apply(this,arguments)};
  var n=0;addEventListener('load',function(){(function t(){if(window.ccFormaV1&&window.ccFormaV1.open){window.__bonusOpen()}else if(n++<80)setTimeout(t,200)})()});
})();
