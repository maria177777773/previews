(function(){
  // quick replies above the field: they only fill it in, the visitor sends the message himself
  var T=['Хочу тимбилдинг','Новый год 2027','Узнать стоимость'];
  function add(){
    var ch=document.querySelector('.ccc-ov.ccl-chatm .ccl-chat');
    if(!ch||ch.querySelector('.rd-chips')) return;
    var form=ch.querySelector('.ccl-in'), ta=form&&form.querySelector('textarea'); if(!ta) return;
    var box=document.createElement('div'); box.className='rd-chips';
    T.forEach(function(t){
      var b=document.createElement('button'); b.type='button'; b.textContent=t;
      b.onclick=function(){ ta.value=t+': '; ta.dispatchEvent(new Event('input',{bubbles:true})); ta.focus(); };
      box.appendChild(b);
    });
    ch.insertBefore(box,form);
  }
  new MutationObserver(add).observe(document.body,{childList:true,subtree:true});
  add();
})();
