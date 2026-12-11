(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var fmt=function(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ')};
/* маска даты */
document.addEventListener('input',function(e){var t=e.target;if(!t.matches||!t.matches('[data-dt]'))return;var d=t.value.replace(/\D/g,'').slice(0,8),o=d.slice(0,2);if(d.length>2)o+='.'+d.slice(2,4);if(d.length>4)o+='.'+d.slice(4);t.value=o});
function np(c){return !+c.dataset.price}
function perG(c,g){var p=+c.dataset.price,u=c.dataset.unit;g=Math.max(g||60,1);if(!p)return 1e12;if(u==='chel')return p;if(u==='chas')return p*5/g;return p/g}
/* ---------- каталог: фильтры ---------- */
var ff=$('#ff'),grid=$('#grid');
if(ff&&grid){
 var cards=$$('.plc',grid),seg=$('#where'),found=$('#found'),none=$('#none'),sort=$('#sort');
 var pre={};try{pre=JSON.parse($('#katalog').dataset.preset||'{}')}catch(_){}
 function W(){return seg.dataset.v||''}
 function showGroups(){var w=W();$$('[data-show]',ff).forEach(function(g){var k=g.dataset.show;g.hidden=!((k==='msk'&&(w==='Москва'||w==='Центр Москвы'))||(k==='mo'&&w==='Подмосковье'));
  if(g.hidden){var s=$('select',g);if(s)s.value=''}})}
 function plural(n){var a=n%10,b=n%100;return (a===1&&b!==11)?'площадка':(a>=2&&a<=4&&(b<10||b>=20))?'площадки':'площадок'}
 var PAGE=24,lim=PAGE,more=$('#more'),pgm=$('#pg-more');
 function paginate(n){var sh=0;$$('.plc',grid).forEach(function(c){if(c.hidden){c.classList.toggle('pgx',false);return}c.classList.toggle('pgx',sh>=lim);if(sh<lim)sh++});if(pgm)pgm.hidden=n<=lim;
  var cta=$('.plc-cta',grid);if(cta)cta.classList.toggle('pgx',n>lim)}
 if(more)more.addEventListener('click',function(){lim+=PAGE;paginate($$('.plc',grid).filter(function(c){return !c.hidden}).length)});
 function run(){var f=ff.elements,ev=f.ev.value,g=+f.g.value||0,w=W(),ok=f.okrug?f.okrug.value:'',m=f.metro?f.metro.value:'',sh=f.sh?f.sh.value:'',bud=+f.bud.value||0;
  var tp=$$('input[name=type]:checked',ff).map(function(i){return i.value});
  var need={open:f.open.checked,parking:f.parking.checked,kitchen:f.kitchen.checked,sound:f.sound.checked},n=0;
  cards.forEach(function(c){var d=c.dataset,s=true;
   if(ev&&d.ev.split(' ').indexOf(ev)<0)s=false;
   if(g&&+d.cap<g)s=false;
   if(w==='Москва'&&!(d.w==='Москва'||d.w==='Центр Москвы'))s=false;
   if((w==='Центр Москвы'||w==='Подмосковье')&&d.w!==w)s=false;
   if(ok&&d.ok!==ok)s=false; if(m&&d.m!==m)s=false; if(sh&&d.sh!==sh)s=false;
   if(tp.length&&tp.indexOf(d.type)<0)s=false;
   if(bud&&!np(c)&&perG(c,g)>bud)s=false;
   for(var k in need)if(need[k]&&d[k]!=='1')s=false;
   c.hidden=!s;if(s)n++});
  var v=sort.value,arr=cards.slice();
  if(v==='cheap')arr.sort(function(a,b){return perG(a,g)-perG(b,g)});
  else if(v==='big')arr.sort(function(a,b){return b.dataset.cap-a.dataset.cap});
  else arr.sort(function(a,b){var ga=g||60;return Math.abs(a.dataset.cap-ga*1.3)-Math.abs(b.dataset.cap-ga*1.3)});
  arr.forEach(function(c){grid.appendChild(c)});var cta=$('.plc-cta',grid);if(cta)grid.appendChild(cta);
  lim=PAGE;paginate(n);
  found.textContent=n+' '+plural(n)+(ok&&w!=='Подмосковье'?' в '+ok:w?(w==='Подмосковье'?' в Подмосковье':w==='Центр Москвы'?' в центре Москвы':' в Москве'):' в Москве и Подмосковье');
  none.hidden=n>0;
  if(window.PLMAP)window.PLMAP(cards.filter(function(c){return !c.hidden}).map(function(c){return c.dataset.id}))}
 seg.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;seg.dataset.v=b.dataset.w;$$('button',seg).forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});showGroups();run()});
 ff.addEventListener('change',run);ff.addEventListener('input',function(e){if(e.target.name==='g')run()});sort.addEventListener('change',run);
 ff.addEventListener('reset',function(){setTimeout(function(){seg.dataset.v='';$$('button',seg).forEach(function(x){x.setAttribute('aria-pressed',x.dataset.w===''?'true':'false')});showGroups();run()},0)});
 if(matchMedia('(max-width:900px)').matches)$('#flt').open=false;
 /* n09-p5: ?gde=moskva|centr|podmoskove с чипы «Москва» */ var gq=(location.search.match(/[?&]gde=([a-z]+)/)||[])[1],GW={moskva:'Москва',centr:'Центр Москвы',podmoskove:'Подмосковье'}; if(gq&&GW[gq]){seg.dataset.v=GW[gq];$$('button',seg).forEach(function(x){x.setAttribute('aria-pressed',x.dataset.w===GW[gq]?'true':'false')});var gc=document.querySelector('.pl-fr a[data-gde="'+gq+'"]');if(gc)gc.setAttribute('aria-current','page')}
 showGroups();
 if(pre.okrug&&ff.elements.okrug)ff.elements.okrug.value=pre.okrug;
 run();
 /* подбор: три подходящие */
 var pf=$('#pf');if(pf)pf.addEventListener('submit',function(e){e.preventDefault();var f=pf.elements,g=+f.g.value||60,ev=f.ev.value,w=f.w.value,bud=+f.bud.value||0;
  var c=cards.filter(function(c){var d=c.dataset;if(+d.cap<g)return false;if(ev&&d.ev.split(' ').indexOf(ev)<0)return false;if(w==='Подмосковье'&&d.w!==w)return false;if(w==='Центр Москвы'&&d.w!==w)return false;if(w==='Москва'&&d.w==='Подмосковье')return false;return true});
  c.sort(function(a,b){var pa=perG(a,g),pb=perG(b,g),oa=bud&&!np(a)&&pa>bud?1:0,ob=bud&&!np(b)&&pb>bud?1:0;return oa-ob||Math.abs(a.dataset.cap-g*1.3)-Math.abs(b.dataset.cap-g*1.3)});
  var pr=$('#pr'),h=$('#pr-h');pr.innerHTML='';c.slice(0,3).forEach(function(x){var k=x.cloneNode(true);k.hidden=false;pr.appendChild(k)});
  h.textContent=c.length?'Подходят под '+g+' гостей. Скидка 5% при бронировании через нас.':'Под эти условия площадок пока нет, оставьте заявку: подберём вручную.';});
}
/* ---------- /timbilding/: подбор первым экраном ---------- */
var tbf=$('#tbf'),tbg=$('#tb-grid');
if(tbf&&tbg){
 var tcs=$$('.plc',tbg),tw=$('#tb-where'),tfound=$('#tb-found'),tnone=$('#tb-none');
 function tplural(n){var a=n%10,b=n%100;return (a===1&&b!==11)?'площадка':(a>=2&&a<=4&&(b<10||b>=20))?'площадки':'площадок'}
 var TPAGE=12,tlim=TPAGE,tmore=$('#tb-more'),tpg=$('#tb-pg');
 function tpaginate(n){var sh=0;tcs.forEach(function(c){if(c.hidden){c.classList.remove('pgx');return}c.classList.toggle('pgx',sh>=tlim);if(sh<tlim)sh++});if(tpg)tpg.hidden=n<=tlim}
 if(tmore)tmore.addEventListener('click',function(){tlim+=TPAGE;tpaginate(tcs.filter(function(c){return !c.hidden}).length)});
 function tbRun(){var f=tbf.elements,g=+f.g.value||0,w=tw.dataset.v||'',km=+f.km.value||0,
   o=$('[data-k=open]',tbf).getAttribute('aria-pressed')==='true',h=$('[data-k=hall]',tbf).getAttribute('aria-pressed')==='true',n=0;
  tcs.forEach(function(c){var d=c.dataset,s=true;
   if((o||h)&&!((o&&d.open==='1')||(h&&d.hall==='1')))s=false;
   if(g&&+d.cap<g)s=false;
   if(w==='Москва'&&d.w==='Подмосковье')s=false;
   if(w==='Подмосковье'&&d.w!=='Подмосковье')s=false;
   if(km&&(d.km===''||+d.km>km))s=false;
   c.hidden=!s;if(s)n++});
  var arr=tcs.slice();
  arr.sort(function(a,b){return g?Math.abs(a.dataset.cap-g*1.3)-Math.abs(b.dataset.cap-g*1.3):a.dataset.i-b.dataset.i});
  arr.forEach(function(c){tbg.appendChild(c)});
  tlim=TPAGE;tpaginate(n);
  tfound.textContent=n+' '+tplural(n)+(w==='Подмосковье'?' в Подмосковье':w==='Москва'?' в Москве':' в Москве и Подмосковье');
  tnone.hidden=n>0;
  if(window.PLMAP)window.PLMAP(tcs.filter(function(c){return !c.hidden}).map(function(c){return c.dataset.id}))}
 $$('.tgl',tbf).forEach(function(b){b.addEventListener('click',function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')==='true'?'false':'true');tbRun()})});
 tw.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;tw.dataset.v=b.dataset.w;$$('button',tw).forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});tbRun()});
 tbf.addEventListener('input',tbRun);tbf.addEventListener('change',tbRun);
 tbRun();
}
/* ---------- галерея ---------- */
var gm=$('#gal-m'),gt=$('#gal-t');
if(gm&&gt)gt.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;gm.src=b.dataset.src;gm.alt=b.dataset.alt;$$('button',gt).forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')})});
/* ---------- окна: набор и бронь ---------- */
var dlg=$('#nbdlg'),bk=$('#bkdlg'),cur=null,curSet=null,HTML=document.documentElement;
function lock(on){HTML.classList.toggle('lk-on',on);document.body.style.overflow=on?'hidden':''}
function shut(d){if(d)d.hidden=true;lock(false);if(cur){try{cur.focus({preventScroll:true})}catch(_){}}}
function openBk(b,setName){if(!bk)return;var h=$('#bk-h'),vn=b&&b.dataset.venue,nm=$('#bk-n'),nv=$('#bk-nv'),vv=$('#bk-v');
 if(vn){h.textContent=vn+', скидка 5%';vv.value=vn}
 nv.value=setName||'';nm.hidden=!setName;nm.textContent=setName?'Набор «'+setName+'»':'';
 var f=$('.pf-bk',bk),m=$('.fmsg',f);if(m)m.textContent='';var gb=$('button[type=submit]',f);if(gb){gb.disabled=false;gb.textContent='Отправить заявку'}
 bk.hidden=false;lock(true);var x=$('.dx',bk);if(x)x.focus({preventScroll:true})}
document.addEventListener('click',function(e){
 var k=e.target.closest('[data-bk]');if(k){e.preventDefault();cur=k;if(dlg)dlg.hidden=true;openBk(k,'');return}
 var st=e.target.closest('.nb-strip');if(st){e.preventDefault();var t=$('#nabory');if(t)t.scrollIntoView({behavior:'smooth',block:'start'});return}
 var b=e.target.closest('[data-nb]');if(b&&dlg){var c=b.closest('.nb'),d=c.dataset;cur=b;curSet=d.set;
  $('#nb-h').textContent=d.set;$('#nb-m').textContent=$('.plc-m',c).textContent;var im=$('img',c);$('#nb-i').src=im.src;$('#nb-i').alt=im.alt;
  var L=JSON.parse(d.items||'[]'),ul=$('#nb-l');ul.textContent='';
  L.forEach(function(x){var li=document.createElement('li'),ph=document.createElement('img'),a=document.createElement('span'),q=document.createElement('b');
   ph.src=x[4]||im.src;ph.alt=x[0];ph.width=56;ph.height=56;ph.loading='lazy';a.textContent=x[0];q.textContent=x[1]+' шт.';li.appendChild(ph);li.appendChild(a);li.appendChild(q);ul.appendChild(li)});
  var bd=$('.nb-body',dlg);if(bd)bd.scrollTop=0;
  $('#nb-p').textContent=fmt(+d.sum)+' ₽ за сутки';var cb=$('#nb-cart');cb.textContent='В корзину';cb.disabled=false;
  dlg.hidden=false;lock(true);$('.dx',dlg).focus({preventScroll:true});return}
 if(e.target.closest('#nb-go')){dlg.hidden=true;openBk(cur,curSet);return}
 if(e.target.closest('#nb-cart')){var cb2=$('#nb-cart'),its=[];
  JSON.parse((cur&&cur.closest('.nb').dataset.items)||'[]').forEach(function(x){if(x[2])its.push({id:x[2],name:x[0],price:+x[3]||0,qty:+x[1]||1})});
  if(window.ProkatShell&&its.length){ProkatShell.cart.add(its);cb2.textContent='Добавлено в корзину'}else cb2.textContent='Позиции уточнит менеджер';
  return}
 if(e.target===dlg||e.target===bk||(e.target.closest('.dx')&&e.target.closest('.dlg'))){shut(e.target.closest('.dlg')||e.target)}
});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){if(dlg&&!dlg.hidden)shut(dlg);if(bk&&!bk.hidden)shut(bk)}});
/* ---------- карта ---------- */
var maps=$$('.lmap');if(!maps.length)return;
function loadL(cb){if(window.L)return cb();var s=document.createElement('script');s.src=document.querySelector('link[href*="leaflet.css"]').href.replace('leaflet.css','leaflet.js');s.onload=cb;document.head.appendChild(s)}
function init(el){loadL(function(){var pts=JSON.parse(el.dataset.pts||'[]');if(!pts.length)return;
 var m=L.map(el,{scrollWheelZoom:false});m.attributionControl.setPrefix(false);
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'© участники OpenStreetMap'}).addTo(m);
 el.addEventListener('click',function(){m.scrollWheelZoom.enable()});el.addEventListener('mouseleave',function(){m.scrollWheelZoom.disable()});
 var mk={},b=[];
 pts.forEach(function(p){var ic=L.divIcon({className:'',html:'<span class="pin2'+(p.main?' main':'')+'"></span>',iconSize:[64,38],iconAnchor:[32,38],popupAnchor:[0,-36]});
  var d=document.createElement('div');d.className='pp';var bb=document.createElement('b');bb.textContent=p.n;d.appendChild(bb);d.appendChild(document.createTextNode(p.t+', до '+p.c+' гостей'));
  if(!p.main){var a=document.createElement('a');a.href=p.u;a.textContent='Открыть площадку';d.appendChild(document.createElement('br'));d.appendChild(a)}
  mk[p.id]=L.marker([p.la,p.lo],{icon:ic,title:p.n,zIndexOffset:p.main?1000:0}).bindPopup(d).addTo(m);b.push([p.la,p.lo])});
 if(b.length===1)m.setView(b[0],15);else m.fitBounds(b,{padding:[40,40],maxZoom:13});
 if(el.id==='map-all')window.PLMAP=function(ids){var bb=[];Object.keys(mk).forEach(function(k){var on=ids.indexOf(k)>=0;if(on){mk[k].addTo(m);var ll=mk[k].getLatLng();bb.push([ll.lat,ll.lng])}else m.removeLayer(mk[k])});if(bb.length>1)m.fitBounds(bb,{padding:[40,40],maxZoom:13});else if(bb.length)m.setView(bb[0],12)};
})}
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){io.unobserve(x.target);init(x.target)}})},{rootMargin:'400px'});maps.forEach(function(el){io.observe(el)})}else maps.forEach(init);
})();
