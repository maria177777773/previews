(function(){var D=document,rm=matchMedia('(prefers-reduced-motion:reduce)').matches,tel=matchMedia('(max-width:820px)'),$=function(s,r){return(r||D).querySelector(s)},$$=function(s,r){return[].slice.call((r||D).querySelectorAll(s))};
D.documentElement.classList.add('js');
function el(t,c,x){var e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function see(e,f,t){if(e)new IntersectionObserver(function(a,o){if(a[0].isIntersecting){o.disconnect();f()}},{threshold:t||.12}).observe(e)}
$$('.rv').forEach(function(e){see(e,function(){e.classList.add('in')},.05)});
/* шаги */
$$('.steps').forEach(function(w){var bs=$$('.sg button',w),ln=$('.line i',w),k=0,tm,hand=0,n=bs.length;
function step(i){k=i;bs.forEach(function(b,j){b.classList.toggle('on',j==i);b.setAttribute('aria-pressed',j==i)});ln.style.width=(i+.5)/n*100+'%'}
bs.forEach(function(b,i){b.onclick=function(){hand=1;clearInterval(tm);step(i)}});step(0);
if(!rm)see(w,function(){if(!hand)tm=setInterval(function(){step((k+1)%n)},1900)},.4)});
/* 44 секунды */
var sec=$('#sec');if(sec){var rows=[85.8,77.7,63.7,51.3,38.8,30.8,21.2,14.6,7.9,0,0],sc=$('#sc'),n=$('#n'),go=$('#go'),raf;
var bake=function(){if(rm)return;cancelAnimationFrame(raf);sc.classList.add('go');sec.classList.add('run');go.textContent='Печём...';$('#st').textContent='собираем основу сметы';var t0=performance.now(),T=5200;
(function f(t){var p=Math.min(1,Math.max(0,(t-t0)/T)),v=Math.round(44*p),l=v%10;n.textContent=v;$('#sk').textContent=v>10&&v<15||l>4||!l?'секунд':l>1?'секунды':'секунда';sc.style.setProperty('--c',p<.06?'100%':rows[Math.min(10,Math.floor(p*11))]+'%');
if(p<1)raf=requestAnimationFrame(f);else{sc.classList.remove('go');sec.classList.remove('run');go.textContent='Испечь ещё раз';$('#st').textContent='и основа сметы готова'}})(t0)};
go.onclick=bake;see(sec,bake,.45)}
/* лупа */
var st=$('#stage');if(st){var lay=$('#lay'),ring=$('#ring'),say=$('#say'),tb=$$('.tabs .btn'),cur=null,s0=say.textContent;
var fit=function(){var W=st.clientWidth,H=st.clientHeight,b=Math.max(W,H*1.6);lay.style.width=b+'px';if(!cur){lay.style.transform='none';ring.style.opacity=0;return}
var z=cur,bh=b/1.6,zw=(z[2]-z[0])/2200*b,zh=(z[3]-z[1])/1375*bh,s=Math.max(1,Math.min(W*.82/zw,H*.82/zh,W<600?1.9:2.3)),cx=(z[0]+z[2])/4400*b,cy=(z[1]+z[3])/2750*bh,
x=Math.min(0,Math.max(W-b*s,W/2-cx*s)),y=Math.min(0,Math.max(H-bh*s,H/2-cy*s));lay.style.transform='translate('+x+'px,'+y+'px) scale('+s+')';
ring.style.cssText='opacity:1;left:'+z[0]/22+'%;top:'+z[1]/13.75+'%;width:'+(z[2]-z[0])/22+'%;height:'+(z[3]-z[1])/13.75+'%'};
tb.forEach(function(b){b.setAttribute('aria-pressed',false);b.onclick=function(){var off=b.classList.contains('on')&&!tel.matches;tb.forEach(function(c){c.classList.remove('on');c.setAttribute('aria-pressed',false)});
if(off){cur=null;say.textContent=s0}else{b.classList.add('on');b.setAttribute('aria-pressed',true);cur=b.dataset.z.split(',').map(Number);say.textContent=b.dataset.tx}fit()}});
if(tel.matches)tb[0].onclick();fit();addEventListener('resize',fit)}
/* обложка */
var pr=$('[data-par]'),cv=$('.cov');if(pr&&!rm&&matchMedia('(hover:hover)').matches)cv.onmousemove=function(e){var r=cv.getBoundingClientRect();pr.style.translate=((e.clientX-r.left)/r.width-.5)*-26+'px '+((e.clientY-r.top)/r.height-.5)*-18+'px'};
/* фильм */
$$('.film').forEach(function(f){$('button',f).onclick=function(){var v=el('video');v.controls=true;v.playsInline=true;v.preload='none';v.src=tel.matches&&f.dataset.m||f.dataset.v;v.setAttribute('aria-label',f.dataset.t);f.classList.add('on');f.appendChild(v);v.focus();var p=v.play();if(p)p.catch(function(){})}});
/* живой продукт */
$$('.live').forEach(function(f){var r=$('.ramka',f),p=$('.pusk',f);p.onclick=function(){var i=el('iframe');i.src=f.dataset.u;i.title=f.dataset.t;i.allow='autoplay; microphone';r.appendChild(i);p.hidden=true;p.style.display='none';f.classList.add('on')};
r.addEventListener('click',function(){if(!f.classList.contains('on'))p.click()});
$('.sv',f).onclick=function(){var i=$('iframe',r);if(i)i.remove();p.style.display='';p.hidden=false;f.classList.remove('on');p.focus()}});
/* диалог с ботом */
var rub=function(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,'\u00a0')+'\u00a0₽'};
$$('.chat').forEach(function(c){var K=JSON.parse($('script',c).textContent),bub=$('.bubs',c),ans=$('.ans',c),V,run=0;
function say(t,me){bub.appendChild(el('div','bub'+(me?' me':''),t));bub.scrollTop=bub.scrollHeight}
function pole(k,v,nov){var e=$('[data-f="'+k+'"]',c);if(!e)return;e.textContent=v||'';e.classList.toggle('pust',!v);e.classList.toggle('nov',!!nov);if(nov)setTimeout(function(){e.classList.remove('nov')},1400)}
function itog(){var e=$('[data-itog]',c);if(!e)return;var t=e.dataset.itog;
if(t=='kp')e.textContent=V.n?rub((V.n*3000+(V.log||0))*(1-(V.sk||0)/100)*1.1):'';}
function shag(i){ans.textContent='';var s=K.steps[i],m=++run;
if(!s){say(K.end);if(K.doc)say(K.doc);var b=el('button','btn','Начать заново');b.type='button';b.onclick=start;ans.appendChild(b);var bb=c.querySelector('.bubs');if(bb)bb.scrollTop=bb.scrollHeight;c.dataset.gotov=1;return}
setTimeout(function(){if(m!=run)return;say(s.q);s.a.forEach(function(o){var b=el('button','btn',o.t);b.type='button';b.onclick=function(){say(o.t,1);for(var k in o.f||{})pole(k,o.f[k],1);for(k in o.v||{})V[k]=o.v[k];itog();shag(i+1)};ans.appendChild(b)});bub.scrollTop=bub.scrollHeight},rm||!i?0:420)}
function start(){V={};delete c.dataset.gotov;bub.textContent='';$$('[data-f]',c).forEach(function(e){pole(e.dataset.f,'')});itog();shag(0)}start()});
/* запись на встречу */
$$('.slots').forEach(function(c){var day='',tm='',ok=$('.zap',c),sy=$('.say',c),ras=$('.ras',c),dn=$('.den',c),D0=$$('.dni .vb',c),C0=$$('.chas .vb',c),mine=null;
var zan={0:['11:00','14:00','16:00'],1:['10:00','12:30','16:00'],2:['11:00','14:00','15:00']},lyu={'10:00':'Ирина','15:00':'Денис','11:00':'Анна','12:30':'Олег','14:00':'Вера','16:00':'Павел'},di=0;
function ris(){D0.forEach(function(b,i){b.classList.toggle('on',i==di);b.setAttribute('aria-pressed',i==di)});day=D0[di].textContent;dn.textContent=day;
C0.forEach(function(b){b.disabled=zan[di].indexOf(b.textContent)>-1;b.classList.toggle('on',b.textContent==tm&&!b.disabled);b.setAttribute('aria-pressed',b.textContent==tm)});
ok.disabled=!tm||zan[di].indexOf(tm)>-1;ras.textContent='';var l=zan[di].map(function(t){return[t,lyu[t],0]});if(mine&&mine[0]==di)l.push([mine[1],'Вы',1]);l.sort(function(a,b){return a[0]<b[0]?-1:1}).forEach(function(x){var li=el('li',x[2]?'nov':''),s=el('span','',x[1]+(x[2]?': записались сами':': собеседование'));li.appendChild(el('b','',x[0]));li.appendChild(s);ras.appendChild(li)})}
D0.forEach(function(b,i){b.onclick=function(){di=i;tm='';ris()}});C0.forEach(function(b){b.onclick=function(){tm=b.textContent;ris()}});
ok.onclick=function(){mine=[di,tm];sy.textContent='Готово: '+day+' в '+tm+'. Встреча уже в расписании рекрутера.';tm='';ris()};ris()});
/* команда */
$$('.team').forEach(function(c){var ru=$$('.rol',c),go=$('.sbor',c),l=$('.lyu',c),so=$('.sob',c),im={'хостес':['Соня','Рита','Алина','Настя'],'официант':['Денис','Кирилл','Артём','Тимур'],'промоутер':['Лиза','Майя','Ася','Олег'],'Дед Мороз':['Глеб','Фёдор','Борис','Семён']},run=0;
ru.forEach(function(r){var o=$('output',r),b=$$('button',r);b[0].onclick=function(){o.value=Math.max(0,+o.value-1)};b[1].onclick=function(){o.value=Math.min(3,+o.value+1)}});
go.onclick=function(){var m=++run,q=[];l.textContent='';ru.forEach(function(r){for(var i=0;i<+$('output',r).value;i++)q.push([im[r.dataset.r][i],r.dataset.r])});
if(!q.length){so.textContent='Добавьте хотя бы одного человека';return}so.textContent='Бот пишет людям...';delete c.dataset.gotov;
var li=q.map(function(x){var e=el('li','');e.appendChild(el('span','',x[0]+', '+x[1]));e.appendChild(el('em','','ждём ответ'));l.appendChild(e);return e}),i=0,z=Math.min(1,q.length-1),T=rm?0:480;
(function f(){if(m!=run)return;if(i<li.length){var e=li[i];if(i==z){e.className='net';$('em',e).textContent='не смогу'}else{e.className='da';$('em',e).textContent='буду'}i++;setTimeout(f,T);return}
setTimeout(function(){if(m!=run)return;var e=li[z];e.className='da';$('span',e).textContent=im[q[z][1]][3]+', '+q[z][1];$('em',e).textContent='замена из резерва';so.textContent='Команда собрана: '+q.length+' из '+q.length;c.dataset.gotov=1},rm?0:1100)})()}});
/* тигр */
$$('.tig').forEach(function(c){var b=$$('.fr .btn[data-p]',c),r=$('.sht p',c);function sch(kto){var p=0,k=0;b.forEach(function(x){if(x.classList.contains('on')){p+=+x.dataset.p;k+=+x.dataset.k}});
$('b[data-b]',c).textContent=String(Math.round(p*10)/10).replace('.',',')+' г';$('b[data-k]',c).textContent=Math.round(k)+' ккал';$('.shk.b',c).style.setProperty('--p',Math.min(100,p)+'%');$('.shk.k',c).style.setProperty('--p',Math.min(100,k/20)+'%');
r.textContent=!k?'Пустая тарелка? Смешно. Положи что-нибудь.':kto&&kto.dataset.sh&&p<25?kto.dataset.sh:p<16?'И это всё? Я тигр, а не хомяк.':p<45?'Уже еда. Но до нормы ещё охотиться и охотиться.':p<90?'Вот это тарелка. Ещё немного, и норма твоя.':'День закрыт. Тигр сыт, тигр спокоен, тигр спит.'}
b.forEach(function(x){x.setAttribute('aria-pressed',false);x.onclick=function(){x.classList.toggle('on');x.setAttribute('aria-pressed',x.classList.contains('on'));sch(x)}});$('.nz',c).onclick=function(){b.forEach(function(x){x.classList.remove('on');x.setAttribute('aria-pressed',false)});sch()};sch()});
/* повтори цифры */
$$('.dig').forEach(function(c){var e=$('.ek',c),kl=$$('.kl button',c),go=$('.nach',c),q=[],o=[],len=4,m=0;
function sl(t){e.classList.add('sl');e.textContent=t}function on(v){kl.forEach(function(b){b.disabled=!v})}on(0);
go.onclick=function(){var me=++m,i=0;q=[];o=[];on(0);while(q.length<len){var d=Math.floor(Math.random()*10);if(d!=q[q.length-1])q.push(d)}c.dataset.q=q.join('');e.classList.remove('sl');e.textContent='';go.textContent='Показать новый ряд';
(function f(){if(me!=m)return;if(i<q.length){e.textContent=q[i++];setTimeout(function(){if(me==m)e.textContent='';setTimeout(f,180)},720)}else{sl('Теперь повторите ряд');on(1)}})()};
kl.forEach(function(b){b.onclick=function(){o.push(+b.textContent);e.classList.remove('sl');e.textContent=o.join('');if(o.length<q.length)return;on(0);var ok=o.join()==q.join();setTimeout(function(){if(ok){len=Math.min(9,len+1);sl('Верно! Следующий ряд длиннее: '+len+' цифр'+(len<5?'ы':'')+'.')}else{sl('Был ряд '+q.join(' ')+'. Попробуйте ещё раз.');len=Math.max(3,len-1)}},500)}})});
/* голоса */
var au;$$('.gol .btn').forEach(function(b){b.onclick=function(){var was=b.classList.contains('on');if(au)au.pause();$$('.gol .btn').forEach(function(x){x.classList.remove('on')});if(was)return;au=new Audio(b.dataset.a);b.classList.add('on');au.onended=function(){b.classList.remove('on')};au.play().catch(function(){b.classList.remove('on')})}});
/* фильтр витрины */
var fl=$$('.flt .btn');if(fl.length){var tl=$$('.tile');var pok=function(k){fl.forEach(function(b){var y=b.dataset.k==k;b.classList.toggle('on',y);b.setAttribute('aria-pressed',y)});var v=[];tl.forEach(function(t){var y=k=='vse'||t.dataset.k.split(' ').indexOf(k)>-1;t.hidden=!y;t.classList.toggle('sh',t.dataset.s==1);if(y)v.push(t)});
var par=[];v.forEach(function(t,i){if(t.dataset.s==1){if(par.length==1){par[0].classList.add('sh');par=[]}}else{par.push(t);if(par.length==2)par=[]}});if(par.length==1)par[0].classList.add('sh')};
fl.forEach(function(b){b.onclick=function(){pok(b.dataset.k);history.replaceState(null,'',b.dataset.k=='vse'?location.pathname:'#'+b.dataset.k)}});var h=location.hash.slice(1);pok(fl.some(function(b){return b.dataset.k==h})?h:'vse')}
})();
