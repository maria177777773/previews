// Единое полотно страницы: цветные пятна закреплены в координатах документа, зерно едет вместе с ними.
(()=>{'use strict';
const c=document.getElementById('fon'),gl=c.getContext('webgl',{antialias:false,depth:false,stencil:false,alpha:false,powerPreference:'low-power'});
if(!gl)return;
// Палитра первого экрана по варианту. Пятно: цвет, d и m = [x, y, радиус x, радиус y, сила] в долях экрана для широкого и узкого.
// tekstD и tekstM (GLSL от X и y) = 1 там, где лежит белый текст: светлота прижата до контраста 4.5:1. vN.js может задать window.PALITRA целиком.
const ROZ=[1,.16,.56],VIO=[.43,.16,.95],ULT=[.1,.19,.98],SKY=[.16,.64,1],IND=[.13,.07,.55],ORA=[1,.42,.12];
const PAL={
1:{yarko:.52,tekstD:'1.-smoothstep(.34,.56,X)',tekstM:'smoothstep(.60,.70,y)',pyatna:[
  {c:IND,d:[.30,.25,.55,.60,.95],m:[.30,.25,.9,.6,.95]},{c:VIO,d:[.44,.30,.22,.40,.92],m:[.12,.34,.36,.36,.92]},{c:ULT,d:[.84,.72,.34,.42,.95],m:[.80,.62,.5,.42,.95]},
  {c:SKY,d:[.90,.20,.24,.34,.98],m:[.9,.2,.4,.26,.95]},{c:ROZ,d:[.60,.06,.17,.26,.85],m:[.3,.06,.4,.18,.8]}]},
2:{yarko:.5,tekstD:'1.-smoothstep(.16,.26,abs(X-.5))',tekstM:'smoothstep(.58,.68,y)',pyatna:[
  {c:IND,d:[.5,.4,.6,.6,.95],m:[.5,.4,.9,.6,.95]},{c:ROZ,d:[.02,.3,.24,.5,.8],m:[.05,.2,.4,.3,.8]},{c:VIO,d:[.3,.7,.3,.4,.9],m:[.2,.6,.5,.3,.9]},
  {c:ULT,d:[.72,.75,.34,.4,.95],m:[.8,.6,.5,.4,.95]},{c:SKY,d:[.98,.2,.24,.4,.95],m:[.95,.2,.4,.3,.95]}]},
3:{yarko:.5,tekstD:'1.-smoothstep(.40,.56,y)',tekstM:'smoothstep(.58,.68,y)',pyatna:[
  {c:IND,d:[.3,.2,.6,.5,.95],m:[.3,.2,.9,.5,.95]},{c:VIO,d:[.12,.5,.3,.4,.92],m:[.12,.4,.4,.3,.92]},{c:SKY,d:[.88,.3,.26,.36,.95],m:[.9,.2,.4,.3,.95]},
  {c:ROZ,d:[.2,.95,.26,.3,.8],m:[.2,.6,.4,.24,.8]},{c:ORA,d:[.9,.98,.2,.24,.6],m:[.9,.6,.3,.2,.5]}]}};
const pal=window.PALITRA||PAL[document.documentElement.dataset.v]||PAL[1];
const g=x=>x.toFixed(4),PYATNA=pal.pyatna.map(({c,d,m})=>`  k=mix(k,vec3(${c.map(g)}),mix(${g(d[4])},${g(m[4])},M)*pyatno(p,mix(vec2(${g(d[0])},${g(d[1])}),vec2(${g(m[0])},${g(m[1])}),M),mix(vec2(${g(d[2])},${g(d[3])}),vec2(${g(m[2])},${g(m[3])}),M)));`).join('\n')+'\n  float kx=mix(1.,1.7,M);';
const TEKST_D=pal.tekstD,TEKST_M=pal.tekstM,YARKO=g(pal.yarko);
const V='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const F=`precision highp float;
uniform vec2 R;uniform float T,S,H,M;
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float pyatno(vec2 p,vec2 c,vec2 r){vec2 d=(p-c)/r;return exp(-dot(d,d));}
vec3 lin(vec3 c){return c*c*(c*.305+.695);}
void main(){
  vec2 px=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);
  float a=R.x/R.y;
  float y=(px.y+S)/R.y;                      // экраны от верха страницы
  vec2 p=vec2(px.x/R.x,y);
  float t=T*.12;
  p+=.05*vec2(sin(y*2.3+t*1.3),cos(px.x/R.x*3.1-t));
  p+=.03*vec2(sin(p.y*5.1-t*.9),sin(p.x*4.3+t*1.1));
  vec3 INK=vec3(.045,.028,.21),VIO=vec3(.43,.16,.95),ULT=vec3(.10,.19,.98),SKY=vec3(.16,.64,1.),IND=vec3(.13,.07,.55);
  vec3 k=INK;
${PYATNA}
  // дальше пятна идут шагом, цвета перетекают по мере прокрутки
  float n0=floor((y-1.75)/.62);
  for(int i=-2;i<=2;i++){
    float n=n0+float(i);if(n<0.)continue;
    float r1=h(vec2(n,7.)),r2=h(vec2(n,19.));
    float m=mod(n,4.);
    vec3 col=m<.5?ULT:m<1.5?VIO:m<2.5?SKY:IND;
    float x=mod(n,2.)<.5?.12+.25*r1:.68+.3*r1;
    k=mix(k,col,(.78+.2*r2)*pyatno(p,vec2(x+.06*sin(t+n),1.98+n*.62+.05*cos(t*.8+n*2.)),vec2((.30+.10*r2)*kx,.44)));
  }
  // светлота ограничена там, где лежит текст: белый читается не хуже 4.5:1
  float L=dot(lin(k),vec3(.2126,.7152,.0722));
  float niz=smoothstep(.95,1.35,y),X=px.x/R.x,tekst=clamp(mix(${TEKST_D},${TEKST_M},M),0.,1.);
  float cap=mix(mix(${YARKO},.07,tekst),.105,niz);
  k*=pow(min(1.,cap/max(L,1e-4)),.46);
  vec2 g=floor(px+vec2(0.,S));
  float z=h(g)+h(g+vec2(71.3,17.7))-1.;
  k+=z*(.052+.075*sqrt(clamp(L,0.,1.)));
  gl_FragColor=vec4(k,1.);
}`;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o;};
let P;try{P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,V));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,F));gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))return;}catch(e){return;}
gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
gl.enableVertexAttribArray(0);gl.bindAttribLocation(P,0,'p');const ap=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(ap);gl.vertexAttribPointer(ap,2,gl.FLOAT,false,0,0);
const u={};for(const n of'RTSHM')u[n]=gl.getUniformLocation(P,n);
const tiho=matchMedia('(prefers-reduced-motion:reduce)');
let w=0,h=0,T=14,pt=0,ps=-1,id=0,zhiv=true;
const razmer=()=>{w=c.clientWidth;h=c.clientHeight;c.width=w;c.height=h;gl.viewport(0,0,w,h);ps=-1;};
const ris=()=>{const s=scrollY;gl.uniform2f(u.R,w,h);gl.uniform1f(u.T,T);gl.uniform1f(u.S,s);gl.uniform1f(u.M,w<=900||w<=h?1:0);gl.drawArrays(gl.TRIANGLES,0,3);ps=s;};
// при прокрутке кадр каждый раз, в покое не чаще 20 раз в секунду; медленному устройству оставляем только прокрутку
let medl=0,kadr=0;
const shag=t=>{id=0;if(document.hidden||!zhiv)return;const dv=scrollY!==ps;
  if(dv||(!tiho.matches&&medl<12&&t-pt>50)){const d=Math.min(.1,(t-pt)/1000);if(!tiho.matches)T+=d;const a=performance.now();ris();if(++kadr<60){gl.finish();if(performance.now()-a>24)medl++;}pt=t;}
  if(tiho.matches||medl>=12)return;id=requestAnimationFrame(shag);};
const go=()=>{if(!id&&zhiv)id=requestAnimationFrame(shag);};
c.addEventListener('webglcontextlost',()=>{zhiv=false;document.documentElement.classList.remove('gl');});
addEventListener('resize',()=>{if(c.clientWidth!==w||Math.abs(c.clientHeight-h)>1){razmer();ris();}});
addEventListener('scroll',go,{passive:true});document.addEventListener('visibilitychange',go);tiho.addEventListener('change',go);
document.documentElement.classList.add('gl');razmer();ris();go();
})();
