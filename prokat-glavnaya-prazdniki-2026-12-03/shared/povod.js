/* povod.js: поиск «свой повод» на главной v5 */
(function(){
var D=window.PROKAT_POVOD;if(!D)return;
var q=document.getElementById('pvQ'),st=document.getElementById('pvSt'),rail=document.getElementById('povodyRail'),res=document.getElementById('pvRes'),x=document.querySelector('.pv-x');
if(!q)return;
var fmt=function(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' ₽'};
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var norm=function(s){return String(s).toLowerCase().replace(/ё/g,'е').replace(/[^а-яa-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim()};
var EV={};D.ev.forEach(function(e){EV[e.s]=e});
var DEF=st.textContent;
function match(text){
 var t=norm(text);if(t.length<2)return null;
 var ev=[],cat=[];
 function addE(s){if(EV[s]&&ev.indexOf(s)<0)ev.push(s)}
 function addC(k){if(D.cat[k]&&cat.indexOf(k)<0)cat.push(k)}
 D.syn.forEach(function(r){var k=norm(r[0]);var hit=t.indexOf(k)>=0||k.split(' ').every(function(w){return t.split(' ').some(function(tw){return tw.length>=3&&(tw.indexOf(w)===0||w.indexOf(tw)===0)})});if(hit){r[1].forEach(addE);r[2].forEach(addC)}});
 var words=t.split(' ').filter(function(w){return w.length>=4}).map(function(w){return w.slice(0,Math.max(4,w.length-2))});
 if(words.length){
  D.ev.forEach(function(e){var hay=norm(e.n+' '+e.sets.map(function(s){return s.n}).join(' '));if(words.some(function(w){return hay.indexOf(w)>=0}))addE(e.s)});
  Object.keys(D.cat).forEach(function(k){if(words.some(function(w){return norm(D.cat[k][0]).indexOf(w)>=0}))addC(k)});
 }
 return {ev:ev,cat:cat};
}
function card(e,s,i){return '<li><a class="vc vc-set vc'+(i%3)+'" href="'+e.u+'"><span class="vc-i"><img src="'+esc(s.ph)+'" alt="'+esc(s.n)+'" width="800" height="600" loading="lazy"><span class="vc-when">'+esc(e.n)+'</span></span><span class="vc-b"><span class="vc-n">'+esc(s.n)+'</span><span class="vc-s">'+esc(s.g)+'<br><b>'+fmt(s.t)+'</b> за сутки</span></span></a></li>'}
function run(){
 var v=q.value;x.hidden=!v;
 [].forEach.call(document.querySelectorAll('.pv-chip'),function(c){c.setAttribute('aria-pressed',norm(c.textContent)===norm(v))});
 var m=match(v);
 if(!m){res.hidden=true;rail.hidden=false;st.textContent=DEF;return}
 var html='',seen={},n=0;
 m.ev.forEach(function(s,i){var e=EV[s];e.sets.slice(0,i===0?3:2).forEach(function(z){if(n<10&&!seen[z.ph]){seen[z.ph]=1;html+=card(e,z,n);n++}})});
 if(!n){html='<li><a class="vc vc-set vc0" href="#konsultaciya"><span class="vc-i"><img src="'+esc(D.ev[0].sets[0].ph)+'" alt="" width="800" height="600" loading="lazy"></span><span class="vc-b"><span class="vc-n">Подберём набор за вас</span><span class="vc-s">Расскажите о празднике, пришлём варианты</span></span></a></li>'}
 res.innerHTML=html;res.hidden=false;rail.hidden=true;res.scrollLeft=0;
 var cats=m.cat.slice(0,4).map(function(k){return '<a href="'+D.cat[k][1]+'">'+esc(D.cat[k][0])+'</a>'}).join(', ');
 st.innerHTML=n?('Наборы: '+m.ev.slice(0,3).map(function(s){return esc(EV[s].n)}).join(', ')+(cats?'. Разделы каталога: '+cats:'')):'Такого повода пока нет в списке. Подберём набор вручную'+(cats?'. Посмотрите разделы: '+cats:'');
}
window.prokatPovodMatch=match;
q.addEventListener('input',run);
x.addEventListener('click',function(){q.value='';run();q.focus()});
[].forEach.call(document.querySelectorAll('.pv-chip'),function(c){c.addEventListener('click',function(){q.value=c.textContent;run()})});
})();
