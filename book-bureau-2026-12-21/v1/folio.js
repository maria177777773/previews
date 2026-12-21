(()=>{
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(!still)document.querySelectorAll('.motes').forEach(box=>{
  for(let i=0;i<32;i++){
   const dot=document.createElement('span');
   dot.style.cssText='left:'+Math.random()*100+'%;top:'+Math.random()*100+'%;animation-delay:-'+Math.random()*10+'s;animation-duration:'+(5+Math.random()*9)+'s';
   box.append(dot);
  }
 });
 const paths=['M15 10a6 6 0 1 1-12 0 6 6 0 1 1 12 0M14 15l7 6','M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9ZM10 21h4','M9 5a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0zM5 10a7 7 0 0 0 14 0M12 17v5M9 22h6','M3 5h1m4 0h13M3 12h1m4 0h13M3 19h1m4 0h13','M3 21l1-6L17 2l5 5L9 20zM14 5l5 5M4 15l5 5'];
 document.querySelectorAll('#bookSteps button').forEach((el,i)=>{
  el.dataset.short=['Читатель','Замысел','Истории','План','Глава'][i];el.setAttribute('aria-label',el.dataset.short);const icon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[i]+'"/></svg>';
  el.insertAdjacentHTML('afterbegin',icon);
 });
 const head=document.getElementById('masthead');
 function stick(){head.classList.toggle('scrolled',window.scrollY>18)}
 window.addEventListener('scroll',stick,{passive:true});window.addEventListener('bureauRoute',stick);stick();
})();
