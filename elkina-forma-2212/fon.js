// Единое полотно страницы: цветные пятна закреплены в координатах документа, зерно едет вместе с ними.
(()=>{'use strict';
const c=document.getElementById('fon'),gl=c.getContext('webgl',{antialias:false,depth:false,stencil:false,alpha:false,powerPreference:'low-power'});
if(!gl)return;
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
  // первый экран
  float kx=mix(1.,1.7,M);
  k=mix(k,IND,.95*pyatno(p,vec2(.30,.25),vec2(.55,.6)));
  k=mix(k,VIO,.92*pyatno(p,vec2(mix(.47,.12,M),.34),vec2(.20*kx,.36)));
  k=mix(k,ULT,.95*pyatno(p,vec2(mix(.78,.80,M),.62),vec2(.30*kx,.42)));
  k=mix(k,SKY,.95*pyatno(p,vec2(mix(.80,.86,M),.26),vec2(.21*kx,.29)));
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
  float niz=smoothstep(.95,1.35,y),tekst=mix(1.-smoothstep(.36,.62,px.x/R.x),smoothstep(.60,.70,y),M);
  float cap=mix(mix(.46,.07,tekst),.105,niz);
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
// window.fonS: на какой высоте (в экранах) берём кусок полотна; сцены плавно едут по нему
let sm=window.fonS||0;const vys=()=>Math.round(scrollY+sm*h);
const ris=()=>{const s=vys();gl.uniform2f(u.R,w,h);gl.uniform1f(u.T,T);gl.uniform1f(u.S,s);gl.uniform1f(u.M,w<=900||w<=h?1:0);gl.drawArrays(gl.TRIANGLES,0,3);ps=s;};
// при прокрутке кадр каждый раз, в покое не чаще 20 раз в секунду; медленному устройству оставляем только прокрутку
let medl=0,kadr=0;
const shag=t=>{id=0;if(document.hidden||!zhiv)return;const cel=window.fonS||0;if(Math.abs(cel-sm)>.0005)sm=tiho.matches?cel:sm+(cel-sm)*.07;const dv=vys()!==ps;
  if(dv||(!tiho.matches&&medl<12&&t-pt>50)){const d=Math.min(.1,(t-pt)/1000);if(!tiho.matches)T+=d;const a=performance.now();ris();if(++kadr<60){gl.finish();if(performance.now()-a>24)medl++;}pt=t;}
  if((tiho.matches||medl>=12)&&Math.abs((window.fonS||0)-sm)<=.0005)return;id=requestAnimationFrame(shag);};
const go=()=>{if(!id&&zhiv)id=requestAnimationFrame(shag);};
c.addEventListener('webglcontextlost',()=>{zhiv=false;document.documentElement.classList.remove('gl');});
addEventListener('resize',()=>{if(c.clientWidth!==w||Math.abs(c.clientHeight-h)>1){razmer();ris();}});
addEventListener('scroll',go,{passive:true});addEventListener('fon',go);document.addEventListener('visibilitychange',go);tiho.addEventListener('change',go);
document.documentElement.classList.add('gl');razmer();ris();go();
})();
