(() => {
'use strict';
const $=s=>document.querySelector(s),root=document.documentElement;
const earth=$('.earth'),canvas=$('canvas'),audio=$('audio'),play=$('.play');
const frame=window.frameElement,viewport=frame?parent:window,surface=frame||earth;
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const opt={v:1,real:true,blue:1,light:1,cloud:1,size:1,glow:1,color:'#ffda38',trail:'comet',cities:false,buttons:'white',text:'short'};
let station=0,source=world[0],sound='idle',generation=0,timer,queue=[];
let shown=false,ready=false,held=false,renderer,box,raf=0,last=0,rest=0;
let vx=0,vy=0,pose=[25,15,-10],flight=null;
const atlas=createAtlas({select,turn,release,current:()=>station,options:()=>opt,refresh:()=>draw(performance.now())});
const tour=createTour({select,stop,warm});
const rad=Math.PI/180;
function axes([lat,lon,tilt]){
  const c=Math.cos(lon*rad),s=Math.sin(lon*rad),a=Math.sin(lat*rad),b=Math.cos(lat*rad);
  const x=[c,0,-s],y=[-s*a,b,-c*a],z=[s*b,a,c*b],t=tilt*rad;
  return [...x.map((e,i)=>e*Math.cos(t)-y[i]*Math.sin(t)),...y.map((e,i)=>e*Math.cos(t)+x[i]*Math.sin(t)),...z];
}
const delta=a=>((a%360)+540)%360-180;
function fly(old){
  const end=[world[station][3],world[station][4],-10];
  vx=vy=0;rest=performance.now()+7200;
  if(reduce.matches||!shown||!ready||old===station){
    pose=end;flight=null;draw(performance.now());return;
  }
  // Center both endpoints during the sweep, then settle on the destination.
  const a=axes([world[old][3],world[old][4],0]).slice(6),b=axes(end).slice(6);
  const [x,y,z]=a.map((v,i)=>v+b[i]);
  const mid=[Math.atan2(y,Math.hypot(x,z))/rad,Math.atan2(x,z)/rad,-10];
  flight={old,start:performance.now(),from:pose.slice(),mid,end,t:0};resume();
}
function advance(now){
  const f=flight;
  f.t=Math.min(1,Math.max(0,(now-f.start)/1760));
  const first=f.t<.32,a=first?f.from:f.mid,b=first?f.mid:f.end;
  const u=first?f.t/.32:Math.max(0,(f.t-.48)/.52),e=u*u*(3-2*u);
  pose=a.map((v,i)=>v+e*(i===1?delta(b[i]-v):b[i]-v));
  if(f.t===1)flight=null;
}
function draw(t){
  if(!shown||document.hidden||!ready||!box?.r)return;
  const dt=last?Math.min(230,Math.max(0,t-last)):0;last=t;
  const glide=Math.abs(vx)+Math.abs(vy)>.001;
  if(flight)advance(t);
  else if(!held&&!reduce.matches){
    if(glide){spin(vx*dt,vy*dt);const d=Math.exp(-dt/280);vx*=d;vy*=d}
    else if(t>rest)pose[1]+=dt*.00135;
  }
  const ax=axes(pose),sun=opt.v===2?[.43,.83,.35]:[-.77,.37,.52];
  const k=renderer.software&&(flight||held||glide)?Math.min(1,420/box.w):1;
  renderer.draw(box,ax,sun,opt.v===2?1:0,opt.v===2?.34:0,reduce.matches?0:t*.00000042,k,opt);
  earth.classList.add('loaded');
  atlas.paint(ax,box,flight,opt.real&&!renderer.photo);
}
function tick(t){
  raf=0;
  if(!shown||!ready||document.hidden||reduce.matches||held)return;
  if(!renderer.software||flight||Math.abs(vx)+Math.abs(vy)>.001||t-last>180)draw(t);
  raf=requestAnimationFrame(tick);
}
function resume(){
  cancelAnimationFrame(raf);last=0;
  if(shown&&ready&&!held&&!document.hidden&&!reduce.matches)raf=requestAnimationFrame(tick);
}
function resize(){
  const a=earth.getBoundingClientRect();
  box={w:a.width,h:a.height,x:a.width/2,y:a.height/2,r:a.width/2.28};
  atlas.resize(box);atlas.update();draw(performance.now());
}
function spin(dx,dy){
  pose[1]-=dx*60/box.r;
  pose[0]=Math.max(-89,Math.min(89,pose[0]+dy*60/box.r));
}
function turn(dx,dy){spin(dx,dy);draw(performance.now())}
function release(x,y,down){
  held=down;flight=null;
  vx=reduce.matches?0:x;vy=reduce.matches?0:y;rest=performance.now()+4500;
  draw(performance.now());resume();
}
// A preconnect opens only the transport. Selecting a destination also buffers
// its stream silently; play() is reserved for an explicit listening session.
const origins=new Map();
function warm(i){
  const origin=new URL(world[i][1]).origin;
  if(origins.has(origin))return;
  const link=document.createElement('link');link.rel='preconnect';link.href=origin;
  document.head.append(link);origins.set(origin,link);
  if(origins.size>4){const key=origins.keys().next().value;origins.get(key).remove();origins.delete(key)}
}
function status(mode){
  sound=mode;root.dataset.sound=mode;
  const on=mode==='pending'||mode==='live';
  play.setAttribute('aria-pressed',on);
  play.querySelector('span').textContent=on?'Пауза':'Слушать';
  $('.status').textContent=mode==='error'?'Эфир недоступен':mode==='live'?'В эфире':'';
  $('.now strong').textContent=source[0];$('.city').textContent=world[station][2];
  tour.status(station,mode,source[0]);
}
function detach(){
  generation++;clearTimeout(timer);
  audio.onplaying=audio.onerror=audio.onended=audio.onwaiting=null;
}
function clearStream(){
  detach();audio.pause();audio.removeAttribute('src');audio.load();
}
function stop(){
  clearStream();queue=[];source=world[station];status('idle');
}
function prime(){
  if(sound!=='idle'||audio.src===source[1]||navigator.connection?.saveData)return;
  detach();audio.preload='auto';audio.src=source[1];audio.load();
  timer=setTimeout(clearStream,6500);
}
function connect(){
  detach();const id=generation;
  status('pending');
  function fail(){
    if(id!==generation)return;
    const next=queue.shift();
    if(!next){clearStream();status('error');return}
    const old=station;
    station=next.i;source=next.s;connect();
    if(old!==station){atlas.update();fly(old)}
  }
  function timeout(){clearTimeout(timer);timer=setTimeout(fail,2500)}
  audio.onplaying=()=>{if(id===generation){clearTimeout(timer);status('live')}};
  audio.onwaiting=()=>{if(id===generation&&sound==='live'){status('pending');timeout()}};
  audio.onerror=audio.onended=fail;
  timeout();
  if(audio.src!==source[1]||audio.error)audio.src=source[1];
  audio.play().catch(e=>{if(id!==generation&&e.name==='AbortError')return;fail()});
}
function select(i,listen=sound==='live'||sound==='pending'){
  const old=station;
  station=i;source=world[i];
  if(listen){
    queue=(alternatives[i]||[]).map(s=>({i,s}));
    if(!queue.length)queue=world.flatMap((s,j)=>j!==i&&s[6]===world[i][6]?[{i:j,s}]:[]).slice(0,2);
    connect();
  }else{
    status('idle');warm(i);prime();
  }
  atlas.update();
  if(old!==i)fly(old);
}
play.onclick=()=>sound==='pending'||sound==='live'?stop():select(station,true);
play.onpointerenter=play.onfocus=()=>{warm(station);prime()};
[16,31,48,73,42,86,100,57,35,70,48,27,13].forEach((h,i)=>{
  const b=document.createElement('i');b.style.setProperty('--bar',h+'%');
  b.style.setProperty('--lag',(-i*.065)+'s');
  b.style.setProperty('--period',(.29+(i*17%13)*.023)+'s');$('.wave').append(b);
});
function syncVisibility(){
  const r=surface.getBoundingClientRect();
  const visible=r.width>0&&r.height>0&&r.bottom>0&&r.top<viewport.innerHeight;
  if(visible===shown)return;
  shown=visible;
  if(shown){warm(station);resize()}
  else if(sound==='idle'&&audio.hasAttribute('src'))clearStream();
  resume();
}
function configure(next){
  Object.assign(opt,next);
  root.dataset.v=opt.v;root.dataset.buttons=opt.buttons;root.dataset.text=opt.text;
  root.style.setProperty('--yellow',opt.color);
  resize();resume();
}
window.planeta={configure,settings:()=>({...opt}),stop};
const variant=Number(new URLSearchParams(location.search).get('v'));
configure({v:[1,2,6].includes(variant)?variant:1});status('idle');
// Tall translations or large system fonts may require more space than the viewport.
if(frame){
  const fit=()=>{
    const h=Math.ceil($('main').getBoundingClientRect().height);
    if(h>innerHeight+1)frame.style.setProperty('--content',h+'px');
  };
  new ResizeObserver(fit).observe($('main'));
  viewport.addEventListener('resize',()=>frame.style.removeProperty('--content'));
}
new ResizeObserver(resize).observe(earth);
new ResizeObserver(()=>atlas.update()).observe($('.countries'));
new viewport.IntersectionObserver(syncVisibility).observe(surface);
viewport.addEventListener('scroll',syncVisibility,{passive:true});
viewport.addEventListener('resize',syncVisibility,{passive:true});
document.addEventListener('visibilitychange',()=>{resize();resume()});
reduce.addEventListener('change',()=>{vx=vy=0;if(flight)pose=flight.end;flight=null;resize();resume()});
syncVisibility();
let serial=0;
async function load(flat=false){
  const id=++serial;ready=false;
  try{
    const engine=flat?await createPhotoEarth(earth):createEarth(canvas);
    if(!engine)throw Error('WebGL2');
    await engine.ready;
    if(id!==serial){engine.photo?.remove();return}
    renderer?.photo?.remove();renderer=engine;ready=true;
    earth.classList.toggle('photo-mode',flat);resize();resume();
  }catch(error){
    earth.dataset.fallback=error.message;
    if(!flat)load(true);
  }
}
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();load(true)});
canvas.addEventListener('webglcontextrestored',()=>load());
load();
})();
