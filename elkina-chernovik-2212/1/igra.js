(function(){
  'use strict';
  var R=[
    ['Сцена, 6 × 4 м',24,'м²',900],
    ['Комплект звука',1,'шт.',28000],
    ['Ведущий',6,'ч',4000],
    ['Аниматоры',2,'чел.',9000],
    ['Шатёр, 5 × 10 м',50,'м²',450],
    ['Лимонад и пончик',200,'гостей',180],
    ['Фотограф',4,'ч',3500],
    ['Уборка двора',1,'раз',8000]
  ];
  var kol=R.map(function(r){return r[1]});
  var $=function(i){return document.getElementById(i)};
  var stol=$('stol'),ul=$('stroki'),itog=$('itog'),pusk=$('pusk'),kn=$('knopki');
  var tiho=matchMedia('(prefers-reduced-motion: reduce)');
  var telefon=matchMedia('(max-width: 860px)');
  var nom=0,vid=0,pokaz=0;
  var rub=function(n){return Math.round(n).toLocaleString('ru-RU').replace(/\s/g,'\u00a0')+'\u00a0₽'};
  ul.innerHTML=R.map(function(r,i){
    return '<li data-k="'+i+'"><button type="button" class="p">'+r[0]+'</button>'+
      '<span class="k"><button type="button" data-d="-1" aria-label="'+r[0]+': меньше">−</button><b><i>'+r[1]+'</i> '+r[2]+'</b><button type="button" data-d="1" aria-label="'+r[0]+': больше">+</button></span>'+
      '<span class="c">'+rub(r[3])+'</span><span class="s">'+rub(r[1]*r[3])+'</span></li>';
  }).join('');
  var li=[].slice.call(ul.children),mk=[].slice.call(document.querySelectorAll('#tz mark'));
  function summa(){var s=0;for(var i=0;i<vid;i++)s+=kol[i]*R[i][3];return s}
  function pokazat(cel,srazu){
    var ot=pokaz,t0=performance.now(),n=++nom;
    if(srazu||tiho.matches){pokaz=cel;itog.textContent=rub(cel);return}
    (function kadr(t){
      if(n!==nom)return;
      var x=Math.min(1,Math.max(0,(t-t0)/320));x=1-Math.pow(1-x,3);
      pokaz=ot+(cel-ot)*x;itog.textContent=rub(pokaz);
      if(x<1)requestAnimationFrame(kadr);
    })(t0);
  }
  function polet(i){
    var a=mk[i].getClientRects()[0],p=li[i].querySelector('.p'),b=p.getBoundingClientRect();
    if(!a||telefon.matches)return;
    var k=document.createElement('span');k.className='polet';k.textContent=mk[i].textContent;
    k.style.left=a.left+scrollX+'px';k.style.top=a.top+scrollY+'px';document.body.appendChild(k);
    k.animate([{transform:'none',opacity:1},{transform:'translate('+(b.left-a.left)+'px,'+(b.top-a.top)+'px)',opacity:1,offset:.85},{transform:'translate('+(b.left-a.left)+'px,'+(b.top-a.top)+'px)',opacity:0}],{duration:560,easing:'cubic-bezier(.22,.8,.2,1)'}).onfinish=function(){k.remove()};
  }
  var fr=$('fraza'),nachalo=2;
  function konec(){fr.textContent=mk[mk.length-1].textContent;stol.dataset.etap='gotovo';kn.hidden=false;pusk.hidden=true}
  var zhdu=[];
  function sbros(ot){
    zhdu.forEach(clearTimeout);zhdu=[];nom++;
    vid=ot;kol=R.map(function(r){return r[1]});
    li.forEach(function(l,i){l.classList.remove('otkr');l.classList.toggle('est',i<ot);narisovat(i)});
    mk.forEach(function(m,i){m.classList.toggle('est',i<ot);m.classList.remove('para')});
    pokazat(summa(),true);kn.hidden=true;pusk.hidden=false;stol.dataset.etap='tz';
  }
  function sbor(ot){
    sbros(ot);pusk.hidden=true;stol.dataset.etap='sbor';fr.textContent=mk[ot].textContent;
    if(tiho.matches){vid=R.length;li.forEach(function(l){l.classList.add('est')});mk.forEach(function(m){m.classList.add('est')});pokazat(summa(),true);konec();return}
    R.forEach(function(_,i){
      if(i<ot)return;
      var t=240+(i-ot)*400;
      zhdu.push(setTimeout(function(){mk[i].classList.add('est');fr.textContent=mk[i].textContent},t));
      zhdu.push(setTimeout(function(){polet(i)},t+220));
      zhdu.push(setTimeout(function(){li[i].classList.add('est');vid=i+1;pokazat(summa())},t+(telefon.matches?260:680)));
    });
    zhdu.push(setTimeout(konec,240+(R.length-ot)*400+500));
  }
  function narisovat(i){
    li[i].querySelector('i').textContent=kol[i];
    li[i].querySelector('.s').textContent=rub(kol[i]*R[i][3]);
    li[i].querySelector('[data-d="-1"]').disabled=kol[i]<=0;
  }
  ul.addEventListener('click',function(e){
    var b=e.target.closest('button');if(!b)return;
    var i=+b.closest('li').dataset.k;
    if(b.className==='p'){var o=li[i].classList.contains('otkr');li.forEach(function(l){l.classList.remove('otkr')});li[i].classList.toggle('otkr',!o);fr.textContent=mk[i].textContent;return}
    var shag=R[i][1]>=100?10:1;
    kol[i]=Math.max(0,kol[i]+shag*b.dataset.d);narisovat(i);pokazat(summa());
  });
  function svyaz(e){
    var x=e.target.closest('[data-k]');if(stol.dataset.etap!=='gotovo')return;
    var k=x&&e.type!=='pointerleave'?+x.dataset.k:-1;
    li.forEach(function(l,i){l.classList.toggle('para',i===k)});
    mk.forEach(function(m,i){m.classList.toggle('para',i===k)});
  }
  stol.addEventListener('pointerover',svyaz);stol.addEventListener('pointerleave',svyaz);
  pusk.addEventListener('click',function(){sbor(nachalo)});$('eshche').addEventListener('click',function(){sbor(0)});
  $('nazad').addEventListener('click',function(){sbros(nachalo);pusk.focus({preventScroll:true})});
  $('skachat').addEventListener('click',function(){
    var t='Позиция;Количество;Единица;Цена, ₽;Сумма, ₽\r\n'+R.map(function(r,i){return [r[0],kol[i],r[2],r[3],kol[i]*r[3]].join(';')}).join('\r\n')+'\r\nИтого;;;;'+summa();
    var u=URL.createObjectURL(new Blob(['\ufeff'+t],{type:'text/csv;charset=utf-8'})),a=document.createElement('a');
    a.href=u;a.download='smeta-prazdnik-dvora.csv';a.click();setTimeout(function(){URL.revokeObjectURL(u)},2000);
  });
  sbros(nachalo);if(tiho.matches)sbor(0);
})();
