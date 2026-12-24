import{kart as T}from"./mir.js";const L=-16,N=2,O=32,R=34,w=40;function _(){const b=document.createElement("canvas");b.width=O*w,b.height=R*w;const l=b.getContext("2d");l.fillStyle="#000",l.fillRect(0,0,b.width,b.height),l.globalCompositeOperation="lighten";let k=20231;const x=()=>(k=k*16807%2147483647)/2147483647,o=(e,a)=>e+(a-e)*x(),m=e=>(e-L)*w,q=e=>(e-N)*w,c=e=>`rgb(${e*255|0},0,0)`,y=e=>`rgb(0,${e*255|0},0)`,f=(e,a,n)=>{l.strokeStyle=n,l.lineWidth=a*w,l.lineCap="round",l.lineJoin="round",l.beginPath(),e.forEach(([t,i],r)=>r?l.lineTo(m(t),q(i)):l.moveTo(m(t),q(i))),l.stroke()},D=(e,a,n,t,i,r)=>{l.fillStyle=r,l.beginPath(),l.ellipse(m(e),q(a),n*w,t*w,i,0,Math.PI*2),l.fill()},E=(e,a)=>{const n=[];for(let t=-16;t<=16.01;t+=.35)n.push([t,e(t)+.07*Math.sin(t*2.3+e(0))*Math.sin(t*.9)+o(-.06,.06)]);for(let t=0;t<n.length-1;t++){const[i,r]=n[t],[S,h]=n[t+1],s=a*(.6+.4*Math.sin(i*.83+r*2.1)*Math.sin(i*.31+r))*o(.82,1.1),d=o(.85,1.2),u=[n[t],n[t+1]];for(const g of[-1,1])x()<.75&&f(u.map(([P,z])=>[P,z+g*(.38*d+o(-.05,.05))]),o(.07,.15),y(.55*s));f(u,.8*d,c(.14*s)),f(u,.64*d,c(.27*s)),f(u,.48*d,c(.4*s)),f(u,.3*d,c(.5*s));for(let g=0;g<4;g++){const P=(g+.3)/4,z=i+(S-i)*P,H=r+(h-r)*P+o(-.04,.04);x()<.8&&f([[z-.03,H-.08*d],[z+.025,H],[z-.03,H+.08*d]],.035,c(.85*s))}}};for(const e of[23.2,25.1,27.5,29.2])E(a=>e-.12*Math.sin(.23*a)-.05*Math.sin(1.7*a),e<24||e>28?.8:1);E(e=>21.4+.55*Math.sin(e*.17+2)+.05*Math.sin(e*1.3),.55),E(e=>26.3+.9*Math.sin(e*.13+.5)+.06*Math.sin(e*1.1),.5);for(let e=0;e<2600;e++){const a=o(-16,16),n=o(18.6,33.4),t=o(.02,.065);D(a,n,t*o(1,1.7),t,o(0,3),x()<.6?y(o(.3,.8)):c(o(.25,.55)))}const p=e=>.28*Math.sin(-e*.33+1)*Math.max(0,Math.min(1,(e-5)/4)),M=[];for(let e=4.9;e<=18.3;e+=.3)M.push([p(e),e]);M.push([-.1,20],[.05,24],[.2,28],[.15,31],[.3,34]),f(M,1.9,c(.16)),f(M,1.45,c(.26)),f(M,1,c(.33));const C=(e,a,n,t)=>{const i=Math.cos(n),r=Math.sin(n),S=(h,s=0)=>[e+i*h-r*s,a+r*h+i*s];D(...S(0),.21,.125,n,y(.45*t));for(const[h,s]of[[1.2,.42],[1,.72],[.78,.95]])D(...S(.045),.105*h,.068*h,n,c(s*t)),D(...S(-.1),.062*h,.054*h,n,c(s*t))},v=(e,a,n,t,i=1,r=.66,S=.13)=>{const h=Math.hypot(n-e,t-a),s=h/r|0,d=Math.atan2(t-a,n-e);for(let u=0;u<s;u++){const g=(u+.5)/s,P=S*(u%2?1:-1),z=Math.sin(g*7+e)*.14;C(e+(n-e)*g-Math.sin(d)*(P+z)+o(-.04,.04),a+(t-a)*g+Math.cos(d)*(P+z)+o(-.04,.04),d+o(-.13,.13),i*o(.8,1))}};v(.3,33.8,-.15,18.4),v(-.45,18.6,-.05,33.5,.85,.72),v(-.15,18,.1,5.3),v(.45,6,.5,17,.9,.7),v(2.4,33.6,6.4,18.4,.9),v(-7,18.6,-2.8,33.5,.75,.7),v(-.7,7,-2.9,5.5),v(.8,12,3.6,10.2),v(-1.2,15,-8,17),v(2.3,17.6,9,7),v(-15.5,35.6,15.5,35.1,.9),v(-13,19.3,13,19.8,.7,.7);for(let e=0;e<150;e++){const a=o(5.2,18);C(p(a)+o(-.6,.6),a,(x()<.5?1:-1)*Math.PI/2+o(-.3,.3),o(.4,.75))}return b}const I=`
 float vne=(abs(vP.x)<5.3&&vP.z<4.98&&vP.y<4.5)?0.:1.;
 vec2 p=vP.xz;float rast=length(cameraPosition-vP);
 float blizh=1.-smoothstep(7.,22.,rast),daleko=1.-smoothstep(14.,40.,rast);
 // карта вмятин
 vec2 tu=(p-vec2(-16.,2.))/vec2(32.,34.);float vk=step(0.,tu.x)*step(tu.x,1.)*step(0.,tu.y)*step(tu.y,1.);
 vec2 sl=texture2D(tSled,tu).rg*vk;
 const float e=.035;vec2 du=vec2(e/32.,0.),dv=vec2(0.,e/34.);
 #define HS(q) (dot(texture2D(tSled,q).rg,vec2(-.085,.036)))
 vec2 grad=vec2(HS(tu+du)-HS(tu-du),HS(tu+dv)-HS(tu-dv))/(2.*e)*vk;
 // комковатость снега
 vec2 q=p*3.3;grad+=vec2(shum(q+vec2(.25,0.))-shum(q-vec2(.25,0.)),shum(q+vec2(0.,.25))-shum(q-vec2(0.,.25)))*.22*daleko;
 q=p*13.;grad+=vec2(shum(q+vec2(.3,0.))-shum(q-vec2(.3,0.)),shum(q+vec2(0.,.3))-shum(q-vec2(0.,.3)))*.26*blizh;
 vec3 n2=normalize(n-vec3(grad.x,0.,grad.y));
 float doroga=smoothstep(17.85,18.25,p.y)*(1.-smoothstep(33.75,34.15,p.y));
 // где лежит снег
 float tol=vP.y+.06*doroga;
 float yamka=sl.r;
 float cov=tol*6.+(fbm(p*.45)-.5)*2.1+(fbm(p*2.2+7.)-.5)*.75+(shum(p*9.)-.5)*.2-yamka*(.5+.5*doroga);
 float prog=mix(1.42,.2,smoothstep(.1,.75,uSneg))-smoothstep(.8,1.,uSneg)*4.;
 float sneg=smoothstep(prog-.16,prog+.16,cov);
 float kasha=smoothstep(prog-.75,prog+.05,cov)*(1.-sneg);
 // снег
 float sd2=clamp(1.+2.3*(dot(n2,L)-dot(N,L)),.42,1.85);
 vec3 bel=c*E*sd2;
 bel*=1.-.3*yamka;bel=mix(bel,bel*vec3(.86,.9,1.),yamka);
 bel*=1.-doroga*(.05+yamka*.24);
 bel=mix(bel,bel*vec3(.9,.86,.8),doroga*yamka*.6);
 bel*=.9+.2*fbm(p*1.1+vec2(3.,9.));
 // фонари: тёплые пятна, в них виден рельеф
 vec3 lamp4=vec3(0.);
 for(int i=0;i<4;i++){vec3 lp=i==0?vec3(-6.2,3.4,9.):i==1?vec3(6.2,3.4,9.):i==2?vec3(-19.,3.4,17.3):vec3(15.,3.4,17.3);
  vec3 d=lp-vP;float r2=dot(d.xz,d.xz);lamp4+=uS2*max(0.,dot(n2,normalize(d)))*exp(-r2/22.);}
 {float dz=max(0.,vP.z-4.4);lamp4+=uS2*1.6*exp(-pow(vP.x/(1.+.24*dz),2.))*exp(-dz/3.6)*step(4.4,vP.z);} // свет из открытой двери
 bel+=c*lamp4*.16;
 // искры
 vec2 kl=floor(p*55.);float r=h2(kl);
 if(r>.987){float faza=fract(r*173.+dot(V.xz,vec2(9.,13.)));bel+=(E*.55+lamp4*.25+uDym.rgb*.6)*step(.72,faza)*blizh*1.6;}
 // под снегом булыжник
 float mok=clamp(uMokro+(1.-uSneg*.55)*.55,0.,1.);
 vec4 nt=texture2D(tN2,p*.55);vec2 nk=nt.xy*2.-1.;
 vec3 rovno=normalize(mix(N,vec3(0.,1.,0.),.75));
 vec3 nb=normalize(rovno+vec3(nk.x,0.,-nk.y)*.9);
 vec3 kam=pow(texture2D(tC2,p*.55).rgb,vec3(2.2))*vec3(.80,.91,1.32);
 kam*=.78+.44*fbm(p*.7+11.);
 kam*=E*clamp(1.+1.4*(dot(nb,L)-dot(N,L)),.45,1.6)*(1.-.42*mok);
 kam+=kam*lamp4*.2;
 vec3 slyakot=mix(kam,c*E*vec3(.5,.52,.55),.55+.3*(shum(p*17.)-.5));
 vec3 zem=mix(kam,slyakot,kasha*kasha);
 o=mix(zem,bel,sneg);
 // вода: лужи в низинах и колеях, мягкие края
 float nizina=fbm(p*vec2(.75,.27)+3.)+(fbm(p*vec2(2.1,1.1)+11.)-.5)*.3+yamka*.07*doroga-tol*.6;
 float luzha=smoothstep(.51,.64,nizina)*(1.-sneg)*smoothstep(.15,.9,uMokro);
 float blesk=(1.-sneg)*mok*(1.-kasha*.7);
 if(blesk>0.||luzha>0.){
  vec3 wn=normalize(mix(nb,vec3(0.,1.,0.),.55+.45*luzha));
  wn.xz+=(vec2(shum(p*5.+uT*1.6),shum(p.yx*5.-uT*1.8))-.5)*mix(.09,.05,luzha)+(vec2(shum(p*14.+uT*3.),shum(p.yx*13.-uT*3.))-.5)*.03;wn=normalize(wn);
  vec3 R=reflect(-V,wn);float fr=.025+.975*pow(1.-max(0.,dot(wn,V)),5.);
  vec3 ot=uDym.rgb*(1.+.9*max(R.y,0.));
  for(int i=0;i<9;i++){vec3 lp=i==0?vec3(-6.2,3.6,9.):i==1?vec3(6.2,3.6,9.):i==2?vec3(-19.,3.6,17.3):i==3?vec3(15.,3.6,17.3):i==4?vec3(0.,2.2,4.9):i==5?vec3(-2.8,3.4,4.8):i==6?vec3(2.8,3.4,4.8):i==7?vec3(-7.35,2.5,0.):vec3(7.35,2.5,0.);
   vec3 dd=R-normalize(lp-vP);ot+=uS2*(i<5?.36:.15)*exp(-(dot(dd.xz,dd.xz)/.006+dd.y*dd.y/.09));}
  o=mix(o,ot,clamp(fr*(luzha*2.+blesk*.45)+luzha*.08,0.,.72));
  o*=1.-.3*luzha*(1.-fr);
 }
 o*=mix(1.,.55,1.-vne);
`;export async function zemlya({T:b,s:l}){let k=null;if(l.traverse(p=>{p.isMesh&&p.name==="sneg"&&Array.isArray(p.material)&&(k=p)}),!k)return;const x=k.material.findIndex(p=>p.uniforms.uGl.value===.123);if(x<0)return;const o=k.material[x];let m=o.fragmentShader;const q=m.indexOf(" float vne="),c=m.indexOf(" #ifdef MEH");if(q<0||c<0){console.warn("земля: шейдер изменился");return}m=m.slice(0,q)+I+`
 }
 #endif
`+m.slice(c),m=m.replace("if(fbm(vP.xz*1.3+vP.y*.7)<1.-uSneg*1.6)discard;","");const y=new b.CanvasTexture(_());y.flipY=!1,y.anisotropy=8;const[f,D]=await Promise.all([T("t/cobblestone_square_c.webp"),T("t/cobblestone_square_n.webp")]),E=new b.ShaderMaterial({uniforms:{...o.uniforms,tSled:{value:y},tC2:{value:f},tN2:{value:D}},vertexShader:o.vertexShader,fragmentShader:`uniform sampler2D tSled;
`+m,defines:o.defines,side:o.side});k.material=k.material.map((p,M)=>M===x?E:p)}
