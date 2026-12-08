(function(){
var V=+(new URLSearchParams(location.search).get('v'))||1, R=document.documentElement;
var SUN='<svg class="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
var MOON='<svg class="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
var LOGO='/previews/prokat-v5-2026-12-01/shared/logo/';
function dark(){return R.classList.contains('lx')}
function sync(){
 var d=dark();
 document.querySelectorAll('.top .logo img').forEach(function(i){i.src=LOGO+(d?'sh12-na-sinem.svg':'sh12.svg')});
 document.querySelectorAll('[data-lxm]').forEach(function(b){b.setAttribute('aria-pressed',String((b.dataset.lxm==='d')===d))});
 document.querySelectorAll('.lxsw-tog,.lxsw-fab,.lxsw-cr').forEach(function(b){b.setAttribute('aria-pressed',String(d));b.setAttribute('aria-label',d?'Включить светлую тему':'Включить Тёмный люкс')});
 var t=document.querySelector('.lxsw-fab .lbl');if(t)t.textContent=d?'Светлая':'Тёмный люкс';
 var c=document.querySelector('.lxsw-cr .lbl');if(c)c.textContent=d?'Светлая тема':'Тёмный люкс';
}
function set(on){R.classList.toggle('lx',on);sync()}
function el(h){var d=document.createElement('div');d.innerHTML=h.trim();return d.firstChild}
function segHtml(sp){return '<div class="lxsw-seg" role="group" aria-label="Оформление"><button type="button" data-lxm="l">'+SUN+'<span>Светлая</span></button><button type="button" data-lxm="d">'+MOON+'<span>Тёмный люкс</span></button></div>'}
function bind(root){root.querySelectorAll('[data-lxm]').forEach(function(b){b.addEventListener('click',function(){set(b.dataset.lxm==='d')})});
 var t=root.matches('.lxsw-tog,.lxsw-fab,.lxsw-cr')?[root]:root.querySelectorAll('.lxsw-tog,.lxsw-fab,.lxsw-cr');Array.prototype.forEach.call(t,function(b){b.addEventListener('click',function(){set(!dark())})})}
var top=document.querySelector('.top .wrap, .top>div, .top');
var cartw=document.querySelector('.cartw');
var mount=null;
if(V===1&&cartw){mount=el('<button type="button" class="lxsw lxsw-tog" aria-pressed="true"><i class="lxsw-ic">'+SUN+MOON+'</i></button>');cartw.parentNode.insertBefore(mount,cartw)}
if(V===2){var hd=document.querySelector('header.top');mount=el('<div class="lxsw lxsw-strip"><div class="in"><b>Оформление страницы</b>'+segHtml()+'</div></div>');hd.parentNode.insertBefore(mount,hd.nextSibling)}
if(V===3&&cartw){document.documentElement.classList.add('vh');mount=el('<div class="lxsw lxsw-hd">'+segHtml()+'</div>');var ph=document.querySelector('.top .ph');(ph||cartw).parentNode.insertBefore(mount,ph||cartw)}
if(V===4){mount=el('<button type="button" class="lxsw lxsw-fab" aria-pressed="true"><span class="lxsw-ic" style="display:contents">'+SUN+MOON+'</span><span class="lbl">Светлая</span></button>');document.body.appendChild(mount)}
if(V===5){document.documentElement.classList.add('vh');var mn=document.querySelector('.top .mn');if(mn){mount=el('<li class="lxsw lxsw-mn"><button type="button" aria-expanded="false" aria-haspopup="true"><span class="lxsw-ic" style="display:contents">'+SUN+MOON+'</span>Оформление</button><div class="dd2"><button type="button" data-lxm="l">'+SUN+'Светлая</button><button type="button" data-lxm="d">'+MOON+'Тёмный люкс</button></div></li>');mn.appendChild(mount);
 var b=mount.querySelector(':scope>button');b.addEventListener('click',function(e){e.stopPropagation();var o=mount.classList.toggle('open');b.setAttribute('aria-expanded',o)});document.addEventListener('click',function(){mount.classList.remove('open')});mount.querySelectorAll('.dd2 svg').forEach(function(s){s.style.display='block'})}}
if(V===7){var nz=document.querySelector('.nz');if(nz){var w=el('<div class="lxsw-crw"></div>');nz.parentNode.insertBefore(w,nz);w.appendChild(nz);mount=el('<button type="button" class="lxsw lxsw-cr" aria-pressed="true"><span class="lxsw-ic" style="display:contents">'+SUN+MOON+'</span><span class="lbl">Светлая тема</span></button>');w.appendChild(mount)}}
if(V===8){mount=el('<div class="lxsw lxsw-side" role="group" aria-label="Оформление"><button type="button" data-lxm="l">'+SUN+'Светлая</button><button type="button" data-lxm="d">'+MOON+'Люкс</button></div>');document.body.appendChild(mount)}
if(mount)bind(mount);
if(V===6)R.classList.add('lx');
sync();
})();
