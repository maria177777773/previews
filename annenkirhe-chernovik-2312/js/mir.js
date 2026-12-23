import*as t from"./three.module.js";export{t as T};export const obsh={uS0:{value:new t.Color(1,1,1)},uS1:{value:new t.Color(1,1,1)},uS2:{value:new t.Color(1,1,1)},uSneg:{value:0},uMokro:{value:0},uUlOk:{value:new t.Vector3(1,1,1)},uT:{value:0},uEksp:{value:1},uDym:{value:new t.Vector4(.02,.03,.06,.012)},uZv:{value:new t.Vector4(0,5.72,-26,0)},uZvC:{value:new t.Color(.1,.42,1)},uOg:{value:new t.Vector4(0,0,0,0)},uKa:{value:[...Array(8)].map(()=>new t.Vector4(0,-99,0,.1))},uKb:{value:[...Array(8)].map(()=>new t.Vector4(0,-99,0,0))},uKc:{value:[...Array(8)].map(()=>new t.Color(0,0,0))}};const M=`#ifdef INST
#endif
attribute vec2 uv1;varying vec2 vU,vL;varying vec3 vP,vN;
#ifdef VEROVKA
attribute vec4 kach;
#endif
uniform float uT;
void main(){vU=uv;vL=uv1;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*w;}`;export const TON=`vec3 ton(vec3 x){x*=uEksp;const mat3 A=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=A*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081);x=clamp(B*x,0.,1.);return mix(12.92*x,1.055*pow(x,vec3(1./2.4))-.055,step(.0031308,x));}
float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float shum(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return shum(p)*.5+shum(p*2.13+7.)*.27+shum(p*4.31+3.)*.15+shum(p*9.1)*.08;}
vec3 dymka(vec3 c,vec3 p){vec3 d=p-cameraPosition;float t=length(d);d/=t;float f=1.-exp(-t*uDym.w);c=mix(c,uDym.rgb,f);
 vec3 q=cameraPosition-uZv.xyz;float b=dot(d,q),cc=sqrt(max(.35,dot(q,q)-b*b));c+=uZvC*uZv.w*(atan((t+b)/cc)-atan(b/cc))/cc;return c;}`;const V=`uniform sampler2D tC,tN,tL,tC2,tN2;uniform float uLR,uSm,uGl,uNs,uT,uEksp;uniform vec2 uSc,uSc2;uniform vec3 uTn,uTn2;uniform vec4 uMk,uGr,uDym,uZv,uOg,uKop;uniform vec2 uVy;uniform vec3 uZvC;uniform vec4 uKa[8],uKb[8];uniform vec3 uKc[8];
varying vec2 vU,vL;varying vec3 vP,vN;
${TON}
#ifdef UL
uniform vec3 uUlOk;uniform float uSneg,uMokro;
#endif
#ifdef KAN
uniform vec3 uS0,uS1,uS2;
#ifndef UL
uniform float uSneg,uMokro;
#endif
vec3 lm(){vec3 l=pow(texture2D(tL,vL).rgb,vec3(2.2))*uLR;return l.r*uS0+l.g*uS1+l.b*uS2;}
#else
vec3 lm(){vec3 l=texture2D(tL,vL).rgb;return pow(l,vec3(2.2))*uLR;}
#endif
void main(){vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 V=normalize(cameraPosition-vP);
#ifdef SVET
 vec3 c=uTn;
 #ifdef UL
 c*=uUlOk*(.82+.36*shum(vP.xy*1.7+vP.z));
 #endif
 #ifdef TKAN
 float y=vU.y,x=vU.x-.5;float kr=1.-smoothstep(.0,.06,.5-abs(x));float sk=shum(vec2(vU.x*7.,vU.y*3.)+vP.xz)*.5+shum(vU*vec2(17.,9.))*.2;
 float fr=.68+.32*abs(dot(N,V));float sr=1.-smoothstep(.05,.5,abs(x));c=mix(vec3(.09,.52,.98),vec3(.58,.88,1.02),(.45+.55*sr)*(1.-smoothstep(.05,.62,y)));c=mix(c,vec3(.02,.27,.80),smoothstep(.34,1.,y+sk*.2));c*=(1.12-.22*y)*(.84+.3*sk)*fr;c=mix(c,vec3(.02,.14,.46),(1.-smoothstep(.0,.022,.5-abs(x)))*.45*smoothstep(.3,.6,y));c*=uSm;
 #endif
 gl_FragColor=vec4(ton(dymka(c,vP))+(h2(gl_FragCoord.xy)-.5)/200.,1.);return;
#else
 #ifdef BAHR
 {float x=vU.x*uSc.x*90.;float i=floor(x),f=fract(x)-.5;float hh=.25+.75*h2(vec2(i,3.));float nk=(h2(vec2(i,9.))-.5)*1.6;float w=abs(f+nk*vU.y*.5);if(vU.y>hh||w>.42*(1.-.7*vU.y/hh))discard;}
 #endif
 vec2 u=vU*uSc;vec4 nt=texture2D(tN,u);vec3 c=texture2D(tC,u).rgb;c*=c*.6+c*.0+.4*c;c=pow(texture2D(tC,u).rgb,vec3(2.2))*uTn;float ro=nt.b;vec2 nx=nt.rg*2.-1.;
 float ma=fbm(vU*.37+vP.y*.11);
 #ifdef SMES
 vec2 v=vU*uSc2;vec4 nt2=texture2D(tN2,v);vec3 d=pow(texture2D(tC2,v).rgb,vec3(2.2))*uTn2;float m=fbm(vU*uMk.x+uMk.w)+(dot(c,vec3(.33))-dot(d,vec3(.33)))*.35;m+=(uVy.x-vP.y)*uVy.y;m=smoothstep(uMk.y-uMk.z,uMk.y+uMk.z,m);
 c=mix(c,d,m);nx=mix(nx,nt2.rg*2.-1.,m);ro=mix(ro,nt2.b,m);float kr=m*(1.-m)*4.;c*=1.-.35*kr;
 #endif
 c*=.72+.56*ma;
 if(uKop.x>0.){float k=smoothstep(uKop.y,uKop.z,vP.y+3.*(fbm(vU*.8+5.)-.5));c*=mix(vec3(1.),vec3(.16,.14,.14),k*uKop.x);}
 vec3 dp1=dFdx(vP),dp2=dFdy(vP);vec2 d1=dFdx(vU),d2=dFdy(vU);vec3 p1=cross(dp2,N),p2=cross(N,dp1);vec3 TT=p1*d1.x+p2*d2.x,BB=p1*d1.y+p2*d2.y;float iv=inversesqrt(max(max(dot(TT,TT),dot(BB,BB)),1e-20));
 vec3 n=normalize(N+(TT*nx.x+BB*nx.y)*iv*uNs);
 vec3 L=normalize(mix(normalize(uZv.xyz-vP),uGr.xyz,uGr.w));float sd=clamp(1.+1.5*(dot(n,L)-dot(N,L)),.12,2.6);
 vec3 E=lm();vec3 o=c*E*sd;
 #ifdef UL
 {
 #ifdef SNEGM
 if(fbm(vP.xz*1.3+vP.y*.7)<1.-uSneg*1.6)discard;
 #endif
 float vne=(abs(vP.x)<5.3&&vP.z<4.98&&vP.y<4.5)?0.:1.;float verh=smoothstep(.45,.85,N.y)*vne;
 float kol=0.;if(vP.z>18.3&&vP.z<33.7&&vP.y<.05){float zz=vP.z+.12*sin(vP.x*.23)+.05*sin(vP.x*1.7);for(int i=0;i<4;i++){float cz=i==0?23.2:i==1?25.1:i==2?27.5:29.2;kol+=exp(-pow((zz-cz)/.34,2.));}kol=min(1.,kol)*(.25+.9*fbm(vP.xz*2.1));o*=1.-.1*uSneg;}
 #ifdef SNEGM
 o*=1.-.42*kol*uSneg;
 #else
 float sn=verh*smoothstep(1.02-uSneg,1.3-uSneg,fbm(vP.xz*2.3)+.22)*step(.01,uSneg);o=mix(o,vec3(.8,.83,.88)*E,sn*(1.-.8*kol));
 #endif
 if(uMokro>0.){
  float lu=smoothstep(.42,.62,fbm(vP.xz*.55+3.));o*=1.-uMokro*(.28+.3*verh);
  vec3 wn=normalize(mix(n,N,.55+.45*lu));if(verh>.5)wn.xz+=(vec2(shum(vP.xz*5.+uT*1.7),shum(vP.zx*5.-uT*1.9))-.5)*.05*(1.-lu*.7);wn=normalize(wn);
  vec3 R=reflect(-V,wn);float fr=.03+.97*pow(1.-max(0.,dot(wn,V)),4.);float sila=uMokro*(.12+.88*verh)*(.45+.55*lu);
  vec3 ot=uDym.rgb*(1.1+1.2*max(R.y,0.));
  for(int i=0;i<9;i++){vec3 lp=i==0?vec3(-6.2,3.6,9.):i==1?vec3(6.2,3.6,9.):i==2?vec3(-14.5,3.6,17.3):i==3?vec3(15.,3.6,17.3):i==4?vec3(0.,2.2,4.9):i==5?vec3(-2.8,3.4,4.8):i==6?vec3(2.8,3.4,4.8):i==7?vec3(-7.35,2.5,0.):vec3(7.35,2.5,0.);
   vec3 dd=R-normalize(lp-vP);ot+=uS2*(i<5?1.5:.6)*exp(-(dot(dd.xz,dd.xz)/.0022+dd.y*dd.y/.05));}
  o+=ot*fr*sila*(verh>.5?1.:.35);
 }
 }
 #endif
 #ifdef MEH
 float rim=pow(1.-abs(dot(N,V)),2.);o*=.86+.5*shum(vU*vec2(60.,60.));o+=c*E*rim*.9;
 #endif
 if(uOg.w>0.){vec3 r=uOg.xyz-vP;float q=dot(r,r);o+=c*vec3(1.,.66,.3)*uOg.w*max(0.,dot(n,r)/sqrt(q)*.8+.2)/(q+.25);}
 #ifdef BLIK
 vec3 nb=normalize(N+(TT*nx.x+BB*nx.y)*iv*uNs*.55);vec3 R=reflect(-V,nb);float fr=.04+.96*pow(1.-max(0.,dot(N,V)),5.);float a=max(.05,ro*uGl);
 for(int i=0;i<8;i++){if(uKb[i].w<=0.)continue;vec3 A=uKa[i].xyz-vP,B=uKb[i].xyz-vP,AB=B-A;float ab=dot(R,AB);float den=dot(AB,AB)-ab*ab;float s=den>1e-4?clamp((dot(R,A)*ab-dot(A,AB))/den,0.,1.):0.;vec3 Q=A+AB*s;float dl=length(Q);float an=acos(clamp(dot(R,Q)/dl,-1.,1.));float w=a+uKa[i].w/dl;o+=uKc[i]*fr*uKb[i].w*exp(-an*an/(w*w))*(uKa[i].w/dl/w);}
 o+=E*fr*.25*(1.-ro);
 #endif
 gl_FragColor=vec4(ton(dymka(o,vP))+(h2(gl_FragCoord.xy)-.5)/200.,1.);
#endif
}`,C={},b=new t.DataTexture(new Uint8Array([255,255,255,255]),1,1);b.needsUpdate=!0;const A=new t.DataTexture(new Uint8Array([128,128,200,255]),1,1);A.needsUpdate=!0;export const baza=new URL("../",import.meta.url).href;export async function kart(e,v=!0){return C[e]??=(async()=>{const a=await fetch(baza+e);if(!a.ok)throw Error(e+" "+a.status);const o=await createImageBitmap(await a.blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none",imageOrientation:"flipY"}),r=new t.Texture(o);return r.flipY=!1,r.needsUpdate=!0,v?(r.wrapS=r.wrapT=t.RepeatWrapping,r.anisotropy=8):(r.generateMipmaps=!1,r.minFilter=t.LinearFilter),r})()}async function K(e){const a=(await fetch(baza+e)).body.pipeThrough(new DecompressionStream("gzip"));return new Response(a).arrayBuffer()}function E(e,v){const a=new t.BufferGeometry,{nv:o,ni:r,mn:c,sz:u,um:n,us:f,off:m,o0:p}=v,s=(i,P)=>{const[T,w]=m[i],B=new P(e,p+T,o*w),U=new P(o*w);for(let y=0;y<w;y++){let N=0;for(let h=0;h<o;h++)N+=B[y*o+h],U[h*w+y]=N}return U},d=s("p",Uint16Array),l=new Float32Array(o*3);for(let i=0;i<o*3;i++)l[i]=c[i%3]+d[i]/65535*u[i%3];const g=s("u",Uint16Array),x=new Float32Array(o*2);for(let i=0;i<o*2;i++)x[i]=n[i%2]+g[i]/65535*f[i%2];a.setAttribute("position",new t.BufferAttribute(l,3)),a.setAttribute("normal",new t.BufferAttribute(s("n",Int8Array),4,!0)),a.setAttribute("uv",new t.BufferAttribute(x,2)),a.setAttribute("uv1",new t.BufferAttribute(s("l",Uint16Array),2,!0));const k=new Int32Array(e,p+m.i[0],r),S=new Uint32Array(r);let z=0;for(let i=0;i<r;i++)z+=k[i],S[i]=z;return a.setIndex(new t.BufferAttribute(S,1)),a}export async function mater(e,v,a){const o={...obsh,tC:{value:b},tN:{value:A},tL:{value:v||b},tC2:{value:b},tN2:{value:A},uLR:{value:a||1},uSm:{value:e.sm??1},uGl:{value:e.gl??.5},uNs:{value:e.ns??1},uSc:{value:new t.Vector2(e.sc??.5,e.sc??.5)},uSc2:{value:new t.Vector2(e.sc2??.5,e.sc2??.5)},uTn:{value:new t.Vector3(...e.tn||[1,1,1])},uTn2:{value:new t.Vector3(...e.tn2||[1,1,1])},uMk:{value:new t.Vector4(...e.mk||[1,.5,.05,0])},uGr:{value:new t.Vector4(...e.gr||[0,1,0,0])},uVy:{value:new t.Vector2(...e.vy||[0,0])},uKop:{value:new t.Vector4(...e.kop||[0,0,0,0])}},r={};e.sv&&(r.SVET=1),e.tkan&&(r.TKAN=1),e.t2&&(r.SMES=1),e.meh&&(r.MEH=1),e.blik&&(r.BLIK=1),e.bahr&&(r.BAHR=1),e.kan&&(r.KAN=1),e.ul&&(r.UL=1),e.sneg&&(r.SNEGM=1);const c=[];return e.tc&&c.push(kart(`t/${e.tc}_c.webp`).then(u=>o.tC.value=u)),e.t&&c.push(kart(`t/${e.t}_c.webp`).then(u=>o.tC.value=u),kart(`t/${e.t}_n.webp`).then(u=>o.tN.value=u)),e.t2&&c.push(kart(`t/${e.t2}_c.webp`).then(u=>o.tC2.value=u),kart(`t/${e.t2}_n.webp`).then(u=>o.tN2.value=u)),await Promise.all(c),new t.ShaderMaterial({uniforms:o,vertexShader:M,fragmentShader:V,defines:r,side:e.dv?t.DoubleSide:t.FrontSide})}export const uPx={value:800};export function ogni(e){const v=e.length,a=new Float32Array(v*3),o=new Float32Array(v*4);e.forEach((n,f)=>{a.set([n[0],n[2],-n[1]],f*3),o.set([n[4]*n[7],n[5]*n[7],n[6]*n[7],n[3]],f*4)});const r=new t.BufferGeometry;r.setAttribute("position",new t.BufferAttribute(a,3)),r.setAttribute("cv",new t.BufferAttribute(o,4));const c=new t.ShaderMaterial({uniforms:{uPx,uT:obsh.uT,uEksp:obsh.uEksp},transparent:!0,depthWrite:!1,blending:t.AdditiveBlending,vertexShader:"attribute vec4 cv;uniform float uPx,uT;varying vec3 c;varying float s;void main(){vec4 p=modelViewMatrix*vec4(position,1.);float d=-p.z;p.xyz*=1.-min(.5,cv.w*.6/max(d,.1));gl_Position=projectionMatrix*p;float px=uPx*projectionMatrix[1][1]*cv.w/max(d,.2);float mal=max(px,3.);c=cv.rgb*(px*px)/(mal*mal)*(.93+.07*sin(uT*2.1+position.x*9.+position.y*5.));s=mal;gl_PointSize=min(mal,400.);}",fragmentShader:"uniform float uEksp;varying vec3 c;varying float s;void main(){vec2 q=gl_PointCoord*2.-1.;float r=length(q);if(r>1.)discard;float a=exp(-r*r*5.)*.35+exp(-r*r*90.)*2.2;a*=1.-r;gl_FragColor=vec4(c*a*uEksp,0.);}"}),u=new t.Points(r,c);return u.frustumCulled=!1,u.renderOrder=5,u}export async function zona(e,v){const[a,o]=await Promise.all([K(`d/${e}.bin`),fetch(baza+`d/${e}.json`).then(n=>n.json())]),r=new Uint32Array(a,0,1)[0],c=JSON.parse(new TextDecoder().decode(new Uint8Array(a,4,r))),u=new t.Group;if(c._ogni&&c._ogni.length){const n=ogni(c._ogni);v._ognivid&&(n.material.premultipliedAlpha=!0),u.add(n)}for(const n in c){if(n[0]=="_")continue;const f=c[n];f.o0=4+r;const m=E(a,f),p=await kart(`d/${e}_${n}.webp`,!1),s=await Promise.all(f.gr.map(([l])=>(v[l]||console.warn("нет материала",l),mater(v[l]||{tn:[.5,.1,.5]},p,o[n]))));f.gr.forEach(([l,g,x],k)=>m.addGroup(g,x,k));const d=new t.Mesh(m,s);d.matrixAutoUpdate=!1,d.name=n,u.add(d)}return u}
