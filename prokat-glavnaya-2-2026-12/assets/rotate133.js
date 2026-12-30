;(() => {
 const root=document.querySelector('#sets'), tabs=root?.querySelector('#reasons')
 if(!tabs||typeof quickGroups==='undefined'||!tabs.children.length)return
 const btn=document.createElement('button')
 btn.type='button'
 btn.className='circle muted autoplay133'
 tabs.after(btn)
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 const filtered=()=>!!nGuests||!quickGroups.some(([s])=>s===mode)
 let running=!motion.matches&&!new URLSearchParams(location.search).has('occasion')&&!filtered()
 let visible=false,hover=false,timer
 function label(){
   const description=running?'Приостановить смену подборок':'Включить смену подборок'
   btn.setAttribute('aria-label',description)
   btn.title=description
   btn.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+(running?'M8 5v14M16 5v14':'M7 4l12 8-12 8z')+'" style="stroke:currentColor;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round;fill:none"/></svg>'
 }
 function mark(){
   for(const item of tabs.children)item.setAttribute('aria-pressed',String(item.classList.contains('on')))
   const active=tabs.querySelector('.on')
   if(active&&tabs.scrollWidth>tabs.clientWidth){
     const x=active.getBoundingClientRect(),box=tabs.getBoundingClientRect()
     if(x.left<box.left||x.right>box.right)tabs.scrollLeft+=x.left-box.left-(box.width-x.width)/2
   }
 }
 function schedule(){
   clearTimeout(timer)
   if(!visible||!running||hover||document.hidden||filtered())return
   timer=setTimeout(()=>{
     if(document.querySelector('dialog[open],#helpPanel20:not([hidden])')||root.contains(document.activeElement)&&document.activeElement!==btn){schedule();return}
     const next=quickGroups[(quickGroups.findIndex(([s])=>s===mode)+1)%quickGroups.length]
     renderPacks(next[0])
     root.querySelector('#setsTitle').textContent='Готовые наборы'
     root.querySelector('#pickInfo').hidden=true
     mark();schedule()
   },3000)
 }
 function pause(e){
   if(e&&btn.contains(e.target))return
   if(running){running=false;label();schedule()}
 }
 btn.onclick=()=>{running=!running;hover=false;label();schedule()}
 root.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&e.clientX!==0){hover=true;schedule()}})
 root.addEventListener('pointerleave',()=>{hover=false;schedule()})
 root.addEventListener('pointerdown',pause,true)
 root.addEventListener('click',pause,true)
 root.addEventListener('focusin',pause)
 document.addEventListener('visibilitychange',schedule)
 motion.addEventListener('change',()=>{if(motion.matches)pause()})
 new MutationObserver(()=>{mark();btn.hidden=filtered();if(filtered())pause()}).observe(tabs,{childList:true})
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()},{threshold:0.1}).observe(tabs)
 btn.hidden=filtered();label();mark()
})()
