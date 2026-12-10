/* n09-lyudi.js: «В корзину» на карточках персонала (генератор t_p6_lyudi.py, руками не править) */
(function(){if(window.__n09ly)return;window.__n09ly=1;
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('.ly-add');if(!a)return;e.preventDefault();
 if(!(+a.dataset.p>0)||!window.ProkatShell)return;
 ProkatShell.cart.add([{id:a.dataset.id,name:a.dataset.n,price:+a.dataset.p,qty:1}]);
 if(a._t0==null)a._t0=a.textContent;a.textContent='В корзине';a.classList.add('done');clearTimeout(a._t);
 a._t=setTimeout(function(){a.textContent=a._t0;a.classList.remove('done')},1600);});
})();
