/* n08-glavnaya.js: главная проката. «Актуальные праздники» по дате, ряды «Топ-10» по календарю sezon.js, «Посмотреть ещё», выбор повода и числа гостей.
   Разметка уже собрана шагом 20_glavnaya.py на 08.12.2026; здесь только поправка под сегодняшнюю дату. */
(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var DAY=864e5,now=new Date(),today=new Date(now.getFullYear(),now.getMonth(),now.getDate());
var MON=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
var pl=function(n,a,b,c){var m=n%10,h=n%100;return m===1&&h!==11?a:(m>=2&&m<=4&&(h<12||h>14))?b:c};
function left(s,f){if(s<=today&&f>=today)return 'сезон уже идёт';var n=Math.round((s-today)/DAY);if(n<=0)return 'сегодня';if(n===1)return 'завтра';
 if(n<=6)return 'через '+n+' '+pl(n,'день','дня','дней');if(n<=10)return 'через неделю';if(n<=13)return 'через '+n+' '+pl(n,'день','дня','дней');
 if(n<35){var k=Math.round(n/7);return 'через '+k+' '+pl(k,'неделю','недели','недель');}
 var m=Math.round(n/30.4);if(m<=1)return 'через месяц';if(m>=12)return 'через год';return 'через '+m+' '+pl(m,'месяц','месяца','месяцев');}
function md(y,s){var a=s.split('-');return new Date(y,+a[0]-1,+a[1])}
function next(D){var best=null;for(var y=today.getFullYear()-1;y<=today.getFullYear()+2;y++){var r=D[y]||D['*'];if(!r)continue;
 var s=md(y,r[0]),f=md(y,r[1]);if(f<s)f=md(y+1,r[1]);if(f>=today&&(!best||s<best.s))best={s:s,f:f};}return best}
function dtxt(o){var s=o.s,f=o.f;if(+s===+f)return s.getDate()+' '+MON[s.getMonth()];
 if(s.getMonth()===f.getMonth())return s.getDate()+'-'+f.getDate()+' '+MON[s.getMonth()];
 return 'с '+s.getDate()+' '+MON[s.getMonth()]+' до '+f.getDate()+' '+MON[f.getMonth()];}

/* ---- «Актуальные праздники»: пять ближайших по дате ---- */
var ul=$('#aktualnye .pz-l');
if(ul){
 var LIM=5,L=$$('.pz',ul).map(function(li){return {li:li,o:next(JSON.parse(li.getAttribute('data-d')))}}).filter(function(x){return x.o});
 L.sort(function(a,b){return a.o.s-b.o.s});
 L.forEach(function(x,i){ul.appendChild(x.li);x.li.hidden=i>=LIM;x.li.classList.toggle('pz-lead',i===0);
  $('.pz-when',x.li).textContent=left(x.o.s,x.o.f);
  var a=$('.pz-sub[data-auto]',x.li);if(a)a.textContent=dtxt(x.o);});
 $$('.pz',ul).forEach(function(li){if(!L.some(function(x){return x.li===li}))li.hidden=true});
}

/* ---- ряды «Топ-10»: текущий сезон по sezon.js, затем следующие ---- */
var box=$('#top10');
function arrows(sec){var l=$('.t10-l',sec),pv=$('.t10-ar[data-d="-1"]',sec),nx=$('.t10-ar[data-d="1"]',sec);if(!l||!pv||sec._ar)return;sec._ar=1;
 function st(){pv.disabled=l.scrollLeft<=4;nx.disabled=l.scrollLeft+l.clientWidth>=l.scrollWidth-4}
 [pv,nx].forEach(function(b){b.addEventListener('click',function(){l.scrollBy({left:+b.dataset.d*Math.max(l.clientWidth*.85,300),behavior:'smooth'})})});
 l.addEventListener('scroll',function(){clearTimeout(l._t);l._t=setTimeout(st,60)},{passive:true});addEventListener('resize',st);sec._st=st;st();}
Array.prototype.forEach.call(document.querySelectorAll('#top10-vse .t10'),arrows); /* общий ряд «Топ-10 оборудования для мероприятий» (n08t10) */
if(box){
 $$('template[data-k]',box).forEach(function(t){t.parentNode.replaceChild(t.content,t)}); /* скрытые ряды лежат в template, раскрываем в живую разметку */
 var rows={};$$('.t10[data-k]',box).forEach(function(r){rows[r.getAttribute('data-k')]=r});
 var S=window.PROKAT_SEZON||[],cur=window.prokatSezon?window.prokatSezon(now,rows,false):'';
 if(rows['novyj-god']&&!rows['rozhdestvo']&&now.getMonth()===0&&now.getDate()<=10)cur='novyj-god'; /* 1-10 января ряда «Рождество» нет: ведёт Новый год */
 var keys=S.map(function(x){return x[0]}).filter(function(k){return rows[k]});
 var at=Math.max(0,keys.indexOf(cur)),order=keys.slice(at).concat(keys.slice(0,at)).filter(function(k){return k===cur||k!=='rozhdestvo'});
 var more=$('#top10-more'),STEP=2,shown=0;
 order.forEach(function(k){box.appendChild(rows[k])});
 $$('.t10[data-k]',box).forEach(function(r){if(order.indexOf(r.getAttribute('data-k'))<0)r.remove();else r.hidden=true});
 function reveal(n){var c=0;while(c<n&&shown<order.length){var r=rows[order[shown]];r.hidden=false;arrows(r);if(r._st)r._st();shown++;c++}
  if(more&&shown>=order.length)more.hidden=true}
 reveal(STEP);
 var btn=more&&$('button',more);if(btn)btn.addEventListener('click',function(){var first=rows[order[shown]];reveal(STEP);if(first&&first.scrollIntoView&&!matchMedia('(prefers-reduced-motion: reduce)').matches)first.scrollIntoView({behavior:'smooth',block:'start'})});
}

/* ---- «Готовые наборы»: повод + число гостей -> /gotovye-nabory/?povod=…&g=… ---- */
var pk=$('.np-pick');
if(pk&&pk.querySelector('a.btn')){var go=$('a.btn',pk),sp=$('select[name=povod]',pk),sg=$('select[name=g]',pk),base=go.getAttribute('data-base');
 function upd(){var q=[];if(sp.value)q.push('povod='+encodeURIComponent(sp.value));if(sg.value)q.push('g='+encodeURIComponent(sg.value));go.href=base+(q.length?'?'+q.join('&'):'')}
 sp.addEventListener('change',upd);sg.addEventListener('change',upd);upd();}
})();
