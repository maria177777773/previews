// Планета приложения внутри заставки. Шейдеры OB, OBSH, VIDY, ZV, ZVF взяты дословно из _src-2512v-planeta/js/gl.js (25.12.2026),
// отличия два: удаление камеры D передаётся параметром (заставка смотрит с другого расстояния) и добавлен след пути sled().
// Поменялась планета в приложении: перенести сюда те же строки. Карты и видеопамять общие с заставкой.
import { SLED, RAD, matr } from './planeta.js';
export function solnce(t = Date.now()) { // точка, где солнце в зените
  const n = t / 864e5 + 2440587.5 - 2451545, L = (280.46 + .9856474 * n) * RAD, g = (357.528 + .9856003 * n) * RAD;
  const l = L + (1.915 * Math.sin(g) + .02 * Math.sin(2 * g)) * RAD, ep = 23.439 * RAD;
  const dec = Math.asin(Math.sin(ep) * Math.sin(l)) / RAD, ra = Math.atan2(Math.cos(ep) * Math.sin(l), Math.cos(l)) / RAD;
  const gm = (280.46062 + 360.98564737 * n) % 360; let lo = (ra - gm) % 360; lo = ((lo + 540) % 360 + 360) % 360 - 180; return { la: dec, lo };
}
const OB = `#version 300 es
precision highp float;
uniform vec2 uC;uniform float uF,uE,uR,uW;uniform mat3 uM;uniform vec3 uSun;
uniform sampler2D tA,tR,tK,tG,tB;uniform float uDk;out vec4 o;
#define D uDk
${SLED}
vec2 uvz(vec3 n){return vec2(atan(n.x,n.z)/6.2831853+.5,.5-asin(clamp(n.y,-1.,1.))/3.14159265);}
vec3 zarya(float s){return exp(-vec3(.028,.045,.075)/(max(s,0.)+.07));} // свет краснеет у края дня
vec3 vyv(vec3 c){c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(.4545));} // плотные тени, чистые света
float sr(vec3 c){return dot(c,vec3(.25,.6,.15));}
vec3 cvet(vec3 n,vec3 d,vec3 p,float mu,vec3 sv);vec3 kraj(float v,vec3 cl,vec3 sv);
void main(){vec2 q=(gl_FragCoord.xy-uC)/uF;vec3 d=normalize(vec3(q,-1.));float b=d.z*D,h=b*b-D*D+1.;
 float dm=sqrt(max(D*D-b*b,0.))-1.;float px=.8/uR;vec3 sv=uM*uSun,cl=normalize(vec3(0,0,D)-d*b);float v=max(dm,0.);
 vec3 a=vyv(kraj(v,cl,sv)*smoothstep(.2,.08,v)*uE);vec4 sky=vec4(a,max(a.r,max(a.g,a.b)));if(h<=0.&&dm>px){o=sky;return;}
 vec3 p=vec3(0,0,D)+d*(-b-sqrt(max(h,0.)));vec3 n=transpose(uM)*p;float mu=max(dot(p,-d),0.);
 vec3 c=vyv(cvet(n,d,p,mu,sv)+sled(n,dFdx(n),dFdy(n),1.));float al=dm<0.?1.:smoothstep(px,-px,dm);o=mix(sky,vec4(c,1.),al);}
`;
// Общее для всех видов: su суша с краем в один пиксель экрана, r рельеф (1 ровное место), g глубина моря, N огни, H ореол огней.
const OBSH = `vec3 cvet(vec3 n,vec3 d,vec3 p,float mu,vec3 sv){vec2 u=uvz(n);
 vec2 q=vec2(fract(u.x+.5)-.5,u.y),a=dFdx(u),b=dFdy(u),c=dFdx(q),e=dFdy(q);vec2 gx=abs(a.x)<abs(c.x)?a:c,gy=abs(b.x)<abs(e.x)?b:e;
 vec2 T=vec2(8192.,4096.);float pt=max(length(gx*T),length(gy*T)),kr=(textureGrad(tK,u,gx,gy).r*255.-128.)/16.;
 float su=clamp(kr/max(pt,.12)+.5,0.,1.);vec2 X=gx*.7,Y=gy*.7;
 float r=textureGrad(tR,u,X,Y).r/RV,g=textureGrad(tG,u,X,Y).r,N=textureGrad(tB,u,X,Y).r,H=textureGrad(tB,u,gx*9.+vec2(.0012,0.),gy*9.+vec2(0.,.0024)).r;
 float f=1.-mu,s=dot(n,uSun);vec3 z;`;
const VIDY = {
  // 1. Живая Земля: настоящий день и ночь, синий океан с бирюзовым мелководьем
  1: `vec3 kraj(float v,vec3 cl,vec3 sv){float s=dot(cl,sv),d=smoothstep(-.2,.35,s);return vec3(.12,.42,1.)*(exp(-v*120.)*1.1+exp(-v*34.)*.1)*(d+.06);}
` + OBSH + `vec3 L=pow(textureGrad(tA,u,X,Y).rgb,vec3(2.2));float l=sr(L);L=max(mix(vec3(l),L,1.22),0.)*vec3(1.08,.92,.8)*pow(r,2.6)*.92;
 vec3 W=mix(vec3(.001,.018,.115),vec3(.004,.085,.34),smoothstep(.1,.32,g));W=mix(W,vec3(.008,.2,.36),smoothstep(.34,.75,g));
 vec3 T0=zarya(s);float lam=smoothstep(-.07,.12,s)*(.12+.88*pow(max(s,0.),.7));vec3 A=mix(W,L,su);
 z=A*(T0*lam*2.1+vec3(.03,.05,.1)*smoothstep(-.12,.4,s));
 float nn=smoothstep(.05,-.12,s);z+=(mix(vec3(.001,.004,.018),vec3(.008,.014,.034)*r*r,su)+vec3(1.,.62,.24)*(N*.9+H*H*1.4)+vec3(1.,.86,.6)*N*N*3.)*nn;
 return z*(1.-.3*f*f)+vec3(.05,.24,.8)*pow(f,3.4)*.55*smoothstep(-.16,.3,s);}`,
  // 2. Золотая ночь: вся планета ночная, материки в лунном свете, города горят
  2: `vec3 kraj(float v,vec3 cl,vec3 sv){float k=.35+.65*smoothstep(-.7,.8,dot(cl,normalize(vec3(-.6,.7,.2))));return vec3(.1,.3,1.)*(exp(-v*150.)*.75+exp(-v*40.)*.05)*k;}
` + OBSH + `float lu=.35+.65*max(dot(p,normalize(vec3(-.5,.55,.65))),0.);
 vec3 W=mix(vec3(.0007,.0022,.0095),vec3(.0016,.0085,.031),smoothstep(.08,.5,g)),L=vec3(.0125,.022,.05)*pow(r,3.);z=mix(W,L,su)*lu*1.5;
 z+=vec3(1.,.4,.06)*(N*1.1+H*.32+H*H*2.6)+vec3(1.,.78,.4)*N*N*5.5;return z*(1.-.4*f*f)+vec3(.02,.075,.3)*pow(f,3.)*.55;}`,
  // 5. Голубая ночь: синий светящийся океан, города горят
  5: `vec3 kraj(float v,vec3 cl,vec3 sv){float k=.45+.55*smoothstep(-.7,.8,dot(cl,normalize(vec3(-.6,.7,.2))));return vec3(.12,.42,1.)*(exp(-v*130.)*1.05+exp(-v*36.)*.09)*k;}
` + OBSH + `float lu=.4+(1.-.4)*pow(max(dot(p,normalize(vec3(-.5,.55,.65))),0.),1.2);
 vec3 W=mix(vec3(.001,.014,.085),vec3(.003,.055,.25),smoothstep(.08,.34,g));W=mix(W,vec3(.006,.15,.36),smoothstep(.34,.78,g));vec3 L=vec3(.016,.05,.135)*pow(r,3.4);z=mix(W,L,su)*lu*1.5;
 z+=vec3(1.,.45,.08)*(N*1.1+H*.28+H*H*2.6)+vec3(1.,.8,.45)*N*N*5.5;return z*(1.-.3*f*f)+vec3(.03,.16,.62)*pow(f,3.)*.6;}`,
  // 6. Лунная голубая: светлее, материки голубые
  6: `vec3 kraj(float v,vec3 cl,vec3 sv){float k=.45+.55*smoothstep(-.7,.8,dot(cl,normalize(vec3(-.6,.7,.2))));return vec3(.12,.42,1.)*(exp(-v*130.)*1.2+exp(-v*36.)*.09)*k;}
` + OBSH + `float lu=.45+(1.-.45)*pow(max(dot(p,normalize(vec3(-.5,.55,.65))),0.),1.2);
 vec3 W=mix(vec3(.002,.030,.155),vec3(.005,.105,.40),smoothstep(.08,.34,g));W=mix(W,vec3(.012,.25,.50),smoothstep(.34,.78,g));vec3 L=vec3(.034,.10,.235)*pow(r,3.4);z=mix(W,L,su)*lu*1.5;
 z+=vec3(1.,.45,.08)*(N*1.1+H*.28+H*H*2.6)+vec3(1.,.8,.45)*N*N*5.5;return z*(1.-.3*f*f)+vec3(.03,.16,.62)*pow(f,3.)*.65;}`,
  // 3. Индиго: цвета сайта Марии, светлая линия берега, жёлтые огни
  3: `vec3 kraj(float v,vec3 cl,vec3 sv){float k=.4+.6*smoothstep(-.8,.8,dot(cl,normalize(vec3(-.5,.8,.2))));return vec3(.17,.17,1.)*(exp(-v*130.)*1.+exp(-v*30.)*.1)*k;}
` + OBSH + `float lu=.4+.6*max(dot(p,normalize(vec3(-.45,.6,.65))),0.);
 vec3 W=mix(vec3(.004,.0032,.03),vec3(.014,.012,.115),smoothstep(.08,.55,g)),L=mix(vec3(.012,.01,.1),vec3(.046,.04,.3),clamp((r-.7)*2.2,0.,1.))*pow(r,3.2);z=mix(W,L,su)*lu*1.25;
 float li=clamp(1.15*uW-abs(kr/max(pt,.12)),0.,1.)*smoothstep(7.5,5.,pt);z+=vec3(.36,.4,1.)*li*.75*lu;
 z+=vec3(1.,.55,.03)*(N*1.+H*H*2.)+vec3(1.,.78,.25)*N*N*4.5;return z*(1.-.35*f*f)+vec3(.09,.08,.75)*pow(f,3.)*.6;}`,
  // 4. Рельеф: чёрный океан, сочная суша с глубокими горами, холодный край, справа ночь с огнями
  4: `vec3 kraj(float v,vec3 cl,vec3 sv){float k=smoothstep(-.35,.9,dot(cl,normalize(vec3(-.75,.6,.1))));return vec3(.5,.85,1.)*(exp(-v*170.)*1.5+exp(-v*45.)*.12)*(k+.05);}
` + OBSH + `vec3 lv=normalize(vec3(-.62,.42,.66));float t=dot(p,lv),lam=smoothstep(-.02,.75,t);
 vec3 L=pow(textureGrad(tA,u,X,Y).rgb,vec3(2.2));float l=sr(L);L=max(mix(vec3(l),L,1.3),0.)*vec3(1.12,.86,.74)*pow(r,4.2)*1.15;
 vec3 W=mix(vec3(.0006,.0018,.005),vec3(.002,.0125,.03),smoothstep(.1,.5,g));z=mix(W*(.5+lam),L*lam*1.3+vec3(.003,.005,.011)*r*r,su);
 float nn=smoothstep(.45,.05,t);z+=(vec3(1.,.6,.25)*(N*.9+H*H*1.4)+vec3(1.,.86,.6)*N*N*3.)*nn;
 float k=smoothstep(-.35,.9,dot(normalize(p.xy+1e-4),normalize(vec2(-.75,.6))));return z*(1.-.3*f*f)+vec3(.35,.72,1.)*pow(f,3.6)*(k*.9+.03);}`
};
// Небо: редкие мелкие звёзды, без Млечного Пути
const ZV = `#version 300 es
precision highp float;in vec4 aZ;uniform vec2 uC,uS;uniform float uFn,uPx;uniform mat3 uN;out float vA;
void main(){vec3 v=transpose(uN)*aZ.xyz;vec2 q=uC+uFn*v.xy/max(-v.z,.01);vA=aZ.w;gl_PointSize=(1.1+aZ.w*1.3)*uPx;gl_Position=v.z>-.05?vec4(2.,2.,0.,1.):vec4(q/uS*2.-1.,0.,1.);}`;
const ZVF = `#version 300 es
precision highp float;in float vA;uniform float uJ;out vec4 o;void main(){float a=smoothstep(.5,.2,length(gl_PointCoord-.5))*(.25+.6*vA)*uJ;o=vec4(vec3(.86,.91,1.)*a,a);}`;
const RV = '.808'; // яркость ровного места на карте рельефа

export const vidEst = v => VIDY[v] ? +v : 1;
export class Zemlya {
  constructor(P, vid) { // P: планета заставки, у неё общий холст, карты и след
    const gl = this.gl = P.gl; this.P = P; this.vid = vidEst(vid);
    this.pZ = P.prog('#version 300 es\nin vec2 aQ;uniform vec4 uBox;void main(){gl_Position=vec4(mix(uBox.xy,uBox.zw,aQ*.5+.5),0.,1.);}', OB + `const float RV=${RV};` + VIDY[this.vid], 'aQ');
    this.pN = P.prog(ZV, ZVF, 'aZ'); const a = [], N = this.N = 420; let x = 7; const r = () => (x = x * 16807 % 2147483647) / 2147483647;
    for (let i = 0; i < N; i++) { const y = r() * 2 - 1, f = r() * 6.2832, c = Math.sqrt(1 - y * y); a.push(c * Math.cos(f), y, c * Math.sin(f), r() ** 5); }
    this.bN = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, this.bN); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(a), gl.STATIC_DRAW);
  }
  nebo(W, la) { // положение звёзд на старте приложения (nebo() в app.js)
    const g = (W < 760 ? [11, 20, 38] : [37, 15, 27]).map(v => v * RAD), [a, b, r] = g, c = [Math.sin(a) * Math.cos(b), Math.sin(b), -Math.cos(a) * Math.cos(b)], n = Math.cos(b), u = [-c[0] * c[1] / n, n, -c[2] * c[1] / n], p = [c[1] * u[2] - c[2] * u[1], c[2] * u[0] - c[0] * u[2], c[0] * u[1] - c[1] * u[0]], C = Math.cos(r), S = Math.sin(r);
    const m = matr(W < 760 ? la * .45 : 0, 0), k = matr(la * .45, 0), n0 = [p.map((v, i) => v * C - u[i] * S), u.map((v, i) => v * C + p[i] * S), c].map(q => [0, 1, 2].map(i => q[0] * m[0][i] + q[1] * m[1][i] + q[2] * m[2][i])), o = [];
    for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) o.push(n0[i][0] * k[j][0] + n0[i][1] * k[j][1] + n0[i][2] * k[j][2]); return o;
  }
  risuy(s, sun) {
    const gl = this.gl, P = this.P, k = P.k, W = P.cv.width, H = P.cv.height, X = s.cx * k, Y = (P.h - s.cy) * k, r = s.R * k * 1.22, m = s.m, gl2 = v => { v = Math.min(1, Math.max(0, v)); return v * v * (3 - 2 * v); };
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    let u = this.pN.u; gl.useProgram(this.pN.p); gl.uniform2f(u.uC, X, Y); gl.uniform2f(u.uS, W, H); gl.uniform1f(u.uFn, s.H * (.6 + .42 * gl2((s.z - .14) / .96)) * k); gl.uniform1f(u.uPx, k); gl.uniform1f(u.uJ, 1);
    gl.uniformMatrix3fv(u.uN, false, this.nebo(s.W, s.laF)); gl.bindBuffer(gl.ARRAY_BUFFER, this.bN); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0); gl.drawArrays(gl.POINTS, 0, this.N);
    u = this.pZ.u; gl.useProgram(this.pZ.p); P.karty(this.pZ); P.sledV(this.pZ, s);
    gl.uniform2f(u.uC, X, Y); gl.uniform1f(u.uF, s.F * k); gl.uniform1f(u.uR, s.R * k); gl.uniform1f(u.uDk, s.D); if (u.uW) gl.uniform1f(u.uW, Math.max(1, k * .9)); if (u.uE) gl.uniform1f(u.uE, 1); if (u.uSun) gl.uniform3fv(u.uSun, sun);
    gl.uniformMatrix3fv(u.uM, false, [m[0][0], m[1][0], m[2][0], m[0][1], m[1][1], m[2][1], m[0][2], m[1][2], m[2][2]]);
    gl.uniform4f(u.uBox, Math.max(-1, (X - r) / W * 2 - 1), Math.max(-1, (Y - r) / H * 2 - 1), Math.min(1, (X + r) / W * 2 - 1), Math.min(1, (Y + r) / H * 2 - 1));
    gl.bindBuffer(gl.ARRAY_BUFFER, P.quad); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.disable(gl.BLEND);
  }
}
