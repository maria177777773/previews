// The small loader stays on the homepage. The editor is a separate, opt-in module.
(() => {
  const original=document.getElementById('globus');
  if(!original || /\/kejsy\//.test(location.pathname))return;
  const base=new URL('.',document.currentScript.src);
  const edit=new URLSearchParams(location.search).get('tvik')==='1';
  const block=document.createElement('section');
  block.className='pfm';block.setAttribute('aria-label','Planet FM');
  const style=document.createElement('style');
  style.textContent=`
    .pfm{position:relative;isolation:isolate;margin-top:clamp(72px,10vw,160px)}
    .pfm .glb[hidden]{display:none!important}
    .pfm-main{position:relative;display:grid;grid-template-columns:minmax(0,1fr);align-items:center;min-height:100svh}
    .pfm-main iframe{width:100%;height:max(100svh,610px,var(--content,0px));display:block;border:0}
  `;
  document.head.append(style);
  const hero=document.createElement('div'),frame=document.createElement('iframe');
  hero.className='pfm-main';frame.title='Planet FM';frame.scrolling='no';
  original.before(block);original.hidden=true;
  hero.append(frame);block.append(hero,original);
  function anchor(){
    original.id='globus-prezhnij';block.id='globus';
  }
  // Let the old menu and globe finish their initial lookup first.
  if(document.readyState==='complete')anchor();else addEventListener('load',anchor,{once:true});
  let follow=edit||location.hash==='#globus';
  const align=()=>{if(follow)scrollTo({top:hero.getBoundingClientRect().top+scrollY,behavior:'instant'})};
  const cancel=()=>{follow=false;observer.disconnect()};
  const observer=new ResizeObserver(align);
  const listen=w=>['pointerdown','wheel','touchstart','keydown'].forEach(e=>w.addEventListener(e,cancel,{passive:true,once:true}));
  if(follow){listen(window);observer.observe(document.body);align();addEventListener('load',align,{once:true});setTimeout(cancel,6000)}
  frame.onload=()=>{
    listen(frame.contentWindow);align();
    if(edit)import(new URL('tvik.js',base)).then(m=>m.mount(hero,frame,align));
  };
  frame.src=new URL('blok.html',base);
  new IntersectionObserver(([e])=>{if(!e.isIntersecting)frame.contentWindow?.planeta?.stop()}).observe(block);
})();
