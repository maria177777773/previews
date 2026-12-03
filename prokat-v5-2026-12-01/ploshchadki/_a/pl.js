(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var fmt=function(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ')};
/* маска даты */
document.addEventListener('input',function(e){var t=e.target;if(!t.matches||!t.matches('[data-dt]'))return;var d=t.value.replace(/\D/g,'').slice(0,8),o=d.slice(0,2);if(d.length>2)o+='.'+d.slice(2,4);if(d.length>4)o+='.'+d.slice(4);t.value=o});
function perG(c,g){var p=+c.dataset.price,u=c.dataset.unit;g=Math.max(g||60,1);if(u==='chel')return p;if(u==='chas')return p*5/g;return p/g}
/* ---------- каталог: фильтры ---------- */
var ff=$('#ff'),grid=$('#grid');
if(ff&&grid){
 var cards=$$('.plc',grid),seg=$('#where'),found=$('#found'),none=$('#none'),sort=$('#sort');
 var pre={};try{pre=JSON.parse($('#katalog').dataset.preset||'{}')}catch(_){}
 function W(){return seg.dataset.v||''}
 function showGroups(){var w=W();$$('[data-show]',ff).forEach(function(g){var k=g.dataset.show;g.hidden=!((k==='msk'&&(w==='Москва'||w==='Центр Москвы'))||(k==='mo'&&w==='Подмосковье'));
  if(g.hidden){var s=$('select',g);if(s)s.value=''}})}
 function plural(n){var a=n%10,b=n%100;return (a===1&&b!==11)?'площадка':(a>=2&&a<=4&&(b<10||b>=20))?'площадки':'площадок'}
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
   if(bud&&perG(c,g)>bud)s=false;
   for(var k in need)if(need[k]&&d[k]!=='1')s=false;
   c.hidden=!s;if(s)n++});
  var v=sort.value,arr=cards.slice();
  if(v==='cheap')arr.sort(function(a,b){return perG(a,g)-perG(b,g)});
  else if(v==='big')arr.sort(function(a,b){return b.dataset.cap-a.dataset.cap});
  else arr.sort(function(a,b){var ga=g||60;return Math.abs(a.dataset.cap-ga*1.3)-Math.abs(b.dataset.cap-ga*1.3)});
  arr.forEach(function(c){grid.appendChild(c)});var cta=$('.plc-cta',grid);if(cta)grid.appendChild(cta);
  found.textContent=n+' '+plural(n)+(w?(w==='Подмосковье'?' в Подмосковье':w==='Центр Москвы'?' в центре Москвы':' в Москве'):' в Москве и Подмосковье');
  none.hidden=n>0;
  if(window.PLMAP)window.PLMAP(cards.filter(function(c){return !c.hidden}).map(function(c){return c.dataset.id}))}
 seg.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;seg.dataset.v=b.dataset.w;$$('button',seg).forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});showGroups();run()});
 ff.addEventListener('change',run);ff.addEventListener('input',function(e){if(e.target.name==='g')run()});sort.addEventListener('change',run);
 ff.addEventListener('reset',function(){setTimeout(function(){seg.dataset.v='';$$('button',seg).forEach(function(x){x.setAttribute('aria-pressed',x.dataset.w===''?'true':'false')});showGroups();run()},0)});
 if(matchMedia('(max-width:900px)').matches)$('#flt').open=false;
 showGroups();
 if(pre.okrug&&ff.elements.okrug)ff.elements.okrug.value=pre.okrug;
 run();
 /* подбор: три подходящие */
 var pf=$('#pf');if(pf)pf.addEventListener('submit',function(e){e.preventDefault();var f=pf.elements,g=+f.g.value||60,ev=f.ev.value,w=f.w.value,bud=+f.bud.value||0;
  var c=cards.filter(function(c){var d=c.dataset;if(+d.cap<g)return false;if(ev&&d.ev.split(' ').indexOf(ev)<0)return false;if(w==='Подмосковье'&&d.w!==w)return false;if(w==='Центр Москвы'&&d.w!==w)return false;if(w==='Москва'&&d.w==='Подмосковье')return false;return true});
  c.sort(function(a,b){var pa=perG(a,g),pb=perG(b,g),oa=bud&&pa>bud?1:0,ob=bud&&pb>bud?1:0;return oa-ob||Math.abs(a.dataset.cap-g*1.3)-Math.abs(b.dataset.cap-g*1.3)});
  var pr=$('#pr'),h=$('#pr-h');pr.innerHTML='';c.slice(0,3).forEach(function(x){var k=x.cloneNode(true);k.hidden=false;pr.appendChild(k)});
  h.textContent=c.length?'Подходят под '+g+' гостей. Скидка 5% при бронировании через нас.':'Под эти условия площадок пока нет, оставьте заявку: подберём вручную.';});
}
/* ---------- галерея ---------- */
var gm=$('#gal-m'),gt=$('#gal-t');
if(gm&&gt)gt.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;gm.src=b.dataset.src;gm.alt=b.dataset.alt;$$('button',gt).forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')})});
/* ---------- наборы ---------- */
var dlg=$('#nbdlg'),cur=null;
function closeD(){dlg.hidden=true;document.body.style.overflow='';if(cur)cur.focus()}
if(dlg){
 document.addEventListener('click',function(e){var b=e.target.closest('[data-nb]');if(!b)return;var c=b.closest('.nb'),d=c.dataset;cur=b;
  $('#nb-h').textContent=d.set;$('#nb-m').textContent=$('.plc-m',c).textContent;var im=$('img',c);$('#nb-i').src=im.src;$('#nb-i').alt=im.alt;
  var L=JSON.parse(d.items||'[]'),ul=$('#nb-l');ul.textContent='';
  L.forEach(function(x){var li=document.createElement('li'),a=document.createElement('span'),q=document.createElement('b');a.textContent=x[0];q.textContent=x[1]+' шт.';li.appendChild(a);li.appendChild(q);ul.appendChild(li)});
  $('#nb-p').textContent=fmt(+d.sum)+' ₽ за сутки';var a=$('#nb-pov');a.href=d.pov;a.textContent='Все наборы: '+d.povn;
  $('#nb-go').dataset.set=d.set;dlg.hidden=false;document.body.style.overflow='hidden';$('.dx',dlg).focus()});
 dlg.addEventListener('click',function(e){if(e.target===dlg||e.target.closest('.dx'))closeD()});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!dlg.hidden)closeD()});
 $('#nb-go').addEventListener('click',function(){var f=$('.pf-lead');if(f){f.elements.nabor.value=this.dataset.set;var p=$('.fmsg',f);if(p)p.textContent='В заявку добавлен набор «'+this.dataset.set+'»';}
  dlg.hidden=true;document.body.style.overflow='';$('#podbor').scrollIntoView({behavior:'smooth'})});
}
/* ---------- карта ---------- */
var maps=$$('.lmap');if(!maps.length)return;
function loadL(cb){if(window.L)return cb();var s=document.createElement('script');s.src=document.querySelector('link[href*="leaflet.css"]').href.replace('leaflet.css','leaflet.js');s.onload=cb;document.head.appendChild(s)}
function init(el){loadL(function(){var pts=JSON.parse(el.dataset.pts||'[]');if(!pts.length)return;
 var m=L.map(el,{scrollWheelZoom:false});m.attributionControl.setPrefix(false);
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'© участники OpenStreetMap'}).addTo(m);
 el.addEventListener('click',function(){m.scrollWheelZoom.enable()});el.addEventListener('mouseleave',function(){m.scrollWheelZoom.disable()});
 var mk={},b=[];
 pts.forEach(function(p){var ic=L.divIcon({className:'',html:'<span class="pin2'+(p.main?' main':'')+'">'+(p.c>=1000?String(p.c).replace(/\B(?=(\d{3})+(?!\d))/g,'\u202f'):p.c)+'</span>',iconSize:[64,38],iconAnchor:[32,38],popupAnchor:[0,-36]});
  var d=document.createElement('div');d.className='pp';var bb=document.createElement('b');bb.textContent=p.n;d.appendChild(bb);d.appendChild(document.createTextNode(p.t+', до '+p.c+' гостей'));
  if(!p.main){var a=document.createElement('a');a.href=p.u;a.textContent='Открыть площадку';d.appendChild(document.createElement('br'));d.appendChild(a)}
  mk[p.id]=L.marker([p.la,p.lo],{icon:ic,title:p.n,zIndexOffset:p.main?1000:0}).bindPopup(d).addTo(m);b.push([p.la,p.lo])});
 if(b.length===1)m.setView(b[0],12);else m.fitBounds(b,{padding:[40,40],maxZoom:13});
 if(el.id==='map-all')window.PLMAP=function(ids){var bb=[];Object.keys(mk).forEach(function(k){var on=ids.indexOf(k)>=0;if(on){mk[k].addTo(m);var ll=mk[k].getLatLng();bb.push([ll.lat,ll.lng])}else m.removeLayer(mk[k])});if(bb.length>1)m.fitBounds(bb,{padding:[40,40],maxZoom:13});else if(bb.length)m.setView(bb[0],12)};
})}
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){io.unobserve(x.target);init(x.target)}})},{rootMargin:'400px'});maps.forEach(function(el){io.observe(el)})}else maps.forEach(init);
})();
