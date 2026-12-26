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
  void main() {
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
    vec3 sea=land*vec3(.36,1.14,1.78)+vec3(.0,.101,.295);
    vec3 ground=mix(vec3(dot(land,vec3(.299,.587,.114))),land,1.29)*1.18;
    vec3 surface=mix(ground,sea,water);
    float mask=smoothstep(.18,.98,cloud);
    float shine=pow(max(dot(n,normalize(sun+vec3(0,0,1))),0.),56.);
    surface+=water*shine*vec3(.33,.44,.39);
    surface*=1.-.48*shadow;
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
    pixel=vec4(col,1.-smoothstep(.0,border,-edge)*.54);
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
  const u=Object.fromEntries(['axes','sphere','sun','dawn','warm','cloudDrift'].map(n=>[n,gl.getUniformLocation(prog,n)]));
  const ready=Promise.all(['den-4096','noch-4096','obl-2048'].map(async(name,i)=>{
    const img=new Image();img.src=window.localPlanetMaps?.[name]||'img/'+name+'.webp';await img.decode();
    gl.activeTexture(gl.TEXTURE0+i);
    gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
    const t=gl.TEXTURE_2D;
    gl.texImage2D(t,0,i?gl.R8:gl.RGBA8,i?gl.RED:gl.RGBA,gl.UNSIGNED_BYTE,img);
    gl.texParameteri(t,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texParameteri(t,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
    gl.generateMipmap(t);
    gl.uniform1i(gl.getUniformLocation(prog,['dayMap','nightMap','clouds'][i]),i);
  }));
  const info=gl.getExtension('WEBGL_debug_renderer_info');
  const software=info && /swiftshader|llvmpipe|software/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL));
  return {ready,software,draw(box,axes,light,dawn,warm,drift,scale){
    const {w,h,x,y,r}=box;
    const k=Math.min(devicePixelRatio,1.6,Math.sqrt(2100000/(w*h)))*scale;
    const W=Math.round(w*k),H=Math.round(h*k);
    if(canvas.width!==W||canvas.height!==H){
      canvas.width=W;canvas.height=H;gl.viewport(0,0,W,H);
    }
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
  const [land,clouds]=await Promise.all(['den-4096','obl-2048'].map(async file=>{
    const img=new Image();img.src='img/'+file+'.webp';await img.decode();
    c.drawImage(img,0,0,2048,1024);
    return c.getImageData(0,0,2048,1024).data;
  }));
  const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
  canvas.className='photo';container.append(canvas);
  let frame,prev;
  function draw({w,h,x,y,r},a,sun,dawn,warm,drift,scale){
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
        const fog=clouds[pixel]*.72, opacity=1-fog/255,rim=1-z;
        data[i]=(land[pixel]*opacity+fog)*light;
        data[i+1]=(land[pixel+1]*opacity+fog)*light+22*rim;
        data[i+2]=(land[pixel+2]*opacity*1.28+fog)*light+78*rim;
        data[i+3]=255;
      }
    }
    ctx.putImageData(frame,0,0);
  }
  return {draw,software:true,photo:canvas};
}
