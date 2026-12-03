(function(){
var D=window.AKV||[],R=window.AKV_REC||1,root=document.documentElement,inf=document.getElementById('vpI'),bs=document.querySelectorAll('.vp-b'),o=document.querySelector('.vp-o');
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function li(a){return a.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')}
function set(n,push){var d=D[n-1];if(!d)return;root.setAttribute('data-akv',n);
 bs.forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.n===n?'true':'false')});
 inf.innerHTML='<p class="vp-n">'+n+'. '+esc(d.name)+(n===R?' <span class="vp-r">Рекомендую</span>':'')+'</p><p class="vp-h">'+esc(d.how)+'</p><p class="vp-v">'+esc(d.vyvod)+'</p><p class="vp-l">Плюсы</p><ul>'+li(d.plus)+'</ul><p class="vp-l">Минусы</p><ul>'+li(d.minus)+'</ul><p class="vp-oc">Оценка: '+esc(d.ocenka)+'</p>';
 var u=new URL(location.href);u.searchParams.set('v',n);if(push)history.replaceState(null,'',u);
 if(o){var ou=new URL(o.href,location.href);ou.searchParams.set('v',n);o.href=ou.pathname+ou.search}}
var vp=document.getElementById('vp'),x=document.getElementById('vpX');if(x)x.addEventListener('click',function(){var op=vp.classList.toggle('is-open');x.setAttribute('aria-expanded',op?'true':'false');x.textContent=op?'Свернуть':'Подробнее'});
bs.forEach(function(b){b.addEventListener('click',function(){set(+b.dataset.n,true)})});
set(+root.getAttribute('data-akv')||R,false);
})();
