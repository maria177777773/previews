// Живая книга «Откуда берётся WOW?»: 50 событий слетаются в книгу, фольга, развороты. Отдельный модуль: knigaWow(host, {baza})
import * as THREE from './lib/three.module.min.js';
const W=1.7,H=2.4,T=.27,C=.035,NX=36,PI=Math.PI;
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,v)=>{v=cl((v-a)/(b-a));return v*v*(3-2*v)};
const io=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,back=t=>1+2.2*Math.pow(t-1,3)+1.2*Math.pow(t-1,2);
export const SOB=[
 {f:'burning',n:'Burning Man',m:'Пустыня Блэк-Рок, США · конец августа',t:'Город в пустыне на одну неделю.|Под конец сжигают деревянного Человека.',bg:'#ff7a2f',c:['#ffd27a','#ff8a1f','#fff1c9'],v:'iskry'},
 {f:'tomatina',n:'Томатина',m:'Буньоль, Испания · последняя среда августа',t:'Час бросают помидоры.|Потом улицы моют из шлангов.',bg:'#ff4a36',c:['#e3170a','#ff4b2e','#b80d05'],v:'kapli'},
 {f:'shary',n:'Balloon Fiesta',m:'Альбукерке, США · октябрь',t:'Сотни воздушных шаров|взлетают на рассвете.',bg:'#6cc4ff',c:['#ffcf33','#ff5a5f','#fff','#3b6bff'],v:'konfetti'},
 {f:'holi',n:'Холи',m:'Индия · февраль или март',t:'Праздник весны: незнакомцы|осыпают друг друга красками.',bg:'#ff4fb0',c:['#ff2f9e','#ffd21f','#19d3c5','#8b3dff'],v:'pudra'},
 {f:'rio',n:'Карнавал',m:'Рио-де-Жанейро, Бразилия · февраль или март',t:'Школы самбы готовятся весь год|ради одного выхода.',bg:'#19c37d',c:['#ffd83b','#12b76a','#fff','#ff4f8b'],v:'konfetti'},
 {f:'muertos',n:'День мёртвых',m:'Мехико, Мексика · 1 и 2 ноября',t:'Ушедших встречают цветами,|музыкой и едой.',bg:'#ffa21a',c:['#ff8a00','#ffb52e','#ff6a00'],v:'lepestki'},
 {f:'vikingi',n:'Up Helly Aa',m:'Леруик, Шетландские острова · конец января',t:'Ладью викингов строят месяцами|и сжигают за один вечер.',bg:'#3a5bff',c:['#ffcf6b','#ff7a1a','#fff0c4'],v:'iskry'},
 {f:'fonari',n:'Йи Пенг',m:'Чиангмай, Таиланд · ноябрь',t:'В ночное небо отпускают|тысячи бумажных фонарей.',bg:'#6a4bff',c:['#ffd48a','#ffb04d','#fff2d0'],v:'iskry'},
 {f:'drakon',n:'Новый год',m:'Китай · январь или февраль',t:'Дракон танцует на улицах,|чтобы позвать удачу.',bg:'#ff2f3d',c:['#ffd23b','#ff3b30','#ffef9c'],v:'konfetti'}];
const FON='#dcd8ea';
const img=src=>new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});
const holst=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
const cover=(x,i,X,Y,w,h,py=.5)=>{const k=Math.max(w/i.width,h/i.height),a=i.width*k,b=i.height*k;x.drawImage(i,X+(w-a)/2,Y+(h-b)*py,a,b)};
const fit=(x,s,w,f,m=400)=>{x.font=`100px ${f}`;const k=Math.min(m,100*w/x.measureText(s).width);x.font=`${k}px ${f}`;return k};
const D='Dela',O='OnestK';
function razvorot(s,i,n,q=1){
  const [c,x]=holst(2048*q,1446*q);x.scale(q,q);x.fillStyle='#111';x.fillRect(0,0,2048,1446);if(i)cover(x,i,0,0,2048,1446);
  let g=x.createLinearGradient(0,760,0,1446);g.addColorStop(0,'rgba(8,4,16,0)');g.addColorStop(1,'rgba(8,4,16,.82)');x.fillStyle=g;x.fillRect(0,760,1024,686);
  g=x.createLinearGradient(1024,0,1500,0);x.save();x.globalCompositeOperation='multiply';g=x.createLinearGradient(900,0,1148,0);g.addColorStop(0,'#fff');g.addColorStop(.42,'#c9c4cc');g.addColorStop(.5,'#5d5663');g.addColorStop(.58,'#c9c4cc');g.addColorStop(1,'#fff');x.fillStyle=g;x.fillRect(900,0,248,1446);x.restore();
  x.fillStyle='#fff';x.textBaseline='alphabetic';const k=fit(x,s.n,800,D,190);
  x.fillText(s.n,76,1160);const rows=s.t.split('|');fit(x,rows.reduce((a,b)=>a.length>b.length?a:b),860,O,56);rows.forEach((l,j)=>x.fillText(l,80,1256+j*70));
  fit(x,s.m,860,O,46);x.fillStyle='#ffe9a8';x.fillText(s.m,80,1160-k*.76-44);
  x.fillStyle='#fff';x.font=`34px ${D}`;x.textAlign='right';x.shadowColor='#000a';x.shadowBlur=12;x.fillText(String(n*6+8),1970,1376);return c}
function oblozhka(v,p){ // прозрачное = фольга
  const [c,x]=holst(1360,1920);x.textAlign='center';x.textBaseline='alphabetic';
  if(v==1){x.fillStyle='#120818';x.font=`38px ${O}`;x.fillText('МАРИЯ ВАРЛАМОВА',680,130);
    x.font=`88px ${D}`;x.fillText('Откуда берётся',680,300);let k=fit(x,'WOW?',1190,D,900);x.fillText('WOW?',680,330+k*.8);
    if(p.pred){const h=1180*p.pred.height/p.pred.width;x.drawImage(p.pred,90,1170-h*.32+60,1180,h)}
    x.font=`44px ${O}`;x.fillText('50 главных событий мира',680,410+k*.8);x.fillText('глазами ивент-продюсера',680,466+k*.8)}
  else{x.fillStyle='#050408';x.fillRect(0,0,1360,1920);if(p.noch)cover(x,p.noch,0,0,1360,1920,1);x.fillStyle='#fff';x.font=`38px ${O}`;x.fillText('МАРИЯ ВАРЛАМОВА',680,130);
    x.font=`88px ${D}`;x.fillText('Откуда берётся',680,330);x.globalCompositeOperation='destination-out';const k=fit(x,'WOW?',1200,D,900);x.fillText('WOW?',672,360+k*.8);x.globalCompositeOperation='source-over';
    x.font=`44px ${O}`;x.fillText('50 главных событий мира',680,440+k*.8);x.fillText('глазами ивент-продюсера',680,496+k*.8)}
  return c}
function zad(v){const [c,x]=holst(1360,1920);if(v==2){x.fillStyle='#050408';x.fillRect(0,0,1360,1920)}
  x.fillStyle=v==1?'#120818':'#fff';const abz=(t,y,s,l)=>{x.font=`${s}px ${O}`;let r='';for(const w of t.split(' ')){if(x.measureText(r+w).width>1100){x.fillText(r,130,y);y+=l;r=''}r+=w+' '}x.fillText(r,130,y);return y+l};
  let y=abz('На пятом курсе я взяла все деньги, заработанные на первой работе, и полетела в Нью-Йорк.',210,62,80)+36;
  y=abz('Я вышла на Таймс-сквер: светящиеся здания, витрины, экраны во всю стену. Стояла посреди этого света и поняла: вот он, центр мира.',y,46,64)+36;
  y=abz('В тот вечер я навсегда и безоговорочно влюбилась в индустрию событий. Захотела искать по миру места, которые дают такое же чувство.',y,46,64)+36;
  y=abz('В этой книге 50 таких событий. Про каждое рассказываю, как оно устроено изнутри и откуда в нём берётся WOW.',y,46,64);
  if(v==2)x.globalCompositeOperation='destination-out';x.textAlign='center';const k=fit(x,'WOW?',1100,D,900);x.fillText('WOW?',680,1790);return c}
function koreshok(v){const [c,x]=holst(216,1920);x.fillStyle=v==1?'#120818':'#050408';x.fillRect(0,0,216,1920);x.save();x.translate(108,0);x.rotate(PI/2);x.textBaseline='middle';x.fillStyle='#fff';x.font=`58px ${D}`;x.fillText('Откуда берётся',110,0);
  x.globalCompositeOperation='destination-out';x.font=`130px ${D}`;x.fillText('WOW?',690,0);x.globalCompositeOperation='source-over';x.font=`42px ${O}`;x.fillText('Мария Варламова',1380,0);x.restore();return c}
function obrez(){const [c,x]=holst(64,512);let y=0,s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;const q=['#7a2b1d','#2b2f55','#b0402f','#201a26','#a87a2b','#3b5b52'];while(y<512){const h=1+r()*3;x.fillStyle=r()<.2?q[r()*6|0]:`hsl(40 ${8+r()*8}% ${r()<.3?70:90+r()*7}%)`;x.fillRect(0,y,64,h);y+=h}return c}
function oblako(){const [c,x]=holst(128,128);for(let i=0;i<26;i++){const a=i*2.4,d=i*1.25,X=64+Math.cos(a)*d,Y=64+Math.sin(a)*d,g=x.createRadialGradient(X,Y,0,X,Y,30);g.addColorStop(0,'rgba(255,255,255,.2)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128)}return c}
const VS=`varying vec2 u;varying vec3 V,L;uniform vec3 svet;void main(){u=uv;mat4 I=inverse(modelMatrix);V=(I*vec4(cameraPosition,1.)).xyz-position;L=(I*vec4(svet,0.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const FS=`varying vec2 u;varying vec3 V,L;uniform sampler2D art;uniform vec3 N,TX;uniform float vsp;uniform sampler2D art2;uniform float k,lak;
float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
vec3 rad(float t){return .63+.37*cos(6.2832*(t+vec3(0.,.33,.66)));}
void main(){vec3 v=normalize(V),l=normalize(L);vec3 n=normalize(N+TX*(u.x-.5)*.22+vec3(0.,(u.y-.5)*.16,0.));
 float gr=h(floor(u*vec2(680.,960.)))-.5;
 float f=dot(v,TX)*1.25+v.y*.8+u.x*.34+u.y*.42+.05*sin(u.y*5.+u.x*3.)+gr*.05;
 vec3 c=rad(f);c=mix(c,rad(f*1.7+.3),.25);c=pow(c,vec3(1.45));
 float nh=max(dot(n,normalize(v+l)),0.);float b=pow(nh,42.),b2=pow(nh,420.);
 float br=.62+.5*pow(max(dot(N,v),0.),.6);c*=br;c+=b*.30+gr*.06*b;c=mix(c,vec3(1.),cl0(b2*.9+vsp));
 vec4 a=texture2D(art,u),a2=texture2D(art2,u);
 // k: чёрный лак заливает обложку наискосок снизу, по кромке горит фольга
 float d=u.x*.32+u.y*.68+.035*sin(u.x*9.+u.y*4.),fr=k*1.3-.15,m=1.-smoothstep(fr-.03,fr+.03,d),kr=exp(-pow((d-fr)*15.,2.))*step(.001,k)*step(k,.999);
 float o=.72+.36*max(dot(N,v),0.);vec3 p1=mix(a.rgb*o,vec3(1.),cl0(b2*.5+vsp*.8))+b*.05,p2=mix(a2.rgb*o,vec3(1.),cl0(b2*.5+vsp*.8)*.45)+b*.05;
 // лак: мягкий отсвет, который едет при повороте, и яркая полоса блика lak
 float s=u.x+u.y*.42,ots=exp(-pow((s-.95-dot(v,TX)*1.8)*3.2,2.)),bl=exp(-pow((s-lak)*8.5,2.))+.55*exp(-pow((s-lak+.24)*26.,2.));
 vec3 cv=mix(vec3(1.),c,.35);p2+=cv*(ots*.1+bl*.62);vec3 c2=c+vec3(bl*.5);
 vec3 r1=mix(c,p1,a.a),r2=mix(c2,p2,a2.a);
 gl_FragColor=vec4(mix(r1,r2,m)+c*kr*.9,1.);
 #include <colorspace_fragment>
}`.replace('float h(','float cl0(float x){return clamp(x,0.,1.);}\nfloat h(');
export async function knigaWow(host,{baza='.',avto=true,ruchnoj=false,naSmenu=()=>{},start=3.9,zhdat=4,fonEl=host,malyj=false,sdvig=()=>[0,0],hod=null}={}){
  const F=[new FontFace(D,`url(${baza}/lib/dela.woff2)`),new FontFace(O,`url(${baza}/lib/onest5.woff2)`)];
  await Promise.all(F.map(f=>f.load().then(q=>document.fonts.add(q))));
  const [pred,noch,...ph]=await Promise.all([img(`${baza}/img/predmety.webp`),img(`${baza}/img/noch.webp`),...SOB.map(s=>img(`${baza}/img/${s.f}${malyj?'-m':''}.webp`))]);
  const R=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:ruchnoj});R.setPixelRatio(Math.min(devicePixelRatio,2));R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;host.append(R.domElement);
  const aniso=R.capabilities.getMaxAnisotropy(),tx=c=>{const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=aniso;return t};
  const S=new THREE.Scene,K=new THREE.PerspectiveCamera(26,1,.1,60);
  S.add(new THREE.HemisphereLight('#ffffff','#d8d0ea',2.1));const sun=new THREE.DirectionalLight('#fff',1.7);sun.position.set(-2.4,3.4,6);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-3.4,right:3.4,top:3,bottom:-3,near:1,far:14});sun.shadow.radius=9;sun.shadow.bias=-.0006;sun.shadow.normalBias=.02;S.add(sun);
  const stena=new THREE.Mesh(new THREE.PlaneGeometry(40,40),new THREE.ShadowMaterial({color:'#24104a',opacity:.2}));stena.position.z=-1.35;stena.receiveShadow=true;S.add(stena);
  const B=new THREE.Group,TELO=new THREE.Group;S.add(B);B.add(TELO);
  const tr=SOB.map((s,i)=>tx(razvorot(s,ph[i],i,malyj?.55:1))),foil=[];
  const fm=(a,a2,N,TX)=>{const m=new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:FS,uniforms:{art:{value:a},N:{value:N},TX:{value:TX},svet:{value:new THREE.Vector3(-.25,.3,1)},vsp:{value:0},art2:{value:a2},k:{value:0},lak:{value:-1}}});foil.push(m);return m};
  const art={1:[tx(oblozhka(1,{pred,noch})),tx(zad(1)),tx(koreshok(1))],2:[tx(oblozhka(2,{pred,noch})),tx(zad(2)),tx(koreshok(2))]};
  const X=new THREE.Vector3(1,0,0),Z=new THREE.Vector3(0,0,1),mF=fm(art[1][0],art[2][0],Z.clone(),X.clone()),mB=fm(art[1][1],art[2][1],Z.clone().negate(),X.clone().negate()),mS=fm(art[1][2],art[2][2],Z.clone(),X.clone());
  const kraj=new THREE.MeshStandardMaterial({color:'#17101f',roughness:.5}),forz=new THREE.MeshStandardMaterial({color:'#ff2f87',roughness:.8});
  const box=(w,m)=>{const q=new THREE.Mesh(new THREE.BoxGeometry(w,H+.06,C),m);q.castShadow=q.receiveShadow=true;return q};
  const gF=new THREE.Group,gB=new THREE.Group,gS=new THREE.Group;TELO.add(gF,gB,gS);
  const cF=box(W+.05,[kraj,kraj,kraj,kraj,mF,forz]);cF.position.set((W+.05)/2,0,C/2);gF.add(cF);
  const cB=box(W+.05,[kraj,kraj,kraj,kraj,forz,mB]);cB.position.set((W+.05)/2,0,-C/2);gB.add(cB);
  const cS=box(T+2*C,[kraj,kraj,kraj,kraj,mS,forz]);cS.position.set(T/2,0,C/2);gS.add(cS);
  // блоки страниц
  const edge=tx(obrez()),mE=new THREE.MeshStandardMaterial({map:edge,roughness:.9,side:THREE.DoubleSide});
  const bum=t=>new THREE.MeshStandardMaterial({map:t,roughness:.62,side:THREE.DoubleSide});
  const lenta=()=>{const g=new THREE.BufferGeometry,n=(NX+1)*2;g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*3),3).setUsage(THREE.DynamicDrawUsage));g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(n*2),2));const I=[];for(let i=0;i<NX;i++){const a=i*2;I.push(a,a+2,a+1,a+1,a+2,a+3)}g.setIndex(I);return g};
  function blok(right){const top=new THREE.Mesh(lenta(),bum(tr[0])),e1=new THREE.Mesh(lenta(),mE),e2=new THREE.Mesh(lenta(),mE),e3=new THREE.Mesh(lenta(),mE);for(const m of[top,e1,e2,e3]){m.castShadow=m.receiveShadow=true;m.frustumCulled=false}
    const g=new THREE.Group;g.add(top,e1,e2,e3);const u=top.geometry.attributes.uv;for(let i=0;i<=NX;i++){const s=i/NX,x=right?.5+.5*s:.5-.5*s;u.setXY(i*2,x,1);u.setXY(i*2+1,x,0)}
    for(const e of[e1,e2,e3]){const q=e.geometry.attributes.uv;for(let i=0;i<=NX;i++){q.setXY(i*2,i/NX,1);q.setXY(i*2+1,i/NX,0)}}
    return{g,top,set(hh,o,x0,sg){const w=W;for(let i=0;i<=NX;i++){const s=i/NX,x=x0+s*w,z=sg*vys(hh,o,s);for(const[m,a]of[[top,[x,H/2,z,x,-H/2,z]],[e1,[x,H/2,z,x,H/2,0]],[e2,[x,-H/2,z,x,-H/2,0]]]){m.geometry.attributes.position.array.set(a,i*6)}
        const y=-H/2+s*H;e3.geometry.attributes.position.array.set([x0+w,y,sg*vys(hh,o,1),x0+w,y,0],i*6)}
      for(const m of[top,e1,e2,e3]){m.geometry.attributes.position.needsUpdate=true;m.geometry.computeVertexNormals()}}}}
  const vys=(h,o,s)=>{const r=Math.exp(-s*9)*o;return Math.max(.002,mix(h,T*.3,r)+o*.028*Math.sin(PI*Math.min(1,s*1.05))*(s<.96?1:.7))};
  const bR=blok(true),bL=blok(false);gB.add(bR.g);gF.add(bL.g);
  // лист в полёте
  const l1=new THREE.Mesh(lenta(),bum(tr[0])),l2=new THREE.Mesh(l1.geometry.clone(),bum(tr[1]));l1.material.side=THREE.BackSide;l2.material.side=THREE.FrontSide;l2.geometry.setAttribute('position',l1.geometry.attributes.position);l2.geometry.setAttribute('uv',new THREE.BufferAttribute(new Float32Array((NX+1)*4),2));
  for(let i=0;i<=NX;i++){const s=i/NX;for(const[m,x]of[[l1,.5+.5*s],[l2,.5-.5*s]]){m.geometry.attributes.uv.setXY(i*2,x,1);m.geometry.attributes.uv.setXY(i*2+1,x,0)}}
  for(const m of[l1,l2]){m.castShadow=true;m.receiveShadow=true;m.frustumCulled=false;m.visible=false;TELO.add(m)}
  // первая обмотка смотрит от камеры: проверка стороны ниже, в list()
  function list(t,hr,hl){const e=io(cl(t)),A=1.5*Math.sin(PI*cl(t)),p=l1.geometry.attributes.position.array;let x=-T/2,z=-T/2+T*.3;const w=1-Math.min(ss(0,.16,t),1-ss(.84,1,t));
    for(let i=0;i<=NX;i++){const s=i/NX;if(i){const q=cl(PI*e+A*(.42-s),0,PI);x+=Math.cos(q)*W/NX;z+=Math.sin(q)*W/NX}
      const d=t<.5,px=-T/2+(d?1:-1)*s*W,pz=-T/2+vys(d?hr:hl,1,s)+.004;const X=mix(x,px,w),Zz=Math.max(mix(z,pz,w),-T/2+vys(X>-T/2?hr:hl,1,Math.abs(X+T/2)/W)+.004);p.set([X,H/2,Zz,X,-H/2,Zz],i*6)}
    l1.geometry.attributes.position.needsUpdate=true;l1.geometry.computeVertexNormals();l2.geometry.setAttribute('normal',l1.geometry.attributes.normal)}
  // карточки событий для рождения
  const karty=[],kg=new THREE.PlaneGeometry(W,H),km=tr.map(t=>{const m=new THREE.MeshStandardMaterial({map:t,roughness:.6,side:THREE.DoubleSide});m.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace('#include <map_fragment>','vec2 mu=vMapUv;if(!gl_FrontFacing)mu.x=(floor(mu.x*1.9999)+1.-fract(mu.x*1.9999))*.5;diffuseColor*=texture2D(map,mu);')};return m});
  const kgs=[0,.5].map(o=>{const g=kg.clone(),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setX(i,u.getX(i)*.5+o);return g});
  const KG=new THREE.Group;S.add(KG);for(let i=0;i<50;i++){const m=new THREE.Mesh(kgs[i%2],km[i%9]);m.castShadow=i%3==0;const y=1-2*(i+.5)/50,r=Math.sqrt(1-y*y),a=i*2.39996;m.userData={d:new THREE.Vector3(Math.cos(a)*r,y,Math.sin(a)*r),z:-T/2+T*(i+.5)/50,i};KG.add(m);karty.push(m)}
  // частицы
  const NP=260,GP={konfetti:new THREE.PlaneGeometry(.06,.035),lepestki:new THREE.CircleGeometry(.036,7),kapli:new THREE.SphereGeometry(.025,14,10),pudra:new THREE.PlaneGeometry(.28,.28),iskry:new THREE.CircleGeometry(.014,10)},pm=new THREE.MeshBasicMaterial({side:THREE.DoubleSide}),km2=new THREE.MeshStandardMaterial({roughness:.22}),pud=new THREE.MeshBasicMaterial({map:tx(oblako()),transparent:true,depthWrite:false,opacity:.4}),pi={},dm=new THREE.Object3D;GP.lepestki.scale(1,.6,1);
  for(const k in GP){const m=new THREE.InstancedMesh(GP[k],k=='kapli'?km2:k=='pudra'?pud:pm,NP);m.count=0;m.frustumCulled=false;S.add(m);pi[k]={m,a:[]}}
  function vybros(v,c,n,sila=1,cx=0){if(ty)return;const P=pi[v],col=new THREE.Color;P.a=[];for(let i=0;i<n;i++){const a=Math.random()*2*PI,r=Math.random();const isk=v=='iskry';P.a.push({x:cx+Math.cos(a)*r*1.3,y:Math.sin(a)*r*.7,z:.15,vx:Math.cos(a)*(isk?.5:2.3)*(.3+Math.random())*sila,vy:(Math.sin(a)*(isk?.4:1.7)*(.3+Math.random())+(isk?.7:.9))*sila,vz:(.8+Math.random()*2.2)*sila,g:isk?-.25:v=='kapli'?2.6:v=='pudra'?.12:1.5,t:0,l:(isk?2.6:1.7)*(.6+Math.random()*.7),s:.6+Math.random()*1.5,r:Math.random()*9});P.m.setColorAt(i,col.set(c[i%c.length]))}P.m.instanceColor.needsUpdate=true}
  function chast(dt){for(const k in pi){const P=pi[k];let j=0;for(const q of P.a){q.t+=dt;const d=Math.exp(-dt*1.5);q.vx*=d;q.vy=q.vy*d-q.g*dt;q.vz*=d;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;const s=q.t>=q.l?0:q.s*ss(0,.12,q.t)*(1-ss(q.l*.6,q.l,q.t));dm.position.set(q.x,q.y,q.z);const pl=k=='iskry'||k=='kapli'||k=='pudra';dm.rotation.set(pl?0:q.r+q.t*5,pl?0:q.r*2+q.t*4,q.r);dm.scale.setScalar(k=='pudra'?s*(1+q.t*1.6):s);dm.updateMatrix();P.m.setMatrixAt(j++,dm.matrix)}P.m.count=j;P.m.instanceMatrix.needsUpdate=true}}
  // состояние
  const st={rod:start,otk:0,hoch:0,k:0,flip:null,ry:0,vy:.55,rx:.04,tx:0,ty:0,vsp:0,drag:null,pokoj:0,osh:0,kadr:0,shag:0,ob:null,fz:0,vz:1};const PO=.8,OB=7,PK=.7;let avt=avto;const RT=5.0;
  const ty=matchMedia('(prefers-reduced-motion:reduce)').matches;if(ty){st.rod=RT;avt=false;st.vy=0;hod=null}if(hod){avto=avt=false;st.vy=0}
  const fon=v=>fonEl.style.setProperty('--fon',v),soobsh=()=>naSmenu({otkryta:!!st.hoch,k:st.k,rod:st.rod>=RT});
  function obl(v){for(const m of foil)m.uniforms.k.value=v==2?1:0;st.vsp=Math.max(st.vsp,.2)}
  // прокрутка p 0..1: полный оборот → чёрный лак → блик → раскрылась; назад всё в обратном порядке. Рука главнее: сама открывает и закрывает только при переходе порога
  const OTK=.8,ZAK=.74;let pp=-1,nado=null,byl=false;
  const ugol=p=>2*PI*ss(.04,.32,p)-.34*ss(.32,.42,p)+.68*ss(.55,.78,p)-.34*ss(.76,.8,p);
  function poHodu(dt){const p=hod();if(pp<0)pp=p;pp+=(p-pp)*(1-Math.exp(-dt*7));
    if(!byl&&p>OTK){byl=true;nado=1}else if(byl&&p<ZAK){byl=false;nado=0}
    if(nado===1&&pp>OTK-.03){otkryt();if(st.hoch)nado=null}else if(nado===0){zakryt();if(!st.hoch)nado=null}
    for(const m of foil){m.uniforms.k.value=cl((pp-.36)/.2);m.uniforms.lak.value=mix(-.35,1.95,cl((pp-.57)/.21))}}
  const polyot=()=>vybros(SOB[st.k].v,SOB[st.k].c,SOB[st.k].v=='iskry'?240:150);
  function otkryt(){if(st.rod<RT||st.hoch)return;st.hoch=1;st.ry=((st.ry+PI)%(2*PI)+2*PI)%(2*PI)-PI;st.fz=1;st.ob=null;st.jd=true;soobsh()}
  function zakryt(){if(!st.hoch||st.flip)return;st.hoch=0;st.fz=0;fon('transparent');soobsh()}
  function list_(d){if(!st.hoch)return otkryt();if(st.flip||st.otk<.98)return;const n=st.k+d;if(n<0)return zakryt();if(n>=SOB.length)return zakryt();st.flip={d,t:0,a:st.k,b:n};const lo=Math.min(st.k,n);l1.material.map=tr[lo];l2.material.map=tr[lo+1];l1.visible=l2.visible=true;if(d>0)bR.top.material.map=tr[n];else bL.top.material.map=tr[n];st.k=n;fon(SOB[n].bg);soobsh()}
  function rozhd(){st.rod=0;st.hoch=st.otk=0;st.flip=null;l1.visible=l2.visible=false;st.k=0;bR.top.material.map=bL.top.material.map=tr[0];fon('transparent');st.hlop=0;soobsh()}
  let IW=0,IH=0;const razmer=()=>{const w=host.clientWidth,h=host.clientHeight;if(w==IW&&h==IH)return;IW=w;IH=h;R.setSize(w,h);K.aspect=w/h;K.updateProjectionMatrix()};
  function kadr(dt,ris=true){razmer();st.pokoj+=dt;
    if(st.rod<RT+.01){st.rod+=dt;if(st.rod>=RT)soobsh()}const r=st.rod;
    if(avt&&r>RT&&!st.drag){st.shag+=dt;if(st.hoch&&st.otk>.98&&!st.flip&&st.shag>(st.k?3.4:4.6)){st.shag=0;list_(1);if(!st.hoch)st.shag=0}}
    else if(avto&&!avt&&st.pokoj>14&&!ty){avt=true;st.shag=0}
    st.vsp*=Math.exp(-dt*2.6);for(const m of foil)m.uniforms.vsp.value=st.vsp;
    // рождение
    const granica=host.closest("#kniga-kejs")?3.9:4.35;KG.visible=r<granica;TELO.visible=r>=3.9;
    if(KG.visible){const g=Math.min(1,K.aspect/1.1),RR=2.15*(.62+.38*g);KG.rotation.y=(1-io(cl((r-2.1)/1.7)))*(r*1.1+.4);KG.rotation.x=.22*(1-ss(2.4,3.6,r));for(const m of karty){const{d,z,i}=m.userData,a=back(cl((r-i*.014)/.95)),q=io(cl((r-2.15-i*.017)/1.05));const s=mix(cl(a,.001,1.2)*.29,1,q);const vih=Math.sin(PI*q)*.9;
        m.position.set(d.x*RR*a*(1-q)+Math.cos(q*7+i)*vih*.5,d.y*RR*a*(1-q)+Math.sin(q*7+i)*vih*.4,mix(d.z*RR*a,z,q)+vih*.6);m.scale.setScalar(s);
        const A=Math.atan2(d.x,d.z);m.rotation.set(-d.y*.7*(1-q),A*(1-q)+(1-q)*q*5,(1-q)*q*2)}}
    if(r>4.45&&!st.hlop){st.hlop=1;st.vsp=.22;st.ry=0;vybros('konfetti',['#ff2f87','#ffe14a','#29e0c8','#6a4bff','#ff8a2f','#fff'],130,.85)}
    const sl=host.closest("#kniga-kejs") ? 0 : r<4.45?1-Math.pow(cl((r-3.9)/.55),3):0;
    // открытие
    const cel=st.hoch&&Math.abs(st.ry)<.05?1:0;st.osh=cl(st.osh+(cel?dt/1.5:-dt/1.25));const o=st.otk=io(st.osh);if(st.jd&&o>.93){st.jd=false;polyot()}
    if(st.flip){const f=st.flip;f.t+=dt/1.05;const t=cl(f.t);if(t>=1){bR.top.material.map=bL.top.material.map=tr[f.b];l1.visible=l2.visible=false;st.flip=null;polyot()}}
    const kk=st.flip?mix(st.flip.a,st.flip.b,io(cl(st.flip.t))):st.k,hl=T*mix(.24,.72,kk/(SOB.length-1)),hr=T-hl;if(st.flip)list(st.flip.d>0?cl(st.flip.t):1-cl(st.flip.t),hr,hl);
    const a=-PI/2-PI/2*o,b=-PI*o;gS.position.set(0,0,-T/2);gS.rotation.y=a;gB.position.set(0,0,-T/2-sl*2.2);gF.position.set(T*Math.cos(a),0,-T/2-T*Math.sin(a)+sl*2.6);gF.rotation.y=b;gS.position.x=-sl*.7;
    bR.set(hr,o,-T/2*o,1);bL.set(hl,o,-T/2*o,-1);
    if(hod)poHodu(dt);
    // поворот
    if(st.hoch){st.ry*=Math.exp(-dt*5);if(Math.abs(st.ry)<.002)st.ry=0;if(st.fz&&Math.abs(st.ry)<.35){st.fz=0;fon(SOB[st.k].bg)}}
    else if(avt&&!st.drag&&o<.02&&r>4.45){
      if(!st.ob){const n=((st.ry+PI)%(2*PI)+2*PI)%(2*PI)-PI;st.ob={t:0,a:n,d:OB*(2*PI-n)/(2*PI)}}
      const q=st.ob;if(st.vz)q.t+=dt;const u=cl((q.t-PO)/q.d);st.ry=q.a+(2*PI-q.a)*u*u*(3-2*u);if(q.t>PO+q.d+PK){st.shag=0;otkryt()}}
    else if(hod&&!st.drag&&o<.02&&r>4.45&&(st.pokoj>1.6||!st.ruka)){st.ruka=0;const c=ugol(pp)+.05*Math.sin(performance.now()/1400),e=((c-st.ry+PI)%(2*PI)+2*PI)%(2*PI)-PI;st.ry+=e*(1-Math.exp(-dt*6));st.vy=0}
    else if(!st.drag&&o<.02&&r>4.45){st.ob=null;st.ry+=st.vy*dt;st.vy+=((ty||hod?0:.62)-st.vy)*Math.min(1,dt*1.2);}
    st.rx+=((st.hoch?-.30:.05)-st.rx)*Math.min(1,dt*3);
    B.rotation.set(st.rx+st.ty*.10*(st.drag?0:1),st.ry+st.tx*.16*(st.hoch?1:.3),0);TELO.position.x=mix(-W/2,T/2,o);B.position.y=(st.hoch||r<RT?0:Math.sin(st.pokoj*1.3)*.03);
    const nw=mix(2.55,W*2+.55,o),nh=mix(3.25,3.05,o),tg=Math.tan(13*PI/180);const roj=1-ss(3.4,4.6,r),dist=Math.max(mix(nh,5.9,roj)/2/tg,mix(nw,3.7,roj)/2/tg/K.aspect)+.9;const[zx,zy,ox=0,oy=0,zm=1]=sdvig(IW,IH);K.position.set(0,0,dist/mix(zm,1,o));K.lookAt(0,0,0);K.setViewOffset(IW,IH,-mix(zx,ox,o)*IW,-mix(zy,oy,o)*IH,IW,IH);
    chast(dt);if(ris)R.render(S,K);st.kadr++}
  obl(1);fon('transparent');
  const c=R.domElement;c.style.touchAction='pan-y';let sx=0,put=0;const ruka=()=>{avt=false;st.pokoj=0;st.ruka=1};
  host.addEventListener('pointermove',e=>{const q=host.getBoundingClientRect();st.tx=((e.clientX-q.left)/q.width-.5)*2;st.ty=((e.clientY-q.top)/q.height-.5)*2;if(st.drag){const d=e.clientX-sx;sx=e.clientX;put+=Math.abs(d);st.sum+=d;if(!st.hoch){st.ry+=d*.009;st.vy=cl(d*.5,-7,7)}ruka()}});
  c.addEventListener('pointerdown',e=>{st.drag=1;st.sum=0;sx=e.clientX;put=0;c.setPointerCapture(e.pointerId)});
  const vverh=e=>{if(!st.drag)return;st.drag=null;ruka();if(e.type=='pointercancel')return;if(st.hoch){if(put<8){const q=c.getBoundingClientRect();list_(e.clientX>q.left+q.width/2?1:-1)}else if(Math.abs(st.sum)>40)list_(st.sum<0?1:-1)}else if(put<8)otkryt()};c.addEventListener('pointerup',vverh);c.addEventListener('pointercancel',vverh);
  let vid=true;new IntersectionObserver(q=>{const e=q[q.length-1];vid=e.isIntersecting;st.vz=e.intersectionRatio>=.45},{threshold:[0,.45,.5]}).observe(host);
  if(!ruchnoj){let p=performance.now();const krug=n=>{const d=Math.min(.05,(n-p)/1000);p=n;if(vid&&!document.hidden)kadr(d);requestAnimationFrame(krug)};requestAnimationFrame(krug)}
  soobsh();
  return{otkryt:()=>{ruka();otkryt()},zakryt:()=>{ruka();zakryt()},vpered:()=>{ruka();list_(1)},nazad:()=>{ruka();list_(-1)},zanovo:()=>{avt=avto&&!ty;st.shag=0;rozhd()},oblozhka:v=>{ruka();obl(v)},kadr,st}
}
