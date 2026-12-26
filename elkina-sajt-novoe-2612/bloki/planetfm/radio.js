(() => {
'use strict';
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
const earth=$('.earth'),canvas=$('canvas'),audio=$('audio'),play=$('.play'),pins=all('.pin'),marks=all('mark');
let list=stations,shown=false,held=false,coastX=0,coastY=0,restUntil=0;
const atlas=createAtlas({select,turn,release,current:()=>station});
const tour=createTour({select,stop});
const poster=$('.earth img');
function still(){
 const n=v===4&&phase?phase+6:v;
 if(!ready||renderer.photo)poster.src='img/globe-'+n+'.webp';
}
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const rad=Math.PI/180;
const route=[[40.71,-74.01],[48.86,2.35],[-16.5,-151.74]];
const cities=['Нью-Йорк','Париж','Бора-Бора'];
const dial=[7,0,6,1,3,5,4,8,2];
const backup=[10,11,9,5,8,3,0,1,4,2,0,1];
let v,phase,station,active=false,attempt=0,streamTimer,version=0;
let renderer,ready=false,box,pose,from,target,start,epoch,lastFrame=0,scale=1,slow=0,raf;
const poses=[
  null,[22,12,-15,-.72,.54,.52,0],[-6,22,-8,.49,.22,-.92,.36],
  [13,-75,-9,.08,.44,.91,0],null,[9,120,16,.44,.52,.77,.12], [32,-31,-12,-.45,.5,.76,0]
];
const moods=[[35,-72,-12,.77,.3,.51,.62],[42,2,9,-.29,.4,.88,.02],[-14,-154,15,-.86,.31,.19,.55]];
const intro=[0,1,3,0,0,4,1];
function frameAxes([lat,lon,tilt]) {
  const c=Math.cos(lon*rad),s=Math.sin(lon*rad),a=Math.sin(lat*rad),b=Math.cos(lat*rad);
  const x=[c,0,-s],y=[-s*a,b,-c*a],z=[s*b,a,c*b],t=tilt*rad;
  return [...x.map((e,i)=>e*Math.cos(t)-y[i]*Math.sin(t)),...y.map((e,i)=>e*Math.cos(t)+x[i]*Math.sin(t)),...z];
}
function project(ax,[lat,lon]) {
  const a=Math.cos(lat*rad),x=a*Math.sin(lon*rad),y=Math.sin(lat*rad),z=a*Math.cos(lon*rad);
  const dot=i=>ax[i]*x+ax[i+1]*y+ax[i+2]*z;
  return [box.x+box.r*dot(0),box.y-box.r*dot(3),dot(6)];
}
function resize(){
 const a=earth.getBoundingClientRect(),i=$('.earth img').getBoundingClientRect();
 box={w:a.width,h:a.height,x:i.left+i.width/2-a.left,y:i.top+i.height/2-a.top,r:i.width/2.4};
 if(v===1)atlas.resize(box);
 if(shown)draw(performance.now(),true);
}
function locate(ax){
 if(v===1){atlas.paint(ax,box);return}
 const point=list[station];
 const coords=v===3?route:[v===4?route[phase]:point.slice(3)];
 const points=coords.map(p=>project(ax,p));
 pins.forEach((el,i)=>{
   const p=points[i];
   el.hidden=!p||v===2||v===6||p[2]<0||p[0]<10||p[0]>box.w-10||p[1]<12||p[1]>box.h-12||(v===4 && (from||p[0]<86||p[0]>box.w-86));
   if(!el.hidden)el.style.transform='translate('+p[0].toFixed(2)+'px,'+p[1].toFixed(2)+'px)';
 });
 if(v===3){
   const [[x,y],[a,b],[c,d]]=points;
   const paths=all('.arcs path'),r=box.r;
   paths[0].setAttribute('d',`M${x} ${y} Q${(a+x)/2} ${Math.min(y,b)-r*.55} ${a} ${b}`);
   paths[1].setAttribute('d',`M${x} ${y} Q${c+r*.21} ${y-r*.16} ${c} ${d}`);
 }
}
function draw(t,force=false){
 if(!box||!pose||!shown||document.hidden||!box.w||!box.h)return;
 const dt=lastFrame?Math.min(ready&&renderer.software?260:64,Math.max(0,t-lastFrame)):0;
 if(v===1&&!from&&!held&&!reduce.matches&&ready){
   if(Math.abs(coastX)+Math.abs(coastY)>.0001){
     spin(coastX*dt,coastY*dt);
     const decay=Math.exp(-dt/300);coastX*=decay;coastY*=decay;
   }else if(t>restUntil)pose[1]+=dt*.00135;
 }
 if(!force&&ready&&!renderer.software&&t-lastFrame>24&&lastFrame>0){if(++slow>=6){scale=Math.max(.55,scale-.15);slow=0}}
 else slow=Math.max(0,slow-1);
 lastFrame=t;
 if(from){
   const x=Math.min(1,Math.max(0,(t-start)/(v===1?1040:2100))),e=x*x*(3-2*x);
   pose=from.map((f,i)=>f+(target[i]-f)*e);
   if(x===1)from=null;
 }
 const sec=reduce.matches?0:(t-epoch)/1000;
 const view=pose.slice();
 if(ready&&!renderer.software&&v===5)view[1]+=Math.sin(sec*.086)*10;
 const ax=frameAxes(view);
 if(ready&&(!renderer.photo||v===1)){
   // Software rasterization: keep stills sharp, lower only moving frames.
   const quality=renderer.software&&(from||held||Math.abs(coastX)+Math.abs(coastY)>.0001)?Math.min(1,Math.sqrt(116000/(box.w*box.h))):scale;
   renderer.draw(box,ax,view.slice(3,6),v===2?1:0,view[6],sec*.00042,quality);
   if(!earth.classList.contains("loaded"))earth.classList.add("loaded");
 }
 if(v!==3||force)locate(ax);
}
function spin(dx,dy){
 const k=60/box.r;
 pose[1]-=dx*k;
 pose[0]=Math.max(-89,Math.min(89,pose[0]+dy*k));
}
function turn(dx,dy){
 if(!ready)return;
 spin(dx,dy);
 if(!raf)raf=requestAnimationFrame(t=>{raf=0;draw(t,true)});
}
function release(x,y,down){
 held=down;from=null;
 coastX=reduce.matches?0:x;coastY=reduce.matches?0:y;
 restUntil=performance.now()+3500;if(!down&&reduce.matches)draw(performance.now(),true);resume();
}
function animate(t){
 raf=0;
 if(document.hidden||!shown||held||reduce.matches||!ready)return;
 const moving=from||Math.abs(coastX)+Math.abs(coastY)>.0001;
 // Avoid saturating software-only browsers while the globe is at rest.
 if(!renderer.software||moving||!lastFrame||t-lastFrame>180)draw(t);
 if(from||v===1||(!renderer.software&&v===5&&scale>.56))raf=requestAnimationFrame(animate);
 else if(scale<1){scale=1;draw(t,true)}
}
function resume(){
 cancelAnimationFrame(raf);raf=0;lastFrame=0;
 if(shown&&ready&&!held&&!document.hidden&&!reduce.matches&&(from||v===1||(!renderer.software&&v===5)))raf=requestAnimationFrame(animate);
}
function aim(dest,immediate=false){
 target=dest.slice();
 if(!ready||!pose||immediate||reduce.matches){pose=target;from=null}
 else{
   target[1]=pose[1]+((target[1]-pose[1]+540)%360+360)%360-180;
   start=performance.now();from=pose.slice();
 }
 if(!immediate){if(!from)draw(performance.now(),true);resume()}
}
function tuneWorld(immediate){
 const [, , ,lat,lon]=list[station];
 if(v===1){
   coastX=coastY=0;restUntil=performance.now()+6500;
   aim([lat,lon,...poses[1].slice(2)],immediate);
 }else aim([lat*.74,lon,-12,-.45,.5,.76,0],immediate);
}
function labelPins(){
 pins.forEach((el,i)=>{
   const j=v===3?i:station;
   el.setAttribute('aria-label',list[j][0]+', '+list[j][2]);
   el.classList.toggle('chosen',v===3 && (station===i || station===backup[i]));
   el.style.setProperty('--delay',i*.14+'s');
   const text=el.querySelector('span');
   text.textContent=v===3?list[i][0]:v===4?cities[phase]:'';
   if(v===3){const sub=document.createElement('small');sub.textContent=cities[i];text.append(sub)}
 });
}
function showStation(){
 const [name,,city]=list[station];
 $('.now strong').textContent=name;$('.city').textContent=city;
 if(v===1)atlas.update();else labelPins();
 if(v===6){
   const current=dial.indexOf(station);
   all('.tuner button').forEach((btn,i)=>{
     const n=dial[(Math.max(0,current)+i-2+dial.length)%dial.length];
     const id=i===2?station:n;btn.dataset.id=id;btn.textContent=list[id][2];btn.setAttribute('aria-pressed',id===station);
   });
 }
 if(box&&pose&&shown&&v!==1)locate(frameAxes(pose));
}
function status(text){
 $('.status').textContent=text;
 play.setAttribute('aria-pressed',active);
 play.querySelector('span').textContent=active?'Пауза':'Слушать';
 root.dataset.playing=active&&text==='Сейчас в эфире';
 if(v===1)tour.status(station,active,text);
}
function stop(message='Сейчас в эфире'){
 active=false;version++;clearTimeout(streamTimer);
 audio.onplaying=audio.onerror=audio.onended=audio.onwaiting=null;
 audio.pause();audio.removeAttribute('src');audio.load();status(message);
}
function connect(){
 const id=++version;
 clearTimeout(streamTimer);
 active=true;status(v===1&&attempt?'Нет ответа. Меняю станцию':'Подключение');
 function fail(){
   if(!active||id!==version)return;
   if(attempt++>=2){stop('Эфир недоступен');restartTour();return}
   if(v===1){
     station=(station+1)%world.length;
   }else station=attempt===1?backup[station]:(station===5?0:5);
   if(v===6||v===1)tuneWorld(false);
   showStation();connect();
 }
 audio.onplaying=()=>{if(id===version){clearTimeout(streamTimer);status('Сейчас в эфире')}};
 audio.onwaiting=()=>{if(id===version){clearTimeout(streamTimer);streamTimer=setTimeout(fail,10500)}};
 audio.onerror=audio.onended=fail;
 streamTimer=setTimeout(fail,10500);
 audio.src=list[station][1];audio.play().catch(fail);
}
function select(n,listen=active){
 station=n;attempt=0;
 if(v===6||v===1)tuneWorld(false);
 showStation();
 if(listen)connect();else status('Сейчас в эфире');
}
let timer;
function setPhase(n,immediate=false){
 phase=n;root.dataset.phase=n;still();
 marks.forEach((el,i)=>{el.classList.toggle('active',i===n);el.setAttribute('aria-pressed',i===n)});
 aim(moods[n],immediate);
 select(n);restartTour();
}
function restartTour(){
 clearTimeout(timer);
 if(v===4&&!reduce.matches&&!active&&!document.hidden)timer=setTimeout(()=>setPhase((phase+1)%3),7600);
}
function setVariant(n){
 if(v===n)return;
 stop();v=n;list=v===1?world:stations;held=false;coastX=coastY=0;tour.show(v===1);phase=0;root.dataset.v=n;root.dataset.phase=0;
 still();station=v===1?0:intro[n];epoch=performance.now();scale=1;slow=0;
 all('nav a').forEach((a,i)=>{if(i+1===v)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 marks.forEach((m,i)=>{
   m.classList.toggle('active',i===0);
   if(v===4){m.tabIndex=0;m.setAttribute('role','button');m.setAttribute('aria-pressed',i===0)}
   else{m.removeAttribute('tabindex');m.removeAttribute('role');m.removeAttribute('aria-pressed')}
 });
 aim(v===4?moods[0]:poses[v],true);if(v===6)tuneWorld(true);
 showStation();status("Сейчас в эфире");resize();resume();restartTour();
}
play.onclick=()=>{if(active)stop();else{attempt=0;connect()}restartTour()};
marks.forEach((m,i)=>{
 m.onclick=()=>{if(v===4)setPhase(i)};
 m.onkeydown=e=>{if(v===4&&['Enter',' '].includes(e.key)){e.preventDefault();setPhase(i)}};
});
pins.forEach((p,i)=>p.onclick=()=>{
 if(v===3&&station!==i)select(i,true);else play.click();
});
for(let i=0;i<5;i++){
 const b=document.createElement('button');b.onclick=()=>select(+b.dataset.id);
 $('.tuner').append(b);
}
function step(delta){select(dial[(dial.indexOf(station)+delta+dial.length)%dial.length])}
$('.next').onclick=()=>step(1);$('.previous').onclick=()=>step(-1);
[16,31,48,73,42,86,100,57,35,70,48,27,13].forEach((height,i)=>{
 const b=document.createElement('i');b.style.setProperty('--bar',height+'%');
 b.style.setProperty('--period',(.29+(i*17%13)*.023)+'s');$('.wave').append(b);
});
function go(n){
 if(v===n)return;
 history.pushState(null,'','?v='+n);setVariant(n);scrollTo(0,0);
}
all('nav a').forEach((el,i)=>el.onclick=e=>{
 if(!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){e.preventDefault();go(i+1)}
});
window.planeta={variant:setVariant,stop:()=>{if(active)stop()}};
document.addEventListener('visibilitychange',()=>{if(!document.hidden)resize();resume();restartTour()});
// A fast jump down the portfolio may batch several intersection records.
// Read the final position in the document that actually scrolls.
const frame=window.frameElement,viewport=frame?parent:window,surface=frame||earth;
function syncVisibility(){
 const rect=surface.getBoundingClientRect();
 const visible=rect.width>0&&rect.height>0&&rect.bottom>0&&rect.top<viewport.innerHeight;
 if(shown===visible)return;
 shown=visible;
 if(shown)resize();
 resume();
}
new viewport.IntersectionObserver(syncVisibility).observe(surface);
viewport.addEventListener('scroll',syncVisibility,{passive:true});
viewport.addEventListener('resize',syncVisibility,{passive:true});
reduce.addEventListener('change',()=>{coastX=coastY=0;if(from)aim(target,true);resize();resume();restartTour()});
setVariant(variant());syncVisibility();
new ResizeObserver(resize).observe(earth);
let generation=0;
async function load(){
 const id=++generation;
 if(renderer?.photo)renderer.photo.remove();
 earth.classList.remove('photo-mode');
 try {
   if(location.protocol==='file:'&&!window.localPlanetMaps)await new Promise((resolve,reject)=>{
     const script=document.createElement('script');
     script.src='img/file-maps.js';script.onload=resolve;script.onerror=reject;document.head.append(script);
   });
   renderer=createEarth(canvas);
   if(!renderer){fallback();return}
   await renderer.ready;if(id!==generation)return;ready=true;resize();resume();
 }catch(error){earth.dataset.fallback=error.message;fallback()}
}
async function fallback(){
 const id=++generation;
 ready=false;from=null;cancelAnimationFrame(raf);earth.classList.remove('loaded');still();resize();
 try{
   const photo=await createPhotoEarth(earth);
   if(id!==generation){photo.photo.remove();return}
   renderer=photo;ready=true;earth.classList.add('photo-mode');resize();resume();
 }catch{still()}
}
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fallback()});
canvas.addEventListener('webglcontextrestored',load);
load();
})();
