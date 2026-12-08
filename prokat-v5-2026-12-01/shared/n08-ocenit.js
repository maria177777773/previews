/* n08-ocenit.js: кнопки строки «Что оценить» прокручивают к нужному блоку и подсвечивают его. ?clean=1 прячет строку. */
(function(){
var bar=document.getElementById('n08o');if(!bar)return;
if(/[?&]clean=1\b/.test(location.search)){bar.hidden=true;return}
function top(){var o=0;[].forEach.call(document.querySelectorAll('header.top,.n08o-fix'),function(x){var s=getComputedStyle(x),r=x.getBoundingClientRect();if(/fixed|sticky/.test(s.position)&&s.top!=='auto'&&r.height<200)o+=r.height});return o}
function pick(sel){var l=sel.split('|');for(var i=0;i<l.length;i++){var e=document.querySelector(l[i]);if(e&&e.getBoundingClientRect().height>0&&getComputedStyle(e).display!=='none')return e}return null}
[].forEach.call(bar.querySelectorAll('[data-n08o]'),function(a){a.addEventListener('click',function(ev){
 var el=pick(a.getAttribute('data-n08o'));if(!el)return;ev.preventDefault();
 var y=el.getBoundingClientRect().top+window.pageYOffset-top()-14;
 window.scrollTo({top:Math.max(0,y),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
 el.classList.add('n08o-hl');setTimeout(function(){el.classList.remove('n08o-hl')},2200);});});
})();
