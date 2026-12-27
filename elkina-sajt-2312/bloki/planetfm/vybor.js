// Останавливаем эфир только после ухода со всего блока, включая панорамы.
(()=>{
  const block=document.querySelector('.pfm');
  if(!block)return;
  const frame=block.querySelector('iframe');
  new IntersectionObserver(([entry])=>{
    if(!entry.isIntersecting)frame.contentWindow?.planeta?.stop();
  }).observe(block);
})();
