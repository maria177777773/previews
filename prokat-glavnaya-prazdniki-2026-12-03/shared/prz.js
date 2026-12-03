/* prz.js: блок «Актуальные праздники» и ряды «Топ-10» по ближайшему поводу (варианты 03.12.2026) */
(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var q=new URLSearchParams(location.search),H=document.documentElement,V=+H.getAttribute('data-pv')||1;
var DAY=864e5,now=new Date(),dq=/^\d{4}-\d{2}-\d{2}$/.test(q.get('d')||'')?q.get('d').split('-'):null;
var today=dq?new Date(+dq[0],+dq[1]-1,+dq[2]):new Date(now.getFullYear(),now.getMonth(),now.getDate());
var MON=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
var pl=function(n,a,b,c){var m=n%10,h=n%100;return m===1&&h!==11?a:(m>=2&&m<=4&&(h<12||h>14))?b:c};
function left(s,f){if(s<=today&&f>=today)return 'сезон уже идёт';var n=Math.round((s-today)/DAY);if(n<=0)return 'сегодня';if(n===1)return 'завтра';
 if(n<=6)return 'через '+n+' '+pl(n,'день','дня','дней');if(n<=10)return 'через неделю';if(n<=13)return 'через '+n+' '+pl(n,'день','дня','дней');
 if(n<35){var k=Math.round(n/7);return 'через '+k+' '+pl(k,'неделю','недели','недель');}
 var m=Math.round(n/30.4);if(m<=1)return 'через месяц';if(m>=12)return 'через год';return 'через '+m+' '+pl(m,'месяц','месяца','месяцев');}
function md(y,s){var a=s.split('-');return new Date(y,+a[0]-1,+a[1])}
/* ближайшее проведение повода: первое, которое ещё не закончилось */
function next(D){var best=null;for(var y=today.getFullYear()-1;y<=today.getFullYear()+2;y++){var r=D[y]||D['*'];if(!r)continue;
 var s=md(y,r[0]),f=md(y,r[1]);if(f<s)f=md(y+1,r[1]);if(f>=today&&(!best||s<best.s))best={s:s,f:f};}return best}
function dtxt(o){var s=o.s,f=o.f;if(+s===+f)return s.getDate()+' '+MON[s.getMonth()];
 if(s.getMonth()===f.getMonth())return s.getDate()+'-'+f.getDate()+' '+MON[s.getMonth()];
 return 'с '+s.getDate()+' '+MON[s.getMonth()]+' до '+f.getDate()+' '+MON[f.getMonth()];}
var LIM={1:5,2:4,3:6,4:5,5:5,6:5,7:6,8:8}[V]||5;
var ul=$('#aktualnye .pz-l');if(!ul)return;
var L=$$('.pz',ul).map(function(li){var o=next(JSON.parse(li.getAttribute('data-d')));return {li:li,o:o}}).filter(function(x){return x.o});
L.sort(function(a,b){return a.o.s-b.o.s});
L.forEach(function(x,i){ul.appendChild(x.li);x.li.hidden=i>=LIM;x.li.classList.toggle('pz-lead',i===0);
 $('.pz-when',x.li).textContent=left(x.o.s,x.o.f);
 var a=$('.pz-sub[data-auto]',x.li);if(a)a.textContent=dtxt(x.o);
 var dt=document.createElement('span');dt.className='pz-date';dt.textContent=x.li.dataset.k==='novyj-god'?'декабрь':dtxt(x.o);if(dt.textContent.toLowerCase()===$('.pz-n',x.li).textContent.toLowerCase())dt.className+=' pz-dup';$('.pz-b',x.li).insertBefore(dt,$('.pz-b',x.li).firstChild);});
$$('.pz',ul).forEach(function(li){if(!L.some(function(x){return x.li===li}))li.hidden=true});
/* ряды «Топ-10»: два ближайших повода по порядку */
var box=$('#top10');
L.slice(0,2).forEach(function(x){var r=$('.t10[data-k="'+x.li.dataset.k+'"]',box);if(r){box.appendChild(r);r.hidden=false}});
/* вариант 7: вкладки */
var tabs=$('#aktualnye .pz-tabs');
if(V===7){var vis=L.slice(0,LIM);vis.forEach(function(x,i){var b=document.createElement('button');b.type='button';b.setAttribute('role','tab');
 b.innerHTML='<span class="pzt-n"></span><span class="pzt-d"></span>';b.firstChild.textContent=$('.pz-n',x.li).textContent;b.lastChild.textContent=$('.pz-when',x.li).textContent;
 b.addEventListener('click',function(){sel(i)});tabs.appendChild(b)});
 function sel(i){vis.forEach(function(x,j){x.li.classList.toggle('on',i===j);tabs.children[j].setAttribute('aria-selected',i===j)})}
 sel(0);}
/* стрелки: лента праздников (вариант 8) и ряды «Топ-10» */
function arrows(l,pv,nx){if(!l||!pv||!nx)return;function st(){pv.disabled=l.scrollLeft<=4;nx.disabled=l.scrollLeft+l.clientWidth>=l.scrollWidth-4}
 [pv,nx].forEach(function(b){b.addEventListener('click',function(){l.scrollBy({left:+b.dataset.d*Math.max(260,l.clientWidth*.8),behavior:'smooth'})})});
 l.addEventListener('scroll',st,{passive:true});addEventListener('resize',st);st();}
arrows(ul,$('#aktualnye .pz-wrap>.t10-ar[data-d="-1"]'),$('#aktualnye .pz-wrap>.t10-ar[data-d="1"]'));
$$('.t10',box).forEach(function(s){arrows($('.t10-l',s),$('.t10-ar[data-d="-1"]',s),$('.t10-ar[data-d="1"]',s))});
/* переключатель вариантов */
$$('.pzbar a[data-v]').forEach(function(a){var p=new URLSearchParams(location.search);p.set('v',a.dataset.v);a.href='?'+p.toString();if(+a.dataset.v===V)a.setAttribute('aria-current','true')});
var n=$('.pzbar-n');if(n&&window.PZ_V&&PZ_V[V])n.textContent=PZ_V[V][0];
})();
