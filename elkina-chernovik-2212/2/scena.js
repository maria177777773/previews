(function(){
  'use strict';
  var $=function(i){return document.getElementById(i)},ek=$('ekran');
  var vse=function(s){return [].slice.call(ek.querySelectorAll(s))};
  var sc=vse('.scena'),kn=vse('h1 button'),de=vse('.delo'),sloj=1,zvuk=null;
  function stop(){if(zvuk){zvuk.pause();zvuk=null}}
  function vybor(s){
    if(ek.dataset.s===s)return;
    stop();ek.dataset.s=s;sloj++;
    sc.forEach(function(x){
      var on=x.dataset.s===s;x.inert=!on;
      if(on){x.style.zIndex=sloj;x.classList.remove('vhod');void x.offsetWidth;x.classList.add('vhod')}
    });
    kn.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.s===s)});
    de.forEach(function(d){d.hidden=d.dataset.s!==s});
  }
  kn.forEach(function(b){b.addEventListener('click',function(){vybor(b.dataset.s)})});
  [].forEach.call(document.querySelectorAll('a[data-scena]'),function(a){a.addEventListener('click',function(){vybor(a.dataset.scena)})});

  /* книга */
  var im=$('imya'),ob=$('oblimya');
  im.addEventListener('input',function(){
    var t=im.value.trim()||'Ваше имя';ob.textContent=t;
    var d=Math.max.apply(null,t.split(/\s+/).map(function(x){return x.length}));
    ob.style.fontSize=d>9?(9/d)+'em':'';
  });

  /* бот */
  var chat=$('chat'),vr=$('vremya'),nachalo=chat.innerHTML;
  function rep(t,k){var p=document.createElement('p');p.className=k;p.textContent=t;chat.appendChild(p)}
  vr.addEventListener('click',function(e){
    var b=e.target.closest('button');if(!b)return;
    if(b.id==='drugoe'){chat.innerHTML=nachalo;risuj(['11:00','13:30','16:00','18:30']);return}
    var t=b.textContent;rep(t,'ya');vr.innerHTML='';
    setTimeout(function(){rep('Записал вас на четверг, '+t+'. Напомню за два часа.','ot');vr.innerHTML='<button type="button" id="drugoe">Другое время</button>'},matchMedia('(prefers-reduced-motion: reduce)').matches?0:600);
  });
  function risuj(a){vr.innerHTML=a.map(function(t){return '<button type="button">'+t+'</button>'}).join('')}

  /* голос */
  var F=[['hola','¡Hola, compañero! ¡Bienvenido al club!','Привет, товарищ! Добро пожаловать в клуб!'],
         ['venceremos','¡Venceremos! ¡Página por página!','Мы победим! Страница за страницей!'],
         ['r-bravisimo','¡Bravísimo, compañero! ¡Qué energía!','Браво, товарищ! Вот это энергия!']],n=0;
  var sl=$('slushat'),fr=$('fraza');
  sl.addEventListener('click',function(){
    if(zvuk){stop();sl.textContent='Послушать';return}
    var f=F[n%F.length];n++;
    fr.innerHTML='<b lang="es"></b> <span></span>';fr.firstChild.textContent=f[1];fr.lastChild.textContent=f[2];
    zvuk=new Audio('../a/'+f[0]+'.mp3');sl.textContent='Остановить';
    zvuk.onended=function(){zvuk=null;sl.textContent='Следующая фраза'};
    zvuk.play().catch(function(){zvuk=null;sl.textContent='Послушать'});
  });

  /* игра */
  $('igrat').addEventListener('click',function(e){
    var t=$('teli');if(t.querySelector('iframe')||innerWidth<=860)return;
    e.preventDefault();
    var k=document.createElement('iframe');k.src=this.href;k.title='Игра «Голодные Тигры»';k.allow='microphone; autoplay';
    t.innerHTML='';t.appendChild(k);mera();this.textContent='Открыть во весь экран';
  });
  function mera(){var t=$('teli'),k=t.querySelector('iframe');if(!k)return;var m=t.clientWidth/390;k.style.width='390px';k.style.height=t.clientHeight/m+'px';k.style.transform='scale('+m+')'}
  addEventListener('resize',mera);
})();
