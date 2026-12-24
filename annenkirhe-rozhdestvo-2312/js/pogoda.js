const T=["sneg","dozhd","yasno"],U=["den","vecher","noch"],R={den:{s0:[.66,.78,1],s1:[1.7,1.45,1.1],s2:[.1,.07,.04],verh:[.16,.32,.66],niz:[.62,.7,.82],zarya:[.75,.72,.7],dym:[.52,.6,.72,.0026],eksp:1,okno:[.055,.11,.3],ogni:0,zv:0,luna:0},vecher:{s0:[.17,.28,.66],s1:[.34,.17,.13],s2:[3.3,1.9,.82],verh:[.012,.03,.105],niz:[.09,.135,.3],zarya:[.36,.17,.17],dym:[.055,.085,.19,.0058],eksp:1.18,okno:[1,1,1],ogni:1,zv:.35,luna:1},noch:{s0:[.032,.055,.145],s1:[.07,.105,.23],s2:[3.6,2,.78],verh:[.0011,.0023,.0095],niz:[.0095,.0155,.042],zarya:[.04,.025,.024],dym:[.008,.013,.031,.0058],eksp:1.3,okno:[.82,.82,.82],ogni:1.5,zv:1,luna:1}},z=(o,i)=>o.map((t,s)=>t*(Array.isArray(i)?i[s]:i)),K=(o,i,t)=>Array.isArray(o)?o.map((s,u)=>s+(i[u]-s)*t):o+(i-o)*t;function H(o,i){const t=R[i]||R.vecher,s={...t,obl:.28,sneg:.75,mok:0,hl:0,dzh:0},u=(n,c,p)=>{const l=(n[0]*.3+n[1]*.55+n[2]*.15)*p;return K(z(n,p),[l*.93,l,l*1.1],c)};return o==="sneg"&&Object.assign(s,{obl:.72,sneg:1,hl:1,luna:t.luna*.35,zv:t.zv*.2,s1:z(t.s1,.3),s0:z(t.s0,1.18),verh:u(t.verh,.25,1.25),niz:u(t.niz,.2,1.2),dym:[...u(t.dym.slice(0,3),.2,1.15),t.dym[3]*1.55]}),o==="dozhd"&&Object.assign(s,{obl:.95,sneg:.1,mok:1,dzh:1,luna:0,zv:0,s1:z(t.s1,.12),s0:u(t.s0,.45,.82),verh:u(t.verh,.6,.9),niz:u(t.niz,.55,.85),zarya:u(t.zarya,.7,.6),dym:[...u(t.dym.slice(0,3),.5,.85),t.dym[3]*1.6],eksp:t.eksp*.98,s2:z(t.s2,i==="den"?2.5:1),ogni:t.ogni*.9}),s}const G="vec3 ton(vec3 x){x*=uEk;const mat3 A=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=A*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081);x=clamp(B*x,0.,1.);return mix(12.92*x,1.055*pow(x,vec3(1./2.4))-.055,step(.0031308,x));}",Y=`uniform vec3 uVerh,uNiz,uZarya;uniform float uObl,uZv,uLuna,uEk,uT;varying vec3 d;
${G}
float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(vec3(i,1.)),h(vec3(i+vec2(1,0),1.)),f.x),mix(h(vec3(i+vec2(0,1),1.)),h(vec3(i+vec2(1,1),1.)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n2(p);p=p*2.07+vec2(5.3,1.7);a*=.5;}return s;}
void main(){vec3 v=normalize(d);float y=max(v.y,0.);
 vec3 c=mix(uNiz,uVerh,pow(smoothstep(0.,.75,y),.62));
 float zap=pow(max(0.,dot(normalize(v.xz+vec2(1e-4)),normalize(vec2(-.8,-.6))))*.5+.5,2.);
 c+=uZarya*exp(-y*9.)*(.35+.65*zap)*(1.-uObl*.5);
 if(uZv>0.){vec3 q=v*190.;vec3 i=floor(q);float r=h(i);if(r>.982){vec3 o=vec3(h(i+1.),h(i+2.),h(i+3.))*.5+.25;float z=smoothstep(.34,.0,length(fract(q)-o));c+=vec3(.8,.86,1.)*z*uZv*(.25+1.6*h(i+7.))*(.75+.25*sin(uT*(1.+r*3.)+r*90.))*smoothstep(.04,.3,y);}}
 vec3 L=normalize(vec3(.34,.44,-.80));float ml=dot(v,L);
 vec2 p=v.xz/(y+.16)*1.25+vec2(uT*.006,uT*.0022);float o=fb(p+fb(p*1.9)*.6);
 float k=smoothstep(.98-uObl,1.25-uObl*.62,o+.12)*smoothstep(-.02,.12,y)*min(1.,uObl*1.5);
 vec3 ob=mix(uNiz*1.15+uZarya*.3,uVerh*1.9+uNiz*.35,smoothstep(.0,.55,y))*(.62+.95*fb(p*2.3+9.));ob+=vec3(.16,.19,.28)*uLuna*pow(max(ml,0.),12.)*(1.-o)*1.4;
 c=mix(c,ob,k*.92);
 if(uLuna>0.&&ml>0.){ // луна: круглый мягкий диск за облаками и ореол
  float a=length(cross(v,L)),lu=sqrt(uLuna),tu=k*.75+uObl*.25;
  vec3 t1=normalize(cross(L,vec3(0,1,0))),t2=cross(t1,L);vec2 m=vec2(dot(v,t1),dot(v,t2))/.015;
  float disk=smoothstep(1.+tu*.55,1.-.12-tu*.6,a/.015)*(.74+.34*fb(m*2.1+4.));
  c+=vec3(1.25,1.18,1.0)*disk*uLuna*lu*(1.-.78*tu);
  c+=vec3(.36,.43,.62)*lu*(exp(-a*a/.0016)*.2+exp(-a/.11)*.075)*(.7+.6*o);}
 if(v.y<0.)c=mix(uNiz*.7,uNiz,exp(v.y*12.));
 gl_FragColor=vec4(ton(c)+(h(vec3(gl_FragCoord.xy,uT))-.5)/200.,1.);}`,$=`attribute vec4 sd;uniform float uT,uPx,uDozhd,uK;uniform vec3 uC,uS2,uCvet;varying vec3 cv;varying float al,bl;
void main(){const vec3 R=vec3(34.,17.,34.);vec3 p=sd.xyz*R;float g=sd.w;
 if(uDozhd>.5){p.y-=uT*(9.+g*3.5);p.x+=uT*1.3;}
 else{p.y-=uT*(.42+g*g*.55);p.x+=sin(uT*(.35+g*.5)+g*41.)*.55+uT*.16;p.z+=cos(uT*(.3+g*.4)+g*23.)*.45;}
 vec3 w;w.xz=mod(p.xz-uC.xz,R.xz)-R.xz*.5+uC.xz;w.y=mod(p.y,R.y);
 float py=-w.z;bool vnutri=py>-.1||(py>-5.15&&abs(w.x)<5.45&&w.y<12.6);
 vec4 q=viewMatrix*vec4(w,1.);gl_Position=projectionMatrix*q;float d=-q.z;
 if(vnutri||d<.25||sd.w>uK){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;return;}
 float r=uDozhd>.5?.34+g*.16:.016+.04*pow(fract(g*7.31),3.);
 float px=uPx*projectionMatrix[1][1]*r/d;float m=max(px,uDozhd>.5?5.:1.8);gl_PointSize=min(m,uDozhd>.5?220.:46.);
 bl=uDozhd>.5?0.:smoothstep(9.,34.,px);
 al=(uDozhd>.5?.30:.88)*min(1.,px*px/(m*m)+.25)*mix(1.,.42,bl)*smoothstep(.25,1.4,d)*(1.-smoothstep(17.,26.,d));
 float t=0.;vec3 L[5]=vec3[](vec3(-6.2,3.6,9.),vec3(6.2,3.6,9.),vec3(0.,2.,5.3),vec3(-14.5,3.6,17.3),vec3(15.,3.6,17.3));
 for(int i=0;i<5;i++){vec3 a=w-L[i];t+=1./(1.+dot(a,a)*.55);}
 cv=uCvet+uS2*t*.34;}`,I=`uniform float uDozhd,uEk,uVid;varying vec3 cv;varying float al,bl;
${G}
void main(){vec2 q=gl_PointCoord-.5;float a;
 if(uDozhd>.5){float x=q.x+q.y*.13;a=smoothstep(.035,.0,abs(x))*smoothstep(.5,.15,abs(q.y));}
 else{float r=length(q)*2.;a=smoothstep(1.,mix(.25,.7,bl),r);}
 a*=al*uVid;if(a<.01)discard;gl_FragColor=vec4(ton(cv),a);}`;let D=null;export function znach(){return D?D.znach():null}export function pogoda({T:o,s:i,c:t,r:s,obsh:u}){const n={uVerh:{value:new o.Vector3},uNiz:{value:new o.Vector3},uZarya:{value:new o.Vector3},uObl:{value:0},uZv:{value:0},uLuna:{value:0},uEk:{value:1},uT:{value:3.7}},c=new o.Mesh(new o.SphereGeometry(1,32,20),new o.ShaderMaterial({uniforms:n,side:o.BackSide,depthWrite:!1,fragmentShader:Y,vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}"}));c.frustumCulled=!1,c.renderOrder=-1,c.name="ul_nebo",i.add(c);const p=new o.Vector2,l=new o.Vector3,W={value:1};function P(e,a,g){let m=g;const V=()=>(m=m*16807%2147483647)/2147483647,h=new o.BufferGeometry,b=new Float32Array(e*3),j=new Float32Array(e*4);for(let k=0;k<e*4;k++)j[k]=V();h.setAttribute("position",new o.BufferAttribute(b,3)),h.setAttribute("sd",new o.BufferAttribute(j,4));const L=new o.ShaderMaterial({uniforms:{uT:n.uT,uEk:n.uEk,uVid:W,uS2:u.uS2,uPx:{value:800},uDozhd:{value:a},uK:{value:0},uC:{value:new o.Vector3},uCvet:{value:new o.Vector3(.5,.55,.65)}},vertexShader:$,fragmentShader:I,transparent:!0,depthWrite:!1}),w=new o.Points(h,L);return w.frustumCulled=!1,w.renderOrder=8,w.onBeforeRender=(k,J,F)=>{k.getDrawingBufferSize(p),L.uniforms.uPx.value=p.y*.5,F.getWorldDirection(l),l.y=0,l.normalize(),L.uniforms.uC.value.copy(F.position).addScaledVector(l,12)},i.add(w),w}const S=P(6e3,0,12345),C=P(5200,1,54321);let x=null,v=1,_=2.5,y=null,f=!0,r={vid:"sneg",chas:"vecher"};const q=new o.Vector4(.05,.08,.18,.006);let M=1.15,N={value:1};const d=(e,a)=>e.set(a[0],a[1],a[2]),O=(e,a)=>e.setRGB(a[0],a[1],a[2]);let B=!1;function Z(){B||i.traverse(e=>{if(e.isMesh&&e.name==="gorod"&&e.parent)for(const a of e.parent.children)a.isPoints&&a.geometry.attributes.cv&&(a.material.uniforms.uEksp=N,B=!0)})}function E(e){y=e,O(u.uS0.value,e.s0),O(u.uS1.value,e.s1),O(u.uS2.value,e.s2),u.uSneg.value=e.sneg,u.uMokro.value=e.mok,d(u.uUlOk.value,e.okno),d(n.uVerh.value,e.verh),d(n.uNiz.value,e.niz),d(n.uZarya.value,e.zarya),n.uObl.value=e.obl,n.uZv.value=e.zv,n.uLuna.value=e.luna,n.uEk.value=e.eksp,q.set(...e.dym),M=e.eksp,N.value=e.ogni*e.eksp,S.material.uniforms.uK.value=e.hl,C.material.uniforms.uK.value=e.dzh,S.visible=f&&e.hl>.001,C.visible=f&&e.dzh>.001;const a=[e.niz[0]*1.6+e.s0[0]*.55+e.s1[0]*.15,e.niz[1]*1.6+e.s0[1]*.55+e.s1[1]*.15,e.niz[2]*1.6+e.s0[2]*.55+e.s1[2]*.15];d(S.material.uniforms.uCvet.value,a),d(C.material.uniforms.uCvet.value,z(a,1.15))}const A={postav({vid:e,chas:a}={},g=2.5){r={vid:T.includes(e)?e:r.vid,chas:U.includes(a)?a:r.chas};const m=H(r.vid,r.chas);return Z(),!y||g<=0?(x=null,v=1,E(m)):(x=y,v=0,_=g),{...r}},tik(e,a,g){if(n.uT.value=e,u.uT.value=e,Z(),x){v=Math.min(1,v+a/_);const m=v*v*(3-2*v),V=H(r.vid,r.chas),h={};for(const b in V)h[b]=K(x[b],V[b],m);E(h),v>=1&&(x=null)}},vidno(e){f=!!e,c.visible=f,S.visible=f&&y.hl>.001,C.visible=f&&y.dzh>.001},znach(){return{dym:q.clone(),eksp:M,zv:0}},get sejchas(){return{...r}}};return A.postav(r,0),D=A,A}
