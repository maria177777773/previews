// Единое полотно страницы: цветные пятна закреплены в координатах документа, зерно едет вместе с ними.
(()=>{'use strict';
const c=document.getElementById('fon'),gl=c.getContext('webgl',{antialias:false,depth:false,stencil:false,alpha:false,powerPreference:'low-power'});
if(!gl)return;
// Палитра первого экрана («Ширма»). Пятно: цвет, d и m = [x, y, радиус x, радиус y, сила] в долях экрана для широкого и узкого.
// tekstD и tekstM (GLSL от X и y) = 1 там, где лежит белый текст: светлота прижата до контраста 4.5:1.
const pal={yarko:.5,tekstD:'1.-smoothstep(.40,.56,y)',tekstM:'1.-smoothstep(.42,.54,y)',pyatna:[
  {c:[.13,.07,.55],d:[.4,.2,.7,.5,.95],m:[.3,.2,.9,.5,.95]},{c:[.43,.16,.95],d:[.10,.10,.34,.42,.95],m:[.1,.1,.6,.3,.95]},{c:[.16,.5,1],d:[.92,.06,.34,.4,.95],m:[.95,.16,.5,.26,.9]},
  {c:[.1,.19,.98],d:[.62,.7,.6,.34,.9],m:[.6,.7,.8,.3,.9]},{c:[1,.16,.56],d:[.12,.98,.26,.26,.7],m:[.1,.9,.4,.2,.7]}]};
const g=x=>x.toFixed(4),PYATNA=pal.pyatna.map(({c,d,m})=>`  k=mix(k,vec3(${c.map(g)}),mix(${g(d[4])},${g(m[4])},M)*pyatno(p,mix(vec2(${g(d[0])},${g(d[1])}),vec2(${g(m[0])},${g(m[1])}),M),mix(vec2(${g(d[2])},${g(d[3])}),vec2(${g(m[2])},${g(m[3])}),M)));`).join('\n')+'\n  float kx=mix(1.,1.7,M);';
const TEKST_D=pal.tekstD,TEKST_M=pal.tekstM,YARKO=g(pal.yarko);
const V='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const F=`precision highp float;
uniform vec2 R;uniform float T,S,H,M,K,Z;
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float pyatno(vec2 p,vec2 c,vec2 r){vec2 d=(p-c)/r;return exp(-dot(d,d));}
vec3 lin(vec3 c){return c*c*(c*.305+.695);}
void main(){
  vec2 px=vec2(gl_FragCoord.x/K,R.y-gl_FragCoord.y/K);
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
  vec2 g=floor((px+vec2(0.,S))*K);
  float z=h(g)+h(g+vec2(71.3,17.7))-1.;
  k+=z*Z*mix(.6,1.,step(.9,K))*(.052+.075*sqrt(clamp(L,0.,1.)));
  gl_FragColor=vec4(k,1.);
}`;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o;};
let P;try{P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,V));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,F));gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))return;}catch(e){return;}
gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
gl.enableVertexAttribArray(0);gl.bindAttribLocation(P,0,'p');const ap=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(ap);gl.vertexAttribPointer(ap,2,gl.FLOAT,false,0,0);
const u={};for(const n of'RTSHMKZ')u[n]=gl.getUniformLocation(P,n);
const tiho=matchMedia('(prefers-reduced-motion:reduce)');
let w=0,h=0,T=14,pt=0,ps=-1,id=0,zhiv=true,dol=1,shum=1.2;   // dol: доля разрешения, на медленной машине половина
const razmer=()=>{w=c.clientWidth;h=c.clientHeight;c.width=Math.ceil(w*dol);c.height=Math.ceil(h*dol);gl.viewport(0,0,c.width,c.height);ps=-1;};
const ris=()=>{const s=scrollY;gl.uniform2f(u.R,w,h);gl.uniform1f(u.K,dol);gl.uniform1f(u.Z,shum);gl.uniform1f(u.T,T);gl.uniform1f(u.S,s);gl.uniform1f(u.M,w<=900||w<=h?1:0);gl.drawArrays(gl.TRIANGLES,0,3);ps=s;};
// При прокрутке кадр каждый раз, в покое не чаще 20 раз в секунду.
// Цена фона меряется прямо, через полсекунды после загрузки: readPixels ждёт конца рисования (gl.finish в Chrome не ждёт).
// Первое чтение дожидается чужой работы, второе показывает цену одного кадра фона. Один быстрый замер, и машина считается быстрой;
// POROG мс и дольше шесть раз подряд: фон рисуется в половинном разрешении. Задержки самой страницы на решение не влияют.
const POROG=12,tochka=new Uint8Array(4),zhdu=()=>gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,tochka);let zam=6;
const start=()=>setTimeout(()=>{zam=0;},500);document.readyState==='complete'?start():addEventListener('load',start,{once:true});
const cena=()=>{zhdu();const a=performance.now();ris();zhdu();if(performance.now()-a<POROG)zam=6;else if(++zam===6){dol=.5;razmer();ris();}};
const shag=t=>{id=0;if(document.hidden||!zhiv)return;
  if(scrollY!==ps||(!tiho.matches&&t-pt>50)){if(!tiho.matches)T+=Math.min(.1,(t-pt)/1000);zam<6?cena():ris();pt=t;}
  if(tiho.matches)return;id=requestAnimationFrame(shag);};
const go=()=>{if(!id&&zhiv)id=requestAnimationFrame(shag);};
c.addEventListener('webglcontextlost',()=>{zhiv=false;document.documentElement.classList.remove('gl');});
addEventListener('resize',()=>{if(c.clientWidth!==w||Math.abs(c.clientHeight-h)>1){razmer();ris();}});
addEventListener('scroll',go,{passive:true});document.addEventListener('visibilitychange',go);tiho.addEventListener('change',go);
window.fonShum=v=>{shum=v;ris();};   // сила зерна фона, 1 = как было, 1.2 = выбор Маши 23.12; панель примерки: ?shum в адресе
if(/[?&]shum/.test(location.search)){const p=document.createElement('script');p.src='bloki/polet/shum-panel.js?v=1';document.head.append(p);}
document.documentElement.classList.add('gl');razmer();ris();go();
})();
