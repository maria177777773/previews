/* Кто лишний: четыре слова во весь экран, буквы сами меняют ширину под строку. Прав любой ответ */
(function(){
  var R=document.getElementById('mysh-lish'); if(!R||R.hidden) return;
  var N=[
    [['Дельфин','Единственный, кто кормит детёнышей молоком.'],['Щука','Единственная рыба из\u00a0пресной воды.'],['Акула','Единственная, у\u00a0кого нет ни\u00a0одной кости.'],['Утка','Единственная, кто умеет летать.']],
    [['Монета','Единственная, которой можно заплатить.'],['Луна','Единственная, которую не\u00a0взять в\u00a0руки.'],['Колесо','Единственное, без\u00a0которого не\u00a0поедет велосипед.'],['Блин','Единственный, который едят со\u00a0сметаной.']],
    [['Солнце','Единственное, до\u00a0которого не\u00a0дотянуться.'],['Утюг','Единственный, которому нужна розетка.'],['Кошка','Единственная, кто приходит греть сама.'],['Кофе','Единственный, который наливают в\u00a0чашку.']]
  ];
  var CV=[['#ffb8d6','#8a0f2f'],['#0b7440','#ffffff'],['#93d1ff','#1a2a86'],['#ffdf6b','#7a2a00']],VOPR=['Кто здесь лишний?','Что здесь лишнее?','Что здесь лишнее?'];
  var tiho=matchMedia('(prefers-reduced-motion:reduce)').matches,syomka=document.documentElement.classList.contains('syomka');
  var box=R.querySelector('.lish-ryady'),zag=R.querySelector('.lish-zag'),p=R.querySelector('.lish-p'),kn=R.querySelector('button.lish-b');
  var OS=[50,65,80,100,125,150,175,200],W=0,H=0,uzk=false,nab=0,vybor=-1,navel=-1,t0=0,idet=0,r=[];
  var merka=document.createElement('span');merka.className='lish-w';merka.style.cssText='visibility:hidden;font-size:200px';merka.setAttribute('aria-hidden','true');R.appendChild(merka);
  function stroy(){
    box.textContent='';r=N[nab].map(function(s,i){
      var b=document.createElement('button');b.type='button';b.className='lish-r';var c=CV[(i+nab)%4];b.style.setProperty('--f',c[0]);b.style.setProperty('--c',c[1]);b.setAttribute('aria-label',s[0]);
      b.innerHTML='<span class="lish-w" aria-hidden="true">'+s[0]+'</span><span class="lish-o" aria-hidden="true">'+s[1]+'</span>';box.appendChild(b);
      b.onclick=function(){vyberi(i)};
      b.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'){navel=i;pusk()}});
      b.addEventListener('focus',function(){if(b.matches(':focus-visible')){navel=i;pusk()}});
      var pr=(shr.measureText(s[0].toUpperCase())),lb=-pr.actualBoundingBoxLeft/pr.width,rb=1-pr.actualBoundingBoxRight/pr.width;
      merka.textContent=s[0];var sh=OS.map(function(o){merka.style.fontVariationSettings='"wdth" '+o+',"wght" 900';return merka.offsetWidth/200});
      return {lb:lb,rb:rb,b:b,w:b.firstChild,sh:sh,hv:/[ДЩЦ]/i.test(s[0])?HVOST:0,h:H/4,v:0};
    });
    pusk();
  }
  function shirina(sh,nado){if(nado<=sh[0])return 50;for(var i=1;i<OS.length;i++)if(nado<=sh[i])return OS[i-1]+(OS[i]-OS[i-1])*(nado-sh[i-1])/(sh[i]-sh[i-1]);return 200}
  function celi(){
    var m=r.map(function(_,i){return vybor>=0?(i===vybor?(uzk?3.4:4.4):1)*(navel===i&&i!==vybor?1.5:1):navel===i?1.75:1}),s=m.reduce(function(a,b){return a+b},0);return m.map(function(x){return H*x/s});
  }
  function risuy(){
    var y=0,pad=uzk?20:Math.min(48,Math.max(20,W*.024));
    r.forEach(function(q,i){
      var hh=q.h,o=vybor===i?(uzk?74:78)*Math.min(1,Math.max(0,(hh/H-.3)/.15)):0,z=Math.max(9,hh*.075),vys=Math.max(10,hh-2*z-o),fs=Math.min(vys/KAP,(hh-z-o-5)/(KAP+q.hv)),shi=(W-2*pad)/(1-q.lb-q.rb),nado=shi/fs,wd=shirina(q.sh,nado),est;
      for(var k=1;k<OS.length&&OS[k]<wd;k++);var a=(wd-OS[k-1])/(OS[k]-OS[k-1]);est=q.sh[k-1]+(q.sh[k]-q.sh[k-1])*a;
      q.b.style.height=Math.ceil(hh+1)+'px';q.b.style.transform='translateY('+y.toFixed(1)+'px)';
      q.w.style.fontSize=fs.toFixed(1)+'px';q.w.style.fontVariationSettings='"wdth" '+wd.toFixed(1)+',"wght" 900';
      q.w.style.transform='translate('+(pad-q.lb*shi).toFixed(1)+'px,'+(z-fs*VERH).toFixed(1)+'px) scaleX('+(nado/est).toFixed(4)+')';y+=hh;
    });
  }
  var shr=document.createElement('canvas').getContext('2d'),VERH=.15,KAP=.7,HVOST=0;
  function tik(){var c=celi(),zh=0;r.forEach(function(q,i){if(tiho){q.h=c[i];return}q.v=(q.v+(c[i]-q.h)*.09)*.74;q.h+=q.v;if(Math.abs(q.v)>.05||Math.abs(c[i]-q.h)>.3)zh=1});risuy();if(zh)requestAnimationFrame(tik);else{r.forEach(function(q,i){q.h=c[i]});risuy();idet=0}}
  function pusk(){if(!idet){idet=1;requestAnimationFrame(tik)}}
  function vyberi(i){
    var perv=vybor<0,t=(performance.now()-t0)/1000;vybor=i;navel=-1;r.forEach(function(q,j){q.b.classList.toggle('otv',j===i);q.b.setAttribute('aria-label',N[nab][j][0]+(j===i?'. '+N[nab][j][1]:''));q.b.setAttribute('aria-pressed',j===i)});
    if(perv){zag.textContent='Верно. Остальные тоже';p.textContent=(t<60?'Вы выбрали за\u00a0'+t.toFixed(1).replace('.',',')+'\u00a0с. ':'')+'Нажмите другое слово: у\u00a0каждого своя причина.'}
    pusk();
  }
  function novyy(){vybor=navel=-1;zag.textContent=VOPR[nab];p.textContent=nab?'Выбирайте первое, что пришло в\u00a0голову.':'Тест мышления, разминка на\u00a0логику. Нажмите слово, которое не\u00a0подходит к\u00a0остальным.';stroy();t0=performance.now()}
  kn.onclick=function(){nab=(nab+1)%N.length;novyy()};
  box.addEventListener('pointerleave',function(){navel=-1;pusk()});
  function razmer(){W=R.clientWidth;uzk=W/R.clientHeight<1.05;R.classList.toggle('uzk',uzk);var h=box.clientHeight,k=H?h/H:1;H=h;r.forEach(function(q){q.h*=k});if(r.length)risuy()}
  document.fonts.load('900 100px "Science Gothic"','Щука').then(function(){
    var m=shr;m.font='900 200px "Science Gothic"';
    // верх заглавной буквы внутри строки с line-height 1
    merka.textContent='Н';var a=m.measureText('Н');VERH=.5+(a.fontBoundingBoxAscent-a.fontBoundingBoxDescent)/400-a.actualBoundingBoxAscent/200;KAP=a.actualBoundingBoxAscent/200;HVOST=Math.max(m.measureText('Щ').actualBoundingBoxDescent,m.measureText('Д').actualBoundingBoxDescent)/200;
    razmer();novyy();new ResizeObserver(razmer).observe(box)});
})();
