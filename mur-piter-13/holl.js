var K=`
 uniform float musicTime,concert,pulse;
 float starDust(vec2 p){
  vec2 g=floor(p);
  float h=fract(sin(dot(g,vec2(127.1,311.7)))*4375.54);
  return (1.-smoothstep(.012,.06,length(fract(p)-vec2(h,.24+.5*h))))*step(.64,h);
 }
 vec3 picture(vec3 wall){
  float t=musicTime;
  vec2 p=vec2(wall.x+(wall.z+15.3)*.72,wall.y-3.+(wall.z+15.3)*.09);
  // \u041D\u0430 \u0442\u043E\u0440\u0446\u0435 \u0438 \u0434\u0432\u0443\u0445 \u043F\u0440\u043E\u0441\u0442\u0435\u043D\u043A\u0430\u0445 \u0434\u0432\u0438\u0436\u0435\u0442\u0441\u044F \u043E\u0434\u0438\u043D \u043F\u0430\u043D\u043E\u0440\u0430\u043C\u043D\u044B\u0439 \u0432\u0438\u0434 \u043D\u0430 \u0440\u0435\u043A\u0443.
  // \u0411\u0435\u043B\u0430\u044F \u043D\u043E\u0447\u044C \u043D\u0430\u0434 \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u043E\u0439. \u0421\u0432\u0435\u0442 \u0432 \u043E\u043A\u043D\u0430\u0445 \u043E\u0442\u0440\u0430\u0436\u0430\u0435\u0442\u0441\u044F \u0432 \u0440\u0435\u043A\u0435.
  float y=p.y+.92;
  float x=p.x+t*.21+step(y,0.)*.1*sin(y*44.+t*2.);
  float v=abs(y),h=.57+.5*fract(sin(floor(x)*36.2)*518.);
  h+=1.6*pow(max(0.,1.-abs(mod(x,7.)-3.5)*3.),4.);
  vec3 city=mix(vec3(1.,.36,.23),vec3(.12,.048,.36),smoothstep(.1,3.,v));
  float win=step(.54,fract(x*5.))*step(.67,fract(v*4.));
  if(v<h)city=vec3(.036,.02,.13)+vec3(1.75,.72,.2)*win*step(v,h-.17);
  if(y<0.)city*=.6+.26*sin(41.*y+t*3.);
  city+=vec3(1.,.66,.37)*starDust(p*1.3);
  return city*(.86+pulse*.37);
 }`;function Q(v,b,r){let f=b.o.zv,s=v.userData.projector,_=f.n,h=r.kl[1],w=["\u0420\u043E\u0436\u0434\u0435\u0441\u0442\u0432\u043E","\u0421\u043E\u0442\u0432\u043E\u0440\u0435\u043D\u0438\u0435","\u041F\u0440\u0438 \u0441\u0432\u0435\u0447\u0430\u0445","\u041C\u0443\u0437\u044B\u043A\u0430 \u0438\u0437 \u043A\u0438\u043D\u043E"],D=["\xAB\u0420\u043E\u0436\u0434\u0435\u0441\u0442\u0432\u043E\xBB \xB7 \u0412\u044B\u0441\u0442\u0430\u0432\u043A\u0430 2025 \u0433\u043E\u0434\u0430","\u0412\u044B\u0441\u0442\u0430\u0432\u043A\u0430 \xAB\u0421\u043E\u0442\u0432\u043E\u0440\u0435\u043D\u0438\u0435\xBB \xB7 \u041B\u0443\u043D\u0430 \u043D\u0430\u0434 \u043F\u0430\u0440\u0442\u0435\u0440\u043E\u043C","\u041A\u043E\u043D\u0446\u0435\u0440\u0442 \u043F\u0440\u0438 \u0441\u0432\u0435\u0447\u0430\u0445 \xB7 \u041E\u0440\u0433\u0430\u043D \u0443 \u0441\u0446\u0435\u043D\u044B","\u041A\u043E\u043D\u0446\u0435\u0440\u0442 \xAB\u041C\u0443\u0437\u044B\u043A\u0430 \u0438\u0437 \u043A\u0438\u043D\u043E\xBB \xB7 \u041F\u0440\u043E\u0435\u043A\u0446\u0438\u0438 \u043D\u0430 \u0441\u0442\u0435\u043D\u0430\u0445"],y=document.createElement("div"),m=document.createElement("div"),p=document.createElement("button"),C=document.createElement("div");y.id="events-annen",m.id="afisha",p.textContent="\u0410\u0444\u0438\u0448\u0430",p.setAttribute("aria-expanded","false"),C.setAttribute("role","status"),y.append(p,m,C),document.body.append(y);let A=document.createElement("style");A.textContent=`
 #events-annen{position:fixed;z-index:5;left:16px;top:12px;font:600 19px/1.16 Geologica,sans-serif}
 #events-annen button{border:none;border-radius:14px;background:#ffc400;color:#0b0838;min-height:52px;width:196px;font:inherit;cursor:pointer}
 #events-annen button:hover,#events-annen button[aria-pressed=true]{background:#ffde69}
 #afisha:not([hidden]){display:grid;gap:6px;margin-top:6px}
 #events-annen [role=status]{position:fixed;top:12px;left:50%;transform:translateX(-50%);max-width:55vw;color:#fff;padding:14px 18px;background:#0b0838e8;border-radius:14px;pointer-events:none}
 @media(max-width:780px){#events-annen{left:12px;font-size:18px}#events-annen button{width:206px}#events-annen [role=status]{position:static;transform:none;width:206px;max-width:56vw;padding:8px 10px}}
 `,y.append(A);let z=1,j=0,l=0,M=!0;function k(){m.hidden=!0,p.setAttribute("aria-expanded","false")}k(),p.onclick=()=>{if(!m.hidden)return k();m.hidden=!1,p.setAttribute("aria-expanded","true")};function o(n){k(),z=n,j=0,l=0;for(let i of m.children)i.setAttribute("aria-pressed",+i.dataset.scene===z);C.textContent=D[n],C.hidden=!1,p.hidden=innerWidth<=780,v.userData.smena(n,!0);let d=["kl2","kl1","kl4","kl3"][n];f.nastr("kl",[h.find(i=>i[0]===d),...h.filter(i=>i[0]!==d)])}return w.forEach((n,d)=>{let i=document.createElement("button");i.dataset.scene=d,i.textContent=n,i.onclick=()=>o(d),m.append(i)}),v.userData.room=n=>{M=n,y.hidden=n,k(),n||o(z)},v.userData.tick=n=>{M||(j+=n,j>4.8&&(C.hidden=!0,p.hidden=!1),b.o.tiho||(l+=n),s.musicTime.value=l*.65,s.pulse.value=f.energia(n),s.concert.value=z===3?1:0)},v.userData.dismiss=()=>m.hidden?!1:(k(),!0),f.nastr("kl",[h[1],h[0]]),()=>{f.nastr(_),y.remove(),v.userData.tick=null,s.concert.value=0}}function Y(v,b){let r=new b.Group,f=new b.Group,s=new b.Group;r.name="\u041E\u0440\u0433\u0430\u043D \u0438 \u043F\u0430\u0440\u0442\u0435\u0440",f.name="\u0421\u0432\u0435\u0447\u0438",s.name="\u041A\u0438\u043D\u043E",v.add(r,f,s);let _=new b.BoxGeometry,h=new b.CylinderGeometry(1,1,1,12),w=new b.SphereGeometry(1,12,8),D=new Map,y=new b.Object3D;function m(o,n,d,i,x,g,c,V,I,q=0,H=0,U=0){let L=o.id+"/"+n+"/"+d.id;D.has(L)||D.set(L,{group:o,c:n,geo:d,rows:[]}),y.rotation.set(H,U,q),y.position.set(i,x,g),y.scale.set(c,V,I),y.updateMatrix(),D.get(L).rows.push(y.matrix.clone())}let p=(o,n,...d)=>m(o,n,_,...d),C=(o,n,...d)=>m(o,n,w,...d),A=7619117,z=15383145,j=16770484,l=1512483,M=5906473;for(let o=0;o<9;o++)for(let n of[-1,1])for(let d=0;d<5;d++){let i=n*(1.34+d*.74),x=-21.4-o*1.48;p(r,M,i,.45,x,.58,.085,.54),p(r,M,i,.76,x-.27,.55,.39,.073,0,-.13);for(let g of[-1,1])for(let c of[-1,1])p(r,A,i+g*.232,.24,x+c*.206,.038,.48,.038)}for(let o=0;o<3;o++)for(let n=-6;n<=6;n++){let d=n*.69,i=4.55+o*.23,x=-41.13-o*.86;p(r,M,d,i,x,.64,.21,.65),p(r,M,d,i+.32,x-.28,.64,.62,.14)}let k=v.getObjectByName("gar_ekran");k.position.set(0,1.72,-1.87),k.scale.y=.82,p(s,l,0,4.69,-16.98,6.45,4.61,.07);for(let o of[-1,1])p(s,l,o*2.77,8.16,-17,.038,2.42,.038),p(s,z,0,4.69+o*2.22,-17.1,6.43,.047,.06);p(r,3219499,0,.36,-17.92,8.8,.72,2.52);for(let o=0;o<3;o++)p(r,A,0,.17+o*.19,-19.68+o*.23,3.25,.18,.28);p(r,A,0,.64,-19.66,1.95,1.28,.78),p(r,l,0,.81,-20.06,1.74,.78,.1);for(let o of[-1,1])p(r,z,o*.92,.75,-20.04,.085,1.36,.14);for(let o=0;o<3;o++){p(r,A,0,.68+o*.18,-20.28,1.83,.057,.45);for(let n=0;n<35;n++)p(r,j,(n-17)*.047,.73+o*.18,-20.32,.043,.036,.27),[2,6].includes(n%7)||p(r,l,(n-16.5)*.047,.76+o*.18,-20.26,.024,.042,.154)}p(r,z,0,1.31,-19.99,2.08,.056,.92);for(let o=-1;o<=1;o++)p(r,j,o*.26,1.59,-19.93,.249,.42,.05,0,-.21);p(r,A,0,.52,-20.83,1.12,.13,.41);for(let o of[-1,1])p(r,l,o*.43,.26,-20.83,.076,.52,.26);for(let o=0;o<91;o++){let n=Math.sin(73.1*o)*4.2,d=-19.5-1.49*(o%10)/10;if(Math.abs(n)<1.21)continue;let i=.11+.015*(o%7);m(f,16756024,h,n,i,d,.077,i,.077),C(f,16773550,n,2*i+.062,d,.033,.082,.033)}for(let o=-5;o<=5;o++)p(r,z,.81*o,.85,-19.07,.24,.046,.065);for(let o of[-1,1]){for(let n=0;n<4;n++){let d=o*(1.32+n*.82),i=-17.62-.49*(n%2);p(s,l,d,1.29,i,.054,1.03,.054),p(s,l,d,1.79,i,.57,.38,.06,0,-.37),p(s,j,d,1.81,i-.056,.46,.29,.026,0,-.37);let x=d+.23*o;C(s,11821102,x,1.17,i+.21,.186,.26,.102),C(s,11360032,x,1.48,i+.21,.14,.185,.08),p(s,A,x,1.82,i+.21,.061,.63,.052);for(let g of[-1,1])p(s,z,x+g*.012,1.53,i+.103,.006,.79,.014)}for(let n=0;n<9;n++){let d=-22-n*2.32;m(r,16757821,h,o*4.88,4.4,d,.067,.19,.067)}}for(let o=0;o<9;o++)for(let n of[-1,1])for(let d=0;d<3;d++){let i=n*(1.04+d*.125),x=-22.03-o*1.48+d*.012,g=.41+.12*((o+d)%3);m(f,z,h,i,g/2,x,.023,g,.023),m(f,z,h,i,g,x,.08,.055,.08),m(f,j,h,i,g+.12,x,.052,.2,.052),C(f,16773550,i,g+.29,x,.036,.094,.036)}for(let{group:o,c:n,geo:d,rows:i}of D.values()){let x=new([z,j,M,A,l].includes(n)?b.MeshLambertMaterial:b.MeshBasicMaterial)({color:n});[16773550,16756024,16757821].includes(n)&&x.color.multiplyScalar(n===16773550?7:2.7);let g=new b.InstancedMesh(d,x,i.length);i.forEach((c,V)=>g.setMatrixAt(V,c)),o.add(g)}return o=>{k.visible=o===3,r.visible=o>=2,f.visible=o===2,s.visible=o===3}}function Z(v,b,r){let f=new r.Group;f.name="\u0425\u043E\u043B\u043B",v.add(f);let s=(e,t)=>new r.MeshLambertMaterial({color:e,map:t?b["annen-"+t]:null}),_=e=>new r.MeshBasicMaterial({color:e}),h=s(14863034,"oblup"),w=s(14997192,"shtuk"),D=s(7622738,"kirp"),y=s(2563626),m=s(6501162,"pol"),p=s(13866069),C=s(9799554,"pol"),A=s(13020049),z=_(16768916),j=_(7846107),l=_(16775132),M=new r.BoxGeometry,k=new r.SphereGeometry(1,12,8),o=new r.CylinderGeometry(1,1,1,16),n=new r.TorusGeometry(1,.072,8,40,Math.PI),d=new r.TorusGeometry(1,.115,5,14),i=new Map,x=new r.Object3D;function g(e,t,a,u,S,G,B,F,R=0,N=0,W=0){i.has(e)||i.set(e,new Map);let $=i.get(e);$.has(t)||$.set(t,[]),x.position.set(a,u,S),x.scale.set(G,B,F),x.rotation.set(N,W,R),x.updateMatrix(),$.get(t).push(x.matrix.clone())}let c=(...e)=>g(M,...e),V=(e,t,a,u,S,G=S)=>g(k,e,t,a,u,S,G,S),I=(e,t,a,u,S,G)=>g(o,e,t,a,u,S,G,S),q=(e,t,a,u)=>{let[S,G,B]=t,F=a[0]-S,R=a[1]-G,N=a[2]-B;x.position.set(S+F/2,G+R/2,B+N/2),x.scale.set(u,Math.hypot(F,R,N),u),x.quaternion.setFromUnitVectors(x.up,x.position.clone().set(F,R,N).normalize()),x.updateMatrix(),i.has(o)||i.set(o,new Map);let W=i.get(o);W.has(e)||W.set(e,[]),W.get(e).push(x.matrix.clone())},H=s(7497319,"oblup"),U=s(12295560,"shtuk"),L=s(11379352,"kolonna");c(C,0,-.09,-8.5,17.8,.16,17),c(h,0,4.72,.12,17.8,9.48,.25),c(h,0,9.45,-8,17.8,.22,16.6),c(h,0,4.68,-15.07,10.98,9.36,.22),c(H,0,7,-14.94,10.97,4.47,.09);for(let e=-8;e<=8;e++)for(let t=0;t<16;t++)c(Math.abs(e)===4||t===2||t===7?D:w,e,-.023,-.5-t,.994,.037,.994);for(let e of[-1,1]){c(h,8.77*e,4.7,-8.1,.26,9.4,16.6),c(h,8.26*e,4.68,-16.14,1.35,9.36,.23),c(h,6.55*e,6.42,-16.14,2.14,5.91,.23);for(let t of[4.54,4.77,8.95,9.18])c(U,8.55*e,t,-8.1,.23,.16,16),c(U,0,t,-14.82,17.4,.14,.26);for(let t of[-3.1,-7.21,-11.3,-14.6]){let a=e*8.54;c(j,a,6.24,t,.09,2.64,1.78),g(n,w,a,7.56,t,1,.95,1.25,0,0,Math.PI/2),g(o,j,a,7.56,t,.87,.07,.87,Math.PI/2);for(let u=-2;u<=2;u++)c(y,a-e*.11,6.59,t+u*.37,.09,3.28-.15*u*u,.048);for(let u=0;u<=5;u++)c(y,a-e*.11,5.04+.51*u,t,.09,.046,1.78);c(U,a,4.9,t,.52,.14,2.15)}for(let t of[-4.3,-8.3,-11.8]){let a=e*(t===-8.3?4.26:5.27);I(L,a,4.62,t,.32,9.24);for(let u of[.15,.35,4.29,4.57,8.78,9])I(U,a,u,t,.44,.18);I(z,a,1.13,t+.38,.078,.41)}for(let t of[2.45,4.9])c(h,e*t,6.91,-14.77,.52,4.07,.32);for(let t of[-1,1]){let a=6.55*e+t*1.02;c(m,a,1.67,-15.58,.09,3.34,.96);for(let u of[.8,2.36])c(U,a-t*.06,u,-15.58,.05,1.29,.71)}}for(let e of[-3,0,3]){c(m,e,1.48,-.12,2.32,2.96,.18),g(n,U,e,2.89,-.26,1.2,1.21,1);for(let t of[-1,1])for(let a=0;a<3;a++)c(j,e+t*.51,.83+.81*a,-.23,.89,.69,.06)}function X(e,t,a){I(A,e,t+.48,a,.047,.85),V(w,e,t+.36,a,.113,.212);for(let u of[.084,.23,.65,.88])I(w,e,t+u,a,.09,.062)}function J(e,t,a){c(h,e,t+.54,a,.35,1.08,.35);for(let u of[.1,.98,1.11])c(w,e,t+u,a,.44,.1,.44);V(A,e,t+1.32,a,.16,.205),V(p,e,t+1.54,a,.052)}for(let e=0;e<11;e++){let t=-8.82-.331*e,a=.155*(e+1);c(L,0,a/2,t,4.24,a,.333),c(w,0,a,t,4.32,.058,.369);for(let u of[-1,1])X(2.05*u,a,t)}c(w,0,.845,-13.98,4.26,1.7,3.36);for(let e of[-1,1]){c(D,e*1.68,1.71,-13.97,.104,.022,2.68),c(D,0,1.71,-13.97+1.3*e,3.46,.022,.1);for(let t of[0,.97])q(t?m:U,[e*2.05,t+.155,-8.82],[e*2.05,t+1.705,-12.13],t?.083:.124);J(e*2.05,.155,-8.82),J(e*2.05,1.71,-12.13);for(let t=0;t<12;t++){let a=e*(2.22+t*.322),u=1.86+.15*t;c(L,a,u-.191,-13.97,.34,.4,3.29),c(w,a,u,-13.97,.36,.054,3.34),X(a,u,-12.4)}for(let t of[-.33,.02,.97])q(t>.5?m:U,[e*2.22,t+1.86,-12.4],[e*5.8,t+3.52,-12.4],t>.5?.09:.13);c(U,7.27*e,3.324,-13.97,2.83,.39,3.38),J(5.94*e,3.51,-12.38);for(let t=0;t<6;t++){let a=-12.1+t*.34,u=3.66+t*.15;c(w,7.31*e,u-.16,a,2.82,.32,.35),X(5.94*e,u,a)}q(m,[5.94*e,4.47,-12.38],[5.94*e,5.41,-10.22],.09),c(w,7.29*e,4.2,-5.18,2.97,.42,10.22);for(let t=0;t<29;t++)X(5.94*e,4.41,-10.2+t*.35);c(m,5.94*e,5.4,-5.12,.16,.15,10.24)}c(H,0,3.16,-14.75,2.46,3.14,.22),c(w,0,3.17,-14.59,2.07,2.89,.09);for(let e of[-1,1])c(U,e*1.13,3.18,-14.47,.17,3.01,.27);c(U,0,4.66,-14.48,2.5,.18,.32);let oe=[16764469,3714500,1860267,14368297,16753472,1677173,12927624].map(_);c(y,0,3.17,-14.45,.43,2.31,.07),c(y,0,3.67,-14.45,1.65,.43,.07);for(let e=-7;e<=7;e++)for(let t=-11;t<=11;t++)Math.abs(e)>1&&Math.abs(t-5)>1||c(oe[Math.abs(e*17+t*11+e*t)%7],e*.109,3.17+t*.099,-14.4,.103,.094,.055);g(d,z,0,3.65,-14.3,.31,.31,.19);for(let e=0;e<8;e++)c(l,0,4.14,-14.32,.024,.41,.02,Math.PI*e/8);let ne=[8763098,12368867,13738395].map(e=>s(e));for(let e=0;e<16;e++){let t=2*Math.PI*e/16;for(let a=0;a<=32;a++){let u=a/32,S=Math.cos(t)*u*6.2,G=-9.85+Math.sin(t)*u*5.42,B=9.22-1.1*u-(1.44+e%3*.45)*Math.sin(u*Math.PI);g(d,ne[(e+a)%3],S,B,G,.172,.156,.174,0,a%2?1.29:0,-t),a%4===0&&V(l,S,B-.13,G,.036)}}for(let[e,t]of i)for(let[a,u]of t){let S=new r.InstancedMesh(e,a,u.length);u.forEach((G,B)=>S.setMatrixAt(B,G)),f.add(S)}for(let[e,t,a,u,S]of[[16752699,88,0,3.4,-13.56],[3709951,230,-3.8,1.2,-11.8],[16750658,180,3.8,1.2,-11.8],[3771647,250,0,6.4,-8.8]]){let G=new r.PointLight(e,t,38,1.8);G.position.set(a,u,S),f.add(G)}}function T(v,b,r,f){let s=new f.ShaderMaterial({uniforms:{albedo:{value:b},season:r},transparent:!0,vertexShader:`
   varying vec2 tex; varying vec3 n;
   void main(){
    vec3 c=(modelViewMatrix*vec4(0.,0.,0.,1.)).xyz;
    vec3 z=normalize(-c);
    vec3 x=normalize(cross(abs(z.y)>.999?vec3(0.,0.,1.):vec3(0.,1.,0.),z));
    mat3 axes=mat3(x,cross(z,x),z);
    vec3 d=mat3(modelViewMatrix)*position;
    vec3 local=d*axes;
    vec4 clip=projectionMatrix*vec4(c+d,1.);
    vec4 center=projectionMatrix*vec4(c,1.);
    // \u041F\u0440\u0438 \u043F\u0440\u043E\u043B\u0451\u0442\u0435 \u043F\u043E\u0434 \u041B\u0443\u043D\u043E\u0439 \u0435\u0451 \u043A\u0440\u0430\u0439 \u043D\u0435 \u0434\u043E\u043B\u0436\u0435\u043D \u043D\u0430\u043A\u0440\u044B\u0432\u0430\u0442\u044C \u0441\u0446\u0435\u043D\u0443.
    float r=2.86*length(modelViewMatrix[0].xyz);
    float f=projectionMatrix[1][1];
    float dist=max(length(c),r*sqrt(1.+pow(f/.41,2.)));
    vec4 q=projectionMatrix*vec4(local.xy,local.z-dist,1.);
    vec2 ndc=center.xy/center.w;
    if(c.z<-.1){
      clip.xy=(ndc+local.xy*vec2(projectionMatrix[0][0],f)/q.w)*clip.w;
    }
    else clip=vec4(2.,2.,2.,1.);
    gl_Position=clip;tex=uv;n=normalize(local);
   }`,fragmentShader:`
   uniform vec3 season;uniform sampler2D albedo;varying vec2 tex;varying vec3 n;
   void main(){
    if(season.y<.002)discard;
    vec3 rock=texture2D(albedo,tex).rgb;
    float light=.48+.6*max(0.,dot(normalize(n),normalize(vec3(-.38,.46,.8))));
    gl_FragColor=vec4(pow(rock,vec3(1.46))*vec3(4.6,4.85,5.1)*light,season.y);
   }`}),_=new f.Mesh(new f.SphereGeometry(2.86,128,80),s);_.position.set(0,5.95,-30);let h=new f.Mesh(new f.CylinderGeometry(.018,.018,.64,8),new f.MeshBasicMaterial({color:2695727,transparent:!0}));h.position.set(0,9.1,-30),h.onBeforeRender=()=>{h.material.opacity=r.value.y},v.add(h),_.name="\u041B\u0443\u043D\u0430",_.frustumCulled=!1,v.add(_)}var P,te,E=3.4,O=(...v)=>new P.Vector3(...v),ae=["luna","kirp","kolonna","pol","potolok","shtuk","oblup","a","p"].map(v=>"annen-"+v),re={pol:["pol",.55,1.1],niz:["kirp",.7,1.28],kirp:["kirp",.62,.94],kirp_kr:["kirp",.72,.68],kirp_bel:["kirp",.68,1.18],kolonna:["kolonna",.55,.94],beton:["shtuk",.4,.65],shtuk:["shtuk",.5,1],oblup:["oblup",.142,1],gar:["oblup",.142,.6],gar_ekran:["oblup",.12,.33],doski:["potolok",.4,.77],potolok:["potolok",.385,.66],pol_balk:["potolok",.4,.8],panel_t:["shtuk",.5,.23],holst:["shtuk",.8,.31],alt_fon:["oblup",.32,.6],ustup:["shtuk",1,.5]},se={stal:2106156,korpus:1644583,beliy:14276814,balka:5523516,hrom:9736600,stul_sv:11709538,stul_z:7439425,stul_n:9667147,stul_kr:8068650,rama:11368509,kartina:15040551,shtora:3421813,podsh:8484727},ie=`
 attribute vec2 baked;
 varying vec2 vUv,lightUV;
 varying vec3 P;
 void main(){vUv=uv;lightUV=baked;P=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
`,ce=`
 varying vec2 vUv,lightUV; varying vec3 P;
 uniform sampler2D tile,lightTex;
 uniform vec3 season,tint;
 uniform float freq,time;
 uniform int kind;
 ${K}
 void main(){
  if(P.z > -18.05 && abs(P.x)>5.55 && abs(P.x)<7.65 && P.y<3.5 && P.y>.01)discard;
  vec3 col=tint;
  float alpha=1.;
  float gold=season.x,green=season.z;
  if(kind==0||kind==1){
   if(freq>0.)col*=texture2D(tile,vUv*freq).rgb;
   vec3 E=texture2D(lightTex,lightUV).rgb*16.;
   float L=dot(E,vec3(.28,.48,.24));
   vec3 warm=vec3(1.38,.59,.16)*(.09+min(.68,L))*(.45+.55*pow(.5+.5*cos(P.z*1.7),3.));
   vec3 ice=vec3(.05,.74,.52)*(L+.11)*(.66+.34*cos(P.z+P.y+time*.32));
   vec3 base=E*vec3(.37,.44,.64);
   vec3 light=base*(1.-gold*.64-green*.69)+warm*gold+green*ice+vec3(.017,.022,.042);
   if(P.y<.005)light=mix(light,vec3(.41,.25,.16)+E*.04,gold*.86);
   if(season.z>.5)light=vec3(.085,.035,.012)+vec3(1.,.42,.085)*(L*.28+1.65*exp(-.16*distance(P,vec3(0.,.6,-19.6))));
   col*=light;
   if(kind==1){col=mix(col,vec3(.18,.31,.31)*(.15+L),green);alpha=season.y;}
  }else if(kind==3){
   col=mix(vec3(.18,.87,1.8),vec3(.01,.14,.88),vUv.y)*(.7+.75*abs(vUv.x-.5));alpha=gold;
  }else if(kind==4){
   float u=vUv.x,w=abs(vUv.y);
   float needle=abs(fract((u-w*.57)*17.)-.5);
   if(w>.47*(1.-u*.77)||needle>.30&&w>.05)discard;
   col*=.48+1.17*u;alpha=gold;
  }else if(kind==5){
   if(P.y<1.18){
    vec3 N=normalize(cross(dFdx(P),dFdy(P)));
    float lambert=max(0.,dot(N,normalize(vec3(0.,5.95,-30.)-P)));
    float grain=fract(sin(dot(floor(P*70.),vec3(17.,47.,53.)))*345.33);
    col*=(.12+.83*lambert)*(.89+.22*grain);
   }
   alpha=gold;
  }
  else if(kind==6){
   float s=vUv.x*48.+time*.27;
   float f=.64+.23*sin(s)+.14*cos(s*2.8);
   col=mix(vec3(.025,.21,.85),vec3(.04,1.45,.54),.5+.45*sin(s*.24+vUv.y*2.8+time*.35))*f;
   alpha=green*(.46+.4*f)*smoothstep(0.,.15,vUv.y);
  }else if(kind==7){col=mix(vec3(.06,.22,1.8),vec3(2.2,.62,.12),gold);}
  if(kind==0&&gold>.01&&P.z< -17.8&&P.y>3.2){
   vec2 sky=vec2(P.x+P.z*.57,P.y+P.z*.1);
   col+=vec3(.51,.65,.94)*starDust(sky*1.73)*gold*(.72+.27*sin(P.x+time*1.8));
  }
  if(concert>.002&&kind==0&&P.y>.85&&P.z> -20.&&P.z< -15.1){
   vec3 image=picture(P);
   col=mix(col,col*.32+image*(.54+.42*texture2D(tile,vUv*.51).r),concert*smoothstep(.9,1.5,P.y)*smoothstep(-20.,-17.9,P.z));
  }
  if(alpha<.002)discard;
  gl_FragColor=vec4(col,alpha);
 }`,ee={zv_tkan:[.2,.5,1],zv_shov:[.02,.09,.27],zv_zol:[2.5,1.15,.13],zv_tepl:[4,1.5,.23],hvoya:[.022,.12,.055],meh:[.71,.62,.48],glaz:[.006,.005,.01],morda:[.05,.037,.044],koleso:[.03,.03,.036],vst_stvol:[.13,.073,.064],vst_tros:[.08,.075,.08],vst_shar:[1.65,1.03,.36],vst_rad1:[.29,1.2,1.6],vst_rad2:[1.9,.53,.46],vst_rad3:[1,.34,1.45],vst_rad4:[1.96,1.44,.45]};function*le(v,b,r){let f=new DataView(v).getUint32(0,!0),[s,_]=JSON.parse(new TextDecoder().decode(new Uint8Array(v,4,f))),h=4+f,w=D=>{let y=new Uint16Array(v,h,D);h+=D*2;for(let m=1;m<D;m++)y[m]+=y[m-1];return y};for(let[D,y,m,p,C,A]of s){if(yield,y==="luna"){h+=(7*m+p)*2;continue}let z=new P.BufferGeometry;for(let[l,M,k]of[["position",0,3],["uv",3,2],["baked",5,2]]){let o=new Float32Array(m*k);for(let n=0;n<k;n++){let d=w(m),i=C[M+n]||0,x=(A[M+n]??1)/65535;for(let g=0;g<m;g++)o[g*k+n]=i+d[g]*x}z.setAttribute(l,new P.BufferAttribute(o,k))}z.setIndex(new P.BufferAttribute(w(p),1));let j=new P.Mesh(z,r(y,D));j.name=y,D==="e"&&j.position.set(0,.18,1.1),["zv_tkan","zv_zol","zv_shov"].includes(y)&&(j.scale.setScalar(.86),j.position.set(-.32,.81,-6.5)),b.add(j)}return _}function fe(v,b,r,f){let s=new P.InstancedBufferGeometry().copy(new P.PlaneGeometry(1,1)),_=[],h=[];for(let[y,m,p,C,A,z,j,l]of b){let M=m<13;_.push(y,p+(M?.18:0),-m+(M?1.1:0),M?.13:.21),h.push(A*l,z*l*(M?.64:1),j*l*(M?.28:1))}s.setAttribute("pos",new P.InstancedBufferAttribute(new Float32Array(_),4)),s.setAttribute("rgb",new P.InstancedBufferAttribute(new Float32Array(h),3)),s.instanceCount=h.length/3;let w=new P.ShaderMaterial({uniforms:{season:r,time:f},transparent:!0,depthWrite:!1,blending:P.AdditiveBlending,vertexShader:`attribute vec4 pos;attribute vec3 rgb;varying vec2 q;varying vec3 C;varying float tree;uniform float time;
  void main(){vec4 v=modelViewMatrix*vec4(pos.xyz,1.);tree=step(-15.,pos.z);q=position.xy*2.;v.xy+=position.xy*pos.w*3.4;
   C=rgb*(.85+.15*sin(time*2.+pos.x*13.));gl_Position=projectionMatrix*v;}`,fragmentShader:`varying vec2 q;varying vec3 C;varying float tree;uniform vec3 season;void main(){
   float d=dot(q,q);gl_FragColor=vec4(C*(exp(-d*5.)+5.*exp(-d*42.)),max(season.x,tree));}`}),D=new P.Mesh(s,w);D.frustumCulled=!1,v.add(D)}async function de(v){let b=await fetch("kartinki/zaly/annen.bin",{signal:v});if(!b.ok)throw Error("HTTP "+b.status);return new Response(b.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function*ue(v,b,r){let f=r.sc=new P.Scene,s=new P.Group;s.scale.setScalar(E),f.add(s),f.background=new P.Color("#0a0a1c"),r.abort=new AbortController;let _,h;if(yield de(r.abort.signal).then(l=>_=l,l=>h=l),h)return null;let w={value:O(1,0,0)},D={value:0},y=f.userData.projector={concert:{value:0},pulse:{value:0},musicTime:{value:0}},m=(l,M)=>{let[k,o=0,n=1]=re[l]||[],d=l.startsWith("vst_"),i=l.startsWith("vst_hvoya"),x=l==="puf"?1:l==="zv_tkan"?3:i?4:d||ee[l]?5:l==="siyanie"?6:l==="lin_sin"?7:0,g=i?[.028,.23,.165]:ee[l]||(d?[.74,1.01,1.5]:null),c=g?O(...g):new P.Color(k?16777215:se[l]??2697016).multiplyScalar(n);return new P.ShaderMaterial({vertexShader:ie,fragmentShader:ce,side:P.DoubleSide,transparent:x>0&&x!==7,depthWrite:x!==6,forceSinglePass:!0,uniforms:{...y,kind:{value:x},freq:{value:o},tint:{value:c},season:d?{value:O(1,0,0)}:w,time:D,tile:{value:v["annen-"+(k||"shtuk")]},lightTex:{value:v["annen-"+(M==="p"?"p":"a")]}}})};for(let l of Object.values(v))l.wrapS=l.wrapT=P.RepeatWrapping,l.anisotropy=b?1:4;let p=yield*le(_,s,m);_=null,T(s,v["annen-luna"],w,P),fe(s,p,w,D),Z(s,v,P);let C=Y(s,P),A=new P.HemisphereLight(16772314,10917323,1.72);f.add(A);let z=new P.DirectionalLight(16770747,1.65);z.position.set(-3,5,2),f.add(z);let j=O(1,0,0);return f.userData.smena=(l,M=!1)=>{C(l),j.set(+(l===0),+(l===1),+(l===2)),M&&w.value.copy(j)},f.userData.shag=(l,M)=>{M||(D.value+=l*.5),w.value.lerp(j,M?1:1-Math.exp(-l*1.2));let k=w.value;A.color.setRGB(.38+.62*k.x,.52+.34*k.x+.48*k.z,1-.27*k.x),z.color.setRGB(.58+.42*k.x,.67+.2*k.z,1-.42*k.x)},f}function pe(){return new P.CatmullRomCurve3([[0,2.8,-23.3],[-.15,1.7,-27],[-.65,1.4,-30],[-1.4,1.75,-34],[-2.7,2.4,-37],[0,3.05,-39.4],[2.7,2.5,-36.7],[1.6,1.7,-33],[.8,1.38,-30],[.2,1.75,-27],[0,2.65,-21]].map(v=>O(...v).multiplyScalar(E)))}function ve(v,b,r,f,s,_){let h=f?5.15:4.1;v.getPointAt(Math.max(0,r-h*E)/b,s),s.z+=Math.max(0,h*E-r),s.y=Math.min(s.y+1.7*E,(2.35+.18*Math.pow(s.z/E+30,2))*E),v.getPointAt(Math.min(1,r/b),_),_.y+=E*(f?1.49:1.15+.62*Math.max(0,1-r/(5*E)))}function xe(v,b,r){let f=Q(v,r,te);return document.body.classList.add("annen"),v.userData.smena(1,!0),()=>{f(),document.body.classList.remove("annen")}}function Me(v){return P=v.T,te=v.NASTR,{foto:ae,zal:ue,put:pe,kadr:ve,panel:xe,speed:3.15,repl:[]}}export{Me as default};
