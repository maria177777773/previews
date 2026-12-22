const q=s=>document.querySelector(s), W=window;
const hero=q('#hero'), robot=q('#robot'), kadry=q('#kadry'), live=q('#live');
const tiho=matchMedia('(prefers-reduced-motion:reduce)').matches;
const mysh=matchMedia('(hover:hover) and (pointer:fine)').matches;
const param=new URLSearchParams(location.search).get('robot');
let vidno=true;

/* Бегущие строки: вторая копия нужна только глазу, скорость одинакова на любой ширине */
const lenty=[...document.querySelectorAll('.lenta')];
if(!tiho){
  for(const l of lenty){
    const k=l.firstElementChild.cloneNode(true);
    k.setAttribute('aria-hidden','true');k.querySelectorAll('img').forEach(i=>i.alt='');
    l.append(k);
    l.addEventListener('click',()=>{if(!mysh)l.classList.toggle('stop')});
  }
  const mera=()=>{for(const l of lenty){const w=l.firstElementChild.getBoundingClientRect().width;l.style.setProperty('--w',w+'px');l.style.setProperty('--t',w/l.dataset.px+'s')}};
  mera();document.fonts.ready.then(mera);addEventListener('resize',mera);
}

/* Лёгкий робот: 25 готовых кадров поворота. Телефон, слабая графика, нет WebGL */
const N=25;
function kadrovyj(){
  let cel=.5, cur=.5, ruka=0, risuem=-1, zhiv=true;
  const im=[], c=kadry.getContext('2d');
  kadry.width=828;kadry.height=756;
  const zagr=i=>new Promise(ok=>{const p=new Image();p.onload=()=>{im[i]=p;ok()};p.onerror=ok;p.src=`frames/${String(i).padStart(2,'0')}.webp`;});
  const kadr=t=>{
    const f=t*(N-1), a=Math.floor(f), d=f-a, k=Math.round(f*12);
    if(k===risuem||!im[a])return; risuem=k;
    c.clearRect(0,0,828,756);c.globalAlpha=1;c.drawImage(im[a],0,0);
    if(d>.04&&im[a+1]){c.globalAlpha=d;c.drawImage(im[a+1],0,0);c.globalAlpha=1}
  };
  const naT=x=>{const r=robot.getBoundingClientRect();return Math.min(1,Math.max(0,((x-r.left)/r.width+.35)/1.7))};
  const slushat=e=>{if(!zhiv)return;const p=e.touches?e.touches[0]:e;cel=naT(p.clientX);ruka=performance.now()};
  if(mysh)addEventListener('pointermove',slushat,{passive:true});
  else for(const n of ['touchstart','touchmove'])hero.addEventListener(n,slushat,{passive:true});
  /* Сам по себе: посмотрел на Марию, на вас, в сторону */
  const pozy=[.5,.1,.1,.46,.82,.5];
  const krug=t=>{
    if(!zhiv)return;
    if(vidno){
      if(!mysh&&t-ruka>2200)cel=pozy[Math.floor(t/1900)%pozy.length];
      const c=Math.round(cel*(N-1))/(N-1);cur+=(c-cur)*.055;if(Math.abs(c-cur)<.004)cur=c;kadr(cur);
    }
    requestAnimationFrame(krug);
  };
  const poryadok=[...Array(N).keys()].sort((a,b)=>Math.abs(a-12)-Math.abs(b-12));
  Promise.all(poryadok.map(zagr)).then(()=>{if(im.filter(Boolean).length<N)return;kadr(.5);robot.classList.add('est-kadry');requestAnimationFrame(krug)});
  return()=>{zhiv=false};
}

/* Живая 3D-сцена: только компьютер с настоящей видеокартой */
function videokarta(){
  try{
    const g=document.createElement('canvas').getContext('webgl2');if(!g)return false;
    const e=g.getExtension('WEBGL_debug_renderer_info');
    const s=e?g.getParameter(e.UNMASKED_RENDERER_WEBGL):'';
    g.getExtension('WEBGL_lose_context')?.loseContext();
    return !/swiftshader|llvmpipe|software|basic render/i.test(s);
  }catch{return false}
}
async function zhivoj(){
  let app;
  try{
    const {Application}=await import('./scene/rt.js');
    const baza=new URL('scene',location.href.split(/[?#]/)[0]).href;
    app=new Application(live,{wasmPath:baza});
    await app.load('scene/robot.splinecode');
    app.setGlobalEvents(true);robot.scena=app;
    const kam=app.findObjectByName('Camera 2'), start=performance.now();
    await new Promise(ok=>{const p=()=>{(!kam||kam.position.z>990||performance.now()-start>9000)?ok():setTimeout(p,80)};p()});
    robot.classList.add('est-live');
    new IntersectionObserver(([e])=>{e.isIntersecting?app.play():app.stop()}).observe(hero);
    if(param==='live')return;
    /* Если сцена тормозит, переходим на кадры */
    let n=0,t0=0;const schet=t=>{if(!t0)t0=t;n++;if(t-t0<2500)return requestAnimationFrame(schet);
      if(vidno&&!document.hidden&&n/(t-t0)*1000<24){app.stop();kadrovyj();robot.classList.remove('est-live')}};
    requestAnimationFrame(schet);
  }catch(e){try{app?.stop()}catch{}robot.classList.remove('est-live');kadrovyj()}
}

new IntersectionObserver(([e])=>vidno=e.isIntersecting).observe(hero);
if(!tiho){
  const pora=()=>{
    if(param==='live'||(param!=='kadry'&&mysh&&innerWidth>820&&!navigator.connection?.saveData&&videokarta()))zhivoj();
    else kadrovyj();
  };
  document.readyState==='complete'?pora():addEventListener('load',pora);
  if(mysh)addEventListener('pointermove',e=>hero.style.setProperty('--mx',(e.clientX/innerWidth*2-1).toFixed(3)),{passive:true});
}
