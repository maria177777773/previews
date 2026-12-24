(() => {
'use strict';
const $ = i => document.getElementById(i);
const pol = $('polotno'), skan = $('skan'), holst = $('holst'), vest = $('vest');
const tiho = matchMedia('(prefers-reduced-motion:reduce)');
const mysh = matchMedia('(hover:hover) and (pointer:fine)');
const uzko = matchMedia('(max-width:1100px)');

/* ---------- одна волна на всю картину ---------- */
/* единицы: холст 1000 x 780. Волна живёт в мировых координатах, поэтому к горизонту мельчает */
const V = [ // амплитуда, kx, kz, скорость, фаза
  [.55, .0085, .55, .92, 0], [.27, .0150, -.95, 1.31, 1.7], [.14, .0240, 1.7, 1.83, 4.1], [.09, .0390, -2.6, 2.47, 2.6]];
const ss = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const voda = x => 392 + 86 * ss(300, 580, x);
function volna(x, y, t) {
  const d = Math.max(0, (y - voda(x)) / (780 - voda(x))), z = 1 / (d + .3), X = (x - 500) * z * .8;
  let h = 0; for (const v of V) h += v[0] * Math.sin(X * v[1] + z * v[2] * 2.2 - t * v[3] + v[4]);
  return h * (6 + 17 * d);
}
const poryv = t => .5 + .28 * Math.sin(t * .47 - 1.1) + .22 * Math.sin(t * .29 + .6); // общее дыхание 0..1

const OBSHEE = `
const vec4 V[4]=vec4[4](${V.map(v => `vec4(${v.slice(0, 4).map(n => n.toFixed(4))})`)});
const float F[4]=float[4](${V.map(v => v[4].toFixed(2))});
float voda(float x){return 392.+86.*smoothstep(300.,580.,x);}
vec3 volna(vec2 p,float t){ // высота, сдвиг вбок, наклон склона
  float w=voda(p.x),d=max(0.,(p.y-w)/(780.-w)),z=1./(d+.3),X=(p.x-500.)*z*.8,h=0.,s=0.,n=0.;
  for(int i=0;i<4;i++){float f=X*V[i].y+z*V[i].z*2.2-t*V[i].w+F[i],c=V[i].x*cos(f);h+=V[i].x*sin(f);s+=c;n+=c*(1.+float(i)*.6);}
  float A=6.+17.*d;return vec3(h*A,s*A*.7,n);
}`;

const VS = `#version 300 es
in vec2 a;out vec2 u;void main(){u=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0,1);}`;
const FS = `#version 300 es
precision highp float;
in vec2 u;out vec4 o;
uniform sampler2D kart,podl,mask,pole;
uniform float a,t,g;uniform vec4 lod,kor;uniform float mip;
const vec2 R=vec2(1000.,780.);
${OBSHEE}
float hs(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*1.7+p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,k=.5;for(int i=0;i<4;i++){s+=k*ns(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;k*=.5;}return s;}
vec3 P0(vec2 p){return texture(podl,p/R,-.6).rgb;}
float L(vec3 c){return dot(c,vec3(.3,.59,.11));}
vec2 nazad(vec2 p,vec2 c,vec4 q){vec2 d=p-c-q.xy;float s=sin(-q.z),k=cos(q.z);return c+mat2(k,s,-s,k)*d;}
void main(){
  vec2 p=(u-.5)*R/(1.+.045*a)+.5*R;
  vec2 up=clamp(p/R,.002,.998);
  vec3 F1=texture(pole,vec2(up.x,clamp(up.y,.004,.996)*.5)).rgb,F2=texture(pole,vec2(up.x,.5+clamp(up.y,.004,.996)*.5)).rgb;
  float w=voda(p.x),more=smoothstep(w-90.,w+70.,p.y),d=clamp((p.y-w)/(780.-w),0.,1.),zhiv=1.-F2.r;
  vec3 v=volna(p,t);
  // вода и небо стоят на одной волне: выше горизонта она плавно сходит на нет
  vec2 D=vec2(v.y,v.x)*smoothstep(w-230.,w+60.,p.y)*zhiv*(.82+.36*g)*a;
  // облака клубятся крупно: само небо переливается вслед ветру, у краёв холста и у моря сходит на нет
  float kraj=smoothstep(0.,170.,p.x)*smoothstep(0.,170.,R.x-p.x)*smoothstep(0.,150.,p.y);
  vec2 mo=vec2(545.,235.),mn=vec2(165.,265.);float mh=length(p-mo-mn*clamp(dot(p-mo,mn)/dot(mn,mn),0.,1.)),tih=mix(.12,1.,smoothstep(50.,280.,mh));
  tih*=mix(.05,1.,smoothstep(0.,230.,length(max(vec2(p.x-190.,170.-p.y),0.)))); // небо стихает к мачтам и к скале постепенно
  vec2 ob=vec2(ns(p*.0048-vec2(t*.25,t*.03)),ns(p*.0048+vec2(5.3-t*.25,9.1+t*.04)))-.5;
  D+=ob*vec2(74.,52.)*a*kraj*(1.-more)*tih;
  vec2 q=p-D;
  // одно течение: направление берётся из самих мазков, скорость растёт к зрителю
  vec2 nap=F1.rg*2.-1.;float sk=mix(36.*tih,(13.+40.*d)*mix(1.,.1,F2.r),more);
  nap=mix(normalize(vec2(1.,-.12)),nap,.35+.65*more);
  float ph=t/7.5+1.6*ns(p/210.)+.7*ns(p/90.+9.);
  float f1=fract(ph),f2=fract(ph+.5),k=abs(2.*f1-1.);k=k*k*(3.-2.*k);
  vec2 s=nap*sk*a;
  vec3 c1=P0(q-s*(f1-.5)),c2=P0(q-s*(f2-.5)+vec2(0.)),sr=textureLod(podl,q/R,mip).rgb;
  float raz=clamp(length(s)*.5/5.,0.,1.);
  vec3 c=sr+(mix(c1,c2,k)-sr)*mix(1.,inversesqrt(k*k+(1.-k)*(1.-k)),raz*.85);
  float yark=L(c)-L(sr);
  // свет на склонах и пена на гребнях
  float greb=smoothstep(-.1,.8,v.x/(6.+17.*d));
  c*=1.+a*more*zhiv*(.13*v.z);
  c+=a*more*zhiv*max(0.,yark)*(1.5*greb-.25)*vec3(1.,.99,.94);
  // корабль, шлюпка, чайка качаются на той же волне
  vec2 ks=nazad(p,vec2(655.,470.),kor);float as=texture(mask,ks/R).g;
  vec2 ls=nazad(p,vec2(432.,628.),lod);float lm=texture(mask,ls/R).r,al=smoothstep(.78,.97,lm),kr=smoothstep(.0,.35,lm);
  float plesk=a*smoothstep(.34,.78,ns(vec2(p.x/34.-t*.9,p.y/26.+t*.35))+.24*sin(p.x/70.-t*1.25));
  as*=1.-plesk*.85*texture(pole,vec2(ks.x/R.x,.5+.5*ks.y/R.y)).g;
  float sm=1.-plesk*.9*texture(pole,vec2(ls.x/R.x,.5+.5*ls.y/R.y)).g;al*=sm;kr*=sm;
  c=mix(c,texture(kart,ks/R,-.6).rgb,as);
  vec2 cc=vec2(203.,265.),cs=p-cc-a*vec2(15.*sin(t*.42),8.*sin(t*.63+1.)-3.);
  float ug=a*.16*sin(t*.42+1.3);cs=mat2(cos(ug),-sin(ug),sin(ug),cos(ug))*cs;cs.y-=a*abs(cs.x)*.22*sin(t*3.1)*smoothstep(-.3,.6,sin(t*.5));cs+=cc;
  c=mix(c,texture(kart,cs/R,-.6).rgb,texture(mask,cs/R).b);
  // туман и водяная пыль: цвет берётся из самой картины
  float z=1./(d+.45);
  float tm=fb(vec2(p.x*.0052*mix(1.,z*.8,more)-t*.15,p.y*.0085-t*.016)+.7*fb(p*.006+vec2(-t*.05,t*.03)));
  float gde=smoothstep(0.,w-60.,p.y)*(1.-.72*smoothstep(w+20.,w+230.,p.y));
  tm=smoothstep(.40,.84,tm)*(.55+.45*gde)*(.55+.6*g);
  vec3 tc=textureLod(kart,p/R,mip+.6).rgb;tc=mix(tc,vec3(L(tc)),.12)*1.05+.045;
  c=mix(c,tc,a*tm*.80*(1.-.45*al));
  // у кромки переносится только разница с подложкой, вода вокруг тел не тащится следом
  vec3 tl=texture(kart,ls/R,-.6).rgb;vec3 cv=c+min(tl-P0(ls),0.)*kr;c=mix(cv,mix(min(tl,cv+.015),tl,smoothstep(.955,.995,lm)),al);
  c=mix(c,tc,a*tm*.10*al);
  // радуга разгорается своими же красками
  float rd=F1.b*a*(.55+.45*sin(t*.36-.6));vec3 rs=textureLod(kart,p/R,mip-2.).rgb;
  c+=rd*((rs-L(rs))*mix(.45,1.15,smoothstep(150.,360.,p.y)*(1.-.85*smoothstep(400.,540.,p.y)))+.03);
  // порывы света
  c*=1.+a*mix(.10,.05,more)*(fb(p*.0038-vec2(t*.15,0.))-.47)*2.;
  // подпись художника стоит на месте, как краска на холсте
  float pd=smoothstep(.955,.97,u.x)*smoothstep(.94,.962,u.y);
  if(pd>0.)c*=1.-a*pd*clamp((L(textureLod(kart,u,mip-1.).rgb)-L(texture(kart,u).rgb)-.03)*3.6,0.,.8);
  o=vec4(c,1.);
}`;
/* брызги: частицы без памяти, рождаются, когда волна поднимается под ними */
const VP = `#version 300 es
precision highp float;
uniform float a,t,g,sz;uniform sampler2D mask;out float al;out float mg;
${OBSHEE}
const vec4 E[9]=vec4[9](vec4(70,452,90,1),vec4(165,455,70,1.),vec4(286,632,16,1.1),vec4(330,662,40,.8),vec4(560,694,44,.8),vec4(690,508,60,.7),vec4(800,606,70,.75),vec4(575,560,70,.8),vec4(210,690,120,.7));
float h1(float n){return fract(sin(n*12.9898)*43758.5453);}
void main(){
  float i=float(gl_VertexID),e=mod(i,9.);vec4 m=E[int(e)];mg=step(.8,h1(i+.5));
  float T=mix(1.5,2.6,h1(i))*(1.+mg*.9),q=t/T+h1(i+3.),n=floor(q),f=q-n,t0=(n-h1(i+3.))*T;
  float s=i+n*17.13;
  vec2 b=m.xy+vec2(h1(s)-.5,(h1(s+1.)-.5)*.35)*m.z*1.6;
  float pod=smoothstep(.0,.9,volna(b,t0).x/(6.+17.*max(0.,(b.y-voda(b.x))/(780.-voda(b.x))))+.25*h1(s+5.));
  float sk=m.w*mix(.55,1.25,h1(s+2.)),dt=f*T;
  vec2 v=vec2(mix(-6.,46.,h1(s+3.))+18.*g,-mix(26.,70.,h1(s+4.)))*sk*mix(1.,.45,mg);
  vec2 p=b+v*dt+vec2(6.*dt*dt,mix(26.,5.,mg)*sk*dt*dt)+vec2(0.,volna(b,t).x);
  al=a*pod*smoothstep(0.,.12,f)*(1.-smoothstep(.45,1.,f))*mix(.62,.085,mg);
  gl_PointSize=max(1.,sz*mix(mix(1.5,3.1,pow(h1(s+6.),2.))*sk,mix(34.,78.,h1(s+6.))*(.5+f),mg));
  if(mg<.5){al*=1.-smoothstep(.55,.85,textureLod(mask,p/vec2(1000.,780.),0.).r); // на людей и борт капли не садятся
    al*=smoothstep(.6,2.6,gl_PointSize);gl_PointSize=max(2.4,gl_PointSize);}
  p=(p-vec2(500.,390.))*(1.+.045*a);gl_Position=vec4(p.x/500.,-p.y/390.,0.,1.);
}`;
const FP = `#version 300 es
precision mediump float;in float al;in float mg;out vec4 o;
void main(){float r=length(gl_PointCoord-.5)*2.;float k=mix(1.-smoothstep(.35,1.,r),pow(max(0.,1.-r),1.6)*1.6,mg)*al;o=vec4(vec3(.95,.95,.9)*k,k);}`;

let gl, pr, pp, U = {}, UP = {}, gotovo = false, gruzim = false, vao, pusto;
const MIP = 5;
function kart(src) { return new Promise((da, net) => { const i = new Image(); i.onload = () => (i.decode ? i.decode() : Promise.resolve()).then(() => da(i), () => da(i)); i.onerror = net; i.src = src; }); }
function prog(v, f) {
  const p = gl.createProgram();
  for (const [k, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const h = gl.createShader(k); gl.shaderSource(h, s); gl.compileShader(h); gl.attachShader(p, h); }
  gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p) || gl.getAttachedShaders(p).map(h => gl.getShaderInfoLog(h)).join());
  return p;
}
function tekstura(n, im, mm) {
  gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
  if (mm) gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mm ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, mm ? gl.MIRRORED_REPEAT : gl.CLAMP_TO_EDGE);
}
let im;
async function zagruzka() {
  if (gruzim || tiho.matches) return; gruzim = true;
  try {
    gl = holst.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
    if (!gl) { bezGL = true; zvukKadr(); return; }
    const m = uzko.matches ? '-m' : '';
    im = await Promise.all([`raduga${m}.webp`, `voda${m}.webp`, 'maski.webp', 'pole.webp'].map(kart));
    stroim(); gotovo = true; bezGL = false; pusk();
  } catch (e) { gruzim = false; bezGL = true; zvukKadr(); console.warn('Картина осталась неподвижной:', e.message); }
}
function stroim() {
  pr = prog(VS, FS); pp = prog(VP, FP);
  for (const n of ['a', 't', 'g', 'lod', 'kor', 'mip']) U[n] = gl.getUniformLocation(pr, n);
  for (const n of ['a', 't', 'g', 'sz']) UP[n] = gl.getUniformLocation(pp, n);
  vao = gl.createVertexArray(); pusto = gl.createVertexArray(); gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const l = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
  im.forEach((x, i) => tekstura(i, x, i < 2));
  gl.useProgram(pr); ['kart', 'podl', 'mask', 'pole'].forEach((n, i) => gl.uniform1i(gl.getUniformLocation(pr, n), i));
  gl.useProgram(pp); gl.uniform1i(gl.getUniformLocation(pp, 'mask'), 2); gl.useProgram(pr);
  gl.uniform1f(U.mip, Math.log2(im[0].width / 1000 * 32)); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  razmer();
}
let mash = 1; // доля полного размера холста
function razmer() {
  const b = pol.getBoundingClientRect(), k = Math.max(1, Math.min(Math.max(devicePixelRatio || 1, 1.6), 2) * mash), w = Math.round(Math.min(b.width * k, uzko.matches ? 1100 : 1700)), h = Math.round(w * b.height / b.width);
  if (gl && w && (holst.width !== w || holst.height !== h)) { holst.width = w; holst.height = h; gl.viewport(0, 0, w, h); if (gotovo && a > .001) risuj(); }
}
const kren = (x, y, r, t) => Math.atan2(volna(x + r, y, t) - volna(x - r, y, t), 2 * r);
function telo(x, y, r, t, k, m) { // тело на волне: высота и наклон из той же функции
  const s = (.82 + .36 * poryv(t)) * a;
  return [2.2 * k * Math.sin(t * .92 + x) * s * .5, volna(x, y, t) * k * s, kren(x, y, r, t) * m * s, 0];
}
let a = 0, t = 3, cel = 0, posl = 0, raf = 0, ruka = false, sred = .016;
function risuj() {
  const g = poryv(t), L = telo(432, 640, 130, t, 1, 1.05), K = telo(655, 500, 95, t, 1.25, 1.5);
  gl.disable(gl.BLEND); gl.bindVertexArray(vao); gl.useProgram(pr);
  gl.uniform1f(U.a, a); gl.uniform1f(U.t, t); gl.uniform1f(U.g, g); gl.uniform4f(U.lod, ...L); gl.uniform4f(U.kor, ...K); gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.enable(gl.BLEND); gl.bindVertexArray(pusto); gl.useProgram(pp);
  gl.uniform1f(UP.a, a); gl.uniform1f(UP.t, t); gl.uniform1f(UP.g, g); gl.uniform1f(UP.sz, holst.width / 1000); gl.drawArrays(gl.POINTS, 0, 720);
  holst.style.opacity = Math.min(1, a / .06);
}
function kadr(n) {
  raf = 0; const shag = Math.min(.25, Math.max(0, (n - posl) / 1000)), dt = Math.min(.05, shag); posl = Math.max(n, posl);
  // слабая видеокарта: холст сам становится мельче, движение остаётся ровным
  if (a > .1) { sred += (Math.min(shag, .08) - sred) * .03; if (sred > .042 && mash > .63) { mash *= .8; sred = .016; razmer(); } }
  a += (cel - a) * (1 - Math.exp(-shag / (cel > a ? .9 : .75)));
  if (Math.abs(cel - a) < .004) a = cel;
  a = Math.max(0, a); t += dt * Math.sqrt(a);
  risuj(); zvukKadr();
  if ((a > 0 || cel > 0) && !document.hidden) raf = requestAnimationFrame(kadr);
}
function pusk() { if (gotovo && !raf && !ruka && !document.hidden && (cel > 0 || a > 0)) { posl = performance.now(); raf = requestAnimationFrame(kadr); } }

/* ---------- звук: море, ветер, скрип дышат вместе с волной ---------- */
let ac, obsh, gMore, gVeter, fVeter, gSkrip, bSkrip, vkl = true, otkryl = false, bylo = false, skripDo = 0, proshlyi = 0, kuski = [0, 1, 2, 3, 4], nk = 0, sleep = 0;
async function bufer(u) { return ac.decodeAudioData(await (await fetch(u)).arrayBuffer()); }
function sozdat() {
  ac = new (window.AudioContext || window.webkitAudioContext)();
  obsh = ac.createGain(); obsh.gain.value = 0; obsh.connect(ac.destination);
  gMore = ac.createGain(); gMore.gain.value = .6; gMore.connect(obsh);
  gSkrip = ac.createGain(); gSkrip.gain.value = .5; gSkrip.connect(obsh);
  // ветер: шум через медленно гуляющий фильтр
  const n = ac.sampleRate * 6, b = ac.createBuffer(2, n, ac.sampleRate);
  for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let x = 0, y = 0, z = 0; for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; x = .997 * x + .03 * w; y = .96 * y + .06 * w; z = x + y + w * .04; d[i] = z * .5; } const m = 9000; for (let i = 0; i < m; i++) { const k = i / m; d[i] = d[i] * Math.sqrt(k) + d[n - m + i] * Math.sqrt(1 - k); } }
  const s = ac.createBufferSource(); s.buffer = b; s.loop = true; s.loopEnd = (n - 9000) / ac.sampleRate;
  fVeter = ac.createBiquadFilter(); fVeter.type = 'bandpass'; fVeter.frequency.value = 420; fVeter.Q.value = .9;
  gVeter = ac.createGain(); gVeter.gain.value = .3; s.connect(fVeter).connect(gVeter).connect(obsh); s.start();
  bufer('more.mp3').then(b => { // два прохода внахлёст, стык не слышен
    const D = b.duration, N = 3; let k = ac.currentTime + .05;
    const prohod = () => { const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; s.connect(g).connect(gMore); g.gain.setValueAtTime(0, k); g.gain.linearRampToValueAtTime(1, k + N); g.gain.setValueAtTime(1, k + D - N); g.gain.linearRampToValueAtTime(0, k + D); s.start(k); s.onended = prohod; k += D - N; };
    prohod(); prohod();
  }).catch(() => {});
  bufer('skrip.mp3').then(b => { bSkrip = b; }).catch(() => {});
}
function zvukKadr() {
  if (!ac || ac.state !== 'running') return;
  const n = ac.currentTime, g = poryv(t), dvizh = tiho.matches ? (slushaem ? 1 : 0) : bezGL ? cel : a;
  obsh.gain.setTargetAtTime(vkl ? dvizh * dvizh * .95 : 0, n, .12);
  gMore.gain.setTargetAtTime(.5 + .4 * g, n, .3); gVeter.gain.setTargetAtTime(.16 + .5 * g * g, n, .35); fVeter.frequency.setTargetAtTime(300 + 420 * g, n, .4);
  const k = kren(432, 640, 130, t);
  if (bSkrip && dvizh > .4 && vkl && n > skripDo && k * proshlyi < 0) { // дерево скрипит, когда шлюпка переваливается
    if (nk % 5 === 0) kuski.sort(() => Math.random() - .5);
    const s = ac.createBufferSource(), v = ac.createGain(); s.buffer = bSkrip; s.playbackRate.value = .9 + Math.random() * .16; v.gain.value = .55 + .45 * g;
    s.connect(v).connect(gSkrip); s.start(n, kuski[nk++ % 5] * 4, 4); skripDo = n + 3.4;
  }
  proshlyi = k;
}
let slushaem = false, tajm = 0, zvali = false, bezGL = false;
function poprobovat() { // где браузер разрешает, море звучит сразу; где нет, один раз подсказываем
  if (zvali || bylo) return; zvali = true;
  try { if (!ac) sozdat(); if (ac.state !== 'running') ac.resume().then(proveril, () => {}); } catch (e) { return; }
  setTimeout(() => { if (ac.state === 'running') proveril(); else if (!bylo) skazat(mysh.matches ? 'Щёлкните, и море зазвучит' : 'Коснитесь, и море зазвучит', 4500); }, 700);
}
function zhest(e) { // первое касание страницы открывает звук
  if (e.type === 'keydown') otkryl = false;
  if (bylo || e.key === 'Escape') return;
  if (!ac) sozdat();
  if (ac.state !== 'running') { otkryl = true; ac.resume().then(proveril, () => {}); } else { otkryl = true; proveril(); }
}
addEventListener('pointerdown', () => { otkryl = false; }, { capture: true, passive: true });
function proveril() { if (ac.state !== 'running' || bylo) return; bylo = true; pol.setAttribute('aria-pressed', String(tiho.matches ? slushaem : vkl)); zvukKadr(); if (cel > 0 && !tiho.matches) skazat(mysh.matches ? 'Щёлкните, чтобы выключить звук' : 'Коснитесь, чтобы выключить звук', 3600); }
for (const s of ['mousedown', 'pointerup', 'touchend', 'keydown']) addEventListener(s, zhest, { capture: true, passive: true });
function skazat(s, ms) { vest.textContent = s; vest.classList.add('vidno'); clearTimeout(tajm); tajm = setTimeout(() => vest.classList.remove('vidno'), ms || 1700); }
function perekl() {
  if (tiho.matches) { slushaem = !slushaem; vkl = slushaem; if (!ac) sozdat(); ac.resume().then(() => { bylo = true; zvukKadr(); }); }
  else {
    if (otkryl) { otkryl = false; return; } // это же касание только что включило звук
    vkl = !vkl; if (!ac) sozdat(); if (vkl) ac.resume(); zvukKadr();
  }
  pol.setAttribute('aria-pressed', String(vkl)); skazat(vkl ? 'Звук включён' : 'Звук выключен');
}
pol.addEventListener('click', perekl);
pol.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') ) { e.preventDefault(); if (!e.repeat) perekl(); } });

/* ---------- когда оживает ---------- */
let nad = false, fokus = false, vidna = false;
function reshit() { cel = !tiho.matches && (nad || fokus || (!mysh.matches && vidna)) ? 1 : 0; if (tiho.matches && !zvali && (nad || fokus || (!mysh.matches && vidna))) { zvali = true; skazat(mysh.matches ? 'Щёлкните, и море зазвучит' : 'Коснитесь, и море зазвучит', 4500); } if (cel) { zagruzka(); poprobovat(); } if (bezGL) zvukKadr(); pusk(); }
pol.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') { nad = true; reshit(); } });
pol.addEventListener('pointerleave', () => { nad = false; reshit(); });
pol.addEventListener('focus', () => { fokus = pol.matches(':focus-visible'); reshit(); });
pol.addEventListener('blur', () => { fokus = false; reshit(); });
new IntersectionObserver(e => { vidna = e[e.length - 1].intersectionRatio >= .5; reshit(); }, { threshold: [0, .5, .75] }).observe(pol);
mysh.addEventListener('change', reshit); tiho.addEventListener('change', () => { slushaem = false; reshit(); });
addEventListener('resize', razmer);
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (raf) cancelAnimationFrame(raf); raf = 0; if (ac) ac.suspend(); } else { if (ac && bylo) ac.resume(); pusk(); } });
holst.addEventListener('webglcontextlost', e => { e.preventDefault(); gotovo = false; a = 0; if (raf) cancelAnimationFrame(raf); raf = 0; holst.style.opacity = 0; zvukKadr(); });
holst.addEventListener('webglcontextrestored', () => { stroim(); gotovo = true; bezGL = false; pusk(); });
if (document.readyState === 'complete') zagruzka(); else addEventListener('load', () => setTimeout(zagruzka, 60));

window.__raduga = {
  set(x, y) { ruka = true; if (raf) cancelAnimationFrame(raf); raf = 0; a = x; t = y; risuj(); return gl.getError(); },
  otpusti() { ruka = false; pusk(); },
  get a() { return a; }, get t() { return t; }, get gotovo() { return gotovo; }, get zvuk() { return { sost: ac && ac.state, vkl, grom: obsh && obsh.gain.value, skrip: nk }; }
};
})();
// подвал встаёт по левому краю рамы
(()=>{const k=document.getElementById('kartina'),f=document.querySelector('.istochniki'),v=()=>f.style.setProperty('--lev',Math.round(k.getBoundingClientRect().left+k.offsetWidth*.015)+'px');new ResizeObserver(v).observe(document.body);v();document.fonts?.ready.then(v)})();
