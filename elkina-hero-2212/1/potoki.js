// Сцена: три потока света втекают в стеклянное поле, из шара выходит луч к портрету.
// Приём и часть формул: Stream Search, Louis Studios, MIT (см. LICENSE).
(()=>{
const hero=document.getElementById('hero'),sc=hero.querySelector('.scena'),cv=document.getElementById('potoki');
const pole=document.getElementById('pole'),por=hero.querySelector('.portret img');
const N=34,tiho=matchMedia('(prefers-reduced-motion:reduce)');
const CV=[[[.10,.72,.66],[.36,.80,.44],[.93,.76,.25],[1,.86,.55]],[[.80,.10,.34],[.96,.22,.30],[1,.48,.20],[1,.74,.46]],[[.08,.20,.78],[.12,.40,.96],[.25,.66,1],[.72,.90,1]],[[1,.95,.85],[1,.93,.80],[1,.86,.66],[1,.80,.56]]];
let G=null,puls=[],otpr=-1e9,fokus=0,fokusC=0;

function geo(t){
  const h=hero.getBoundingClientRect(),p=pole.getBoundingClientRect(),W=h.width,mob=innerWidth<=900;
  const H=Math.max(innerHeight,620),x0=p.left-h.left,y0=p.top-h.top,cy=y0+p.height/2,r=p.height/2;
  const pr={x:por.offsetLeft,y:por.offsetTop,s:por.offsetWidth};
  const E=[pr.x+pr.s*.515,pr.y+pr.s*.33],k=mob?Math.min(1,W/390)*.72:Math.min(1.35,W/1440);
  const w=(a,f)=>t==null?0:Math.sin(t*a+f);
  let S;
  if(!mob){const T=[x0+16*k,cy];S=[
    [[-70,.545*H+10*w(.31,0),50*k,26*k],[.065*W,.575*H+9*w(.43,1),24*k,11*k],[.14*W,.665*H+7*w(.5,2),17*k,3*k],[.215*W,cy+22*k+3*w(.6,2.6),15*k,1.4],[T[0],T[1]-5*k,13*k,1]],
    [[-70,.80*H+14*w(.27,3),78*k,32*k],[.06*W,.93*H+12*w(.39,4),30*k,15*k],[.138*W,.89*H+9*w(.47,5),19*k,5*k],[.205*W,.75*H+5*w(.55,6),19*k,2*k],[T[0],T[1]+3*k,15*k,1]],
    [[.03*W,1.1*H,62*k,30*k],[.165*W,1.0*H+10*w(.33,7),30*k,13*k],[.236*W,.865*H+7*w(.41,8),20*k,4*k],[.248*W,.735*H+4*w(.52,9),18*k,2*k],[T[0],T[1]+10*k,13*k,1]]];
  }else{const T=[x0+46,cy];S=[
    [[-60,.01*H+6*w(.31,0),54*k,26*k],[.06*W,.045*H+5*w(.43,1),28*k,11*k],[.10*W,cy-r-22+3*w(.5,2),18*k,3*k],[T[0]-8,cy,15*k,1]],
    [[.44*W,-46,70*k,30*k],[.46*W+7*w(.3,3),.035*H,34*k,13*k],[.30*W+4*w(.44,4),cy-r-30,20*k,4*k],[T[0]+14,cy,16*k,1]],
    [[1.12*W,.0*H,72*k,30*k],[.86*W,.075*H+6*w(.33,7),34*k,13*k],[.58*W,.088*H+5*w(.41,8),22*k,6*k],[.40*W,cy-r-6+2*w(.52,9),18*k,2*k],[T[0]+34,cy+3,14*k,1]]];}
  const A=[p.right-h.left-(mob?32:36),mob?y0+p.height-6:cy],dx=E[0]-A[0],dy=E[1]-A[1];
  const c1=mob?[A[0]+8,A[1]+.6*dy]:[A[0]+.48*dx,A[1]],c2=mob?[A[0]+4,E[1]-.1*dy]:[A[0]+.16*dx,E[1]+.02*dy],B=[];
  for(let i=0;i<=40;i++){const u=i/40,v=1-u,q=(a)=>v*v*v*A[a]+3*v*v*u*c1[a]+3*v*u*u*c2[a]+u*u*u*E[a];
    B.push([q(0),q(1),(5.5+20*u*u)*(mob?.8:k),(.7+46*Math.pow(u,2.3))*(mob?.6:k)]);}
  return{W,Hh:h.height,k,mob,pill:[x0+p.width/2,cy,p.width/2,r],A,E,ps:pr.s,L:[...S.map(rovno),ravno(B)]};
}
function rovno(P){const o=[],q=[P[0],...P,P[P.length-1]];
  for(let i=1;i<q.length-2;i++)for(let j=0;j<14;j++){const u=j/14,a=q[i-1],b=q[i],c=q[i+1],d=q[i+2];
    o.push(b.map((_,m)=>.5*(2*b[m]+(c[m]-a[m])*u+(2*a[m]-5*b[m]+4*c[m]-d[m])*u*u+(3*b[m]-a[m]-3*c[m]+d[m])*u*u*u)));}
  o.push(P[P.length-1]);return ravno(o);}
function ravno(o){const s=[0];for(let i=1;i<o.length;i++)s.push(s[i-1]+Math.hypot(o[i][0]-o[i-1][0],o[i][1]-o[i-1][1]));
  const r=[],L=s[s.length-1];let j=0;for(let i=0;i<N;i++){const z=L*i/(N-1);while(j<o.length-2&&s[j+1]<z)j++;
    const u=Math.min(1,(z-s[j])/Math.max(1e-6,s[j+1]-s[j]));r.push(o[j].map((v,m)=>Math.max(m>1?.6:-1e9,v+(o[j+1][m]-v)*u)));}
  r.len=L;return r;}

const VS=`#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;
const FS=`#version 300 es
precision highp float;
#define N ${N}
uniform vec2 uR;uniform float uQ,uT,uF,uSt,uMove;uniform vec4 uP[${N*4}];uniform vec4 uB[4];uniform vec3 uC[16];uniform float uLen[4];
uniform vec4 uPill;uniform vec2 uE;uniform float uPs;uniform float uK[5];uniform float uS;
out vec4 o;
float er(float x){float x2=x*x,a=.147*x2;float r=sqrt(max(0.,1.-exp(-x2*(1.2732395+a)/(1.+a))));return x<0.?-r:r;}
float eb(float sd,float h,float s){float k=.70710678/max(s,.45/uQ);return .5*(er(-sd*k)+er((sd+2.*h)*k));}
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
struct H{float sd,s,h,g,d;vec2 off;};
H near(int i,vec2 p,float t){float m=1e20,W=0.,S=0.,A=0.,B=0.;vec2 Q=vec2(0.);vec4 a=uP[i*N];
 for(int j=1;j<N;j++){vec4 b=uP[i*N+j];vec2 ab=b.xy-a.xy,ap=p-a.xy;float u=clamp(dot(ap,ab)/max(dot(ab,ab),1e-6),0.,1.);
  vec2 q=a.xy+ab*u;float h=mix(a.z,b.z,u),sd=length(p-q)-h;
  if(sd<m){float r=exp((sd-m)/t);W*=r;S*=r;A*=r;B*=r;Q*=r;m=sd;}
  float w=exp((m-sd)/t);W+=w;S+=w*(float(j-1)+u);A+=w*h;B+=w*mix(a.w,b.w,u);Q+=w*q;a=b;}
 H r;W=max(W,1e-6);r.sd=m;r.s=S/W/float(N-1);r.h=A/W;r.g=B/W;r.off=p-Q/W;r.d=length(r.off);return r;}
vec3 ramp(int i,float s){float f=clamp(s,0.,.9999)*3.;int k=int(f);return mix(uC[i*4+k],uC[i*4+k+1],smoothstep(0.,1.,fract(f)));}
float cm(float d,float w){float g=d>0.?d/(.55*w):d/(2.4*w);return exp(-g*g);}
float flow(int i,float s,float L){if(uMove<.5)return 0.;float w=75.*uSt/L;
 float u=fract(uT/6.5+.33*float(i))*1.7-.35;float e=.75*cm(s-u,w);
 u=fract(uT/6.5+.33*float(i)+.52)*1.7-.35;e+=.4*cm(s-u,w*.7);
 for(int k=0;k<5;k++)if(uK[k]>=0.&&uK[k]<1.4)e+=.9*cm(s-(.25+uK[k]/.5),w);
 if(uS>=0.&&uS<2.)e+=2.2*cm(s-uS/.55,w*1.8);return e;}
float pbeam(float s){if(uMove<.5)return 0.;float w=.16,e=0.;
 for(int i=0;i<3;i++){float u=fract(uT/6.5+.33*float(i))*1.7-.35;e+=.3*cm(s-(u-1.)*2.6,w)*step(.96,u);}
 for(int k=0;k<5;k++)if(uK[k]>=0.&&uK[k]<2.)e+=.8*cm(s-(uK[k]-.4)/.45,w);
 if(uS>=0.&&uS<3.)e+=2.2*cm(s-(uS-.5)/.5,w*1.6)+1.1*smoothstep(.5,1.,uS)*exp(-max(uS-1.,0.)/.5);return e;}
void main(){
 vec2 p=vec2(gl_FragCoord.x,uR.y-gl_FragCoord.y)/uQ;vec3 bg=vec3(.0392,.0431,.051),col=bg;vec3 warm=vec3(1.,.945,.85);
 vec2 q=abs(p-uPill.xy)-vec2(uPill.z-uPill.w,0.);float sd=length(max(q,0.))+min(max(q.x,q.y),0.)-uPill.w;bool np=sd<2.;
 vec3 fc=vec3(0.);float fa=0.;float arr=0.;
 for(int i=0;i<3;i++){vec4 b=uB[i];if(p.x<b.x||p.y<b.y||p.x>b.z||p.y>b.w)continue;
  H h=near(i,p,9.*uSt);float a=eb(h.sd,h.h,h.g);vec3 c=ramp(i,h.s);
  float soft=h.h/(h.h+1.4*h.g),up=dot(h.off,vec2(.39,-.92))/(h.h+.6*h.g);
  float rim=(smoothstep(-.1,.95,up)*.62+smoothstep(.6,1.05,h.d/(h.h+h.g))*.1)*soft*(1.-.8*smoothstep(8.*uSt,20.*uSt,h.g));
  float shade=1.-.42*smoothstep(.1,1.,-up)*soft;
  c=mix(c*shade,mix(c,warm,.8),clamp(rim,0.,.8));
  float sh=1.-.6*smoothstep(7.*uSt,16.*uSt,h.g);float e=1.-exp(-flow(i,h.s,uLen[i])*sh*(1.+.5*uF));
  float rip=uMove>.5?.06*sin(h.s*uLen[i]/(38.*uSt)-uT*1.9+float(i)*2.1):0.;
  c=c*(1.+rip+.1*uF+.5*e)+warm*.22*e;
  a+=(1.-a)*eb(h.sd,h.h,h.g+9.*uSt)*(.10+.32*e);
  col=mix(col,c,clamp(a,0.,1.));
  if(np){float g=eb(h.sd,h.h,sqrt(h.g*h.g+260.*uSt*uSt));fc=mix(fc,c,g);fa+=g*(1.-fa);}}
 if(np){float x=(p.x-uPill.x+uPill.z)/(2.*uPill.z),v=(p.y-uPill.y)/uPill.w;
  float g=.085+.42*exp(-x*11.)+.30*exp(-(1.-x)*5.)+.03*v*v+.06*uF;
  vec3 b=mix(bg,warm*vec3(1.,.95,.88),clamp(g,0.,1.));
  vec3 f=fa>1e-4?mix(fc/fa,warm,.12):b;b=mix(b,f,clamp(fa,0.,1.)*.78);
  col=mix(col,b,clamp(.5-sd*uQ,0.,1.));}
 else col+=warm*uF*.09*exp(-sd/(9.*uSt));
 // свет за портретом
 float hb=pbeam(1.);vec2 d=(p-uE)/uPs;float r=length(d*vec2(1.,.86));
 float br=uMove>.5?1.+.06*sin(uT*.7):1.;
 vec3 ore=vec3(1.,.66,.34)*(.62*exp(-r*r/.0125)+.17*exp(-r*r/.06))*br*(1.+.35*hb)+vec3(1.,.34,.22)*.035*exp(-r*r/.26);
 // луч
 vec4 b=uB[3];float beam=0.;vec3 bc=warm;
 if(p.x>b.x&&p.y>b.y&&p.x<b.z&&p.y<b.w){H h=near(3,p,5.*uSt);bc=ramp(3,h.s);float e=pbeam(h.s);
  float fade=1.-.35*h.s;beam=eb(h.sd,h.h,h.g+min(e,1.5)*1.2)*fade*(.92+.5*e+.1*uF)+eb(h.sd,h.h,h.g+16.*uSt)*.20*(1.+e);}
 col=1.-(1.-col)*(1.-clamp(ore,0.,1.));
 float inside=clamp(.5-sd*uQ,0.,1.);
 col=1.-(1.-col)*(1.-clamp(bc*beam*(1.-inside*.85),0.,1.));
 col+=(hash(gl_FragCoord.xy)+hash(gl_FragCoord.xy+19.19)-1.)/255.;
 o=vec4(clamp(col,0.,1.),1.);}`;

let gl,pr,U={},Q=1,rafId=0,vidno=true,start=performance.now(),odin=false,dt=[],posl=0;
function init(){
  gl=cv.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'low-power'});if(!gl)return false;
  const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);return x;};
  pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.bindAttribLocation(pr,0,'a');gl.linkProgram(pr);
  if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){window.__shader=gl.getProgramInfoLog(pr)||'err';return false;}
  gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  for(const n of['uR','uQ','uT','uF','uSt','uMove','uP','uB','uC','uLen','uPill','uE','uPs','uK','uS'])U[n]=gl.getUniformLocation(pr,n);
  gl.uniform3fv(U.uC,CV.flat(2));return true;}
const PP=new Float32Array(N*16),BB=new Float32Array(16),KK=new Float32Array(5);
function risuj(now){
  const dv=!tiho.matches&&!odin,t=(now-start)/1000;G=geo(dv?t:null);
  const w=Math.round(G.W*Q),h=Math.round(G.Hh*Q);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;gl.viewport(0,0,w,h);}
  G.L.forEach((l,i)=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;l.forEach((v,j)=>{PP.set(v,(i*N+j)*4);const e=v[2]+3.1*(v[3]+16*G.k)+4;a=Math.min(a,v[0]-e);b=Math.min(b,v[1]-e);c=Math.max(c,v[0]+e);d=Math.max(d,v[1]+e);});BB.set([a,b,c,d],i*4);});
  fokusC+=((fokus?1:0)-fokusC)*(dv?.12:1);
  for(let i=0;i<5;i++)KK[i]=puls[i]==null?-1:(now-puls[i])/1000;
  gl.uniform2f(U.uR,w,h);gl.uniform1f(U.uQ,Q);gl.uniform1f(U.uT,t);gl.uniform1f(U.uF,fokusC);gl.uniform1f(U.uSt,G.k);gl.uniform1f(U.uMove,dv?1:0);
  gl.uniform4fv(U.uP,PP);gl.uniform4fv(U.uB,BB);gl.uniform1fv(U.uLen,G.L.map(l=>l.len));gl.uniform4fv(U.uPill,G.pill);gl.uniform2fv(U.uE,G.E);gl.uniform1f(U.uPs,G.ps);
  gl.uniform1fv(U.uK,KK);gl.uniform1f(U.uS,(now-otpr)/1000);gl.drawArrays(gl.TRIANGLES,0,3);
}
function kadr(now){rafId=0;if(!vidno||document.hidden)return;
  if(posl){dt.push(Math.min(400,now-posl));if(dt.length>=36||(dt.length>=5&&dt.reduce((a,b)=>a+b)>1300)){const m=dt.sort((a,b)=>a-b)[dt.length>>1];dt=[];
    if(!window.__fx&&m>24){if(m>140)odin=true;else if(Q>Qmin)Q=Math.max(Qmin,Q*.75);else if(m>45)odin=true;}}}
  posl=now;risuj(now);if(!tiho.matches&&!odin)rafId=requestAnimationFrame(kadr);}
let Qmin=.45;
function pusk(){if(!gl){zapas();return;}if(!rafId){posl=0;dt=[];rafId=requestAnimationFrame(kadr);}}
// запасной вид без WebGL: те же кривые в SVG
function zapas(){G=geo(null);let s='<defs>';G.L.forEach((l,i)=>{const a=l[0],b=l[N-1];s+=`<linearGradient id="g${i}" gradientUnits="userSpaceOnUse" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}">`+CV[i].map((c,j)=>`<stop offset="${j/3}" stop-color="rgb(${c.map(v=>Math.round(v*255))})"/>`).join('')+'</linearGradient>';});
  [2,9,26].forEach((b,i)=>s+=`<filter id="b${i}" filterUnits="userSpaceOnUse" x="-200" y="-200" width="${G.W+400}" height="${G.Hh+400}"><feGaussianBlur stdDeviation="${b*G.k}"/></filter>`);
  s+=`<radialGradient id="sv"><stop offset="0" stop-color="#ffb566" stop-opacity=".62"/><stop offset=".45" stop-color="#c96a30" stop-opacity=".2"/><stop offset="1" stop-color="#c96a30" stop-opacity="0"/></radialGradient></defs><circle cx="${G.E[0]}" cy="${G.E[1]}" r="${G.ps*.42}" fill="url(#sv)"/>`;
  // лента переменной ширины: левый край туда, правый обратно
  const d=(l,a,b)=>{const L=[],R=[];for(let i=a;i<Math.min(b,N);i++){const p=l[Math.max(0,i-1)],n=l[Math.min(N-1,i+1)],x=n[0]-p[0],y=n[1]-p[1],k=l[i][2]/(Math.hypot(x,y)||1);L.push([l[i][0]-y*k,l[i][1]+x*k]);R.unshift([l[i][0]+y*k,l[i][1]-x*k]);}return'M'+L.concat(R).map(v=>v[0].toFixed(1)+' '+v[1].toFixed(1)).join('L')+'Z';};
  // три слоя размытия плавно переходят друг в друга масками
  G.L.forEach((l,i)=>{const A=l[0],B=l[N-1],sl=i===3?[[1,0,0],[0,.5,.85]]:[[2,.35,.75],[1,.2,.5,1],[0,.45,.8,1]];
    sl.forEach(([f,a,b,vh],n)=>{const id=`m${i}${n}`,mk=b>0;
      if(mk)s+=`<linearGradient id="${id}g" gradientUnits="userSpaceOnUse" x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}"><stop offset="${a}" stop-color="${vh?'#000':'#fff'}"/><stop offset="${b}" stop-color="${vh?'#fff':'#000'}"/></linearGradient><mask id="${id}" maskUnits="userSpaceOnUse" x="-200" y="-200" width="${G.W+400}" height="${G.Hh+400}"><rect x="-200" y="-200" width="${G.W+400}" height="${G.Hh+400}" fill="url(#${id}g)"/></mask>`;
      s+=`<g${mk?` mask="url(#${id})"`:''}><path d="${d(l,0,N)}" fill="url(#g${i})" filter="url(#b${f})"/></g>`;});});
  let v=sc.querySelector('svg');if(!v){v=document.createElementNS('http://www.w3.org/2000/svg','svg');sc.append(v);}
  v.setAttribute('viewBox',`0 0 ${G.W} ${G.Hh}`);v.innerHTML=s;document.documentElement.classList.add('bez-gl');}

let est=false;try{est=init();}catch(e){}
if(!est)gl=null;
Q=Math.min(devicePixelRatio||1,1)*(innerWidth>1600?.7:innerWidth>900?.85:1);
new ResizeObserver(pusk).observe(hero);new ResizeObserver(pusk).observe(por);addEventListener('resize',pusk);
new IntersectionObserver(e=>{vidno=e[0].isIntersecting;if(vidno)pusk();}).observe(hero);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)pusk();});
tiho.addEventListener('change',pusk);
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();gl=null;sc.classList.remove('gotova');zapas();});
if(gl){risuj(performance.now());requestAnimationFrame(()=>sc.classList.add('gotova'));}
pusk();
window.Potoki={bukva(){puls.unshift(performance.now());puls.length=Math.min(puls.length,5);pusk();},otpravka(){otpr=performance.now();pusk();},fokus(v){fokus=v;pusk();},pusk,sost:()=>({gl:!!gl,Q,odin,G})};
})();
