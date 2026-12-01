/* catalog-render v2 (25.11.2026): карточки программ в блоках .t-store.
   Состав блока = window.__CATALOG_SETS__[id записи Tilda] (список slug из sets.json),
   нет записи в наборах = запасной вариант: весь список window.__CATALOG__.
   v2 чинит гонку: старый вариант ставил data-cat=1 и не перерисовывал блок,
   если Tilda потом записывала в него «Catalog Not Found». Теперь проверяется
   сама сетка, плюс MutationObserver на 15 секунд.
   29.11.2026: сетка помечается data-cset="1"; сетку без метки (её рисует
   чужой n28-vid.js из полного __CATALOG__ без наборов) перерисовываем.
   MutationObserver держим 40 с (n28-vid.js дорисовывает до 30 с). */
(function(){
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function build(items){
    return '<div class="cat-grid" data-cset="1">'+items.map(function(it){
      return '<a class="cat-card" href="'+esc(it.url)+'">'+
        '<div class="cat-card__img" style="background-image:url(\''+esc(it.img)+'\')"></div>'+
        '<div class="cat-card__t">'+esc(it.title)+'</div></a>';
    }).join('')+'</div>';
  }
  function items(store){
    var all=window.__CATALOG__||[]; if(!all.length) return null;
    var rec=store.closest('.r'), set=(window.__CATALOG_SETS__||{})[rec&&rec.id];
    if(!set) return all;
    var by={}; all.forEach(function(it){by[it.slug]=it;});
    var out=set.map(function(s){return by[s];}).filter(Boolean);
    return out.length?out:all;
  }
  function fill(store){
    if(store.querySelector('.cat-grid[data-cset]')) return;
    var list=items(store); if(!list) return;
    store.innerHTML=build(list); store.setAttribute('data-cat','1'); store.classList.add('cat-done');
  }
  function render(){ document.querySelectorAll('.t-store').forEach(fill); }
  function watch(){
    if(!window.MutationObserver) return;
    var mo=new MutationObserver(function(){render();});
    document.querySelectorAll('.t-store').forEach(function(s){mo.observe(s,{childList:true});});
    setTimeout(function(){mo.disconnect();},40000);
  }
  function go(){render();watch();[400,1200,2500,4000,31000].forEach(function(t){setTimeout(render,t);});}
  if(document.readyState==='complete')go(); else window.addEventListener('load',go);
})();
