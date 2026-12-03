/* Каталист: плавные переходы по меню (27.11.2026). Один файл на все страницы.
   Клик по ссылке меню/подвала на ТОЙ ЖЕ странице: плавная прокрутка (~0,6 с, easing) вместо прыжка.
   Переход на другую страницу: короткое растворение (см. site-tweaks.css, @view-transition). */
(function(){
  if(window.__ccTweaks)return;window.__ccTweaks=1;
  var root=document.documentElement;
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
  var raf=0,stopFn=null;
  function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
  function maxY(){return Math.max(0,root.scrollHeight-window.innerHeight)}
  function jump(y){var pb=root.style.scrollBehavior;root.style.scrollBehavior='auto';window.scrollTo(0,y);root.style.scrollBehavior=pb}
  function glide(to){
    to=Math.max(0,Math.min(to,maxY()));
    var from=window.pageYOffset;
    if(stopFn)stopFn();
    if(reduce||Math.abs(to-from)<4){jump(to);return}
    var dur=Math.min(900,Math.max(450,Math.abs(to-from)*.35));
    var t0=performance.now(),pb=root.style.scrollBehavior;
    root.style.scrollBehavior='auto';
    var evs=['wheel','touchstart','keydown','mousedown'];
    function stop(){cancelAnimationFrame(raf);root.style.scrollBehavior=pb;evs.forEach(function(e){window.removeEventListener(e,stop)});stopFn=null}
    stopFn=stop;
    evs.forEach(function(e){window.addEventListener(e,stop,{passive:true,once:true})});
    (function step(now){
      var p=Math.min(1,(now-t0)/dur);
      window.scrollTo(0,from+(to-from)*ease(p));
      if(p<1)raf=requestAnimationFrame(step);else stop();
    })(t0);
  }
  function norm(p){return p.replace(/index\.html$/,'').replace(/\/+$/,'')||'/'}
  function inMenu(path){
    for(var i=0;i<path.length;i++){var n=path[i];
      if(!n||!n.id&&!n.classList)continue;
      if(n.id==='catalyst-site-navigation'||n.id==='catalyst-site-footer')return true;
      if(n.classList&&(n.classList.contains('header-proto')||n.classList.contains('topline')))return true;}
    return false;
  }
  function targetY(hash){
    if(!hash||hash==='#')return 0;
    var id;try{id=decodeURIComponent(hash.slice(1))}catch(e){id=hash.slice(1)}
    var el=document.getElementById(id)||document.getElementsByName(id)[0];
    if(!el)return null;
    var y0=window.pageYOffset,pb=root.style.scrollBehavior;root.style.scrollBehavior='auto';
    el.scrollIntoView({block:'start',behavior:'instant'});
    var y1=window.pageYOffset;window.scrollTo(0,y0);root.style.scrollBehavior=pb;
    return y1;
  }
  document.addEventListener('click',function(e){
    if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    var path=e.composedPath?e.composedPath():[];
    var a=null;for(var i=0;i<path.length;i++){if(path[i]&&path[i].tagName==='A'&&path[i].hasAttribute('href')){a=path[i];break}}
    if(!a||!inMenu(path))return;
    var u;try{u=new URL(a.getAttribute('href'),location.href)}catch(x){return}
    if(u.origin!==location.origin||norm(u.pathname)!==norm(location.pathname))return;
    if(a.hasAttribute('download')||a.dataset.form)return;
    if(u.search!==location.search)return;
    var hasTarget=targetY(u.hash);
    if(hasTarget===null)return;
    e.preventDefault();
    if(u.hash&&u.hash!==location.hash){try{history.pushState(null,'',u.pathname+u.search+u.hash)}catch(x){}}
    /* на телефоне шторка меню закрывается и возвращает позицию сама, ждём её и считаем цель заново */
    setTimeout(function(){var y=targetY(u.hash);glide(y===null?0:y)},window.innerWidth<=1100?140:0);
  },false);
})();
