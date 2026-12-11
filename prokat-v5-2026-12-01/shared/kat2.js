/* kat2.js: категория с пузырями, рядами «Топ-10» и фильтром без перезагрузки (n02-prokat-kategorii).
   Данные: window.K2 = {items:[{i,n,p,u,img,sub,pov:{korp:.8..},g:['s','m'],sk}], subs:[[k,name]], pov:[[k,name]], gosti:[[k,name]]}.
   Попап и «В корзину» обслуживает shared/katalog.js по data-item и .kc-add. */
(function(){
var K=window.K2;
var PAGE=24,POV_MIN=.6;
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var fmt=function(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0')};
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var unit=function(p,u){return u==='час'?fmt(p)+' ₽ в час':'от\u00a0'+fmt(p)+'\u00a0₽ за\u00a0'+(u||'сутки')};
var pl=function(n,a,b,c){var m=n%10,h=n%100;return m===1&&h!==11?a:(m>=2&&m<=4&&(h<12||h>14))?b:c};
var norm=function(s){return s.toLowerCase().replace(/ё/g,'е')};
var stem=function(w){w=norm(w);if(w.length>4)w=w.replace(/[аяыиеуюоьй]$/,'');return w};
/* главная каталога в режиме раздела (?k=): ряды и пузыри прячем вместе с плиткой */
var ka=$('#kall'),kk=$('.k2kat');if(ka&&kk&&ka.hidden)kk.hidden=true;
if(K)K.items.forEach(function(r,ix){r.o=ix;r.nw=norm(r.n).split(/[^a-zа-я0-9]+/).filter(Boolean).map(stem);});

/* ---------- ряды «Топ-10»: стрелки листают ленту на ширину видимой части ---------- */
$$('.t10').forEach(function(sec){
 var l=$('.t10-l',sec),pv=$('.t10-ar[data-d="-1"]',sec),nx=$('.t10-ar[data-d="1"]',sec);if(!l||!pv)return;
 function st(){pv.disabled=l.scrollLeft<=4;nx.disabled=l.scrollLeft+l.clientWidth>=l.scrollWidth-4;}
 [pv,nx].forEach(function(b){b.addEventListener('click',function(){l.scrollBy({left:+b.dataset.d*Math.max(l.clientWidth*.85,300),behavior:'smooth'});});});
 l.addEventListener('scroll',function(){clearTimeout(l._t);l._t=setTimeout(st,60);},{passive:true});
 window.addEventListener('resize',st);st();
});

/* ---------- полный каталог ---------- */
var box=$('#k2v');if(!K||!box)return;
var S={sub:{},pov:{},g:{},sk:false,pmin:null,pmax:null,q:'',sort:'p'},list=[],shown=0;
function opts(id,arr,key){
 $('#'+id).innerHTML=arr.map(function(a){return '<label class="kf-o"><input type="checkbox" data-f="'+key+'" value="'+a[0]+'"><span>'+esc(a[1])+'</span><small data-c="'+key+':'+a[0]+'"></small></label>'}).join('');}
opts('k2sub',K.subs,'sub');opts('k2pov',K.pov,'pov');opts('k2g',K.gosti,'g');
var any=function(o){for(var k in o)if(o[k])return true;return false};
/* проверка одной позиции; skip = какую группу фильтров не учитывать (для счётчиков у вариантов) */
function ok(r,skip,t){
 if(skip!=='sub'&&any(S.sub)&&!S.sub[r.sub])return false;
 if(skip!=='pov'&&any(S.pov)){var hit=false;for(var k in S.pov)if(S.pov[k]&&(r.pov[k]||0)>=POV_MIN){hit=true;break}if(!hit)return false;}
 if(skip!=='g'&&any(S.g)){var h2=false;for(var g in S.g)if(S.g[g]&&r.g.indexOf(g)>=0){h2=true;break}if(!h2)return false;}
 if(skip!=='sk'&&S.sk&&!(r.sk>1))return false;
 if(S.pmin!==null&&r.p<S.pmin)return false;if(S.pmax!==null&&r.p>S.pmax)return false;
 for(var j=0;j<t.length;j++){var x=t[j];if(!r.nw.some(function(w){return w.indexOf(x)===0||(x.length>=4&&w.indexOf(x)>0)}))return false;}
 return true;}
function card(r){return '<li class="kc"><button class="kc-top" type="button" data-item="'+r.i+'"><span class="kc-i"><img src="'+r.img+'" alt="'+esc(r.a||r.n)+'" width="800" height="600" loading="lazy"></span><span class="kc-n">'+esc(r.n)+'</span><span class="kc-p">'+unit(r.p,r.u)+'</span></button>'+
 '<div class="kc-bb"><button class="btn btn-red kc-add" type="button" data-id="'+r.i+'" data-n="'+esc(r.n)+'" data-p="'+r.p+'">В корзину</button><button class="btn btn-line kc-more" type="button" data-item="'+r.i+'">Подробнее</button></div></li>';}
function apply(){
 var t=norm(S.q).split(/[^a-zа-я0-9]+/).filter(Boolean).map(stem);
 list=K.items.filter(function(r){return ok(r,null,t)});
 list.sort(S.sort==='a'?function(a,b){return a.p-b.p||a.o-b.o}:S.sort==='d'?function(a,b){return b.p-a.p||a.o-b.o}:function(a,b){return a.o-b.o});
 /* счётчики у вариантов: сколько будет, если отметить этот вариант */
 ['sub','pov','g'].forEach(function(key){
  var base=K.items.filter(function(r){return ok(r,key,t)});
  $$('[data-c^="'+key+':"]').forEach(function(sm){var v=sm.dataset.c.split(':')[1];
   var n=base.filter(function(r){return key==='sub'?r.sub===v:key==='pov'?(r.pov[v]||0)>=POV_MIN:r.g.indexOf(v)>=0}).length;
   sm.textContent=n;sm.closest('.kf-o').classList.toggle('off',!n&&!S[key][v]);});});
 var skn=K.items.filter(function(r){return ok(r,'sk',t)&&r.sk>1}).length;$('[data-c="sk"]').textContent=skn;
 shown=0;$('#k2grid').innerHTML='';more();sync();}
function more(){var n=Math.min(PAGE,list.length-shown);
 $('#k2grid').insertAdjacentHTML('beforeend',list.slice(shown,shown+n).map(card).join(''));shown+=n;tail();}
function tail(){
 $('#k2count').textContent=list.length?'Найдено '+list.length+' '+pl(list.length,'позиция','позиции','позиций'):'Ничего не найдено';
 $('#k2empty').hidden=list.length>0;var m=$('#k2more');m.parentNode.hidden=shown>=list.length;
 if(shown<list.length)$('span',m).textContent='Показать ещё '+Math.min(PAGE,list.length-shown);
 var nf=$$('#k2side input[type=checkbox]:checked').length+(S.pmin!==null?1:0)+(S.pmax!==null?1:0),b=$('#k2nf');b.textContent=nf;b.hidden=!nf;}
/* состояние в адресе (?sub=&pov=…), чтобы подборку можно было переслать; без перезагрузки */
function sync(){var p=new URLSearchParams();
 ['sub','pov','g'].forEach(function(k){var v=Object.keys(S[k]).filter(function(x){return S[k][x]});if(v.length)p.set(k,v.join(','));});
 if(S.sk)p.set('sk','1');if(S.pmin!==null)p.set('ot',S.pmin);if(S.pmax!==null)p.set('do',S.pmax);if(S.sort!=='p')p.set('sort',S.sort);
 var s=p.toString();history.replaceState(null,'',location.pathname+(s?'?'+s:'')+location.hash);
 $$('.lenta a[data-sub]').forEach(function(a){a.classList.toggle('on',!!S.sub[a.dataset.sub]&&Object.keys(S.sub).filter(function(x){return S.sub[x]}).length===1);});}
function paint(){$$('#k2side input[data-f]').forEach(function(c){c.checked=!!S[c.dataset.f][c.value]});
 $('#k2sk').checked=S.sk;$('#k2pmin').value=S.pmin===null?'':S.pmin;$('#k2pmax').value=S.pmax===null?'':S.pmax;$('#k2q').value=S.q;$('#k2sort').value=S.sort;}
function clear(){S.sub={};S.pov={};S.g={};S.sk=false;S.pmin=S.pmax=null;S.q='';}
function read(){var p=new URLSearchParams(location.search);
 ['sub','pov','g'].forEach(function(k){(p.get(k)||'').split(',').filter(Boolean).forEach(function(v){S[k][v]=true})});
 S.sk=p.get('sk')==='1';var n=function(v){return v===null||v===''||isNaN(+v)?null:+v};S.pmin=n(p.get('ot'));S.pmax=n(p.get('do'));S.sort=p.get('sort')||'p';}
/* пузыри и ссылки «Все для …»: #roboty, #pov-korp ставят один фильтр и ведут к каталогу */
function hash(scroll){var h=decodeURIComponent(location.hash.slice(1));if(!h)return false;
 var isSub=K.subs.some(function(s){return s[0]===h}),pv=h.indexOf('pov-')===0&&K.pov.some(function(s){return 'pov-'+s[0]===h});
 if(!isSub&&!pv)return false;
 clear();if(isSub)S.sub[h]=true;else S.pov[h.slice(4)]=true;paint();apply();
 if(scroll)box.scrollIntoView({behavior:'smooth',block:'start'});return true;}
document.addEventListener('click',function(e){var a=e.target.closest('a[href^="#"]');if(!a)return;
 var h=a.getAttribute('href');if(h===location.hash){e.preventDefault();hash(true);}});
window.addEventListener('hashchange',function(){hash(true)});
box.addEventListener('change',function(e){var c=e.target;
 if(c.dataset&&c.dataset.f){S[c.dataset.f][c.value]=c.checked;apply();}
 else if(c.id==='k2sk'){S.sk=c.checked;apply();}
 else if(c.id==='k2sort'){S.sort=c.value;apply();}});
var num=function(v){v=String(v).trim();return v===''||isNaN(+v)?null:+v};
$('#k2pmin').addEventListener('input',function(){S.pmin=num(this.value);apply();});
$('#k2pmax').addEventListener('input',function(){S.pmax=num(this.value);apply();});
var qt;$('#k2q').addEventListener('input',function(){var v=this.value;clearTimeout(qt);qt=setTimeout(function(){S.q=v;apply();},120);});
$('#k2more').addEventListener('click',function(e){e.stopPropagation();more();});
$$('[data-k2reset]').forEach(function(b){b.addEventListener('click',function(){clear();S.sort='p';paint();apply();});});
var fo=$('#k2fOpen');fo.addEventListener('click',function(){var o=$('#k2side').classList.toggle('open');fo.setAttribute('aria-expanded',o);});
read();if(!hash(false)){paint();apply();}
})();
