// Orthographic rendering of the local NASA day, night and cloud maps.
function createEarth(canvas) {
  const gl = canvas.getContext('webgl2', {alpha:true, antialias:false, depth:false, premultipliedAlpha:false});
  if (!gl) return null;
  const vs = `#version 300 es
  void main(){
    gl_Position=vec4(gl_VertexID==1 ? 3. : -1.,gl_VertexID==2 ? 3. : -1.,0.,1.);
  }`;
  const fs = `#version 300 es
  precision highp float;
  uniform sampler2D dayMap, nightMap, clouds;
  uniform vec3 sphere, sun;
  uniform mat3 axes;
  uniform float dawn, warm, cloudDrift;
  out vec4 pixel;
  uniform vec4 settings;
  // Planet FM № 1, globus/_src-2612-itog/js/gl.js, OB without zoom tiles.
uniform sampler2D nasa;
#define uC sphere.xy
#define uR sphere.z
#define uF (uR*sqrt(D*D-1.))
#define uT (cloudDrift*1200.)
#define uE 1.
#define uO settings.z
#define uG .62
#define uM transpose(axes)
#define uSun (axes*sun)
#define uW vec4(.55,1.3,.3,1.35)
uniform sampler2D tG;
#define tA nasa
#define tB nightMap
#define tC clouds

const float D=4.2;
vec2 uvz(vec3 n){return vec2(atan(n.x,n.z)/6.2831853+.5,.5-atan(n.y,length(n.xz))/3.14159265);}
vec3 zarya(float s){return exp(-vec3(.018,.034,.062)/(max(s,0.)+.09));} // свет теплеет у края дня
float den(float s){return .5*(s+sqrt(s*s+.006));} // от дня к ночи свет только убывает: без тёмной полосы на границе
float hsh(ivec2 p){uint n=uint(p.x)*1597334677u^uint(p.y)*3812015801u;n=(n^(n>>15))*2246822519u;n^=n>>13;return float(n&0xffffu)/65535.;}
float shum(vec2 p){p=mat2(.8,.6,-.6,.8)*p;vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);ivec2 k=ivec2(i);return mix(mix(hsh(k),hsh(k+ivec2(1,0)),f.x),mix(hsh(k+ivec2(0,1)),hsh(k+ivec2(1,1)),f.x),f.y);}
vec3 vyv(vec3 c){c=1.-exp(-c*1.5);return pow(c,vec3(.4545));}
void realistic(){vec2 q=(gl_FragCoord.xy-uC)/uF;vec3 d=normalize(vec3(q,-1.));float b=d.z*D,h=b*b-D*D+1.;
 float dm=sqrt(max(D*D-b*b,0.))-1.,px=.8/uR,v=max(dm,0.);vec3 sv=uM*uSun,cl=normalize(vec3(0,0,D)-d*b);
 float s0=dot(cl,sv),dn=smoothstep(-.24,.35,s0),zk=exp(-pow((s0+.04)*6.,2.));
 vec3 a=mix(vec3(.16,.44,1.),vec3(1.,.6,.4),zk*.3*exp(-v*90.))*(exp(-v*150.)*.75+exp(-v*48.)*.07)*(dn+zk*.1)+vec3(.03,.07,.2)*exp(-v*90.)*.16;
 a=vyv(a*smoothstep(.2,.07,v)*uE);vec4 sky=vec4(a,max(a.r,max(a.g,a.b)));if(h<=0.&&dm>px){pixel=sky;return;}
 vec3 p=vec3(0,0,D)+d*(-b-sqrt(max(h,0.))),n=transpose(uM)*p;float mu=max(dot(p,-d),0.);
 vec2 u=uvz(n),qq=vec2(fract(u.x+.5)-.5,u.y),da=dFdx(u),db=dFdy(u),dc=dFdx(qq),de=dFdy(qq);vec2 gx=abs(da.x)<abs(dc.x)?da:dc,gy=abs(db.x)<abs(de.x)?db:de;
 float s=dot(n,uSun),cf=max(sqrt(1.-n.y*n.y),.15);
 vec3 A=textureGrad(tA,u,gx*.8,gy*.8).rgb;
 float vod=smoothstep(.025,.06,A.b-A.r)*(1.-smoothstep(.2,.42,A.r));vec3 L=pow(A,vec3(2.2));
 L=mix(max(mix(vec3(dot(L,vec3(.3,.59,.11))),L,1.06),0.)*vec3(1.,.97,.95)+.002,(L*vec3(.7,1.45,1.1)+mix(vec3(.0006,.0042,.0118),vec3(.0012,.0105,.023),smoothstep(.08,.6,textureGrad(tG,u,gx,gy).r)))*mix(vec3(1.),vec3(1.5,2.3,2.7),uW.x),vod);
 // у полюса на съёмке открытая вода: кладём морской лёд с неровной кромкой
 vec2 lp=n.xz*26.;float ln=shum(lp)*.55+shum(lp*2.3+4.)*.3+shum(lp*5.1+9.)*.15,led=smoothstep(.945,.985,n.y+(ln-.5)*.05);
 L=mix(L,vec3(.60,.68,.75)*(.82+.36*ln),led);vod*=1.-led;
 float N=textureGrad(tB,u,gx,gy).r,H=textureGrad(tB,u,gx*9.+vec2(.0012,0.),gy*9.+vec2(0.,.0024)).r;
 // облака: настоящая съёмка, верхушки светлее со стороны солнца, под ними тень
 vec3 vo=vec3(n.z,0.,-n.x)/max(length(n.xz),.01),se=cross(n,vo);se=se.y<0.?-se:se;
 vec2 ks=vec2(dot(uSun,vo)/(6.2831853*cf),-dot(uSun,se)/3.14159265);vec3 vz=transpose(uM)*(-d);vec2 kv=vec2(dot(vz,vo)/(6.2831853*cf),-dot(vz,se)/3.14159265);
 vec2 cu=u+vec2(-uT*3./3600.,0.)-kv*.0025;float C=textureGrad(tC,cu,gx,gy).r,C2=textureGrad(tC,cu+ks*.0035,gx*1.5,gy*1.5).r,Te=textureGrad(tC,cu+(ks+kv)*.0045,gx*2.,gy*2.).r;
 float mel=clamp(.0004/max(length(gy),1e-6)-.7,0.,1.); // вблизи края облаков рвутся мелкой рябью
 if(mel>0.){vec2 f=vec2(cu.x*2.,cu.y)*900.;float r=shum(f)*.5+shum(f*2.13+7.3)*.28+shum(f*4.4+3.1)*.16+shum(f*9.1+1.7)*.1-.5;C=clamp(C+r*.62*mel*smoothstep(.04,.3,C)*smoothstep(1.05,.55,C),0.,1.);}
 float V=textureGrad(tC,vec2(u.x+.37-uT*5./3600.,1.-u.y),gx,gy).r;C=max(C,V*smoothstep(.1,.9,uG))*(1.-.75*smoothstep(.955,.995,abs(n.y))); // у полюса съёмка облаков стянута в точку
 float ob=min(1.,smoothstep(.13,.8,C)*.95*uO),te=smoothstep(.2,.9,Te)*uO;
 vec3 T=zarya(s);float dl=den(s);vec3 sol=T*pow(dl,.82)*2.7,nb=vec3(.05,.08,.15)*smoothstep(-.25*uW.z,.35,s);
 vec3 g=L*(sol*(1.-.5*te)+nb);
 vec3 hv=normalize(sv-d);float bl=max(dot(p,hv),0.);g+=T*vod*(1.-te*.6)*smoothstep(0.,.15,s)*(pow(bl,260.)*.2+pow(bl,40.)*.06)*(1.-.6*mel);
 float obm=clamp(.86+(C-C2)*2.6,.5,1.35);vec3 oc=vec3(.95,.975,1.)*(sol*.74*obm+nb*.8);
 g+=(L*vec3(.03,.05,.1)+vec3(.0006,.0016,.005))*uW.z;oc+=vec3(.004,.0065,.014)*uW.z; // лунный свет одинаков везде, поэтому провала на границе нет
 g=mix(g,oc,ob);
 float nn=smoothstep(.02,-.16,s);g+=(mix(vec3(1.,.62,.16),vec3(1.,.66,.34),uW.z)*(N*.5+H*H*1.2)+mix(vec3(1.,.78,.36),vec3(1.,.86,.64),uW.z)*N*N*2.6)*uW.w*nn*(1.-ob*.75);
 // воздух: у края диска взгляд идёт через толщу, земля голубеет
 float f=1.-mu,vz1=1.-exp(-.05/(mu+.11));vec3 vd=vec3(.17,.4,.95)*(pow(dl,.75)*1.25);g=mix(g,vd,vz1*.62*smoothstep(-.3,.1,s));
 g+=vec3(.1,.34,1.)*pow(f,4.5)*.6*smoothstep(-.24,.35,s)+vec3(1.,.55,.36)*exp(-pow((s+.03)*7.,2.))*.05*pow(f,2.5);
 vec3 c=vyv(g*1.12*mix(1.,uW.y,smoothstep(-.1,.3,s)));c=max(mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.1),0.);c=clamp(mix(c,c*c*(3.-2.*c),.5),0.,1.);float al=dm<0.?1.:smoothstep(px,-px,dm);pixel=mix(sky,vec4(c,1.),al);}
  vec3 tune(vec3 c){return c*settings.x*vec3(1.-.32*(settings.y-1.),1.,settings.y);}

  void main() {
    if(settings.w>.5){realistic();pixel.rgb=tune(pixel.rgb);return;}
    vec2 p=(gl_FragCoord.xy-sphere.xy)/sphere.z;
    float r=length(p), edge=1.-r;
    float sunDist=length(p-vec2(.23,.9732));
    float glare=dawn*(.37*exp(-sunDist*10.)+1.45*exp(-sunDist*48.)+2.*exp(-sunDist*155.));
    float light=clamp(.54+.54*dot(p,sun.xy),.0,1.);
    vec3 air=mix(vec3(.08,.44,1.),vec3(1.,.29,.16),max(warm*light,dawn*exp(-sunDist*2.3)));
    vec3 flare=glare*vec3(1.,.71,.37);
    float border=1.1/sphere.z;
    if (edge < -border) {
      float alpha=(.31+.69*light)*(.52*exp(edge*16.)+.52*exp(edge*80.));
      float peach=dawn*exp(-sunDist*2.9);
      alpha+=peach*.78*exp(edge*16.);
      pixel=vec4(air+vec3(.5,.66,.55)*exp(edge*130.)+flare,clamp(alpha+glare,0.,1.));
      return;
    }
    vec3 n=vec3(p,sqrt(max(0.,1.-r*r)));
    vec3 w=axes*n;
    vec2 uv=vec2(.5+atan(w.x,w.z)/6.2831853,.5-asin(clamp(w.y,-1.,1.))/3.14159265);
    vec2 dx=dFdx(uv),dy=dFdy(uv);
    dx.x-=round(dx.x);dy.x-=round(dy.x);
    vec3 land=textureGrad(dayMap,uv,dx,dy).rgb;
    float city=textureGrad(nightMap,uv,dx,dy).r;
    vec2 cu=uv-vec2(cloudDrift,0);
    float cloud=textureGrad(clouds,cu,dx,dy).r;
    float shadow=textureGrad(clouds,cu+vec2(.0018,-.001),dx,dy).r;
    float s=dot(n,sun), day=smoothstep(-.12,.21,s);
    float water=smoothstep(.022,.087,land.b-land.r)*(1.-smoothstep(.25,.47,land.r));
    vec2 lp=w.xz*26.;float ln=shum(lp)*.55+shum(lp*2.3+4.)*.3+shum(lp*5.1+9.)*.15,led=smoothstep(.945,.985,w.y+(ln-.5)*.05);
    land=mix(land,vec3(.70,.76,.81)*(.9+.2*ln),led);water*=1.-led;
    vec3 sea=land*vec3(.36,1.14,1.78)+vec3(.0,.101,.295);
    vec3 ground=mix(vec3(dot(land,vec3(.299,.587,.114))),land,1.29)*1.18;
    vec3 surface=mix(ground,sea,water);
    float mask=clamp(settings.z*smoothstep(.18,.98,cloud),0.,1.);
    float shine=pow(max(dot(n,normalize(sun+vec3(0,0,1))),0.),56.);
    surface+=water*shine*vec3(.33,.44,.39);
    surface*=1.-.48*shadow*settings.z;
    vec3 white=vec3(.96,.99,1.)*(.91+clamp((cloud-shadow)*.6,-.23,.24));
    vec3 bright=mix(surface,white,mask*.95)*(.47+.75*sqrt(max(.0,s)));
    bright*=mix(vec3(1.),vec3(1.18,.83,.68),warm);
    vec3 dark=vec3(.007,.023,.084)+land*vec3(.105,.153,.29)+mask*vec3(.058,.1,.18);
    dark+=vec3(1.,.61,.24)*city*(2.1+city+2.3*dawn)*(1.-mask*.44);
    vec3 col=mix(dark,bright,day);
    col+=dawn*vec3(1.,.48,.1)*textureGrad(nightMap,uv,dx*5.,dy*5.).r*(1.-day)*.86;
    float rim=1.-n.z;
    col+=air*(.038+.96*pow(rim,3.))*mix(.39,1.,light);
    col+=vec3(.67,.86,1.)*pow(rim,12.)*(.25+.75*light);
    col+=vec3(1.,.26,.1)*dawn*exp(-sunDist*2.8)*(.2+.9*rim);
    col+=flare;
    pixel=vec4(tune(col),1.-smoothstep(.0,border,-edge)*.54);
  }`;
  const prog=gl.createProgram();
  for(const [type,src] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
    const shader=gl.createShader(type);gl.shaderSource(shader,src);gl.compileShader(shader);
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
    gl.attachShader(prog,shader);gl.deleteShader(shader);
  }
  gl.linkProgram(prog);
  if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog));
  gl.useProgram(prog);
  const u=Object.fromEntries(['axes','sphere','sun','dawn','warm','cloudDrift','settings'].map(n=>[n,gl.getUniformLocation(prog,n)]));
  const ready=Promise.all(['den-4096','noch-4096','obl-2048','nasa','more'].map(async(name,i)=>{
    const img=new Image();img.src=window.localPlanetMaps?.[name]||'img/'+name+'.webp';await img.decode();
    gl.activeTexture(gl.TEXTURE0+i);
    gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
    const t=gl.TEXTURE_2D;
    gl.texImage2D(t,0,i%3?gl.R8:gl.RGBA8,i%3?gl.RED:gl.RGBA,gl.UNSIGNED_BYTE,img);
    gl.texParameteri(t,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texParameteri(t,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
    gl.generateMipmap(t);
    gl.uniform1i(gl.getUniformLocation(prog,['dayMap','nightMap','clouds','nasa','tG'][i]),i);
  }));
  const info=gl.getExtension('WEBGL_debug_renderer_info');
  const software=info && /swiftshader|llvmpipe|software/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL));
  return {ready,software,draw(box,axes,light,dawn,warm,drift,scale,opt){
    const {w,h,x,y,r}=box;
    const k=Math.min(devicePixelRatio,1.6,Math.sqrt(2100000/(w*h)))*scale;
    const W=Math.round(w*k),H=Math.round(h*k);
    if(canvas.width!==W||canvas.height!==H){
      canvas.width=W;canvas.height=H;gl.viewport(0,0,W,H);
    }
    gl.uniform4f(u.settings,opt.light,opt.blue,opt.cloud,opt.real?1:0);
    gl.uniform3f(u.sphere,x*k,(h-y)*k,r*k);
    gl.uniformMatrix3fv(u.axes,false,axes);gl.uniform3fv(u.sun,light);
    gl.uniform1f(u.dawn,dawn);gl.uniform1f(u.warm,warm);gl.uniform1f(u.cloudDrift,drift);
    // Limit fragmentation to the atmosphere, including on very wide displays.
    const pad=r*1.34, left=Math.max(0,Math.floor((x-pad)*k)), bottom=Math.max(0,Math.floor((h-y-pad)*k));
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.SCISSOR_TEST);
    gl.scissor(left,bottom,Math.max(0,Math.ceil((x+pad)*k)-left),Math.max(0,Math.ceil((h-y+pad)*k)-bottom));
    gl.drawArrays(gl.TRIANGLES,0,3);
    gl.disable(gl.SCISSOR_TEST);
  }};
}

// No WebGL (or a lost context): resample the same geographic photographs in 2D.
// Keep the cached poster for the other layouts, whose lighting is different.
async function createPhotoEarth(container){
  const map=document.createElement('canvas');map.width=2048;map.height=1024;
  const c=map.getContext('2d',{willReadFrequently:true});
  const [land,clouds]=await Promise.all(['den-4096','obl-2048','nasa','more'].map(async file=>{
    const img=new Image();img.src='img/'+file+'.webp';await img.decode();
    c.drawImage(img,0,0,2048,1024);
    return c.getImageData(0,0,2048,1024).data;
  }));
  const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
  canvas.className='photo';container.append(canvas);
  let frame,prev;
  function draw({w,h,x,y,r},a,sun,dawn,warm,drift,scale,opt){
    const k=Math.min(1,Math.sqrt((scale<1?105000:500000)/(w*h)));
    const W=Math.round(w*k),H=Math.round(h*k);
    if(!frame||canvas.width!==W||canvas.height!==H){
      canvas.width=W;canvas.height=H;frame=ctx.createImageData(W,H);
    }
    const data=frame.data, factor=1024/Math.PI;
    const bounds=[x,y,r,w,h].join(',');
    if(prev!==bounds){data.fill(0);prev=bounds}
    for(let row=0;row<H;row++){
      const v=(y-row/k)/r,b=1-v*v;if(b<=0)continue;
      const span=Math.sqrt(b)*r,last=Math.min(W,(x+span)*k);
      for(let col=Math.max(0,Math.ceil((x-span)*k));col<last;col++){
        const u=(col/k-x)/r,z=Math.sqrt(Math.max(0,b-u*u));
        const lon=Math.atan2(a[0]*u+a[3]*v+a[6]*z,a[2]*u+a[5]*v+a[8]*z);
        const lat=Math.asin(a[1]*u+a[4]*v+a[7]*z);
        const pixel=4*((Math.min(1023,Math.floor(512-lat*factor))<<11)+(Math.floor(1024+lon*factor)&2047));
        const i=4*(row*W+col),light=.44+.76*Math.sqrt(Math.max(0,u*sun[0]+v*sun[1]+z*sun[2]));
        const fog=Math.min(255,clouds[pixel]*.72*opt.cloud), opacity=1-fog/255,rim=1-z;
        data[i]=(land[pixel]*opacity+fog)*light;
        data[i+1]=(land[pixel+1]*opacity+fog)*light+22*rim;
        data[i+2]=(land[pixel+2]*opacity*1.28+fog)*light+78*rim;
        data[i]*=opt.light;data[i+1]*=opt.light;data[i+2]*=opt.light*opt.blue;
        data[i+3]=255;
      }
    }
    ctx.putImageData(frame,0,0);
  }
  return {draw,software:true,photo:canvas};
}
