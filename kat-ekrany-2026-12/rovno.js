(function(){
 // маска телефона: весь шаблон виден сразу, цифры встают на места
 var SH='+7 (___) ___-__-__';
 function cif(v){var d=v.replace(/^\s*\+7/,'').replace(/\D/g,'');if(d.length>10&&/^[78]/.test(d))d=d.slice(1);return d.slice(0,10)}
 function vid(d){var i=0;return SH.replace(/_/g,function(){return i<d.length?d[i++]:'_'})}
 function kur(el,d){var v=el.value,p=v.indexOf('_');if(p<0)p=v.length;el.setSelectionRange(p,p)}
 [].forEach.call(document.querySelectorAll('#rv input[type=tel]'),function(el){
  var d='';
  function risuj(){el.value=vid(d);kur(el,d)}
  el.addEventListener('focus',function(){risuj();setTimeout(function(){kur(el,d)},0)});
  el.addEventListener('blur',function(){if(!d)el.value=''});
  el.addEventListener('beforeinput',function(e){
   if(/^delete/.test(e.inputType)){e.preventDefault();d=el.selectionEnd-el.selectionStart>2?'':d.slice(0,-1);risuj()}
   else if(e.inputType==='insertText'&&e.data){e.preventDefault();var n=e.data.replace(/\D/g,'');if(!d&&/^[78]$/.test(n))n='';d=(d+n).slice(0,10);risuj()}
  });
  el.addEventListener('paste',function(e){e.preventDefault();d=cif((e.clipboardData||window.clipboardData).getData('text'));risuj()});
  el.addEventListener('input',function(){d=cif(el.value);risuj()});
  el.addEventListener('change',function(){if(el.value&&el.value!==vid(d)){d=cif(el.value);risuj()}});
 });
 // мягкая смена фото первого экрана
 var s=[].slice.call(document.querySelectorAll('.rv-hero-p img'));
 if(s.length>1&&!matchMedia('(prefers-reduced-motion:reduce)').matches){var i=0;setInterval(function(){s[i].classList.remove('on');i=(i+1)%s.length;s[i].loading='eager';s[i].classList.add('on')},4500)}
 // видео по клику
 document.addEventListener('click',function(e){var c=e.target.closest&&e.target.closest('.rv-vid-p');if(!c||c.querySelector('video'))return;var v=document.createElement('video');v.src=c.dataset.mp4;v.controls=true;v.autoplay=true;v.playsInline=true;c.innerHTML='';c.appendChild(v)});
 // ссылка на сценарий раскрывает его
 function otkr(){var h=decodeURIComponent(location.hash.slice(1)),d=h&&document.getElementById(h);if(d&&d.tagName==='DETAILS'){d.open=true;d.scrollIntoView()}}
 addEventListener('hashchange',otkr);otkr();
 // соседний вариант открывается на том же месте
 var k='rv-y'+location.pathname.replace(/\/(b|c)\/$/,'/');
 [].forEach.call(document.querySelectorAll('[data-sw]'),function(a){a.addEventListener('click',function(){sessionStorage.setItem(k,scrollY)})});
 var y=sessionStorage.getItem(k);if(y!==null){sessionStorage.removeItem(k);history.scrollRestoration='manual';addEventListener('load',function(){scrollTo({top:+y,behavior:'instant'})})}
})()

document.addEventListener('click',function(e){var b=e.target.closest('.rv-vmore');if(!b)return;var h=b.closest('section').querySelectorAll('article[hidden]');for(var i=0;i<h.length&&i<12;i++)h[i].hidden=false;if(h.length<=12)b.parentNode.remove();});
