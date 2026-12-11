/* katalog.js: «В корзину» на карточках, поправки попапа, страница /katalog/?k= */
(function(){
var ROOT='/previews/prokat-v5-2026-12-01/',SITE='/previews/prokat-sajt/',PAGE=24;
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var fmt=function(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0')};
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var unit=function(p,u){return u==='час'?fmt(p)+' ₽ в час':'от\u00a0'+fmt(p)+'\u00a0₽ за\u00a0'+(u||'сутки')};
var pl=function(n,a,b,c){var m=n%10,h=n%100;return m===1&&h!==11?a:(m>=2&&m<=4&&(h<12||h>14))?b:c};
/* ---------- «В корзину» и попап (shell.js открывает попап раньше, поправки после него) ---------- */
document.addEventListener('click',function(e){
 var a=e.target.closest('.kc-add');
 if(a){if(!(+a.dataset.p>0))return;if(window.ProkatShell)ProkatShell.cart.add([{id:a.dataset.id,name:a.dataset.n,price:+a.dataset.p,qty:1}]);
  if(a._t0==null)a._t0=a.textContent;a.textContent='В корзине';a.classList.add('done');clearTimeout(a._t);a._t=setTimeout(function(){a.textContent=a._t0;a.classList.remove('done')},1600);return;}
 var b=e.target.closest('[data-item]');if(!b)return;
 var it=(window.PROKAT_ITEMS||{})[b.dataset.item];if(!it||!it.u)return;
 var c=$('#pCost');if(c)c.innerHTML=(it.u==='час'?'':'от ')+fmt(it.price)+' ₽<small>'+(it.u==='час'?'в час':'за '+it.u)+(it.dlv?'':', без доставки и монтажа')+'</small>';
 if(it.dlv){var d=$$('.pi dl>div').pop();if(d)$('dd',d).textContent=it.dlv;}
});
/* ---------- «Узнать цену» (позиции без цены): мини-форма телефона на месте ---------- */
document.addEventListener('click',function(e){
 var b=e.target.closest('.kc-ask-b'),x=e.target.closest('.kc-x');
 if(b){var box=$('.kc-ask',b.parentNode);box.hidden=false;b.setAttribute('aria-expanded','true');var t=$('input[data-tel]',box);if(t)t.focus({preventScroll:true});}
 else if(x){var bx=x.closest('.kc-ask');bx.hidden=true;var bb=$('.kc-ask-b',bx.parentNode);if(bb){bb.setAttribute('aria-expanded','false');bb.focus({preventScroll:true});}}
});
/* ---------- /katalog/ ---------- */
var kview=$('#kview');if(!kview)return;
var q=new URLSearchParams(location.search),KAT=window.KAT,ST=!!KAT.k,k=ST?KAT.k:q.get('k');
if(!k||!KAT.cats[k])return;
var cat=KAT.cats[k],D=null,list=[],shown=0,sel={},pmin=null,pmax=null,qs='',sort='p';
var pre=$$('#kgrid .kc').length;
if(!ST){var ka=$('#kall');if(ka)ka.hidden=true;kview.hidden=false;
var h1='Аренда '+cat[1]+' для мероприятий';
$('#kh1').textContent=h1;var bk=$('#kback');if(bk)bk.hidden=false;
document.title=h1+' в Москве: цены, фото, смета | Прокат Столица';
var cn=$('link[rel=canonical]');if(cn)cn.href=cn.href.replace(/\/katalog\/.*$/,'/katalog/'+k+'/');}
var stem=function(w){w=w.toLowerCase().replace(/ё/g,'е');if(/ер$/.test(w)&&w.length>4)w=w.slice(0,-2)+'р';if(w.length>4)w=w.replace(/[аяыиеуюоьй]$/,'');return w};
var norm=function(s){return s.toLowerCase().replace(/ё/g,'е')};
fetch(ROOT+'katalog/data/'+k+'.json').then(function(r){return r.json()}).then(function(d){
 D=d;var reg=window.PROKAT_ITEMS;
 d.items.forEach(function(r){r.nw=norm(r.n).split(/[^a-zа-я0-9]+/).filter(Boolean).map(stem);reg[r.i]={id:r.i,name:r.n,price:r.p,u:r.u,spec:r.sp||'',photos:[SITE+r.img].concat((r.x||[]).map(function(x){return SITE+x})),what:r.n+' в аренду на мероприятие в Москве и области.',sec:ROOT+'katalog/?k='+k};});
 var mn=Math.min.apply(null,d.items.map(function(r){return r.p})),mx=Math.max.apply(null,d.items.map(function(r){return r.p}));

 if(!ST)$('#klead').textContent=d.items.length+' '+pl(d.items.length,'позиция','позиции','позиций')+' от '+fmt(mn)+' ₽ за сутки. Нажмите на позицию, чтобы посмотреть фото, и добавьте её в корзину.';
 $('#krng').textContent='В разделе: от '+fmt(mn)+' до '+fmt(mx)+' ₽';
 var cnt=d.subs.map(function(_,i){return d.items.filter(function(r){return r.s===i}).length});
 $('#ksubs').innerHTML=d.subs.length>1?d.subs.map(function(s,i){return '<label class="kf-o"><input type="checkbox" data-s="'+i+'"><span>'+esc(s)+'</span><small>'+cnt[i]+'</small></label>'}).join(''):'<p class="kf-rng">'+esc(d.subs[0])+'</p>';
 apply(true);var q0=q.get('q'),s0=q.get('s');if(s0)s0.split(',').forEach(function(i){sel[i]=true;var c=$('#ksubs input[data-s="'+i+'"]');if(c)c.checked=true});if(q0){qs=q0;$('#kq').value=q.get('n')||q0.replace(/\|/g,', ');}if(q0||s0)apply();});
function card(r){return '<li class="kc"><button class="kc-top" type="button" data-item="'+r.i+'"><span class="kc-i"><img src="'+SITE+r.img+'" alt="'+esc(window.ALT_T?ALT_T.replace('{Название}',r.n):r.n)+'" width="800" height="600" loading="lazy"></span><span class="kc-n">'+esc(r.n)+'</span><span class="kc-p">'+unit(r.p,r.u)+'</span></button>'+
 '<div class="kc-bb"><button class="btn btn-red kc-add" type="button" data-id="'+r.i+'" data-n="'+esc(r.n)+'" data-p="'+r.p+'">В корзину</button><button class="btn btn-line kc-more" type="button" data-item="'+r.i+'">Подробнее</button></div></li>';}
function apply(keep){var any=Object.keys(sel).some(function(i){return sel[i]});
 var T=norm(qs).split('|').map(function(a){return a.split(/[^a-zа-я0-9]+/).filter(Boolean).map(stem)}).filter(function(a){return a.length});
 list=D.items.filter(function(r){if(any&&!sel[r.s])return false;if(pmin!==null&&r.p<pmin)return false;if(pmax!==null&&r.p>pmax)return false;
  return !T.length||T.some(function(t){return t.every(function(x){return r.nw.some(function(w){return w.indexOf(x)===0||(x.length>=4&&w.indexOf(x)>0)})})});});
 if(sort!=='p')list.sort(function(a,b){return sort==='a'?(a.p-b.p||(a.n<b.n?-1:1)):(b.p-a.p||(a.n<b.n?-1:1))});
 if(keep&&pre&&pre<=list.length){shown=pre;tail();return;}
 shown=0;$('#kgrid').innerHTML='';more();}
function more(){var g=$('#kgrid'),n=Math.min(PAGE,list.length-shown);
 g.insertAdjacentHTML('beforeend',list.slice(shown,shown+n).map(card).join(''));shown+=n;tail();}
function tail(){
 $('#kcount').textContent=list.length?'Показано '+shown+' из '+list.length:'';
 $('#kempty').hidden=list.length>0;var m=$('#kmore');m.hidden=shown>=list.length;
 if(!m.hidden)$('span',m).textContent='Показать ещё '+Math.min(PAGE,list.length-shown);}
$('#kmore').addEventListener('click',function(e){e.stopPropagation();more();});
$('#ksubs').addEventListener('change',function(e){var c=e.target.closest('input[data-s]');if(!c)return;sel[c.dataset.s]=c.checked;apply();});
var num=function(v){v=String(v).trim();return v===''||isNaN(+v)?null:+v};
$('#kpmin').addEventListener('input',function(){pmin=num(this.value);apply();});
$('#kpmax').addEventListener('input',function(){pmax=num(this.value);apply();});
var qt;$('#kq').addEventListener('input',function(){var v=this.value;clearTimeout(qt);qt=setTimeout(function(){qs=v;apply();},120);});
$('#ksort').addEventListener('change',function(){sort=this.value;apply();});
$('#kreset').addEventListener('click',function(){sel={};pmin=pmax=null;qs='';sort='p';$$('#ksubs input').forEach(function(c){c.checked=false});$('#kpmin').value='';$('#kpmax').value='';$('#kq').value='';$('#ksort').value='p';apply();});
var fo=$('#kfOpen');fo.addEventListener('click',function(){var o=$('#kside').classList.toggle('open');fo.setAttribute('aria-expanded',o);});
})();
