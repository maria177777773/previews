/* Standalone, no dependencies. await BarsikMotion(canvas, 'matilda2', {base:'frames/'})
   returns {seek(seconds), play(), pause(), destroy(), image, name}. One owner per canvas.
   Scene coordinates are in 960 × 640 design pixels. Time is absolute, in seconds. */
(function(){
'use strict';
const W=1536,H=1024,S=W/960, STEP=8, COLS=W/STEP+1, ROWS=H/STEP+1;
const {sin,cos,PI}=Math;
const clamp=x=>Math.max(0,Math.min(1,x)), smooth=x=>(x=clamp(x),x*x*(3-2*x));
const rise=(t,start,end)=>smooth((t-start)/(end-start));
const bell=(t,mid,width)=>Math.exp(-(((t-mid)/width)**2));
const pulse=(t,...hits)=>Math.max(0,...hits.map(c=>bell(t,c,.115)-.42*bell(t,c+.19,.13)));
function buffer(w=W,h=H){
 const c=document.createElement('canvas'); c.width=w;c.height=h;return c.getContext('2d');
}
async function load(url){
 const i=new Image();i.src=url;await i.decode();return i;
}
// One WebGL context across all shots. Meshes are continuous across tile boundaries.
let device;
function gpu(){
 const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;
 const gl=canvas.getContext('webgl',{alpha:false,antialias:false,depth:false,stencil:false});
 if(!gl)return null;
 const program=gl.createProgram();
 function compile(type,source){
  const shader=gl.createShader(type);
  gl.shaderSource(shader,source);gl.compileShader(shader);gl.attachShader(program,shader);
  gl.deleteShader(shader);
 }
 compile(gl.VERTEX_SHADER,'attribute vec2 xy,uv; varying vec2 tex; void main(){tex=uv;gl_Position=vec4(xy*vec2(2./1536.,-2./1024.)+vec2(-1.,1.),0.,1.);}');
 compile(gl.FRAGMENT_SHADER,'precision highp float; varying vec2 tex; uniform sampler2D frame; void main(){gl_FragColor=texture2D(frame,tex);}');
 gl.linkProgram(program);
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))return null;
 gl.useProgram(program);
 const indices=[],uv=[];
 for(let j=0;j<ROWS;j++)for(let i=0;i<COLS;i++){
  uv.push(i/(COLS-1),j/(ROWS-1));const a=j*COLS+i,b=a+COLS;
  if(i<COLS-1&&j<ROWS-1)indices.push(a,b,a+1,a+1,b,b+1);
 }
 function attr(name,data){
  const id=gl.getAttribLocation(program,name);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
  gl.enableVertexAttribArray(id);gl.vertexAttribPointer(id,2,gl.FLOAT,false,0,0);
  if(data)gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);
 }
 attr('uv',uv);attr('xy');
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());
 gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices),gl.STATIC_DRAW);
 gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();device=null});
 return {canvas,gl,texture(img){
  const tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);
  for(const p of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,p,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
  return tx;
 },draw(tex,vertices){
  gl.bindTexture(gl.TEXTURE_2D,tex);
  gl.bufferData(gl.ARRAY_BUFFER,vertices,gl.DYNAMIC_DRAW);
  gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);
 }};
}
// Canvas-only fallback. Inverse bilinear grid, with premultiplied colour sampling.
function software(source){
 const ctx=buffer();ctx.drawImage(source,0,0);
 const out=ctx.getImageData(0,0,W,H),dst=new Uint32Array(out.data.buffer),src=dst.slice();
 for(let i=0;i<src.length;i++){
  let c=src[i],a=c>>>24;
  if(a<255)src[i]=a<<24|((c&0xff00ff)*a>>>8&0xff00ff)|((c&65280)*a>>>8&65280);
 }
 const mix=(a,b,f)=>(((a&0xff00ff)*(256-f)+(b&0xff00ff)*f)>>>8&0xff00ff)|
   (((a>>>8&0xff00ff)*(256-f)+(b>>>8&0xff00ff)*f)&0xff00ff00);
 return (target,v)=>{
  for(let y=0;y<H;y++){
   const j=y>>3,q=(y&7)/8;
   let u=0,w=0;
   for(let i=0;i<COLS;i++){
    const a=(j*COLS+i)*2,b=a+COLS*2;
    const r=i*16-v[a]*(1-q)-v[b]*q,s=y*2-v[a+1]*(1-q)-v[b+1]*q;
    if(i){
     const dx=(r-u)/8,dy=(s-w)/8;
     for(let x=i*8-8;x<i*8;x++,u+=dx,w+=dy){
      let xx=Math.min(W-1.001,Math.max(0,u)),yy=Math.min(H-1.001,Math.max(0,w));
      const k=(yy|0)*W+(xx|0),fx=(xx%1*256)|0,fy=(yy%1*256)|0;
      let c=mix(mix(src[k],src[k+1],fx),mix(src[k+W],src[k+W+1],fx),fy);
      const alpha=c>>>24;
      if(alpha>0&&alpha<255)c=alpha<<24|((c&255)*255/alpha)|(((c>>8&255)*255/alpha)<<8)|(((c>>16&255)*255/alpha)<<16);
      dst[y*W+x]=c;
     }
    }
    u=r;w=s;
   }
  }
  ctx.putImageData(out,0,0);target.drawImage(ctx.canvas,0,0);
 };
}
const rest=new Float32Array(COLS*ROWS*2);
for(let n=0;n<rest.length/2;n++){rest[n*2]=n%COLS*STEP;rest[n*2+1]=Math.floor(n/COLS)*STEP}
class Layer {
 constructor(image){
  this.image=image;this.v=rest.slice();this.channels=[];
  if(device)this.texture=device.texture(image);
 }
 field(weight,signal){
  const points=[],weights=[];
  for(let n=0;n<rest.length;n+=2){
   const x=rest[n]/S,y=rest[n+1]/S,w=weight(x,y);
   if(w&&(this.matte||(x>0&&x<960&&y>0&&y<640))){points.push(n);weights.push(w*S)}
  }
  this.channels.push({p:new Uint16Array(points),w:new Float32Array(weights),signal});
 }
 pin(x,y,rx,ry,fn,core=.13){
  this.field((a,b)=>{const r=((a-x)/rx)**2+((b-y)/ry)**2;
   return r>=1?0:smooth((1-Math.sqrt(r))/(1-core))},fn);
 }
 pose(t){
  const v=this.v;v.set(rest);const ease=rise(t,0,.26);
  for(const {p,w,signal} of this.channels){
   const [dx,dy]=signal(t);
   for(let i=0;i<p.length;i++){const k=p[i];v[k]+=dx*w[i]*ease;v[k+1]+=dy*w[i]*ease}
  }
 }
 point(x,y){
  let i=(Math.round(y*S/STEP)*COLS+Math.round(x*S/STEP))*2;
  return [x+(this.v[i]-rest[i])/S,y+(this.v[i+1]-rest[i+1])/S];
 }
 draw(ctx){
  if(device)device.draw(this.texture,this.v);
  else (this.fallback??=software(this.image))(ctx,this.v);
 }
 dispose(){if(device)device.gl.deleteTexture(this.texture)}
}
function light(c,x,y,r,p,color='255,173,50'){
 if(p<=.001)return;
 const g=c.createRadialGradient(x,y,0,x,y,r);
 g.addColorStop(0,'rgba('+color+','+p+')');g.addColorStop(.43,'rgba('+color+','+p*.43+')');
 g.addColorStop(1,'rgba('+color+',0)');
 c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);
}
function scene(name,bg,fg){
 const effects=[],fx=f=>effects.push(f);
 const move=(l,x,y,rx,ry,dx,dy,f,core)=>l.pin(x,y,rx,ry,t=>[dx*f(t),dy*f(t)],core);
 const breath=t=>sin(2.06*t)*.8+.2*sin(4.12*t);
 const tail=(l,x,y,rx,ry,dx,dy,phase=0)=>l.pin(x,y,rx,ry,t=>[
  dx*(sin(2.25*t+phase)*.7+.3*sin(3.4*t)),dy*(sin(2.25*t-.95+phase)*.8+.2*sin(4.5*t))],.27);
 const ear=(l,x,y,r,flip=1,delay=0)=>move(l,x,y,r,r*1.18,r*.155*flip,r*.087,t=>pulse(t,1.18+delay,1.51+delay,4.8+delay,6.15+delay));
 function eyes(l,list,times,fur='#ba6328'){
  fx((c,t)=>{
   const a=Math.max(...times.map(k=>smooth(1-Math.abs(t-k)/.155)*1.35));
   if(a<.003)return;
   for(const [x,y,rx,ry,angle=0] of list){
    c.save();c.translate(...l.point(x,y));c.rotate(angle);c.scale(rx,ry);
    c.beginPath();c.ellipse(0,0,1.04,1.07,0,0,PI*2);c.clip();
    const g=c.createLinearGradient(0,-1,0,1);
    g.addColorStop(0,fur);g.addColorStop(.62,fur);g.addColorStop(1,fur);
    const h=-1.13+1.27*Math.min(a,1);
    c.fillStyle=g;c.beginPath();c.moveTo(-1.2,-1.2);c.lineTo(1.2,-1.2);
    c.lineTo(1.2,h-.25);c.quadraticCurveTo(0,h+.34,-1.2,h-.25);c.fill();
    if(a>.74){c.globalAlpha=clamp((a-.74)*3.85);c.fillRect(-1.2,h-.25,2.4,1.3)}
    c.globalAlpha=clamp(a*2);c.strokeStyle='#351d1e';c.lineWidth=.155;c.beginPath();
    c.moveTo(-1.1,h-.25);c.quadraticCurveTo(0,h+.34,1.1,h-.25);c.stroke();c.restore();
   }
  });
 }
 function glow(l,x,y,r,p=.4,phase=0,color){
  fx((c,t)=>{c.save();c.globalCompositeOperation='screen';
   light(c,...l.point(x,y),r,p*(.62+.19*sin(5*t+phase)+.13*sin(12*t+phase)+.06*sin(21*t)),color);c.restore()});
 }
 function fly(dx,dy,period,y0,extent){
  fg.field(()=>1,t=>[dx*rise(t,0,7.6),-dy*sin(t*period)-dy*.23*sin(2*t*period)]);
  for(const k of [0,1])fg.field((x,y)=>rise(y,y0-40,y0+60)*(k?sin:cos)(x*.021)*(.3+.7*Math.abs(x/extent-.5)*2),
    t=>[0,(k?cos:sin)(3.2*t)*5.2]);
 }
 function river(right){
  for(const k of [0,1])bg.field((x,y)=>rise(y,299,376)*(1-rise(x,right-50,right))*(1-rise(y,606,640))*(k?cos:sin)(y*.33+sin(x*.048)*.9),
   t=>[(k?cos:sin)(t*2.45)*2.1,(k?sin:cos)(t*2.45)*.38]);
 }
 if(name.startsWith('matilda')){
  const near=name==='matilda2',bye=name==='matilda3';
  river(near?477:547);
  glow(bg,near?875:894,near?72:165,near?89:63,.39);
  if(!near){
   move(bg,794,306,76,65,-1.6,-2.2,breath);
   tail(bg,873,238,39,56,-4,5);
   ear(bg,bye?788:763,24,1,.64);
   if(!bye)eyes(bg,[[752,264,6,8,.4],[736,268,2.7,5,.15]],[2.45,5.33],'#e3d8df');
   move(bg,858,154,23,73,2.3,0,t=>sin(1.8*t));
  }else{
   move(bg,717,289,148,112,-3.4,-5,breath);
   move(bg,628,237,139,108,-2.3,5.8,t=>rise(t,.3,2.3)-rise(t,3.9,6.7),.54);
   tail(bg,843,162,71,91,-6,9);
   ear(bg,590,151,44,1,.68);ear(bg,545,184,33,-1,1.82);
   // The upper lash on Matilda's near eye has a sharp outside corner.
   // Borrow the cheek texture, using contours traced inside the original fur.
   fx((c,t)=>{
    const a=clamp(Math.max(...[2.48,5.87].map(k=>smooth(1-Math.abs(t-k)/.19)*1.32)));
    if(!a)return;
    const [x,y]=bg.point(623,251);
    c.save();c.translate(x-623,y-251);
    for(const [path,left,top,w,h,tilt] of [
     ['M604 247 Q604 231 623 231 Q634 231 640 227 C638 249 636 266 623 273 Q613 276 604 247',604,227,36,48,-8],
     ['M574 259 Q587 254 602 280 L602 286 Q588 285 583 267 Z',574,255,28,31,15]]){
     c.save();const lid=new Path2D(path);c.clip(lid);
     const tone=c.createLinearGradient(left,top,left+w*.35,top+h);
     tone.addColorStop(0,'#a88c90');tone.addColorStop(.57,'#d1bcc4');tone.addColorStop(1,'#f5e3dd');
     const v=top-7+a*(h*.56+7);
     c.beginPath();c.moveTo(left,top-12);c.lineTo(left+w,top-12);
     c.lineTo(left+w,v+tilt*.5);c.quadraticCurveTo(left+w*.53,v+7,left,v-tilt*.5);c.closePath();
     c.save();c.clip();c.fillStyle=tone;c.fillRect(left,top,w,h);c.restore();
     if(a>.62){c.globalAlpha=clamp((a-.62)/.38);c.fillStyle=tone;c.fillRect(left,top,w,h);
      c.globalAlpha*=.18;c.drawImage(bg.image,657*S,203*S,w*S,h*S,left,top,w,h)}
     c.globalAlpha=clamp(a*3);c.lineWidth=2.2;c.strokeStyle='#49323b';
     c.beginPath();c.moveTo(left,v-tilt*.5);c.quadraticCurveTo(left+w*.53,v+7,left+w,v+tilt*.5);c.stroke();c.restore();
    }
    c.restore();
   });
   move(bg,808,92,28,100,2.6,0,t=>sin(1.84*t));
  }
  if(name==='matilda1'){
   fly(34,9,1.73,375,400);
   move(fg,207,333,61,61,2.1,-2.8,breath);
   ear(fg,193,218,25,-1);ear(fg,234,212,22,1,1.56);
   tail(fg,112,308,51,57,9,-8);
   tail(fg,106,256,92,42,-2,10,.3);
   eyes(fg,[[234,255,7,7,-.3],[257,249,4,7,-.4]],[1.72,4.64]);
   glow(fg,69,368,47,.72);glow(fg,298,403,11,.44,1,'255,245,207');
  }else if(near){
   fly(0,6,1.83,422,607);
   tail(fg,119,270,82,109,13,-12);
   tail(fg,82,185,140,71,-3,15,1.1);
   move(fg,298,315,112,115,3.7,-4.3,breath);
   ear(fg,233,100,44,-1);ear(fg,303,85,38,1,2.1);
   eyes(fg,[[318,169,14,14,-.32],[355,157,7,13,-.4]],[1.64,4.44,4.8]);
   glow(fg,52,405,83,.78);glow(fg,466,445,28,.42,2,'235,251,255');
  }else{
   fly(49,10,1.55,350,308);
   tail(fg,132,306,31,40,6,-6);
   tail(fg,117,266,53,27,-1,8,.4);
   move(fg,189,320,39,39,1.6,-2.1,breath);ear(fg,169,236,18,-1);
   move(fg,245,273,24,33,6,3,t=>sin(t*7.45)*(.26+.74*(1-rise(t,2.6,4.4))),.43);
   eyes(fg,[[203,260,5,5,-.38],[217,255,3,4,-.44]],[1.78,4.67]);
   glow(fg,95,343,32,.67);
  }
 }
 // Whiskers extend beyond the dense fur mask. Share the local muzzle
 // displacement across the boundary, tapering off along the fine tips.
 const roots={
  dom1:[621,276,30,29],dom2:[514,351,45,38],dom3:[572,397,67,55],
  lida1:[501,263,33,33],lida2:[542,365,58,44],lida4:[616,441,38,28]
 };
 if(roots[name]){
  const [x,y,rx,ry]=roots[name],ties=[];
  for(let k=0;k<rest.length;k+=2){
   const r=Math.hypot((rest[k]/S-x)/rx,(rest[k+1]/S-y)/ry);
   if(r<1)ties.push([k,smooth((1-r)/.55)]);
  }
  bg.attach=()=>{
   for(const [k,w] of ties){
    bg.v[k]+=(fg.v[k]-bg.v[k])*w;bg.v[k+1]+=(fg.v[k+1]-bg.v[k+1])*w;
   }
  };
 }
 // The light, snow and steam are deterministic, including when seeking backwards.
 function snow(x,y,w,h,count,shape,close=false){
  let seed=7781;
  const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const flakes=Array.from({length:count},(_,i)=>{
   const z=close?(i%5===0?1:.53):(.16+rnd()*.36);
   return [rnd(),rnd(),z,.55+rnd()*.65,rnd()*6.28];
  });
  const glass=shape&&new Path2D(shape);
  fx((c,t)=>{
   c.save();if(glass)c.clip(glass);
   c.fillStyle='#e1efff';
   for(const [u,v,z,s,angle] of flakes){
    const px=x+((w*u+sin(t*1.1+angle)*12*z+9*z*t+w)%w);
    const py=y+(h*v+(16+65*z)*s*t)%h;
    const r=s*(z*z*2.45+.46);
    if(!close&&fg.blocked?.(px,py)&&!(name==='lida6'&&t>3.86))continue;
    const alpha=(.28+.36*z)*rise(t,0,.6)*(.7+.3*sin(angle+t));
    if(r>1.5)light(c,px,py,r*1.9,alpha,'226,240,255');
    else{c.globalAlpha=alpha;c.beginPath();c.arc(px,py,r,0,2*PI);c.fill();c.globalAlpha=1}
   }
   c.restore();
  });
 }
 function steam(x,y,size,amount=1){
  fx((c,t)=>{
   c.save();c.globalCompositeOperation='screen';
   for(let j=0;j<3;j++)for(let i=0;i<22;i++){
    const u=(i/22+t*(.42+.045*j)+.31*j)%1;
    const px=x+size*(j*4-4+sin(u*8-t*2+j*.83)*u*11+4*sin(u*4-t));
    const py=y-size*58*u;
    light(c,px,py,size*(3+11*u),.085*amount*sin(PI*u)**.8,'224,213,203');
   }
   c.restore();
  });
 }
 function fire(x,y,w,h){
  for(const [i,k] of [[-.31,0],[-.075,2],[.14,4],[.33,6]]){
   bg.pin(x+i*w,y,w*.113,h*.455,t=>[.7*sin(t*8+k),h*.13*(sin(t*9+k)+.4*sin(t*15+k))]);
  }
  fx((c,t)=>{
   c.save();c.globalCompositeOperation='screen';
   const flame=.44+.19*sin(9*t)+.1*sin(13*t+1.4)+.08*cos(22*t);
   light(c,x,y,w*1.16,flame*.7,'255,119,22');
   light(c,x,y+2.1*h,w*1.05,flame*.36,'255,127,25');
   c.beginPath();
   for(const d of [-.455,-.204,.05,.30])c.rect(x+w*d,y-.44*h,w*.174,h*.79);
   c.clip();
   for(let i=0;i<8;i++){
    let u=(t*(.75+i*.033)+i*.443)%1;
    light(c,x+sin(i*29)*w*.35+sin(i+8*u)*3,y+h*(.42-u*.82),w*.15,.86*sin(PI*u),'255,215,80');
   }
   c.restore();
  });
 }
 const scarf=(x,y,rx,ry,amp)=>tail(fg,x,y,rx,ry,amp*.35,amp,.85);
 const nod=(x,y,r,dx,dy,f)=>move(fg,x,y,r,r*.95,dx,dy,f,.57);
 const wave=(x,y,r,n=1)=>move(bg,x,y,r,r*2.25,n*2.65,1,t=>sin(1.49*t)+.3*sin(3.16*t));
 const inhale=(x,y,rx,ry,amount=2.6)=>move(bg,x,y,rx,ry,-amount*.35,-amount,t=>sin(1.65*t)*.84+.16*sin(3.3*t));
 if(name==='dom1'){
  snow(0,0,960,640,430,'M0 0H654L568 136L479 232L363 334L185 421L0 625Z');
  snow(0,0,960,640,132,null,true);
  glow(bg,703,276,74,.48);glow(bg,61,471,44,.56);
  glow(bg,286,405,59,.68);glow(bg,412,239,26,.42);
  const hover=t=>sin(t*2.39);
  for(const l of [bg,fg]){
   move(l,258,493,167,142,-1.5,6.4,hover);
   move(l,492,432,192,72,0,3.1,t=>sin(t*2.39-1.1));
  }
  tail(fg,322,289,89,66,-5,17);scarf(404,276,92,38,9);
  move(fg,499,333,105,77,2,-3,breath);
  nod(570,265,93,6,3,t=>rise(t,.6,2.2)-rise(t,4.6,6.7));
  ear(fg,543,212,25,-1);eyes(fg,[[600,260,6.4,10,-.16]],[1.7,4.33]);
  move(fg,594,389,57,42,6,-7,t=>bell(t,2.8,.56)+.7*bell(t,5.62,.58));
 }
 if(name==='dom2'||name==='dom3'){
  const close=name==='dom3';
  const shift=close?7:0;
  for(const x of [525,653])wave(x+shift,close?72:104,60,x===525?1:-.82);
  glow(bg,273,close?200:228,91,.4);
  snow(close?44:64,42,93,259,66,close?'M45 56L79 33L132 64V275H45Z':'M64 88L99 57L151 90V295H64Z');
  steam(close?816:806,close?211:251,.56,.52);
  if(!close){
   fire(828,376,68,49);
   tail(fg,161,357,125,76,5,-18);scarf(288,349,105,44,8);
   move(fg,376,428,114,76,2.5,-4.2,breath);
   ear(fg,425,285,29,-1);ear(fg,464,280,21,1,1.2);
   nod(458,342,92,4,-4,t=>sin(1.61*t));
   eyes(fg,[[474,333,7.4,9,-.4],[497,323,4,8,-.5]],[1.67,3.93,6.69]);
   move(fg,484,491,67,47,7,-8,t=>bell(t,1.15,.55)+bell(t,4.68,.57));
  }else{
   fire(846,341,76,55);
   const press=t=>(1-cos(4.85*t))*.5;
   move(fg,477,540,94,63,-3,-13,press,.34);
   move(fg,558,479,61,70,3,16,press,.46);
   move(bg,489,562,85,42,0,-4,press);
   move(bg,570,519,68,38,0,5,press);
   move(fg,358,375,145,119,3,5,t=>sin(4.85*t-.55));
   nod(508,333,149,2,5,t=>sin(4.85*t-.84)*.63+.37*breath(t));
   move(fg,282,286,136,109,1,-4.5,breath);
   ear(fg,477,206,44,-1,.5);ear(fg,611,245,36,1,1.51);
   tail(fg,110,496,86,50,-6,3);
   move(fg,251,520,63,72,-3,2,t=>sin(4.85*t-1.4));
  }
 }
 if(name==='dom4'){
  fire(832,107,82,89);glow(bg,271,34,100,.34);
  snow(54,0,64,144,36,'M54 0H116V130L54 146Z');
  move(fg,396,212,207,145,-3.8,-7.4,t=>sin(1.7*t)*.82+.18*sin(3.4*t));
  move(fg,288,302,97,131,-3.5,-1,breath);
  nod(552,327,124,0,2.4,t=>sin(1.7*t-.54));
  ear(fg,526,215,36,-1,1.16);ear(fg,679,305,27,1,1.03);
  move(fg,642,399,57,43,5,-4,t=>pulse(t,2.8,5.68));
 }
 if(name==='lida1'){
  snow(0,0,189,540,117,'M0 0H184V431L145 537H0Z');
  snow(0,0,960,640,93,null,true);
  glow(bg,101,152,55,.55);glow(bg,542,208,95,.37);
  wave(865,158,32);wave(496,170,30,-1);
  inhale(730,351,104,91);move(bg,719,211,114,120,-3,4,t=>bell(t,2.28,.7)+bell(t,5.42,.8),.64);
  move(fg,403,381,97,111,3,-4,breath);
  nod(428,247,110,4,-3,t=>sin(1.63*t));
  ear(fg,382,179,33,-1);ear(fg,434,167,26,1,1.57);
  tail(fg,235,454,56,89,8,-11);scarf(241,352,117,74,9);
  eyes(fg,[[466,244,9,13,-.29],[489,234,4,12,-.31]],[1.7,4.56,6.58]);
  const knocks=[.73,1.14,1.55,4.22,4.65];
  const knock=t=>knocks.reduce((d,k)=>d-bell(t,k-.17,.112)+.22*bell(t,k,.062),0);
  move(fg,542,309,62,76,10,-6,knock,.38);
  fx((c,t)=>{c.save();c.globalCompositeOperation='screen';
   for(const k of knocks)light(c,559,301,25,.4*bell(t,k,.1),'255,221,162');c.restore()});
 }
 if(name==='lida2'){
  snow(658,0,288,273,97,'M686 0H766V82H670Z M792 0H855L880 75H792Z M665 101H765V262H726L650 212Z M793 100H880L922 186H793Z');
  wave(634,99,33);wave(894,88,33,-1);
  glow(bg,516,99,105,.41);glow(bg,712,139,29,.51);
  inhale(247,291,96,94);
  move(bg,341,147,149,156,2,3.4,t=>sin(t*1.42),.58);
  move(bg,381,407,93,107,-1.5,-2.1,t=>sin(2*t));
  move(bg,470,465,21,48,1.25,0,t=>sin(t*6.37));
  fx((c,t)=>{
   c.save();c.beginPath();c.ellipse(478,532,48,7,0,0,PI*2);c.clip();
   for(let i=0;i<3;i++){
    const u=(t*.82+i/3)%1;
    c.beginPath();c.ellipse(478,533,u*42+2,u*6+.4,0,0,PI*2);
    c.strokeStyle='rgba(186,137,92,'+(.55*(1-u))+')';c.lineWidth=.85;c.stroke();
   }
   light(c,478,531,7,.51,'255,255,241');c.restore();
  });
  nod(611,314,125,-4,6,t=>rise(t,.25,2.8)-.67*rise(t,4.3,6.87));
  move(fg,691,417,102,74,3,-3.7,breath);
  ear(fg,540,234,34,-1);ear(fg,609,222,28,1,2.3);
  tail(fg,831,441,62,64,7,-8);scarf(793,369,72,56,6);
  eyes(fg,[[560,343,10,14,-.71],[610,333,14,14,.17]],[1.7,4.35]);
 }
 if(name==='lida3'||name==='lida4'){
  const news=name==='lida3';
  snow(449,0,263,264,143,'M509 21H568V110H475Z M594 17H644L668 110H594Z M477 126H568V263H458V173Z M594 126H669L709 217H594Z');
  glow(bg,313,104,97,.38);glow(bg,529,154,32,.53);
  wave(466,91,31,-.74);wave(686,119,34,.82);
  steam(news?542:703,news?415:437,.84,.94);
  if(news){
   inhale(183,273,87,68);
   move(bg,183,162,87,91,1.4,-2.5,t=>bell(t,3,.9)+bell(t,5.77,.87),.66);
   ear(fg,360,181,22,-1);ear(fg,389,176,19,1,2.09);
   move(fg,379,303,56,60,2.2,-3.3,breath);
   nod(383,222,68,-1,-3.6,t=>rise(t,1,3)-rise(t,4.8,7.5));
   eyes(fg,[[405,214,5,8,-.28],[418,208,2.3,6,-.4]],[1.67,4.38]);
   scarf(302,278,45,34,6);tail(fg,365,370,42,25,4,-3);
   const lift=t=>rise(t,.4,6.6);
   move(bg,814,182,36,59,-7,-3,lift,.29);
   move(bg,886,166,37,62,7,-3,lift,.29);
   for(const k of [0,1])bg.field((x,y)=>x>763&&x<942&&y>259&&y<300?(k?sin:cos)(y*.54)*sin(PI*(y-259)/41):0,
    t=>[(k?cos:sin)(4*t)*1.9,0]);
   glow(bg,793,250,34,.54,1);glow(bg,906,248,34,.46,2);
   glow(bg,856,199,116,.125,1,'113,170,250');
  }else{
   inhale(202,304,82,63);inhale(324,332,100,57,1.6);
   move(fg,509,425,71,56,1.7,-2.7,breath);
   tail(fg,372,453,48,46,5,-8);
   ear(fg,613,332,23,-1);ear(fg,658,352,18,1,1.1);
   nod(597,388,77,-2,4,t=>bell(t,1.69,.6)-.8*rise(t,2.65,4.59));
   eyes(fg,[[604,413,8,6,.31],[633,420,6,4,-.6]],[1.71,5.4]);
   const push=t=>-6*bell(t,1,.46)+2*bell(t,1.67,.12)-6*rise(t,2.1,3.17);
   move(fg,581,498,51,43,.37,1,push,.42);
   fx((c,t)=>{c.save();c.globalCompositeOperation='screen';light(c,596,521,19,.96*bell(t,1.68,.16),'255,32,18');c.restore()});
  }
 }
 if(name==='lida5'){
  snow(620,0,335,275,115,'M690 0H782V68H670Z M809 0H900L923 68H809Z M667 85H782V208H645Z M813 85H924L958 166H813Z');
  glow(bg,430,54,113,.39);glow(bg,736,123,35,.55);
  wave(644,89,41,-1);
  inhale(349,306,72,75,2.2);inhale(262,396,82,60,1.8);
  const tug=t=>rise(t,.39,2.37)-.17*rise(t,2.39,3.2)+.46*rise(t,3.36,5.3)-.13*rise(t,5.46,6.7);
  // One constraint at the bite, shared by the jaw and the peak of the blanket.
  for(const l of [bg,fg])move(l,446,246,175,163,-16,-9,tug,.58);
  move(bg,381,389,166,107,-6,-7,tug);
  move(fg,554,212,116,117,-2.4,-2.8,tug);
  move(fg,656,342,119,93,1.8,-4,breath);
  ear(fg,502,117,34,-1);ear(fg,564,158,35,1,1.74);
  tail(fg,866,302,82,89,9,-13);
  scarf(745,247,76,45,8);
  eyes(fg,[[478,240,12,13,.4],[444,217,5,10,.27]],[1.65,3.77,6.23]);
 }
 if(name==='lida6'){
  snow(367,0,418,365,230,'M380 66H498V166H380Z M576 64H723L769 165H576Z M393 194H566V355H393Z M602 196H775V276H602Z M430 0H498V32H412Z M571 0H685V33H571Z');
  glow(bg,231,151,112,.45);glow(bg,494,301,28,.48);
  steam(523,492,.91,.94);
  wave(370,110,38);wave(762,98,42,-1);
  inhale(189,364,105,71,3.7);inhale(275,409,128,84,2.7);
  const spring=t=>rise(t,1.38,2.54);
  const distance=t=>rise(t,1.4,4.28);
  const dive=t=>rise(t,2.53,4.8);
  fg.field(()=>1,t=>[-16*distance(t),4*bell(t,1.35,.31)-32*spring(t)+143*dive(t)]);
  fg.field((x,y)=>x-442,t=>[-.39*distance(t),.12*dive(t)]);
  fg.field((x,y)=>y-151,t=>[.08*distance(t),-.35*distance(t)]);
  move(fg,490,195,48,68,7,-19,t=>sin(3.8*t)*(1-rise(t,1.45,2.43))*.64+rise(t,1.65,2.55),.32);
  move(fg,399,141,22,26,1,3,t=>sin(5.33*t));
  move(fg,417,167,16,23,-2,-6,t=>bell(t,1.85,.27));
  move(fg,452,164,14,23,1,-5,t=>bell(t,2.18,.27));
  // Once the hind feet and tail clear the sill, the lower sash hides the descent.
  fx((c,t)=>{
   const u=rise(t,1.63,3.96),z=1-.39*distance(t);
   const [x,y]=fg.point(460,106);
   const angle=-2.76*u-.075*sin(t*4.2)*(1-u)+.17*sin(t*8)*rise(t,3,3.9);
   c.save();c.globalAlpha=1;c.translate(x,y);
   c.scale(z*(1-.51*sin(PI*u)),z*(1-.48*bell(t,3.34,.59)));
   c.rotate(angle);
   c.drawImage(fg.brush,706/S-460,135/S-106,fg.brush.width/S,fg.brush.height/S);c.restore();
   if(t>2.49)c.drawImage(bg.image,361*S,170*S,181*S,170*S,361,170,181,170);
  });
 }

 return (c,t)=>{c.save();c.scale(S,S);c.globalAlpha=rise(t,0,.34);for(const f of effects)f(c,t);c.restore()};
}
const plates={matilda1:[0,287],matilda2:[0,81],matilda3:[41,313],lida6:[571,97],
 dom1:[425,279],dom2:[140,391],dom3:[5,261],dom4:[291,184],lida1:[277,209],lida2:[794,298],lida3:[411,231],lida4:[490,476],lida5:[635,118]};
async function BarsikMotion(canvas,name,{base='frames/',image,autoplay=true}={}){
 if(!Object.hasOwn(plates,name))throw new RangeError('Unknown shot');
 const at=plates[name];
 let urls=[base+name+'.webp',base+name+'-plate.webp'];
 // Browsers forbid pixel access to file:// images. Offline packs keep the
 // same two WebPs readable without a server, one scene at a time.
 if(location.protocol==='file:'&&new URL(base,document.baseURI).protocol==='file:'){
  urls=await new Promise((resolve,reject)=>{
   const script=document.createElement('script');
   script.src=base+'local/'+name+'.js';
   script.onload=()=>{resolve(script.images);script.remove()};
   script.onerror=()=>{reject(new Error('Unable to open '+name));script.remove()};
   document.head.append(script);
  });
 }
 const [original,patch]=await Promise.all([image||load(urls[0]),load(urls[1])]);
 canvas.width=W;canvas.height=H;
 const ctx=canvas.getContext('2d',{alpha:false});
 if(device===undefined)device=gpu();
 let bg,fg;
 if(at){
  const back=buffer(),front=buffer();
  const w=patch.width,h=patch.height/2;
  back.drawImage(original,0,0);back.drawImage(patch,0,0,w,h,...at,w,h);
  front.drawImage(patch,0,h,w,h,...at,w,h);
  const mask=front.getImageData(...at,w,h);
  for(let i=0;i<mask.data.length;i+=4)mask.data[i+3]=mask.data[i];
  front.putImageData(mask,...at);
  front.globalCompositeOperation='source-in';front.drawImage(original,0,0);
  let brush;
  if(name==='lida6'){
   // The pendulum of the tail has its own pivot above the hind legs.
   brush=buffer(125,216);
   const cut=new Path2D('M450 95 Q452 81 466 85 L514 94 L514 220 L455 220 L465 182 L475 150 L469 133 Q463 119 450 111Z');
   brush.drawImage(front.canvas,706,135,125,216,0,0,125,216);
   brush.globalCompositeOperation='destination-in';
   brush.setTransform(S,0,0,S,-706,-135);brush.fill(cut);
   const root=brush.createRadialGradient(455,106,4,455,106,15);
   root.addColorStop(0,'rgba(0,0,0,.05)');root.addColorStop(1,'rgba(0,0,0,1)');
   brush.fillStyle=root;brush.fillRect(438,80,84,146);
   front.globalCompositeOperation='destination-out';
   front.setTransform(S,0,0,S,0,0);
   front.fill(new Path2D('M451 87 C468 93 470 113 466 137 L464 145 L456 219 L518 219 L518 80 L458 80Z'));
  }
  bg=new Layer(back.canvas);fg=new Layer(front.canvas);fg.matte=true;fg.brush=brush?.canvas;
  fg.blocked=(x,y)=>{
   const u=Math.floor(x*S)-at[0],v=Math.floor(y*S)-at[1];
   return u>=0&&v>=0&&u<w&&v<h&&mask.data[(v*w+u)*4]>64;
  };
 }else bg=new Layer(original);
 const effects=scene(name,bg,fg||bg);
 let time=0,origin=0,raf=0,dead=false;
 function seek(seconds){
  if(dead)return;
  time=Math.max(0,Number(seconds)||0);origin=performance.now()-time*1000;
  if(!time){ctx.drawImage(original,0,0);return}
  const t=time,blend=rise(t,0,.26);
  bg.pose(t);fg?.pose(t);bg.attach?.();
  bg.draw(ctx);fg?.draw(ctx);
  if(device)ctx.drawImage(device.canvas,0,0);
  effects(ctx,t);
  if(blend<1){ctx.globalAlpha=1-blend;ctx.drawImage(original,0,0);ctx.globalAlpha=1}
 }
 function tick(now){
  const start=origin;
  if(now-start>=time*1000+1000/50){seek((now-start)/1000);origin=start}
  raf=requestAnimationFrame(tick);
 }
 function play(){if(!dead&&!raf){origin=performance.now()-time*1000;raf=requestAnimationFrame(tick)}}
 function pause(){cancelAnimationFrame(raf);raf=0}
 function destroy(){pause();dead=true;bg.dispose();fg?.dispose()}
 seek(0);if(autoplay)play();
 return {image:original,seek,play,pause,destroy,name,get time(){return time}};
}
globalThis.BarsikMotion=BarsikMotion;
})();
