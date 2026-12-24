import*as t from"./three.module.js";export{t as T};export const obsh={uS0:{value:new t.Color(1,1,1)},uS1:{value:new t.Color(1,1,1)},uS2:{value:new t.Color(1,1,1)},uSneg:{value:0},uMokro:{value:0},uUlOk:{value:new t.Vector3(1,1,1)},uT:{value:0},uEksp:{value:1},uDym:{value:new t.Vector4(.02,.03,.06,.012)},uZv:{value:new t.Vector4(0,5.72,-26,0)},uZvC:{value:new t.Color(.1,.42,1)},uOg:{value:new t.Vector4(0,0,0,0)},uKa:{value:[...Array(8)].map(()=>new t.Vector4(0,-99,0,.1))},uKb:{value:[...Array(8)].map(()=>new t.Vector4(0,-99,0,0))},uKc:{value:[...Array(8)].map(()=>new t.Color(0,0,0))}};const V=`#ifdef INST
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
 vec3 q=cameraPosition-uZv.xyz;float b=dot(d,q),cc=sqrt(max(.35,dot(q,q)-b*b));c+=uZvC*uZv.w*(atan((t+b)/cc)-atan(b/cc))/cc;return c;}`;const q=`uniform sampler2D tC,tN,tL,tC2,tN2;uniform float uLR,uSm,uGl,uNs,uT,uEksp;uniform vec2 uSc,uSc2;uniform vec3 uTn,uTn2;uniform vec4 uMk,uGr,uDym,uZv,uOg,uKop;uniform vec2 uVy;uniform vec3 uZvC;uniform vec4 uKa[8],uKb[8];uniform vec3 uKc[8];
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
#ifdef LEP
float lepH(vec2 w){
 if(w.y>25.){vec2 p=w-30.;float r=length(p),a=atan(p.y,p.x),h=.05;
  for(int k=0;k<4;k++){float f=float(k),R=1.-.25*f,n=k<2?5.:3.,m=abs(cos((a+f*.7)*n*.5));float kr=R*(.80+.2*sqrt(m));if(r<kr)h=.22+.14*f+.34*smoothstep(R*.35,kr,r)*(.6+.4*m);}
  return h;}
 if(w.y>15.){vec2 p=w-20.;float r=length(p);if(r<.15)return .95*sqrt(max(0.,1.-r*r/.0225))*.5+.5;
  float f=fract(log(1./r)*1.75-(atan(p.y,p.x)/6.28318-.25)),g=min(f,1.-f);return .12+.88*sqrt(max(0.,1.-g*g/.0676))+(r<.2?-.12:0.);}
 float h=0.;for(int k=0;k<2;k++){float p=fract(w.x+float(k)*.5),q=abs(fract(w.y+float(k)*.5)-.5)*2.,b=max(0.,p-.45)/.55,s=sqrt(max(0.,1.-b*b))*.98+.02;
  if(q<s)h=max(h,(.25+.75*p)*(1.-.45*q*q/(s*s))+.1*(1.-smoothstep(.08,.2,q)));}
 return h;}
#endif
void main(){vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 V=normalize(cameraPosition-vP);
#ifdef VETKA
 float vk=0.;{float sd=floor(vU.x*.5+.001);float u=vU.x-2.*sd;float y=vU.y*.6;float ay=abs(y),sg=step(0.,y),px=fwidth(vU.x)*.45;
 if(ay<max(.013,px*.7)*(1.-u*.6)&&u<.95)vk=.45;
 float k0=floor((u-ay*1.07)/.052+.5);for(float j=-2.;j<3.;j++){float k=k0+j;if(k<0.||k>18.)continue;float h=h2(vec2(k+sd*19.7,sg*31.+sd));float an=.57+.36*fract(h*7.3);vec2 dr=vec2(cos(an),sin(an)),q=vec2(u-(k+sg*.5)*.052,ay);
 float ln=(.21+.13*h)*(1.-.34*k*.052);float t=dot(q,dr);if(t>0.&&t<ln&&abs(q.x*dr.y-q.y*dr.x)<max(.0125,px)*(1.-.7*t/ln))vk=.5+.75*h+.6*t/ln;}
 if(vk<=0.)discard;vk*=.42+.72*u;}
#endif
#ifdef SVET
 vec3 c=uTn;
 #ifdef VETKA
 c*=vk;
 #endif
 #ifdef SHAR
 c*=.5+.62*pow(max(dot(N,V),0.),.7);
 #endif
 #ifdef UL
 #ifdef CER
 {float nv=max(.22,abs(dot(N,V)));vec3 G=vP-V*5./nv;float pt=shum(vec2(G.x*.32+3.,G.y*.4))*.65+shum(vec2(G.x*.9,G.y*.7+5.))*.35;
  float sten=shum(vP.xy*vec2(5.,3.))*.12;c*=mix(vec3(.40,.27,.17),vec3(1.38,1.3,1.16),smoothstep(.25,.72,pt))*(.9+sten)*mix(.62,1.12,smoothstep(1.,4.6,vP.y));}
 #else
 if(abs(N.y)<.5){float bok=step(.5,abs(N.x)),nv=max(.22,abs(dot(N,V)));vec3 G=vP-V*2.4/nv,Z=vP-V*.16/nv;
  float ax=mix(vP.x,vP.z,bok),gx=mix(G.x,G.z,bok),zx=mix(Z.x,Z.z,bok);vec2 kv=vec2(gx/2.3,G.y/3.1),ki=floor(kv),kf=fract(kv)-vec2(.5,.62);float r=h2(ki+7.);
  float lam=exp(-dot(kf*vec2(1.5,2.1),kf*vec2(1.5,2.1))*7.);float steny=.34+.5*shum(vec2(gx*.9,G.y*.6)+r*9.);
  float mebel=smoothstep(.30,.36,kf.y+.62-.22*step(.45,h2(vec2(floor(gx*1.3),ki.y))));
  float sht=smoothstep(.50,.60,shum(vec2(zx*1.15,floor(vP.y/3.1)*5.3+r*3.)));float skl=.72+.28*sin(zx*34.+3.*shum(vec2(zx*3.,vP.y*.5)));
  vec3 kom=c*(steny*mix(.35,1.,mebel)+1.5*lam)*mix(vec3(1.,.86,.68),vec3(1.,1.04,1.12),clamp(lam+steny*.4,0.,1.));
  c=mix(kom,c*vec3(1.,.9,.76)*skl*(.42+.5*lam+.16*shum(vP.xy*2.)),sht*.85);}
 #endif
 c*=uUlOk;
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
 #ifdef PUK
 float puk=0.;{float s0=floor(vU.x*.5);vec2 q0=vec2(vU.x-2.*s0,vU.y);float a0=h2(vec2(s0,9.))*3.1416;vec2 ax=vec2(cos(a0),sin(a0));for(int k=0;k<17;k++){float f=float(k)+s0*17.;float an=a0+(h2(vec2(f,3.))-.5)*1.1;vec2 dr=vec2(cos(an),sin(an));float ln=.3+.55*h2(vec2(f,4.));vec2 cc=.5+vec2(-ax.y,ax.x)*(h2(vec2(f,2.))-.5)*.36+ax*(h2(vec2(f,1.))-.5)*.22-dr*ln*.5;vec2 w=q0-cc;float t=clamp(dot(w,dr),0.,ln);if(length(w-dr*t)<.011*(1.-.6*abs(t/ln*2.-1.)))puk=.6+.8*h2(vec2(f,5.));}if(puk==0.)discard;}
 #endif
 vec2 u=vU*uSc;vec4 nt=texture2D(tN,u);vec3 c=texture2D(tC,u).rgb;c*=c*.6+c*.0+.4*c;c=pow(texture2D(tC,u).rgb,vec3(2.2))*uTn;float ro=nt.b;vec2 nx=nt.rg*2.-1.;
 float ma=fbm(vU*.37+vP.y*.11);
 #ifdef SMES
 vec2 v=vU*uSc2;vec4 nt2=texture2D(tN2,v);vec3 d=pow(texture2D(tC2,v).rgb,vec3(2.2))*uTn2;float m=fbm(vU*uMk.x+uMk.w)+(dot(c,vec3(.33))-dot(d,vec3(.33)))*.35;m+=(uVy.x-vP.y)*uVy.y;m=smoothstep(uMk.y-uMk.z,uMk.y+uMk.z,m);
 c=mix(c,d,m);nx=mix(nx,nt2.rg*2.-1.,m);ro=mix(ro,nt2.b,m);float kr=m*(1.-m)*4.;c*=1.-.35*kr;
 #endif
 c*=.72+.56*ma;
 #ifdef PUK
 c*=puk;
 #endif
 if(uKop.x>0.){float k=smoothstep(uKop.y,uKop.z,vP.y+3.*(fbm(vU*.8+5.)-.5));c*=mix(vec3(1.),vec3(.16,.14,.14),k*uKop.x);}
 #ifdef LEP
 {vec2 w=vU;float px=max(fwidth(w.x),fwidth(w.y)),K=1.-smoothstep(.16,.6,px);float e=max(.012,px*.5);
 float h0=lepH(w),gx=(lepH(w+vec2(e,0.))-lepH(w-vec2(e,0.)))/(2.*e),gy=(lepH(w+vec2(0.,e))-lepH(w-vec2(0.,e)))/(2.*e);
 nx-=clamp(vec2(gx,gy),-2.5,2.5)*.62*K/uNs;c*=mix(.86,mix(.34,1.08,smoothstep(.0,.85,h0)),K);}
 #endif
 vec3 dp1=dFdx(vP),dp2=dFdy(vP);vec2 d1=dFdx(vU),d2=dFdy(vU);vec3 p1=cross(dp2,N),p2=cross(N,dp1);vec3 TT=p1*d1.x+p2*d2.x,BB=p1*d1.y+p2*d2.y;float iv=inversesqrt(max(max(dot(TT,TT),dot(BB,BB)),1e-20));
 vec3 n=normalize(N+(TT*nx.x+BB*nx.y)*iv*uNs);
 vec3 L=normalize(mix(normalize(uZv.xyz-vP),uGr.xyz,uGr.w));float sd=clamp(1.+1.5*(dot(n,L)-dot(N,L)),.12,2.6);
 vec3 E=lm();
 #ifdef CEP
 {float ax=abs(vP.x);vec3 q=vec3(ax-2.5,vP.y-2.7,vP.z+11.1);float s1=exp(-dot(q,q)*.55),niz=smoothstep(4.6,3.2,vP.y);
 vec3 t=mix(vec3(.6,.4,1.1),vec3(1.5,.72,.26),niz*smoothstep(2.6,4.,ax-.25*(vP.z+10.9)));float l=dot(E,vec3(.35,.5,.15));E=mix(E,t*l*1.35,.82);E=mix(E,vec3(.03,.5,1.6)*(l*1.2+.12),s1*.95);}
 #endif
 #ifdef SENO
 {float l=dot(E,vec3(.4,.45,.15));E=mix(vec3(1.25,.86,.42)*l*1.1,E,.03);c=mix(c,vec3(1.3,.93,.46)*dot(c,vec3(.33)),.85);}
 #endif
 #ifdef KIRP
 {float st=smoothstep(7.7,7.95,abs(vP.x));float l=dot(E,vec3(.35,.45,.2));c=mix(c,vec3(dot(c,vec3(.4,.45,.15))),.55*st);E=mix(E,vec3(.32,.62,1.75)*l*.8,.75*st);}
 #endif
 vec3 o=c*E*sd;
 #ifdef PUK
 {float l=dot(E,vec3(.3,.6,.1));E=max(mix(vec3(1.2,.88,.5)*l,E,.15),vec3(.1,.075,.04))*.8;o=c*E*mix(1.,sd,.3);}
 #endif
 #ifdef DOM
 if(abs(N.y)<.5){float ax=abs(N.x)>.5?vP.z:vP.x,h=vP.y;float pz=fbm(vec2(ax*.33,h*.24)+N.x*9.),pot=fbm(vec2(ax*2.7,h*.15+4.)),mel=shum(vec2(ax,h)*9.)*.5+shum(vec2(ax,h)*23.)*.5;
  o*=.66+.68*pz;o*=1.-.36*smoothstep(.48,.76,pot);o*=.9+.2*mel;o=mix(o,o*vec3(.6,.64,.72),(1.-smoothstep(.2,2.8,h+pz*1.6))*.75);}
 #endif
 #ifdef STN
 if(abs(N.y)<.5){float ax=abs(N.x)>.5?vP.z:vP.x;vec2 st=floor(vec2(ax/.52,vP.y/.74));float a=h2(st+3.),b=h2(st+17.);
  vec3 Ns=normalize(N+vec3((a-.5)*.16,(b-.35)*.22,(a-.5)*.16)),Rs=reflect(-V,Ns);float fr=.13+.87*pow(1.-max(0.,dot(Ns,V)),4.);
  vec3 nb=uDym.rgb*(.55+1.5*max(Rs.y,0.))*(.6+.8*fbm(Rs.xy*3.+st*.13));o=o*(.5+.9*b)+nb*fr*(.55+.9*a);}
 #endif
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
  for(int i=0;i<9;i++){vec3 lp=i==0?vec3(-6.2,3.6,9.):i==1?vec3(6.2,3.6,9.):i==2?vec3(-19.,3.6,17.3):i==3?vec3(15.,3.6,17.3):i==4?vec3(0.,2.2,4.9):i==5?vec3(-2.8,3.4,4.8):i==6?vec3(2.8,3.4,4.8):i==7?vec3(-7.35,2.5,0.):vec3(7.35,2.5,0.);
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
}`,K={},b=new t.DataTexture(new Uint8Array([255,255,255,255]),1,1);b.needsUpdate=!0;const P=new t.DataTexture(new Uint8Array([128,128,200,255]),1,1);P.needsUpdate=!0;export const baza=new URL("../",import.meta.url).href;export async function kart(e,v=!0){return K[e]??=(async()=>{const n=await fetch(baza+e);if(!n.ok)throw Error(e+" "+n.status);const r=await createImageBitmap(await n.blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none",imageOrientation:"flipY"}),o=new t.Texture(r);return o.flipY=!1,o.needsUpdate=!0,v?(o.wrapS=o.wrapT=t.RepeatWrapping,o.anisotropy=8):(o.generateMipmaps=!1,o.minFilter=t.LinearFilter),o})()}async function B(e){const n=(await fetch(baza+e)).body.pipeThrough(new DecompressionStream("gzip"));return new Response(n).arrayBuffer()}function M(e,v){const n=new t.BufferGeometry,{nv:r,ni:o,mn:c,sz:i,um:a,us:l,off:m,o0:d}=v,s=(f,S)=>{const[E,h]=m[f],T=new S(e,d+E,r*h),A=new S(r*h);for(let y=0;y<h;y++){let U=0;for(let w=0;w<r;w++)U+=T[y*r+w],A[w*h+y]=U}return A},x=s("p",Uint16Array),u=new Float32Array(r*3);for(let f=0;f<r*3;f++)u[f]=c[f%3]+x[f]/65535*i[f%3];const k=s("u",Uint16Array),p=new Float32Array(r*2);for(let f=0;f<r*2;f++)p[f]=a[f%2]+k[f]/65535*l[f%2];n.setAttribute("position",new t.BufferAttribute(u,3)),n.setAttribute("normal",new t.BufferAttribute(s("n",Int8Array),4,!0)),n.setAttribute("uv",new t.BufferAttribute(p,2)),n.setAttribute("uv1",new t.BufferAttribute(s("l",Uint16Array),2,!0));const g=new Int32Array(e,d+m.i[0],o),z=new Uint32Array(o);let N=0;for(let f=0;f<o;f++)N+=g[f],z[f]=N;return n.setIndex(new t.BufferAttribute(z,1)),n}export async function mater(e,v,n){const r={...obsh,tC:{value:b},tN:{value:P},tL:{value:v||b},tC2:{value:b},tN2:{value:P},uLR:{value:n||1},uSm:{value:e.sm??1},uGl:{value:e.gl??.5},uNs:{value:e.ns??1},uSc:{value:new t.Vector2(e.sc??.5,e.sc??.5)},uSc2:{value:new t.Vector2(e.sc2??.5,e.sc2??.5)},uTn:{value:new t.Vector3(...e.tn||[1,1,1])},uTn2:{value:new t.Vector3(...e.tn2||[1,1,1])},uMk:{value:new t.Vector4(...e.mk||[1,.5,.05,0])},uGr:{value:new t.Vector4(...e.gr||[0,1,0,0])},uVy:{value:new t.Vector2(...e.vy||[0,0])},uKop:{value:new t.Vector4(...e.kop||[0,0,0,0])}},o={};e.sv&&(o.SVET=1),e.tkan&&(o.TKAN=1),e.t2&&(o.SMES=1),e.meh&&(o.MEH=1),e.blik&&(o.BLIK=1),e.bahr&&(o.BAHR=1),e.puk&&(o.PUK=1),e.seno&&(o.SENO=1),e.kirp&&(o.KIRP=1),e.kan&&(o.KAN=1),e.ul&&(o.UL=1),e.dom&&(o.DOM=1),e.stn&&(o.STN=1),e.lep&&(o.LEP=1),e.cer&&(o.CER=1),e.sneg&&(o.SNEGM=1),e.vetka&&(o.VETKA=1),e.shar&&(o.SHAR=1),e.cep&&(o.CEP=1);const c=[];return e.tc&&c.push(kart(`t/${e.tc}_c.webp`).then(i=>r.tC.value=i)),e.t&&c.push(kart(`t/${e.t}_c.webp`).then(i=>r.tC.value=i),kart(`t/${e.t}_n.webp`).then(i=>r.tN.value=i)),e.t2&&c.push(kart(`t/${e.t2}_c.webp`).then(i=>r.tC2.value=i),kart(`t/${e.t2}_n.webp`).then(i=>r.tN2.value=i)),await Promise.all(c),new t.ShaderMaterial({uniforms:r,vertexShader:V,fragmentShader:q,defines:o,side:e.dv?t.DoubleSide:t.FrontSide})}export const uPx={value:800};export function ogni(e){const v=e.length,n=new Float32Array(v*3),r=new Float32Array(v*4);e.forEach((a,l)=>{n.set([a[0],a[2],-a[1]],l*3),r.set([a[4]*a[7],a[5]*a[7],a[6]*a[7],a[3]],l*4)});const o=new t.BufferGeometry;o.setAttribute("position",new t.BufferAttribute(n,3)),o.setAttribute("cv",new t.BufferAttribute(r,4));const c=new t.ShaderMaterial({uniforms:{uPx,uT:obsh.uT,uEksp:obsh.uEksp},transparent:!0,depthWrite:!1,blending:t.AdditiveBlending,vertexShader:"attribute vec4 cv;uniform float uPx,uT;varying vec3 c;varying float s;void main(){vec4 p=modelViewMatrix*vec4(position,1.);float d=-p.z;p.xyz*=1.-min(.5,cv.w*.6/max(d,.1));gl_Position=projectionMatrix*p;float px=uPx*projectionMatrix[1][1]*cv.w/max(d,.2);float mal=max(px,3.);c=cv.rgb*(px*px)/(mal*mal)*(.93+.07*sin(uT*2.1+position.x*9.+position.y*5.));s=mal;gl_PointSize=min(mal,400.);}",fragmentShader:"uniform float uEksp;varying vec3 c;varying float s;void main(){vec2 q=gl_PointCoord*2.-1.;float r=length(q);if(r>1.)discard;float a=exp(-r*r*5.)*.35+exp(-r*r*90.)*2.2;a*=1.-r;gl_FragColor=vec4(c*a*uEksp,0.);}"}),i=new t.Points(o,c);return i.frustumCulled=!1,i.renderOrder=5,i}export async function zona(e,v){const[n,r]=await Promise.all([B(`d/${e}.bin`),fetch(baza+`d/${e}.json`).then(a=>a.json())]),o=new Uint32Array(n,0,1)[0],c=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,o))),i=new t.Group;if(c._ogni&&c._ogni.length){const a=ogni(c._ogni);v._ognivid&&(a.material.premultipliedAlpha=!0),i.add(a)}for(const a in c){if(a[0]=="_")continue;const l=c[a];l.o0=4+o;const m=M(n,l),d=await kart(`d/${e}_${a}.webp`,!1),s=await Promise.all(l.gr.map(([u])=>(v[u]||console.warn("нет материала",u),mater(v[u]||{tn:[.5,.1,.5]},d,r[a]))));l.gr.forEach(([u,k,p],g)=>m.addGroup(k,p,g));const x=new t.Mesh(m,s);x.matrixAutoUpdate=!1,x.name=a,i.add(x)}return i}
