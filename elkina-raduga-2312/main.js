(()=>{'use strict';
const $=s=>document.getElementById(s),kart=$('kartina'),pol=$('polotno'),skan=$('skan'),holst=$('holst'),podpis=$('podpis'),kn=$('ozhivit'),zv=$('zvuk');
const tiho=matchMedia('(prefers-reduced-motion:reduce)');
const DETALI=['','Первая шлюпка уже у самых скал','В тени слева у борта снаряжают вторую шлюпку','Радуга поднимается от воды и тает в облаках'];

/* Шейдер: сдвигает точки самого скана, ничего не дорисовывает. a=0 даёт исходный снимок. */
const VS=`#version 300 es
in vec2 p;out vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}`;
const FS=`#version 300 es
precision highp float;uniform sampler2D T,M;uniform float a,t,lod;in vec2 v;out vec4 o;
const vec2 S=vec2(1539.,1200.);
vec3 ms(vec2 u,float i){return texture(M,vec2(u.x,(i+clamp(u.y,.003,.997))/3.)).rgb;}
vec3 kart(vec2 p){return textureLod(T,clamp(p/S,.0008,.9992),lod).rgb;}
/* зыбь: общая для воды и шлюпки, поэтому они ходят вместе */
float zyb(vec2 p,float t){return sin(p.x*.0062+p.y*.0021+t*1.05)*.64+sin(p.x*.0117-p.y*.0052+t*1.57+1.3)*.36;}
vec2 tverdo(vec2 p,vec2 c,float ug,vec2 sd){vec2 q=p-c-sd;float s=sin(-ug),k=cos(ug);return vec2(k*q.x-s*q.y,s*q.x+k*q.y)+c-p;}
float sh(vec2 p){return sin(p.x*.0093+sin(p.y*.011)*1.7)*.5+sin(p.y*.017+p.x*.004)*.5;}
void main(){
 vec2 p=v*S;
 if(a<=0.){o=vec4(textureLod(T,v,lod).rgb,1.);return;}
 vec3 m1=ms(v,0.),m2=ms(v,1.),m3=ms(v,2.);
 float sea=m1.r,sky=m1.g,dug=m1.b,shl=m2.r,kor=m2.g,gl=m2.b;
 vec2 dir=m3.rg*2.-1.;
 /* жёсткое движение шлюпки и корабля */
 vec2 cb=vec2(670.,960.),cs=vec2(1000.,720.);
 float hb=zyb(cb,t),nb=(zyb(cb+vec2(190.,0.),t)-zyb(cb-vec2(190.,0.),t));
 vec2 b=tverdo(p,cb,a*nb*.018,a*vec2(sin(t*.8)*4.,-hb*12.));
 vec2 k=tverdo(p,cs,a*(sin(t*.62)*.018+sin(t*1.03+.7)*.004),a*vec2(sin(t*.5)*1.5,-sin(t*.62+.9)*3.));
 float rast=mix(.25,1.,smoothstep(.2,.85,gl));
 vec2 d=b*shl+k*kor;
 d+=sea*(1.-shl)*(1.-kor)*a*vec2(sin(p.y*.013+t*.9)*2.5,zyb(p,t)*12.)*rast;
 d+=sky*a*vec2(sin(p.y*.006+t*.21)*7.,sin(p.x*.005+t*.17)*6.);
 /* течение по мазкам: две фазы, каждая гаснет в момент возврата */
 float f0=t/4.6+sh(p)*.22,f1=fract(f0),f2=fract(f0+.5),w=abs(f1*2.-1.);
 vec2 fl=dir*sea*a*(16.+36.*rast);
 vec3 c=mix(kart(p+d-fl*(f1-.5)),kart(p+d-fl*(f2-.5)),w);
 if(sky>.004){
  float g0=t/15.+sh(p*.5)*.2,g1=fract(g0),g2=fract(g0+.5),wg=abs(g1*2.-1.);
  vec2 fs=vec2(95.,-12.)*sky*a;
  vec3 cs2=mix(kart(p+d-fs*(g1-.5)),kart(p+d-fs*(g2-.5)),wg);
  c=mix(c,cs2,sky/(sky+sea+.0001));
 }
 /* светотень тумана, дыхание света */
 float ob=sin(p.x*.0043-t*.33+sin(p.y*.0061+t*.12)*1.6)*sin(p.y*.0052+t*.19+p.x*.0017);
 c*=1.+a*(ob*.075*sky+.022*sin(t*.55)*(1.-.5*sky)+.07*sea*(1.-shl)*(1.-kor)*rast*zyb(p*vec2(1.6,2.2),t*1.1));
 /* радуга: усиливаем цвет, который уже есть на холсте */
 vec3 cv=textureLod(T,v,4.).rgb-textureLod(T,v,7.).rgb;cv-=dot(cv,vec3(.299,.587,.114));
 c+=cv*dug*a*(.95+.3*sin(t*.7));c*=1.+dug*a*.03;
 o=vec4(c,1.);
}`;
let gl,U,gotov=false,sloman=false,amp=0,cel=0,t=0,was=0,raf=0,vidno=true,ruchka=null;
function shader(tip,s){const h=gl.createShader(tip);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));return h}
function tekstura(n,img,mip){gl.activeTexture(gl.TEXTURE0+n);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
 gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,img);
 for(const [k,z] of [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,z);
 if(mip)gl.generateMipmap(gl.TEXTURE_2D)}
let gotovit;
function podgotovit(){return gotovit||=(async()=>{try{
 const m=new Image;m.src='maski.webp';await Promise.all([m.decode(),skan.decode()]);
 gl=holst.getContext('webgl2',{alpha:false,antialias:false,preserveDrawingBuffer:false});if(!gl)throw 0;
 const pr=gl.createProgram();gl.attachShader(pr,shader(gl.VERTEX_SHADER,VS));gl.attachShader(pr,shader(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);
 if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));gl.useProgram(pr);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 const i=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,2,gl.FLOAT,false,0,0);
 U={};for(const n of ['T','M','a','t','lod'])U[n]=gl.getUniformLocation(pr,n);
 tekstura(0,skan,true);tekstura(1,m,false);gl.uniform1i(U.T,0);gl.uniform1i(U.M,1);
 razmer();gotov=true}catch(e){sloman=true;holst.style.display='none';if(e&&e.message)console.warn(e.message)}})()}
function razmer(){if(!gl)return;const r=pol.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2),w=Math.max(2,Math.min(skan.naturalWidth,Math.round(r.width*d))),h=Math.max(2,Math.round(w*r.height/r.width));
 if(holst.width!==w||holst.height!==h){holst.width=w;holst.height=h}gl.viewport(0,0,w,h);gl.uniform1f(U.lod,Math.max(0,Math.log2(skan.naturalWidth/w)-.35))}
function risuj(a,tt){gl.uniform1f(U.a,a);gl.uniform1f(U.t,tt);gl.drawArrays(gl.TRIANGLES,0,3);holst.style.opacity=Math.min(1,a/.12)}
function kadr(n){raf=0;if(!gotov||ruchka)return;
 const dt=was?Math.min(.05,(n-was)/1000):0;was=n;
 amp+=(cel-amp)*(1-Math.exp(-dt/(cel?.75:.6)));if(cel===0&&amp<.004)amp=0;if(cel&&amp>.997)amp=1;
 t+=dt*(.25+.75*amp);risuj(amp,t);
 if((amp>0||cel>0)&&vidno&&!document.hidden)raf=requestAnimationFrame(kadr);else was=0}
function pusk(){if(!raf&&gotov&&!ruchka)raf=requestAnimationFrame(kadr)}

/* рассказ: три детали по очереди */
let navedeno=false,vklyucheno=false,zhivo=false,shag=0,tajmer=0;
function detal(n){kart.dataset.detal=n;if(n){podpis.dataset.n=n;podpis.firstElementChild.textContent=DETALI[n]}podpis.classList.toggle('vidno',!!n)}
function dalshe(){podpis.classList.remove('vidno');kart.dataset.detal=0;tajmer=setTimeout(()=>{shag=shag%3+1;detal(shag);tajmer=setTimeout(dalshe,4600)},shag?650:900)}
function obnovit(){const nado=navedeno||vklyucheno;if(nado===zhivo)return;zhivo=nado;clearTimeout(tajmer);kart.classList.toggle('zhivet',zhivo);
 kn.setAttribute('aria-pressed',vklyucheno);
 if(zhivo){shag=0;dalshe();if(!tiho.matches){cel=1;podgotovit().then(pusk)}}else{detal(0);cel=0;pusk()}}
function knopka(){kn.textContent=vklyucheno?'Остановить картину':'Оживить картину';kn.setAttribute('aria-pressed',vklyucheno)}
let palec=false;
pol.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){podgotovit();navedeno=true;obnovit()}});
pol.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){navedeno=false;obnovit()}});
pol.addEventListener('pointerdown',e=>{palec=e.pointerType!=='mouse'});
pol.addEventListener('click',()=>{if(palec){vklyucheno=!vklyucheno;knopka();obnovit()}});
kn.addEventListener('click',()=>{vklyucheno=!vklyucheno;knopka();obnovit();
 /* на телефоне кнопка ниже картины: поднимаем страницу к ней, иначе движения не видно */
 const r=pol.getBoundingClientRect();if(vklyucheno&&(r.top<0||r.bottom>innerHeight))kart.scrollIntoView({behavior:tiho.matches?'auto':'smooth',block:'start'})});
new IntersectionObserver(e=>{vidno=e[0].isIntersecting;if(vidno)pusk()},{threshold:.05}).observe(pol);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)pusk();if(ac)document.hidden?ac.suspend():zvuchit&&ac.resume()});
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{if(gotov){razmer();if(!ruchka&&amp>0)risuj(amp,t)}},120)});
holst.addEventListener('webglcontextlost',e=>{e.preventDefault();gotov=false;gotovit=null;holst.style.opacity=0});
holst.addEventListener('webglcontextrestored',()=>podgotovit().then(pusk));
tiho.addEventListener('change',()=>{cel=zhivo&&!tiho.matches?1:0;if(cel)podgotovit().then(pusk);else pusk()});
addEventListener('load',()=>{if(!tiho.matches)(window.requestIdleCallback||(f=>setTimeout(f,400)))(()=>podgotovit())});

/* звук: два прохода записи внахлёст, стык не слышен */
let ac,gr,buf,zvuchit=false,sled=0;
function prohod(kogda){const s=ac.createBufferSource(),g=ac.createGain(),L=buf.duration-.2,N=4;s.buffer=buf;s.connect(g).connect(gr);
 g.gain.setValueAtTime(0,kogda);g.gain.linearRampToValueAtTime(1,kogda+N);g.gain.setValueAtTime(1,kogda+L-N);g.gain.linearRampToValueAtTime(0,kogda+L);
 s.start(kogda,.1,L);sled=kogda+L-N;s.onended=()=>s.disconnect()}
function ochered(){if(ac&&ac.state==='running'&&sled-ac.currentTime<8)prohod(sled)}
zv.addEventListener('click',async()=>{zvuchit=!zvuchit;zv.setAttribute('aria-pressed',zvuchit);zv.textContent=zvuchit?'Выключить звук':'Звук моря';
 try{if(!ac){ac=new (window.AudioContext||window.webkitAudioContext);gr=ac.createGain();gr.gain.value=0;gr.connect(ac.destination);
   buf=await ac.decodeAudioData(await (await fetch('more.mp3')).arrayBuffer());prohod(ac.currentTime+.05);setInterval(ochered,1500)}
  if(!buf)return;if(zvuchit)await ac.resume();gr.gain.cancelScheduledValues(ac.currentTime);gr.gain.setTargetAtTime(zvuchit?.8:0,ac.currentTime,.5);
  if(!zvuchit)setTimeout(()=>{if(!zvuchit)ac.suspend()},2500)
 }catch(e){zvuchit=false;ac=null;zv.setAttribute('aria-pressed',false);zv.textContent='Звук моря'}});

/* для проверок: застывший кадр */
window.__raduga={async set(a,tt,n){await podgotovit();if(sloman)return'нет WebGL';ruchka=1;razmer();risuj(a,tt);if(a===0)holst.style.opacity=1;if(n!==undefined){clearTimeout(tajmer);detal(n)}return holst.width+'x'+holst.height},
 snyat(){risuj(+arguments[0],+arguments[1]);return holst.toDataURL('image/png')},get amp(){return amp},get t(){return t},get ac(){return ac&&{s:ac.state,g:gr.gain.value,d:buf&&buf.duration}}};
})();
