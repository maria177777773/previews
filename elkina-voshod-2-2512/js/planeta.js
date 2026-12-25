// Рисует один кадр заставки: звёзды, солнце, надпись, планета, атмосфера, лучи. Всё в одном шейдере и с одним тоном,
// поэтому планета сама перекрывает надпись, а свет на буквах идёт от того же солнца.
export const RAD = Math.PI / 180;
export const vek = (la, lo) => { const c = Math.cos(la * RAD); return [c * Math.sin(lo * RAD), Math.sin(la * RAD), c * Math.cos(lo * RAD)]; };
export function matr(la, lo, kr = 0) { // оси экрана в земных координатах, kr: наклон кадра
  const cl = Math.cos(lo * RAD), sl = Math.sin(lo * RAD), cf = Math.cos(la * RAD), sf = Math.sin(la * RAD), c = Math.cos(kr * RAD), s = Math.sin(kr * RAD);
  const x = [cl, 0, -sl], y = [-sl * sf, cf, -cl * sf];
  return [x.map((v, i) => v * c - y[i] * s), x.map((v, i) => v * s + y[i] * c), [sl * cf, sf, cl * cf]];
}
export const mul = (m, v) => m.map(r => r[0] * v[0] + r[1] * v[1] + r[2] * v[2]);
export const VOLN = 16, PUT = 8;
// След пути: дуги большого круга на самой сфере. uPa начало, uPb ось дуги, uPk: пройдено (рад), яркость, сила головы, точка в конце
export const SLED = `uniform vec3 uPa[${PUT}],uPb[${PUT}];uniform vec4 uPk[${PUT}];uniform float uTk;
vec3 sled(vec3 n,vec3 nx,vec3 ny,float yar){vec3 z=vec3(0.);
 for(int i=0;i<${PUT};i++){vec4 k=uPk[i];if(k.y<=.002)continue;vec3 a=uPa[i],N=uPb[i];if(abs(dot(n,N))>.10)continue;
  vec3 T=cross(N,a);float g=clamp(atan(dot(n,T),dot(n,a)),0.,k.x);vec3 r=n-(a*cos(g)+T*sin(g));float d=length(r);r/=max(d,1e-6);
  float x=d/max(length(vec2(dot(nx,r),dot(ny,r)))*uTk,1e-6),hv=exp(-(k.x-g)*5.)*k.z;
  z+=(vec3(.62,.84,1.)*smoothstep(1.7+hv,.5+hv*.6,x)*(.85+2.6*hv)+vec3(.22,.52,1.)*exp(-x*x/(26.+70.*hv))*(.22+.9*hv))*k.y;
  vec3 e=n-(a*cos(k.x)+T*sin(k.x));float q=length(e);e/=max(q,1e-6);q/=max(length(vec2(dot(nx,e),dot(ny,e)))*uTk,1e-6);
  z+=(vec3(1.)*exp(-q*q/14.)*5.+vec3(.45,.72,1.)*exp(-q*q/220.)*1.1)*k.z*k.y+vec3(.9,.96,1.)*smoothstep(4.2,2.8,q)*k.w*k.y*1.4;
  e=n-a;q=length(e);e/=max(q,1e-6);q/=max(length(vec2(dot(nx,e),dot(ny,e)))*uTk,1e-6);z+=vec3(.9,.96,1.)*smoothstep(4.2,2.8,q)*k.y*1.4;}
 return z*yar;}`;
const VS = `#version 300 es
in vec2 aQ;void main(){gl_Position=vec4(aQ,0.,1.);}`;
const FS = `#version 300 es
precision highp float;
uniform vec2 uC,uRes,uS;uniform float uR,uF,uD,uU,uPx,uE,uArc,uFade,uTA,uOg;uniform mat3 uM;uniform vec3 uL;uniform vec4 uTR;
uniform vec4 uW[${VOLN}];uniform float uWk[${VOLN}];
uniform sampler2D tA,tR,tK,tG,tB,tT;out vec4 o;
${SLED}
const float RV=.808;
vec2 uvz(vec3 n){return vec2(atan(n.x,n.z)/6.2831853+.5,.5-asin(clamp(n.y,-1.,1.))/3.14159265);}
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec3 vyv(vec3 c){c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(.4545));}
float buk(vec2 f,float l){vec2 u=(f-uTR.xy)/uTR.zw;if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)return 0.;return textureLod(tT,vec2(u.x,1.-u.y),l).r;}
void main(){
 vec2 f=gl_FragCoord.xy,g=(f-uS)/uU;float r=length(g);
 // луч и шар
 vec3 d=normalize(vec3((f-uC)/uF,-1.));float b=d.z*uD,h=b*b-uD*uD+1.,dm=sqrt(max(uD*uD-b*b,0.))-1.,px=.75/uR;
 vec3 p=vec3(0.,0.,uD)+d*(-b-sqrt(max(h,0.))),n=normalize(transpose(uM)*p);
 vec2 u=uvz(n),q2=vec2(fract(u.x+.5)-.5,u.y),a=dFdx(u),bb=dFdy(u),c1=dFdx(q2),e1=dFdy(q2);vec3 nx1=dFdx(n),ny1=dFdy(n);
 vec2 gx=abs(a.x)<abs(c1.x)?a:c1,gy=abs(bb.x)<abs(e1.x)?bb:e1;vec3 px1=dFdx(p),py1=dFdy(p);
 float al=h<=0.?smoothstep(px,-px,dm):1.;if(dm>px)al=0.;
 float az=max(r-.0,1e-4),an=atan(g.y,g.x);
 // небо: редкие мелкие звёзды
 vec3 sky=vec3(0.);{vec2 s=f/uPx/46.,i=floor(s);float k=h21(i+7.);if(k>.80){vec2 w=vec2(h21(i+1.3),h21(i+9.1))*.8+.1;float m=h21(i+3.7);
  sky+=vec3(.82,.9,1.)*smoothstep(1.15,.25,length(s-w)*46.)*(.05+.55*m*m*m*m);}}
 sky*=1.-.85*uE*exp(-r*2.2);
 // свет в пыли вокруг солнца, буквы отбрасывают в нём тени
 float ten=0.;if(uTA>.001){float j=fract(52.9829189*fract(dot(f,vec2(.06711056,.00583715))));for(int i=0;i<18;i++){float k=(float(i)+j)/18.;ten+=buk(mix(f,uS,k*.94),2.5)*(1.-k*.5);}ten=clamp(ten/18.*3.,0.,1.)*uTA;}
 float dym=.030*exp(-r*2.6)+.0010/(r*r+.0030);
 float sp=pow(.5+.5*cos(an*7.+.6),18.)+.7*pow(.5+.5*cos(an*11.-1.3),24.)+.6*pow(.5+.5*cos(an*17.+2.),30.)+.35*pow(.5+.5*cos(an*29.+.4),20.);
 vec3 fog=mix(vec3(1.,.93,.84),vec3(.62,.76,1.),smoothstep(.05,.75,r))*(dym*(.9+.55*sp*smoothstep(.02,.2,r)*exp(-r*3.)))*uE;
 sky+=fog*(1.-ten*.45);
 sky+=vec3(1.,.97,.9)*smoothstep(.026,.018,r)*40.*uE;
 // надпись: ровная заливка, цвет зависит только от расстояния до солнца, край букв ничем не выделен
 if(uTA>.001){vec2 tu=(f-uTR.xy)/uTR.zw;if(tu.x>0.&&tu.y>0.&&tu.x<1.&&tu.y<1.){float A=texture(tT,vec2(tu.x,1.-tu.y)).r,bl=1./(1.+r*r*3.2);
  sky=mix(sky,mix(vec3(.80,.90,1.08),vec3(1.7,1.62,1.48),smoothstep(.25,.95,bl))*mix(.12,1.,uE),A*uTA);}}
 // атмосфера
 vec2 kd=normalize(f-uC),sd=normalize(uS-uC);float ug=acos(clamp(dot(kd,sd),-1.,1.));
 float dl=dot(normalize(vec3(0.,0.,uD)-d*b),uL),den=smoothstep(-.25,.45,dl);
 float ryad=exp(-ug*ug*5.5)*uArc,blz=exp(-ug*ug*60.)*uArc;
 float v=max(dm,0.);vec3 atm=vec3(.13,.42,1.)*(exp(-v*230.)*1.1+exp(-v*60.)*.07)*(den*uArc*.75+ryad*.9+.04*uOg)+vec3(1.,.72,.42)*exp(-v*420.)*(ryad*.8+blz*5.);
 atm*=smoothstep(.2,.06,v);
 vec3 c=sky+(dm>-px?atm:vec3(0.));
 if(al>0.){
  float mu=max(dot(p,-d),0.),fr=1.-mu;vec2 T=vec2(8192.,4096.);float pt=max(length(gx*T),length(gy*T)),kb=(textureGrad(tK,u,gx,gy).r*255.-128.)/16.;
  float su=clamp(kb/max(pt,.12)+.5,0.,1.);vec2 X=gx*.6,Y=gy*.6;
  float re=textureGrad(tR,u,X,Y).r/RV,gl=textureGrad(tG,u,X,Y).r,N=textureGrad(tB,u,X,Y).r,H=textureGrad(tB,u,gx*7.+vec2(.0010,0.),gy*7.+vec2(0.,.0020)).r;
  float s=dot(p,uL),sk=1.-smoothstep(.0,.45,s);
  vec3 L=pow(textureGrad(tA,u,X,Y).rgb,vec3(2.2));float l=dot(L,vec3(.25,.6,.15));L=max(mix(vec3(l),L,1.32),0.)*vec3(1.08,.93,.8)*pow(max(re,.05),2.8+2.6*sk);L*=mix(vec3(1.),vec3(.62,.50,.40),smoothstep(.16,.50,l));
  vec3 W=mix(vec3(.002,.016,.080),vec3(.003,.055,.21),smoothstep(.1,.32,gl));W=mix(W,vec3(.006,.115,.235),smoothstep(.34,.80,gl));
  vec3 zr=exp(-vec3(.030,.052,.095)/(max(s,0.)+.05));float lam=smoothstep(-.05,.16,s)*(.12+.88*pow(max(s,0.),.55));
  vec3 z=mix(W,L,su)*(zr*lam*mix(4.2,2.1,smoothstep(.15,.6,s))+vec3(.03,.045,.08)*smoothstep(-.05,.5,s));
  // золотой отблеск солнца на воде у края
  vec3 V=-d,S=normalize(vec3(normalize(uS-uC)*1.,-.30)),Hh=normalize(V+S);float bk=pow(max(dot(p,Hh),0.),240.);
  z+=vec3(1.,.52,.20)*bk*(1.-su)*.75*uE*smoothstep(-.02,.2,s);
  // ночь: города
  float nn=smoothstep(.10,-.10,s);z+=(mix(vec3(.0006,.0018,.0075),vec3(.0045,.0065,.0135)*re*re,su)+(vec3(1.,.47,.13)*(N*1.0+H*.06+H*H*1.5)+vec3(1.,.76,.42)*N*N*3.4)*uOg)*nn;
  // радиоволны: кольца по самой сфере
  for(int i=0;i<${VOLN};i++){float k=uWk[i];if(k<=.002)continue;vec3 ce=uW[i].xyz;float co=dot(p,ce);if(co<.55)continue;
   float ug2=acos(min(co,1.)),F=uW[i].w;vec3 ta=normalize(ce-p*co+1e-6);float st=length(vec2(dot(px1,ta),dot(py1,ta)))*uPx,w=0.;
   for(int j=0;j<4;j++){float Rj=F-float(j)*.052;if(Rj<=0.)continue;float zt=exp(-Rj*7.5)*smoothstep(0.,.02,Rj);float dd=abs(ug2-Rj);
    w+=(smoothstep(1.35,.25,dd/max(st,1e-5))*.95+exp(-dd*95.)*.10)*zt;}
   w+=smoothstep(2.6,1.3,ug2/max(st,1e-5))*2.+exp(-ug2*ug2/(st*st*50.))*.5;
   z+=vec3(.50,.80,1.)*w*k*(1.1+1.3*smoothstep(0.,.5,s));}
  z+=sled(n,nx1,ny1,1.+.9*smoothstep(0.,.5,s));
  z=z*(1.-.25*fr*fr);
  z+=vec3(.06,.26,.85)*pow(fr,4.6)*(den*uArc*.42+ryad*.30)*smoothstep(-.2,.35,s+ryad*.25)+vec3(1.,.66,.38)*pow(fr,11.)*(ryad*.45+blz*1.6);
  c=mix(c,z,al);
 }
 // объектив: лучи, горизонтальный блик, слабые ореолы поверх всего
 float len=pow(max(1.-r*1.9,0.),2.);
 vec3 bl=vec3(1.,.95,.87)*(.0022/(r*r+.0008)*exp(-r*5.)+sp*exp(-r*15.)*.9*len+.03*exp(-r*5.));
 float y=abs(g.y),x=abs(g.x);bl+=vec3(1.,.96,.92)*exp(-y*(230.+300.*x))*exp(-x*3.6)*1.1+vec3(.5,.7,1.)*exp(-y*60.)*exp(-x*3.)*.07;
 vec2 ce=uRes*.5,os=(ce-uS)/uU;for(int i=0;i<2;i++){float k=i==0?1.15:.62,rr=i==0?.05:.026;float e=length(g-os*k)/rr;bl+=vec3(.12,.25,.42)*smoothstep(1.,.86,e)*(.35+.65*e*e)*.028;}
 c+=bl*uE;
 c=vyv(c*1.02)*uFade;
 c+=(fract(52.9829189*fract(dot(f,vec2(.06711056,.00583715))))-.5)/255.;
 o=vec4(c,1.);}`;

const KARTY = [['susha', 'tA'], ['relef', 'tR'], ['bereg', 'tK'], ['more', 'tG'], ['ogni', 'tB']];
export class Planeta {
  constructor(cv, put) {
    const gl = this.gl = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'high-performance' }); if (!gl) throw new Error('нет WebGL 2');
    this.cv = cv; this.put = put; this.tx = {}; this.lod = {}; const P = this.pr = this.prog(VS, FS, 'aQ'); this.u = P.u; gl.useProgram(P.p); gl.uniform1i(P.u.tT, 5);
    this.quad = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, this.quad); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0);
    this.an = gl.getExtension('EXT_texture_filter_anisotropic'); this.maks = gl.getParameter(gl.MAX_TEXTURE_SIZE);
  }
  prog(v, f, vhod) { // вход вершин всегда под номером 0, поэтому программы легко чередовать
    const gl = this.gl, p = gl.createProgram(); gl.bindAttribLocation(p, 0, vhod);
    for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); }
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const u = {}; for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const a = gl.getActiveUniform(p, i).name.replace('[0]', ''); u[a] = gl.getUniformLocation(p, a); }
    return { p, u };
  }
  karty(P) { // одни и те же карты для обеих планет
    const gl = this.gl; KARTY.forEach(([n, u], i) => { if (!P.u[u]) return; gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, this.tx[n]); gl.uniform1i(P.u[u], i); });
  }
  proyavka() { const gl = this.gl; KARTY.forEach(([n]) => { if (this.lod[n] > 0) { this.lod[n] = Math.max(0, this.lod[n] - .025); gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, this.tx[n]); gl.texParameterf(gl.TEXTURE_2D, gl.TEXTURE_MIN_LOD, this.lod[n]); } }); }
  sledV(P, s) { const gl = this.gl; gl.uniform3fv(P.u.uPa, s.sl.a); gl.uniform3fv(P.u.uPb, s.sl.b); gl.uniform4fv(P.u.uPk, s.sl.k); gl.uniform1f(P.u.uTk, this.k); }
  async karta(im, w, srazu) { // большая карта заливается полосами по кадрам и проявляется плавно, без рывка
    const gl = this.gl, r = await fetch(`${this.put}${im}-${w}.webp`); if (!r.ok) throw new Error(im); const i = await createImageBitmap(await r.blob());
    const cv = im === 'susha', F = cv ? gl.RGB : gl.RED, t = gl.createTexture(), h = w / 2, n = srazu ? 1 : 16, kadr = () => new Promise(k => requestAnimationFrame(k));
    const pr = () => { gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, t); }; pr(); gl.texStorage2D(gl.TEXTURE_2D, Math.log2(w) + 1, cv ? gl.RGB8 : gl.R8, w, h);
    for (let k = 0; k < n; k++) { const p = n > 1 ? await createImageBitmap(i, 0, k * h / n, w, h / n) : i; if (n > 1) await kadr(); pr(); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, k * h / n, F, gl.UNSIGNED_BYTE, p); if (n > 1) p.close(); }
    i.close(); if (!srazu) await kadr(); pr(); gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    if (this.an) gl.texParameteri(gl.TEXTURE_2D, this.an.TEXTURE_MAX_ANISOTROPY_EXT, 8);
    const st = this.tx[im]; this.lod[im] = !srazu && st ? 1 : 0; gl.texParameterf(gl.TEXTURE_2D, gl.TEXTURE_MIN_LOD, this.lod[im]); this.tx[im] = t; if (st) gl.deleteTexture(st);
  }
  nadpis(cv) {
    const gl = this.gl; gl.activeTexture(gl.TEXTURE5); if (this.tT) gl.deleteTexture(this.tT); this.tT = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, this.tT);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, cv); gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }
  razmer(w, h, k) { const W = Math.round(w * k), H = Math.round(h * k); this.k = k; this.h = h; if (this.cv.width !== W || this.cv.height !== H) { this.cv.width = W; this.cv.height = H; } this.gl.viewport(0, 0, this.cv.width, this.cv.height); }
  risuy(s, ves = 1) { // все размеры в точках страницы, ось Y вниз; ves < 1: кадр ложится полупрозрачно поверх планеты приложения
    const gl = this.gl, u = this.u, k = this.k, y = v => (this.h - v) * k, m = s.m; gl.useProgram(this.pr.p); this.karty(this.pr); this.sledV(this.pr, s);
    if (ves < 1) { gl.enable(gl.BLEND); gl.blendColor(0, 0, 0, ves); gl.blendFunc(gl.CONSTANT_ALPHA, gl.ONE_MINUS_CONSTANT_ALPHA); } else gl.disable(gl.BLEND);
    gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_2D, this.tT);
    gl.uniform2f(u.uRes, this.cv.width, this.cv.height); gl.uniform2f(u.uC, s.cx * k, y(s.cy)); gl.uniform2f(u.uS, s.sx * k, y(s.sy));
    for (const [n, v] of [['uR', s.R * k], ['uF', s.F * k], ['uD', s.D], ['uU', s.U * k], ['uPx', k], ['uE', s.E], ['uArc', s.arc], ['uFade', s.fade], ['uTA', s.ta], ['uOg', s.og]]) if (u[n]) gl.uniform1f(u[n], v);
    gl.uniform3fv(u.uL, s.L); gl.uniform4f(u.uTR, s.tx * k, y(s.ty + s.th), s.tw * k, s.th * k);
    gl.uniformMatrix3fv(u.uM, false, [m[0][0], m[1][0], m[2][0], m[0][1], m[1][1], m[2][1], m[0][2], m[1][2], m[2][2]]);
    gl.uniform4fv(u.uW, s.w); gl.uniform1fv(u.uWk, s.wk); gl.bindBuffer(gl.ARRAY_BUFFER, this.quad); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.disable(gl.BLEND);
  }
}
