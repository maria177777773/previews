(() => {
'use strict';
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
const earth=$('.earth'),canvas=$('canvas'),audio=$('audio'),play=$('.play'),pins=all('.pin'),marks=all('mark');
const poster=$('.earth img');
function still(){
 const n=v===4&&phase?phase+6:v;
 if(!ready)poster.src='img/globe-'+n+'.webp';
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
 draw(performance.now(),true);
}
function locate(ax){
 const point=stations[station];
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
 if(!box||!pose)return;
 if(!force&&ready&&!renderer.software&&t-lastFrame>24&&lastFrame>0){if(++slow>=6){scale=Math.max(.55,scale-.15);slow=0}}
 else slow=Math.max(0,slow-1);
 lastFrame=t;
 if(from){
   const x=Math.min(1,Math.max(0,(t-start)/2100)),e=x*x*(3-2*x);
   pose=from.map((f,i)=>f+(target[i]-f)*e);
   if(x===1)from=null;
 }
 const sec=reduce.matches?0:(t-epoch)/1000;
 const view=pose.slice();
 if(ready&&!renderer.software&&(v===1||v===5))view[1]+=Math.sin(sec*.086)*10;
 const ax=frameAxes(view);
 if(ready){
   // Software rasterization: keep stills sharp, lower only moving frames.
   const quality=renderer.software&&from?Math.min(1,Math.sqrt(124000/(box.w*box.h))):scale;
   renderer.draw(box,ax,view.slice(3,6),v===2?1:0,view[6],sec*.00042,quality);
 }
 if(v!==3||force)locate(ax);
}
function animate(t){
 if(document.hidden||reduce.matches||!ready)return;
 draw(t);
 if(from||(!renderer.software&&(v===1||v===5)&&scale>.56))raf=requestAnimationFrame(animate);
 else if(scale<1){scale=1;draw(t,true)}
}
function resume(){
 cancelAnimationFrame(raf);lastFrame=0;
 if(ready&&!document.hidden&&!reduce.matches&&(from||(!renderer.software&&(v===1||v===5))))raf=requestAnimationFrame(animate);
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
 const [, , ,lat,lon]=stations[station];
 aim([lat*.74,lon,-12,-.45,.5,.76,0],immediate);
}
function labelPins(){
 pins.forEach((el,i)=>{
   const j=v===3?i:station;
   el.setAttribute('aria-label',stations[j][0]+', '+stations[j][2]);
   el.classList.toggle('chosen',v===3 && (station===i || station===backup[i]));
   el.style.setProperty('--delay',i*.14+'s');
   const text=el.querySelector('span');
   text.textContent=v===3?stations[i][0]:v===4?cities[phase]:'';
   if(v===3){const sub=document.createElement('small');sub.textContent=cities[i];text.append(sub)}
 });
}
function showStation(){
 const [name,,city]=stations[station];
 $('.now strong').textContent=name;$('.city').textContent=city;
 labelPins();
 if(v===6){
   const current=dial.indexOf(station);
   all('.tuner button').forEach((btn,i)=>{
     const n=dial[(Math.max(0,current)+i-2+dial.length)%dial.length];
     const id=i===2?station:n;btn.dataset.id=id;btn.textContent=stations[id][2];btn.setAttribute('aria-pressed',id===station);
   });
 }
 if(box&&pose)locate(frameAxes(pose));
}
function status(text){
 $('.status').textContent=text;
 play.setAttribute('aria-pressed',active);
 play.querySelector('span').textContent=active?'Пауза':'Слушать';
 root.dataset.playing=active&&text==='Сейчас в эфире';
}
function stop(message='Сейчас в эфире'){
 active=false;version++;clearTimeout(streamTimer);
 audio.onplaying=audio.onerror=audio.onended=audio.onwaiting=null;
 audio.pause();audio.removeAttribute('src');audio.load();status(message);
}
function connect(){
 const id=++version;
 clearTimeout(streamTimer);
 active=true;status('Подключение');
 function fail(){
   if(!active||id!==version)return;
   if(attempt++>=2){stop('Эфир недоступен');restartTour();return}
   station=attempt===1?backup[station]:(station===5?0:5);
   if(v===6)tuneWorld(false);
   showStation();connect();
 }
 audio.onplaying=()=>{if(id===version){clearTimeout(streamTimer);status('Сейчас в эфире')}};
 audio.onwaiting=()=>{if(id===version){clearTimeout(streamTimer);streamTimer=setTimeout(fail,10500)}};
 audio.onerror=audio.onended=fail;
 streamTimer=setTimeout(fail,10500);
 audio.src=stations[station][1];audio.play().catch(fail);
}
function select(n,listen=active){
 station=n;attempt=0;
 if(v===6)tuneWorld(false);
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
 stop();v=n;phase=0;root.dataset.v=n;root.dataset.phase=0;
 still();station=intro[n];epoch=performance.now();scale=1;slow=0;
 all('nav a').forEach((a,i)=>{if(i+1===v)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 marks.forEach((m,i)=>{
   m.classList.toggle('active',i===0);
   if(v===4){m.tabIndex=0;m.setAttribute('role','button');m.setAttribute('aria-pressed',i===0)}
   else{m.removeAttribute('tabindex');m.removeAttribute('role');m.removeAttribute('aria-pressed')}
 });
 aim(v===4?moods[0]:poses[v],true);if(v===6)tuneWorld(true);
 showStation();resize();resume();restartTour();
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
addEventListener('keydown',e=>{if(/^[1-6]$/.test(e.key)&&!e.ctrlKey&&!e.altKey&&!e.metaKey)go(+e.key)});
addEventListener('popstate',()=>setVariant(variant()));
document.addEventListener('visibilitychange',()=>{resume();restartTour()});
reduce.addEventListener('change',()=>{aim(target,true);resize();resume();restartTour()});
setVariant(variant());
new ResizeObserver(resize).observe(earth);
async function load(){
 try {
   if(location.protocol==='file:'&&!window.localPlanetMaps)await new Promise((resolve,reject)=>{
     const script=document.createElement('script');
     script.src='img/file-maps.js';script.onload=resolve;script.onerror=reject;document.head.append(script);
   });
   renderer=createEarth(canvas);
   if(!renderer){fallback();return}
   await renderer.ready;ready=true;resize();earth.classList.add('loaded');resume();
 }catch(error){earth.dataset.fallback=error.message;fallback()}
}
function fallback(){ready=false;from=null;pose=target;cancelAnimationFrame(raf);earth.classList.remove('loaded');still();resize()}
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fallback()});
canvas.addEventListener('webglcontextrestored',load);
load();
})();
