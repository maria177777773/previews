/* Лицо: три полосы четырёх портретов, посетитель собирает лицо по памяти */
(function(){
  var R=document.getElementById('mysh-lico'); if(!R||R.hidden) return;
  var FON=['#db0100','#025d75','#fdd001','#fa4ba8'],TEM=[0,0,1,1],CELI=[[1,0,2],[3,2,1],[2,3,0],[0,1,3]];
  var tiho=matchMedia('(prefers-reduced-motion:reduce)').matches,syomka=document.documentElement.classList.contains('syomka');
  var zag=R.querySelector('.lico-zag'),ps=R.querySelectorAll('.lico-p'),kn=R.querySelector('button.lico-b'),sr=R.querySelector('.lico-sr');
  var W=0,sost='smotrim',krug=0,cel=CELI[0],proverok=0,idet=0;
  var pol=[].map.call(R.querySelectorAll('.lico-pol'),function(el,j){
    var l=el.querySelector('.lico-lenta'),k=FON.map(function(c,i){var d=document.createElement('div');d.className='lico-kadr';d.style.backgroundColor=c;d.style.backgroundImage='url(img/l'+(i+1)+(j+1)+'.webp)';l.appendChild(d);return d});
    [['nazad',-1,'m15 5-7 7 7 7','предыдущая'],['vper',1,'m9 5 7 7-7 7','следующая']].forEach(function(a){
      var b=document.createElement('button');b.type='button';b.className='lico-str '+a[0];b.setAttribute('aria-label',['Лоб','Глаза','Рот'][j]+': '+a[3]+' полоса');
      b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+a[2]+'"/></svg>';b.onclick=function(){sdvig(j,a[1])};el.insertBefore(b,j===2?el.querySelector('.lico-txt'):null)});
    return {el:el,k:k,x:cel[j],k2:cel[j]};
  });
  function mod(a){return((a%4)+4)%4}
  function risuy(p){
    for(var i=0;i<4;i++){var d=mod(i-p.x+1.5)-1.5;p.k[i].style.transform='translate3d('+(d*W).toFixed(1)+'px,0,0)';p.k[i].style.visibility=Math.abs(d)<1?'visible':'hidden'}
    p.el.dataset.t=TEM[mod(Math.round(p.x))];
  }
  function tik(){
    var zhiv=0;pol.forEach(function(p){if(p.t)return;var d=p.k2-p.x;if(Math.abs(d)<.0008){p.x=p.k2}else{p.x+=d*(p.v||.14);zhiv=1}risuy(p)});
    if(zhiv)requestAnimationFrame(tik);else idet=0;
  }
  function pusk(){if(tiho)pol.forEach(function(p){if(!p.t)p.x=p.k2});if(!idet){idet=1;requestAnimationFrame(tik)}}
  function sdvig(j,n){pol[j].v=.16;pol[j].k2=Math.round(pol[j].k2)+n;pusk()}
  function skazhi(z,t,b){zag.innerHTML=z;ps.forEach(function(p){p.textContent=t});kn.textContent=b;sr.textContent=zag.textContent+'. '+t}
  function igra(da){R.classList.toggle('igra',da)}
  function pokaz(){sost='smotrim';igra(false);cel=CELI[krug%4];proverok=0;
    pol.forEach(function(p,j){p.v=.05+j*.018;var n=Math.round(p.x);p.k2=n+mod(cel[j]-n)+(tiho?0:4)});pusk();
    skazhi('Запомните лицо','Тест мышления, разминка на\u00a0память. Рассмотрите лицо: полосы разъедутся, и\u00a0вы соберёте его сами.','Перемешать')}
  kn.onclick=function(){
    if(sost==='smotrim'){sost='igra';igra(true);
      pol.forEach(function(p,j){p.v=.06+j*.02;var n=Math.round(p.k2);p.k2=n+(tiho?0:4)+1+((krug+j)%3)});pusk();
      skazhi('Кто это был?','Тяните полосы или нажимайте стрелки. Лоб, глаза и\u00a0рот двигаются отдельно.','Проверить');return}
    if(sost==='igra'){var n=0;proverok++;pol.forEach(function(p,j){if(mod(Math.round(p.k2))===cel[j])n++;else{p.el.classList.remove('mimo');void p.el.offsetWidth;p.el.classList.add('mimo')}});
      if(n===3){sost='konec';igra(false);skazhi('То самое лицо',proverok===1?'Все три полосы на\u00a0месте с\u00a0первой попытки.':'Все три полосы на\u00a0месте. Попыток: '+proverok+'.','Другое лицо')}
      else skazhi(n===2?'Почти':'Кто-то другой',n===2?'Две полосы верные, одна чужая.':n===1?'Верная только одна полоса.':'Все три полосы чужие.','Проверить');
      return}
    krug++;pokaz();
  };
  pol.forEach(function(p,j){
    p.el.addEventListener('pointerdown',function(e){if(sost!=='igra'||e.button||e.target.closest('button,a'))return;p.t={x:e.clientX,n:p.x,l:e.clientX,v:0};p.el.setPointerCapture(e.pointerId);R.classList.add('tyanu')});
    p.el.addEventListener('pointermove',function(e){if(!p.t)return;p.t.v=e.clientX-p.t.l;p.t.l=e.clientX;p.x=p.t.n-(e.clientX-p.t.x)/Math.min(W,700);risuy(p)});
    function vse(e){if(!p.t)return;var d=e.clientX-p.t.x,n=Math.round(p.t.n),t=p.t;p.t=null;R.classList.remove('tyanu');p.v=.16;
      p.k2=e.type==='pointercancel'?n:Math.abs(d)<8?n+(e.clientX<parseFloat(getComputedStyle(R).getPropertyValue('--cx'))?-1:1):Math.abs(d)>50?n-Math.sign(d)*Math.max(1,Math.round(Math.abs(d)/Math.min(W,700))):n;pusk()}
    p.el.addEventListener('pointerup',vse);p.el.addEventListener('pointercancel',vse);
    p.el.addEventListener('keydown',function(e){if(sost==='igra'&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){e.preventDefault();sdvig(j,e.key==='ArrowLeft'?-1:1)}});
  });
  function razmer(){
    W=R.clientWidth;var H=R.clientHeight,u=W/H<1.05,s=u?Math.min((H-215)/1050,W/620):H/1050,cx=u?W/2:Math.max(W*.655,0);
    if(!u&&W/H<1.5)s=Math.min(s,W/1760);
    R.classList.toggle('uzk',u);R.style.setProperty('--s',s);R.style.setProperty('--cx',cx+'px');
    R.style.setProperty('--tx',Math.max(260,cx-425*s-Math.min(64,Math.max(20,W*.034))-16)+'px');pol.forEach(risuy)}
  razmer();new ResizeObserver(razmer).observe(R);
  if(!syomka){pol.forEach(function(p,j){p.x=cel[j]-1-j*.6});pokaz()}
})();
