const S=`
float stars(vec2 p,float n){
 vec2 a=p*n,i=floor(a),u=fract(a)-.5;
 float r=h21(i);u-=.61*(vec2(h21(i+6.),h21(i+12.))-.5);
 float l=length(u),k=.72+.28*sin(790.*r+uT*(.8+r));
 vec2 t=abs(u);
 return k*(.2+r*r)*(exp(-l*l*750.)*3.+exp(-l*16.)*.33+
  step(.78,r)*exp(-min(t.x,t.y)*145.-l*9.)*1.8);
}
vec3 night(vec3 d,vec3 c){
 vec2 p=vec2(atan(d.x,d.z)*.15915494,d.y*.15915494);
 float y=d.y,x=p.x*6.2831853;
 if(st>.001){
  float dust=fbm(vec2(x*4.,y*13.)+uT*.007)*exp(-abs(y-.16-.11*sin(x*4.))*10.);
  float fire=stars(p,190.)+stars(p,406.)*.42;
  vec2 tail=vec2(fract(p.x*5.+uT*.12)-.5,y-.23);
  tail.y-=tail.x*.35;
  float comet=exp(-abs(tail.y)*550.-abs(tail.x)*(tail.x<0.?550.:24.))*smoothstep(.22,.03,abs(tail.x));
  c+=st*(vec3(.12,.16,.4)*dust+vec3(.8,.91,1.)*(fire+comet*3.));
 }
 if(vg>.001){
  vec2 a=vec2(fract(p.x*11.+.25)-.5,(y-.152)*1.75);
  float l=length(a),k=(6.8*exp(-l*6.)+.2*sin(uT*.17))*(1.-smoothstep(.31,.5,abs(a.x)));
  vec2 brush=mat2(cos(k),-sin(k),sin(k),cos(k))*a;
  float b=brush.y+.068*sin(brush.x*6.2831853+uT*.25);
  vec2 uv=vec2(brush.x*62.,b*312.);
  float paint=ns(floor(uv)+.5);
  float tide=.5+.5*cos(b*57.+paint*1.6);
  vec3 oil=mix(vec3(.008,.033,.17),vec3(.076,.39,.76),tide*(.3+.66*paint));
  oil+=vec3(.45,.6,.55)*exp(-abs(b)*26.)*(.3+paint);
  vec2 g=p*83.,i=floor(g),q=fract(g)-.5;
  q-=.48*(vec2(h21(i),h21(i+2.))-.5);
  float r=length(q),j=h21(i+11.),ring=.5+.5*cos(142.*r+paint*3.);
  oil+=vec3(1.,.65,.12)*(.5+j)*(exp(-11.*r)*(.84+.85*ring)+2.5*smoothstep(.085,.025,r))*step(.43,j);
  c=mix(c,oil,vg*.90);
 }
 if(au>.001){
  for(int i=0;i<3;i++){
   float j=float(i),a=x+.09*j+.024*sin(uT*.32+x*8.);
   float low=.09+.068*j+.051*sin(8.*a+uT*.18)+.023*sin(17.*a-uT*.23);
   float h=y-low,fold=.5+.5*sin(a*42.+uT*.35+sin(11.*a)*5.);
   float ray=.44+.56*ns(vec2(470.*a,uT*.42+j));
   vec3 silk=mix(vec3(.025,.92,.52),vec3(.47,.16,.92),smoothstep(.01,.19,h+.05*j));
   c+=silk*au*ray*(.45+.55*fold)*(exp(-abs(h)*(h<0.?180.:14.))+.34*exp(-abs(h)*105.));
  }
 }
 return c;
}`;function z({Points:h,ShaderMaterial:d,BufferGeometry:y,BufferAttribute:b},w,o,{sc:T,zv:k,cam:_,tiho:v}){const n=[0,0,0,0,0,0],l=w.material,t={st:{value:0},vg:{value:0},au:{value:0},snow:{value:0},gust:{value:0},time:{value:0},drift:{value:0},px:o.uPx};l.uniforms={...o,...t},l.fragmentShader=l.fragmentShader.replace("void main(){",`uniform float st,vg,au;
`+S+`
void main(){`).replace("gl_FragColor=vec4(c,1.);","if(st+vg+au>.001&&d.y>.005)c=mix(c,night(d,c),smoothstep(.005,.07,d.y));gl_FragColor=vec4(c,1.);"),l.needsUpdate=!0;const u=new y,c=new Float32Array(15e3*3);for(let a=0;a<c.length;a++)c[a]=Math.random();u.setAttribute("position",new b(c,3));const i=new h(u,new d({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`uniform float snow,gust,time,drift,px;varying float alpha;
 void main(){
 float r=fract(position.x*119.);
 vec3 a=position*46.;
 a.x+=drift*(.72+.4*r)+sin(time*1.3+r*37.)*.68;
 a.y-=time*(1.06+r*1.64);
 a.z+=cos(time*.71+r*29.);
 vec3 world=mod(a-cameraPosition+23.,46.)-23.;
 vec3 q=mat3(viewMatrix)*world;
 float l=length(q);
 alpha=snow*(1.-smoothstep(14.,23.,l))*smoothstep(1.5,5.,-q.z)*(.53+.45*r);
 gl_Position=projectionMatrix*vec4(q,1.);
 gl_PointSize=px*clamp((26.+r*31.+gust*22.)/max(1.,-q.z),1.7,15.);
 }`,fragmentShader:`uniform float gust;varying float alpha;
 void main(){vec2 p=gl_PointCoord-.5;p.y=(p.y-.45*p.x*gust)*(1.+gust*2.);
 gl_FragColor=vec4(.86,.94,1.,alpha*(1.-smoothstep(.12,.5,length(p))));}`}));i.frustumCulled=!1,i.visible=!1,T.add(i);const j=o.uTum.value.x;return(a,q,f)=>{for(let s=1;s<6;s++)n[s]+=((q===s?1:0)-n[s])*(1-Math.exp(-a*2.1));const[,p,g,m,M,x]=n;t.st.value=p,t.vg.value=g,t.au.value=m;const e=f?x:0,r=f?M+x:0;return t.snow.value=r,t.gust.value=e,i.visible=r>.002,i.visible&&(u.setDrawRange(0,Math.floor(4600+10400*e)),t.time.value+=a*(v?.56:1+e),t.drift.value+=a*(.45+e*(v?2:9+2.5*Math.sin(t.time.value*.64)))),o.uSneg.value=r*.88,o.uTum.value.x=j+r*4e-4+e*.0017,k.storm=e,p+g+m}}export{z as pogoda};
