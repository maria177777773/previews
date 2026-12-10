/* n09 пункт 3 (t_p3_glavnaya.py копирует в shared/, руками не править) */
(function(){
  function up(el){if(el&&el.getBoundingClientRect().top<0)el.scrollIntoView({behavior:'smooth',block:'start'})}
  /* стрелки ряда, как в n08-glavnaya.js: флаг sec._ar общий, второй раз не вешаются */
  function arrows(sec){
    var l=sec.querySelector('.t10-l'),pv=sec.querySelector('.t10-ar[data-d="-1"]'),nx=sec.querySelector('.t10-ar[data-d="1"]');
    if(!l||!pv||!nx)return;
    if(sec._ar){if(sec._st)sec._st();return}
    sec._ar=1;
    function st(){pv.disabled=l.scrollLeft<=4;nx.disabled=l.scrollLeft+l.clientWidth>=l.scrollWidth-4}
    [pv,nx].forEach(function(b){b.addEventListener('click',function(){l.scrollBy({left:+b.dataset.d*Math.max(l.clientWidth*.85,300),behavior:'smooth'})})});
    l.addEventListener('scroll',function(){clearTimeout(l._t);l._t=setTimeout(st,60)},{passive:true});
    addEventListener('resize',st);sec._st=st;st();
  }
  /* (а) главная: топ-10 */
  var more=document.querySelector('#top10-vse .t10-more'),box=document.getElementById('t10-esche');
  if(more&&box){
    var less=box.querySelector('.t10-less');
    var set=function(on){
      box.hidden=!on;more.setAttribute('aria-expanded',String(on));more.textContent=on?'Свернуть':'Смотреть всё';
      if(on)Array.prototype.forEach.call(box.querySelectorAll('.t10'),arrows);
      else up(document.getElementById('top10-vse'));
    };
    more.addEventListener('click',function(){set(box.hidden)});
    if(less)less.addEventListener('click',function(){set(false)});
  }
  /* (б) каталог: все разделы */
  var kb=document.querySelector('#kall .kall-bt .btn'),kg=document.getElementById('kall-g');
  if(kb&&kg){
    var t=kb.querySelector('span');
    kb.addEventListener('click',function(){
      var on=kb.getAttribute('aria-expanded')!=='true';
      kb.setAttribute('aria-expanded',String(on));kg.classList.toggle('kall-on',on);t.textContent=on?'Свернуть':'Показать все';
      if(!on)up(document.getElementById('kall'));
    });
  }
})();
