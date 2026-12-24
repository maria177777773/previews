var Be=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var _p=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function yp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Sp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Hs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Of(){let i=Hs("canvas");return i.style.display="block",i}function Lh(...i){let t="THREE."+i.shift();Ws?Ws("log",t,...i):console.log(t,...i)}function Bf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ne(...i){i=Bf(i);let t="THREE."+i.shift();if(Ws)Ws("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function oe(...i){i=Bf(i);let t="THREE."+i.shift();if(Ws)Ws("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function oi(...i){let t=i.join(" ");t in gu||(gu[t]=!0,ne(...i))}function zf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function hr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function _e(i,t,e){return Math.max(t,Math.min(e,i))}function bp(i,t){return(i%t+t)%t}function Rc(i,t,e){return(1-e)*i+e*t}function sc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Dh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Dh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function wp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Dh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function Ap(){let i={enabled:!0,workingColorSpace:Vr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ee&&(s.r=Ti(s.r),s.g=Ti(s.g),s.b=Ti(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ee&&(s.r=ks(s.r),s.g=ks(s.g),s.b=ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Un?Hr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vr]:{primaries:t,whitePoint:n,transfer:Hr,toXYZ:vu,fromXYZ:_u,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:vu,fromXYZ:_u,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}function Ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Lc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ne("Texture: Unable to serialize Texture."),{})}function Oc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function Xc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){as.fromArray(i,r);let a=s.x*Math.abs(as.x)+s.y*Math.abs(as.y)+s.z*Math.abs(as.z),l=t.dot(as),c=e.dot(as),u=n.dot(as);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}function Hp(i,t,e,n,s,r,o,a){let l;if(t.side===hn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Xi,a),l===null)return null;va.copy(a),va.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(va);return c<e.near||c>e.far?null:{distance:c,point:va.clone(),object:i}}function _a(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,ua),i.getVertexAttribute("position",l,fa),i.getVertexAttribute("position",c,da);let u=Hp(i,t,e,n,ua,fa,da,Du);if(u){let f=new O;qr.getBarycoord(Du,ua,fa,da,f),s&&(i.getVertexAttribute("uv",a,pa),i.getVertexAttribute("uv",l,ma),i.getVertexAttribute("uv",c,ga),u.uv=new rt().addScaledVector(pa,f.x).addScaledVector(ma,f.y).addScaledVector(ga,f.z)),r&&(i.getVertexAttribute("uv1",a,pa),i.getVertexAttribute("uv1",l,ma),i.getVertexAttribute("uv1",c,ga),u.uv1=new rt().addScaledVector(pa,f.x).addScaledVector(ma,f.y).addScaledVector(ga,f.z)),o&&(i.getVertexAttribute("normal",a,Pu),i.getVertexAttribute("normal",l,Iu),i.getVertexAttribute("normal",c,Lu),u.normal=new O().addScaledVector(Pu,f.x).addScaledVector(Iu,f.y).addScaledVector(Lu,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new O,materialIndex:0};qr.getNormal(ua,fa,da,d.normal),u.face=d,u.barycoord=f}return u}function ba(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if($a.fromBufferAttribute(a,s),ja.fromBufferAttribute(a,r),e.distanceSqToSegment($a,ja,jc,Bu)>n)return;jc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(jc);if(!(c<t.near||c>t.far))return{distance:c,point:Bu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}function Vu(i,t,e,n,s,r,o){let a=oh.distanceSqToPoint(i);if(a<e){let l=new O;oh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}function Nh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,f){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,h=(a-o)/u-(l-o)/(u+f)+(l-a)/f;d*=u,h*=u,s(o,a,d,h)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}function Xu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function qp(i,t){let e=1-i;return e*e*t}function Yp(i,t){return 2*(1-i)*i*t}function Zp(i,t){return i*i*t}function zr(i,t,e,n){return qp(i,t)+Yp(i,e)+Zp(i,n)}function Jp(i,t){let e=1-i;return e*e*e*t}function $p(i,t){let e=1-i;return 3*e*e*i*t}function jp(i,t){return 3*(1-i)*i*i*t}function Qp(i,t){return i*i*i*t}function kr(i,t,e,n,s){return Jp(i,t)+$p(i,e)+jp(i,n)+Qp(i,s)}function Kp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Vf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=sm(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let u=a,f=l;for(let d=e;d<s;d+=e){let h=i[d],p=i[d+1];h<a&&(a=h),p<l&&(l=p),h>u&&(u=h),p>f&&(f=p)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return so(r,o,e,a,l,c,0),o}function Vf(i,t,e,n,s){let r;if(s===mm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=qu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=qu(o/n|0,i[o],i[o+1],r);return r&&nr(r,r.next)&&(oo(r),r=r.next),r}function fs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(nr(e,e.next)||Ve(e.prev,e,e.next)===0)){if(oo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function so(i,t,e,n,s,r,o){if(!i)return;!o&&r&&cm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?em(i,n,s,r):tm(i)){t.push(l.i,i.i,c.i),oo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=nm(fs(i),t),so(i,t,e,n,s,r,2)):o===2&&im(i,t,e,n,s,r):so(fs(i),t,e,n,s,r,1);break}}}function tm(i){let t=i.prev,e=i,n=i.next;if(Ve(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(s,r,o),f=Math.min(a,l,c),d=Math.max(s,r,o),h=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=d&&p.y>=f&&p.y<=h&&Br(s,a,r,l,o,c,p.x,p.y)&&Ve(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function em(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ve(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,f=r.y,d=o.y,h=Math.min(a,l,c),p=Math.min(u,f,d),_=Math.max(a,l,c),x=Math.max(u,f,d),m=lh(h,p,t,e,n),v=lh(_,x,t,e,n),S=i.prevZ,M=i.nextZ;for(;S&&S.z>=m&&M&&M.z<=v;){if(S.x>=h&&S.x<=_&&S.y>=p&&S.y<=x&&S!==s&&S!==o&&Br(a,u,l,f,c,d,S.x,S.y)&&Ve(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=h&&M.x<=_&&M.y>=p&&M.y<=x&&M!==s&&M!==o&&Br(a,u,l,f,c,d,M.x,M.y)&&Ve(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=m;){if(S.x>=h&&S.x<=_&&S.y>=p&&S.y<=x&&S!==s&&S!==o&&Br(a,u,l,f,c,d,S.x,S.y)&&Ve(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=v;){if(M.x>=h&&M.x<=_&&M.y>=p&&M.y<=x&&M!==s&&M!==o&&Br(a,u,l,f,c,d,M.x,M.y)&&Ve(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function nm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!nr(n,s)&&Wf(n,e,e.next,s)&&ro(n,s)&&ro(s,n)&&(t.push(n.i,e.i,s.i),oo(e),oo(e.next),e=i=s),e=e.next}while(e!==i);return fs(e)}function im(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&fm(o,a)){let l=Xf(o,a);o=fs(o,o.next),l=fs(l,l.next),so(o,t,e,n,s,r,0),so(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function sm(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Vf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(um(c))}s.sort(rm);for(let r=0;r<s.length;r++)e=om(s[r],e);return e}function rm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function om(i,t){let e=am(i,t);if(!e)return t;let n=Xf(e,i);return fs(n,n.next),fs(e,e.next)}function am(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(nr(i,e))return e;do{if(nr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Hf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);ro(e,i)&&(f<u||f===u&&(e.x>o.x||e.x===o.x&&lm(o,e)))&&(o=e,u=f)}e=e.next}while(e!==a);return o}function lm(i,t){return Ve(i.prev,i,t.prev)<0&&Ve(t.next,i,i.next)<0}function cm(i,t,e,n){let s=i;do s.z===0&&(s.z=lh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,hm(s)}function hm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function lh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function um(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Hf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Br(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Hf(i,t,e,n,s,r,o,a)}function fm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!dm(i,t)&&(ro(i,t)&&ro(t,i)&&pm(i,t)&&(Ve(i.prev,i,t.prev)||Ve(i,t.prev,t))||nr(i,t)&&Ve(i.prev,i,i.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function nr(i,t){return i.x===t.x&&i.y===t.y}function Wf(i,t,e,n){let s=Ea(Ve(i,t,e)),r=Ea(Ve(i,t,n)),o=Ea(Ve(e,n,i)),a=Ea(Ve(e,n,t));return!!(s!==r&&o!==a||s===0&&Aa(i,e,t)||r===0&&Aa(i,n,t)||o===0&&Aa(e,i,n)||a===0&&Aa(e,t,n))}function Aa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ea(i){return i>0?1:i<0?-1:0}function dm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Wf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ro(i,t){return Ve(i.prev,i,i.next)<0?Ve(i,t,i.next)>=0&&Ve(i,i.prev,t)>=0:Ve(i,t,i.prev)<0||Ve(i,i.next,t)<0}function pm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Xf(i,t){let e=ch(i.i,i.x,i.y),n=ch(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function qu(i,t,e,n){let s=ch(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function oo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ch(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function mm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}function Yu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Zu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function xm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function ys(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ju(s))s.isRenderTargetTexture?(ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ju(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function gn(i){let t={};for(let e=0;e<i.length;e++){let n=ys(i[e]);for(let s in n)t[s]=n[s]}return t}function Ju(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function vm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Uh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}function Fs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ca(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function qf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Mm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Sm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=qf(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Mm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}function $u(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ju(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function Qu(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}function bm(){this._document.hidden===!1&&this.reset()}function Bh(i,t,e,n){let s=Lm(n);switch(e){case wh:return i*t;case Tl:return i*t/s.components*s.byteLength;case wl:return i*t/s.components*s.byteLength;case Yi:return i*t*2/s.components*s.byteLength;case Al:return i*t*2/s.components*s.byteLength;case Ah:return i*t*3/s.components*s.byteLength;case Qn:return i*t*4/s.components*s.byteLength;case El:return i*t*4/s.components*s.byteLength;case Ao:case Eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Co:case Ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rl:case Il:return Math.max(i,16)*Math.max(t,8)/4;case Cl:case Pl:return Math.max(i,8)*Math.max(t,8)/2;case Ll:case Dl:case Ul:case Fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Nl:case Po:case Ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case kl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ql:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case $l:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case jl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ql:case Kl:case tc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ec:case nc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Io:case ic:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Lm(i){switch(i){case An:case Mh:return{byteLength:1,components:1};case cr:case Sh:case Ze:return{byteLength:2,components:1};case Sl:case bl:return{byteLength:2,components:4};case jn:case Ml:case Mn:return{byteLength:4,components:1};case bh:case Th:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var sf,ph,rf,ms,of,ar,Xi,hn,Ye,Ci,lr,Nn,mh,gh,af,gs,lf,cf,hf,uf,ff,df,pf,mf,xh,vh,gf,xf,vf,_f,yf,Mf,Sf,bf,Tf,Ua,Fa,Oa,Gs,Ba,za,ka,Ga,_l,wf,Af,ui,vo,_o,yo,xs,Mo,So,bo,_h,Ri,qi,To,wo,Va,ri,Ha,He,yl,yh,vn,Ef,vs,An,Mh,Sh,cr,Ml,jn,Mn,Ze,Sl,bl,_s,bh,Th,wh,Ah,Qn,ai,fi,Tl,wl,Yi,Al,El,Ao,Eo,Co,Ro,Cl,Rl,Pl,Il,Ll,Dl,Nl,Ul,Fl,Po,Ol,Bl,zl,kl,Gl,Vl,Hl,Wl,Xl,ql,Yl,Zl,Jl,$l,jl,Ql,Kl,tc,ec,nc,Io,ic,Gr,Wa,La,nh,ih,sh,rh,Cf,Lo,Rf,Un,ln,Vr,Hr,Ee,Da,Pf,If,Lf,Df,Eh,Nf,Uf,Ch,Rh,Ff,Ph,Ih,Gn,Vs,Mp,gu,Ws,kf,li,fn,Cc,Xa,rt,tn,O,Pc,xu,ce,Ic,vu,_u,ye,ws,qa,Ep,Xs,Cp,Dc,pn,Le,Ya,We,Wr,Za,xe,As,Wn,Rp,Pp,Oi,ta,Cn,yu,Mu,on,Xr,Ip,Su,Es,vi,ea,Ir,Lp,Dp,bu,Tu,wu,Au,Np,Cs,Nc,Uc,Fc,mn,Ne,Up,qs,Gf,Xn,rs,Ut,dn,Ys,qn,_i,Bc,yi,Rs,Ps,Eu,zc,kc,Gc,Vc,Hc,Wc,qr,ci,Mi,Yn,na,Is,Ls,Ds,Bi,zi,os,Lr,ia,sa,as,Fp,Ke,ra,Op,Ge,Zs,Js,ie,Bp,Dr,qc,hi,zp,kn,Yc,Ns,Rn,Nr,ii,oa,aa,be,Zc,kp,Gp,Pn,Vp,Zn,Si,Jc,la,ca,$s,Jn,Cu,ls,ha,Ru,ua,fa,da,Pu,Iu,Lu,pa,ma,ga,$c,xa,Du,va,ae,Yr,js,Us,Nu,ya,Uu,Wp,Ur,Fr,wi,cs,Xp,Ma,Gi,Fu,Ja,Qs,$a,ja,Ou,Or,Sa,jc,Bu,Qa,zu,ku,Zr,Ka,Gu,oh,Ta,wa,$n,Jr,hs,Ai,$r,jr,_n,Xe,Qr,Ks,Kr,In,tr,tl,Hu,Wu,Qc,Kc,th,er,to,el,eo,nl,no,il,io,ah,sl,us,Ln,hh,bi,Vn,gm,ds,ir,ao,wn,yn,lo,Kn,_m,ym,Ae,sr,cn,Ei,rl,ol,Vi,al,ll,cl,hl,Dn,Hi,ul,fl,dl,co,Wi,pl,Na,ml,Yf,rr,Os,gl,ho,uo,fo,eh,Ku,tf,xl,Ra,Pa,si,po,ki,ef,nf,xn,ps,uh,mo,go,Bs,zs,or,vl,xo,Fh,Tm,Oh,wm,Am,Em,Cm,Rm,Pm,Im,Ia,fh,ze,J_,dh,zh=Be(()=>{sf=0,ph=1,rf=2,ms=1,of=2,ar=3,Xi=0,hn=1,Ye=2,Ci=0,lr=1,Nn=2,mh=3,gh=4,af=5,gs=100,lf=101,cf=102,hf=103,uf=104,ff=200,df=201,pf=202,mf=203,xh=204,vh=205,gf=206,xf=207,vf=208,_f=209,yf=210,Mf=211,Sf=212,bf=213,Tf=214,Ua=0,Fa=1,Oa=2,Gs=3,Ba=4,za=5,ka=6,Ga=7,_l=0,wf=1,Af=2,ui=0,vo=1,_o=2,yo=3,xs=4,Mo=5,So=6,bo=7,_h=300,Ri=301,qi=302,To=303,wo=304,Va=1e3,ri=1001,Ha=1002,He=1003,yl=1004,yh=1005,vn=1006,Ef=1007,vs=1008,An=1009,Mh=1010,Sh=1011,cr=1012,Ml=1013,jn=1014,Mn=1015,Ze=1016,Sl=1017,bl=1018,_s=1020,bh=35902,Th=35899,wh=1021,Ah=1022,Qn=1023,ai=1026,fi=1027,Tl=1028,wl=1029,Yi=1030,Al=1031,El=1033,Ao=33776,Eo=33777,Co=33778,Ro=33779,Cl=35840,Rl=35841,Pl=35842,Il=35843,Ll=36196,Dl=37492,Nl=37496,Ul=37488,Fl=37489,Po=37490,Ol=37491,Bl=37808,zl=37809,kl=37810,Gl=37811,Vl=37812,Hl=37813,Wl=37814,Xl=37815,ql=37816,Yl=37817,Zl=37818,Jl=37819,$l=37820,jl=37821,Ql=36492,Kl=36494,tc=36495,ec=36283,nc=36284,Io=36285,ic=36286,Gr=2300,Wa=2301,La=2302,nh=2303,ih=2400,sh=2401,rh=2402,Cf=3200,Lo=0,Rf=1,Un="",ln="srgb",Vr="srgb-linear",Hr="linear",Ee="srgb",Da=7680,Pf=519,If=512,Lf=513,Df=514,Eh=515,Nf=516,Uf=517,Ch=518,Rh=519,Ff=35044,Ph=35048,Ih="300 es",Gn=2e3,Vs=2001;Mp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Mp.Float16Array=Float16Array);gu={},Ws=null;kf={[Ua]:Ua,[Oa]:ka,[Ba]:Ba,[Gs]:za,[Fa]:Fa,[ka]:Oa,[Ga]:Ga,[za]:Gs},li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cc=Math.PI/180,Xa=180/Math.PI;rt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},tn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],d=r[o+0],h=r[o+1],p=r[o+2],_=r[o+3];if(f!==_||l!==d||c!==h||u!==p){let x=l*d+c*h+u*p+f*_;x<0&&(d=-d,h=-h,p=-p,_=-_,x=-x);let m=1-a;if(x<.9995){let v=Math.acos(x),S=Math.sin(v);m=Math.sin(m*v)/S,a=Math.sin(a*v)/S,l=l*m+d*a,c=c*m+h*a,u=u*m+p*a,f=f*m+_*a}else{l=l*m+d*a,c=c*m+h*a,u=u*m+p*a,f=f*m+_*a;let v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[o],d=r[o+1],h=r[o+2],p=r[o+3];return t[e]=a*p+u*f+l*h-c*d,t[e+1]=l*p+u*d+c*f-a*h,t[e+2]=c*p+u*h+a*d-l*f,t[e+3]=u*p-a*f-l*d-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),d=l(n/2),h=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*u*f+c*h*p,this._y=c*h*f-d*u*p,this._z=c*u*p+d*h*f,this._w=c*u*f-d*h*p;break;case"YXZ":this._x=d*u*f+c*h*p,this._y=c*h*f-d*u*p,this._z=c*u*p-d*h*f,this._w=c*u*f+d*h*p;break;case"ZXY":this._x=d*u*f-c*h*p,this._y=c*h*f+d*u*p,this._z=c*u*p+d*h*f,this._w=c*u*f-d*h*p;break;case"ZYX":this._x=d*u*f-c*h*p,this._y=c*h*f+d*u*p,this._z=c*u*p-d*h*f,this._w=c*u*f+d*h*p;break;case"YZX":this._x=d*u*f+c*h*p,this._y=c*h*f+d*u*p,this._z=c*u*p-d*h*f,this._w=c*u*f-d*h*p;break;case"XZY":this._x=d*u*f-c*h*p,this._y=c*h*f-d*u*p,this._z=c*u*p+d*h*f,this._w=c*u*f+d*h*p;break;default:ne("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],d=n+a+f;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(r-c)*h,this._z=(o-s)*h}else if(n>a&&n>f){let h=2*Math.sqrt(1+n-a-f);this._w=(u-l)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+c)/h}else if(a>f){let h=2*Math.sqrt(1+a-n-f);this._w=(r-c)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+f-n-a);this._w=(o-s)/h,this._x=(r+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Pc.copy(this).projectOnVector(t),this.sub(Pc)}reflect(t){return this.sub(Pc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pc=new O,xu=new tn,ce=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],h=n[5],p=n[8],_=s[0],x=s[3],m=s[6],v=s[1],S=s[4],M=s[7],T=s[2],y=s[5],g=s[8];return r[0]=o*_+a*v+l*T,r[3]=o*x+a*S+l*y,r[6]=o*m+a*M+l*g,r[1]=c*_+u*v+f*T,r[4]=c*x+u*S+f*y,r[7]=c*m+u*M+f*g,r[2]=d*_+h*v+p*T,r[5]=d*x+h*S+p*y,r[8]=d*m+h*M+p*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*o-a*c,d=a*l-u*r,h=c*r-o*l,p=e*f+n*d+s*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=f*_,t[1]=(s*c-u*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=h*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return oi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ic.makeScale(t,e)),this}rotate(t){return oi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ic.makeRotation(-t)),this}translate(t,e){return oi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ic.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ic=new ce,vu=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_u=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ye=Ap();qa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ws===void 0&&(ws=Hs("canvas")),ws.width=t.width,ws.height=t.height;let s=ws.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ws}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Hs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ti(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ti(e[n]/255)*255):e[n]=Ti(e[n]);return{data:e,width:t.width,height:t.height}}else return ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ep=0,Xs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=hr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Lc(s[o].image)):r.push(Lc(s[o]))}else r=Lc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};Cp=0,Dc=new O,pn=class i extends li{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ri,s=ri,r=vn,o=vs,a=Qn,l=An,c=i.DEFAULT_ANISOTROPY,u=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=hr(),this.name="",this.source=new Xs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dc).x}get height(){return this.source.getSize(Dc).y}get depth(){return this.source.getSize(Dc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ne(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_h)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Va:t.x=t.x-Math.floor(t.x);break;case ri:t.x=t.x<0?0:1;break;case Ha:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Va:t.y=t.y-Math.floor(t.y);break;case ri:t.y=t.y<0?0:1;break;case Ha:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=_h;pn.DEFAULT_ANISOTROPY=1;Le=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=_e(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],d=l[1],h=l[5],p=l[9],_=l[2],x=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-_)<.01&&Math.abs(p-x)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+_)<.1&&Math.abs(p+x)<.1&&Math.abs(c+h+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,M=(h+1)/2,T=(m+1)/2,y=(u+d)/4,g=(f+_)/4,b=(p+x)/4;return S>M&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=y/n,r=g/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=y/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=g/r,s=b/r),this.set(n,s,r,e),this}let v=Math.sqrt((x-p)*(x-p)+(f-_)*(f-_)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(x-p)/v,this.y=(f-_)/v,this.z=(d-u)/v,this.w=Math.acos((c+h+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ya=class extends li{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new pn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Xs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},We=class extends Ya{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Wr=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Za=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},xe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,u,f,d,h,p,_,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,f,d,h,p,_,x)}set(t,e,n,s,r,o,a,l,c,u,f,d,h,p,_,x){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=d,m[3]=h,m[7]=p,m[11]=_,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/As.setFromMatrixColumn(t,0).length(),r=1/As.setFromMatrixColumn(t,1).length(),o=1/As.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*u,h=o*f,p=a*u,_=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=h+p*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=p+h*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,h=l*f,p=c*u,_=c*f;e[0]=d+_*a,e[4]=p*a-h,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=h*a-p,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,h=l*f,p=c*u,_=c*f;e[0]=d-_*a,e[4]=-o*f,e[8]=p+h*a,e[1]=h+p*a,e[5]=o*u,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,h=o*f,p=a*u,_=a*f;e[0]=l*u,e[4]=p*c-h,e[8]=d*c+_,e[1]=l*f,e[5]=_*c+d,e[9]=h*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,h=o*c,p=a*l,_=a*c;e[0]=l*u,e[4]=_-d*f,e[8]=p*f+h,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=h*f+p,e[10]=d-_*f}else if(t.order==="XZY"){let d=o*l,h=o*c,p=a*l,_=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=d*f+_,e[5]=o*u,e[9]=h*f-p,e[2]=p*f-h,e[6]=a*u,e[10]=_*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rp,t,Pp)}lookAt(t,e,n){let s=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Oi.crossVectors(n,Cn),Oi.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Oi.crossVectors(n,Cn)),Oi.normalize(),ta.crossVectors(Cn,Oi),s[0]=Oi.x,s[4]=ta.x,s[8]=Cn.x,s[1]=Oi.y,s[5]=ta.y,s[9]=Cn.y,s[2]=Oi.z,s[6]=ta.z,s[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],h=n[13],p=n[2],_=n[6],x=n[10],m=n[14],v=n[3],S=n[7],M=n[11],T=n[15],y=s[0],g=s[4],b=s[8],C=s[12],w=s[1],R=s[5],I=s[9],D=s[13],U=s[2],B=s[6],H=s[10],k=s[14],X=s[3],G=s[7],$=s[11],st=s[15];return r[0]=o*y+a*w+l*U+c*X,r[4]=o*g+a*R+l*B+c*G,r[8]=o*b+a*I+l*H+c*$,r[12]=o*C+a*D+l*k+c*st,r[1]=u*y+f*w+d*U+h*X,r[5]=u*g+f*R+d*B+h*G,r[9]=u*b+f*I+d*H+h*$,r[13]=u*C+f*D+d*k+h*st,r[2]=p*y+_*w+x*U+m*X,r[6]=p*g+_*R+x*B+m*G,r[10]=p*b+_*I+x*H+m*$,r[14]=p*C+_*D+x*k+m*st,r[3]=v*y+S*w+M*U+T*X,r[7]=v*g+S*R+M*B+T*G,r[11]=v*b+S*I+M*H+T*$,r[15]=v*C+S*D+M*k+T*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],d=t[10],h=t[14],p=t[3],_=t[7],x=t[11],m=t[15],v=l*h-c*d,S=a*h-c*f,M=a*d-l*f,T=o*h-c*u,y=o*d-l*u,g=o*f-a*u;return e*(_*v-x*S+m*M)-n*(p*v-x*T+m*y)+s*(p*S-_*T+m*g)-r*(p*M-_*y+x*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],d=t[10],h=t[11],p=t[12],_=t[13],x=t[14],m=t[15],v=e*a-n*o,S=e*l-s*o,M=e*c-r*o,T=n*l-s*a,y=n*c-r*a,g=s*c-r*l,b=u*_-f*p,C=u*x-d*p,w=u*m-h*p,R=f*x-d*_,I=f*m-h*_,D=d*m-h*x,U=v*D-S*I+M*R+T*w-y*C+g*b;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/U;return t[0]=(a*D-l*I+c*R)*B,t[1]=(s*I-n*D-r*R)*B,t[2]=(_*g-x*y+m*T)*B,t[3]=(d*y-f*g-h*T)*B,t[4]=(l*w-o*D-c*C)*B,t[5]=(e*D-s*w+r*C)*B,t[6]=(x*M-p*g-m*S)*B,t[7]=(u*g-d*M+h*S)*B,t[8]=(o*I-a*w+c*b)*B,t[9]=(n*w-e*I-r*b)*B,t[10]=(p*y-_*M+m*v)*B,t[11]=(f*M-u*y-h*v)*B,t[12]=(a*C-o*R-l*b)*B,t[13]=(e*R-n*C+s*b)*B,t[14]=(_*S-p*T-x*v)*B,t[15]=(u*T-f*S+d*v)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,f=a+a,d=r*c,h=r*u,p=r*f,_=o*u,x=o*f,m=a*f,v=l*c,S=l*u,M=l*f,T=n.x,y=n.y,g=n.z;return s[0]=(1-(_+m))*T,s[1]=(h+M)*T,s[2]=(p-S)*T,s[3]=0,s[4]=(h-M)*y,s[5]=(1-(d+m))*y,s[6]=(x+v)*y,s[7]=0,s[8]=(p+S)*g,s[9]=(x-v)*g,s[10]=(1-(d+_))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=As.set(s[0],s[1],s[2]).length(),a=As.set(s[4],s[5],s[6]).length(),l=As.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Wn.copy(this);let c=1/o,u=1/a,f=1/l;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=u,Wn.elements[5]*=u,Wn.elements[6]*=u,Wn.elements[8]*=f,Wn.elements[9]*=f,Wn.elements[10]*=f,e.setFromRotationMatrix(Wn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Gn,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),h=(n+s)/(n-s),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===Gn)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Vs)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Gn,l=!1){let c=this.elements,u=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),h=-(n+s)/(n-s),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===Gn)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===Vs)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},As=new O,Wn=new xe,Rp=new O(0,0,0),Pp=new O(1,1,1),Oi=new O,ta=new O,Cn=new O,yu=new xe,Mu=new tn,on=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],d=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_e(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(_e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return yu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mu.setFromEuler(this),this.setFromQuaternion(Mu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};on.DEFAULT_ORDER="XYZ";Xr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ip=0,Su=new O,Es=new tn,vi=new xe,ea=new O,Ir=new O,Lp=new O,Dp=new tn,bu=new O(1,0,0),Tu=new O(0,1,0),wu=new O(0,0,1),Au={type:"added"},Np={type:"removed"},Cs={type:"childadded",child:null},Nc={type:"childremoved",child:null},Uc=!0,Fc=!0,mn=class i extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new on,n=new tn,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new ce}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=Uc,this.matrixWorldAutoUpdate=Fc,this.matrixWorldNeedsUpdate=!1,this.layers=new Xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.multiply(Es),this}rotateOnWorldAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.premultiply(Es),this}rotateX(t){return this.rotateOnAxis(bu,t)}rotateY(t){return this.rotateOnAxis(Tu,t)}rotateZ(t){return this.rotateOnAxis(wu,t)}translateOnAxis(t,e){return Su.copy(t).applyQuaternion(this.quaternion),this.position.add(Su.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bu,t)}translateY(t){return this.translateOnAxis(Tu,t)}translateZ(t){return this.translateOnAxis(wu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ea.copy(t):ea.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(Ir,ea,this.up):vi.lookAt(ea,Ir,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),Es.setFromRotationMatrix(vi),this.quaternion.premultiply(Es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(oe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Au),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null):oe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Np),Nc.child=t,this.dispatchEvent(Nc),Nc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Au),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,t,Lp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,Dp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),d=o(t.skeletons),h=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fc=t}};mn.DEFAULT_UP=new O(0,1,0);Ne=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Up={type:"move"},qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let x=e.getJointPose(_,n),m=this._getHandJoint(c,_);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,p=.005;c.inputState.pinching&&d>h+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=h-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Up)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ne;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},rs={h:0,s:0,l:0};Ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ye.workingColorSpace){if(t=bp(t,1),e=_e(e,0,1),n=_e(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Oc(o,r,t+1/3),this.g=Oc(o,r,t),this.b=Oc(o,r,t-1/3)}return ye.colorSpaceToWorking(this,s),this}setStyle(t,e=ln){function n(r){r!==void 0&&parseFloat(r)<1&&ne("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ne("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ne("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let n=Gf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ne("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ti(t.r),this.g=Ti(t.g),this.b=Ti(t.b),this}copyLinearToSRGB(t){return this.r=ks(t.r),this.g=ks(t.g),this.b=ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return ye.workingToColorSpace(dn.copy(this),t),Math.round(_e(dn.r*255,0,255))*65536+Math.round(_e(dn.g*255,0,255))*256+Math.round(_e(dn.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(dn.copy(this),e);let n=dn.r,s=dn.g,r=dn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=ln){ye.workingToColorSpace(dn.copy(this),t);let e=dn.r,n=dn.g,s=dn.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Xn),this.setHSL(Xn.h+t,Xn.s+e,Xn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xn),t.getHSL(rs),Xn.s===0&&(Xn.h=rs.h),rs.s===0&&(rs.h=Xn.h);let n=Rc(Xn.h,rs.h,e),s=Rc(Xn.s,rs.s,e),r=Rc(Xn.l,rs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new Ut;Ut.NAMES=Gf;Ys=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},qn=new O,_i=new O,Bc=new O,yi=new O,Rs=new O,Ps=new O,Eu=new O,zc=new O,kc=new O,Gc=new O,Vc=new Le,Hc=new Le,Wc=new Le,qr=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),qn.subVectors(t,e),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){qn.subVectors(s,e),_i.subVectors(n,e),Bc.subVectors(t,e);let o=qn.dot(qn),a=qn.dot(_i),l=qn.dot(Bc),c=_i.dot(_i),u=_i.dot(Bc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,h=(c*l-a*u)*d,p=(o*u-a*l)*d;return r.set(1-h-p,p,h)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yi.x),l.addScaledVector(o,yi.y),l.addScaledVector(a,yi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Vc.setScalar(0),Hc.setScalar(0),Wc.setScalar(0),Vc.fromBufferAttribute(t,e),Hc.fromBufferAttribute(t,n),Wc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Vc,r.x),o.addScaledVector(Hc,r.y),o.addScaledVector(Wc,r.z),o}static isFrontFacing(t,e,n,s){return qn.subVectors(n,e),_i.subVectors(t,e),qn.cross(_i).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),qn.cross(_i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Rs.subVectors(s,n),Ps.subVectors(r,n),zc.subVectors(t,n);let l=Rs.dot(zc),c=Ps.dot(zc);if(l<=0&&c<=0)return e.copy(n);kc.subVectors(t,s);let u=Rs.dot(kc),f=Ps.dot(kc);if(u>=0&&f<=u)return e.copy(s);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(Rs,o);Gc.subVectors(t,r);let h=Rs.dot(Gc),p=Ps.dot(Gc);if(p>=0&&h<=p)return e.copy(r);let _=h*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Ps,a);let x=u*p-h*f;if(x<=0&&f-u>=0&&h-p>=0)return Eu.subVectors(r,s),a=(f-u)/(f-u+(h-p)),e.copy(s).addScaledVector(Eu,a);let m=1/(x+_+d);return o=_*m,a=d*m,e.copy(n).addScaledVector(Rs,o).addScaledVector(Ps,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ci=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Yn):Yn.fromBufferAttribute(r,o),Yn.applyMatrix4(t.matrixWorld),this.expandByPoint(Yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),na.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),na.copy(n.boundingBox)),na.applyMatrix4(t.matrixWorld),this.union(na)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Yn),Yn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Lr),ia.subVectors(this.max,Lr),Is.subVectors(t.a,Lr),Ls.subVectors(t.b,Lr),Ds.subVectors(t.c,Lr),!Xc(Fp,Is,Ls,Ds,ia)))return!1;Bi.subVectors(Ls,Is),zi.subVectors(Ds,Ls),os.subVectors(Is,Ds);let e=[0,-Bi.z,Bi.y,0,-zi.z,zi.y,0,-os.z,os.y,Bi.z,0,-Bi.x,zi.z,0,-zi.x,os.z,0,-os.x,-Bi.y,Bi.x,0,-zi.y,zi.x,0,-os.y,os.x,0];return Xc(e,Is,Ls,Ds,ia)?(sa.crossVectors(Bi,zi),e=[sa.x,sa.y,sa.z],Xc(e,Is,Ls,Ds,ia)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Mi=[new O,new O,new O,new O,new O,new O,new O,new O],Yn=new O,na=new ci,Is=new O,Ls=new O,Ds=new O,Bi=new O,zi=new O,os=new O,Lr=new O,ia=new O,sa=new O,as=new O,Fp=[1,0,0,0,1,0,0,0,1];Ke=new O,ra=new rt,Op=0,Ge=class extends li{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Op++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ff,this.updateRanges=[],this.gpuType=Mn,this.version=0,this._normalizationScale=t!==void 0?Dh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ra.fromBufferAttribute(this,e),ra.applyMatrix3(t),this.setXY(e,ra.x,ra.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix3(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Tp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):wp(t,this.array)}},Zs=class extends Ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Js=class extends Ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}},ie=class extends Ge{constructor(t,e,n){super(new Float32Array(t),e,n)}},Bp=new ci,Dr=new O,qc=new O,hi=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Bp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Dr.subVectors(t,this.center);let e=Dr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Dr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Dr.copy(t.center).add(qc)),this.expandByPoint(Dr.copy(t.center).sub(qc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},zp=0,kn=new xe,Yc=new mn,Ns=new O,Rn=new ci,Nr=new ci,ii=new O,oa=new O,aa=new O,be=class i extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yp(t)?Js:Zs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ce().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return kn.makeRotationFromQuaternion(t),this.applyMatrix4(kn),this}rotateX(t){return kn.makeRotationX(t),this.applyMatrix4(kn),this}rotateY(t){return kn.makeRotationY(t),this.applyMatrix4(kn),this}rotateZ(t){return kn.makeRotationZ(t),this.applyMatrix4(kn),this}translate(t,e,n){return kn.makeTranslation(t,e,n),this.applyMatrix4(kn),this}scale(t,e,n){return kn.makeScale(t,e,n),this.applyMatrix4(kn),this}lookAt(t){return Yc.lookAt(t),Yc.updateMatrix(),this.applyMatrix4(Yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ie(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(oa.addVectors(this.boundingBox.min,Rn.min),aa.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(oa),this.boundingBox.expandByPoint(aa)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Nr.setFromBufferAttribute(a),this.morphTargetsRelative?(oa.addVectors(Rn.min,Nr.min),aa.addVectors(Rn.max,Nr.max),Rn.expandByPoint(oa),Rn.expandByPoint(aa)):(Rn.expandByPoint(Nr.min),Rn.expandByPoint(Nr.max))}Rn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ii.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ii));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)ii.fromBufferAttribute(a,c),l&&(Ns.fromBufferAttribute(t,c),ii.add(Ns)),s=Math.max(s,n.distanceToSquared(ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ge(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new O,l[C]=new O;let u=new O,f=new O,d=new O,h=new rt,p=new rt,_=new rt,x=new O,m=new O;function v(C,w,R){c[C]=c[w]=c[R]=1,u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,w),d.fromBufferAttribute(n,R),h.fromBufferAttribute(r,C),p.fromBufferAttribute(r,w),_.fromBufferAttribute(r,R),f.sub(u),d.sub(u),p.sub(h),_.sub(h);let I=1/(p.x*_.y-_.x*p.y);isFinite(I)&&(x.copy(f).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(I),m.copy(d).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(I),a[C].add(x),a[w].add(x),a[R].add(x),l[C].add(m),l[w].add(m),l[R].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let C=0,w=S.length;C<w;++C){let R=S[C],I=R.start,D=R.count;for(let U=I,B=Math.min(t.count,I+D);U<B;U+=3)v(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let M=new O,T=new O,y=new O,g=new O;function b(C){y.fromBufferAttribute(s,C),g.copy(y);let w=a[C];M.copy(w),M.sub(y.multiplyScalar(y.dot(w))).normalize(),M.lengthSq()===0&&(Math.abs(g.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(g,M).normalize()),T.crossVectors(g,w);let I=T.dot(l[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,I)}for(let C=0,w=n.count;C<w;++C)c[C]&&b(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,u=new O,f=new O;if(t)for(let d=0,h=t.count;d<h;d+=3){let p=t.getX(d+0),_=t.getX(d+1),x=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,x),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,x),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,h=e.count;d<h;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ii.fromBufferAttribute(t,e),ii.normalize(),t.setXYZ(e,ii.x,ii.y,ii.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u),h=0,p=0;for(let _=0,x=l.length;_<x;_++){a.isInterleavedBufferAttribute?h=l[_]*a.data.stride+a.offset:h=l[_]*u;for(let m=0;m<u;m++)d[p++]=c[h++]}return new Ge(d,u,f)}if(this.index===null)return ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let d=c[u],h=t(d,n);l.push(h)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let h=c[f];u.push(h.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zc=new O,kp=new O,Gp=new ce,Pn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Zc.subVectors(n,e).cross(kp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Zc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Gp.getNormalMatrix(t),s=this.coplanarPoint(Zc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Vp=0,Zn=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=hr(),this.name="",this.type="Material",this.blending=lr,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xh,this.blendDst=vh,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Da,this.stencilZFail=Da,this.stencilZPass=Da,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ne(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ut().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Pn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Si=new O,Jc=new O,la=new O,ca=new O,$s=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Si.copy(this.origin).addScaledVector(this.direction,e),Si.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Jc.copy(t).add(e).multiplyScalar(.5),la.copy(e).sub(t).normalize(),ca.copy(this.origin).sub(Jc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(la),a=ca.dot(this.direction),l=-ca.dot(la),c=ca.lengthSq(),u=Math.abs(1-o*o),f,d,h,p;if(u>0)if(f=o*l-a,d=o*a-l,p=r*u,f>=0)if(d>=-p)if(d<=p){let _=1/u;f*=_,d*=_,h=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d<=-p?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),h=-f*f+d*(d+2*l)+c):d<=p?(f=0,d=Math.min(Math.max(-r,-l),r),h=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),h=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Jc).addScaledVector(la,d),h}intersectSphere(t,e){if(t.radius<0)return null;Si.subVectors(t.center,this.origin);let n=Si.dot(this.direction),s=Si.dot(Si)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Si)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=t.x-o.x,d=t.y-o.y,h=t.z-o.z,p=e.x-o.x,_=e.y-o.y,x=e.z-o.z,m=n.x-o.x,v=n.y-o.y,S=n.z-o.z,M=Math.abs(l),T=Math.abs(c),y=Math.abs(u),g,b,C,w,R,I,D,U,B,H,k,X;if(M>=T&&M>=y?(C=l,I=f,B=p,X=m,l>=0?(g=c,b=u,w=d,R=h,D=_,U=x,H=v,k=S):(g=u,b=c,w=h,R=d,D=x,U=_,H=S,k=v)):T>=y?(C=c,I=d,B=_,X=v,c>=0?(g=u,b=l,w=h,R=f,D=x,U=p,H=S,k=m):(g=l,b=u,w=f,R=h,D=p,U=x,H=m,k=S)):(C=u,I=h,B=x,X=S,u>=0?(g=l,b=c,w=f,R=d,D=p,U=_,H=m,k=v):(g=c,b=l,w=d,R=f,D=_,U=p,H=v,k=m)),C===0)return null;let G=g/C,$=b/C,st=1/C,ft=w-G*I,Vt=R-$*I,W=D-G*B,K=U-$*B,at=H-G*X,mt=k-$*X,ut=at*K-mt*W,ht=ft*mt-Vt*at,se=W*Vt-K*ft;if(s){if(ut<0||ht<0||se<0)return null}else if((ut<0||ht<0||se<0)&&(ut>0||ht>0||se>0))return null;let Nt=ut+ht+se;if(Nt===0)return null;let Xt=st*(ut*I+ht*B+se*X);return(Nt>0?Xt<0:Xt>0)?null:this.at(Xt/Nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jn=class extends Zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=_l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Cu=new xe,ls=new $s,ha=new hi,Ru=new O,ua=new O,fa=new O,da=new O,Pu=new O,Iu=new O,Lu=new O,pa=new rt,ma=new rt,ga=new rt,$c=new Le,xa=new Le,Du=new O,va=new O,ae=class extends mn{constructor(t=new be,e=new Jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){xa.setScalar(0);for(let c=0,u=o.length;c<u;c++){let f=l[c];f!==0&&($c.fromBufferAttribute(o[c],e),a?xa.addScaledVector($c,f):xa.addScaledVector($c.sub(n),f))}n.add(xa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(r),ls.copy(t.ray).recast(t.near),!(ha.containsPoint(ls.origin)===!1&&(ls.intersectSphere(ha,Ru)===null||ls.origin.distanceToSquared(Ru)>(t.far-t.near)**2))&&(Cu.copy(r).invert(),ls.copy(t.ray).applyMatrix4(Cu),!(n.boundingBox!==null&&ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ls)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let x=d[p],m=o[x.materialIndex],v=Math.max(x.start,h.start),S=Math.min(a.count,Math.min(x.start+x.count,h.start+h.count));for(let M=v,T=S;M<T;M+=3){let y=a.getX(M),g=a.getX(M+1),b=a.getX(M+2);s=_a(this,m,t,n,c,u,f,y,g,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,h.start),_=Math.min(a.count,h.start+h.count);for(let x=p,m=_;x<m;x+=3){let v=a.getX(x),S=a.getX(x+1),M=a.getX(x+2);s=_a(this,o,t,n,c,u,f,v,S,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let x=d[p],m=o[x.materialIndex],v=Math.max(x.start,h.start),S=Math.min(l.count,Math.min(x.start+x.count,h.start+h.count));for(let M=v,T=S;M<T;M+=3){let y=M,g=M+1,b=M+2;s=_a(this,m,t,n,c,u,f,y,g,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,h.start),_=Math.min(l.count,h.start+h.count);for(let x=p,m=_;x<m;x+=3){let v=x,S=x+1,M=x+2;s=_a(this,o,t,n,c,u,f,v,S,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};Yr=class extends pn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=He,u=He,f,d){super(null,o,a,l,c,u,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},js=class extends Ge{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Us=new xe,Nu=new xe,ya=[],Uu=new ci,Wp=new xe,Ur=new ae,Fr=new hi,wi=class extends ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new js(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Us),Uu.copy(t.boundingBox).applyMatrix4(Us),this.boundingBox.union(Uu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Us),Fr.copy(t.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(Fr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ur.geometry=this.geometry,Ur.material=this.material,Ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fr.copy(this.boundingSphere),Fr.applyMatrix4(n),t.ray.intersectsSphere(Fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Us),Nu.multiplyMatrices(n,Us),Ur.matrixWorld=Nu,Ur.raycast(t,ya);for(let o=0,a=ya.length;o<a;o++){let l=ya[o];l.instanceId=r,l.object=this,e.push(l)}ya.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new js(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Yr(new Float32Array(s*this.count),s,this.count,Tl,Mn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},cs=new hi,Xp=new rt(.5,.5),Ma=new O,Gi=class{constructor(t=new Pn,e=new Pn,n=new Pn,s=new Pn,r=new Pn,o=new Pn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Gn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],d=r[6],h=r[7],p=r[8],_=r[9],x=r[10],m=r[11],v=r[12],S=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-o,h-u,m-p,T-v).normalize(),s[1].setComponents(c+o,h+u,m+p,T+v).normalize(),s[2].setComponents(c+a,h+f,m+_,T+S).normalize(),s[3].setComponents(c-a,h-f,m-_,T-S).normalize(),n)s[4].setComponents(l,d,x,M).normalize(),s[5].setComponents(c-l,h-d,m-x,T-M).normalize();else if(s[4].setComponents(c-l,h-d,m-x,T-M).normalize(),e===Gn)s[5].setComponents(c+l,h+d,m+x,T+M).normalize();else if(e===Vs)s[5].setComponents(l,d,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(t){cs.center.set(0,0,0);let e=Xp.distanceTo(t.center);return cs.radius=.7071067811865476+e,cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ma.x=s.normal.x>0?t.max.x:t.min.x,Ma.y=s.normal.y>0?t.max.y:t.min.y,Ma.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ma)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fu=new xe,Ja=class i{constructor(){this.coordinateSystem=Gn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Fu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Gi),n[s].setFromProjectionMatrix(Fu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Gi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}},Qs=class extends Zn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},$a=new O,ja=new O,Ou=new xe,Or=new $s,Sa=new hi,jc=new O,Bu=new O,Qa=class extends mn{constructor(t=new be,e=new Qs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)$a.fromBufferAttribute(e,s-1),ja.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=$a.distanceTo(ja);t.setAttribute("lineDistance",new ie(n,1))}else ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(s),Sa.radius+=r,t.ray.intersectsSphere(Sa)===!1)return;Ou.copy(s).invert(),Or.copy(t.ray).applyMatrix4(Ou);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let h=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let _=h,x=p-1;_<x;_+=c){let m=u.getX(_),v=u.getX(_+1),S=ba(this,t,Or,l,m,v,_);S&&e.push(S)}if(this.isLineLoop){let _=u.getX(p-1),x=u.getX(h),m=ba(this,t,Or,l,_,x,p-1);m&&e.push(m)}}else{let h=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let _=h,x=p-1;_<x;_+=c){let m=ba(this,t,Or,l,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){let _=ba(this,t,Or,l,p-1,h,p-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};zu=new O,ku=new O,Zr=class extends Qa{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)zu.fromBufferAttribute(e,s),ku.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+zu.distanceTo(ku);t.setAttribute("lineDistance",new ie(n,1))}else ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ka=class extends Zn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Gu=new xe,oh=new $s,Ta=new hi,wa=new O,$n=class extends mn{constructor(t=new be,e=new Ka){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(s),Ta.radius+=r,t.ray.intersectsSphere(Ta)===!1)return;Gu.copy(s).invert(),oh.copy(t.ray).applyMatrix4(Gu);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),h=Math.min(c.count,o.start+o.count);for(let p=d,_=h;p<_;p++){let x=c.getX(p);wa.fromBufferAttribute(f,x),Vu(wa,x,l,s,t,e,this)}}else{let d=Math.max(0,o.start),h=Math.min(f.count,o.start+o.count);for(let p=d,_=h;p<_;p++)wa.fromBufferAttribute(f,p),Vu(wa,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Jr=class extends pn{constructor(t=[],e=Ri,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},hs=class extends pn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ai=class extends pn{constructor(t,e,n=jn,s,r,o,a=He,l=He,c,u=ai,f=1){if(u!==ai&&u!==fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},$r=class extends Ai{constructor(t,e=jn,n=Ri,s,r,o=He,a=He,l,c=ai){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},jr=class extends pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},_n=class i extends be{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],d=0,h=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(u,3)),this.setAttribute("uv",new ie(f,2));function p(_,x,m,v,S,M,T,y,g,b,C){let w=M/g,R=T/b,I=M/2,D=T/2,U=y/2,B=g+1,H=b+1,k=0,X=0,G=new O;for(let $=0;$<H;$++){let st=$*R-D;for(let ft=0;ft<B;ft++){let Vt=ft*w-I;G[_]=Vt*v,G[x]=st*S,G[m]=U,c.push(G.x,G.y,G.z),G[_]=0,G[x]=0,G[m]=y>0?1:-1,u.push(G.x,G.y,G.z),f.push(ft/g),f.push(1-$/b),k+=1}}for(let $=0;$<b;$++)for(let st=0;st<g;st++){let ft=d+st+B*$,Vt=d+st+B*($+1),W=d+(st+1)+B*($+1),K=d+(st+1)+B*$;l.push(ft,Vt,K),l.push(Vt,W,K),X+=6}a.addGroup(h,X,C),h+=X,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Xe=class i extends be{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],h=[],p=0,_=[],x=n/2,m=0;v(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new ie(f,3)),this.setAttribute("normal",new ie(d,3)),this.setAttribute("uv",new ie(h,2));function v(){let M=new O,T=new O,y=0,g=(e-t)/n;for(let b=0;b<=r;b++){let C=[],w=b/r,R=w*(e-t)+t;for(let I=0;I<=s;I++){let D=I/s,U=D*l+a,B=Math.sin(U),H=Math.cos(U);T.x=R*B,T.y=-w*n+x,T.z=R*H,f.push(T.x,T.y,T.z),M.set(B,g,H).normalize(),d.push(M.x,M.y,M.z),h.push(D,1-w),C.push(p++)}_.push(C)}for(let b=0;b<s;b++)for(let C=0;C<r;C++){let w=_[C][b],R=_[C+1][b],I=_[C+1][b+1],D=_[C][b+1];(t>0||C!==0)&&(u.push(w,R,D),y+=3),(e>0||C!==r-1)&&(u.push(R,I,D),y+=3)}c.addGroup(m,y,0),m+=y}function S(M){let T=p,y=new rt,g=new O,b=0,C=M===!0?t:e,w=M===!0?1:-1;for(let I=1;I<=s;I++)f.push(0,x*w,0),d.push(0,w,0),h.push(.5,.5),p++;let R=p;for(let I=0;I<=s;I++){let U=I/s*l+a,B=Math.cos(U),H=Math.sin(U);g.x=C*H,g.y=x*w,g.z=C*B,f.push(g.x,g.y,g.z),d.push(0,w,0),y.x=B*.5+.5,y.y=H*.5*w+.5,h.push(y.x,y.y),p++}for(let I=0;I<s;I++){let D=T+I,U=R+I;M===!0?u.push(U,U+1,D):u.push(U+1,U,D),b+=3}c.addGroup(m,b,M===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qr=class i extends Xe{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ks=class i extends be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new ie(r,3)),this.setAttribute("normal",new ie(r.slice(),3)),this.setAttribute("uv",new ie(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let S=new O,M=new O,T=new O;for(let y=0;y<e.length;y+=3)h(e[y+0],S),h(e[y+1],M),h(e[y+2],T),l(S,M,T,v)}function l(v,S,M,T){let y=T+1,g=[];for(let b=0;b<=y;b++){g[b]=[];let C=v.clone().lerp(M,b/y),w=S.clone().lerp(M,b/y),R=y-b;for(let I=0;I<=R;I++)I===0&&b===y?g[b][I]=C:g[b][I]=C.clone().lerp(w,I/R)}for(let b=0;b<y;b++)for(let C=0;C<2*(y-b)-1;C++){let w=Math.floor(C/2);C%2===0?(d(g[b][w+1]),d(g[b+1][w]),d(g[b][w])):(d(g[b][w+1]),d(g[b+1][w+1]),d(g[b+1][w]))}}function c(v){let S=new O;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(v),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function u(){let v=new O;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let M=x(v)/2/Math.PI+.5,T=m(v)/Math.PI+.5;o.push(M,1-T)}p(),f()}function f(){for(let v=0;v<o.length;v+=6){let S=o[v+0],M=o[v+2],T=o[v+4],y=Math.max(S,M,T),g=Math.min(S,M,T);y>.9&&g<.1&&(S<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function h(v,S){let M=v*3;S.x=t[M+0],S.y=t[M+1],S.z=t[M+2]}function p(){let v=new O,S=new O,M=new O,T=new O,y=new rt,g=new rt,b=new rt;for(let C=0,w=0;C<r.length;C+=9,w+=6){v.set(r[C+0],r[C+1],r[C+2]),S.set(r[C+3],r[C+4],r[C+5]),M.set(r[C+6],r[C+7],r[C+8]),y.set(o[w+0],o[w+1]),g.set(o[w+2],o[w+3]),b.set(o[w+4],o[w+5]),T.copy(v).add(S).add(M).divideScalar(3);let R=x(T);_(y,w+0,v,R),_(g,w+2,S,R),_(b,w+4,M,R)}}function _(v,S,M,T){T<0&&v.x===1&&(o[S]=v.x-1),M.x===0&&M.z===0&&(o[S]=T/2/Math.PI+.5)}function x(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},Kr=class i extends Ks{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},In=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ne("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,h=(o-u)/d;return(s+h)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new rt:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,s=[],r=[],o=[],a=new O,l=new xe;for(let h=0;h<=t;h++){let p=h/t;s[h]=this.getTangentAt(p,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(_e(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(a,p))}o[h].crossVectors(s[h],r[h])}if(e===!0){let h=Math.acos(_e(r[0].dot(r[t]),-1,1));h/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(h=-h);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],h*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},tr=class extends In{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,h=c-this.aY;l=d*u-h*f+this.aX,c=d*f+h*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},tl=class extends tr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};Hu=new O,Wu=new O,Qc=new Nh,Kc=new Nh,th=new Nh,er=class extends In{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Wu.subVectors(s[0],s[1]).add(s[0]),c=Wu);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Hu.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Hu),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),h),_=Math.pow(f.distanceToSquared(d),h),x=Math.pow(d.distanceToSquared(u),h);_<1e-4&&(_=1),p<1e-4&&(p=_),x<1e-4&&(x=_),Qc.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,p,_,x),Kc.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,p,_,x),th.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,p,_,x)}else this.curveType==="catmullrom"&&(Qc.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),Kc.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),th.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return n.set(Qc.calc(l),Kc.calc(l),th.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};to=class extends In{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(kr(t,s.x,r.x,o.x,a.x),kr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},el=class extends In{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(kr(t,s.x,r.x,o.x,a.x),kr(t,s.y,r.y,o.y,a.y),kr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},eo=class extends In{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nl=class extends In{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},no=class extends In{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(zr(t,s.x,r.x,o.x),zr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},il=class extends In{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(zr(t,s.x,r.x,o.x),zr(t,s.y,r.y,o.y),zr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},io=class extends In{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Xu(a,l.x,c.x,u.x,f.x),Xu(a,l.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this}},ah=Object.freeze({__proto__:null,ArcCurve:tl,CatmullRomCurve3:er,CubicBezierCurve:to,CubicBezierCurve3:el,EllipseCurve:tr,LineCurve:eo,LineCurve3:nl,QuadraticBezierCurve:no,QuadraticBezierCurve3:il,SplineCurve:io}),sl=class extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ah[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ah[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},us=class extends sl{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new eo(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new no(this.currentPoint.clone(),new rt(t,e),new rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new to(this.currentPoint.clone(),new rt(t,e),new rt(n,s),new rt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new io(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new tr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ln=class extends us{constructor(t){super(t),this.uuid=hr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new us().fromJSON(s))}return this}};hh=class{static triangulate(t,e,n=2){return Kp(t,e,n)}},bi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Yu(t),Zu(n,t);let o=t.length;e.forEach(Yu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Zu(n,e[l]);let a=hh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};Vn=class i extends be{constructor(t=new Ln([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ie(s,3)),this.setAttribute("uv",new ie(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,h=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:h-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:gm,S,M=!1,T,y,g,b;if(m){S=m.getSpacedPoints(u),M=!0,d=!1;let it=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(u,it),y=new O,g=new O,b=new O}d||(x=0,h=0,p=0,_=0);let C=a.extractPoints(c),w=C.shape,R=C.holes;!bi.isClockWise(w)&&(w=w.reverse());for(let it=0,vt=R.length;it<vt;it++){let V=R[it];bi.isClockWise(V)&&(R[it]=V.reverse())}function D(it){let V=10000000000000001e-36,Ft=it[0];for(let dt=1;dt<=it.length;dt++){let Wt=dt%it.length,Rt=it[Wt],fe=Rt.x-Ft.x,de=Rt.y-Ft.y,Me=fe*fe+de*de,F=Math.max(Math.abs(Rt.x),Math.abs(Rt.y),Math.abs(Ft.x),Math.abs(Ft.y)),De=V*F*F;if(Me<=De){it.splice(Wt,1),dt--;continue}Ft=Rt}}D(w),R.forEach(D);let U=R.length,B=w;for(let it=0;it<U;it++){let vt=R[it];w=w.concat(vt)}function H(it,vt,V){return vt||oe("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(vt,V)}let k=w.length;function X(it,vt,V){let Ft,dt,Wt,Rt=it.x-vt.x,fe=it.y-vt.y,de=V.x-it.x,Me=V.y-it.y,F=Rt*Rt+fe*fe,De=Rt*Me-fe*de;if(Math.abs(De)>Number.EPSILON){let ue=Math.sqrt(F),we=Math.sqrt(de*de+Me*Me),_t=vt.x-fe/ue,Se=vt.y+Rt/ue,Jt=V.x-Me/we,re=V.y+de/we,P=((Jt-_t)*Me-(re-Se)*de)/(Rt*Me-fe*de);Ft=_t+Rt*P-it.x,dt=Se+fe*P-it.y;let A=Ft*Ft+dt*dt;if(A<=2)return new rt(Ft,dt);Wt=Math.sqrt(A/2)}else{let ue=!1;Rt>Number.EPSILON?de>Number.EPSILON&&(ue=!0):Rt<-Number.EPSILON?de<-Number.EPSILON&&(ue=!0):Math.sign(fe)===Math.sign(Me)&&(ue=!0),ue?(Ft=-fe,dt=Rt,Wt=Math.sqrt(F)):(Ft=Rt,dt=fe,Wt=Math.sqrt(F/2))}return new rt(Ft/Wt,dt/Wt)}let G=[];for(let it=0,vt=B.length,V=vt-1,Ft=it+1;it<vt;it++,V++,Ft++)V===vt&&(V=0),Ft===vt&&(Ft=0),G[it]=X(B[it],B[V],B[Ft]);let $=[],st,ft=G.concat();for(let it=0,vt=U;it<vt;it++){let V=R[it];st=[];for(let Ft=0,dt=V.length,Wt=dt-1,Rt=Ft+1;Ft<dt;Ft++,Wt++,Rt++)Wt===dt&&(Wt=0),Rt===dt&&(Rt=0),st[Ft]=X(V[Ft],V[Wt],V[Rt]);$.push(st),ft=ft.concat(st)}let Vt;if(x===0)Vt=bi.triangulateShape(B,R);else{let it=[],vt=[];for(let V=0;V<x;V++){let Ft=V/x,dt=h*Math.cos(Ft*Math.PI/2),Wt=p*Math.sin(Ft*Math.PI/2)+_;for(let Rt=0,fe=B.length;Rt<fe;Rt++){let de=H(B[Rt],G[Rt],Wt);ht(de.x,de.y,-dt),Ft===0&&it.push(de)}for(let Rt=0,fe=U;Rt<fe;Rt++){let de=R[Rt];st=$[Rt];let Me=[];for(let F=0,De=de.length;F<De;F++){let ue=H(de[F],st[F],Wt);ht(ue.x,ue.y,-dt),Ft===0&&Me.push(ue)}Ft===0&&vt.push(Me)}}Vt=bi.triangulateShape(it,vt)}let W=Vt.length,K=p+_;for(let it=0;it<k;it++){let vt=d?H(w[it],ft[it],K):w[it];M?(g.copy(T.normals[0]).multiplyScalar(vt.x),y.copy(T.binormals[0]).multiplyScalar(vt.y),b.copy(S[0]).add(g).add(y),ht(b.x,b.y,b.z)):ht(vt.x,vt.y,0)}for(let it=1;it<=u;it++)for(let vt=0;vt<k;vt++){let V=d?H(w[vt],ft[vt],K):w[vt];M?(g.copy(T.normals[it]).multiplyScalar(V.x),y.copy(T.binormals[it]).multiplyScalar(V.y),b.copy(S[it]).add(g).add(y),ht(b.x,b.y,b.z)):ht(V.x,V.y,f/u*it)}for(let it=x-1;it>=0;it--){let vt=it/x,V=h*Math.cos(vt*Math.PI/2),Ft=p*Math.sin(vt*Math.PI/2)+_;for(let dt=0,Wt=B.length;dt<Wt;dt++){let Rt=H(B[dt],G[dt],Ft);ht(Rt.x,Rt.y,f+V)}for(let dt=0,Wt=R.length;dt<Wt;dt++){let Rt=R[dt];st=$[dt];for(let fe=0,de=Rt.length;fe<de;fe++){let Me=H(Rt[fe],st[fe],Ft);M?ht(Me.x,Me.y+S[u-1].y,S[u-1].x+V):ht(Me.x,Me.y,f+V)}}}at(),mt();function at(){let it=s.length/3;if(d){let vt=0,V=k*vt;for(let Ft=0;Ft<W;Ft++){let dt=Vt[Ft];se(dt[2]+V,dt[1]+V,dt[0]+V)}vt=u+x*2,V=k*vt;for(let Ft=0;Ft<W;Ft++){let dt=Vt[Ft];se(dt[0]+V,dt[1]+V,dt[2]+V)}}else{for(let vt=0;vt<W;vt++){let V=Vt[vt];se(V[2],V[1],V[0])}for(let vt=0;vt<W;vt++){let V=Vt[vt];se(V[0]+k*u,V[1]+k*u,V[2]+k*u)}}n.addGroup(it,s.length/3-it,0)}function mt(){let it=s.length/3,vt=0;ut(B,vt),vt+=B.length;for(let V=0,Ft=R.length;V<Ft;V++){let dt=R[V];ut(dt,vt),vt+=dt.length}n.addGroup(it,s.length/3-it,1)}function ut(it,vt){let V=it.length;for(;--V>=0;){let Ft=V,dt=V-1;dt<0&&(dt=it.length-1);for(let Wt=0,Rt=u+x*2;Wt<Rt;Wt++){let fe=k*Wt,de=k*(Wt+1),Me=vt+Ft+fe,F=vt+dt+fe,De=vt+dt+de,ue=vt+Ft+de;Nt(Me,F,De,ue)}}}function ht(it,vt,V){l.push(it),l.push(vt),l.push(V)}function se(it,vt,V){Xt(it),Xt(vt),Xt(V);let Ft=s.length/3,dt=v.generateTopUV(n,s,Ft-3,Ft-2,Ft-1);$t(dt[0]),$t(dt[1]),$t(dt[2])}function Nt(it,vt,V,Ft){Xt(it),Xt(vt),Xt(Ft),Xt(vt),Xt(V),Xt(Ft);let dt=s.length/3,Wt=v.generateSideWallUV(n,s,dt-6,dt-3,dt-2,dt-1);$t(Wt[0]),$t(Wt[1]),$t(Wt[3]),$t(Wt[1]),$t(Wt[2]),$t(Wt[3])}function Xt(it){s.push(l[it*3+0]),s.push(l[it*3+1]),s.push(l[it*3+2])}function $t(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return xm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ah[s.type]().fromJSON(s)),new i(n,t.options)}},gm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new rt(r,o),new rt(a,l),new rt(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],f=t[n*3+2],d=t[s*3],h=t[s*3+1],p=t[s*3+2],_=t[r*3],x=t[r*3+1],m=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new rt(o,1-l),new rt(c,1-f),new rt(d,1-p),new rt(_,1-m)]:[new rt(a,1-l),new rt(u,1-f),new rt(h,1-p),new rt(x,1-m)]}};ds=class i extends Ks{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ir=class i extends be{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=_e(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,f=new O,d=new rt,h=new O,p=new O,_=new O,x=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:x=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,h.x=m*1,h.y=-x,h.z=m*0,_.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:x=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,h.x=m*1,h.y=-x,h.z=m*0,p.copy(h),h.x+=_.x,h.y+=_.y,h.z+=_.z,h.normalize(),l.push(h.x,h.y,h.z),_.copy(p)}for(let v=0;v<=e;v++){let S=n+v*u*s,M=Math.sin(S),T=Math.cos(S);for(let y=0;y<=t.length-1;y++){f.x=t[y].x*M,f.y=t[y].y,f.z=t[y].x*T,o.push(f.x,f.y,f.z),d.x=v/e,d.y=y/(t.length-1),a.push(d.x,d.y);let g=l[3*y+0]*M,b=l[3*y+1],C=l[3*y+0]*T;c.push(g,b,C)}}for(let v=0;v<e;v++)for(let S=0;S<t.length-1;S++){let M=S+v*t.length,T=M,y=M+t.length,g=M+t.length+1,b=M+1;r.push(T,y,b),r.push(g,b,y)}this.setIndex(r),this.setAttribute("position",new ie(o,3)),this.setAttribute("uv",new ie(a,2)),this.setAttribute("normal",new ie(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},ao=class i extends Ks{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},wn=class i extends be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,f=t/a,d=e/l,h=[],p=[],_=[],x=[];for(let m=0;m<u;m++){let v=m*d-o;for(let S=0;S<c;S++){let M=S*f-r;p.push(M,-v,0),_.push(0,0,1),x.push(S/a),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let S=v+c*m,M=v+c*(m+1),T=v+1+c*(m+1),y=v+1+c*m;h.push(S,M,y),h.push(M,T,y)}this.setIndex(h),this.setAttribute("position",new ie(p,3)),this.setAttribute("normal",new ie(_,3)),this.setAttribute("uv",new ie(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},yn=class i extends be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new O,d=new O,h=[],p=[],_=[],x=[];for(let m=0;m<=n;m++){let v=[],S=m/n,M=o+S*a,T=t*Math.cos(M),y=Math.sqrt(t*t-T*T),g=0;m===0&&o===0?g=.5/e:m===n&&l===Math.PI&&(g=-.5/e);for(let b=0;b<=e;b++){let C=b/e,w=s+C*r;f.x=-y*Math.cos(w),f.y=T,f.z=y*Math.sin(w),p.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),x.push(C+g,1-S),v.push(c++)}u.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let S=u[m][v+1],M=u[m][v],T=u[m+1][v],y=u[m+1][v+1];(m!==0||o>0)&&h.push(S,M,y),(m!==n-1||l<Math.PI)&&h.push(M,T,y)}this.setIndex(h),this.setAttribute("position",new ie(p,3)),this.setAttribute("normal",new ie(_,3)),this.setAttribute("uv",new ie(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},lo=class i extends be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],f=[],d=new O,h=new O,p=new O;for(let _=0;_<=n;_++){let x=o+_/n*a;for(let m=0;m<=s;m++){let v=m/s*r;h.x=(t+e*Math.cos(x))*Math.cos(v),h.y=(t+e*Math.cos(x))*Math.sin(v),h.z=e*Math.sin(x),c.push(h.x,h.y,h.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),p.subVectors(h,d).normalize(),u.push(p.x,p.y,p.z),f.push(m/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let x=1;x<=s;x++){let m=(s+1)*_+x-1,v=(s+1)*(_-1)+x-1,S=(s+1)*(_-1)+x,M=(s+1)*_+x;l.push(m,v,M),l.push(v,S,M)}this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(u,3)),this.setAttribute("uv",new ie(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};Kn={clone:ys,merge:gn},_m=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ym=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ae=class extends Zn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_m,this.fragmentShader=ym,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ys(t.uniforms),this.uniformsGroups=vm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ut().setHex(s.value);break;case"v2":this.uniforms[n].value=new rt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Le().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ce().fromArray(s.value);break;case"m4":this.uniforms[n].value=new xe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},sr=class extends Ae{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},cn=class extends Zn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ei=class extends Zn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=_l,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},rl=class extends Zn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ol=class extends Zn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Vi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},al=class extends Vi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ih,endingEnd:ih}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case sh:r=t,a=2*e-n;break;case rh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case sh:o=t,l=2*n-e;break;case rh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,h=this._weightNext,p=(n-e)/(s-e),_=p*p,x=_*p,m=-d*x+2*d*_-d*p,v=(1+d)*x+(-1.5-2*d)*_+(-.5+d)*p+1,S=(-1-h)*x+(1.5+h)*_+.5*p,M=h*x-h*_;for(let T=0;T!==a;++T)r[T]=m*o[u+T]+v*o[c+T]+S*o[l+T]+M*o[f+T];return r}},ll=class extends Vi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),f=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*u;return r}},cl=class extends Vi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},hl=class extends Vi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-e)/(s-e),_=1-p;for(let x=0;x!==a;++x)r[x]=o[c+x]*_+o[l+x]*p;return r}let d=a*2,h=t-1;for(let p=0;p!==a;++p){let _=o[c+p],x=o[l+p],m=h*d+p*2,v=f[m],S=f[m+1],M=t*d+p*2,T=u[M],y=u[M+1],g=Sm(n,e,v,T,s);r[p]=qf(g,_,S,y,x)}return r}};Dn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fs(e,this.TimeBufferType),this.values=Fs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Fs(t.times,Array),values:Fs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ca(t.settings)&&(n.settings={inTangents:Fs(t.settings.inTangents,Array),outTangents:Fs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new hl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Gr:e=this.InterpolantFactoryMethodDiscrete;break;case Wa:e=this.InterpolantFactoryMethodLinear;break;case La:e=this.InterpolantFactoryMethodSmooth;break;case nh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ne("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gr;case this.InterpolantFactoryMethodLinear:return Wa;case this.InterpolantFactoryMethodSmooth:return La;case this.InterpolantFactoryMethodBezier:return nh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ca(this.settings)&&($u(this.settings.inTangents,t),$u(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ca(this.settings)&&(ju(this.settings.inTangents,t),ju(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(oe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(oe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){oe("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){oe("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Sp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){oe("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===La,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,d=f-n,h=f+n;for(let p=0;p!==n;++p){let _=e[f+p];if(_!==e[d+p]||_!==e[h+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let h=0;h!==n;++h)e[d+h]=e[f+h]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ca(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=Wa;Hi=class extends Dn{constructor(t,e,n){super(t,e,n)}};Hi.prototype.ValueTypeName="bool";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Gr;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;ul=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};ul.prototype.ValueTypeName="color";fl=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};fl.prototype.ValueTypeName="number";dl=class extends Vi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)tn.slerpFlat(r,0,o,c-a,o,c,l);return r}},co=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new dl(this.times,this.values,this.getValueSize(),t)}};co.prototype.ValueTypeName="quaternion";co.prototype.InterpolantFactoryMethodSmooth=void 0;Wi=class extends Dn{constructor(t,e,n){super(t,e,n)}};Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Gr;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;pl=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};pl.prototype.ValueTypeName="vector";Na={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Qu(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Qu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};ml=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let h=c[f],p=c[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Yf=new ml,rr=class{constructor(t){this.manager=t!==void 0?t:Yf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};rr.DEFAULT_MATERIAL_NAME="__DEFAULT";Os=new WeakMap,gl=class extends rr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Na.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=Os.get(o);f===void 0&&(f=[],Os.set(o,f)),f.push({onLoad:e,onError:s})}return o}let a=Hs("img");function l(){u(),e&&e(this);let f=Os.get(this)||[];for(let d=0;d<f.length;d++){let h=f[d];h.onLoad&&h.onLoad(this)}Os.delete(this),r.manager.itemEnd(t)}function c(f){u(),s&&s(f),Na.remove(`image:${t}`);let d=Os.get(this)||[];for(let h=0;h<d.length;h++){let p=d[h];p.onError&&p.onError(f)}Os.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Na.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}},ho=class extends rr{constructor(t){super(t)}load(t,e,n,s){let r=new pn,o=new gl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},uo=class extends mn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},fo=class extends uo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},eh=new xe,Ku=new O,tf=new O,xl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=An,this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gi,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ku.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ku),tf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(tf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){eh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(eh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Vs||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(eh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ra=new O,Pa=new tn,si=new O,po=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ra,Pa,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ra,Pa,si.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ra,Pa,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ra,Pa,si.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ki=new O,ef=new rt,nf=new rt,xn=class extends po{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Cc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xa*2*Math.atan(Math.tan(Cc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,ef,nf),e.subVectors(nf,ef)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Cc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ps=class extends po{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},uh=class extends xl{constructor(){super(new ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mo=class extends uo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new uh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},go=class extends be{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Bs=-90,zs=1,or=class extends mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(Bs,zs,t,e);s.layers=this.layers,this.add(s);let r=new xn(Bs,zs,t,e);r.layers=this.layers,this.add(r);let o=new xn(Bs,zs,t,e);o.layers=this.layers,this.add(o);let a=new xn(Bs,zs,t,e);a.layers=this.layers,this.add(a);let l=new xn(Bs,zs,t,e);l.layers=this.layers,this.add(l);let c=new xn(Bs,zs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,d,h),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},vl=class extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},xo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=bm.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};Fh="\\[\\]\\.:\\/",Tm=new RegExp("["+Fh+"]","g"),Oh="[^"+Fh+"]",wm="[^"+Fh.replace("\\.","")+"]",Am=/((?:WC+[\/:])*)/.source.replace("WC",Oh),Em=/(WCOD+)?/.source.replace("WCOD",wm),Cm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oh),Rm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oh),Pm=new RegExp("^"+Am+Em+Cm+Rm+"$"),Im=["material","materials","bones","map"],Ia=["__proto__","constructor","prototype"],fh=class{constructor(t,e,n){let s=n||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Tm,"")}static parseTrackName(t){let e=Pm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Im.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ia.includes(n)||Ia.includes(e.objectIndex)||Ia.includes(s)||Ia.includes(r)){oe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;oe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){oe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=fh;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];J_=new Float32Array(1),dh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function md(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function km(i){let t=new WeakMap;function e(l,c){let u=l.array,f=l.usage,d=u.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,u,f),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,u){let f=c.array,d=c.updateRanges;if(i.bindBuffer(u,l),d.length===0)i.bufferSubData(u,0,f);else{d.sort(s);let h=0;for(let p=1;p<d.length;p++){let _=d[h],x=d[p];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++h,d[h]=x)}d.length=h+1;for(let p=0,_=d.length;p<_;p++){let x=d[p];i.bufferSubData(u,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}function lc(i,t,e){return new Uo(i,{minFilter:vs,generateMipmaps:t,type:Ze,colorSpace:Vr,depthBuffer:e})}function dr(i,t,e){return new Ae({name:i,uniforms:t,vertexShader:ve.cube_vert,fragmentShader:e,side:hn,blending:Ci,depthTest:!1,depthWrite:!1})}function Zf(i){return dr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Jf(i){return dr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function Sx(){return dr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}function Tx(i,t,e,n,s,r){let o=new Ut(0),a=s===!0?0:1,l,c,u=null,f=0,d=null,h=new WeakMap,p=null;function _(T){let y=T.isScene===!0?T.background:null;if(y&&y.isTexture){let g=y.mapping;(g===Ri||g===qi||g===To||g===wo)&&T.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=x(T):y=t.get(y)}return y}function x(T){let y=T.background,g=h.get(T);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},h.set(T,g));let b=T.backgroundBlurriness;if(g.texture!==y||g.version!==y.pmremVersion||g.blurriness!==b){let C=y.image;if(!(C&&(y.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new Vh(i)),g.renderTarget=p.fromTexture(y,b,g.renderTarget),g.texture!==y&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),y.addEventListener("dispose",g.onTextureDispose),g.texture=y),g.version=y.pmremVersion,g.blurriness=b}return g.renderTarget.texture}function m(T){let y=!1,g=_(T);g===null?S(o,a):g&&g.isColor&&(S(g,1),y=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(T,y){let g=_(y);g&&g.isCubeTexture?(c===void 0&&(c=new ae(new _n(1,1,1),new Ae({name:"BackgroundCubeMaterial",uniforms:ys(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,C,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(bx.makeRotationFromEuler(y.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(gd),c.material.toneMapped=ye.getTransfer(g.colorSpace)!==Ee,(u!==g||f!==g.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=g,f=g.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new ae(new wn(2,2),new Ae({name:"BackgroundMaterial",uniforms:ys(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ye.getTransfer(g.colorSpace)!==Ee,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||f!==g.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=g,f=g.version,d=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function S(T,y){T.getRGB(rc,Uh(i)),e.buffers.color.setClear(rc.r,rc.g,rc.b,y,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(T,y=1){o.set(T),a=y,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,S(o,a)},render:m,addToRenderList:v,dispose:M}}function wx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(R,I,D,U,B){let H=!1,k=f(R,U,D,I);r!==k&&(r=k,c(r.object)),H=h(R,U,D,B),H&&p(R,U,D,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,M(R,I,D,U),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function u(R){return i.deleteVertexArray(R)}function f(R,I,D,U){let B=U.wireframe===!0,H=n[I.id];H===void 0&&(H={},n[I.id]=H);let k=R.isInstancedMesh===!0?R.id:0,X=H[k];X===void 0&&(X={},H[k]=X);let G=X[D.id];G===void 0&&(G={},X[D.id]=G);let $=G[B];return $===void 0&&($=d(l()),G[B]=$),$}function d(R){let I=[],D=[],U=[];for(let B=0;B<e;B++)I[B]=0,D[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:U,object:R,attributes:{},index:null}}function h(R,I,D,U){let B=r.attributes,H=I.attributes,k=0,X=D.getAttributes();for(let G in X)if(X[G].location>=0){let st=B[G],ft=H[G];if(ft===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(ft=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(ft=R.instanceColor)),st===void 0||st.attribute!==ft||ft&&st.data!==ft.data)return!0;k++}return r.attributesNum!==k||r.index!==U}function p(R,I,D,U){let B={},H=I.attributes,k=0,X=D.getAttributes();for(let G in X)if(X[G].location>=0){let st=H[G];st===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(st=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(st=R.instanceColor));let ft={};ft.attribute=st,st&&st.data&&(ft.data=st.data),B[G]=ft,k++}r.attributes=B,r.attributesNum=k,r.index=U}function _(){let R=r.newAttributes;for(let I=0,D=R.length;I<D;I++)R[I]=0}function x(R){m(R,0)}function m(R,I){let D=r.newAttributes,U=r.enabledAttributes,B=r.attributeDivisors;D[R]=1,U[R]===0&&(i.enableVertexAttribArray(R),U[R]=1),B[R]!==I&&(i.vertexAttribDivisor(R,I),B[R]=I)}function v(){let R=r.newAttributes,I=r.enabledAttributes;for(let D=0,U=I.length;D<U;D++)I[D]!==R[D]&&(i.disableVertexAttribArray(D),I[D]=0)}function S(R,I,D,U,B,H,k){k===!0?i.vertexAttribIPointer(R,I,D,B,H):i.vertexAttribPointer(R,I,D,U,B,H)}function M(R,I,D,U){_();let B=U.attributes,H=D.getAttributes(),k=I.defaultAttributeValues;for(let X in H){let G=H[X];if(G.location>=0){let $=B[X];if($===void 0&&(X==="instanceMatrix"&&R.instanceMatrix&&($=R.instanceMatrix),X==="instanceColor"&&R.instanceColor&&($=R.instanceColor)),$!==void 0){let st=$.normalized,ft=$.itemSize,Vt=t.get($);if(Vt===void 0)continue;let W=Vt.buffer,K=Vt.type,at=Vt.bytesPerElement,mt=K===i.INT||K===i.UNSIGNED_INT||$.gpuType===Ml;if($.isInterleavedBufferAttribute){let ut=$.data,ht=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,se=$.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let Nt=0;Nt<G.locationSize;Nt++)m(G.location+Nt,ut.meshPerAttribute);R.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Nt=0;Nt<G.locationSize;Nt++)x(G.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Nt=0;Nt<G.locationSize;Nt++)S(G.location+Nt,ft/G.locationSize,K,st,ht*at,(se+ft/G.locationSize*Nt)*at,mt)}else{if($.isInstancedBufferAttribute){for(let ut=0;ut<G.locationSize;ut++)m(G.location+ut,$.meshPerAttribute);R.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ut=0;ut<G.locationSize;ut++)x(G.location+ut);i.bindBuffer(i.ARRAY_BUFFER,W);for(let ut=0;ut<G.locationSize;ut++)S(G.location+ut,ft/G.locationSize,K,st,ft*at,ft/G.locationSize*ut*at,mt)}}else if(k!==void 0){let st=k[X];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(G.location,st);break;case 3:i.vertexAttrib3fv(G.location,st);break;case 4:i.vertexAttrib4fv(G.location,st);break;default:i.vertexAttrib1fv(G.location,st)}}}}v()}function T(){C();for(let R in n){let I=n[R];for(let D in I){let U=I[D];for(let B in U){let H=U[B];for(let k in H)u(H[k].object),delete H[k];delete U[B]}}delete n[R]}}function y(R){if(n[R.id]===void 0)return;let I=n[R.id];for(let D in I){let U=I[D];for(let B in U){let H=U[B];for(let k in H)u(H[k].object),delete H[k];delete U[B]}}delete n[R.id]}function g(R){for(let I in n){let D=n[I];for(let U in D){let B=D[U];if(B[R.id]===void 0)continue;let H=B[R.id];for(let k in H)u(H[k].object),delete H[k];delete B[R.id]}}}function b(R){for(let I in n){let D=n[I],U=R.isInstancedMesh===!0?R.id:0,B=D[U];if(B!==void 0){for(let H in B){let k=B[H];for(let X in k)u(k[X].object),delete k[X];delete B[H]}delete D[U],Object.keys(D).length===0&&delete n[I]}}}function C(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:y,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:x,disableUnusedAttributes:v}}function Ax(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let h=0;h<u;h++)d+=c[h];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ex(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==Qn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let b=g===Ze&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==An&&g!==Mn&&!b&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(ne("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:M,maxSamples:T,samples:y}}function Cx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Pn,a=new ce,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let h=f.length!==0||d||n!==0||s;return s=d,n=f.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,h){let p=f.clippingPlanes,_=f.clipIntersection,x=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!x)r?u(null):c();else{let v=r?0:n,S=v*4,M=m.clippingState||null;l.value=M,M=u(p,d,S,h);for(let T=0;T!==S;++T)M[T]=e[T];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,d,h,p){let _=f!==null?f.length:0,x=null;if(_!==0){if(x=l.value,p!==!0||x===null){let m=h+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(x===null||x.length<m)&&(x=new Float32Array(m));for(let S=0,M=h;S!==_;++S,M+=4)o.copy(f[S]).applyMatrix4(v,a),o.normal.toArray(x,M),x[M+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,x}}function Nx(){return dr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ux(){return dr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Fx(){return dr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Px}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ox(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,h=!1){return d==null?null:h?o(d):r(d)}function r(d){if(d&&d.isTexture){let h=d.mapping;if(h===To||h===wo)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new Uo(p.height);return _.fromEquirectangularTexture(i,d),t.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let h=d.mapping,p=h===To||h===wo,_=h===Ri||h===qi;if(p||_){let x=e.get(d),m=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new fr(i)),x=p?n.fromEquirectangular(d,x):n.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),x.texture;if(x!==void 0)return x.texture;{let v=d.image;return p&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new fr(i)),x=p?n.fromEquirectangular(d):n.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),d.addEventListener("dispose",u),x.texture):null}}}return d}function a(d,h){return h===To?d.mapping=Ri:h===wo&&(d.mapping=qi),d}function l(d){let h=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&h++;return h===p}function c(d){let h=d.target;h.removeEventListener("dispose",c);let p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function u(d){let h=d.target;h.removeEventListener("dispose",u);let p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Bx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&oi("WebGLRenderer: "+n+" extension not supported."),s}}}function zx(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let x in p.attributes)t.remove(p.attributes[x]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function u(p){let _=p.attributes;for(let x in _)t.update(_[x],i.ARRAY_BUFFER)}function f(p){let _=p.index,x=p.attributes.position,m=0;if(x===void 0)return;let v=_!==null?_.count:x.count-1,S=x.count>=65535?Js:Zs,M=new S(Math.ceil(v/3)*6,1),T=M.array;if(_!==null){let g=_.array;m=_.version;for(let b=0,C=0;b<v;b+=3){let w=g[b+0],R=g[b+1],I=g[b+2];T[C++]=w,T[C++]=R,T[C++]=R,T[C++]=I,T[C++]=I,T[C++]=w}}else{m=x.version;for(let g=0,b=0;g<v;g+=3){let C=g+0,w=g+1,R=g+2;T[b++]=C,T[b++]=w,T[b++]=w,T[b++]=R,T[b++]=R,T[b++]=C}}M.version=m;let y=r.get(p);y&&t.remove(y),r.set(p,M)}function d(p){let _=r.get(p);if(_){let x=p.index;x!==null&&_.version<x.version&&f(p)}else f(p);return r.get(p)}function h(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:d,dispose:h}}function kx(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,h){h!==0&&(i.drawElementsInstanced(n,d,r,f*o,h),e.update(d,n,h))}function u(f,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,h);let _=0;for(let x=0;x<h;x++)_+=d[x];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Gx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:oe("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Vx(i,t,e){let n=new WeakMap,s=new Le;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==f){let C=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let h=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],S=0;h===!0&&(S=1),p===!0&&(S=2),_===!0&&(S=3);let M=a.attributes.position.count*S,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let y=new Float32Array(M*T*4*f),g=new Wr(y,M,T,f);g.type=Mn,g.needsUpdate=!0;let b=S*4;for(let w=0;w<f;w++){let R=x[w],I=m[w],D=v[w],U=M*T*4*w;for(let B=0;B<R.count;B++){let H=B*b;h===!0&&(s.fromBufferAttribute(R,B),y[U+H+0]=s.x,y[U+H+1]=s.y,y[U+H+2]=s.z,y[U+H+3]=0),p===!0&&(s.fromBufferAttribute(I,B),y[U+H+4]=s.x,y[U+H+5]=s.y,y[U+H+6]=s.z,y[U+H+7]=0),_===!0&&(s.fromBufferAttribute(D,B),y[U+H+8]=s.x,y[U+H+9]=s.y,y[U+H+10]=s.z,y[U+H+11]=D.itemSize===4?s.w:1)}}d={count:f,texture:g,size:new rt(M,T)},n.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let h=0;for(let _=0;_<c.length;_++)h+=c[_];let p=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Hx(i,t,e,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let h=c.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return d}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}function Xx(i,t,e,n,s,r){let o=new We(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new be;u.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ie([0,2,0,0,2,0],2));let f=new sr({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new ae(u,f),h=new ps(-1,1,1,-1,0,1),p=null,_=null,x=!1,m,v=null,S=[],M=!1,T=performance.now();this.setSize=function(y,g){o.setSize(y,g),a!==null&&a.setSize(y,g),l!==null&&l.setSize(y,g);for(let b=0;b<S.length;b++){let C=S[b];C.setSize&&C.setSize(y,g)}},this.setEffects=function(y){S=y,M=S.length>0&&S[0].isRenderPass===!0;let g=o.width,b=o.height;S.length>0&&a===null&&(a=new We(g,b,{type:Ze,depthBuffer:!1,stencilBuffer:!1}),l=new We(g,b,{type:Ze,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&S.some(w=>w.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&c===null&&(c=new Ai(g,b),r===!0&&(c.format=fi,c.type=_s)),o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let w=0;w<S.length;w++){let R=S[w];R.setSize&&R.setSize(g,b),C&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(y,g){if(x||y.toneMapping===ui&&S.length===0)return!1;if(v=g,g!==null){let b=g.width,C=g.height;(o.width!==b||o.height!==C)&&this.setSize(b,C)}return M===!1&&y.setRenderTarget(o),m=y.toneMapping,y.toneMapping=ui,!0},this.hasRenderPass=function(){return M},this.end=function(y){y.toneMapping=m,x=!0;let g=performance.now(),b=(g-T)/1e3;T=g;let C=o,w=a;for(let R=0;R<S.length;R++){let I=S[R];I.enabled!==!1&&(I.render(y,w,C,b),I.needsSwap!==!1&&(C=w,w=w===a?l:a))}if(p!==y.outputColorSpace||_!==y.toneMapping){p=y.outputColorSpace,_=y.toneMapping,f.defines={},ye.getTransfer(p)===Ee&&(f.defines.SRGB_TRANSFER="");let R=Wx[_];R&&(f.defines[R]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,y.setRenderTarget(v),y.render(d,h),v=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}function pr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Qf[s];if(r===void 0&&(r=new Float32Array(s),Qf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function en(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function nn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function hc(i,t){let e=Kf[t];e===void 0&&(e=new Int32Array(t),Kf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function qx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2fv(this.addr,t),nn(e,t)}}function Zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;i.uniform3fv(this.addr,t),nn(e,t)}}function Jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4fv(this.addr,t),nn(e,t)}}function $x(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;nd.set(n),i.uniformMatrix2fv(this.addr,!1,nd),nn(e,n)}}function jx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;ed.set(n),i.uniformMatrix3fv(this.addr,!1,ed),nn(e,n)}}function Qx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;td.set(n),i.uniformMatrix4fv(this.addr,!1,td),nn(e,n)}}function Kx(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2iv(this.addr,t),nn(e,t)}}function ev(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3iv(this.addr,t),nn(e,t)}}function nv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4iv(this.addr,t),nn(e,t)}}function iv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2uiv(this.addr,t),nn(e,t)}}function rv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3uiv(this.addr,t),nn(e,t)}}function ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4uiv(this.addr,t),nn(e,t)}}function uc(i){return i.version===0&&(i.compareFunction=Rh,i.needsUpdate=!0),i}function av(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=uc(yd):r=_d,e.setTexture2D(t||r,s)}function lv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||bd,s)}function cv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=uc(Md):r=Td,e.setTextureCube(t||r,s)}function hv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Sd,s)}function uv(i){switch(i){case 5126:return qx;case 35664:return Yx;case 35665:return Zx;case 35666:return Jx;case 35674:return $x;case 35675:return jx;case 35676:return Qx;case 5124:case 35670:return Kx;case 35667:case 35671:return tv;case 35668:case 35672:return ev;case 35669:case 35673:return nv;case 5125:return iv;case 36294:return sv;case 36295:return rv;case 36296:return ov;case 35678:case 36198:case 36298:case 36306:case 35682:return av;case 35679:case 36299:case 36307:return lv;case 35680:case 36300:case 36308:case 36293:return cv;case 36289:case 36303:case 36311:case 36292:return hv}}function fv(i,t){i.uniform1fv(this.addr,t)}function dv(i,t){let e=pr(t,this.size,2);i.uniform2fv(this.addr,e)}function pv(i,t){let e=pr(t,this.size,3);i.uniform3fv(this.addr,e)}function mv(i,t){let e=pr(t,this.size,4);i.uniform4fv(this.addr,e)}function gv(i,t){let e=pr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function xv(i,t){let e=pr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function vv(i,t){let e=pr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function _v(i,t){i.uniform1iv(this.addr,t)}function yv(i,t){i.uniform2iv(this.addr,t)}function Mv(i,t){i.uniform3iv(this.addr,t)}function Sv(i,t){i.uniform4iv(this.addr,t)}function bv(i,t){i.uniform1uiv(this.addr,t)}function Tv(i,t){i.uniform2uiv(this.addr,t)}function wv(i,t){i.uniform3uiv(this.addr,t)}function Av(i,t){i.uniform4uiv(this.addr,t)}function Ev(i,t,e){let n=this.cache,s=t.length,r=hc(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=uc(yd):o=_d;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Cv(i,t,e){let n=this.cache,s=t.length,r=hc(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||bd,r[o])}function Rv(i,t,e){let n=this.cache,s=t.length,r=hc(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=uc(Md):o=Td;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Pv(i,t,e){let n=this.cache,s=t.length,r=hc(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Sd,r[o])}function Iv(i){switch(i){case 5126:return fv;case 35664:return dv;case 35665:return pv;case 35666:return mv;case 35674:return gv;case 35675:return xv;case 35676:return vv;case 5124:case 35670:return _v;case 35667:case 35671:return yv;case 35668:case 35672:return Mv;case 35669:case 35673:return Sv;case 5125:return bv;case 36294:return Tv;case 36295:return wv;case 36296:return Av;case 35678:case 36198:case 36298:case 36306:case 35682:return Ev;case 35679:case 36299:case 36307:return Cv;case 35680:case 36300:case 36308:case 36293:return Rv;case 36289:case 36303:case 36311:case 36292:return Pv}}function id(i,t){i.seq.push(t),i.map[t.id]=t}function Lv(i,t,e){let n=i.name,s=n.length;for(kh.lastIndex=0;;){let r=kh.exec(n),o=kh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){id(e,c===void 0?new Hh(a,i,t):new Wh(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Xh(a),id(e,f)),e=f}}}function sd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function Uv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function Fv(i){ye._getMatrix(rd,ye.workingColorSpace,i);let t=`mat3( ${rd.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(i)){case Hr:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return ne("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function od(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Uv(i.getShaderSource(t),a)}else return r}function Ov(i,t){let e=Fv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function zv(i,t){let e=Bv[t];return e===void 0?(ne("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function kv(){ye.getLuminanceCoefficients(oc);let i=oc.x.toFixed(4),t=oc.y.toFixed(4),e=oc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(No).join(`
`)}function Vv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Hv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function No(i){return i!==""}function ad(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ld(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function qh(i){return i.replace(Wv,Xv)}function Xv(i,t){let e=ve[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return qh(e)}function cd(i){return i.replace(qv,Yv)}function Yv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Jv(i){return Zv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function jv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":$v[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Kv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Qv[i.combine]||"ENVMAP_BLENDING_NONE"}function t_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Jv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=jv(e),f=Kv(e),d=Gv(e),h=Vv(r),p=s.createProgram(),_,x,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(No).join(`
`),_.length>0&&(_+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(No).join(`
`),x.length>0&&(x+=`
`)):(_=[hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(No).join(`
`),x=[hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ui?"#define TONE_MAPPING":"",e.toneMapping!==ui?ve.tonemapping_pars_fragment:"",e.toneMapping!==ui?zv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,Ov("linearToOutputTexel",e.outputColorSpace),kv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(No).join(`
`)),o=qh(o),o=ad(o,e),o=ld(o,e),a=qh(a),a=ad(a,e),a=ld(a,e),o=cd(o),a=cd(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,x=["#define varying in",e.glslVersion===Ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let v=m+_+o,S=m+x+a,M=sd(s,s.VERTEX_SHADER,v),T=sd(s,s.FRAGMENT_SHADER,S);s.attachShader(p,M),s.attachShader(p,T),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function y(w){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(p)||"",I=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(T)||"",U=R.trim(),B=I.trim(),H=D.trim(),k=!0,X=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,T);else{let G=od(s,M,"vertex"),$=od(s,T,"fragment");oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+U+`
`+G+`
`+$)}else U!==""?ne("WebGLProgram: Program Info Log:",U):(B===""||H==="")&&(X=!1);X&&(w.diagnostics={runnable:k,programLog:U,vertexShader:{log:B,prefix:_},fragmentShader:{log:H,prefix:x}})}s.deleteShader(M),s.deleteShader(T),g=new ur(s,p),b=Hv(s,p)}let g;this.getUniforms=function(){return g===void 0&&y(this),g};let b;this.getAttributes=function(){return b===void 0&&y(this),b};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,Dv)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Nv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=T,this}function n_(i){return i===Yi||i===Po||i===Io}function i_(i,t,e,n,s,r){let o=new Xr,a=new Yh,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,b,C,w,R,I){let D=w.fog,U=R.geometry,B=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?w.environment:null,H=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,k=t.get(g.envMap||B,H),X=d[g.type],G=n.precision;g.precision!==null&&(G=n.getMaxPrecision(g.precision),G!==g.precision&&ne("WebGLProgram.getParameters:",g.precision,"not supported, using",G,"instead."));let $=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,st=$!==void 0?$.length:0,ft=0;U.morphAttributes.position!==void 0&&(ft=1),U.morphAttributes.normal!==void 0&&(ft=2),U.morphAttributes.color!==void 0&&(ft=3);let Vt,W,K,at;if(X){let At=pi[X];Vt=At.vertexShader,W=At.fragmentShader}else{Vt=g.vertexShader,W=g.fragmentShader;let At=a.getVertexShaderStage(g),pe=a.getFragmentShaderStage(g);a.update(g,At,pe),K=At.id,at=pe.id}let mt=i.getRenderTarget(),ut=i.state.buffers.depth.getReversed(),ht=R.isInstancedMesh===!0,se=R.isBatchedMesh===!0,Nt=!!g.map,Xt=!!g.matcap,$t=!!k,it=$t&&k.isPMREMTexture===!0,vt=!!g.aoMap,V=!!g.lightMap,Ft=!!g.bumpMap&&g.wireframe===!1,dt=!!g.normalMap,Wt=!!g.displacementMap,Rt=!!g.emissiveMap,fe=!!g.metalnessMap,de=!!g.roughnessMap,Me=g.anisotropy>0,F=g.clearcoat>0,De=g.diffuseRoughness>0,ue=g.dispersion>0,we=g.retroreflectivity>0,_t=g.iridescence>0,Se=g.sheen>0,Jt=g.transmission>0,re=Me&&!!g.anisotropyMap,P=F&&!!g.clearcoatMap,A=F&&!!g.clearcoatNormalMap,q=F&&!!g.clearcoatRoughnessMap,lt=De&&!!g.diffuseRoughnessMap,nt=_t&&!!g.iridescenceMap,xt=_t&&!!g.iridescenceThicknessMap,Mt=Se&&!!g.sheenColorMap,tt=Se&&!!g.sheenRoughnessMap,et=!!g.specularMap,St=!!g.specularColorMap,Ot=!!g.specularIntensityMap,N=Jt&&!!g.transmissionMap,Q=Jt&&!!g.thicknessMap,ct=!!g.gradientMap,gt=!!g.alphaMap,wt=g.alphaTest>0,Et=!!g.alphaHash,jt=!!g.extensions,ot=ui;g.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(ot=i.toneMapping);let he=it?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,kt={shaderID:X,shaderType:g.type,shaderName:g.name,vertexShader:Vt,fragmentShader:W,defines:g.defines,customVertexShaderID:K,customFragmentShaderID:at,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:G,batching:se,batchingColor:se&&R._colorsTexture!==null,instancing:ht,instancingColor:ht&&R.instanceColor!==null,instancingMorph:ht&&R.morphTexture!==null,outputColorSpace:mt===null?i.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:ye.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Nt,matcap:Xt,envMap:$t,envMapMode:$t&&k.mapping,envMapPMREM:it,envMapMaxLod:it?he.length-1:null,envMapSize:it?he[0].width:null,aoMap:vt,lightMap:V,bumpMap:Ft,normalMap:dt,displacementMap:Wt,emissiveMap:Rt,normalMapObjectSpace:dt&&g.normalMapType===Rf,normalMapTangentSpace:dt&&g.normalMapType===Lo,packedNormalMap:dt&&g.normalMapType===Lo&&n_(g.normalMap.format),metalnessMap:fe,roughnessMap:de,anisotropy:Me,anisotropyMap:re,clearcoat:F,clearcoatMap:P,clearcoatNormalMap:A,clearcoatRoughnessMap:q,diffuseRoughness:De,diffuseRoughnessMap:lt,dispersion:ue,retroreflection:we,iridescence:_t,iridescenceMap:nt,iridescenceThicknessMap:xt,sheen:Se,sheenColorMap:Mt,sheenRoughnessMap:tt,specularMap:et,specularColorMap:St,specularIntensityMap:Ot,transmission:Jt,transmissionMap:N,thicknessMap:Q,gradientMap:ct,opaque:g.transparent===!1&&g.blending===lr&&g.alphaToCoverage===!1,alphaMap:gt,alphaTest:wt,alphaHash:Et,combine:g.combine,mapUv:Nt&&h(g.map.channel),aoMapUv:vt&&h(g.aoMap.channel),lightMapUv:V&&h(g.lightMap.channel),bumpMapUv:Ft&&h(g.bumpMap.channel),normalMapUv:dt&&h(g.normalMap.channel),displacementMapUv:Wt&&h(g.displacementMap.channel),emissiveMapUv:Rt&&h(g.emissiveMap.channel),metalnessMapUv:fe&&h(g.metalnessMap.channel),roughnessMapUv:de&&h(g.roughnessMap.channel),anisotropyMapUv:re&&h(g.anisotropyMap.channel),clearcoatMapUv:P&&h(g.clearcoatMap.channel),clearcoatNormalMapUv:A&&h(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&h(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&h(g.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&h(g.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&h(g.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&h(g.sheenColorMap.channel),sheenRoughnessMapUv:tt&&h(g.sheenRoughnessMap.channel),specularMapUv:et&&h(g.specularMap.channel),specularColorMapUv:St&&h(g.specularColorMap.channel),specularIntensityMapUv:Ot&&h(g.specularIntensityMap.channel),transmissionMapUv:N&&h(g.transmissionMap.channel),thicknessMapUv:Q&&h(g.thicknessMap.channel),alphaMapUv:gt&&h(g.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(dt||Me),vertexNormals:!!U.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!U.attributes.uv&&(Nt||gt),fog:!!D,useFog:g.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||U.attributes.normal===void 0&&dt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ut,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:ft,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:Nt&&g.map.isVideoTexture===!0&&ye.getTransfer(g.map.colorSpace)===Ee,decodeVideoTextureEmissive:Rt&&g.emissiveMap.isVideoTexture===!0&&ye.getTransfer(g.emissiveMap.colorSpace)===Ee,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ye,flipSided:g.side===hn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:jt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&g.extensions.multiDraw===!0||se)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function _(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let C in g.defines)b.push(C),b.push(g.defines[C]);return g.isRawShaderMaterial===!1&&(x(b,g),m(b,g)),b.push(g.customProgramCacheKey),b.join()}function x(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function m(g,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function v(g){let b=d[g.type],C;if(b){let w=pi[b];C=Kn.clone(w.uniforms)}else C=g.uniforms;return C}function S(g,b){let C=u.get(b);return C!==void 0?++C.usedTimes:(C=new t_(i,b,g,s),c.push(C),u.set(b,C)),C}function M(g){if(--g.usedTimes===0){let b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function T(g){a.remove(g)}function y(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:S,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:y}}function s_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function r_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function ud(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function fd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function a(d,h,p,_,x,m){let v=i[t];return v===void 0?(v={id:d.id,object:d,geometry:h,material:p,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:x,group:m},i[t]=v):(v.id=d.id,v.object=d,v.geometry=h,v.material=p,v.materialVariant=o(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=x,v.group=m),t++,v}function l(d,h,p,_,x,m,v){v.reversedDepth===!0&&(x=-x);let S=a(d,h,p,_,x,m);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):e.push(S)}function c(d,h,p,_,x,m){let v=a(d,h,p,_,x,m);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function u(d,h){e.length>1&&e.sort(d||r_),n.length>1&&n.sort(h||ud),s.length>1&&s.sort(h||ud)}function f(){for(let d=t,h=i.length;d<h;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function o_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new fd,i.set(n,[o])):s>=r.length?(o=new fd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function a_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Ut};break;case"SpotLight":e={position:new O,direction:new O,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function l_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function h_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function u_(i){let t=new a_,e=l_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new xe,o=new xe;function a(c){let u=0,f=0,d=0,h=0,p=0,_=0,x=0,m=0,v=0,S=0,M=0,T=0,y=0,g=0,b=0,C=0;c.sort(h_);for(let R=0,I=c.length;R<I;R++){let D=c[R],U=D.color,B=D.intensity,H=D.distance,k=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Yi?k=D.shadow.map.texture:k=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=U.r*B,f+=U.g*B,d+=U.b*B;else if(D.isSunLight){let X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let G=D.shadow,$=e.get(D);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[p]=$,n.sunShadowMap[p]=k;let st=G.getViewportCount();for(let ft=0;ft<st;ft++)n.sunShadowMatrix[_+ft]=G.getMatrix(ft),n.sunShadowCascade[_+ft]=G._cascadeData[ft];_+=st,p++}n.sun[h]=X,h++}else if(D.isDirectionalLight){let X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let G=D.shadow,$=e.get(D);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize=G.mapSize,n.directionalShadow[x]=$,n.directionalShadowMap[x]=k,n.directionalShadowMatrix[x]=D.shadow.matrix,T++}n.directional[x]=X,x++}else if(D.isSpotLight){let X=t.get(D);X.position.setFromMatrixPosition(D.matrixWorld),X.color.copy(U).multiplyScalar(B),X.distance=H,X.coneCos=Math.cos(D.angle),X.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),X.decay=D.decay,n.spot[v]=X;let G=D.shadow;if(D.map&&(n.spotLightMap[b]=D.map,b++,G.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[v]=G.matrix,D.castShadow){let $=e.get(D);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize=G.mapSize,n.spotShadow[v]=$,n.spotShadowMap[v]=k,g++}v++}else if(D.isRectAreaLight){let X=t.get(D);X.color.copy(U).multiplyScalar(B),X.halfWidth.set(D.width*.5,0,0),X.halfHeight.set(0,D.height*.5,0),n.rectArea[S]=X,S++}else if(D.isPointLight){let X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),X.distance=D.distance,X.decay=D.decay,D.castShadow){let G=D.shadow,$=e.get(D);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize=G.mapSize,$.shadowCameraNear=G.camera.near,$.shadowCameraFar=G.camera.far,n.pointShadow[m]=$,n.pointShadowMap[m]=k,n.pointShadowMatrix[m]=D.shadow.matrix,y++}n.point[m]=X,m++}else if(D.isHemisphereLight){let X=t.get(D);X.skyColor.copy(D.color).multiplyScalar(B),X.groundColor.copy(D.groundColor).multiplyScalar(B),n.hemi[M]=X,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let w=n.hash;(w.sunLength!==h||w.directionalLength!==x||w.pointLength!==m||w.spotLength!==v||w.rectAreaLength!==S||w.hemiLength!==M||w.numSunShadows!==p||w.numDirectionalShadows!==T||w.numPointShadows!==y||w.numSpotShadows!==g||w.numSpotMaps!==b)&&(n.sun.length=h,n.directional.length=x,n.spot.length=v,n.rectArea.length=S,n.point.length=m,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+b-C,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=C,w.sunLength=h,w.directionalLength=x,w.pointLength=m,w.spotLength=v,w.rectAreaLength=S,w.hemiLength=M,w.numSunShadows=p,w.numDirectionalShadows=T,w.numPointShadows=y,w.numSpotShadows=g,w.numSpotMaps=b,n.version=c_++)}function l(c,u){let f=0,d=0,h=0,p=0,_=0,x=0,m=u.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let M=c[v];if(M.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),f++}else if(M.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),d++}else if(M.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let T=n.point[h];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),h++}else if(M.isHemisphereLight){let T=n.hemi[x];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function dd(i){let t=new u_(i),e=[],n=[],s=[];function r(f){u.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function f_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new dd(i),t.set(s,[a])):r>=o.length?(a=new dd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function x_(i,t,e){let n=new Gi,s=new rt,r=new rt,o=new Le,a=new rl,l=new ol,c={},u=e.maxTextureSize,f={[Xi]:hn,[hn]:Xi,[Ye]:Ye},d=new Ae({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:d_,fragmentShader:p_}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let p=new be;p.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ae(p,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ms;let m=this.type;this.render=function(y,g,b){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||y.length===0)return;this.type===of&&(ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ms);let C=i.getRenderTarget(),w=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Ci),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let D=m!==this.type;D&&g.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(B=>B.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,B=y.length;U<B;U++){let H=y[U],k=H.shadow;if(k===void 0){ne("WebGLShadowMap:",H,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let X=k.getFrameExtents();s.multiply(X),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/X.x),s.x=r.x*X.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/X.y),s.y=r.y*X.y,k.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=G,k.map===null||D===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===ar){if(H.isPointLight){ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new We(s.x,s.y,{format:Yi,type:Ze,minFilter:vn,magFilter:vn,generateMipmaps:!1}),k.map.texture.name=H.name+".shadowMap",k.map.depthTexture=new Ai(s.x,s.y,Mn),k.map.depthTexture.name=H.name+".shadowMapDepth",k.map.depthTexture.format=ai,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=He,k.map.depthTexture.magFilter=He}else H.isPointLight?(k.map=new Uo(s.x),k.map.depthTexture=new $r(s.x,jn)):(k.map=new We(s.x,s.y),k.map.depthTexture=new Ai(s.x,s.y,jn)),k.map.depthTexture.name=H.name+".shadowMap",k.map.depthTexture.format=ai,this.type===ms?(k.map.depthTexture.compareFunction=G?Ch:Eh,k.map.depthTexture.minFilter=vn,k.map.depthTexture.magFilter=vn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=He,k.map.depthTexture.magFilter=He);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let $=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();H.isPointLight!==!0&&k.updateMatrices(H,b);let st=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:b.layers;for(let ft=0;ft<$;ft++){let Vt=k.getCamera(ft);if(H.isPointLight){let W=k.camera,K=k.matrix,at=H.distance||W.far;at!==W.far&&(W.far=at,W.updateProjectionMatrix()),Do.setFromMatrixPosition(H.matrixWorld),W.position.copy(Do),Gh.copy(W.position),Gh.add(m_[ft]),W.up.copy(g_[ft]),W.lookAt(Gh),W.updateMatrixWorld(),K.makeTranslation(-Do.x,-Do.y,-Do.z),pd.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),k._frustum.setFromProjectionMatrix(pd,W.coordinateSystem,W.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,ft),i.clear();else{ft===0&&(i.setRenderTarget(k.map),i.clear());let W=k.getViewport(ft);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),I.viewport(o)}n=k.getFrustum(ft),M(g,b,Vt,H,st,this.type)}k.isPointLightShadow!==!0&&this.type===ar&&v(k,b),k.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(C,w,R)};function v(y,g){let b=t.update(_);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,h.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),y.mapPass===null?y.mapPass=new We(s.x,s.y,{format:Yi,type:Ze}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(g,null,b,d,_,null),h.uniforms.shadow_pass.value=y.mapPass.texture,h.uniforms.resolution.value.set(y.map.width,y.map.height),h.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(g,null,b,h,_,null)}function S(y,g,b,C){let w=null,R=b.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(R!==void 0)w=R;else if(w=b.isPointLight===!0?l:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let I=w.uuid,D=g.uuid,U=c[I];U===void 0&&(U={},c[I]=U);let B=U[D];B===void 0&&(B=w.clone(),U[D]=B,g.addEventListener("dispose",T)),w=B}if(w.visible=g.visible,w.wireframe=g.wireframe,C===ar?w.side=g.shadowSide!==null?g.shadowSide:g.side:w.side=g.shadowSide!==null?g.shadowSide:f[g.side],w.alphaMap=g.alphaMap,w.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,w.map=g.map,w.clipShadows=g.clipShadows,w.clippingPlanes=g.clippingPlanes,w.clipIntersection=g.clipIntersection,w.displacementMap=g.displacementMap,w.displacementScale=g.displacementScale,w.displacementBias=g.displacementBias,w.wireframeLinewidth=g.wireframeLinewidth,w.linewidth=g.linewidth,b.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let I=i.properties.get(w);I.light=b}return w}function M(y,g,b,C,w,R){if(y.visible===!1)return;if(y.layers.test(w)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&R===ar)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,y.matrixWorld);let U=t.update(y),B=y.material;if(Array.isArray(B)){let H=U.groups;for(let k=0,X=H.length;k<X;k++){let G=H[k],$=B[G.materialIndex];if($&&$.visible){let st=S(y,$,C,R);y.onBeforeShadow(i,y,g,b,U,st,G),i.renderBufferDirect(b,null,U,st,y,G),y.onAfterShadow(i,y,g,b,U,st,G)}}}else if(B.visible){let H=S(y,B,C,R);y.onBeforeShadow(i,y,g,b,U,H,null),i.renderBufferDirect(b,null,U,H,y,null),y.onAfterShadow(i,y,g,b,U,H,null)}}let D=y.children;for(let U=0,B=D.length;U<B;U++)M(D[U],g,b,C,w,R)}function T(y){y.target.removeEventListener("dispose",T);for(let b in c){let C=c[b],w=y.target.uuid;w in C&&(C[w].dispose(),delete C[w])}}}function v_(i,t){function e(){let N=!1,Q=new Le,ct=null,gt=new Le(0,0,0,0);return{setMask:function(wt){ct!==wt&&!N&&(i.colorMask(wt,wt,wt,wt),ct=wt)},setLocked:function(wt){N=wt},setClear:function(wt,Et,jt,ot,he){he===!0&&(wt*=ot,Et*=ot,jt*=ot),Q.set(wt,Et,jt,ot),gt.equals(Q)===!1&&(i.clearColor(wt,Et,jt,ot),gt.copy(Q))},reset:function(){N=!1,ct=null,gt.set(-1,0,0,0)}}}function n(){let N=!1,Q=!1,ct=null,gt=null,wt=null;return{setReversed:function(Et){if(Q!==Et){let jt=t.get("EXT_clip_control");Et?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),Q=Et;let ot=wt;wt=null,this.setClear(ot)}},getReversed:function(){return Q},setTest:function(Et){Et?ut(i.DEPTH_TEST):ht(i.DEPTH_TEST)},setMask:function(Et){ct!==Et&&!N&&(i.depthMask(Et),ct=Et)},setFunc:function(Et){if(Q&&(Et=kf[Et]),gt!==Et){switch(Et){case Ua:i.depthFunc(i.NEVER);break;case Fa:i.depthFunc(i.ALWAYS);break;case Oa:i.depthFunc(i.LESS);break;case Gs:i.depthFunc(i.LEQUAL);break;case Ba:i.depthFunc(i.EQUAL);break;case za:i.depthFunc(i.GEQUAL);break;case ka:i.depthFunc(i.GREATER);break;case Ga:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=Et}},setLocked:function(Et){N=Et},setClear:function(Et){wt!==Et&&(wt=Et,Q&&(Et=1-Et),i.clearDepth(Et))},reset:function(){N=!1,ct=null,gt=null,wt=null,Q=!1}}}function s(){let N=!1,Q=null,ct=null,gt=null,wt=null,Et=null,jt=null,ot=null,he=null;return{setTest:function(kt){N||(kt?ut(i.STENCIL_TEST):ht(i.STENCIL_TEST))},setMask:function(kt){Q!==kt&&!N&&(i.stencilMask(kt),Q=kt)},setFunc:function(kt,At,pe){(ct!==kt||gt!==At||wt!==pe)&&(i.stencilFunc(kt,At,pe),ct=kt,gt=At,wt=pe)},setOp:function(kt,At,pe){(Et!==kt||jt!==At||ot!==pe)&&(i.stencilOp(kt,At,pe),Et=kt,jt=At,ot=pe)},setLocked:function(kt){N=kt},setClear:function(kt){he!==kt&&(i.clearStencil(kt),he=kt)},reset:function(){N=!1,Q=null,ct=null,gt=null,wt=null,Et=null,jt=null,ot=null,he=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,u={},f={},d={},h=new WeakMap,p=[],_=null,x=!1,m=null,v=null,S=null,M=null,T=null,y=null,g=null,b=new Ut(0,0,0),C=0,w=!1,R=null,I=null,D=null,U=null,B=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,X=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(G)[1]),k=X>=1):G.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),k=X>=2);let $=null,st={},ft=i.getParameter(i.SCISSOR_BOX),Vt=i.getParameter(i.VIEWPORT),W=new Le().fromArray(ft),K=new Le().fromArray(Vt);function at(N,Q,ct,gt){let wt=new Uint8Array(4),Et=i.createTexture();i.bindTexture(N,Et),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let jt=0;jt<ct;jt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(Q+jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return Et}let mt={};mt[i.TEXTURE_2D]=at(i.TEXTURE_2D,i.TEXTURE_2D,1),mt[i.TEXTURE_CUBE_MAP]=at(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[i.TEXTURE_2D_ARRAY]=at(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),mt[i.TEXTURE_3D]=at(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(i.DEPTH_TEST),o.setFunc(Gs),dt(!1),Wt(ph),ut(i.CULL_FACE),V(Ci);function ut(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function ht(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function se(N,Q){return N===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===Q&&d[i.READ_FRAMEBUFFER]===Q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Q),d[i.DRAW_FRAMEBUFFER]=Q,d[i.READ_FRAMEBUFFER]=Q,!0):d[N]===Q?!1:(i.bindFramebuffer(N,Q),d[N]=Q,!0)}function Nt(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),d[N]||null}function Xt(N,Q){let ct=p,gt=!1;if(N){ct=h.get(Q),ct===void 0&&(ct=[],h.set(Q,ct));let wt=N.textures;if(ct.length!==wt.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let Et=0,jt=wt.length;Et<jt;Et++)ct[Et]=i.COLOR_ATTACHMENT0+Et;ct.length=wt.length,gt=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,gt=!0);gt&&i.drawBuffers(ct)}function $t(N){return _!==N?(i.useProgram(N),_=N,!0):!1}let it={[gs]:i.FUNC_ADD,[lf]:i.FUNC_SUBTRACT,[cf]:i.FUNC_REVERSE_SUBTRACT};it[hf]=i.MIN,it[uf]=i.MAX;let vt={[ff]:i.ZERO,[df]:i.ONE,[pf]:i.SRC_COLOR,[xh]:i.SRC_ALPHA,[yf]:i.SRC_ALPHA_SATURATE,[vf]:i.DST_COLOR,[gf]:i.DST_ALPHA,[mf]:i.ONE_MINUS_SRC_COLOR,[vh]:i.ONE_MINUS_SRC_ALPHA,[_f]:i.ONE_MINUS_DST_COLOR,[xf]:i.ONE_MINUS_DST_ALPHA,[Mf]:i.CONSTANT_COLOR,[Sf]:i.ONE_MINUS_CONSTANT_COLOR,[bf]:i.CONSTANT_ALPHA,[Tf]:i.ONE_MINUS_CONSTANT_ALPHA};function V(N,Q,ct,gt,wt,Et,jt,ot,he,kt){if(N===Ci){x===!0&&(ht(i.BLEND),x=!1);return}if(x===!1&&(ut(i.BLEND),x=!0),N!==af){if(N!==m||kt!==w){if((v!==gs||T!==gs)&&(i.blendEquation(i.FUNC_ADD),v=gs,T=gs),kt)switch(N){case lr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nn:i.blendFunc(i.ONE,i.ONE);break;case mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:oe("WebGLState: Invalid blending: ",N);break}else switch(N){case lr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case mh:oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gh:oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:oe("WebGLState: Invalid blending: ",N);break}S=null,M=null,y=null,g=null,b.set(0,0,0),C=0,m=N,w=kt}return}wt=wt||Q,Et=Et||ct,jt=jt||gt,(Q!==v||wt!==T)&&(i.blendEquationSeparate(it[Q],it[wt]),v=Q,T=wt),(ct!==S||gt!==M||Et!==y||jt!==g)&&(i.blendFuncSeparate(vt[ct],vt[gt],vt[Et],vt[jt]),S=ct,M=gt,y=Et,g=jt),(ot.equals(b)===!1||he!==C)&&(i.blendColor(ot.r,ot.g,ot.b,he),b.copy(ot),C=he),m=N,w=!1}function Ft(N,Q){N.side===Ye?ht(i.CULL_FACE):ut(i.CULL_FACE);let ct=N.side===hn;Q&&(ct=!ct),dt(ct),N.blending===lr&&N.transparent===!1?V(Ci):V(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let gt=N.stencilWrite;a.setTest(gt),gt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),fe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function dt(N){R!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),R=N)}function Wt(N){N!==sf?(ut(i.CULL_FACE),N!==I&&(N===ph?i.cullFace(i.BACK):N===rf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ht(i.CULL_FACE),I=N}function Rt(N){N!==D&&(k&&i.lineWidth(N),D=N)}function fe(N,Q,ct){N?(ut(i.POLYGON_OFFSET_FILL),(U!==Q||B!==ct)&&(U=Q,B=ct,o.getReversed()&&(Q=-Q,ct=-ct),i.polygonOffset(Q,ct))):ht(i.POLYGON_OFFSET_FILL)}function de(N){N?ut(i.SCISSOR_TEST):ht(i.SCISSOR_TEST)}function Me(N){N===void 0&&(N=i.TEXTURE0+H-1),$!==N&&(i.activeTexture(N),$=N)}function F(N,Q,ct){ct===void 0&&($===null?ct=i.TEXTURE0+H-1:ct=$);let gt=st[ct];gt===void 0&&(gt={type:void 0,texture:void 0},st[ct]=gt),(gt.type!==N||gt.texture!==Q)&&($!==ct&&(i.activeTexture(ct),$=ct),i.bindTexture(N,Q||mt[N]),gt.type=N,gt.texture=Q)}function De(){let N=st[$];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ue(){try{i.compressedTexImage2D(...arguments)}catch(N){oe("WebGLState:",N)}}function we(){try{i.compressedTexImage3D(...arguments)}catch(N){oe("WebGLState:",N)}}function _t(){try{i.texSubImage2D(...arguments)}catch(N){oe("WebGLState:",N)}}function Se(){try{i.texSubImage3D(...arguments)}catch(N){oe("WebGLState:",N)}}function Jt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){oe("WebGLState:",N)}}function re(){try{i.compressedTexSubImage3D(...arguments)}catch(N){oe("WebGLState:",N)}}function P(){try{i.texStorage2D(...arguments)}catch(N){oe("WebGLState:",N)}}function A(){try{i.texStorage3D(...arguments)}catch(N){oe("WebGLState:",N)}}function q(){try{i.texImage2D(...arguments)}catch(N){oe("WebGLState:",N)}}function lt(){try{i.texImage3D(...arguments)}catch(N){oe("WebGLState:",N)}}function nt(N){return f[N]!==void 0?f[N]:i.getParameter(N)}function xt(N,Q){f[N]!==Q&&(i.pixelStorei(N,Q),f[N]=Q)}function Mt(N){W.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),W.copy(N))}function tt(N){K.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),K.copy(N))}function et(N,Q){let ct=c.get(Q);ct===void 0&&(ct=new WeakMap,c.set(Q,ct));let gt=ct.get(N);gt===void 0&&(gt=i.getUniformBlockIndex(Q,N.name),i.uniformBlockBinding(Q,gt,gt),ct.set(N,gt))}function St(N,Q,ct){let wt=c.get(Q).get(N);l[wt]!==ct&&(i.bindBufferBase(i.UNIFORM_BUFFER,wt,ct),l[wt]=ct)}function Ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},$=null,st={},d={},l={},h=new WeakMap,p=[],_=null,x=!1,m=null,v=null,S=null,M=null,T=null,y=null,g=null,b=new Ut(0,0,0),C=0,w=!1,R=null,I=null,D=null,U=null,B=null,W.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:ht,bindFramebuffer:se,getBoundFramebuffer:Nt,drawBuffers:Xt,useProgram:$t,setBlending:V,setMaterial:Ft,setFlipSided:dt,setCullFace:Wt,setLineWidth:Rt,setPolygonOffset:fe,setScissorTest:de,activeTexture:Me,bindTexture:F,unbindTexture:De,compressedTexImage2D:ue,compressedTexImage3D:we,texImage2D:q,texImage3D:lt,pixelStorei:xt,getParameter:nt,updateUBOMapping:et,uniformBlockBinding:St,texStorage2D:P,texStorage3D:A,texSubImage2D:_t,texSubImage3D:Se,compressedTexSubImage2D:Jt,compressedTexSubImage3D:re,scissor:Mt,viewport:tt,reset:Ot}}function __(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,u=new WeakMap,f=new Set,d,h=new WeakMap,p=new Set,_=new FinalizationRegistry(P=>p.delete(P)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,A){return x?new OffscreenCanvas(P,A):Hs("canvas")}function v(P,A,q){let lt=1,nt=re(P);if((nt.width>q||nt.height>q)&&(lt=q/Math.max(nt.width,nt.height)),lt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let xt=Math.floor(lt*nt.width),Mt=Math.floor(lt*nt.height);d===void 0&&(d=m(xt,Mt));let tt=A?m(xt,Mt):d;return tt.width=xt,tt.height=Mt,tt.getContext("2d").drawImage(P,0,0,xt,Mt),ne("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+xt+"x"+Mt+")."),tt}else return"data"in P&&ne("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),P;return P}function S(P){return P.type===Mn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function M(P){i.generateMipmap(P)}function T(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(P,A,q,lt,nt,xt=!1){if(P!==null){if(i[P]!==void 0)return i[P];ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Mt;lt&&(Mt=t.get("EXT_texture_norm16"),Mt||ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=A;if(A===i.RED&&(q===i.FLOAT&&(tt=i.R32F),q===i.HALF_FLOAT&&(tt=i.R16F),q===i.UNSIGNED_BYTE&&(tt=i.R8),q===i.UNSIGNED_SHORT&&Mt&&(tt=Mt.R16_EXT),q===i.SHORT&&Mt&&(tt=Mt.R16_SNORM_EXT)),A===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.R8UI),q===i.UNSIGNED_SHORT&&(tt=i.R16UI),q===i.UNSIGNED_INT&&(tt=i.R32UI),q===i.BYTE&&(tt=i.R8I),q===i.SHORT&&(tt=i.R16I),q===i.INT&&(tt=i.R32I)),A===i.RG&&(q===i.FLOAT&&(tt=i.RG32F),q===i.HALF_FLOAT&&(tt=i.RG16F),q===i.UNSIGNED_BYTE&&(tt=i.RG8),q===i.UNSIGNED_SHORT&&Mt&&(tt=Mt.RG16_EXT),q===i.SHORT&&Mt&&(tt=Mt.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.RG8UI),q===i.UNSIGNED_SHORT&&(tt=i.RG16UI),q===i.UNSIGNED_INT&&(tt=i.RG32UI),q===i.BYTE&&(tt=i.RG8I),q===i.SHORT&&(tt=i.RG16I),q===i.INT&&(tt=i.RG32I)),A===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),q===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),q===i.UNSIGNED_INT&&(tt=i.RGB32UI),q===i.BYTE&&(tt=i.RGB8I),q===i.SHORT&&(tt=i.RGB16I),q===i.INT&&(tt=i.RGB32I)),A===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),q===i.UNSIGNED_INT&&(tt=i.RGBA32UI),q===i.BYTE&&(tt=i.RGBA8I),q===i.SHORT&&(tt=i.RGBA16I),q===i.INT&&(tt=i.RGBA32I)),A===i.RGB&&(q===i.UNSIGNED_SHORT&&Mt&&(tt=Mt.RGB16_EXT),q===i.SHORT&&Mt&&(tt=Mt.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),A===i.RGBA){let et=xt?Hr:ye.getTransfer(nt);q===i.FLOAT&&(tt=i.RGBA32F),q===i.HALF_FLOAT&&(tt=i.RGBA16F),q===i.UNSIGNED_BYTE&&(tt=et===Ee?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&Mt&&(tt=Mt.RGBA16_EXT),q===i.SHORT&&Mt&&(tt=Mt.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function g(P,A){let q;return P?A===null||A===jn||A===_s?q=i.DEPTH24_STENCIL8:A===Mn?q=i.DEPTH32F_STENCIL8:A===cr&&(q=i.DEPTH24_STENCIL8,ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===jn||A===_s?q=i.DEPTH_COMPONENT24:A===Mn?q=i.DEPTH_COMPONENT32F:A===cr&&(q=i.DEPTH_COMPONENT16),q}function b(P,A){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==He&&P.minFilter!==vn?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function C(P){let A=new WeakRef(P);n.get(P).__ref=A,p.add(A),_.register(P,A,A)}function w(P){let A=n.get(P).__ref;A!==void 0&&(p.delete(A),_.unregister(A))}function R(P){D(P.target)}function I(P){U(P.target)}function D(P){P.removeEventListener("dispose",R),w(P),H(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&f.delete(P)}function U(P){P.removeEventListener("dispose",I),w(P),X(P)}function B(){for(let P of p){let A=P.deref();A!==void 0&&(A.isRenderTarget===!0?U(A):D(A))}p.clear(),f.clear()}function H(P){let A=n.get(P);if(A.__webglInit===void 0)return;let q=P.source,lt=h.get(q);if(lt){let nt=lt[A.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&k(P),Object.keys(lt).length===0&&h.delete(q)}n.remove(P)}function k(P){let A=n.get(P);i.deleteTexture(A.__webglTexture);let q=P.source,lt=h.get(q);delete lt[A.__cacheKey],o.memory.textures--}function X(P){let A=n.get(P);A.__depthDisposeCallback&&A.__depthDisposeCallback();let q=P.depthTexture;if(q&&q.renderTarget===P&&D(q),P.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(A.__webglFramebuffer[nt]))for(let xt=0;xt<A.__webglFramebuffer[nt].length;xt++)i.deleteFramebuffer(A.__webglFramebuffer[nt][xt]);else i.deleteFramebuffer(A.__webglFramebuffer[nt]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[nt])}else{if(Array.isArray(A.__webglFramebuffer))for(let nt=0;nt<A.__webglFramebuffer.length;nt++)i.deleteFramebuffer(A.__webglFramebuffer[nt]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let nt=0;nt<A.__webglColorRenderbuffer.length;nt++)A.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[nt]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let lt=P.textures;for(let nt=0,xt=lt.length;nt<xt;nt++){let Mt=n.get(lt[nt]);Mt.__webglTexture&&(i.deleteTexture(Mt.__webglTexture),o.memory.textures--),n.remove(lt[nt])}n.remove(P)}let G=0;function $(){G=0}function st(){return G}function ft(P){G=P}function Vt(){let P=G;return P>=s.maxTextures&&ne("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,P}function W(P){let A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.mipmapsAutoUpdate),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function K(P,A){let q=n.get(P);if(P.isVideoTexture&&Se(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){let lt=P.image;if(lt===null)ne("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)ne("WebGLRenderer: Texture marked for update but image is incomplete");else{V(q,P,A);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+A)}function at(P,A){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){V(q,P,A);return}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+A)}function mt(P,A){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){V(q,P,A);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+A)}function ut(P,A){let q=n.get(P);if(P.version>0&&q.__version!==P.version){Ft(q,P,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+A)}let ht={[Va]:i.REPEAT,[ri]:i.CLAMP_TO_EDGE,[Ha]:i.MIRRORED_REPEAT},se={[He]:i.NEAREST,[yl]:i.NEAREST_MIPMAP_NEAREST,[yh]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[Ef]:i.LINEAR_MIPMAP_NEAREST,[vs]:i.LINEAR_MIPMAP_LINEAR},Nt={[If]:i.NEVER,[Rh]:i.ALWAYS,[Lf]:i.LESS,[Eh]:i.LEQUAL,[Df]:i.EQUAL,[Ch]:i.GEQUAL,[Nf]:i.GREATER,[Uf]:i.NOTEQUAL};function Xt(P,A){let q=A.magFilter,lt=A.minFilter;if(A.type===Mn&&A.format!==ai&&A.format!==fi&&t.has("OES_texture_float_linear")===!1&&((q!==He||lt!==He&&lt!==yl)&&oi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=He,lt=lt!==He&&lt!==vn&&A.mipmaps.length>0?yl:He),i.texParameteri(P,i.TEXTURE_WRAP_S,ht[A.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ht[A.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ht[A.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,se[q]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,se[lt]),A.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Nt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===He||A.minFilter!==yh&&A.minFilter!==vs||A.type===Mn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function $t(P,A){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",R),C(A));let lt=A.source,nt=h.get(lt);nt===void 0&&(nt={},h.set(lt,nt));let xt=W(A);if(xt!==P.__cacheKey){nt[xt]===void 0&&(nt[xt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),nt[xt].usedTimes++;let Mt=nt[P.__cacheKey];Mt!==void 0&&(nt[P.__cacheKey].usedTimes--,Mt.usedTimes===0&&k(A)),P.__cacheKey=xt,P.__webglTexture=nt[xt].texture}return q}function it(P,A,q){return Math.floor(Math.floor(P/q)/A)}function vt(P,A,q,lt){let xt=P.updateRanges;if(xt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,q,lt,A.data);else{xt.sort((Ot,N)=>Ot.start-N.start);let Mt=0;for(let Ot=1;Ot<xt.length;Ot++){let N=xt[Mt],Q=xt[Ot],ct=N.start+N.count,gt=it(Q.start,A.width,4),wt=it(N.start,A.width,4);Q.start<=ct+1&&gt===wt&&it(Q.start+Q.count-1,A.width,4)===gt?N.count=Math.max(N.count,Q.start+Q.count-N.start):(++Mt,xt[Mt]=Q)}xt.length=Mt+1;let tt=e.getParameter(i.UNPACK_ROW_LENGTH),et=e.getParameter(i.UNPACK_SKIP_PIXELS),St=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let Ot=0,N=xt.length;Ot<N;Ot++){let Q=xt[Ot],ct=Math.floor(Q.start/4),gt=Math.ceil(Q.count/4),wt=ct%A.width,Et=Math.floor(ct/A.width),jt=gt,ot=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Et),e.texSubImage2D(i.TEXTURE_2D,0,wt,Et,jt,ot,q,lt,A.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,et),e.pixelStorei(i.UNPACK_SKIP_ROWS,St)}}function V(P,A,q){let lt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(lt=i.TEXTURE_3D);let nt=$t(P,A),xt=A.source;e.bindTexture(lt,P.__webglTexture,i.TEXTURE0+q);let Mt=n.get(xt);if(xt.version!==Mt.__version||nt===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let ot=ye.getPrimaries(ye.workingColorSpace),he=A.colorSpace===Un?null:ye.getPrimaries(A.colorSpace),kt=A.colorSpace===Un||ot===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let et=v(A.image,!1,s.maxTextureSize);et=Jt(A,et);let St=r.convert(A.format,A.colorSpace),Ot=r.convert(A.type),N=y(A.internalFormat,St,Ot,A.normalized,A.colorSpace,A.isVideoTexture);Xt(lt,A);let Q,ct=A.mipmaps,gt=A.isVideoTexture!==!0,wt=Mt.__version===void 0||nt===!0,Et=xt.dataReady,jt=b(A,et);if(A.isDepthTexture)N=g(A.format===fi,A.type),wt&&(gt?e.texStorage2D(i.TEXTURE_2D,1,N,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,N,et.width,et.height,0,St,Ot,null));else if(A.isDataTexture)if(ct.length>0){gt&&wt&&e.texStorage2D(i.TEXTURE_2D,jt,N,ct[0].width,ct[0].height);for(let ot=0,he=ct.length;ot<he;ot++)Q=ct[ot],gt?Et&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Q.width,Q.height,St,Ot,Q.data):e.texImage2D(i.TEXTURE_2D,ot,N,Q.width,Q.height,0,St,Ot,Q.data);A.generateMipmaps=!1}else gt?(wt&&e.texStorage2D(i.TEXTURE_2D,jt,N,et.width,et.height),Et&&vt(A,et,St,Ot)):e.texImage2D(i.TEXTURE_2D,0,N,et.width,et.height,0,St,Ot,et.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){gt&&wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,N,ct[0].width,ct[0].height,et.depth);for(let ot=0,he=ct.length;ot<he;ot++)if(Q=ct[ot],A.format!==Qn)if(St!==null)if(gt){if(Et)if(A.layerUpdates.size>0){let kt=Bh(Q.width,Q.height,A.format,A.type);for(let At of A.layerUpdates){let pe=Q.data.subarray(At*kt/Q.data.BYTES_PER_ELEMENT,(At+1)*kt/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,At,Q.width,Q.height,1,St,pe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,Q.width,Q.height,et.depth,St,Q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,N,Q.width,Q.height,et.depth,0,Q.data,0,0);else ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?Et&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,Q.width,Q.height,et.depth,St,Ot,Q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,N,Q.width,Q.height,et.depth,0,St,Ot,Q.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{gt&&wt&&e.texStorage2D(i.TEXTURE_2D,jt,N,ct[0].width,ct[0].height);for(let ot=0,he=ct.length;ot<he;ot++)Q=ct[ot],A.format!==Qn?St!==null?gt?Et&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,Q.width,Q.height,St,Q.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,N,Q.width,Q.height,0,Q.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?Et&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Q.width,Q.height,St,Ot,Q.data):e.texImage2D(i.TEXTURE_2D,ot,N,Q.width,Q.height,0,St,Ot,Q.data)}else if(A.isDataArrayTexture)if(gt){if(wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,N,et.width,et.height,et.depth),Et)if(A.layerUpdates.size>0){let ot=Bh(et.width,et.height,A.format,A.type);for(let he of A.layerUpdates){let kt=et.data.subarray(he*ot/et.data.BYTES_PER_ELEMENT,(he+1)*ot/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,et.width,et.height,1,St,Ot,kt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,St,Ot,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,et.width,et.height,et.depth,0,St,Ot,et.data);else if(A.isData3DTexture)gt?(wt&&e.texStorage3D(i.TEXTURE_3D,jt,N,et.width,et.height,et.depth),Et&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,St,Ot,et.data)):e.texImage3D(i.TEXTURE_3D,0,N,et.width,et.height,et.depth,0,St,Ot,et.data);else if(A.isFramebufferTexture){if(wt)if(gt)e.texStorage2D(i.TEXTURE_2D,jt,N,et.width,et.height);else{let ot=et.width,he=et.height;for(let kt=0;kt<jt;kt++)e.texImage2D(i.TEXTURE_2D,kt,N,ot,he,0,St,Ot,null),ot>>=1,he>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ot=i.canvas;if(ot.getAttribute("content")!=="drawable"&&ot.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==ot){ot.appendChild(et),f.add(A),ot.onpaint=pe=>{let Ue=pe.changedElements;for(let je of f)Ue.includes(je.image)&&(je.needsUpdate=!0)},ot.requestPaint();return}let he;try{he=ot.getElementImageDefaultSize(et)}catch(pe){if(pe.name!=="InvalidStateError")throw pe;ot.requestPaint();return}let kt=Math.ceil(he.width),At=Math.ceil(he.height);if(kt===0||At===0)return;(wt||P.__width!==kt||P.__height!==At)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,kt,At,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=kt,P.__height=At),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,et,{width:kt,height:At}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ct.length>0){if(gt&&wt){let ot=re(ct[0]);e.texStorage2D(i.TEXTURE_2D,jt,N,ot.width,ot.height)}for(let ot=0,he=ct.length;ot<he;ot++)Q=ct[ot],gt?Et&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,St,Ot,Q):e.texImage2D(i.TEXTURE_2D,ot,N,St,Ot,Q);A.generateMipmaps=!1}else if(gt){if(wt){let ot=re(et);e.texStorage2D(i.TEXTURE_2D,jt,N,ot.width,ot.height)}Et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Ot,et)}else e.texImage2D(i.TEXTURE_2D,0,N,St,Ot,et);S(A)&&A.mipmapsAutoUpdate===!0&&M(lt),Mt.__version=xt.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function Ft(P,A,q){if(A.image.length!==6)return;let lt=$t(P,A),nt=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+q);let xt=n.get(nt);if(nt.version!==xt.__version||lt===!0){e.activeTexture(i.TEXTURE0+q);let Mt=ye.getPrimaries(ye.workingColorSpace),tt=A.colorSpace===Un?null:ye.getPrimaries(A.colorSpace),et=A.colorSpace===Un||Mt===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let St=A.isCompressedTexture||A.image[0].isCompressedTexture,Ot=A.image[0]&&A.image[0].isDataTexture,N=[];for(let At=0;At<6;At++)!St&&!Ot?N[At]=v(A.image[At],!0,s.maxCubemapSize):N[At]=Ot?A.image[At].image:A.image[At],N[At]=Jt(A,N[At]);let Q=N[0],ct=r.convert(A.format,A.colorSpace),gt=r.convert(A.type),wt=y(A.internalFormat,ct,gt,A.normalized,A.colorSpace),Et=A.isVideoTexture!==!0,jt=xt.__version===void 0||lt===!0,ot=nt.dataReady,he=b(A,Q);Xt(i.TEXTURE_CUBE_MAP,A);let kt;if(A.isDepthTexture){if(wt=g(A.format===fi,A.type),jt)if(Et)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,wt,Q.width,Q.height);else for(let At=0;At<6;At++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,wt,Q.width,Q.height,0,ct,gt,null)}else if(St){Et&&jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,he,wt,Q.width,Q.height);for(let At=0;At<6;At++){kt=N[At].mipmaps;for(let pe=0;pe<kt.length;pe++){let Ue=kt[pe];A.format!==Qn?ct!==null?Et?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,pe,0,0,Ue.width,Ue.height,ct,Ue.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,pe,wt,Ue.width,Ue.height,0,Ue.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,pe,0,0,Ue.width,Ue.height,ct,gt,Ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,pe,wt,Ue.width,Ue.height,0,ct,gt,Ue.data)}}}else{if(kt=A.mipmaps,Et&&jt){kt.length>0&&he++;let At=re(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,he,wt,At.width,At.height)}for(let At=0;At<6;At++)if(Ot){Et?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,N[At].width,N[At].height,ct,gt,N[At].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,wt,N[At].width,N[At].height,0,ct,gt,N[At].data);for(let pe=0;pe<kt.length;pe++){let je=kt[pe].image[At].image;Et?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,pe+1,0,0,je.width,je.height,ct,gt,je.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,pe+1,wt,je.width,je.height,0,ct,gt,je.data)}}else{Et?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,ct,gt,N[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,wt,ct,gt,N[At]);for(let pe=0;pe<kt.length;pe++){let Ue=kt[pe];Et?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,pe+1,0,0,ct,gt,Ue.image[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,pe+1,wt,ct,gt,Ue.image[At])}}}S(A)&&A.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),xt.__version=nt.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function dt(P,A,q,lt,nt,xt){let Mt=r.convert(q.format,q.colorSpace),tt=r.convert(q.type),et=y(q.internalFormat,Mt,tt,q.normalized,q.colorSpace),St=n.get(A),Ot=n.get(q);if(Ot.__renderTarget=A,!St.__hasExternalTextures){let N=Math.max(1,A.width>>xt),Q=Math.max(1,A.height>>xt);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,xt,et,N,Q,A.depth,0,Mt,tt,null):e.texImage2D(nt,xt,et,N,Q,0,Mt,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),_t(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,nt,Ot.__webglTexture,0,we(A)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,nt,Ot.__webglTexture,xt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Wt(P,A,q){if(i.bindRenderbuffer(i.RENDERBUFFER,P),A.depthBuffer){let lt=A.depthTexture,nt=lt&&lt.isDepthTexture?lt.type:null,xt=g(A.stencilBuffer,nt),Mt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_t(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(A),xt,A.width,A.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(A),xt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,xt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,P)}else{let lt=A.textures;for(let nt=0;nt<lt.length;nt++){let xt=lt[nt],Mt=r.convert(xt.format,xt.colorSpace),tt=r.convert(xt.type),et=y(xt.internalFormat,Mt,tt,xt.normalized,xt.colorSpace);_t(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(A),et,A.width,A.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(A),et,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,et,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rt(P,A,q){let lt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=n.get(A.depthTexture);nt.__renderTarget=A;let xt=lt?A.depthTexture.image[0]:A.depthTexture.image;(!nt.__webglTexture||xt.width!==A.width||xt.height!==A.height)&&(xt.width=A.width,xt.height=A.height,A.depthTexture.needsUpdate=!0),lt?ut(A.depthTexture,0):K(A.depthTexture,0);let Mt=nt.__webglTexture,tt=we(A),et=lt?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,St=A.depthTexture.format===fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===ai)_t(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,et,Mt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,St,et,Mt,0);else if(A.depthTexture.format===fi)_t(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,et,Mt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,St,et,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fe(P){let A=n.get(P),q=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){let lt=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),lt){let nt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,lt.removeEventListener("dispose",nt)};lt.addEventListener("dispose",nt),A.__depthDisposeCallback=nt}A.__boundDepthTexture=lt}if(P.depthTexture&&!A.__autoAllocateDepthBuffer)if(q)for(let lt=0;lt<6;lt++)Rt(A.__webglFramebuffer[lt],P,lt);else P.texture.mipmaps.length>0?Rt(A.__webglFramebuffer[0],P,0):Rt(A.__webglFramebuffer,P,0);else if(q){A.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[lt]),A.__webglDepthbuffer[lt]===void 0)A.__webglDepthbuffer[lt]=i.createRenderbuffer(),Wt(A.__webglDepthbuffer[lt],P,!1);else{let nt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=A.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,xt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Wt(A.__webglDepthbuffer,P,!1);else{let nt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,xt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function de(P,A,q){let lt=n.get(P);A!==void 0&&dt(lt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&fe(P)}function Me(P){let A=P.texture,q=n.get(P),lt=n.get(A);P.addEventListener("dispose",I),C(P);let nt=P.textures,xt=P.isWebGLCubeRenderTarget===!0,Mt=nt.length>1;if(Mt||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=A.version,o.memory.textures++),xt){q.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(A.mipmaps.length>0){q.__webglFramebuffer[tt]=[];for(let et=0;et<A.mipmaps.length;et++)q.__webglFramebuffer[tt][et]=i.createFramebuffer()}else q.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(A.mipmaps.length>0){q.__webglFramebuffer=[];for(let tt=0;tt<A.mipmaps.length;tt++)q.__webglFramebuffer[tt]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let tt=0,et=nt.length;tt<et;tt++){let St=n.get(nt[tt]);St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&_t(P)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let tt=0;tt<nt.length;tt++){let et=nt[tt];q.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[tt]);let St=r.convert(et.format,et.colorSpace),Ot=r.convert(et.type),N=y(et.internalFormat,St,Ot,et.normalized,et.colorSpace,P.isXRRenderTarget===!0),Q=we(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,N,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,q.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Wt(q.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xt){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),Xt(i.TEXTURE_CUBE_MAP,A);for(let tt=0;tt<6;tt++)if(A.mipmaps.length>0)for(let et=0;et<A.mipmaps.length;et++)dt(q.__webglFramebuffer[tt][et],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else dt(q.__webglFramebuffer[tt],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);S(A)?M(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let tt=0,et=nt.length;tt<et;tt++){let St=nt[tt],Ot=n.get(St),N=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(N=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,Ot.__webglTexture),Xt(N,St),dt(q.__webglFramebuffer,P,St,i.COLOR_ATTACHMENT0+tt,N,0),S(St)&&M(N)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(tt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,lt.__webglTexture),Xt(tt,A),A.mipmaps.length>0)for(let et=0;et<A.mipmaps.length;et++)dt(q.__webglFramebuffer[et],P,A,i.COLOR_ATTACHMENT0,tt,et);else dt(q.__webglFramebuffer,P,A,i.COLOR_ATTACHMENT0,tt,0);S(A)?M(tt):A.mipmaps.length>0&&i.texParameteri(tt,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&fe(P)}function F(P){let A=P.textures;for(let q=0,lt=A.length;q<lt;q++){let nt=A[q];if(S(nt)&&nt.mipmapsAutoUpdate===!0){let xt=T(P),Mt=n.get(nt).__webglTexture;e.bindTexture(xt,Mt),M(xt),e.unbindTexture()}}}let De=[];function ue(P){if(P.samples>0){if(_t(P)===!1){let A=P.textures,q=P.width,lt=P.height,nt=i.COLOR_BUFFER_BIT,xt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(P),tt=A.length>1;if(tt)for(let St=0;St<A.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let St=0;St<A.length;St++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[St]);let Ot=n.get(A[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ot,0)}i.blitFramebuffer(0,0,q,lt,0,0,q,lt,nt,i.NEAREST),l===!0&&(De.length=0,De.push(i.COLOR_ATTACHMENT0+St),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&De.push(xt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,De))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let St=0;St<A.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[St]);let Ot=n.get(A[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,Ot,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let A=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function we(P){return Math.min(s.maxSamples,P.samples)}function _t(P){let A=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Se(P){let A=o.render.frame;u.get(P)!==A&&(u.set(P,A),P.update())}function Jt(P,A){let q=P.colorSpace,lt=P.format,nt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==Vr&&q!==Un&&(ye.getTransfer(q)===Ee?(lt!==Qn||nt!==An)&&ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):oe("WebGLTextures: Unsupported texture color space:",q)),A}function re(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Vt,this.resetTextureUnits=$,this.getTextureUnits=st,this.setTextureUnits=ft,this.setTexture2D=K,this.setTexture2DArray=at,this.setTexture3D=mt,this.setTextureCube=ut,this.rebindTextures=de,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=_t,this.dispose=B}function y_(i,t){function e(n,s=Un){let r,o=ye.getTransfer(s);if(n===An)return i.UNSIGNED_BYTE;if(n===Sl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Th)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mh)return i.BYTE;if(n===Sh)return i.SHORT;if(n===cr)return i.UNSIGNED_SHORT;if(n===Ml)return i.INT;if(n===jn)return i.UNSIGNED_INT;if(n===Mn)return i.FLOAT;if(n===Ze)return i.HALF_FLOAT;if(n===wh)return i.ALPHA;if(n===Ah)return i.RGB;if(n===Qn)return i.RGBA;if(n===ai)return i.DEPTH_COMPONENT;if(n===fi)return i.DEPTH_STENCIL;if(n===Tl)return i.RED;if(n===wl)return i.RED_INTEGER;if(n===Yi)return i.RG;if(n===Al)return i.RG_INTEGER;if(n===El)return i.RGBA_INTEGER;if(n===Ao||n===Eo||n===Co||n===Ro)if(o===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cl||n===Rl||n===Pl||n===Il)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Po||n===Ol)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ll||n===Dl)return o===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Nl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ul)return r.COMPRESSED_R11_EAC;if(n===Fl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Po)return r.COMPRESSED_RG11_EAC;if(n===Ol)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Bl||n===zl||n===kl||n===Gl||n===Vl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Jl||n===$l||n===jl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Bl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===kl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ql)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$l)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jl)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ql||n===Kl||n===tc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ql)return o===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ec||n===nc||n===Io||n===ic)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ec)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Io)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function T_(i,t){function e(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,Uh(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,v,S,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(x,m):m.isMeshLambertMaterial?(r(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(x,m),f(x,m)):m.isMeshPhongMaterial?(r(x,m),u(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(x,m),d(x,m),m.isMeshPhysicalMaterial&&h(x,m,M)):m.isMeshMatcapMaterial?(r(x,m),p(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),_(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(o(x,m),m.isLineDashedMaterial&&a(x,m)):m.isPointsMaterial?l(x,m,v,S):m.isSpriteMaterial?c(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,e(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===hn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,e(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===hn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,e(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,e(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let v=t.get(m),S=v.envMap,M=v.envMapRotation;S&&(x.envMap.value=S,x.envMapRotation.value.setFromMatrix4(b_.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(wd),x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,x.aoMapTransform))}function o(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform))}function a(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,v,S){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*v,x.scale.value=S*.5,m.map&&(x.map.value=m.map,e(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function u(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function f(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function d(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function h(x,m,v){x.ior.value=m.ior,m.diffuseRoughness>0&&(x.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===hn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.retroreflectivity>0&&(x.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,m){m.matcap&&(x.matcap.value=m.matcap)}function _(x,m){let v=t.get(m).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function w_(i,t,e,n){let s={},r={};function o(v,S){let M=S.program;n.uniformBlockBinding(v,M,s[v.id])}function a(v,S){let M=s[v.id];M===void 0&&(p(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",x));let T=S.program;n.updateUBOMapping(v,T);let y=t.render.frame;r[v.id]!==y&&(c(v),r[v.id]=y)}function l(v){let S=i.createBuffer(),M=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(v){let S=s[v.id],M=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let y=0,g=M.length;y<g;y++){let b=M[y];if(Array.isArray(b))for(let C=0,w=b.length;C<w;C++)u(b[C],y,C,T);else u(b,y,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,S,M,T){if(d(v,S,M,T)===!0){let y=v.__offset,g=v.value;if(Array.isArray(g)){let b=0;for(let C=0;C<g.length;C++){let w=g[C],R=_(w,!0);f(w,v.__data,b),b+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,v.__data)}}function f(v,S,M){typeof v=="number"||typeof v=="boolean"?S[M]=v:v.isMatrix3?(S[M]=v.elements[0],S[M+1]=v.elements[1],S[M+2]=v.elements[2],S[M+3]=0,S[M+4]=v.elements[3],S[M+5]=v.elements[4],S[M+6]=v.elements[5],S[M+7]=0,S[M+8]=v.elements[6],S[M+9]=v.elements[7],S[M+10]=v.elements[8],S[M+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-M),M):v.toArray(S,M)}function d(v,S,M,T){let y=v.value,g=S+"_"+M;if(Array.isArray(y)){T[g]===void 0&&(T[g]=[]);let b=T[g],C=!1;for(let w=0;w<y.length;w++)h(y[w],b,w)===!0&&(C=!0);return C}return h(y,T,g)}function h(v,S,M){if(S[M]===void 0)return typeof v=="number"||typeof v=="boolean"?S[M]=v:ArrayBuffer.isView(v)?S[M]=v.slice():S[M]=v.clone(),!0;{let T=S[M];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return S[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function p(v){let S=v.uniforms,M=0,T=16;for(let g=0,b=S.length;g<b;g++){let C=Array.isArray(S[g])?S[g]:[S[g]];for(let w=0,R=C.length;w<R;w++){let I=C[w],D=Array.isArray(I.value)?I.value:[I.value],U=Array.isArray(S[g])||Array.isArray(I.value),B=M;for(let k=0,X=D.length;k<X;k++){let G=D[k],$=_(G,U),st=M%T,ft=st%$.boundary,Vt=st+ft;M+=ft,Vt!==0&&T-Vt<$.storage&&(M+=T-Vt),k===0&&(B=M),M+=$.storage}let H=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new H((M-B)/Float32Array.BYTES_PER_ELEMENT),I.__offset=B}}let y=M%T;return y>0&&(M+=T-y),v.__size=M,v.__cache={},this}function _(v,S){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):ne("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function x(v){let S=v.target;S.removeEventListener("dispose",x),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:m}}function E_(){return di===null&&(di=new Yr(A_,16,16,Yi,Ze),di.name="DFG_LUT",di.minFilter=vn,di.magFilter=vn,di.wrapS=ri,di.wrapT=ri,di.generateMipmaps=!1,di.needsUpdate=!0),di}var Gm,Vm,Hm,Wm,Xm,qm,Ym,Zm,Jm,$m,jm,Qm,Km,t0,e0,n0,i0,s0,r0,o0,a0,l0,c0,h0,u0,f0,d0,p0,m0,g0,x0,v0,_0,y0,M0,S0,b0,T0,w0,A0,E0,C0,R0,P0,I0,L0,D0,N0,U0,F0,O0,B0,z0,k0,G0,V0,H0,W0,X0,q0,Y0,Z0,J0,$0,j0,Q0,K0,tg,eg,ng,ig,sg,rg,og,ag,lg,cg,hg,ug,fg,dg,pg,mg,gg,xg,vg,_g,yg,Mg,Sg,bg,Tg,wg,Ag,Eg,Cg,Rg,Pg,Ig,Lg,Dg,Ng,Ug,Fg,Og,Bg,zg,kg,Gg,Vg,Hg,Wg,Xg,qg,Yg,Zg,Jg,$g,jg,Qg,Kg,tx,ex,nx,ix,sx,rx,ox,ax,lx,cx,hx,ux,fx,dx,px,mx,gx,xx,vx,_x,ve,Uo,ac,yx,$f,Mx,Vh,Dt,pi,rc,bx,gd,jf,Rx,Px,xd,vd,Ix,Lx,Dx,fr,Wx,_d,yd,Md,Sd,bd,Td,Qf,Kf,td,ed,nd,Hh,Wh,Xh,kh,ur,Dv,Nv,rd,Bv,oc,Wv,qv,Zv,$v,Qv,e_,Yh,Zh,c_,d_,p_,m_,g_,pd,Do,Gh,M_,S_,Jh,$h,b_,wd,A_,di,cc,sn=Be(()=>{zh();zh();Gm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Hm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ym=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,$m=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Km=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,t0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,e0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,o0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,a0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,l0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,c0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,h0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,u0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,f0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,d0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,p0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,m0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,g0="gl_FragColor = linearToOutputTexel( gl_FragColor );",x0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,v0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,_0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,y0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,M0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,S0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,b0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,T0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,w0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,A0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,E0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,C0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,R0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,P0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,I0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,L0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,D0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,N0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,U0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,F0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,O0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,B0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,z0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,k0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,G0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,V0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,H0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,W0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Y0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Z0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,J0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,$0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,j0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Q0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,K0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,eg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ng=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ig=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,rg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,cg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,hg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ug=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,gg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_g=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,bg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Tg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,wg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ag=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Eg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Cg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ng=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ug=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,zg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,kg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Yg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Zg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Jg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Kg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,tx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ex=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ix=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,rx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ox=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ax=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,lx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ux=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,px=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,mx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,vx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,_x=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ve={alphahash_fragment:Gm,alphahash_pars_fragment:Vm,alphamap_fragment:Hm,alphamap_pars_fragment:Wm,alphatest_fragment:Xm,alphatest_pars_fragment:qm,aomap_fragment:Ym,aomap_pars_fragment:Zm,batching_pars_vertex:Jm,batching_vertex:$m,begin_vertex:jm,beginnormal_vertex:Qm,bsdfs:Km,iridescence_fragment:t0,bumpmap_pars_fragment:e0,clipping_planes_fragment:n0,clipping_planes_pars_fragment:i0,clipping_planes_pars_vertex:s0,clipping_planes_vertex:r0,color_fragment:o0,color_pars_fragment:a0,color_pars_vertex:l0,color_vertex:c0,common:h0,defaultnormal_vertex:u0,displacementmap_pars_vertex:f0,displacementmap_vertex:d0,emissivemap_fragment:p0,emissivemap_pars_fragment:m0,colorspace_fragment:g0,colorspace_pars_fragment:x0,envmap_fragment:v0,envmap_common_pars_fragment:_0,envmap_pars_fragment:y0,envmap_pars_vertex:M0,envmap_physical_pars_fragment:L0,envmap_vertex:S0,fog_vertex:b0,fog_pars_vertex:T0,fog_fragment:w0,fog_pars_fragment:A0,gradientmap_pars_fragment:E0,lightmap_pars_fragment:C0,lights_lambert_fragment:R0,lights_lambert_pars_fragment:P0,lights_pars_begin:I0,lights_toon_fragment:D0,lights_toon_pars_fragment:N0,lights_phong_fragment:U0,lights_phong_pars_fragment:F0,lights_physical_fragment:O0,lights_physical_pars_fragment:B0,lights_fragment_begin:z0,lights_fragment_maps:k0,lights_fragment_end:G0,lightprobes_pars_fragment:V0,logdepthbuf_fragment:H0,logdepthbuf_pars_fragment:W0,logdepthbuf_pars_vertex:X0,logdepthbuf_vertex:q0,map_fragment:Y0,map_pars_fragment:Z0,map_particle_fragment:J0,map_particle_pars_fragment:$0,metalnessmap_fragment:j0,metalnessmap_pars_fragment:Q0,morphinstance_vertex:K0,morphcolor_vertex:tg,morphnormal_vertex:eg,morphtarget_pars_vertex:ng,morphtarget_vertex:ig,normal_fragment_begin:sg,normal_fragment_maps:rg,normal_pars_fragment:og,normal_pars_vertex:ag,normal_vertex:lg,normalmap_pars_fragment:cg,clearcoat_normal_fragment_begin:hg,clearcoat_normal_fragment_maps:ug,clearcoat_pars_fragment:fg,iridescence_pars_fragment:dg,opaque_fragment:pg,packing:mg,premultiplied_alpha_fragment:gg,project_vertex:xg,dithering_fragment:vg,dithering_pars_fragment:_g,roughnessmap_fragment:yg,roughnessmap_pars_fragment:Mg,shadowmap_pars_fragment:Sg,shadowmap_pars_vertex:bg,shadowmap_vertex:Tg,shadowmask_pars_fragment:wg,skinbase_vertex:Ag,skinning_pars_vertex:Eg,skinning_vertex:Cg,skinnormal_vertex:Rg,specularmap_fragment:Pg,specularmap_pars_fragment:Ig,tonemapping_fragment:Lg,tonemapping_pars_fragment:Dg,transmission_fragment:Ng,transmission_pars_fragment:Ug,uv_pars_fragment:Fg,uv_pars_vertex:Og,uv_vertex:Bg,worldpos_vertex:zg,background_vert:kg,background_frag:Gg,backgroundCube_vert:Vg,backgroundCube_frag:Hg,cube_vert:Wg,cube_frag:Xg,depth_vert:qg,depth_frag:Yg,distance_vert:Zg,distance_frag:Jg,equirect_vert:$g,equirect_frag:jg,linedashed_vert:Qg,linedashed_frag:Kg,meshbasic_vert:tx,meshbasic_frag:ex,meshlambert_vert:nx,meshlambert_frag:ix,meshmatcap_vert:sx,meshmatcap_frag:rx,meshnormal_vert:ox,meshnormal_frag:ax,meshphong_vert:lx,meshphong_frag:cx,meshphysical_vert:hx,meshphysical_frag:ux,meshtoon_vert:fx,meshtoon_frag:dx,points_vert:px,points_frag:mx,shadow_vert:gx,shadow_frag:xx,sprite_vert:vx,sprite_frag:_x},Uo=class extends We{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Jr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new _n(5,5,5),r=new Ae({name:"CubemapFromEquirect",uniforms:ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:Ci});r.uniforms.tEquirect.value=e;let o=new ae(s,r),a=e.minFilter;return e.minFilter===vs&&(e.minFilter=vn),new or(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ac=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new or(1,10,null),this._boxMesh=new ae(new _n(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ri||t.mapping===qi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};yx=256,$f=256,Mx=512,Vh=class{constructor(t){this._cubeMapGenerator=new ac(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(sc(6/r),16),yx),a=Math.min(2*o,$f),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=lc(o,!1,!1),n.texture.minFilter=vn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Sx());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(f.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ri||t.mapping===qi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(sc(s),$f),Mx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=lc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};Dt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},pi={basic:{uniforms:gn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:gn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Ut(0)},envMapIntensity:{value:1}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:gn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:gn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:gn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:gn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:gn([Dt.points,Dt.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:gn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:gn([Dt.common,Dt.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:gn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:gn([Dt.sprite,Dt.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distance:{uniforms:gn([Dt.common,Dt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distance_vert,fragmentShader:ve.distance_frag},shadow:{uniforms:gn([Dt.lights,Dt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};pi.physical={uniforms:gn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ce},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};rc={r:0,b:0,g:0},bx=new xe,gd=new ce;gd.set(-1,0,0,0,1,0,0,0,1);jf=256,Rx=3,Px=20,xd=256,vd=16,Ix=3,Lx=new O,Dx=new Ut,fr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ac(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Lx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,h=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Dx));let x=new or(n,s,u);return x.position.copy(a),x.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=h,l.autoClearStencil=p,t.background=_,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(jf,sc(t))}_fromTexture(t,e){t.mapping===Ri||t.mapping===qi?this._setSize(t.image.length===0?jf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=lc(t,!1,!1),n=Math.log2(t)-Rx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=lc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Nx(),this._integrationMaterial=Ux());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/vd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Ix)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(xd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Fx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};Wx={[vo]:"LINEAR_TONE_MAPPING",[_o]:"REINHARD_TONE_MAPPING",[yo]:"CINEON_TONE_MAPPING",[xs]:"ACES_FILMIC_TONE_MAPPING",[So]:"AGX_TONE_MAPPING",[bo]:"NEUTRAL_TONE_MAPPING",[Mo]:"CUSTOM_TONE_MAPPING"};_d=new pn,yd=new Ai(1,1),Md=new $r(1),Sd=new Wr,bd=new Za,Td=new Jr,Qf=[],Kf=[],td=new Float32Array(16),ed=new Float32Array(9),nd=new Float32Array(4);Hh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=uv(e.type)}},Wh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Iv(e.type)}},Xh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},kh=/(\w+)(\])?(\[|\.)?/g;ur=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Lv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};Dv=37297,Nv=0;rd=new ce;Bv={[vo]:"Linear",[_o]:"Reinhard",[yo]:"Cineon",[xs]:"ACESFilmic",[So]:"AgX",[bo]:"Neutral",[Mo]:"Custom"};oc=new O;Wv=/^[ \t]*#include +<([\w\d./]+)>/gm;qv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Zv={[ms]:"SHADOWMAP_TYPE_PCF",[ar]:"SHADOWMAP_TYPE_VSM"};$v={[qi]:"ENVMAP_MODE_REFRACTION"};Qv={[_l]:"ENVMAP_BLENDING_MULTIPLY",[wf]:"ENVMAP_BLENDING_MIX",[Af]:"ENVMAP_BLENDING_ADD"};e_=0,Yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Zh(t),e.set(t,n)),n}},Zh=class{constructor(t){this.id=e_++,this.code=t,this.usedTimes=0}};c_=0;d_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,p_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,m_=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],g_=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],pd=new xe,Do=new O,Gh=new O;M_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Jh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new jr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ae({vertexShader:M_,fragmentShader:S_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$h=class extends li{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,h=null,p=null,_=typeof XRWebGLBinding<"u",x=new Jh,m={},v=e.getContextAttributes(),S=null,M=null,T=[],y=[],g=new rt,b=null,C=null,w=new xn;w.viewport=new Le;let R=new xn;R.viewport=new Le;let I=[w,R],D=new vl,U=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let K=T[W];return K===void 0&&(K=new qs,T[W]=K),K.getTargetRaySpace()},this.getControllerGrip=function(W){let K=T[W];return K===void 0&&(K=new qs,T[W]=K),K.getGripSpace()},this.getHand=function(W){let K=T[W];return K===void 0&&(K=new qs,T[W]=K),K.getHandSpace()};function H(W){let K=y.indexOf(W.inputSource);if(K===-1)return;let at=T[K];at!==void 0&&(at.update(W.inputSource,W.frame,c||o),at.dispatchEvent({type:W.type,data:W.inputSource}))}function k(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",X);for(let W=0;W<T.length;W++){let K=y[W];K!==null&&(y[W]=null,T[W].disconnect(K))}U=null,B=null,x.reset();for(let W in m)delete m[W];if(t.setRenderTarget(S),h=null,d=null,f=null,s=null,M=null,Vt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(g.width,g.height,!1),C!==null){let W=C.camera;W.fov=C.fov,W.zoom=C.zoom,W.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",k),s.addEventListener("inputsourceschange",X),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,mt=null,ut=null;v.depth&&(ut=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=v.stencil?fi:ai,mt=v.stencil?_s:jn);let ht={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(ht),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new We(d.textureWidth,d.textureHeight,{format:Qn,type:An,depthTexture:new Ai(d.textureWidth,d.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let at={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),M=new We(h.framebufferWidth,h.framebufferHeight,{format:Qn,type:An,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Vt.setContext(s),Vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function X(W){for(let K=0;K<W.removed.length;K++){let at=W.removed[K],mt=y.indexOf(at);mt>=0&&(y[mt]=null,T[mt].disconnect(at))}for(let K=0;K<W.added.length;K++){let at=W.added[K],mt=y.indexOf(at);if(mt===-1){for(let ht=0;ht<T.length;ht++)if(ht>=y.length){y.push(at),mt=ht;break}else if(y[ht]===null){y[ht]=at,mt=ht;break}if(mt===-1)break}let ut=T[mt];ut&&ut.connect(at)}}function G(W,K){K===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(K.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let K=W.near,at=W.far;x.texture!==null&&(x.depthNear>0&&(K=x.depthNear),x.depthFar>0&&(at=x.depthFar)),D.near=R.near=w.near=K,D.far=R.far=w.far=at,(U!==D.near||B!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),U=D.near,B=D.far),D.layers.mask=W.layers.mask|6,w.layers.mask=D.layers.mask&-5,R.layers.mask=D.layers.mask&-3;let mt=W.parent,ut=D.cameras;G(D,mt);for(let ht=0;ht<ut.length;ht++)G(ut[ht],mt);D.projectionMatrix.copy(w.projectionMatrix),D.projectionMatrixInverse.copy(w.projectionMatrixInverse),C===null&&W.isPerspectiveCamera&&(C={camera:W,fov:W.fov,zoom:W.zoom}),$(W,D,mt)};function $(W,K,at){at===null?W.matrix.copy(K.matrixWorld):(W.matrix.copy(at.matrixWorld),W.matrix.invert(),W.matrix.multiply(K.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(K.projectionMatrix),W.projectionMatrixInverse.copy(K.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Xa*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=W)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(D)},this.getCameraTexture=function(W){return m[W]};let st=null;function ft(W,K){if(u=K.getViewerPose(c||o),p=K,u!==null){let at=u.views;h!==null&&(t.setRenderTargetFramebuffer(M,h.framebuffer),t.setRenderTarget(M));let mt=!1;at.length!==D.cameras.length&&(D.cameras.length=0,mt=!0);for(let Nt=0;Nt<at.length;Nt++){let Xt=at[Nt],$t=null;if(h!==null)$t=h.getViewport(Xt);else{let vt=f.getViewSubImage(d,Xt);$t=vt.viewport,Nt===0&&(t.setRenderTargetTextures(M,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(M))}let it=I[Nt];it===void 0&&(it=new xn,it.layers.enable(Nt),it.viewport=new Le,I[Nt]=it),it.matrix.fromArray(Xt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(Xt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set($t.x,$t.y,$t.width,$t.height),Nt===0&&(D.matrix.copy(it.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),mt===!0&&D.cameras.push(it)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let Nt=f.getDepthInformation(at[0]);Nt&&Nt.isValid&&Nt.texture&&x.init(Nt,s.renderState)}if(ut&&ut.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let Nt=0;Nt<at.length;Nt++){let Xt=at[Nt].camera;if(Xt){let $t=m[Xt];$t||($t=new jr,m[Xt]=$t);let it=f.getCameraImage(Xt);$t.sourceTexture=it}}}}for(let at=0;at<T.length;at++){let mt=y[at],ut=T[at];mt!==null&&ut!==void 0&&ut.update(mt,K,c||o)}st&&st(W,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),p=null}let Vt=new md;Vt.setAnimationLoop(ft),this.setAnimationLoop=function(W){st=W},this.dispose=function(){}}},b_=new xe,wd=new ce;wd.set(-1,0,0,0,1,0,0,0,1);A_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),di=null;cc=class{constructor(t={}){let{canvas:e=Of(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:h=An}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=h,x=new Set([El,Al,wl]),m=new Set([An,jn,cr,_s,Sl,bl]),v=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,y=null,g=[],b=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,R=!1,I=null,D=null,U=null,B=null;this._outputColorSpace=ln;let H=0,k=0,X=null,G=-1,$=null,st=new Le,ft=new Le,Vt=null,W=new Ut(0),K=0,at=e.width,mt=e.height,ut=1,ht=null,se=null,Nt=new Le(0,0,at,mt),Xt=new Le(0,0,at,mt),$t=!1,it=new Gi,vt=new Ja,V=!1,Ft=!1,dt=new xe,Wt=new O,Rt=new Le,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function Me(){return X===null?ut:1}let F=n;function De(E,z){return e.getContext(E,z)}let ue,we,_t,Se,Jt,re,P,A,q,lt,nt,xt,Mt,tt,et,St,Ot,N,Q,ct,gt,wt,Et;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",he,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",At,!1),F===null){let z="webgl2";if(F=De(z,E),F===null)throw De(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}jt()}catch(E){throw e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),oe("WebGLRenderer: "+E.message),E}function jt(){ue=new Bx(F),ue.init(),gt=new y_(F,ue),we=new Ex(F,ue,t,gt),_t=new v_(F,ue),we.reversedDepthBuffer&&d&&_t.buffers.depth.setReversed(!0),D=F.createFramebuffer(),U=F.createFramebuffer(),B=F.createFramebuffer(),Se=new Gx(F),Jt=new s_,re=new __(F,ue,_t,Jt,we,gt,Se),P=new Ox(w),A=new km(F),wt=new wx(F,A),q=new zx(F,A,Se,wt),lt=new Hx(F,q,A,wt,Se),N=new Vx(F,we,re),et=new Cx(Jt),nt=new i_(w,P,ue,we,wt,et),xt=new T_(w,Jt),Mt=new o_,tt=new f_(ue),Ot=new Tx(w,P,_t,lt,p,l),St=new x_(w,lt,we),Et=new w_(F,Se,we,_t),Q=new Ax(F,ue,Se),ct=new kx(F,ue,Se),Se.programs=nt.programs,w.capabilities=we,w.extensions=ue,w.properties=Jt,w.renderLists=Mt,w.shadowMap=St,w.state=_t,w.info=Se}_!==An&&(C=new Xx(_,e.width,e.height,a,s,r));let ot=new $h(w,F);this.xr=ot,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=ue.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ue.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(E){E===void 0||E===ut||(ut=E,this.setSize(at,mt,!1))},this.getSize=function(E){return E.set(at,mt)},this.setSize=function(E,z,J=!0){if(ot.isPresenting){ne("WebGLRenderer: Can't change size while VR device is presenting.");return}at=E,mt=z,e.width=Math.floor(E*ut),e.height=Math.floor(z*ut),J===!0&&(e.style.width=E+"px",e.style.height=z+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(at*ut,mt*ut).floor()},this.setDrawingBufferSize=function(E,z,J){at=E,mt=z,ut=J,e.width=Math.floor(E*J),e.height=Math.floor(z*J),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,z)},this.setEffects=function(E){if(_===An){oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let z=0;z<E.length;z++)if(E[z].isOutputPass===!0){ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(st)},this.getViewport=function(E){return E.copy(Nt)},this.setViewport=function(E,z,J,Y){E.isVector4?Nt.set(E.x,E.y,E.z,E.w):Nt.set(E,z,J,Y),_t.viewport(st.copy(Nt).multiplyScalar(Me()).round())},this.getScissor=function(E){return E.copy(Xt)},this.setScissor=function(E,z,J,Y){E.isVector4?Xt.set(E.x,E.y,E.z,E.w):Xt.set(E,z,J,Y),_t.scissor(ft.copy(Xt).multiplyScalar(Me()).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(E){_t.setScissorTest($t=E)},this.setOpaqueSort=function(E){ht=E},this.setTransparentSort=function(E){se=E},this.getClearColor=function(E){return E.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,J=!0){let Y=0;if(E){let Z=!1;if(X!==null){let bt=X.texture.format;Z=x.has(bt)}if(Z){let bt=X.texture.type,Gt=m.has(bt),Tt=Ot.getClearColor(),Pt=Ot.getClearAlpha(),qt=Tt.r,ee=Tt.g,ge=Tt.b;Gt?(v[0]=qt,v[1]=ee,v[2]=ge,v[3]=Pt,F.clearBufferuiv(F.COLOR,0,v)):(S[0]=qt,S[1]=ee,S[2]=ge,S[3]=Pt,F.clearBufferiv(F.COLOR,0,S))}else Y|=F.COLOR_BUFFER_BIT}z&&(Y|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(Y|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&F.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),I=E},this.dispose=function(){e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),C!==null&&C.dispose(),Ot.dispose(),Mt.dispose(),tt.dispose(),re.dispose(),Jt.dispose(),P.dispose(),lt.dispose(),q.dispose(),wt.dispose(),Et.dispose(),nt.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",$o),ot.removeEventListener("sessionend",jo),ni.stop()};function he(E){E.preventDefault(),Lh("WebGLRenderer: Context Lost."),R=!0}function kt(){Lh("WebGLRenderer: Context Restored."),R=!1;let E=Se.autoReset,z=St.enabled,J=St.autoUpdate,Y=St.needsUpdate,Z=St.type;jt(),Se.autoReset=E,St.enabled=z,St.autoUpdate=J,St.needsUpdate=Y,St.type=Z}function At(E){oe("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function pe(E){let z=E.target;z.removeEventListener("dispose",pe),Ue(z)}function Ue(E){je(E),Jt.remove(E)}function je(E){let z=Jt.get(E).programs;z!==void 0&&(z.forEach(function(J){nt.releaseProgram(J)}),(E.isShaderMaterial||E.isNodeMaterial)&&nt.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,J,Y,Z,bt){z===null&&(z=fe);let Gt=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Tt=zn(E,z,J,Y,Z);_t.setMaterial(Y,Gt);let Pt=J.index,qt=1;if(Y.wireframe===!0){if(Pt=q.getWireframeAttribute(J),Pt===void 0)return;qt=2}let ee=J.drawRange,ge=J.attributes.position,Ht=ee.start*qt,me=(ee.start+ee.count)*qt;bt!==null&&(Ht=Math.max(Ht,bt.start*qt),me=Math.min(me,(bt.start+bt.count)*qt)),Pt!==null?(Ht=Math.max(Ht,0),me=Math.min(me,Pt.count)):ge!=null&&(Ht=Math.max(Ht,0),me=Math.min(me,ge.count));let Oe=me-Ht;if(Oe<0||Oe===1/0)return;wt.setup(Z,Y,Tt,J,Pt);let Re,Pe=Q;if(Pt!==null&&(Re=A.get(Pt),Pe=ct,Pe.setIndex(Re)),Z.isMesh)Y.wireframe===!0?(_t.setLineWidth(Y.wireframeLinewidth*Me()),Pe.setMode(F.LINES)):Pe.setMode(F.TRIANGLES);else if(Z.isLine){let Qe=Y.linewidth;Qe===void 0&&(Qe=1),_t.setLineWidth(Qe*Me()),Z.isLineSegments?Pe.setMode(F.LINES):Z.isLineLoop?Pe.setMode(F.LINE_LOOP):Pe.setMode(F.LINE_STRIP)}else Z.isPoints?Pe.setMode(F.POINTS):Z.isSprite&&Pe.setMode(F.TRIANGLES);if(Z.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))Pe.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Qe=Z._multiDrawStarts,zt=Z._multiDrawCounts,rn=Z._multiDrawCount,L=Pt?A.get(Pt).bytesPerElement:1,j=Jt.get(Y).currentProgram.getUniforms();for(let yt=0;yt<rn;yt++)j.setValue(F,"_gl_DrawID",yt),Pe.render(Qe[yt]/L,zt[yt])}else if(Z.isInstancedMesh)Pe.renderInstances(Ht,Oe,Z.count);else if(J.isInstancedBufferGeometry){let Qe=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,zt=Math.min(J.instanceCount,Qe);Pe.renderInstances(Ht,Oe,zt)}else Pe.render(Ht,Oe)};function wr(E,z,J,Y){I!==null&&E.isNodeMaterial&&I.setObject(Y,E),V===!0&&et.setState(E,J,!1),E.transparent===!0&&E.side===Ye&&E.forceSinglePass===!1?(E.side=hn,E.needsUpdate=!0,En(E,z,Y),E.side=Xi,E.needsUpdate=!0,En(E,z,Y),E.side=Ye):En(E,z,Y)}this.compile=function(E,z,J=null){J===null&&(J=E),I!==null&&I.renderStart(E,z,J),y=tt.get(J),y.init(z),b.push(y),J.traverseVisible(function(Z){Z.isLight&&Z.layers.test(z.layers)&&(y.pushLight(Z),Z.castShadow&&y.pushShadow(Z))}),E!==J&&E.traverseVisible(function(Z){Z.isLight&&Z.layers.test(z.layers)&&(y.pushLight(Z),Z.castShadow&&y.pushShadow(Z))}),y.setupLights(),I!==null&&I.updateLights(y.state.lightsArray),Ft=this.localClippingEnabled,V=et.init(this.clippingPlanes,Ft),V===!0&&et.setGlobalState(this.clippingPlanes,z),I!==null&&St.render(y.state.shadowsArray,J,z);let Y=new Set;return E.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let bt=Z.material;if(bt)if(Array.isArray(bt))for(let Gt=0;Gt<bt.length;Gt++){let Tt=bt[Gt];wr(Tt,J,z,Z),Y.add(Tt)}else wr(bt,J,z,Z),Y.add(bt)}),y=b.pop(),I!==null&&I.renderEnd(),Y},this.compileAsync=function(E,z,J=null){let Y=this.compile(E,z,J);return new Promise(Z=>{function bt(){if(Y.forEach(function(Gt){let Pt=Jt.get(Gt).currentProgram;(Pt===void 0||Pt.isReady())&&Y.delete(Gt)}),Y.size===0){Z(E);return}setTimeout(bt,10)}ue.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Ui=null;function Jo(E){Ui&&Ui(E)}function $o(){ni.stop()}function jo(){ni.start()}let ni=new md;ni.setAnimationLoop(Jo),typeof self<"u"&&ni.setContext(self),this.setAnimationLoop=function(E){Ui=E,ot.setAnimationLoop(E),E===null?ni.stop():ni.start()},ot.addEventListener("sessionstart",$o),ot.addEventListener("sessionend",jo),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;I!==null&&I.renderStart(E,z);let J=ot.enabled===!0&&ot.isPresenting===!0,Y=C!==null&&(X===null||J)&&C.begin(w,X);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(z),z=ot.getCamera()),E.isScene===!0&&E.onBeforeRender(w,E,z,X),y=tt.get(E,b.length),y.init(z),y.state.textureUnits=re.getTextureUnits(),b.push(y),dt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?vt.setFromArrayCamera(z):it.setFromProjectionMatrix(dt,Gn,z.reversedDepth),Ft=this.localClippingEnabled,V=et.init(this.clippingPlanes,Ft),T=Mt.get(E,g.length),T.init(),g.push(T),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Gt=w.xr.getDepthSensingMesh();Gt!==null&&Ts(Gt,z,-1/0,w.sortObjects)}Ts(E,z,0,w.sortObjects),T.finish(),I!==null&&I.updateLights(y.state.lightsArray),w.sortObjects===!0&&T.sort(ht,se),de=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,de&&Ot.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),V===!0&&et.beginShadows();let Z=y.state.shadowsArray;if(St.render(Z,E,z),V===!0&&et.endShadows(),(Y&&C.hasRenderPass())===!1){let Gt=T.opaque,Tt=T.transmissive;if(y.setupLights(),z.isArrayCamera){let Pt=z.cameras;if(Tt.length>0)for(let qt=0,ee=Pt.length;qt<ee;qt++){let ge=Pt[qt];ns(Gt,Tt,E,ge)}de&&Ot.render(E);for(let qt=0,ee=Pt.length;qt<ee;qt++){let ge=Pt[qt];Ar(T,E,ge,ge.viewport)}}else Tt.length>0&&ns(Gt,Tt,E,z),de&&Ot.render(E),Ar(T,E,z)}X!==null&&k===0&&(re.updateMultisampleRenderTarget(X),re.updateRenderTargetMipmap(X)),Y&&C.end(w),E.isScene===!0&&E.onAfterRender(w,E,z),wt.resetDefaultState(),G=-1,$=null,b.pop(),b.length>0?(y=b[b.length-1],re.setTextureUnits(y.state.textureUnits),V===!0&&et.setGlobalState(w.clippingPlanes,y.state.camera)):y=null,g.pop(),g.length>0?T=g[g.length-1]:T=null,I!==null&&I.renderEnd()};function Ts(E,z,J,Y){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)J=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)y.pushLight(E),E.castShadow&&y.pushShadow(E);else if(E.isSprite){let Gt=z.isArrayCamera?vt:it;if(!E.frustumCulled||E.intersectsFrustum(Gt)){Y&&Rt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(dt);let Tt=lt.update(E),Pt=E.material;Pt.visible&&T.push(E,Tt,Pt,J,Rt.z,null,z)}}else if(E.isMesh||E.isLine||E.isPoints){let Gt=z.isArrayCamera?vt:it;if(!E.frustumCulled||E.intersectsFrustum(Gt)){let Tt=lt.update(E),Pt=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Rt.copy(E.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Rt.copy(Tt.boundingSphere.center)),Rt.applyMatrix4(E.matrixWorld).applyMatrix4(dt)),Array.isArray(Pt)){let qt=Tt.groups;for(let ee=0,ge=qt.length;ee<ge;ee++){let Ht=qt[ee],me=Pt[Ht.materialIndex];me&&me.visible&&T.push(E,Tt,me,J,Rt.z,Ht,z)}}else Pt.visible&&T.push(E,Tt,Pt,J,Rt.z,null,z)}}}let bt=E.children;for(let Gt=0,Tt=bt.length;Gt<Tt;Gt++)Ts(bt[Gt],z,J,Y)}function Ar(E,z,J,Y){let{opaque:Z,transmissive:bt,transparent:Gt}=E;y.setupLightsView(J),V===!0&&et.setGlobalState(w.clippingPlanes,J),Y&&_t.viewport(st.copy(Y)),Z.length>0&&is(Z,z,J),bt.length>0&&is(bt,z,J),Gt.length>0&&is(Gt,z,J),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function ns(E,z,J,Y){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[Y.id]===void 0){let Ht=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[Y.id]=new We(1,1,{generateMipmaps:!0,type:Ht?Ze:An,minFilter:vs,samples:Math.max(4,we.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ye.workingColorSpace})}let bt=y.state.transmissionRenderTarget[Y.id],Gt=Y.viewport||st;bt.setSize(Gt.z*w.transmissionResolutionScale,Gt.w*w.transmissionResolutionScale);let Tt=w.getRenderTarget(),Pt=w.getActiveCubeFace(),qt=w.getActiveMipmapLevel();w.setRenderTarget(bt),w.getClearColor(W),K=w.getClearAlpha(),K<1&&w.setClearColor(16777215,.5),w.clear(),de&&Ot.render(J);let ee=w.toneMapping;w.toneMapping=ui;let ge=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),y.setupLightsView(Y),V===!0&&et.setGlobalState(w.clippingPlanes,Y),is(E,J,Y),re.updateMultisampleRenderTarget(bt),re.updateRenderTargetMipmap(bt),ue.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let me=0,Oe=z.length;me<Oe;me++){let Re=z[me],{object:Pe,geometry:Qe,material:zt,group:rn}=Re;if(zt.side===Ye&&Pe.layers.test(Y.layers)){let L=zt.side;zt.side=hn,zt.needsUpdate=!0,Qo(Pe,J,Y,Qe,zt,rn),zt.side=L,zt.needsUpdate=!0,Ht=!0}}Ht===!0&&(re.updateMultisampleRenderTarget(bt),re.updateRenderTargetMipmap(bt))}w.setRenderTarget(Tt,Pt,qt),w.setClearColor(W,K),ge!==void 0&&(Y.viewport=ge),w.toneMapping=ee}function is(E,z,J){let Y=z.isScene===!0?z.overrideMaterial:null;for(let Z=0,bt=E.length;Z<bt;Z++){let Gt=E[Z],{object:Tt,geometry:Pt,group:qt}=Gt,ee=Gt.material;ee.allowOverride===!0&&Y!==null&&(ee=Y),Tt.layers.test(J.layers)&&Qo(Tt,z,J,Pt,ee,qt)}}function Qo(E,z,J,Y,Z,bt){I!==null&&Z.isNodeMaterial&&I.setObject(E,Z),E.onBeforeRender(w,z,J,Y,Z,bt),E.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Z.onBeforeRender(w,z,J,Y,E,bt),Z.transparent===!0&&Z.side===Ye&&Z.forceSinglePass===!1?(Z.side=hn,Z.needsUpdate=!0,w.renderBufferDirect(J,z,Y,Z,E,bt),Z.side=Xi,Z.needsUpdate=!0,w.renderBufferDirect(J,z,Y,Z,E,bt),Z.side=Ye):w.renderBufferDirect(J,z,Y,Z,E,bt),E.onAfterRender(w,z,J,Y,Z,bt)}function Fi(E){let z=0;for(let J of E)J.texture!==null&&z++;return z}function En(E,z,J){z.isScene!==!0&&(z=fe);let Y=Jt.get(E),Z=y.state.lights,bt=y.state.shadowsArray,Gt=Z.state.version,Tt=nt.getParameters(E,Z.state,bt,z,J,y.state.lightProbeGridArray),Pt=nt.getProgramCacheKey(Tt),qt=Y.programs;Y.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?z.environment:null,Y.fog=z.fog;let ee=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Y.envMap=P.get(E.envMap||Y.environment,ee),Y.envMapRotation=Y.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,qt===void 0&&(E.addEventListener("dispose",pe),qt=new Map,Y.programs=qt,Y.programVariants=new Map);let ge=qt.get(Pt);if(ge!==void 0){if(Y.currentProgram===ge&&Y.lightsStateVersion===Gt)return Bn(E,Tt),ge}else Tt.uniforms=nt.getUniforms(E),I!==null&&E.isNodeMaterial&&I.build(E,J,Tt),E.onBeforeCompile(Tt,w),ge=nt.acquireProgram(Tt,Pt),qt.set(Pt,ge),Y.uniforms=Tt.uniforms;let Ht=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ht.clippingPlanes=et.uniform),Bn(E,Tt),Y.needsLights=ss(E),Y.lightsStateVersion=Gt,Y.needsLights&&(Ht.ambientLightColor.value=Z.state.ambient,Ht.sunLights.value=Z.state.sun,Ht.sunLightShadows.value=Z.state.sunShadow,Ht.directionalLights.value=Z.state.directional,Ht.directionalLightShadows.value=Z.state.directionalShadow,Ht.spotLights.value=Z.state.spot,Ht.spotLightShadows.value=Z.state.spotShadow,Ht.rectAreaLights.value=Z.state.rectArea,Ht.ltc_1.value=Z.state.rectAreaLTC1,Ht.ltc_2.value=Z.state.rectAreaLTC2,Ht.pointLights.value=Z.state.point,Ht.pointLightShadows.value=Z.state.pointShadow,Ht.hemisphereLights.value=Z.state.hemi,Ht.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ht.sunShadowCascade.value=Z.state.sunShadowCascade,Ht.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ht.spotLightMatrix.value=Z.state.spotLightMatrix,Ht.spotLightMap.value=Z.state.spotLightMap,Ht.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.numLightProbeGrids=Fi(y.state.lightProbeGridArray),Y.currentProgram=ge,Y.uniformsList=null,ge}function Ac(E,z,J,Y,Z){let bt=Jt.get(E),Gt=bt.currentProgram.id+","+Y+","+Z,Tt=bt.programVariants.get(Gt);return Tt===void 0?(Tt=En(E,z,J),bt.programVariants.set(Gt,Tt)):(bt.currentProgram=Tt,bt.uniformsList=null,bt.outputColorSpace=Y,bt.toneMapping=Z),Tt}function Er(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=ur.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function Bn(E,z){let J=Jt.get(E);J.outputColorSpace=z.outputColorSpace,J.batching=z.batching,J.batchingColor=z.batchingColor,J.instancing=z.instancing,J.instancingColor=z.instancingColor,J.instancingMorph=z.instancingMorph,J.skinning=z.skinning,J.morphTargets=z.morphTargets,J.morphNormals=z.morphNormals,J.morphColors=z.morphColors,J.morphTargetsCount=z.morphTargetsCount,J.numClippingPlanes=z.numClippingPlanes,J.numIntersection=z.numClipIntersection,J.vertexAlphas=z.vertexAlphas,J.vertexTangents=z.vertexTangents,J.toneMapping=z.toneMapping}function zn(E,z,J,Y,Z){z.isScene!==!0&&(z=fe),re.resetTextureUnits();let bt=z.fog,Gt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?z.environment:null,Tt=X===null?w.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:ye.workingColorSpace,Pt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,qt=P.get(Y.envMap||Gt,Pt),ee=Y.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ge=!!J.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ht=!!J.morphAttributes.position,me=!!J.morphAttributes.normal,Oe=!!J.morphAttributes.color,Re=ui;Y.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Re=w.toneMapping);let Pe=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Qe=Pe!==void 0?Pe.length:0,zt=Jt.get(Y),rn=y.state.lights;if(V===!0&&(Ft===!0||E!==$)){let te=E===$&&Y.id===G;et.setState(Y,E,te)}let L=!1,j=!1;Y.version===zt.__version?zt.needsLights&&zt.lightsStateVersion!==rn.state.version||Z.isBatchedMesh&&zt.batching===!1||!Z.isBatchedMesh&&zt.batching===!0||Z.isBatchedMesh&&zt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&zt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&zt.instancing===!1||!Z.isInstancedMesh&&zt.instancing===!0||Z.isSkinnedMesh&&zt.skinning===!1||!Z.isSkinnedMesh&&zt.skinning===!0||Z.isInstancedMesh&&zt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&zt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&zt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&zt.instancingMorph===!1&&Z.morphTexture!==null||zt.envMap!==qt||Y.fog===!0&&zt.fog!==bt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==et.numPlanes||zt.numIntersection!==et.numIntersection)||zt.vertexAlphas!==ee||zt.vertexTangents!==ge||zt.morphTargets!==Ht||zt.morphNormals!==me||zt.morphColors!==Oe||zt.morphTargetsCount!==Qe||zt.numLightProbeGrids!==Fi(y.state.lightProbeGridArray)?L=!0:(zt.outputColorSpace!==Tt||zt.toneMapping!==Re)&&(j=!0):(L=!0,zt.__version=Y.version);let yt=zt.currentProgram;(L===!0||j===!0)&&(yt=j===!0?Ac(Y,z,Z,Tt,Re):En(Y,z,Z),I&&Y.isNodeMaterial&&I.onUpdateProgram(Y,yt,zt));let Ct=!1,It=!1,Qt=!1,pt=yt.getUniforms(),Kt=zt.uniforms;if(_t.useProgram(yt.program)&&(Ct=!0,It=!0,Qt=!0),Y.id!==G&&(G=Y.id,It=!0),Ct||$!==E){_t.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),pt.setValue(F,"projectionMatrix",E.projectionMatrix),pt.setValue(F,"viewMatrix",E.matrixWorldInverse);let Lt=pt.map.cameraPosition;Lt!==void 0&&Lt.setValue(F,Wt.setFromMatrixPosition(E.matrixWorld)),we.logarithmicDepthBuffer&&pt.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&pt.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),$!==E&&($=E,It=!0,Qt=!0)}if(zt.needsLights&&(rn.state.sunShadowMap.length>0&&pt.setValue(F,"sunShadowMap",rn.state.sunShadowMap,re),rn.state.directionalShadowMap.length>0&&pt.setValue(F,"directionalShadowMap",rn.state.directionalShadowMap,re),rn.state.spotShadowMap.length>0&&pt.setValue(F,"spotShadowMap",rn.state.spotShadowMap,re),rn.state.pointShadowMap.length>0&&pt.setValue(F,"pointShadowMap",rn.state.pointShadowMap,re)),Z.isSkinnedMesh){pt.setOptional(F,Z,"bindMatrix"),pt.setOptional(F,Z,"bindMatrixInverse");let te=Z.skeleton;te&&(te.boneTexture===null&&te.computeBoneTexture(),pt.setValue(F,"boneTexture",te.boneTexture,re))}Z.isBatchedMesh&&(pt.setOptional(F,Z,"batchingTexture"),pt.setValue(F,"batchingTexture",Z._matricesTexture,re),pt.setOptional(F,Z,"batchingIdTexture"),pt.setValue(F,"batchingIdTexture",Z._indirectTexture,re),pt.setOptional(F,Z,"batchingColorTexture"),Z._colorsTexture!==null&&pt.setValue(F,"batchingColorTexture",Z._colorsTexture,re));let Bt=J.morphAttributes;if((Bt.position!==void 0||Bt.normal!==void 0||Bt.color!==void 0)&&N.update(Z,J,yt),(It||zt.receiveShadow!==Z.receiveShadow)&&(zt.receiveShadow=Z.receiveShadow,pt.setValue(F,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&z.environment!==null&&(Kt.envMapIntensity.value=z.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=E_()),It){if(pt.setValue(F,"toneMappingExposure",w.toneMappingExposure),zt.needsLights&&Cr(Kt,Qt),bt&&Y.fog===!0&&xt.refreshFogUniforms(Kt,bt),xt.refreshMaterialUniforms(Kt,Y,ut,mt,y.state.transmissionRenderTarget[E.id]),zt.needsLights&&zt.numLightProbeGrids>0){let te=M,Lt=0;for(let Zt of y.state.lightProbeGridArray)Zt.texture!==null&&(te.textures[Lt]=Zt.texture,te.min[Lt]=Zt.boundingBox.min,te.max[Lt]=Zt.boundingBox.max,te.resolution[Lt]=Zt.resolution,te.intensity[Lt]=Zt.intensity,Lt++);for(let Zt in te)te[Zt].length=Lt;Kt.probesSH.value=te.textures,Kt.probesMin.value=te.min,Kt.probesMax.value=te.max,Kt.probesResolution.value=te.resolution,Kt.probesIntensity.value=te.intensity}ur.upload(F,Er(zt),Kt,re)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ur.upload(F,Er(zt),Kt,re),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&pt.setValue(F,"center",Z.center),pt.setValue(F,"modelViewMatrix",Z.modelViewMatrix),pt.setValue(F,"normalMatrix",Z.normalMatrix),pt.setValue(F,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let te=Y.uniformsGroups;for(let Lt=0,Zt=te.length;Lt<Zt;Lt++){let Fe=te[Lt];Et.update(Fe,yt),Et.bind(Fe,yt)}}return yt}function Cr(E,z){E.ambientLightColor.needsUpdate=z,E.sunLights.needsUpdate=z,E.sunLightShadows.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function ss(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(E,z,J){let Y=Jt.get(E);Y.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Jt.get(E.texture).__webglTexture=z,Jt.get(E.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:J,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){let J=Jt.get(E);J.__webglFramebuffer=z,J.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,J=0){X=E,H=z,k=J;let Y=null,Z=!1,bt=!1;if(E){let Tt=Jt.get(E);if(Tt.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(F.FRAMEBUFFER,Tt.__webglFramebuffer),st.copy(E.viewport),ft.copy(E.scissor),Vt=E.scissorTest,_t.viewport(st),_t.scissor(ft),_t.setScissorTest(Vt),G=-1;return}else if(Tt.__webglFramebuffer===void 0)re.setupRenderTarget(E);else if(Tt.__hasExternalTextures)re.rebindTextures(E,Jt.get(E.texture).__webglTexture,Jt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ee=E.depthTexture;if(Tt.__boundDepthTexture!==ee){if(ee!==null&&Jt.has(ee)&&(E.width!==ee.image.width||E.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(E)}}let Pt=E.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(bt=!0);let qt=Jt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(qt[z])?Y=qt[z][J]:Y=qt[z],Z=!0):E.samples>0&&re.useMultisampledRTT(E)===!1?Y=Jt.get(E).__webglMultisampledFramebuffer:Array.isArray(qt)?Y=qt[J]:Y=qt,st.copy(E.viewport),ft.copy(E.scissor),Vt=E.scissorTest}else st.copy(Nt).multiplyScalar(ut).round(),ft.copy(Xt).multiplyScalar(ut).round(),Vt=$t;if(J!==0&&(Y=D),_t.bindFramebuffer(F.FRAMEBUFFER,Y)&&_t.drawBuffers(E,Y),_t.viewport(st),_t.scissor(ft),_t.setScissorTest(Vt),Z){let Tt=Jt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+z,Tt.__webglTexture,J)}else if(bt){let Tt=z;for(let Pt=0;Pt<E.textures.length;Pt++){let qt=Jt.get(E.textures[Pt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Pt,qt.__webglTexture,J,Tt)}}else if(E!==null&&J!==0){let Tt=Jt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Tt.__webglTexture,J)}G=-1};function Ec(E){let z=Jt.get(E);return(z.__readFormat!==E.format||z.__readType!==E.type)&&(z.__readFormat=E.format,z.__readType=E.type,z.__formatReadable=we.textureFormatReadable(E.format),z.__typeReadable=we.textureTypeReadable(E.type)),z}this.readRenderTargetPixels=function(E,z,J,Y,Z,bt,Gt,Tt=0){if(!(E&&E.isWebGLRenderTarget)){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Jt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Gt!==void 0&&(Pt=Pt[Gt]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt){let qt=_t.getBoundFramebuffer(F.READ_FRAMEBUFFER);_t.bindFramebuffer(F.READ_FRAMEBUFFER,Pt);try{let ee=E.textures[Tt],ge=ee.format,Ht=ee.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Tt);let me=Ec(ee);if(me.__formatReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(me.__typeReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-Y&&J>=0&&J<=E.height-Z&&F.readPixels(z,J,Y,Z,gt.convert(ge),gt.convert(Ht),bt)}finally{_t.bindFramebuffer(F.READ_FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(E,z,J,Y,Z,bt,Gt,Tt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Jt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Gt!==void 0&&(Pt=Pt[Gt]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt)if(z>=0&&z<=E.width-Y&&J>=0&&J<=E.height-Z){let qt=_t.getBoundFramebuffer(F.READ_FRAMEBUFFER);_t.bindFramebuffer(F.READ_FRAMEBUFFER,Pt);let ee=E.textures[Tt],ge=ee.format,Ht=ee.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Tt);let me=Ec(ee);if(me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Oe=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Oe),F.bufferData(F.PIXEL_PACK_BUFFER,bt.byteLength,F.STREAM_READ),F.readPixels(z,J,Y,Z,gt.convert(ge),gt.convert(Ht),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),_t.bindFramebuffer(F.READ_FRAMEBUFFER,qt);let Re=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await zf(F,Re,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Oe),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,bt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Oe),F.deleteSync(Re),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,J=0){let Y=Math.pow(2,-J),Z=Math.floor(E.image.width*Y),bt=Math.floor(E.image.height*Y),Gt=z!==null?z.x:0,Tt=z!==null?z.y:0;re.setTexture2D(E,0),_t.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,J,0,0,Gt,Tt,Z,bt),_t.unbindTexture()},this.copyTextureToTexture=function(E,z,J=null,Y=null,Z=0,bt=0){let Gt,Tt,Pt,qt,ee,ge,Ht,me,Oe,Re=E.isCompressedTexture?E.mipmaps[bt]:E.image;if(J!==null)Gt=J.max.x-J.min.x,Tt=J.max.y-J.min.y,Pt=J.isBox3?J.max.z-J.min.z:1,qt=J.min.x,ee=J.min.y,ge=J.isBox3?J.min.z:0;else{let pt=Math.pow(2,-Z);Gt=Math.floor(E.width*pt),Tt=Math.floor(E.height*pt),E.isDataArrayTexture?Pt=Re.depth:E.isData3DTexture?Pt=Math.floor(Re.depth*pt):Pt=1,qt=0,ee=0,ge=0}Y!==null?(Ht=Y.x,me=Y.y,Oe=Y.z):(Ht=0,me=0,Oe=0);let Pe=gt.convert(z.format),Qe=gt.convert(z.type),zt;z.isData3DTexture?(re.setTexture3D(z,0),zt=F.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(re.setTexture2DArray(z,0),zt=F.TEXTURE_2D_ARRAY):(re.setTexture2D(z,0),zt=F.TEXTURE_2D),_t.activeTexture(F.TEXTURE0),_t.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,z.flipY),_t.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),_t.pixelStorei(F.UNPACK_ALIGNMENT,z.unpackAlignment);let rn=_t.getParameter(F.UNPACK_ROW_LENGTH),L=_t.getParameter(F.UNPACK_IMAGE_HEIGHT),j=_t.getParameter(F.UNPACK_SKIP_PIXELS),yt=_t.getParameter(F.UNPACK_SKIP_ROWS),Ct=_t.getParameter(F.UNPACK_SKIP_IMAGES);_t.pixelStorei(F.UNPACK_ROW_LENGTH,Re.width),_t.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Re.height),_t.pixelStorei(F.UNPACK_SKIP_PIXELS,qt),_t.pixelStorei(F.UNPACK_SKIP_ROWS,ee),_t.pixelStorei(F.UNPACK_SKIP_IMAGES,ge);let It=E.isDataArrayTexture||E.isData3DTexture,Qt=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){let pt=Jt.get(E),Kt=Jt.get(z),Bt=Jt.get(pt.__renderTarget),te=Jt.get(Kt.__renderTarget);_t.bindFramebuffer(F.READ_FRAMEBUFFER,Bt.__webglFramebuffer),_t.bindFramebuffer(F.DRAW_FRAMEBUFFER,te.__webglFramebuffer);for(let Lt=0;Lt<Pt;Lt++)It&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Jt.get(E).__webglTexture,Z,ge+Lt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Jt.get(z).__webglTexture,bt,Oe+Lt)),F.blitFramebuffer(qt,ee,qt+Gt,ee+Tt,Ht,me,Ht+Gt,me+Tt,F.DEPTH_BUFFER_BIT,F.NEAREST);_t.bindFramebuffer(F.READ_FRAMEBUFFER,null),_t.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Z!==0||E.isRenderTargetTexture||Jt.has(E)){let pt=Jt.get(E),Kt=Jt.get(z);_t.bindFramebuffer(F.READ_FRAMEBUFFER,U),_t.bindFramebuffer(F.DRAW_FRAMEBUFFER,B);for(let Bt=0;Bt<Pt;Bt++)It?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,pt.__webglTexture,Z,ge+Bt):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,pt.__webglTexture,Z),Qt?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Kt.__webglTexture,bt,Oe+Bt):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Kt.__webglTexture,bt),Z!==0?F.blitFramebuffer(qt,ee,qt+Gt,ee+Tt,Ht,me,Ht+Gt,me+Tt,F.COLOR_BUFFER_BIT,F.NEAREST):Qt?F.copyTexSubImage3D(zt,bt,Ht,me,Oe+Bt,qt,ee,Gt,Tt):F.copyTexSubImage2D(zt,bt,Ht,me,qt,ee,Gt,Tt);_t.bindFramebuffer(F.READ_FRAMEBUFFER,null),_t.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Qt?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(zt,bt,Ht,me,Oe,Gt,Tt,Pt,Pe,Qe,Re.data):z.isCompressedArrayTexture?F.compressedTexSubImage3D(zt,bt,Ht,me,Oe,Re.width,Re.height,Pt,Pe,Re.data):F.texSubImage3D(zt,bt,Ht,me,Oe,Gt,Tt,Pt,Pe,Qe,Re):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,bt,Ht,me,Gt,Tt,Pe,Qe,Re.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,bt,Ht,me,Re.width,Re.height,Pe,Re.data):F.texSubImage2D(F.TEXTURE_2D,bt,Ht,me,Gt,Tt,Pe,Qe,Re);_t.pixelStorei(F.UNPACK_ROW_LENGTH,rn),_t.pixelStorei(F.UNPACK_IMAGE_HEIGHT,L),_t.pixelStorei(F.UNPACK_SKIP_PIXELS,j),_t.pixelStorei(F.UNPACK_SKIP_ROWS,yt),_t.pixelStorei(F.UNPACK_SKIP_IMAGES,Ct),bt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&F.generateMipmap(zt),_t.unbindTexture()},this.initRenderTarget=function(E){Jt.get(E).__webglFramebuffer===void 0&&re.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?re.setTextureCube(E,0):E.isData3DTexture?re.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?re.setTexture2DArray(E,0):re.setTexture2D(E,0),_t.unbindTexture()},this.resetState=function(){H=0,k=0,X=null,_t.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}}});var mr,jh=Be(()=>{mr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`}});var Fn,C_,Qh,R_,Zi,gr=Be(()=>{sn();Fn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},C_=new ps(-1,1,1,-1,0,1),Qh=class extends be{constructor(){super(),this.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ie([0,2,0,0,2,0],2))}},R_=new Qh,Zi=class{constructor(t){this._mesh=new ae(R_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,C_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}});var fc,Ad=Be(()=>{sn();gr();fc=class extends Fn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ae?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Kn.clone(t.uniforms),this.material=new Ae({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Zi(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var Fo,dc,Ed=Be(()=>{gr();Fo=class extends Fn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},dc=class extends Fn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}});var pc,Cd=Be(()=>{sn();jh();Ad();Ed();pc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new rt);this._width=n.width,this._height=n.height,e=new We(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ze}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new fc(mr),this.copyPass.material.blending=Ci,this.timer=new xo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Fo!==void 0&&(o instanceof Fo?n=!0:o instanceof dc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new rt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var mc,Rd=Be(()=>{sn();gr();mc=class extends Fn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ut}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}});var Pd,Id=Be(()=>{sn();Pd={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ut(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`}});var xr,Ld=Be(()=>{sn();gr();jh();Id();xr=class i extends Fn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new rt(t.x,t.y):new rt(256,256),this.clearColor=new Ut(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new We(r,o,{type:Ze,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new We(r,o,{type:Ze,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new We(r,o,{type:Ze,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Pd;this.highPassUniforms=Kn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ae({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new rt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Kn.clone(mr.uniforms),this.blendMaterial=new Ae({uniforms:this.copyUniforms,vertexShader:mr.vertexShader,fragmentShader:mr.fragmentShader,premultipliedAlpha:!0,blending:Nn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ut,this._oldClearAlpha=1,this._basic=new Jn,this._fsQuad=new Zi(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new rt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Ae({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new rt(.5,.5)},direction:{value:new rt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new Ae({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};xr.BlurDirectionX=new rt(1,0);xr.BlurDirectionY=new rt(0,1)});var Oo,Dd=Be(()=>{Oo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`}});var gc,Nd=Be(()=>{sn();gr();Dd();gc=class extends Fn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Kn.clone(Oo.uniforms),this.material=new sr({name:Oo.name,uniforms:this.uniforms,vertexShader:Oo.vertexShader,fragmentShader:Oo.fragmentShader}),this._fsQuad=new Zi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ye.getTransfer(this._outputColorSpace)===Ee&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===vo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===_o?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===yo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===xs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===So?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===bo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Mo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});function Je(i,{vp:t="",v:e="",fp:n="",col:s="",em:r="",key:o=""}={}){return i.onBeforeCompile=a=>{Object.assign(a.uniforms,le),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform float uT,uSneg;
`+t).replace("#include <begin_vertex>",`#include <begin_vertex>
`+e+`
{vec4 q=vec4(transformed,1.);
#ifdef USE_INSTANCING
q=instanceMatrix*q;
#endif
vW=(modelMatrix*q).xyz;}`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;
`+Ji+$i+n).replace("#include <color_fragment>",`#include <color_fragment>
`+s).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+r).replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb=tuman(gl_FragColor.rgb,vW);`)},i.customProgramCacheKey=()=>o+i.type,i}var le,Ji,$i,qe,Ii=Be(()=>{sn();le={uT:{value:0},uNoch:{value:1},uOkna:{value:.4},uSneg:{value:0},uKarta:{value:null},uKarta2:{value:null},uFlud:{value:1},uTum:{value:new O},uTumC:{value:new Ut},uTumS:{value:new Ut},uSol:{value:new O(0,1,0)},uSolC:{value:new Ut},uNebo:{value:new Ut},uGor:{value:new Ut},uZem:{value:new Ut},uPx:{value:1}},Ji=`float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*ns(p);p=p*2.03+7.1;a*=.5;}return s;}
`,$i=`uniform vec3 uTum,uTumC,uTumS,uSol;uniform float uT,uNoch,uOkna,uSneg,uFlud;uniform sampler2D uKarta,uKarta2;
vec3 tuman(vec3 c,vec3 w){vec3 d=w-cameraPosition;float l=length(d);d/=l;float k=1./uTum.z,cy=abs(cameraPosition.y),e=(abs(w.y)-cy)*k;
float g=uTum.y*exp(-cy*k)*(abs(e)<.001?1.:(1.-exp(-e))/e);float f=1.-exp(-l*(uTum.x+g));
return mix(c,mix(uTumC,uTumS,pow(max(dot(d,uSol),0.),6.)),clamp(f,0.,1.));}
vec4 karta(vec2 p){vec2 a=abs(p);return mix(texture2D(uKarta,(p+3600.)/7200.),texture2D(uKarta2,(p+13400.)/26800.),smoothstep(3450.,3590.,max(a.x,a.y)));}
`;qe=(i=>()=>(i=i*16807%2147483647,i/2147483647))(4242)});function eu(i,t,e,n,s,r,o,a){for(let l=0;l<t.length;l++){let c=t[l],u=t[(l+1)%t.length],f=Math.hypot(u[0]-c[0],u[1]-c[1]);if(f<.05)continue;let d=(u[1]-c[1])/f,h=-(u[0]-c[0])/f,p=n-e,_=a&&f>2.4&&p>4,x=_?Math.max(1,Math.round(f/a[0])):0,m=_?Math.max(1,Math.round(p/a[1])):0,v=_?0:.4,S=i.v(c[0],e,c[1],d,0,h,s,0,0,v,r,o);i.v(u[0],e,u[1],d,0,h,s,x,0,v,r,o),i.v(u[0],n,u[1],d,0,h,s,x,m,v,r,o),i.v(c[0],n,c[1],d,0,h,s,0,m,v,r,o),i.i.push(S,S+2,S+1,S,S+3,S+2)}}function Bo(i,t,e,n,s,r,o,a,l,c,u=.5){let f=t.length,d=t.map(r),h=(_,x)=>{let m=s[x],v=t[_],S=d[_];return[S[0]+(v[0]-S[0])*m[0],e+n*m[1],S[1]+(v[1]-S[1])*m[0]]},p=(_,x,m)=>{let v=[x[0]-_[0],x[1]-_[1],x[2]-_[2]],S=[m[0]-_[0],m[1]-_[1],m[2]-_[2]],M=v[2]*S[1]-v[1]*S[2],T=v[0]*S[2]-v[2]*S[0],y=v[1]*S[0]-v[0]*S[1];T=-T;let g=Math.hypot(M,T,y)||1;return[M/g,T/g,y/g]};if(c){let _=i.p.length/3,x=s.length;for(let m=0;m<x;m++)for(let v=0;v<f;v++){let S=h(v,m),M=h((v+1)%f,m),T=h((v+f-1)%f,m),y=Math.min(m,x-2),g=h(v,y),b=h(v,y+1),C=M[0]-T[0],w=M[2]-T[2],R=b[0]-g[0],I=b[1]-g[1],D=b[2]-g[2],U=w*I,B=C*D-w*R,H=-C*I,k=Math.hypot(U,B,H)||1;i.v(...S,U/k,B/k,H/k,o,0,0,u,a,l)}for(let m=0;m<x-1;m++)for(let v=0;v<f;v++){let S=(v+1)%f,M=_+m*f+v,T=_+m*f+S,y=M+f,g=T+f;i.i.push(M,g,T,M,y,g)}}else for(let _=0;_<s.length-1;_++)for(let x=0;x<f;x++){let m=(x+1)%f,v=h(x,_),S=h(m,_),M=h(m,_+1),T=h(x,_+1),y=p(v,S,M);y[1]<0&&(y=y.map(b=>-b));let g=i.v(...v,...y,o,0,0,u,a,l);i.v(...S,...y,o,2,0,u,a,l),i.v(...M,...y,o,2,2,u,a,l),i.v(...T,...y,o,0,2,u,a,l),i.i.push(g,g+2,g+1,g,g+3,g+2)}}function Vd(i,t,e,n){let s=new Map,r=(c,u)=>{let f=Math.floor(c/700)+"_"+Math.floor(u/700),d=s.get(f);return d||s.set(f,d=new ti),d},o=.3,a=new Map;for(let c of i.parts){let[u,f,d,h,p,_,x,m]=c,v=$e(m);if(v.length<3)continue;let[S,M]=I_(v),T=r(S,M),y=Math.round(S/60)+"_"+Math.round(M/60);a.has(y)||a.set(y,qe()),o=a.get(y);let g=u?3+u/10:2.9,b=3+f/10,C=d?Math.max(h/10,d<3?1:.6):0,w=Math.max(g,b-C),R=0;for(let H of v)R=Math.max(R,Math.hypot(H[0]-S,H[1]-M));let I=p?Ud(p):(x?zd:Fd[Math.floor(o*Fd.length)]).clone();p&&I.lerp(ji("#fff"),.08);let D=d===1||d===2,U=_?Ud(_):D?(x?o<.55?Kh:o<.8?Bd:tu:tu).clone():d===3&&x?Kh.clone():Od[Math.floor(o*Od.length)].clone(),B=x?.75:.4;if(w-g>.2&&eu(T,v,g,w,I,o,B,x?R>5?[4.6,6.5]:null:[3.4,4.2]),!d||R<.15)zo(T,[v],w,U.multiplyScalar(.9),o,1,B*.5);else{let H=x&&d<4?.5:1;if(d===1)Bo(T,v,w,b-w,P_,()=>[S,M],U,o,.9,!0,H);else if(d===2)Bo(T,v,w,b-w,kd,()=>[S,M],U,o,.9,!0,H);else if(d===3)Bo(T,v,w,b-w,Gd,()=>[S,M],U,o,.8,!1,H);else{let k=L_(v),X=1e9,G=-1e9,$=1e9,st=-1e9;for(let mt of v){let ut=mt[0]*k[0]+mt[1]*k[1],ht=-mt[0]*k[1]+mt[1]*k[0];X=Math.min(X,ut),G=Math.max(G,ut),$=Math.min($,ht),st=Math.max(st,ht)}let ft=($+st)/2,Vt=(st-$)/2,W=d===4?Vt:0,K=Math.min(X+W,(X+G)/2),at=Math.max(G-W,(X+G)/2);Bo(T,v,w,b-w,Gd,mt=>{let ut=Math.max(K,Math.min(at,mt[0]*k[0]+mt[1]*k[1]));return[ut*k[0]-ft*k[1],ut*k[1]+ft*k[0]]},U,o,.4,!1,1)}}(b>70||b>28&&R<9)&&n.push({x:S,z:M,r:Math.max(1,R*(d?.8:1)),h:b})}let l=i.b.map(c=>{let u=c[4][0],f=1e9,d=1e9,h=-1e9,p=-1e9;for(let _=0;_<u.length;_+=2)f=Math.min(f,u[_]),h=Math.max(h,u[_]),d=Math.min(d,u[_+1]),p=Math.max(p,u[_+1]);return[f/10,d/10,h/10,p/10,c.top]});i.cer.forEach(([c,u,f,d,h],p)=>{let _=l.find(y=>c>y[0]&&c<y[2]&&u>y[1]&&u<y[3]),x=(_?_[4]:3+Math.min(18,d*.7))-1,m=r(c,u),v=qe(),S=Math.max(2,Math.min(7,Math.min(f,d)*.2)),M=p%5<3?Kh:p%5===3?Bd:tu,T=(y,g,b,C)=>{let w=nu(y,g,C);eu(m,w,b-2,b+C*1.7,zd,v,.8,null),Bo(m,nu(y,g,C*1.08),b+C*1.7,C*1.5,kd.map(I=>[I[0]*.88,I[1]]),()=>[y,g],M,v,1,!0,.5);let R=nu(y,g,C*.05+.08,5);eu(m,R,b+C*3.1,b+C*3.9,M,v,1,null)};if(T(c,u,x,S),n.push({x:c,z:u,r:S,h:x+S*3.4}),Math.min(f,d)>19)for(let[y,g]of[[1,1],[1,-1],[-1,1],[-1,-1]]){let b=y*f*.27,C=g*d*.27;T(c+Math.cos(h)*b-Math.sin(h)*C,u+Math.sin(h)*b+Math.cos(h)*C,x,S*.45)}});for(let[c,u]of s){let f=new ae(u.geo(),e),[d,h]=c.split("_").map(Number);f.castShadow=Math.abs(d+.5)<3&&Math.abs(h+.5)<3,f.receiveShadow=!0,t.add(f)}}function Hd(i,t,e){let n=new Int16Array(i),s=n.length/6,r=new _n(1,1,1);r.translate(0,.5,0);let o=r.attributes.normal,a=o.count,l=new Float32Array(a*3),c=new Float32Array(a*2),u=new Float32Array(a*3),f=r.attributes.uv;for(let y=0;y<a;y++){let g=o.getY(y)>.5,b=g?.42:1;l.set([b,b*.97,b],y*3),c.set([f.getX(y),f.getY(y)],y*2),u.set([g?1:0,0,0],y*3)}r.setAttribute("color",new Ge(l,3)),r.setAttribute("aU",new Ge(c,2)),r.setAttribute("aO",new Ge(u,3)),r.deleteAttribute("uv");{let y=[...r.index.array],g=[];for(let b=0;b<y.length;b+=3)o.getY(y[b])>-.5&&g.push(y[b],y[b+1],y[b+2]);r.setIndex(g)}let d=["#c9b79c","#b9a791","#d6c6a8","#a9a39c","#c49a80","#8f9aa3","#cfc9bd","#b98f78"].map(ji),h=new Ne,p=[],_=0,x=new xe,m=new tn,v=new on,S=new O,M=new O,T=y=>[Math.floor(n[y*6]/2/1500),Math.floor(n[y*6+1]/2/1500)];for(;_<s;){let[y,g]=T(_),b=_+1;for(;b<s;){let[w,R]=T(b);if(w!==y||R!==g)break;b++}let C=new wi(r,e,b-_);for(let w=_;w<b;w++){let R=w*6;m.setFromEuler(v.set(0,-n[R+5]/1e4,0)),x.compose(S.set(n[R]/2,3,n[R+1]/2),m,M.set(Math.max(3,n[R+2]/10),Math.max(3,n[R+4]/10),Math.max(3,n[R+3]/10))),C.setMatrixAt(w-_,x),C.setColorAt(w-_,d[(w*7+(w>>3))%d.length])}C.computeBoundingSphere(),h.add(C),p.push({m:C,x:(y+.5)*1500,z:(g+.5)*1500}),_=b}return t.add(h),{pl:p,A:n,n:s}}function Wd(i,t){let e=(n,s,r,o)=>zo(i,[[[n,s],[r,s],[r,o],[n,o]]],2.9,t,0);e(-6500,-26e3,26e3,-13350),e(13350,-13400,26e3,13400),e(-5e3,13350,26e3,26e3)}function Xd(i){let n=.0764179104477612,s=document.createElement("canvas");s.width=s.height=2048;let r=s.getContext("2d",{alpha:!1}),o=u=>(u+13400)*n,a=u=>{for(let f=0;f<u.length;f+=2)f?r.lineTo(o(u[f]),o(u[f+1])):r.moveTo(o(u[f]),o(u[f+1]))};r.fillStyle="#000",r.fillRect(0,0,2048,2048),r.fillStyle="#0f0";for(let u of i.parks)r.beginPath(),a(u),r.closePath(),r.fill();r.globalCompositeOperation="lighter",r.lineCap=r.lineJoin="round";for(let[u,f,d]of i.dor)r.beginPath(),a(d),r.strokeStyle="rgb(46,0,0)",r.lineWidth=Math.max(3,u*2.6*n),r.stroke(),r.strokeStyle="rgb(60,0,170)",r.lineWidth=Math.max(1,u*n),r.stroke();let l=new hs(s);l.flipY=!1,l.anisotropy=4,l.colorSpace=Un,le.uKarta2.value=l;let c=[];for(let[u,f,d]of i.dor){let h=0;for(let p=2;p<d.length;p+=2){let _=d[p-2],x=d[p-1],m=d[p]-_,v=d[p+1]-x,S=Math.hypot(m,v);if(!(S<1)){for(;h<S;h+=u>14?62:88){let M=_+m*h/S,T=x+v*h/S;Math.max(Math.abs(M),Math.abs(T))>3600&&c.push(M,T)}h-=S}}}return c}var ji,Ud,Fd,Od,Kh,Bd,tu,zd,kd,P_,Gd,I_,L_,nu,iu=Be(()=>{sn();Ii();vr();ji=i=>new Ut(i),Ud=i=>new Ut(i),Fd=["#ecdcbc","#e6b765","#dfa88c","#c9d6d8","#e9d3a4","#c98b78","#d7d0c2"].map(ji),Od=["#4f7d6e","#5d6b7d","#48636b","#7b4a42"].map(ji),Kh=ji("#f2b338"),Bd=ji("#3f6fae"),tu=ji("#4d8f7c"),zd=ji("#efe4cd"),kd=[[1,0],[1.16,.1],[1.24,.22],[1.16,.36],[.9,.52],[.55,.67],[.26,.8],[.1,.9],[.03,1]],P_=[0,.17,.34,.5,.64,.77,.88,.96,1].map(i=>[Math.cos(i*Math.PI/2)*.985+.015,Math.sin(i*Math.PI/2)]),Gd=[[1,0],[.01,1]],I_=i=>{let t=0,e=0,n=0;for(let s=0;s<i.length;s++){let r=i[s],o=i[(s+1)%i.length],a=r[0]*o[1]-o[0]*r[1];n+=a,t+=(r[0]+o[0])*a,e+=(r[1]+o[1])*a}return Math.abs(n)<.01?[i[0][0],i[0][1]]:[t/3/n,e/3/n]};L_=i=>{let t=0,e=[1,0];for(let n=0;n<i.length;n++){let s=i[n],r=i[(n+1)%i.length],o=Math.hypot(r[0]-s[0],r[1]-s[1]);o>t&&(t=o,e=[(r[0]-s[0])/o,(r[1]-s[1])/o])}return e},nu=(i,t,e,n=16)=>Array.from({length:n},(s,r)=>{let o=-r/n*Math.PI*2;return[i+Math.cos(o)*e,t+Math.sin(o)*e]})});function zo(i,t,e,n,s,r=1,o=0){let a=t.map(f=>f.map(d=>new rt(d[0],d[1]))),l=bi.triangulateShape(a[0],a.slice(1)),c=a.flat(),u=i.p.length/3;for(let f of c)i.v(f.x,e,f.y,0,1,0,n,0,0,r,s,o);for(let[f,d,h]of l){let p=c[f],_=c[d],x=c[h];(_.x-p.x)*(x.y-p.y)-(_.y-p.y)*(x.x-p.x)>0?i.i.push(u+f,u+h,u+d):i.i.push(u+f,u+d,u+h)}}function ko(i,t,e,n,s,r,o,a,l,c){let u=Math.max(1,Math.round((n-1)/3.9)),f=e+n;for(let p of t)for(let _=0;_<p.length;_++){let x=p[_],m=p[(_+1)%p.length],v=Math.hypot(m[0]-x[0],m[1]-x[1]);if(v<.2)continue;let S=(m[1]-x[1])/v,M=-(m[0]-x[0])/v,T=v<2.2?0:Math.max(1,Math.round(v/3.2)),y=i.v(x[0],e,x[1],S,0,M,r,0,0,T?0:.4,a,l);i.v(m[0],e,m[1],S,0,M,r,T,0,T?0:.4,a,l),i.v(m[0],f,m[1],S,0,M,r,T,u,T?0:.4,a,l),i.v(x[0],f,x[1],S,0,M,r,0,u,T?0:.4,a,l),i.i.push(y,y+2,y+1,y,y+3,y+2)}let d=t,h=f;return s>0&&(d=t.map(p=>N_(p,s)),h=f+s*.62,t.forEach((p,_)=>{let x=d[_];for(let m=0;m<p.length;m++){let v=(m+1)%p.length,S=p[m],M=p[v],T=x[m],y=x[v],g=Math.hypot(M[0]-S[0],M[1]-S[1]);if(g<.2)continue;let b=(M[1]-S[1])/g*.53,C=-(M[0]-S[0])/g*.53,w=.85,R=i.v(S[0],f,S[1],b,w,C,o,0,0,1,a,l);if(i.v(M[0],f,M[1],b,w,C,o,g,0,1,a,l),i.v(y[0],h,y[1],b,w,C,o,g,s,1,a,l),i.v(T[0],h,T[1],b,w,C,o,0,s,1,a,l),i.i.push(R,R+2,R+1,R,R+3,R+2),c)for(let I=7;I<g-5;I+=9+qe()*14)qe()<.75&&c.push([T[0]+(y[0]-T[0])*I/g,h,T[1]+(y[1]-T[1])*I/g,Math.atan2(-(M[1]-S[1]),M[0]-S[0])])}})),zo(i,d,h,o,a,1,l),h}function Zd(i,t,e){let n=su(),s=new Map,r=[];for(let U of i.b){let B=U[4].map($e),H=B[0][0],k=U[0],X=k?500:1500,G=(k?"c":"o")+Math.floor(H[0]/X)+"_"+Math.floor(H[1]/X),$=s.get(G);$||s.set(G,$=new ti);let st=qe(),ft=(D_[U[3]]||qd[Math.floor(qe()*qd.length)]).clone();k||ft.lerp(Qi("#a99c96"),.35),U.top=ko($,B,3,U[1]/10,U[2]/10,ft,Yd[Math.floor(qe()*Yd.length)],st,U[3]===1?1:U[3]===4?.62:U[3]?.8:0,k?r:null)}for(let[U,B]of s){let H=new ae(B.geo(),n);U[0]==="c"&&(H.castShadow=!0),H.receiveShadow=U[0]==="c",t.add(H)}let o=Je(new Ei({color:"#a8644c"}),{key:"trub",vp:"varying vec3 vNw;",v:"vNw=normal;",fp:"varying vec3 vNw;",col:"diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95),uSneg*step(.5,vNw.y));"}),a=new wi(new _n(1.7,3,.9),o,r.length),l=new xe,c=new tn,u=new on;r.forEach((U,B)=>{c.setFromEuler(u.set(0,U[3],0));let H=.8+qe()*.6;l.compose(new O(U[0],U[1]+.6,U[2]),c,new O(H,H,1)),a.setMatrixAt(B,l)}),a.castShadow=!0,t.add(a);let f=new ti,d=new ti,h=Qi("#6d6a72"),p=Qi("#b08a84");for(let U of i.land){let B=U.map($e);zo(f,B,3,h,0);for(let H of B)for(let k=0;k<H.length;k++){let X=H[k],G=H[(k+1)%H.length],$=Math.hypot(G[0]-X[0],G[1]-X[1]);if($<.05||Math.abs(X[0])>5e3||Math.abs(X[1])>5e3)continue;let st=(G[1]-X[1])/$,ft=-(G[0]-X[0])/$,Vt=d.v(X[0],-1,X[1],st,0,ft,p,0,0,.4,0,0);if(d.v(G[0],-1,G[1],st,0,ft,p,$,0,.4,0,0),d.v(G[0],4,G[1],st,0,ft,p,$,5,.4,0,0),d.v(X[0],4,X[1],st,0,ft,p,0,5,.4,0,0),d.i.push(Vt,Vt+2,Vt+1,Vt,Vt+3,Vt+2),Math.abs(X[0])<1900&&Math.abs(X[1])<1900){let K=[X[0]-st*.7,X[1]-ft*.7],at=[G[0]-st*.7,G[1]-ft*.7],mt=d.v(X[0],4,X[1],0,1,0,p,0,0,1,0,0);d.v(G[0],4,G[1],0,1,0,p,$,0,1,0,0),d.v(at[0],4,at[1],0,1,0,p,$,1,1,0,0),d.v(K[0],4,K[1],0,1,0,p,0,1,1,0,0),d.i.push(mt,mt+2,mt+1,mt,mt+3,mt+2);let ut=d.v(K[0],3,K[1],-st,0,-ft,p,0,0,.4,0,0);d.v(at[0],3,at[1],-st,0,-ft,p,$,0,.4,0,0),d.v(at[0],4,at[1],-st,0,-ft,p,$,1,.4,0,0),d.v(K[0],4,K[1],-st,0,-ft,p,0,1,.4,0,0),d.i.push(ut,ut+1,ut+2,ut,ut+2,ut+3)}}}let _=Je(new Ei({vertexColors:!0}),{key:"zem",col:`vec4 K=karta(vW.xz);float d_=smoothstep(900.,60.,distance(vW,cameraPosition)),n_=ns(vW.xz*.5)*.5+ns(vW.xz*.06)*.5;
 vec2 b_=abs(fract(vW.xz*.45+vec2(0.,.5*step(.5,fract(vW.x*.225))))-.5);diffuseColor.rgb*=.8+.35*n_-.12*smoothstep(.44,.5,max(b_.x,b_.y))*d_*d_;
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.105,.11,.14)*(.8+.4*n_),smoothstep(.2,.7,K.b));
 diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.10,.23,.08),vec3(.22,.36,.10),n_),smoothstep(.3,.7,K.g));
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.88,.93,1.)*(.86+.16*n_),uSneg*(1.-.62*smoothstep(.3,.8,K.b)*(.6+.5*n_)));
 vec3 svet=(diffuseColor.rgb+.035)*(vec3(1.,.56,.24)*pow(K.r,1.1)*3.1+vec3(.15,.11,.17))*uNoch;`,em:"totalEmissiveRadiance+=svet;"});Wd(f,h);let x=new ae(f.geo(),_);x.receiveShadow=!0,t.add(x);let m=new ae(d.geo(),n);t.add(m);let v=e.karta,S=document.createElement("canvas");S.width=S.height=v;let M=S.getContext("2d",{alpha:!1}),T=v/7200,y=U=>(U+3600)*T;M.fillStyle="#000",M.fillRect(0,0,v,v),M.globalCompositeOperation="lighter",M.fillStyle="#0f0";for(let U of i.parks){M.beginPath();for(let B of U.map($e))B.forEach((H,k)=>k?M.lineTo(y(H[0]),y(H[1])):M.moveTo(y(H[0]),y(H[1]))),M.closePath();M.fill("evenodd")}M.beginPath(),_r.forEach((U,B)=>B?M.lineTo(y(U[0]),y(U[1])):M.moveTo(y(U[0]),y(U[1]))),M.closePath(),M.fill(),M.globalCompositeOperation="source-over",M.strokeStyle="#00f",M.lineCap=M.lineJoin="round";let g=[],b=[];for(let U of i.roads){let B=$e(U[2]);M.lineWidth=Math.max(1.2,U[0]*T),M.beginPath(),B.forEach((H,k)=>k?M.lineTo(y(H[0]),y(H[1])):M.moveTo(y(H[0]),y(H[1]))),M.stroke();for(let H=1;H<B.length;H++){let k=B[H-1],X=B[H],G=Math.hypot(X[0]-k[0],X[1]-k[1]);if(G<8)continue;let $=(X[0]-k[0])/G,st=(X[1]-k[1])/G,ft=(k[0]+X[0])/2,Vt=(k[1]+X[1])/2,W=Math.abs(ft)<1800&&Math.abs(Vt)<1800;if(!U[1]){let K=W?27:46,at=1;for(let mt=K*.4;mt<G;mt+=K)at=-at,g.push(k[0]+$*mt-st*at*(U[0]/2+1),k[1]+st*mt+$*at*(U[0]/2+1))}if(U[0]>=10&&G>45){for(let K=0;K<G;K+=W?34:60)if(qe()<.7){let at=qe()<.5?1:-1;b.push([at>0?k:X,at>0?X:k,qe(),U[0]*.22])}}}}M.globalCompositeOperation="lighter";let C=document.createElement("canvas"),w=Math.ceil(27*T);C.width=C.height=w*2;let R=C.getContext("2d"),I=R.createRadialGradient(w,w,0,w,w,w);I.addColorStop(0,"rgba(255,0,0,.72)"),I.addColorStop(.3,"rgba(255,0,0,.36)"),I.addColorStop(.62,"rgba(255,0,0,.1)"),I.addColorStop(1,"rgba(255,0,0,0)"),R.fillStyle=I,R.fillRect(0,0,w*2,w*2);for(let U=0;U<g.length;U+=2)M.drawImage(C,y(g[U])-w,y(g[U+1])-w);let D=new hs(S);return D.flipY=!1,D.anisotropy=8,D.colorSpace=Un,le.uKarta.value=D,{fon:g,mash:b,MD:n,dorogi:i.roads}}function Jd(i,t){let e=t.length,n=[],s=[],r=[];for(let[l,c,u,f]of t)for(let d of[-.75,.75])n.push(l[0],l[1],c[0],c[1]),s.push(u,f,d);let o=new be;o.setAttribute("position",new ie(new Float32Array(e*6),3)),o.setAttribute("aA",new ie(n,4)),o.setAttribute("aB",new ie(s,3));let a=new $n(o,new Ae({uniforms:le,transparent:!0,depthWrite:!1,blending:Nn,vertexShader:xc+"attribute vec4 aA;attribute vec3 aB;uniform float uT,uNoch;varying vec3 vW;void main(){vec2 d=aA.zw-aA.xy;float l=length(d);d/=l;float t=fract(aB.x+uT*(8.+4.*aB.x)/l);vec2 q=aA.xy+d*t*l+vec2(-d.y,d.x)*(aB.y+aB.z);vec3 P=vec3(q.x,3.9,q.y);vW=P;vec3 c=normalize(cameraPosition-P);float f=dot(c.xz,d);vC=mix(vec3(1.,.08,.04),vec3(1.,.9,.7),smoothstep(-.1,.1,f));vec4 v=viewMatrix*vec4(P,1.);gl_Position=projectionMatrix*v;float s=2.2*uPx/-v.z;gl_PointSize=clamp(s,1.4,40.);vA=min(1.,s/1.4)*uNoch*smoothstep(0.,.08,t)*smoothstep(1.,.92,t);}",fragmentShader:xc+"varying vec3 vW;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vC*(exp(-d*d*14.)*2.2+exp(-d*d*4.)*.3)*vA*exp(-distance(vW,cameraPosition)*.0009),1.);}"}));a.frustumCulled=!1,i.add(a)}var Qi,qd,Yd,D_,_r,ti,N_,$e,su,xc,Go,vr=Be(()=>{sn();Ii();iu();Qi=i=>new Ut(i),qd=["#e8b04f","#f0cf83","#e08f78","#d8705a","#9fc09a","#86b3cc","#f1e6cf","#e3a25c","#c9bfae","#eab7a0","#7fa8a0"].map(Qi),Yd=["#3f7a68","#96483a","#5d6b7d","#7b3f3a","#48636b"].map(Qi),D_={1:Qi("#5fae9a"),2:Qi("#f0c65c"),3:Qi("#efd9a6")},_r=[[246,112],[284,150],[280,182],[160,268],[66,340],[-84,456],[-128,404],[-60,330],[40,250],[150,165]],ti=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[],this.o=[],this.i=[]}v(t,e,n,s,r,o,a,l,c,u,f,d){return this.p.push(t,e,n),this.n.push(s,r,o),this.c.push(a.r,a.g,a.b),this.u.push(l,c),this.o.push(u,f,d),this.p.length/3-1}geo(){let t=new be,e=(n,s,r)=>t.setAttribute(n,new ie(s,r));return e("position",this.p,3),e("normal",this.n,3),e("color",this.c,3),e("aU",this.u,2),e("aO",this.o,3),t.setIndex(this.i),t.computeBoundingSphere(),t}},N_=(i,t)=>i.map((e,n)=>{let s=i[(n+i.length-1)%i.length],r=i[(n+1)%i.length],o=e[0]-s[0],a=e[1]-s[1],l=r[0]-e[0],c=r[1]-e[1],u=Math.hypot(o,a)||1,f=Math.hypot(l,c)||1;o/=u,a/=u,l/=f,c/=f;let d=1+a*c+o*l;return[e[0]+(-a-c)/d*t,e[1]+(o+l)/d*t]}),$e=i=>{let t=[];for(let e=0;e<i.length;e+=2)t.push([i[e]/10,i[e+1]/10]);return t};su=()=>Je(new Ei({vertexColors:!0}),{key:"dom",vp:"attribute vec2 aU;attribute vec3 aO;varying vec2 vU;varying vec3 vO,vNw;",v:`vU=aU;vO=aO;vNw=normal;
#ifdef USE_INSTANCING
{vec3 a_=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));vNw=normalize(mat3(instanceMatrix)*(normal/a_/a_));vU=aU*max(vec2(1.),floor(vec2(abs(normal.x)>.5?a_.z:a_.x,a_.y)/vec2(3.4,3.3)+.5));vO.y=fract(dot(instanceMatrix[3].xz,vec2(.0137,.0291)));vO.x=abs(normal.y)>.5?1.:0.;}
#endif`,fp:"varying vec2 vU;varying vec3 vO,vNw;float bx(vec2 f,vec2 h,vec2 a){vec2 d=smoothstep(h+a,h-a,abs(f));return d.x*d.y;}",col:`vec3 svet=vec3(0.);{float sd=floor(vO.y*2048.+.5)/2048.;
if(vO.x<.2){vec2 c=floor(vU),f=fract(vU)-vec2(.5,.47),aa=fwidth(vU)*.7+.004;float far=smoothstep(.12,.42,max(aa.x,aa.y));float g=step(vU.y,1.);
 vec2 hs=g>.5?vec2(.25,.34):vec2(.19,.29);float wn=bx(f,hs,aa),fr=bx(f,hs+vec2(.075,.055),aa)-wn;
 float bar=max(smoothstep(.03+aa.x,.0,abs(f.x)),smoothstep(.02+aa.y,.0,abs(f.y-.08)))*(1.-far);
 float h=h21(c+sd*vec2(37.,91.)),h2=h21(c*1.7+sd*vec2(11.,53.)),dol=uOkna*(.55+.9*fract(sd*7.31))*(g>.5?1.5:1.);
 float lit=step(h,dol);vec3 wc=h2<.62?vec3(1.,.56,.2):h2<.86?vec3(1.,.74,.42):h2<.94?vec3(1.,.42,.3):vec3(.55,.75,1.);
 float grad=.55+.75*smoothstep(-.3,.3,f.y)*(.7+.6*h2);
 diffuseColor.rgb*=.93+.14*ns(vW.xz*.15+vW.y*.2);
 diffuseColor.rgb*=1.-.13*g*(step(.86,fract(vU.y*4.))+.5)*(1.-far);
 float karn=smoothstep(.17,.15,abs(fract(vU.y+.02)-.02))*step(.5,vU.y)*(1.-far)*.5;
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.9,.84),max(fr*.85*(1.-far*.5),karn));
 vec3 st=mix(vec3(.05,.07,.12),vec3(.35,.45,.6),(1.-uNoch)*(.3+.5*h2));
 diffuseColor.rgb=mix(diffuseColor.rgb,st,wn*(1.-.75*bar));
 vec3 near_=wc*lit*wn*(1.-.8*bar)*grad*2.3,avg=vec3(1.,.6,.28)*dol*.2*2.;
 svet+=mix(near_,avg,far*.6)*(.12+.88*uNoch);
}else if(vO.x<.6){diffuseColor.rgb*=.93+.1*ns(vW.xz*.3+vW.y*.4);}
else{float sh=smoothstep(.9,1.,sin(vU.x*3.1))*.25*smoothstep(260.,60.,distance(vW,cameraPosition));diffuseColor.rgb*=(.85+.3*ns(vW.xz*.12))*(1.-sh);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.96,1.),uSneg*smoothstep(.3,.75,vNw.y)*(.82+.18*ns(vW.xz*.4)));}
 float L=karta(vW.xz+vNw.xz*4.).r;
 svet+=diffuseColor.rgb*vec3(1.,.55,.22)*L*uNoch*2.6*exp(-max(vW.y-3.,0.)/6.5)*(vO.x<.6?1.:.25);
 svet+=diffuseColor.rgb*vec3(1.,.66,.34)*vO.z*uFlud*(vO.x<.6?1.:.12)*(.5+.9*exp(-max(vW.y-3.,0.)/9.));}`,em:"totalEmissiveRadiance+=svet;"});xc="uniform float uPx;varying vec3 vC;varying float vA;",Go=(i,t,e,n,s=0)=>{let r=new be;r.setAttribute("position",new ie(t,3)),r.setAttribute("color",new ie(e,3));let o=new Ae({uniforms:{...le,uR:{value:n},uM:{value:s}},transparent:!0,depthWrite:!1,blending:Nn,vertexShader:xc+"attribute vec3 color;uniform float uR,uM,uT,uNoch;varying vec3 vW;void main(){vC=color;vec4 v=viewMatrix*modelMatrix*vec4(position,1.);vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*v;float s=uR*uPx/-v.z;gl_PointSize=clamp(s,1.6*step(.01,uNoch),90.);vA=min(1.,s/1.6)*uNoch;if(uM>0.)vA*=.35+.65*sin(uT*2.+dot(position,vec3(3.1,7.7,5.3)))*.5+.5;}",fragmentShader:xc+Ji+$i.replace("uniform float uT,uNoch","uniform float uT,uNoch")+"varying vec3 vW;void main(){float d=length(gl_PointCoord-.5)*2.;float a=exp(-d*d*22.)*2.6+exp(-d*d*4.)*.35;a*=smoothstep(1.,.7,d);float l=distance(vW,cameraPosition);gl_FragColor=vec4(vC*a*vA*exp(-l*(uTum.x*.8)),1.);}"}),a=new $n(r,o);return i.add(a),a}});function jd(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new be;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){let f=i[u],d=0,h=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p]),h++}if(h!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(e){let u=0,f=[];for(let d=0;d<i.length;++d){let h=i[d].index;for(let p=0;p<h.count;++p)f.push(h.getX(p)+u);u+=i[d].attributes.position.count}l.setIndex(f)}for(let u in r){let f=$d(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<f;++d){let h=[];for(let _=0;_<o[u].length;++_)h.push(o[u][_][d]);let p=$d(h);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function $d(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?Mn:u.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new Ge(o,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let f=l/e;for(let d=0,h=u.count;d<h;d++)for(let p=0;p<e;p++){let _=u.getComponent(d,p);a.setComponent(d+f,p,_)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}var U_,wS,Qd=Be(()=>{sn();U_=new Float64Array(1),wS=new Int32Array(U_.buffer)});function F_(){let i=(e,n,s,r="")=>Je(new cn({vertexColors:!0,...n}),{key:e,vp:Kd,v:"vNw=normalize(mat3(modelMatrix)*normal);",fp:Kd,col:`diffuseColor.rgb*=.9+.18*ns(vW.xz*.5+vW.y*.7);${r}diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.94,.97,1.),uSneg*smoothstep(.45,.8,vNw.y)*.85);`,em:s}),t="float vv_=.55+.45*dot(vNw,normalize(vec3(.5,-.35,.75)));";return{kamen:i("kamen",{roughness:.85,metalness:0},t+"totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.70,.40)*uFlud*(.42+1.35*vv_*vv_)*(.75+.5*exp(-max(vW.y-6.,0.)/22.));"),zoloto:i("zoloto",{roughness:.27,metalness:1},t+"totalEmissiveRadiance+=vec3(1.,.60,.14)*uFlud*(.10+.75*pow(vv_,3.));"),most:i("most",{roughness:.7,metalness:.1},"totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.62,.3)*uFlud*(vNw.y>.6?.55:.38);"),svet:Je(new Jn({vertexColors:!0}),{key:"svet",col:"diffuseColor.rgb*=.25+2.2*uNoch;"})}}function tp(i,t,e){i.parts=i.parts.filter(l=>{let c=l[7][0]/10-1716,u=l[7][1]/10+1836;return Math.hypot(c,u)>62});let n=F_(),s=su(),r=(l,c,u,f,d=3)=>{let h=new Ne,p=new Hn;return h.position.set(l,d,c),h.rotation.y=u,f(p,h),p.mesh(n,h),t.add(h),h},o=(l,c,u,f,d,h,p,_)=>{let x=Math.cos(u),m=Math.sin(u);e.push({x:l+f*x+d*m,z:c-f*m+d*x,w:h,d:p,ry:u,h:_})},a=(l,c,u,f)=>e.push({x:l,z:c,r:u,h:f});{r(-48,547,.635,f=>{let d="#cfc4b4",h="#bdb0a2",p="#a25a49",_="#5d7a6a";f.box("kamen",h,0,0,0,96,2,60),f.box("kamen",h,0,0,0,50,2,84),f.box("kamen",d,0,2,0,68,24,46),f.box("kamen",d,0,2,0,38,24,56),f.box("kamen","#ded3c2",0,24.5,0,70,2.2,48),f.box("kamen","#ded3c2",0,24.5,0,40,2.2,58),f.box("kamen",d,0,26.7,0,64,5,42),f.box("kamen","#ded3c2",0,31,0,65,1,43);for(let x of[-1,1])for(let m=-30;m<=30;m+=6)Math.abs(m)>19&&(f.box("kamen","#e2d8c8",m,2,x*23.2,1.6,22,.8),Math.abs(m)<30&&f.box("kamen","#4b4038",m+3*Math.sign(m)-(Math.abs(m)>26?6*Math.sign(m):0),8,x*23.1,2.4,8,.5));for(let x of[-1,1]){for(let m=0;m<8;m++)f.kol("kamen",p,-17.5+m*5,2,x*38.5,1.05,18);for(let m of[0,1.5,5.5,7])f.kol("kamen",p,-17.5+m*5,2,x*33,1.05,18);f.box("kamen","#ded3c2",0,20,x*34.5,40,4,12),f.front("kamen","#cbbfae",0,24,x*34.5,41,8.5,12.6),f.box("zoloto","#c79a4e",0,25.6,x*40.9,16,2.2,.4);for(let m of[-19,0,19])f.box("kamen","#6d5b49",m,24+(m?0:8),x*40,1.1,4,1.1)}for(let x of[-1,1]){for(let m=0;m<8;m++)f.kol("kamen",p,x*44,2,-17.5+m*5,1.05,18);f.box("kamen","#ded3c2",x*40,20,0,12,4,40),f.front("kamen","#cbbfae",x*40,24,0,41,8.5,12.6,Math.PI/2)}f.box("kamen",d,0,31,0,31,5,31),f.cyl("kamen",h,0,36,0,15.6,15.6,3,48),f.cyl("kamen",d,0,39,0,10.6,10.6,14,48);for(let x=0;x<24;x++){let m=x/24*Math.PI*2;f.kol("kamen",p,Math.cos(m)*13.7,39,Math.sin(m)*13.7,.72,12.4,9),x%2&&f.box("svet","#ffb45e",Math.cos(m)*10.7,41.5,Math.sin(m)*10.7,.5,7,2,-m)}f.cyl("kamen","#e6dccb",0,51.4,0,15,15.3,2.4,48),f.cyl("kamen","#e6dccb",0,53.8,0,15,15,.5,48);for(let x=0;x<24;x++){let m=(x+.5)/24*Math.PI*2;f.box("kamen","#6b5a48",Math.cos(m)*14.4,54.2,Math.sin(m)*14.4,.8,2.7,.8)}f.cyl("kamen",d,0,53,0,11.4,11.4,11,48);for(let x=0;x<12;x++){let m=x/12*Math.PI*2;f.box("svet","#ff9f4a",Math.cos(m)*11.2,56,Math.sin(m)*11.2,.8,5.5,2.2,-m),f.box("kamen","#e6dccb",Math.cos(m+.26)*11.5,54,Math.sin(m+.26)*11.5,.8,9.5,1.4,-m-.26)}f.cyl("kamen","#e6dccb",0,63.4,0,12.6,12.9,1.6,48),f.lat("zoloto","#ffc24d",0,65,0,Ms(12.6,16.6,16),48);for(let x=0;x<24;x++){let m=x/24*Math.PI*2;for(let v=0;v<7;v++){let S=v/8*Math.PI/2,M=(v+1)/8*Math.PI/2,T=yr(Math.cos(m)*12.7*Math.cos(S),65+16.7*Math.sin(S),Math.sin(m)*12.7*Math.cos(S)),y=yr(Math.cos(m)*12.7*Math.cos(M),65+16.7*Math.sin(M),Math.sin(m)*12.7*Math.cos(M)),g=new Xe(.2,.2,T.distanceTo(y),4);g.applyQuaternion(new tn().setFromUnitVectors(yr(0,1,0),y.clone().sub(T).normalize()));let b=T.add(y).multiplyScalar(.5);f.add("zoloto",g,"#ffe09a",b.x,b.y,b.z)}}f.cyl("zoloto","#ffd27a",0,81,0,3.6,3.6,1.2,16),f.cyl("kamen","#efe4d0",0,82,0,2.2,2.2,7,12);for(let x=0;x<8;x++){let m=x/8*Math.PI*2;f.kol("kamen","#efe4d0",Math.cos(m)*3,82,Math.sin(m)*3,.32,7,6)}f.cyl("zoloto","#ffd27a",0,89,0,3.6,3.4,.8,16),f.lat("zoloto","#ffc24d",0,89.8,0,Ms(3,4,6),16),f.add("zoloto",new yn(.9,10,8),"#ffd27a",0,94.4,0),Ki(f,0,95,0,1.1);for(let x of[-1,1])for(let m of[-1,1]){let v=x*25.5,S=m*15.5;f.box("kamen",d,v,31,S,9.6,3,9.6),f.cyl("kamen",d,v,34,S,2.6,2.6,9,12);for(let M=0;M<8;M++){let T=(M+.5)/8*Math.PI*2;f.kol("kamen",p,v+Math.cos(T)*4,34,S+Math.sin(T)*4,.45,8.4,7)}f.cyl("kamen","#ded3c2",v,42.4,S,4.9,5,1.4,20),f.lat("zoloto","#ffc24d",v,43.8,S,Ms(4.3,5.4,8),20),f.cyl("zoloto","#ffd27a",v,49,S,.8,.5,1.8,8),Ki(f,v,50.5,S,.6),f.box("svet","#ffb45e",v,36,S,3.8,4.5,3.8)}}),o(-48,547,.635,0,0,98,48,38),o(-48,547,.635,0,0,44,88,38),o(-48,547,.635,0,0,34,34,42),a(-48,547,17,60),a(-48,547,13.5,84),a(-48,547,5,105);for(let f of[-1,1])for(let d of[-1,1])o(-48,547,.635,f*25.5,d*15.5,11,11,55)}{let l=new ti;for(let h of i.spec.\u0410\u0434\u043C\u0438\u0440\u0430\u043B\u0442\u0435\u0439\u0441\u0442\u0432\u043E||[])ko(l,h.map($e),3,15,4,Ss("#f2bf4a"),Ss("#54786c"),.3,.95);let c=new ae(l.geo(),s);c.castShadow=c.receiveShadow=!0,t.add(c);let u=93,f=172,d=.652;r(u,f,d,h=>{let p="#f0b73f",_="#fff3dc";h.box("kamen",p,0,0,0,27,25,25),h.box("kamen",_,0,24,0,28.5,1.8,26.5),h.box("kamen",_,0,17.5,0,28,1,26);for(let x of[-1,1]){h.box("kamen","#3a2a24",0,0,x*12.4,7,8,.8),h.add("kamen",new Xe(3.5,3.5,.8,24),"#3a2a24",0,8,x*12.4,0,Math.PI/2);for(let m of[-9.5,9.5])h.box("kamen",_,m,3,x*12.7,4.4,7,1.2)}h.box("kamen",p,0,25.8,0,12,12,12);for(let x=0;x<7;x++){let m=-8+x*16/6;for(let v of[-1,1])h.kol("kamen",_,m,25.8,v*8,.62,10.6,8),x&&x<6&&h.kol("kamen",_,v*8,25.8,m,.62,10.6,8)}h.box("kamen",_,0,36.4,0,18.4,1.8,18.4);for(let x=0;x<7;x++){let m=-8+x*16/6;for(let v of[-1,1])h.box("kamen","#e7dcc4",m,38.2,v*8.2,.8,2.6,.8),h.box("kamen","#e7dcc4",v*8.2,38.2,m,.8,2.6,.8)}h.box("kamen",p,0,38,0,10,4.6,10),h.lat("zoloto","#ffc24d",0,42.4,0,[[6.2,0],[6,1.4],[5,3],[3.6,4.2],[3.1,4.8]],8),h.cyl("kamen",_,0,47,0,2.9,2.9,3.4,8),h.cyl("zoloto","#ffc24d",0,50.2,0,2.7,.16,19.5,8),h.add("zoloto",new yn(.7,10,8),"#ffd27a",0,68,0)});for(let h of i.spec.\u0410\u0434\u043C\u0438\u0440\u0430\u043B\u0442\u0435\u0439\u0441\u0442\u0432\u043E||[])e.push({p:h.map($e),h:22});o(u,f,d,0,0,29,27,31),o(u,f,d,0,0,20,20,45),a(u,f,7,52),a(u,f,3,73)}{let l=new ti;for(let h of i.spec["\u041F\u0435\u0442\u0440\u043E\u043F\u0430\u0432\u043B\u043E\u0432\u0441\u043A\u0430\u044F \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u044C"]||[]){let p=h.map($e);ko(l,p,2,10,0,Ss("#b5654e"),Ss("#8f7a72"),.02,.55),e.push({p,h:13})}l.o.forEach((h,p)=>{p%3===0&&l.o[p]===0&&(l.o[p]=.4)});let c=new ae(l.geo(),s);c.castShadow=!0,t.add(c);let u=528,f=-1246,d=.447;r(u,f,d,h=>{let p="#efb85a",_="#fff0d6",x="#c98d76";h.box("kamen",p,4,0,0,56,18,27),h.box("kamen",_,4,17.5,0,57.5,1.4,28.5),h.front("kamen","#5c7a73",4,18.9,0,29,6,56,Math.PI/2);for(let v of[-1,1])for(let S=-20;S<=28;S+=6)h.box("svet","#ffae56",S,5,v*13.4,2.2,7,.5),h.box("kamen",_,S+3,0,v*13.6,1,17.5,.7);h.cyl("kamen",x,20,22,0,4.6,4.6,10,16),h.cyl("kamen",_,20,32,0,5.4,5.4,1,16),h.lat("kamen","#51756b",20,33,0,Ms(5,5.6,8),16),h.cyl("kamen",_,20,38,0,1.5,1.5,3.4,8),h.lat("zoloto","#ffc24d",20,41.4,0,ru(1.8,4),12),Ki(h,20,45,0,.6);let m=-27;h.box("kamen",p,m,0,0,12,24,24),h.box("kamen",_,m,23,0,13.4,1.4,25),h.box("kamen",x,m,24,0,11.6,11,14),h.box("kamen",_,m,35,0,13,1.4,15.4),h.box("kamen",p,m,36.4,0,10,11,10),h.box("kamen",_,m,47,0,11.6,1.5,11.6),h.box("kamen",x,m,48.5,0,8,8,8),h.box("kamen",_,m,56.5,0,9.2,1.2,9.2);for(let[v,S]of[[28,5.9],[39,5.1],[50,4.1]])for(let[M,T]of[[1,0],[-1,0],[0,1],[0,-1]])h.box("svet","#ffb45e",m+M*S,v,T*(v<30?7.1:S),M?.4:2.6,5,M?2.6:.4);h.lat("zoloto","#ffc24d",m,57.7,0,[[4.6,0],[4.4,2],[3.4,4.4],[2.6,6]],8),h.cyl("kamen",_,m,63.5,0,2.4,2.4,6,8),h.lat("zoloto","#ffc24d",m,69.5,0,[[2.9,0],[2.7,1.8],[1.9,4],[1.7,6]],8),h.cyl("zoloto","#ffc24d",m,75,0,1.75,.16,39,8),h.add("zoloto",new yn(.9,10,8),"#ffd27a",m,114.4,0),Ki(h,m,115,0,1.3),h.box("zoloto","#ffd27a",m+1.3,115.4,0,3,1.3,.4,0,0,.5)}),o(u,f,d,4,0,60,31,29),o(u,f,d,20,0,11,11,50),o(u,f,d,-27,0,15,26,40),o(u,f,d,-27,0,12,12,65),o(u,f,d,-27,0,6,6,120)}for(let[l,c]of[[-6,-457],[-110,-632]])r(l,c,.55,u=>{let f="#c4543a";u.cyl("kamen","#b7aca2",0,0,0,8,7.6,2,24),u.box("kamen","#c3b8ae",0,2,0,8,3.6,8),u.cyl("kamen",f,0,5.6,0,2.15,1.8,21,20),u.cyl("kamen","#e2c9b4",0,26.4,0,2.9,2.9,1,20),u.cyl("kamen",f,0,27.4,0,1.5,1.7,2.2,16),u.lat("kamen","#5b4a42",0,29.6,0,[[1,0],[2.5,1.3],[2.7,1.8]],16);for(let d=0;d<4;d++)for(let h of[-1,1]){let p=d%2?Math.PI/2:0,_=new Qr(.95,3.6,4);u.add("kamen",_,"#3f6f6a",d%2?0:h*3.2,9.5+d*4.4,d%2?h*3.2:0,p,0,-h*(d%2,1)*1.25)}}),a(l,c,9,10),a(l,c,4.5,37);{let u=.539+Math.PI/2,f=.539;r(-134,-500,f,d=>{let h="#a89b8c";d.box("kamen","#8f857c",0,0,0,104,3.5,80),d.box("kamen",h,0,3.5,0,78,17,52);for(let p=0;p<14;p++)for(let _ of[-1,1])d.kol("kamen","#b9ab98",-45.5+p*7,3.5,_*33,1.05,12.5);for(let p=1;p<10;p++)for(let _ of[-1,1])d.kol("kamen","#b9ab98",_*45.5,3.5,-33+p*6.6,1.05,12.5);d.box("kamen","#b9ab98",0,16,0,95,2.8,70),d.box("kamen",h,0,18.8,0,80,7,54),d.front("kamen","#5e6f72",0,25.8,0,56,6,82,Math.PI/2);for(let p of[-1,1])d.add("svet",new Xe(7,7,.6,28,1,!1,-Math.PI/2,Math.PI),"#ffb45e",p*40.2,17.8,0,Math.PI/2*p,Math.PI/2)}),o(-134,-500,f,0,0,106,82,24),o(-134,-500,f,0,0,84,58,36)}r(492,-5,.4,l=>{l.box("kamen","#b9afa6",0,0,0,12,1.6,12),l.box("kamen","#8b5a4c",0,1.6,0,6.4,7.5,6.4),l.cyl("kamen","#a34d42",0,9.1,0,1.85,1.6,27,24),l.box("kamen","#5f4c3c",0,36,0,4,1.4,4),l.cyl("kamen","#5f4c3c",0,37.4,0,1.4,1.4,2.4,12),l.lat("zoloto","#b98a45",0,39.8,0,[[1,0],[.7,1.6],[.6,3],[.3,3.6],[.01,4]],10),l.box("zoloto","#b98a45",.9,41.4,0,1.7,2,.3,0,0,-.4),l.box("zoloto","#b98a45",-.9,41.4,0,1.7,2,.3,0,0,.4),Ki(l,.9,42,0,.55)}),a(492,-5,6,16),a(492,-5,4,50);{let l=new ti,c=i.spec["\u041A\u0430\u0437\u0430\u043D\u0441\u043A\u0438\u0439 \u0441\u043E\u0431\u043E\u0440"]||[];for(let d of c)ko(l,d.map($e),3,19,3,Ss("#d8c7a6"),Ss("#5d7a6e"),.1,.7),e.push({p:d.map($e),h:26});t.add(new ae(l.geo(),s));let u=985,f=520;r(u,f,-.29,d=>{d.box("kamen","#d8c7a6",0,18,0,24,6,24),d.cyl("kamen","#d8c7a6",0,24,0,9,9,16,32);for(let h=0;h<16;h++){let p=h/16*Math.PI*2;d.box("kamen","#f1e4ca",Math.cos(p)*9.1,25,Math.sin(p)*9.1,.7,14,1.2,-p);let _=p+.196;d.box("svet","#ffad55",Math.cos(_)*8.9,28,Math.sin(_)*8.9,.4,8,1.6,-_)}d.cyl("kamen","#f1e4ca",0,40,0,10,10,1.3,32),d.lat("kamen","#6fa394",0,41.3,0,Ms(9.4,12,12),32),d.cyl("kamen","#f1e4ca",0,53,0,2,2,4,10),d.lat("zoloto","#ffc24d",0,57,0,Ms(2.2,2.6,6),12),Ki(d,0,59.4,0,.9)}),a(u,f,11,60),a(u,f,3,68)}{let u=-.21+Math.PI/2;r(1219,-118,-.209,f=>{let d="#b4583c",h="#fbe9cf",p="#2f7f86";f.box("kamen",d,2,0,0,34,20,25),f.box("kamen",h,2,19.6,0,35,1,26),f.box("kamen",d,2,20,0,20,7,20),f.front("kamen",p,2,27,0,20,6,20);for(let m=0;m<5;m++)for(let v of[-1,1])f.box("svet","#ffad55",-11+m*6.5,5,v*12.6,1.8,9,.5);f.add("kamen",new Xe(5.6,6.4,10,8),d,2,34,0),f.add("kamen",new Xe(1.7,6.2,20,8),"#c96a48",2,49,0);for(let m=0;m<8;m++){let v=m/8*Math.PI*2+.39;f.box("svet","#ffc06a",2+Math.cos(v)*5.7,31,Math.sin(v)*5.7,.5,5,1.3,-v)}let _=[["#2a9d8f","#f4d35e"],["#3d7bd6","#ffffff"],["#3fae5a","#ffd23f"],["#d8443a","#fff1d0"],["#e39a2e","#2a7fb8"]],x=(m,v,S,M,T,y)=>{f.cyl("kamen",h,m,v-6,S,M*.72,M*.72,6.2,12);let g=ru(M,T);for(let b=0;b<12;b++){let C=new ir(g.map(w=>new rt(w[0],w[1])),2,b/12*Math.PI*2,Math.PI/6);f.add("kamen",C,y[b%2],m,v,S)}for(let b=0;b<6;b++){let C=b/6*Math.PI*2;f.add("kamen",new yn(M*.2,6,5),y[1],m+Math.cos(C)*M,v+T*.28,S+Math.sin(C)*M)}Ki(f,m,v+T,S,.6)};x(2,60,0,3,7.5,_[0]),x(-6,34,-7.5,3.5,9,_[1]),x(-6,34,7.5,3.5,9,_[2]),x(10,34,-7.5,3.5,9,_[3]),x(10,34,7.5,3.5,9,_[4]),f.cyl("kamen",d,-19,0,0,6.4,6,34,8),f.cyl("kamen",h,-19,33.6,0,6.8,6.8,1.2,16),f.cyl("kamen",d,-19,34.8,0,5,5,8,8);for(let m=0;m<8;m++){let v=m/8*Math.PI*2;f.box("svet","#ffc06a",-19+Math.cos(v)*4.9,36,Math.sin(v)*4.9,.4,4.6,1.7,-v)}f.lat("zoloto","#ffc24d",-19,42.8,0,ru(6,13),24),Ki(f,-19,55.6,0,.9);for(let m of[-1,1])x(18,24,m*7,2.4,6,_[m>0?1:2])}),o(1219,-118,-.209,2,0,36,27,36),o(1219,-118,-.209,2,0,22,22,50),o(1219,-118,-.209,2,0,8,8,76),o(1219,-118,-.209,-19,0,14,14,64)}return r(-153,-282,-0,l=>{let c="#4fa3a5",u="#fff3e0";l.cyl("kamen",c,0,14,0,8,8,12,8),l.cyl("kamen",u,0,26,0,8.8,8.8,1.2,8),l.cyl("kamen",c,0,27,0,6,6,9,8);for(let f=0;f<8;f++){let d=f/8*Math.PI*2;l.box("svet","#ffb45e",Math.cos(d)*5.8,29,Math.sin(d)*5.8,.5,4.6,1.5,-d),l.kol("kamen",u,Math.cos(d+.39)*6.1,27,Math.sin(d+.39)*6.1,.4,9,6)}l.cyl("kamen",u,0,36,0,6.8,6.8,1,16),l.lat("kamen","#5b6d70",0,37,0,Ms(5,3.4,8),16),l.cyl("kamen",u,0,40,0,1.8,1.8,3,8),l.add("zoloto",new ds(1.7,1),"#ffc24d",0,44.6,0)}),a(-153,-282,10,30),a(-153,-282,7.5,50),r(1716,-1836,-1.125,f=>{let d="#6d7d8b",h="#93a1ab",p="#a3794c",_="#2c3036",x=(T,y,g,b)=>{let C=new Ln,w=14;for(let R=0;R<=w;R++){let I=R/w;C[R?"lineTo":"moveTo"](T+(y-T)*I,m(T+(y-T)*I)*g)}for(let R=w;R>=0;R--){let I=R/w;C.lineTo(T+(y-T)*I,-m(T+(y-T)*I)*g)}return C},m=T=>T>10?Math.max(.02,1-Math.pow((T-10)/52,1.9)):T<-25?Math.max(.12,1-Math.pow((-25-T)/38,2.4)*.88):1,v=(T,y,g,b,C,w,R)=>{let I=new Vn(x(g,b,C),{depth:R,bevelEnabled:!1});I.rotateX(-Math.PI/2),f.add(T,I,y,0,w,0)};v("kamen",d,-62,62,8.4,-1,6.4),v("most","#b3372c",-62,62,8.52,-.2,.9),v("most",p,-62,62,8.1,5.4,.16),v("kamen",d,-8,62,8.4,5.4,2.5),v("most",p,-8,62,8.1,7.9,.16),f.box("kamen",h,-12,5.5,0,62,2.7,8.4),f.box("kamen",h,26,8,0,16,3,9),f.box("kamen",h,30,11,0,8,2.8,11),f.box("kamen","#b9c3c9",30,13.8,0,9,.4,13),f.cyl("kamen",h,34,11,0,2.6,2.6,4.6,14),f.box("kamen",h,-40,5.5,0,12,3.2,7),f.box("kamen","#b9c3c9",-40,8.7,0,8,.4,11);for(let T of[16,2,-12]){f.cyl("kamen",h,T,8,0,2.5,2.3,17,20),f.cyl("kamen","#b9c3c9",T,21.4,0,2.6,2.6,.5,20),f.cyl("most",_,T,25,0,2.4,2.4,2.2,20),f.cyl("kamen",d,T,8,0,3.2,3,2.6,20);for(let y of[-1,1])f.cyl("kamen",h,T+7,8,y*3.2,.55,.55,4,10),f.add("kamen",new yn(1.1,10,8),h,T+7.3,12.3,y*3.2)}for(let[T,y]of[[24,43],[-31,40]])f.cyl("kamen",h,T,8,0,.6,.28,y-8,10),f.box("kamen",h,T,y*.62,0,.35,.35,14),f.box("kamen",h,T,y*.8,0,.3,.3,9),f.cyl("kamen",h,T,y*.55,0,1.5,1.7,1.6,12);let S=(T,y,g,b)=>{f.cyl("kamen",d,T,y,g,1.7,1.5,1.4,14),f.box("kamen",d,T,y+1,g,2.4,2.2,3,b);let C=new Xe(.2,.34,8.4,10);C.rotateZ(-Math.PI/2),C.translate(4.6,0,0),f.add("kamen",C,"#7f8a93",T,y+2.2,g,b,0,.12)};S(45,8,0,0),S(-52,5.5,0,Math.PI);for(let T of[-1,1]){for(let[y,g]of[[36,8],[20,8],[4,8],[-20,5.5],[-34,5.5]])S(y,g,T*6.4,T>0?-.75:.75);for(let y of[10,-2,-16]){f.add("kamen",new yn(1,12,8),"#f2f2ee",y,11.6,T*6.2,0,0,0,[4.1,.95,1.15]);for(let g of[-2.6,2.6])f.box("kamen",d,y+g,8,T*7,.25,5.4,.25)}for(let y=-50;y<46;y+=5.5){let g=m(y)*8.4;f.box("svet","#ffc777",y,3.4,T*(g+.02),.75,.75,.25)}for(let y=22;y<32;y+=2.5)f.box("svet","#ffc777",y,12,T*5.5,1.3,1.1,.25)}let M=(T,y,g,b,C)=>{let w=Math.hypot(g-T,b-y);f.box("kamen","#69737b",(T+g)/2,(y+b)/2,0,w,.1,.1,0,0,Math.atan2(b-y,g-T));for(let R=1;R<C;R++){let I=R/C;f.add("svet",new ao(.5),"#ffd590",T+(g-T)*I,y+(b-y)*I,0)}};M(61,9,24,42.5,16),M(24,42.5,-31,39.5,18),M(-31,39.5,-61,7,14),f.cyl("kamen",h,-61,6,0,.15,.12,7,8),f.box("kamen","#ffffff",-63.6,10,0,5,3,.12);for(let T of[-.54,.54])f.box("kamen","#1d57b8",-63.6,11.3,0,5.6,.5,.2,0,0,T);f.box("zoloto","#ffcf6a",54,5.7,3.2,3,.8,.3,.3)},.2),o(1716,-1836,-1.125,0,0,120,17,10),o(1716,-1836,-1.125,2,0,40,8,27),a(1716+24*.431,-1836+24*.902,1.5,43),a(1716-31*.431,-1836-31*.902,1.5,40),r(-268,290,2.6,l=>{l.add("kamen",new Kr(3.4,1),"#8d8078",0,1.8,0,0,0,.16,[1.9,.75,.9]);let c="#4f8a72",u=(f,d,h,p,_,x,m=0)=>l.add("kamen",new yn(1,10,8),c,f,d,h,0,0,m,[p,_,x]);u(0,6.6,0,1.9,.95,.8,.55),u(1.9,8.3,0,.6,1.3,.45,-.5),u(2.7,9.3,0,.8,.38,.35,-.4);for(let f of[-.45,.45])l.add("kamen",new Xe(.28,.18,2.7,6),c,-1.4,4.4,f,0,0,.1),l.add("kamen",new Xe(.24,.16,1.8,6),c,2,6.6,f,0,0,.9);u(-2.1,5,0,.3,1.4,.3,-.2),u(-.1,8.7,0,.55,1.2,.6),u(0,10.2,0,.36,.42,.36),l.add("kamen",new Xe(.18,.14,1.8,6),c,.8,9.3,-.5,.4,0,-1.4)}),a(-268,290,7,10),a(-268,290,3,16),n}function ep(i,t,e,n){let r=[],o=(S,M,T,y,g)=>(b,C)=>[T+b*Math.cos(g)+C*Math.sin(g),y-b*Math.sin(g)+C*Math.cos(g)];function a(S,M,T,y,g={}){let b=M[0]-S[0],C=M[1]-S[1],w=Math.hypot(b,C),R=Math.atan2(-C,b),I=new Ne,D=new Hn,U=(S[0]+M[0])/2,B=(S[1]+M[1])/2,H=g.h||8,k=g.c||"#7d8a96",X=o(0,0,U,B,R);I.position.set(U,0,B),I.rotation.y=R;let G=W=>3.2+(H-3.2)*Math.pow(Math.max(0,1-Math.pow(2*W/w,2)),.8),$=g.raz||0,st=y,ft=[];if($){let W=(w-$)/2/st;for(let K=0;K<st;K++)ft.push([-w/2+K*W,-w/2+(K+1)*W]),ft.push([$/2+K*W,$/2+(K+1)*W])}else for(let W=0;W<st;W++)ft.push([-w/2+W*w/st,-w/2+(W+1)*w/st]);for(let[W,K]of ft){let at=new Ln,mt=8;at.moveTo(W,G(W));for(let ht=1;ht<=mt;ht++){let se=W+(K-W)*ht/mt;at.lineTo(se,G(se))}for(let ht=mt;ht>=0;ht--){let se=ht/mt,Nt=W+(K-W)*se,Xt=Math.sin(se*Math.PI),$t=Math.min(G(W),G(K))-3.4;at.lineTo(Nt,$t+(G(Nt)-1.3-$t)*Math.pow(Xt,.6))}for(let ht of[-T/2,T/2-1.4,-.7]){let se=new Vn(at,{depth:1.4,bevelEnabled:!1});D.add("most",se,k,0,0,ht)}let ut=6;for(let ht=0;ht<ut;ht++){let se=W+(K-W)*(ht+.5)/ut,Nt=W+(K-W)*ht/ut,Xt=W+(K-W)*(ht+1)/ut,$t=Math.atan2(G(Xt)-G(Nt),Xt-Nt);D.box("most","#43464f",se,(G(Nt)+G(Xt))/2-.9,0,(Xt-Nt)/Math.cos($t)+.1,1,T,0,0,$t);for(let it of[-1,1])D.box("most","#3c5a57",se,(G(Nt)+G(Xt))/2+.1,it*(T/2-.3),Xt-Nt+.1,1,.3,0,0,$t)}for(let ht of[W,K])Math.abs(ht)<w/2-3&&!($&&Math.abs(Math.abs(ht)-$/2)<1)&&(D.box("most","#a98f86",ht,-2,0,5,Math.min(G(ht)-1.2,8)+1.4,T+4),D.cyl("most","#a98f86",ht,-2,T/2+2,2.5,2.5,6,10),D.cyl("most","#a98f86",ht,-2,-T/2-2,2.5,2.5,6,10));for(let ht=W+6;ht<K;ht+=13)for(let se of[-1,1]){let[Nt,Xt]=X(ht,se*(T/2-.8));D.box("most","#2f3a40",ht,G(ht),se*(T/2-.8),.22,6,.22),r.push(Nt,G(ht)+6.3,Xt)}if(g.girl)for(let ht=0;ht<=1;ht+=.045)for(let se of[-1,1]){let Nt=W+(K-W)*ht,Xt=Math.min(G(W),G(K))-3.4,[$t,it]=X(Nt,se*(T/2+.2));I.userData.gir=I.userData.gir||[],I.userData.gir.push($t,Xt+(G(Nt)-1.3-Xt)*Math.pow(Math.sin(ht*Math.PI),.6),it)}}let Vt=$?[[-w/2,-$/2],[$/2,w/2]]:[[-w/2,w/2]];for(let[W,K]of Vt){let at=Math.ceil((K-W)/25);for(let mt=0;mt<at;mt++){let ut=W+(K-W)*mt/at,ht=W+(K-W)*(mt+1)/at,se=(ut+ht)/2,[Nt,Xt]=X(se,0);e.push({x:Nt,z:Xt,ry:R,w:(ht-ut)/2+.5,d:T/2+.5,y0:G(se)-2.6,y1:G(se)+1.4})}}if($)for(let W of[-1,1]){let K=W*($/2+5),at=G(K);D.box("most","#b59c92",K,-2,0,12,at+.6,T+7);for(let ht of[-1,1])D.box("most","#d9c3b0",K,at-1.4,ht*(T/2+1.5),8,5,5),D.box("most","#56726c",K,at+3.6,ht*(T/2+1.5),9,1,6),D.box("svet","#ffb45e",K,at+.4,ht*(T/2+4.05),3,1.8,.2);let[mt,ut]=X(K,0);e.push({x:mt,z:ut,ry:R,w:7,d:T/2+5,y0:-5,y1:at+1.4});for(let ht of[-1,1]){let[se,Nt]=X(K,ht*(T/2+1.5));e.push({x:se,z:Nt,ry:R,w:5,d:3.5,y0:0,y1:at+5})}}else for(let[W]of ft)if(W>-w/2+3){let[K,at]=X(W,0);e.push({x:K,z:at,ry:R,w:3,d:T/2+4,y0:-5,y1:G(W)-1})}return D.mesh(t,I),i.add(I),{g:I,P:X,yt:G,Ln:w,ry:R,cx:U,cz:B}}let l=a([-19,-338],[136,-143],28,2,{h:9.5,raz:62,c:"#6f8794",girl:1}),c=[],u=(S,M,T)=>{let y=T/2-1;for(let g of[-1,1]){let b=new Ne,C=new Hn;b.position.set(g*T/2,S.yt(T/2)-.6,0);let w=R=>-g*R;for(let R=0;R<10;R++){let I=(R+.5)*y/10,D=3.4-2.2*(I/y);C.box("most","#3f434d",w(I),-.4,0,y/10+.02,.8,M),C.box("most","#7d95a2",w(I),-D-.2,0,.6,D,M-1);for(let U of[-M/2+.7,-M/6,M/6,M/2-.7])C.box("most","#7d95a2",w(I),-D-.2,U,y/10+.02,D,1);for(let U of[-1,1])C.box("most","#3c5a57",w(I),.4,U*(M/2-.3),y/10,1,.3)}for(let R=1;R<y;R+=1.5)for(let I of[-M/2-.1,M/2+.1])C.box("svet","#ffc266",w(R),-3.4+2.2*(R/y)-.3,I,.5,.35,.35);for(let R=0;R<5;R++)for(let I of[-1,1])C.box("most","#2f3a40",w(4+R*6),.4,I*(M/2-.8),.22,5.6,.22),C.box("svet","#ffd08a",w(4+R*6),6,I*(M/2-.8),.9,.7,.9);for(let R=-M/2+1;R<M/2;R+=1.6)C.box("svet","#ff5a4a",w(y-.1),-.6,R,.25,.3,.5);C.mesh(t,b),b.traverse(R=>{R.castShadow=!1}),S.g.add(b),c.push({dv:S,L:y,rz:T,piv:b,s:g,box:[0,1,2,3,4].map(R=>{let I={x:0,z:0,ry:S.ry,w:4,d:M/2+1,y0:0,y1:0};return e.push(I),I})})}};u(l,28,62),l.ugol=-1,l.set=S=>{if(!(Math.abs(S-l.ugol)<1e-4)){l.ugol=S;for(let M of c)M.piv.rotation.z=-M.s*S,M.box.forEach((T,y)=>{let g=3+y*M.L/5,b=M.rz/2-Math.cos(S)*g,C=M.dv.yt(M.rz/2)+Math.sin(S)*g,[w,R]=M.dv.P(M.s*b,0);T.x=w,T.z=R,T.w=3.2*Math.cos(S)+1.6,T.y0=C-3*Math.sin(S)-2.6,T.y1=C+3*Math.sin(S)+1.4})}};let f=55775,d=111400,h=(S,M)=>[(M-30.307)*f,-(S-59.939)*d];u(a(h(59.9335,30.2908),h(59.9361,30.2884),30,3,{h:9,c:"#7c8b98",girl:1,raz:50}),30,50),u(a(h(59.9465,30.3295),h(59.951,30.3256),24,4,{h:10,c:"#5d6f86",girl:1,raz:54}),24,54),a(h(59.9473,30.3034),h(59.9452,30.3031),26,5,{h:7.5,c:"#8a4a40"}),a(h(59.9481,30.2845),h(59.9497,30.2868),28,6,{h:8,c:"#7c8b98"}),u(a(h(59.9501,30.3491),h(59.9535,30.35),30,3,{h:9,c:"#7c8b98",raz:50}),30,50),l.ugol=-1;let p=[[h(59.9421,30.3066),h(59.9403,30.3095)],[h(59.9335,30.2908),h(59.9361,30.2884)],[h(59.9465,30.3295),h(59.951,30.3256)],[h(59.9473,30.3034),h(59.9452,30.3031)],[h(59.9481,30.2845),h(59.9497,30.2868)],[h(59.9501,30.3491),h(59.9535,30.35)]],_=(S,[M,T])=>{let y=T[0]-M[0],g=T[1]-M[1],b=Math.max(0,Math.min(1,((S[0]-M[0])*y+(S[1]-M[1])*g)/(y*y+g*g)));return Math.hypot(S[0]-M[0]-y*b,S[1]-M[1]-g*b)},x=new Hn,m=new Ne;for(let S of n.roads){if(!S[1])continue;let M=$e(S[2]);for(let T=1;T<M.length;T++){let y=M[T-1],g=M[T],b=Math.hypot(g[0]-y[0],g[1]-y[1]),C=[(y[0]+g[0])/2,(y[1]+g[1])/2];if(b<4||p.some(U=>_(C,U)<42))continue;let w=Math.atan2(y[1]-g[1],g[0]-y[0]),R=S[0]+3,I=Math.hypot(...C)<2e3;x.box("most","#4a4c55",C[0],2.7,C[1],b+2,.6,R,w);let D=[-(g[1]-y[1])/b*R/2,(g[0]-y[0])/b*R/2];for(let U of[-1,1])if(x.box("most","#b59c92",C[0]+D[0]*U,2.2,C[1]+D[1]*U,b+2,2.1,.5,w),I&&b<90)for(let B of[-.42,.42]){let H=C[0]+D[0]*U+(g[0]-y[0])*B,k=C[1]+D[1]*U+(g[1]-y[1])*B;x.box("most","#2f3a40",H,4,k,.3,3.4,.3),r.push(H,7.6,k)}e.push({x:C[0],z:C[1],ry:w,w:b/2+1,d:R/2+.5,y0:1.6,y1:4.6})}}x.mesh(t,m),i.add(m);let v=[];return i.traverse(S=>S.userData.gir&&v.push(...S.userData.gir)),{dv:l,lamp:r,gir:v}}var Ss,yr,Hn,Kd,Ki,Ms,ru,ou=Be(()=>{sn();Qd();Ii();vr();Ss=i=>new Ut(i),yr=(i,t,e)=>new O(i,t,e),Hn=class{constructor(){this.k={}}add(t,e,n,s=0,r=0,o=0,a=0,l=0,c=0,u=1){if(e=e.clone(),!e.index){let _=e.attributes.position.count;e.setIndex([...Array(_).keys()])}e.deleteAttribute("uv");let f=new xe().compose(yr(s,r,o),new tn().setFromEuler(new on(l,a,c,"YXZ")),Array.isArray(u)?yr(...u):yr(u,u,u));e.applyMatrix4(f);let d=e.attributes.position.count,h=new Float32Array(d*3),p=Ss(n);for(let _=0;_<d;_++)h.set([p.r,p.g,p.b],_*3);return e.setAttribute("color",new Ge(h,3)),(this.k[t]=this.k[t]||[]).push(e),this}box(t,e,n,s,r,o,a,l,c=0,u=0,f=0){return this.add(t,new _n(o,a,l),e,n,s+a/2,r,c,u,f)}cyl(t,e,n,s,r,o,a,l,c=24){return this.add(t,new Xe(a,o,l,c),e,n,s+l/2,r)}lat(t,e,n,s,r,o,a=32){return this.add(t,new ir(o.map(l=>new rt(l[0],l[1])),a),e,n,s,r)}kol(t,e,n,s,r,o,a,l=10){return this.cyl(t,e,n,s,r,o,o*.86,a,l),this.box(t,e,n,s+a-.5,r,o*2.5,.7,o*2.5),this.box(t,e,n,s,r,o*2.5,.5,o*2.5)}front(t,e,n,s,r,o,a,l,c=0){let u=new Ln([new rt(-o/2,0),new rt(o/2,0),new rt(0,a)]),f=new Vn(u,{depth:l,bevelEnabled:!1});return f.translate(0,0,-l/2),this.add(t,f,e,n,s,r,c)}mesh(t,e){for(let n in this.k){let s=new ae(jd(this.k[n]),t[n]);s.castShadow=s.receiveShadow=!0,e.add(s)}return this.k={},e}},Kd="varying vec3 vNw;";Ki=(i,t,e,n,s=1)=>{i.box("zoloto","#ffd070",t,e,n,.45*s,5*s,.45*s),i.box("zoloto","#ffd070",t,e+3*s,n,2.6*s,.45*s,.45*s)},Ms=(i,t,e=12)=>[...Array(e+1)].map((n,s)=>{let r=s/e*Math.PI/2;return[Math.max(.01,i*Math.cos(r)),t*Math.sin(r)]}),ru=(i,t)=>[[.82,0],[1,.14],[1.06,.28],[.98,.42],[.74,.56],[.44,.68],[.2,.8],[.07,.92],[.01,1]].map(e=>[e[0]*i,e[1]*t])});function au(i,t,e,n="",s=B_,r){let o=new go;o.index=i.index;for(let c in i.attributes)o.setAttribute(c,i.attributes[c]);o.instanceCount=s;let a=new Ae({uniforms:{...le,uVid:{value:t},uDl:{value:e},uN:{value:s},uShA:{value:new Ut},uShB:{value:new Ut},uDv:{value:0}},vertexShader:`uniform float uT,uDl,uN,uDv;varying vec3 vP,vN,vW;varying float vH;${n}
 void main(){vH=float(gl_InstanceID)/(uN-1.);vP=position;vec3 p=position,n=normal;IZGIB
 vec3 c=n*vH*uDl;c.y-=vH*vH*uDl*.45;c.z+=vH*vH*uDl*(.35+.25*sin(uT*7.+position.y*5.+position.x*3.));vec4 w=modelMatrix*vec4(p+c,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*n);gl_Position=projectionMatrix*viewMatrix*w;}`.replace("IZGIB",n?"izgib(p,n);":""),fragmentShader:Ji+$i+O_+`uniform float uDl;uniform vec3 uSolC,uNebo,uZem;varying vec3 vP,vN,vW;varying float vH;
 void main(){vec3 q=vP*74.;vec3 c=floor(q),f=fract(q)-.5;float h=h31(c+7.);if(vH>0.){if(h<vH*.92)discard;vec3 of=vec3(h31(c+1.3),h31(c+4.1),h31(c+9.7))-.5;if(length(f-of*.4)>.62*(1.-vH/h*.75))discard;}
 vec3 a=shkura(vP);vec3 n=normalize(vN),v=normalize(cameraPosition-vW);float ao=mix(.38,1.08,vH)*(.75+.4*h);
 float d=max(dot(n,uSol)*.75+.25,0.);vec3 L=mix(uZem,uNebo,n.y*.5+.5)+uSolC*d*.42;L+=vec3(1.,.52,.2)*uNoch*(.35+.55*max(0.,dot(n,normalize(vec3(.3,-.35,.2)))));
 float dn=1.-uNoch;L=mix(L,dot(L,vec3(.33))*vec3(1.28,.98,.72),dn*.75);L=L*(1.+.55*dn)+vec3(.62,.34,.13)*dn;vec3 r=a*L*ao;float rim=pow(1.-max(dot(n,v),0.),2.6);r+=rim*(.2+.8*vH)*mix(uSolC*.5+uNebo*.6,vec3(.55,.5,1.),uNoch*.6)*a*1.3;gl_FragColor=vec4(tuman(r,vW),1.);}`}),l=new ae(o,a);return l.frustumCulled=!1,l}function lu(i,t){let e=new Ne,n=np(i.telo),s=np(i.golova),r=au(n,0,.085,"",t);e.add(r);let o=new Ne;o.position.set(0,1.24,-.16),o.add(au(s,1,.062,"",t)),e.add(o);let a=(T,y={})=>Je(new cn({color:T,roughness:.35,...y}),{key:"pr"+(y.metalness||0)}),l=Je(new cn({color:"#ffc400",roughness:.38}),{key:"och",em:"totalEmissiveRadiance+=vec3(1.,.62,.0)*(.12+.28*uNoch);"}),c=T=>{let y=[[-.205,-.135],[.2,-.125],[.212,.128],[-.195,.142]],g=[[-.148,-.082],[.146,-.075],[.155,.078],[-.142,.09]],b=new Ln(y.map(D=>new rt(D[0]*T,D[1])));b.holes.push(new us(g.map(D=>new rt(D[0]*T,D[1]))));let C=new ae(new Vn(b,{depth:.05,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2}),l);C.position.set(T*.222,.375,-.51),C.rotation.y=-T*.16,o.add(C);let w=new ae(new wn(.33,.2),Je(new cn({color:"#0a0d1e",roughness:.08,metalness:.3,side:Ye}),{key:"linza"}));w.position.set(T*.222,.375,-.488),w.rotation.y=-T*.16,o.add(w);let R=new ae(new wn(.045,.13),new Jn({color:"#cfe4ff",transparent:!0,opacity:.75,side:Ye}));R.position.set(T*.222-.08,.39,-.502),R.rotation.set(0,-T*.16,.35),o.add(R);let I=new ae(new _n(.035,.05,.5),l);I.position.set(T*.432,.4,-.24),I.rotation.y=T*.06,o.add(I)};c(1),c(-1);let u=new ae(new _n(.1,.045,.05),l);u.position.set(0,.4,-.5),o.add(u);let f=new ae(new yn(.05,12,8),a("#d9667a"));f.scale.set(1.15,.75,.8),f.position.set(0,.235,-.545),o.add(f);let d=[];for(let T of[-1,1])for(let y=0;y<3;y++)d.push(T*.12,.18-y*.02,-.5,T*.5,.25-y*.09,-.46);let h=new be;h.setAttribute("position",new ie(d,3)),o.add(new Zr(h,new Qs({color:"#fff6e0",transparent:!0,opacity:.8})));let p=Je(new cn({color:"#e23b5a",roughness:.9,side:Ye}),{key:"sharf",col:"diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.85,.6),step(.5,fract(vW.x*0.+vSh*5.)));",vp:"varying float vSh;",v:"vSh=uv.x*3.;",fp:"varying float vSh;",em:"totalEmissiveRadiance+=diffuseColor.rgb*.18;"}),_=new ae(new lo(.33,.085,10,28),p);_.rotation.x=Math.PI/2+.18,_.position.set(0,1.22,-.12),e.add(_);let x=Je(new cn({color:"#e23b5a",roughness:.9,side:Ye}),{key:"sharfv",col:"diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.85,.6),step(.5,fract(vSh*5.)));",vp:"varying float vSh;",v:"vSh=uv.x;{float a=uv.x;transformed.y+=sin(uT*8.-a*5.)*.13*a;transformed.z+=sin(uT*5.3-a*4.)*.16*a;}",fp:"varying float vSh;",em:"totalEmissiveRadiance+=diffuseColor.rgb*.18;"}),m=new wn(1.15,.19,18,1);m.translate(.575,0,0);let v=new ae(m,x);v.position.set(.25,1.24,.12),v.rotation.set(0,-1.35,-.12),e.add(v);let S=new Xe(.075,.12,1.35,14,30,!1);S.translate(0,.675,0);let M=au(S,2,.085,"void izgib(inout vec3 p,inout vec3 n){float s=p.y,a=1.9-s*1.55+sin(uT*2.2-s*2.5)*.28*s,b=sin(uT*1.7-s*1.8)*.55*s;vec3 c=vec3(0.);float ds=s/12.;vec3 t=vec3(0,1,0);for(int i=0;i<12;i++){float q=(float(i)+.5)*ds,A=1.9-q*1.55+sin(uT*2.2-q*2.5)*.28*q,B=sin(uT*1.7-q*1.8)*.55*q;t=vec3(sin(B)*sin(A+.3),cos(A),sin(A)*cos(B));c+=t*ds;}t=normalize(t);vec3 x=normalize(cross(vec3(0.,.3,1.),t)+vec3(.001,0,0)),z=cross(x,t);p=c+x*p.x+z*p.z;n=normalize(x*n.x+t*n.y+z*n.z);}",t);return M.position.set(.1,.2,.55),e.add(M),{G:e,gol:o,GT:n,GG:s}}function ip(i){let n="float vol(vec2 p){float e=.12+.88*smoothstep(.5,2.6,length(p*vec2(.8,1.1)));return e*(sin(p.y*2.1-uT*4.6)*.13+sin(p.x*1.7+p.y*.8-uT*3.1)*.085)+.05*e*p.x*p.x*.35;}",s="vKu=uv;{vec2 q=(modelK*vec4(position,1.)).xz;}",r=new Ne;i.colorSpace=ln,i.anisotropy=8;let o=new wn(5.4,3.6,54,36);o.rotateX(-Math.PI/2);let a="#include <beginnormal_vertex>",l=(m,v)=>{let S=Je(new cn({roughness:.95,side:Ye,...m}),{key:"kov"+v,vp:n,v:"transformed.y+=vol(position.xz);",em:"totalEmissiveRadiance+=diffuseColor.rgb*(.05+.30*uNoch);"}),M=S.onBeforeCompile;return S.onBeforeCompile=T=>{M(T),T.vertexShader=T.vertexShader.replace(a,a+`
{float e_=.05,h0=vol(position.xz);objectNormal=normalize(vec3(h0-vol(position.xz+vec2(e_,0.)),e_,h0-vol(position.xz+vec2(0.,e_))));}`)},S},c=new ae(o,l({map:i},0));r.add(c);let u=[],f=[];for(let m of[-1,1])for(let v=0;v<62;v++){let S=-1.77+v*3.54/61,M=.018,T=m*5.4/2,y=u.length/3,g=.24+.05*Math.sin(v*7.7);u.push(T,0,S-M,T,0,S+M,T+m*g,-.05,S+M*2.2+.02*Math.sin(v*5),T+m*g,-.05,S-M*1.2),f.push(y,y+1,y+2,y,y+2,y+3)}let d=new be;d.setAttribute("position",new ie(u,3)),d.setAttribute("normal",new ie(u.map((m,v)=>v%3===1?1:0),3)),d.setIndex(f),r.add(new ae(d,l({color:"#ffc75a"},1)));let h=new Ne;h.position.set(2.05,.12,-1.15);let p=Je(new cn({color:"#d9a441",metalness:.9,roughness:.35}),{key:"fon"}),_=(m,v,S,M)=>{let T=new ae(new Xe(m,v,S,6),p);T.position.y=M,h.add(T)};_(.17,.2,.07,.03),_(.05,.2,.16,.58),_(.2,.2,.04,.48);let x=new ae(new Xe(.13,.13,.38,6),Je(new Jn({color:"#ffb04a"}),{key:"fonsv",col:"diffuseColor.rgb*=1.+1.7*uNoch;"}));return x.position.y=.26,h.add(x),r.add(h),r}var O_,B_,np,sp=Be(()=>{sn();Ii();O_=`uniform float uVid;uniform vec3 uShA,uShB;
vec3 shkura(vec3 p){float n=fbm(p.xz*5.+p.y*3.);vec3 o=mix(vec3(.93,.36,.055),vec3(1.,.52,.12),n);float s;vec3 w=vec3(1.,.93,.82);float m=0.;
if(uVid<.5){s=sin(p.y*17.+n*3.2+abs(p.x)*4.);s*=smoothstep(-.45,.0,p.z)+.25;float sp=smoothstep(.13,.05,abs(p.x))*smoothstep(-.05,.2,p.z);o=mix(o,vec3(.42,.105,.015),max(smoothstep(.15,.6,s)*.85,sp*.8));m=smoothstep(.02,-.14,p.z+.55*abs(p.x)+.12*n+(p.y>1.2?.1:0.))*smoothstep(.2,.45,p.y);m=max(m,smoothstep(.27,.17,p.y+.05*n)*smoothstep(.0,-.2,p.z));}
else if(uVid<1.5){s=sin(p.z*20.+n*3.)*smoothstep(-.35,.1,p.z);float f=sin(p.x*26.)*smoothstep(.42,.6,p.y)*step(p.y,.78);float ck=sin(p.y*30.+abs(p.x)*9.)*smoothstep(.25,.4,abs(p.x))*smoothstep(.5,.4,p.y);o=mix(o,vec3(.42,.105,.015),smoothstep(.2,.7,max(s,max(f,ck)))*.8);m=smoothstep(.06,-.04,p.z+.30+.6*max(0.,p.y-.12)+.45*abs(abs(p.x)-.09))*step(p.y,.42);m=max(m,smoothstep(.12,.02,p.y)*smoothstep(-.1,-.25,p.z));
 float e=smoothstep(.17,.07,abs(abs(p.x)-.31+(p.y-.6)*-.1))*smoothstep(-.09,-.17,p.z+(p.y-.6)*.0)*step(.6,p.y);o=mix(o,vec3(.95,.55,.5),e);}
else{s=sin(p.y*15.+n*2.);o=mix(o,vec3(.42,.105,.015),smoothstep(.1,.5,s)*.85);m=smoothstep(1.22,1.32,p.y);}
o=mix(o,w,clamp(m,0.,1.));return o;}`,B_=18;np=i=>{let t=new be;return t.setAttribute("position",new ie(i.p.map(e=>e/1e3),3)),t.setAttribute("normal",new ie(i.n.map(e=>e/127),3)),t.setIndex(i.i),t}});var Vo,rp=Be(()=>{sn();Vo=class i extends ae{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=e.color!==void 0?new Ut(e.color):new Ut(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,l=e.shader||i.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,u=new Pn,f=new O,d=new O,h=new O,p=new xe,_=new O(0,0,-1),x=new Le,m=new O,v=new O,S=new Le,M=new xe,T=new We(r,o,{samples:c,type:Ze}),y=new Ae({name:l.name!==void 0?l.name:"unspecified",uniforms:Kn.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});y.uniforms.tDiffuse.value=T.texture,y.uniforms.color.value=s,y.uniforms.textureMatrix.value=M,this.material=y,this.onBeforeRender=function(g,b,C){let w=this.getReflectionCamera(C);if(d.setFromMatrixPosition(n.matrixWorld),h.setFromMatrixPosition(C.matrixWorld),p.extractRotation(n.matrixWorld),f.set(0,0,1),f.applyMatrix4(p),m.subVectors(d,h),m.dot(f)>0===!0&&this.forceUpdate===!1)return;m.reflect(f).negate(),m.add(d),p.extractRotation(C.matrixWorld),_.set(0,0,-1),_.applyMatrix4(p),_.add(h),v.subVectors(d,_),v.reflect(f).negate(),v.add(d),w.position.copy(m),w.up.set(0,1,0),w.up.applyMatrix4(p),w.up.reflect(f),w.lookAt(v),w.far=C.far,w.updateMatrixWorld(),w.projectionMatrix.copy(C.projectionMatrix),w.projectionMatrix.elements[8]*=-1,w.projectionMatrix.elements[12]*=-1,M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(w.projectionMatrix),M.multiply(w.matrixWorldInverse),M.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(f,d),u.applyMatrix4(w.matrixWorldInverse),x.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let I=w.projectionMatrix;w.isOrthographicCamera?(S.x=(Math.sign(x.x)+I.elements[8])/I.elements[0],S.y=(Math.sign(x.y)+I.elements[9])/I.elements[5],S.z=-C.far,S.w=1):(S.x=(Math.sign(x.x)+I.elements[8])/I.elements[0],S.y=(Math.sign(x.y)+I.elements[9])/I.elements[5],S.z=-1,S.w=(1+I.elements[10])/I.elements[14]),x.multiplyScalar(2/x.dot(S)),I.elements[2]=x.x,I.elements[6]=x.y,w.isOrthographicCamera?(I.elements[10]=x.z-a,I.elements[14]=x.w-1):(I.elements[10]=x.z+1-a,I.elements[14]=x.w),n.visible=!1;let D=g.getRenderTarget(),U=g.xr.enabled,B=g.shadowMap.autoUpdate;g.xr.enabled=!1,g.shadowMap.autoUpdate=!1,g.setRenderTarget(T),g.state.buffers.depth.setMask(!0),g.autoClear===!1&&g.clear(),g.render(b,w),g.xr.enabled=U,g.shadowMap.autoUpdate=B,g.setRenderTarget(D);let H=C.viewport;H!==void 0&&g.state.viewport(H),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=()=>{super.dispose(),T.dispose(),n.material.dispose()},this.getReflectionCamera=function(g){let b=this._reflectionCameras.get(g);return b===void 0&&(b=g.clone(),this._reflectionCameras.set(g,b)),b}}};Vo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`}});function ap(){let i=new ae(new yn(6e3,48,32),new Ae({uniforms:le,side:hn,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}",fragmentShader:z_}));return i.frustumCulled=!1,i.renderOrder=-10,i}function lp(i,t){let e={name:"Voda",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:"uniform mat4 textureMatrix;varying vec4 vU;varying vec3 vW;void main(){vU=textureMatrix*vec4(position,1.);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:Ji+$i+`uniform sampler2D tDiffuse;uniform vec3 uSolC,uVodC,uNebo;uniform float uLed;varying vec4 vU;varying vec3 vW;
 float vl(vec2 p){float t=uT;return ns(p*.09+vec2(t*.16,t*.09))*1.6+ns(p*.31+vec2(-t*.34,t*.25))*.62+ns(p*.95+vec2(t*.7,-t*.55))*.24;}
 vec2 vor(vec2 p){vec2 i=floor(p),f=fract(p);float a=9.,b=9.,id=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y);vec2 o=vec2(h21(i+g),h21(i+g+41.));float d=length(g+o-f);if(d<a){b=a;a=d;id=h21(i+g+7.);}else if(d<b)b=d;}return vec2(b-a,id);}
 void main(){vec3 e=cameraPosition-vW;float L=length(e);e/=L;float far=1./(1.+L*L/90000.);vec2 p=vW.xz;float E=.25+L*.004;float h=vl(p);vec2 g=vec2(vl(p+vec2(E,0.))-h,vl(p+vec2(0.,E))-h)/E;g*=(1.-uLed*.9)*mix(.35,1.,far);
 vec3 n=normalize(vec3(-g.x*.42,1.,-g.y*.42));vec2 uv=vU.xy/vU.w;vec2 b=vec2(n.x,n.z)*.05*(.4+.6*far);
 float jj=h21(gl_FragCoord.xy)-.5;float st=(.010+.030*(1.-e.y))*(1.-uLed*.6);vec3 r=vec3(0.);float ws=0.;for(int i=0;i<TAPS;i++){float k=(float(i)+.5+jj*.9)/float(TAPS)*2.-1.;float w=1.-.55*abs(k);vec2 o=uv+b+vec2(sin(k*5.+h*6.)*.0025,k*st);r+=texture2D(tDiffuse,clamp(o,.002,.998)).rgb*w;ws+=w;}r/=ws;
 float cs=max(dot(e,n),0.);float F=.07+.93*pow(1.-cs,4.);F=clamp(F+.16*uNoch,0.,1.);vec3 c=mix(uVodC*(.8+.5*h*.4),r*mix(vec3(1.),vec3(.86,.93,1.1),.6),F);
 vec3 H=normalize(e+uSol);c+=uSolC*pow(max(dot(n,H),0.),220.)*1.6*(1.-uLed);c+=uNebo*.10*(h-1.2)*far*(1.-uLed);
 if(uLed>.01){vec2 q=p*.028+vec2(ns(p*.05),ns(p*.05+9.))*.7;vec2 v=vor(q);float aa=fwidth(v.x)+.006;float cr=smoothstep(.05+aa,.02,v.x);vec2 v2=vor(q*3.7+3.);float cr2=smoothstep(.03+aa*3.,.0,v2.x)*far;float sn=smoothstep(.30,.62,fbm(p*.035)+v.y*.35-.12);
  vec3 ice=mix(vec3(.30,.55,.68),vec3(.52,.74,.84),fbm(p*.2));ice=mix(ice,r,.18+.5*F);vec3 snow=vec3(.86,.92,1.)*(.86+.2*ns(p*.35));vec3 i=mix(ice,snow,sn);i=mix(i,vec3(.75,.88,.95),cr2*.45*(1.-sn));float pol=smoothstep(.60,.66,fbm(p*.006+4.));vec3 w=mix(vec3(.03,.13,.22),r,.25+.6*F);i=mix(i,w,max(cr*.85,pol*smoothstep(.12,.3,v.x*0.+v.y)));c=mix(c,i,uLed);}
 gl_FragColor=vec4(tuman(c,vW),1.);}`.replaceAll("TAPS",i.tap)},n=new Vo(new wn(52e3,52e3),{textureWidth:i.otr,textureHeight:i.otr,clipBias:.02,multisample:i.ms,shader:e});n.rotation.x=-Math.PI/2;let s=n.material.uniforms;for(let a in le)s[a]=le[a];let r=n.onBeforeRender,o=0;return n.onBeforeRender=function(a,l,c){if(i.cherez&&o++%2)return;let u=t.map(f=>f.visible);t.forEach(f=>f.visible=!1),r.call(n,a,l,c),t.forEach((f,d)=>f.visible=u[d])},n}var Ce,cu,Li,op,z_,cp=Be(()=>{sn();rp();Ii();Ce=i=>new Ut(i),cu=(i,t,e)=>new O(i,t,e).normalize();Object.assign(le,{uSiy:{value:0},uRad:{value:0},uZv:{value:1},uObl:{value:Ce("#fff")},uDisk:{value:1},uLed:{value:0},uVodC:{value:Ce("#000")}});Li={noch:{noch:1,okna:.42,sneg:0,flud:1,tum:[16e-5,.0011,26],tumC:Ce("#20255c"),tumS:Ce("#4a4c96"),sol:cu(.62,.36,-.7),solC:Ce("#8fa6ff"),li:.75,nebo:Ce("#060a2c"),gor:Ce("#2b2a72"),obl:Ce("#39408c"),zem:Ce("#1a1730"),hs:Ce("#4a58c0"),hz:Ce("#2a1c3c"),hi:.75,zv:1,disk:1,led:0,vod:Ce("#050a22"),eks:1.12,bl:.55,env:.7,most:1.08,sneg_:0},belaya:{noch:.42,okna:.2,sneg:0,flud:.42,tum:[2e-4,.0014,24],tumC:Ce("#c79fb4"),tumS:Ce("#ffb27a"),sol:cu(.55,.13,-.82),solC:Ce("#ffb27c"),li:2.1,nebo:Ce("#4b6fbe"),gor:Ce("#efa99a"),obl:Ce("#ffc3a8"),zem:Ce("#6d5a78"),hs:Ce("#93a4e6"),hz:Ce("#7a5a70"),hi:1.25,zv:.05,disk:.9,led:0,vod:Ce("#2b3f74"),eks:.92,bl:.28,env:.9,most:1.08,sneg_:0},zima:{noch:0,okna:.06,sneg:1,flud:0,tum:[13e-5,6e-4,30],tumC:Ce("#b9d3ee"),tumS:Ce("#fff0d2"),sol:cu(.66,.3,.52),solC:Ce("#ffd49a"),li:4.1,nebo:Ce("#2f7fd6"),gor:Ce("#a9d0f2"),obl:Ce("#ffffff"),zem:Ce("#8d9cb8"),hs:Ce("#a9cdfa"),hz:Ce("#a6a9c0"),hi:.8,zv:0,disk:1.4,led:1,vod:Ce("#1c4468"),eks:.84,bl:.16,env:.55,most:0,sneg_:1}},op=(i,t,e)=>{let n={};for(let s in i){let r=i[s],o=t[s];n[s]=typeof r=="number"?r+(o-r)*e:Array.isArray(r)?r.map((a,l)=>a+(o[l]-a)*e):r.isColor?r.clone().lerp(o,e):r.clone().lerp(o,e).normalize()}return n},z_=Ji+$i+`uniform vec3 uSolC,uNebo,uGor,uObl;uniform float uSiy,uRad,uZv,uDisk;varying vec3 vD;
void main(){vec3 d=normalize(vD);float h=max(d.y,0.);float s=max(dot(d,uSol),0.);
vec3 T_=mix(uTumC,uTumS,pow(s,6.));vec3 c=mix(uGor,uNebo,smoothstep(0.,.62,pow(h,.75)));c=mix(T_,c,smoothstep(-.01,.24,d.y));
c+=uTumS*pow(s,5.)*.35*(1.-h);
// \u0437\u0432\u0451\u0437\u0434\u044B
if(uZv>.02&&d.y>0.){vec3 q=d*150.;vec3 i=floor(q),f=fract(q)-.5;float r=h31(i);if(r>.984){vec3 o=vec3(h31(i+3.),h31(i+5.),h31(i+9.))-.5;float l=length(f-o*.6);float b=smoothstep(.13,.0,l)*(.5+.5*sin(uT*(1.+3.*fract(r*91.))+r*900.));c+=uZv*b*(1.+3.*fract(r*371.))*mix(vec3(.7,.8,1.),vec3(1.,.85,.6),fract(r*57.))*smoothstep(.02,.25,d.y);}
 float ml=fbm(d.xz*3.+d.y*2.);c+=uZv*vec3(.10,.09,.24)*smoothstep(.35,.0,abs(dot(d,normalize(vec3(.7,.25,.5)))))*ml*ml*1.4;}
// \u0441\u0432\u0435\u0442\u0438\u043B\u043E
float a=acos(clamp(dot(d,uSol),-1.,1.));vec3 r_=normalize(cross(uSol,vec3(0,1,0))),u_=cross(r_,uSol);vec2 m=vec2(dot(d,r_),dot(d,u_))*30.;
float R=mix(.024,.036,uZv);float dk=smoothstep(R,R-.002,a);float pt=mix(1.,.62+.5*fbm(m*2.4+3.),uZv);c=mix(c,mix(uSolC*3.2,vec3(1.,.95,.84)*1.25*pt,uZv),dk*min(1.,uDisk));
c+=uSolC*uDisk*(exp(-a*13.)*.42+exp(-a*3.5)*.13);
// \u043E\u0431\u043B\u0430\u043A\u0430
if(d.y>.015){vec2 p=d.xz/(d.y+.16)*1.25;float w=uT*.006;float n=fbm(p*vec2(.8,1.3)+w),n2=fbm(p*2.1-w*1.6+n*1.4);float k=smoothstep(.46,.86,n*.62+n2*.5)*smoothstep(.015,.16,d.y);float li=fbm(p*vec2(.8,1.3)+w+uSol.xz*.12);vec3 o=mix(uObl*.55,uObl*1.12,clamp((n-li)*3.+.5,0.,1.));o+=uSolC*pow(s,8.)*.6;c=mix(c,o,k*.62*(1.-dk*.4));}
if(uSiy>.01&&d.y>.02){vec2 p=d.xz/(d.y+.35);vec3 S=vec3(0.);for(int i=0;i<3;i++){float I=float(i);float x=p.x*1.1+I*.9+fbm(p*1.3+uT*.05+I*7.)*1.5;float y=p.y+.5+I*.42+sin(x*2.2+uT*.23+I)*.22;float b=exp(-abs(y)*(y>0.?9.:2.4));b*=.55+.45*sin(x*17.+uT*.8+I*2.)*ns(vec2(x*8.,uT*.4+I));S+=b*mix(vec3(.12,1.,.55),vec3(.75,.25,1.),clamp(-y*1.3+.1*I,0.,1.));}c+=S*uSiy*.5*smoothstep(.02,.2,d.y);}
if(uRad>.01){float q=acos(clamp(dot(d,normalize(vec3(-uSol.x,-uSol.y*.45,-uSol.z))),-1.,1.));float x=(q-.70)/.10;vec3 rb=clamp(vec3(smoothstep(.45,.95,x)*smoothstep(1.15,.95,x)*1.4+.35*smoothstep(.2,.0,abs(x-.12)),smoothstep(.2,.55,x)*smoothstep(.95,.6,x)*1.2,smoothstep(-.05,.25,x)*smoothstep(.6,.3,x)*1.3),0.,1.5);c+=rb*uRad*.75*smoothstep(-.02,.05,d.y);}
gl_FragColor=vec4(c,1.);}`});function hp(i,t,e,n){let s=document.createElement("canvas");s.width=s.height=On;let r=s.getContext("2d",{alpha:!1,willReadFrequently:!0}),o=g=>(g+bs)*On/(2*bs);r.fillStyle="#000",r.fillRect(0,0,On,On),r.lineJoin="round";let a=(g,b,C)=>{let w=Math.min(255,Math.round(b*2));r.fillStyle=r.strokeStyle=`rgb(${w},${w},${w})`,r.beginPath();for(let R of g)R.forEach((I,D)=>D?r.lineTo(o(I[0]),o(I[1])):r.moveTo(o(I[0]),o(I[1]))),r.closePath();r.fill("evenodd"),C&&(r.lineWidth=C,r.stroke())};for(let g of i.land)a(g.map($e),4,0);let l=[];for(let g of i.b){let b=g[4].map($e);Math.abs(b[0][0])<bs+100&&Math.abs(b[0][1])<bs+100&&l.push([b,3+g[1]/10+g[2]/10*.62])}for(let g of t)g.p&&l.push([g.p,g.h+3]);for(let g of i.parts){let b=$e(g[7]);Math.abs(b[0][0])<bs+100&&Math.abs(b[0][1])<bs+100&&l.push([[b],3+g[1]/10-(g[2]?g[3]/20:0)])}l.sort((g,b)=>g[1]-b[1]);for(let[g,b]of l)a(g,b,3.2);let c=r.getImageData(0,0,On,On).data,u=new Uint8Array(On*On);for(let g=0;g<On*On;g++)u[g]=c[g*4];s.width=1;let f=t.filter(g=>!g.p),d=2240,h=13440,p=g=>(g+h)*d/(2*h);s.width=s.height=d,r.fillStyle="#000",r.fillRect(0,0,d,d);let _=(g,b)=>{let C=Math.min(255,Math.ceil(b));r.fillStyle=`rgb(${C},${C},${C})`,r.beginPath(),g.forEach((w,R)=>R?r.lineTo(p(w[0]),p(w[1])):r.moveTo(p(w[0]),p(w[1]))),r.closePath(),r.fill()};for(let g of i.land)_($e(g[0]),4);for(let g of i.b){let b=$e(g[4][0]);Math.max(Math.abs(b[0][0]),Math.abs(b[0][1]))>bs-100&&_(b,(g.top||20)+1)}for(let g=0;g<n.n;g++){let b=n.A,C=g*6,w=b[C]/2,R=b[C+1]/2,I=b[C+2]/20+4,D=b[C+3]/20+4,U=b[C+5]/1e4,B=Math.cos(U),H=Math.sin(U);_([[I,D],[I,-D],[-I,-D],[-I,D]].map(([k,X])=>[w+B*k-H*X,R+H*k+B*X]),3+b[C+4]/10+1)}let x=r.getImageData(0,0,d,d).data,m=new Uint8Array(d*d);for(let g=0;g<d*d;g++)m[g]=x[g*4];s.width=1;let v=new Map;for(let g of f){let b=(g.r||Math.hypot(g.w,g.d)/2)+3;for(let C=Math.floor((g.x-b)/64);C<=Math.floor((g.x+b)/64);C++)for(let w=Math.floor((g.z-b)/64);w<=Math.floor((g.z+b)/64);w++){let R=C*1e3+w;v.has(R)||v.set(R,[]),v.get(R).push(g)}}let S=(g,b)=>{let C=p(g)|0,w=p(b)|0;return C<0||w<0||C>=d||w>=d?4:m[w*d+C]},M=(g,b)=>{let C=o(g)|0,w=o(b)|0,R=C<0||w<0||C>=On||w>=On?S(g,b):u[w*On+C]/2;for(let I of v.get(Math.floor(g/64)*1e3+Math.floor(b/64))||[]){let D=g-I.x,U=b-I.z;if(I.r)I.h>R&&D*D+U*U<(I.r+1.6)**2&&(R=I.h);else if(I.h+3>R){let B=Math.cos(I.ry),H=Math.sin(I.ry);Math.abs(D*B-U*H)<I.w/2+1.6&&Math.abs(D*H+U*B)<I.d/2+1.6&&(R=I.h+3)}}return R},T=(g,b,C,w=1.7)=>{for(let R of e){if(b>R.y1+w||b<R.y0-w)continue;let I=g-R.x,D=C-R.z;if(Math.abs(I)+Math.abs(D)>90)continue;let U=Math.cos(R.ry),B=Math.sin(R.ry);if(Math.abs(I*U-D*B)<R.w+w&&Math.abs(I*B+D*U)<R.d+w)return R}return null},y={h:M,most:T,bit:(g,b,C)=>b<y.h(g,C)+1.7||!!T(g,b,C)};return y}var On,bs,hu,Ho,uu,vc,up=Be(()=>{vr();On=1800,bs=1800;hu=(i,t,e)=>Math.max(t,Math.min(e,i)),Ho=i=>(i%=Math.PI*2,i>Math.PI?i-Math.PI*2:i<-Math.PI?i+Math.PI*2:i),uu=[[56,24,-240],[200,38,-560],[400,60,-1010],[430,80,-1230],[560,85,-1360],[720,60,-1180],[760,34,-760],[600,26,-520],[430,48,-230],[440,60,-60],[330,58,110],[140,62,60],[10,58,130],[-60,62,300],[-150,74,480],[-110,84,640],[40,80,640],[90,66,500],[-20,60,380],[-230,34,330],[-300,24,160],[-190,22,70]],vc=class{constructor(t){this.tv=t,this.reset()}reset(){this.dom=[-60,34,-60,-3.42],Object.assign(this,{x:this.dom[0],y:this.dom[1],z:this.dom[2],yaw:this.dom[3],pit:0,kr:0,v:20,k:0,put:0,udar:0,zast:0}),this.vx=this.vy=this.vz=0}avto(){let t=uu[this.k],e=t[0]-this.x,n=t[2]-this.z,s=Math.hypot(e,n);return(s<32||s<75&&Math.abs(Ho(Math.atan2(-e,-n)-this.yaw))>1.5)&&(this.k=(this.k+1)%uu.length),[hu(-Ho(Math.atan2(-e,-n)-this.yaw)*1.6,-1,1),hu((t[1]-this.y)/Math.max(s,25)*2.6,-1,1)]}blizh(){let t=1e9;uu.forEach((e,n)=>{let s=e[0]-this.x,r=e[2]-this.z,o=Math.hypot(s,r),a=Math.abs(Ho(Math.atan2(-s,-r)-this.yaw)),l=o+a*260;l<t&&o>50&&(t=l,this.k=n)})}visit(t,e){let[n,s,r,o]=this.dom;this.x=n,this.z=r,this.y=s+Math.sin(t*.5)*.6*e,this.yaw=o+Math.sin(t*.16)*.07*e,this.kr=Math.sin(t*.35)*.12*e,this.pit=0,this.v=20}shag(t,e,n,s){let r=Math.ceil(t/.03);for(let o=0;o<r;o++)this.sh(t/r,e,n,s)}sh(t,e,n,s){let r=this.tv,o=y=>1-Math.exp(-y*t);this.kr+=(e-this.kr)*o(3.2);let a=n*.72,l=Math.max(0,Math.abs(this.x)-10200)*Math.sign(this.x),c=Math.max(0,Math.abs(this.z)-10200)*Math.sign(this.z),u=Math.hypot(l,c);if(u>0){let y=Ho(Math.atan2(l,c)-this.yaw);this.yaw+=y*o(.02*Math.min(60,u))}this.y>500&&(a=Math.min(a,(530-this.y)/60));let f=-Math.sin(this.yaw),d=-Math.cos(this.yaw),h=0;for(let y of[8,16,26,38]){let g=r.h(this.x+f*y,this.z+d*y);g+3>this.y&&g-this.y<26&&(h=Math.max(h,(g+4-this.y)/y*1.25))}h&&(a=Math.max(a,Math.min(.95,h))),this.y<4.5&&a<0&&(a*=Math.max(0,(this.y-2.4)/2.1)),this.pit+=(a-this.pit)*o(2.8),this.yaw=Ho(this.yaw-this.kr*.95*t);let p=hu((this.y-50)/250,0,1),_=(this.tempo||(s?62+p*70:26+p*16))*(1-Math.abs(this.kr)*.12);this.v+=(_-this.v)*o(s?1.6:1.1);let x=Math.cos(this.pit)*this.v,m=f*x*t,v=d*x*t,S=Math.sin(this.pit)*this.v*t,M=0;if(!r.bit(this.x+m,this.y+S,this.z+v))this.x+=m,this.y+=S,this.z+=v;else{M=1,r.bit(this.x+m,this.y,this.z)?M=2:this.x+=m,r.bit(this.x,this.y,this.z+v)?M=M===2?3:2:this.z+=v,r.bit(this.x,this.y+S,this.z)||(this.y+=S);let y=g=>{let b=0;for(let C of[6,14,26])b+=r.bit(this.x-Math.sin(this.yaw+g)*C,this.y,this.z-Math.cos(this.yaw+g)*C)?1:0;return b};this.yaw+=(y(.7)<=y(-.7)?1:-1)*1.5*t,this.v+=(12-this.v)*o(3)}M?(this.udar=Math.min(1,this.udar+t*5),this.zast+=t):(this.udar*=Math.exp(-3*t),this.zast=Math.max(0,this.zast-t*2)),this.zast>.35&&!r.most(this.x,this.y+16*t,this.z)&&(this.y+=16*t);let T=r.h(this.x,this.z)+1.75;this.y<T&&T-this.y<8&&(this.y+=(T-this.y)*o(9)),this.y<2.3&&(this.y=2.3),this.put+=Math.hypot(m,v)}}});function fp(i,t){let e=[];for(let o=0;o<t*3;o++)e.push(Math.random());let n=new be;n.setAttribute("position",new ie(e,3));let s={...le,uSn:{value:0}},r=new $n(n,new Ae({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:"uniform float uT,uPx,uSn;varying float vA;void main(){vec3 B=vec3(90.,60.,90.);vec3 q=position*B+vec3(sin(uT*.7+position.z*40.)*2.+uT*2.2,-uT*(3.5+3.*position.x),cos(uT*.6+position.x*40.)*2.);vec3 w=cameraPosition+mod(q-cameraPosition,B)-B*.5;vec4 v=viewMatrix*vec4(w,1.);gl_Position=projectionMatrix*v;float d=-v.z;gl_PointSize=clamp(.11*uPx/d,1.2,14.);vA=uSn*smoothstep(46.,20.,d)*smoothstep(1.,4.,d)*.85;}",fragmentShader:"varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(1.,1.,1.05),vA*smoothstep(1.,.2,d));}"}));return r.frustumCulled=!1,i.add(r),{m:r,u:s}}function dp(i,t,e){let n=[];for(let f=0;f<t.trees.length;f+=2)n.push([t.trees[f]/10,t.trees[f+1]/10]);{let f=(h,p)=>{let _=!1;for(let x=0,m=_r.length-1;x<_r.length;m=x++){let[v,S]=_r[x],[M,T]=_r[m];S>p!=T>p&&h<(M-v)*(p-S)/(T-S)+v&&(_=!_)}return _},d=[];for(let h=0;h<1600&&d.length<230;h++){let p=-130+qe()*420,_=110+qe()*350;f(p,_)&&e.h(p,_)<4.6&&d.every(x=>Math.hypot(x[0]-p,x[1]-_)>7.5)&&d.push([p,_])}n.push(...d)}let s=f=>{let d=new ds(1,f),h=d.attributes.position;for(let _=0;_<h.count;_++){let x=h.getX(_),m=h.getY(_),v=h.getZ(_),S=.86+.2*Math.sin(x*5.1+m*3.3)*Math.cos(v*4.7+m*2);h.setXYZ(_,x*S,m*S,v*S)}d.computeVertexNormals();let p=new Hn;return p.cyl("a","#4a3527",0,0,0,.28,.18,3.4,6),p.add("a",d,"#4f7a35",0,5.4,0,0,0,0,[2.5,2.7,2.5]),p.add("a",d,"#5f8a3a",1.2,4.5,.5,1,0,0,[1.6,1.6,1.6]),p.add("a",d,"#466e33",-1.1,4.9,-.6,2,0,0,[1.7,1.8,1.7]),p},r=Je(new Ei({vertexColors:!0}),{key:"der",vp:"varying float vY_;varying vec3 vL;",v:"vY_=position.y;vL=position;",fp:"varying float vY_;varying vec3 vL;",col:"float kr_=smoothstep(2.6,3.4,vY_);diffuseColor.rgb*=1.-kr_*.35*(1.-smoothstep(3.,8.,vY_));diffuseColor.rgb*=.8+.4*h31(floor(vL*4.));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.88,.94,1.),uSneg*kr_*(.6+.4*ns(vL.xz*3.+vL.y*2.)));",em:"totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.55,.22)*karta(vW.xz).r*uNoch*1.5*smoothstep(9.,2.,vY_);{vec3 q=vL*2.1,i=floor(q),f=fract(q)-.5;float h=h31(i);if(kr_>.5&&h>.8)totalEmissiveRadiance+=vec3(1.,.62,.25)*uNoch*smoothstep(.22,.05,length(f))*2.6;}"}),o=[2,0].map(f=>{let d=new Ne;return s(f).mesh({a:r},d),d.children[0].geometry}),a=new Map,l=new xe,c=new tn,u=new on;return n.forEach(f=>{let d=.85+qe()*.7;l.compose(new O(f[0],3,f[1]),c.setFromEuler(u.set(0,qe()*6,0)),new O(d,d*(.9+qe()*.3),d));let h=Math.floor(f[0]/400)+"_"+Math.floor(f[1]/400);a.has(h)||a.set(h,[]),a.get(h).push(l.clone())}),[...a].map(([f,d])=>{let[h,p]=f.split("_").map(Number),_=o.map(x=>{let m=new wi(x,r,d.length);return d.forEach((v,S)=>m.setMatrixAt(S,v)),m.castShadow=!0,i.add(m),m});return{x:(h+.5)*400,z:(p+.5)*400,m:_}})}function fu(i,t){let e=new Ne,n=new Hn,s=new Ln;s.moveTo(-11,0),s.quadraticCurveTo(-3,-3.2,9,-1.2),s.quadraticCurveTo(13,.6,15,3.4),s.lineTo(8,2),s.lineTo(-8,2),s.lineTo(-12.5,4.2),s.closePath();for(let[c,u]of[[1,5],[0,3]]){let f=new Vn(s,{depth:u,bevelEnabled:!0,bevelSize:.5,bevelThickness:1.2,bevelSegments:3});f.translate(0,1.6,-u/2),n.add("most",f,"#6a3c26")}n.box("zoloto","#ffc24d",0,3.5,0,21,.35,7.6);for(let[c,u]of[[-6,20],[1,24],[7.5,19]])n.cyl("most","#5b3a26",c,2,0,.3,.16,u,8);let r=new Xe(.18,.08,9,6);n.add("most",r,"#5b3a26",17,6.6,0,0,0,-1.15);for(let c=0;c<9;c++)for(let u of[-1,1])n.box("svet","#ffc066",-9+c*2.2,2.6,u*3.75,.7,.7,.2);n.mesh(i,e);let o=Je(new cn({color:t,roughness:.75,side:Ye}),{key:"parus",v:"transformed.z+=sin(uT*1.6+position.x*.4+position.y*.3)*.18;",em:"totalEmissiveRadiance+=diffuseColor.rgb*(.10+.5*uNoch);"}),a=new Ne;for(let[c,u,f]of[[-6,20,9],[1,24,11],[7.5,19,9]])for(let d=0;d<3;d++){let h=u*.27,p=f*(1-d*.2),_=new wn(p,h,8,6),x=_.attributes.position;for(let v=0;v<x.count;v++){let S=x.getX(v)/p*2,M=x.getY(v)/h*2;x.setZ(v,2.1*(1-S*S*.8)*(1-M*M*.7)),x.setX(v,x.getX(v)*(1-.08*M))}_.computeVertexNormals();let m=new ae(_,o);m.rotation.y=Math.PI/2,m.position.set(c,4.8+h/2+d*(h+.35),0),a.add(m)}let l=new be;return l.setAttribute("position",new ie([9,19,0,9,6,0,20,9.5,0],3)),l.computeVertexNormals(),a.add(new ae(l,o)),e.add(a),e.userData.par=a,e}function pp(i,t){return[[[-560,330],[-330,210],[-160,90],[-60,-60],[20,-210]],[[120,-330],[330,-520],[560,-640],[820,-690],[1050,-660]],[[-60,-600],[90,-560],[240,-430],[430,-450],[700,-600]],[[-240,120],[-420,250],[-640,350],[-820,430]],[[250,-800],[120,-720],[-20,-760],[-160,-860]]].map((n,s)=>{let r=new Ne,o=new Hn,a=new Ln;a.moveTo(-8,0),a.lineTo(6,0),a.lineTo(9.5,2.2),a.lineTo(-8.6,2.2);let l=new Vn(a,{depth:4.4,bevelEnabled:!1});l.translate(0,0,-2.2),o.add("kamen",l,s%2?"#e9edf4":"#27406e"),o.box("kamen","#fff6e6",-1,2.2,0,11,.4,4),o.box("svet","#ffbe6a",-1,2.7,0,10.4,1.3,3.5),o.box("kamen",s%2?"#c43b4c":"#f0f2f6",-1,4,0,11.6,.35,4.2);for(let c=0;c<5;c++)o.box("svet","#ff9a4a",-6+c*2.6,4.5,0,.3,.3,.3);return o.mesh(t,r),i.add(r),{g:r,c:new er(n.map(c=>new O(c[0],.1,c[1]))),f:qe(),v:5+s}})}var _c,mp=Be(()=>{vr();sn();Ii();ou();_c=class{constructor(t,e,n){this.n=e,this.j=0;let s=new be;this.P=new Float32Array(e*3),this.V=new Float32Array(e*3),this.C=new Float32Array(e*3),this.B=new Float32Array(e*2).fill(-1e4),this.a=[["position",this.P,3],["aV",this.V,3],["color",this.C,3],["aB",this.B,2]].map(([r,o,a])=>{let l=new Ge(o,a);return l.usage=Ph,s.setAttribute(r,l),l}),this.m=new $n(s,new Ae({uniforms:{...le,uR:{value:n}},transparent:!0,depthWrite:!1,blending:Nn,vertexShader:"attribute vec3 aV,color;attribute vec2 aB;uniform float uT,uR,uPx;varying vec3 vC;varying float vA;void main(){float t=uT-aB.x,k=t/aB.y;vC=color;vA=(k<0.||k>1.)?0.:pow(1.-k,1.4)*(.7+.3*sin(uT*21.+aB.x*77.+position.x*9.));float e=(1.-exp(-t*1.5))/1.5;vec3 p=position+aV*e;p.y-=1.6*t*t*step(3.,length(aV));vec4 v=viewMatrix*vec4(p,1.);gl_Position=vA<=0.?vec4(9.,9.,9.,1.):projectionMatrix*v;gl_PointSize=clamp(uR*uPx/-v.z*(length(aV)>8.?2.6:1.),1.5,60.);}",fragmentShader:"varying vec3 vC;varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vC*(exp(-d*d*16.)*3.+exp(-d*d*4.)*.35)*vA*smoothstep(1.,.7,d),1.);}"})),this.m.frustumCulled=!1,t.add(this.m)}add(t,e,n,s,r,o,a,l,c){let u=this.j++%this.n,f=u*3;this.P.set([t,e,n],f),this.V.set([s,r,o],f),this.C.set([a.r,a.g,a.b],f),this.B.set([l,c],u*2),this.gr=1}upd(){this.gr&&(this.a.forEach(t=>t.needsUpdate=!0),this.gr=0)}}});var Di,du,k_,yc,gp=Be(()=>{Di="Kevin MacLeod",du={lo:["\u041B\u043E\u0443-\u0444\u0430\u0439",[["lo1","summer sunset","AvapXia"],["lo2","resetting my sleep schedule","AvapXia"],["lo3","Streetlight Star","Joseph Sacco"],["lo4","Night Song","Joseph Sacco"],["lo5","Looking Sharp","Joseph Sacco"]]],dj:["\u0414\u0438\u0434\u0436\u0435\u0439\u0441\u043A\u0438\u0439 \u0441\u0435\u0442",[["dj1","Night City","ENDRUDARK"],["dj2","Dreams","ENDRUDARK"],["dj3","Dimension","Creo"],["dj4","Vanishing Horizon","Jason Shaw"],["dj5","Time Passing By","Jason Shaw"],["dj6","Voltaic",Di]]],ha:["\u0425\u0430\u0443\u0441",[["ha1","jazz 54","Ratio"],["ha2","house in charge","Ratio"],["ha3","inside the desk","Ratio"],["ha4","Invisible","Camilla North x Jens East"],["ha5","Pulse Of Sunset","BFCMUSIC"]]],ja:["\u0414\u0436\u0430\u0437",[["ja1","Ahmad","William Ross Chernoff\u2019s Nomads"],["ja2","Aim to Stay","William Ross Chernoff\u2019s Nomads"],["ja3","Dances and Dames",Di],["ja4","I Knew a Guy",Di],["ja5","Garden Blossoms","Ignacio Tapia Carmagnani"],["ja6","Off to Osaka",Di]]],kl:["\u041A\u043B\u0430\u0441\u0441\u0438\u043A\u0430",[["kl1","\u0413\u0438\u043C\u043D\u043E\u043F\u0435\u0434\u0438\u044F \u2116 1, \u0421\u0430\u0442\u0438",Di],["kl2","\u0422\u0430\u043D\u0435\u0446 \u0444\u0435\u0438 \u0414\u0440\u0430\u0436\u0435, \u0427\u0430\u0439\u043A\u043E\u0432\u0441\u043A\u0438\u0439",Di],["kl3","\u0412 \u043F\u0435\u0449\u0435\u0440\u0435 \u0433\u043E\u0440\u043D\u043E\u0433\u043E \u043A\u043E\u0440\u043E\u043B\u044F, \u0413\u0440\u0438\u0433",Di],["kl4","\u041A\u0430\u043D\u043E\u043D, \u041F\u0430\u0445\u0435\u043B\u044C\u0431\u0435\u043B\u044C",Di],["kl5","\u0413\u0438\u043C\u043D\u043E\u043F\u0435\u0434\u0438\u044F \u2116 3, \u0421\u0430\u0442\u0438",Di]]],sl:["\u0421\u043B\u0443\u0447\u0430\u0439\u043D\u043E",null]};du.sl[1]=Object.values(du).flatMap(i=>i[1]||[]);k_=i=>{i=[...i];for(let t=i.length-1;t>0;t--){let e=Math.random()*(t+1)|0;[i[t],i[e]]=[i[e],i[t]]}return i},yc=class{constructor(){this.on=!0,this.n="lo",this.oh=[],this.A=[],this.naTrek=()=>{}}start(){let t=this.x||(this.x=new(window.AudioContext||window.webkitAudioContext));if(t.resume(),this.g)return;this.g=t.createGain(),this.g.gain.value=this.on?1:0,this.g.connect(t.destination);let e=t.sampleRate*3,n=t.createBuffer(1,e,t.sampleRate),s=n.getChannelData(0),r=0;for(let a=0;a<e;a++)r=r*.97+(Math.random()*2-1)*.03,s[a]=r*6;for(let a=0;a<4e3;a++)s[a]=s[a]*a/4e3+s[e-4e3+a]*(1-a/4e3);let o=t.createBufferSource();o.buffer=n,o.loop=!0,o.loopEnd=(e-4e3)/t.sampleRate,this.f=t.createBiquadFilter(),this.f.type="bandpass",this.f.Q.value=.6,this.w=t.createGain(),this.w.gain.value=0,o.connect(this.f).connect(this.w).connect(this.g),o.start();for(let a=0;a<2;a++){let l=new Audio;l.preload="auto",l.crossOrigin="anonymous";let c=t.createGain();c.gain.value=0,t.createMediaElementSource(l).connect(c).connect(this.g),l.addEventListener("ended",()=>{this.A[this.k]?.a===l&&this.dalshe()}),l.addEventListener("timeupdate",()=>{this.A[this.k]?.a===l&&l.duration&&l.duration-l.currentTime<4.5&&!l.konec&&(l.konec=1,this.dalshe())}),l.addEventListener("error",()=>{this.A[this.k]?.a===l&&(this.sboj=(this.sboj||0)+1)<4&&setTimeout(()=>this.dalshe(),800)}),l.addEventListener("playing",()=>this.sboj=0),this.A.push({a:l,g:c})}this.k=0,this.dalshe(1.2)}nastr(t){this.n=t,this.oh=[],this.g&&this.dalshe()}dalshe(t=3.5){if(!this.g)return;this.oh.length||(this.oh=k_(du[this.n][1]),this.t&&this.oh[0][0]===this.t[0]&&this.oh.push(this.oh.shift()));let e=this.t=this.oh.shift(),n=this.A[this.k],s=this.A[this.k=1-this.k],r=this.x.currentTime;this.ramp(n.g,0,t),clearTimeout(this.st),this.st=setTimeout(()=>{this.A[this.k]!==n&&n.a.pause()},t*1e3+80),s.a.konec=0,s.a.src="muz/"+e[0]+".mp3",s.g.gain.cancelScheduledValues(r),s.g.gain.setValueAtTime(0,r),this.ramp(s.g,.5,t),this.on&&!this.tih&&s.a.play().catch(()=>{}),this.naTrek(e)}ramp(t,e,n){let s=this.x.currentTime,r=t.gain.value;t.gain.cancelScheduledValues(s),t.gain.setValueAtTime(r,s),t.gain.linearRampToValueAtTime(e,s+n)}veter(t,e){if(!this.w)return;let n=this.x.currentTime;this.w.gain.setTargetAtTime(.03+t*.16,n,.3),this.f.frequency.setTargetAtTime(260+t*900+e*120,n,.3)}zvon(t=[0,4,7,11,14,19],e=1){if(!this.g||!this.on)return;let n=this.x;t.forEach((s,r)=>{for(let[o,a]of[[1,.13],[2.76,.035]]){let l=n.createOscillator(),c=n.createGain(),u=n.currentTime+r*.095;l.frequency.value=587.3*2**(s/12)*o,c.gain.setValueAtTime(0,u),c.gain.linearRampToValueAtTime(a*e,u+.012),c.gain.exponentialRampToValueAtTime(4e-4,u+2.2),l.connect(c).connect(this.g),l.start(u),l.stop(u+2.3)}})}buh(){if(!this.g||!this.on)return;let t=this.x,e=t.createOscillator(),n=t.createGain(),s=t.currentTime;e.frequency.setValueAtTime(110,s),e.frequency.exponentialRampToValueAtTime(34,s+.35),n.gain.setValueAtTime(.22,s),n.gain.exponentialRampToValueAtTime(.001,s+.6),e.connect(n).connect(this.g),e.start(),e.stop(s+.7)}myau(t=0){if(!this.g||!this.on)return;let e=this.x,n=[[.72,430,640,360,0,0],[.42,560,820,610,0,0],[1.15,380,600,290,14,.05],[.34,620,760,480,0,0],[.95,470,900,420,22,.08],[.6,360,470,520,9,.03]][t%6],[s,r,o,a,l,c]=n,u=e.currentTime+.02,f=e.createOscillator(),d=e.createOscillator(),h=e.createGain(),p=e.createGain(),_=(v,S)=>{v.setValueAtTime(r*S,u),v.linearRampToValueAtTime(o*S,u+s*.34),v.linearRampToValueAtTime(o*.93*S,u+s*.55),v.exponentialRampToValueAtTime(a*S,u+s)};f.type="sawtooth",d.type="triangle",_(f.frequency,1),_(d.frequency,1.004);let x=e.createGain();if(x.gain.value=.5,f.connect(h),d.connect(x).connect(h),l){let v=e.createOscillator(),S=e.createGain();v.frequency.value=6.5,S.gain.value=l,v.connect(S),S.connect(f.frequency),S.connect(d.frequency),v.start(u),v.stop(u+s)}if(c){let v=e.createBuffer(1,e.sampleRate*s|0,e.sampleRate),S=v.getChannelData(0);for(let y=0;y<S.length;y++)S[y]=Math.random()*2-1;let M=e.createBufferSource(),T=e.createGain();T.gain.value=c,M.buffer=v,M.connect(T).connect(h),M.start(u)}for(let[v,S,M]of[[5,1,[320,980,1050,420]],[7,.75,[1900,2300,1750,900]],[9,.32,[3100,3500,3200,2700]]]){let T=e.createBiquadFilter(),y=e.createGain();T.type="bandpass",T.Q.value=v,y.gain.value=S,T.frequency.setValueAtTime(M[0],u),T.frequency.linearRampToValueAtTime(M[1],u+s*.3),T.frequency.linearRampToValueAtTime(M[2],u+s*.6),T.frequency.linearRampToValueAtTime(M[3],u+s),h.connect(T).connect(y).connect(p)}p.gain.setValueAtTime(0,u),p.gain.linearRampToValueAtTime(.18,u+.06),p.gain.linearRampToValueAtTime(.62,u+s*.32),p.gain.linearRampToValueAtTime(.5,u+s*.62),p.gain.exponentialRampToValueAtTime(.002,u+s),p.connect(this.g);for(let v of[f,d])v.start(u),v.stop(u+s+.05);let m=this.A[this.k]?.g;m&&m.gain.value>.3&&(this.ramp(m,.22,.08),setTimeout(()=>{this.A[this.k]?.g===m&&this.ramp(m,.5,.7)},s*1e3))}tish(t){if(this.tih=t,!this.g)return;let e=this.A[this.k].a;t?(this.x.suspend(),this.A.forEach(n=>n.a.pause())):(this.x.resume(),this.on&&e.play().catch(()=>{}))}vkl(t){if(this.on=t,!this.g)return;this.g.gain.setTargetAtTime(t?1:0,this.x.currentTime,.1);let e=this.A[this.k].a;t?(this.x.resume(),e.play().catch(()=>{})):setTimeout(()=>{this.on||this.A.forEach(n=>n.a.pause())},500)}}});function H_(i,t,e,n){let s=e.x-i.x,r=e.z-i.z,o=Math.hypot(s,r),a=(t*i.r-n*e.r)/o;if(Math.abs(a)>=1||o<1)return null;let l=Math.atan2(r,s)+Math.asin(a)*1,c=Math.cos(l),u=Math.sin(l),f=-u,d=c;return{ux:c,uz:u,p:[i.x-t*i.r*f,i.z-t*i.r*d],q:[e.x-n*e.r*f,e.z-n*e.r*d],L:0}}function X_(i,t,e){let n=-Math.sin(i.yaw),s=-Math.cos(i.yaw),r=t.length,o=null,a=[1,-1].map(h=>({c:{x:i.x-h*-1*0+-s*h*60,z:i.z+n*h*60,r:60},s:h,cost:0,pr:null,p:[i.x,i.z]}));for(let h=0;h<r;h++){let p=[];for(let _ of[1,-1]){let x=null;for(let m of a){let v=H_(m.c,m.s,t[h],_);if(!v)continue;let[S,M]=W_(m.c,m.s,m.p,v.p),T=Math.hypot(v.q[0]-v.p[0],v.q[1]-v.p[1]),y=m.cost+M*m.c.r+T;h>0&&(M<1.7&&(y+=(1.7-M)*900),M>5.2&&(y+=(M-5.2)*200)),(!x||y<x.cost)&&(x={c:t[h],s:_,cost:y,pr:m,p:v.q,k:v,A:S,d:M,i:h})}x&&p.push(x)}if(!p.length){let _=a[0];p.push({c:t[h],s:1,cost:_.cost+1e4,pr:_,p:[t[h].x+t[h].r,t[h].z],k:null,A:0,d:0,i:h})}a=p}o=a.reduce((h,p)=>p.cost<h.cost?p:h);let l=[];for(let h=o;h.pr;h=h.pr)l.unshift(h);let c=[],u=8,f=(h,p,_,x)=>c.push({x:h,z:p,k:_,d:x});for(let h of l){let p=h.pr;if(h.k){let _=Math.max(1,Math.ceil(h.d*p.c.r/u));for(let v=0;v<_;v++){let S=h.A+p.s*h.d*v/_;f(p.c.x+Math.cos(S)*p.c.r,p.c.z+Math.sin(S)*p.c.r,h.i-1,1)}let x=Math.hypot(h.k.q[0]-h.k.p[0],h.k.q[1]-h.k.p[1]),m=Math.max(1,Math.round(x/u));for(let v=0;v<m;v++)f(h.k.p[0]+(h.k.q[0]-h.k.p[0])*v/m,h.k.p[1]+(h.k.q[1]-h.k.p[1])*v/m,h.i,0)}else{let _=Math.hypot(h.p[0]-p.p[0],h.p[1]-p.p[1]),x=Math.max(1,Math.round(_/u));for(let m=0;m<x;m++)f(p.p[0]+(h.p[0]-p.p[0])*m/x,p.p[1]+(h.p[1]-p.p[1])*m/x,h.i,0)}}{let h=Math.atan2(o.p[1]-o.c.z,o.p[0]-o.c.x),p=Math.ceil(4.4*o.c.r/u);for(let _=0;_<=p;_++){let x=h+o.s*4.4*_/p;f(o.c.x+Math.cos(x)*o.c.r,o.c.z+Math.sin(x)*o.c.r,r-1,1)}}let d=0;c.forEach((h,p)=>{p&&(d+=Math.hypot(h.x-c[p-1].x,h.z-c[p-1].z)),h.s=d});for(let h=0;h<c.length;){let p=h;for(;p<c.length&&c[p].d===c[h].d&&c[p].k===c[h].k;)p++;let _=c[p-1].s-c[h].s;for(let x=h;x<p;x++){let m=c[x];if(m.d)m.y=m.k<0?i.y:t[m.k].y,m.v=m.k<0?34:27;else{let v=m.k>0?t[m.k-1].y:i.y,S=t[m.k].y,M=(x-h)/Math.max(1,p-h);m.y=Math.max(v+(S-v)*M,Math.min(210,50+_*.045,S+Math.max(0,c[p-1].s-m.s-40)*.27)),m.v=Wo(30+_*.055,32,150)}}h=p}for(let h of c)h.y=Math.max(h.y,e(h.x,h.z)+13);c[0].y=Math.min(c[0].y,Math.max(i.y,e(i.x,i.z)+3));for(let h=1;h<c.length;h++)c[h].y=Math.max(c[h].y,c[h-1].y-(c[h].s-c[h-1].s)*.32);for(let h=c.length-2;h>0;h--)c[h].y=Math.max(c[h].y,c[h+1].y-(c[h+1].s-c[h].s)*.36);for(let h=0;h<2;h++){let p=c.map(_=>_.y);for(let _=3;_<c.length-3;_++){let x=0;for(let m=-3;m<=3;m++)x+=p[_+m];c[_].y=Math.max(x/7,e(c[_].x,c[_].z)+7)}}for(let h=1;h<c.length;h++)c[h].v=Math.min(c[h].v,Math.sqrt(c[h-1].v**2+44*(c[h].s-c[h-1].s)));for(let h=c.length-2;h>=0;h--)c[h].v=Math.min(c[h].v,Math.sqrt(c[h+1].v**2+34*(c[h+1].s-c[h].s)));return c}var Wo,G_,Mc,an,V_,Mr,W_,Sc,pu=Be(()=>{sn();Ii();Wo=(i,t,e)=>Math.max(t,Math.min(e,i)),G_=i=>Math.atan2(Math.sin(i),Math.cos(i)),Mc=Math.PI*2,an={isaak:["\u0418\u0441\u0430\u0430\u043A\u0438\u0435\u0432\u0441\u043A\u0438\u0439 \u0441\u043E\u0431\u043E\u0440",-48,547,108,72,"\u041F\u043E\u0441\u0442\u0440\u043E\u0435\u043D \u043F\u043E \u043F\u0440\u043E\u0435\u043A\u0442\u0443 \u041E\u0433\u044E\u0441\u0442\u0430 \u041C\u043E\u043D\u0444\u0435\u0440\u0440\u0430\u043D\u0430. \u042D\u0442\u043E \u0443\u0436\u0435 \u0447\u0435\u0442\u0432\u0451\u0440\u0442\u044B\u0439 \u0445\u0440\u0430\u043C \u0432 \u0447\u0435\u0441\u0442\u044C \u0418\u0441\u0430\u0430\u043A\u0438\u044F \u0414\u0430\u043B\u043C\u0430\u0442\u0441\u043A\u043E\u0433\u043E \u0432 \u0433\u043E\u0440\u043E\u0434\u0435."],vsad:["\u041C\u0435\u0434\u043D\u044B\u0439 \u0432\u0441\u0430\u0434\u043D\u0438\u043A",-268,290,58,26,"\u041F\u0430\u043C\u044F\u0442\u043D\u0438\u043A \u043E\u0442\u043B\u0438\u0442 \u0438\u0437 \u0431\u0440\u043E\u043D\u0437\u044B. \u041C\u0435\u0434\u043D\u044B\u043C \u0435\u0433\u043E \u0441\u0434\u0435\u043B\u0430\u043B\u0430 \u043F\u043E\u044D\u043C\u0430 \u041F\u0443\u0448\u043A\u0438\u043D\u0430."],admir:["\u0410\u0434\u043C\u0438\u0440\u0430\u043B\u0442\u0435\u0439\u0441\u0442\u0432\u043E",93,172,88,60,"\u041D\u0430\u0447\u0438\u043D\u0430\u043B\u043E\u0441\u044C \u043A\u0430\u043A \u043A\u043E\u0440\u0430\u0431\u0435\u043B\u044C\u043D\u0430\u044F \u0432\u0435\u0440\u0444\u044C. \u041A\u043E\u0440\u0430\u0431\u043B\u0438\u043A \u043D\u0430 \u0448\u043F\u0438\u043B\u0435 \u0441\u0442\u0430\u043B \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u043C \u0433\u043E\u0440\u043E\u0434\u0430."],dvor:["\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u044C",492,-5,95,46,"\u0410\u043B\u0435\u043A\u0441\u0430\u043D\u0434\u0440\u043E\u0432\u0441\u043A\u0443\u044E \u043A\u043E\u043B\u043E\u043D\u043D\u0443 \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u043B\u0438 \u0432 1834 \u0433\u043E\u0434\u0443 \u0432 \u043F\u0430\u043C\u044F\u0442\u044C \u043E \u043F\u043E\u0431\u0435\u0434\u0435 \u043D\u0430\u0434 \u041D\u0430\u043F\u043E\u043B\u0435\u043E\u043D\u043E\u043C."],dvmost:["\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0439 \u043C\u043E\u0441\u0442",58,-240,92,40,"\u041F\u044F\u0442\u044C \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u0432, 267,5 \u043C\u0435\u0442\u0440\u0430. \u0421\u0440\u0435\u0434\u043D\u0438\u0439 \u043F\u0440\u043E\u043B\u0451\u0442 \u043D\u043E\u0447\u044C\u044E \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u0435\u0442\u0441\u044F \u0434\u0432\u0443\u043C\u044F \u043A\u0440\u044B\u043B\u044C\u044F\u043C\u0438."],strelka:["\u0421\u0442\u0440\u0435\u043B\u043A\u0430 \u0412\u0430\u0441\u0438\u043B\u044C\u0435\u0432\u0441\u043A\u043E\u0433\u043E \u043E\u0441\u0442\u0440\u043E\u0432\u0430",-6,-457,96,42,"\u0414\u043E 1885 \u0433\u043E\u0434\u0430 \u0437\u0434\u0435\u0441\u044C \u0431\u044B\u043B \u043C\u043E\u0440\u0441\u043A\u043E\u0439 \u043F\u043E\u0440\u0442, \u0430 \u0420\u043E\u0441\u0442\u0440\u0430\u043B\u044C\u043D\u044B\u0435 \u043A\u043E\u043B\u043E\u043D\u043D\u044B \u0441\u043B\u0443\u0436\u0438\u043B\u0438 \u0435\u043C\u0443 \u0444\u043E\u043D\u0430\u0440\u044F\u043C\u0438."],petro:["\u041F\u0435\u0442\u0440\u043E\u043F\u0430\u0432\u043B\u043E\u0432\u0441\u043A\u0430\u044F \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u044C",504,-1234,112,74,"\u0417\u0430\u043B\u043E\u0436\u0435\u043D\u0430 27 \u043C\u0430\u044F 1703 \u0433\u043E\u0434\u0430. \u042D\u0442\u043E\u0442 \u0434\u0435\u043D\u044C \u0441\u0447\u0438\u0442\u0430\u044E\u0442 \u0434\u043D\u0451\u043C \u0440\u043E\u0436\u0434\u0435\u043D\u0438\u044F \u041F\u0435\u0442\u0435\u0440\u0431\u0443\u0440\u0433\u0430."],avrora:["\u041A\u0440\u0435\u0439\u0441\u0435\u0440 \xAB\u0410\u0432\u0440\u043E\u0440\u0430\xBB",1718,-1829,82,30,"\u0425\u043E\u043B\u043E\u0441\u0442\u043E\u0439 \u0432\u044B\u0441\u0442\u0440\u0435\u043B \u0435\u0433\u043E \u043F\u0443\u0448\u043A\u0438 \u043E\u0441\u0435\u043D\u044C\u044E 1917 \u0433\u043E\u0434\u0430 \u0441\u0442\u0430\u043B \u0441\u0438\u0433\u043D\u0430\u043B\u043E\u043C \u043A \u0448\u0442\u0443\u0440\u043C\u0443 \u0417\u0438\u043C\u043D\u0435\u0433\u043E."],spas:["\u0421\u043F\u0430\u0441 \u043D\u0430 \u041A\u0440\u043E\u0432\u0438",1219,-118,76,56,"\u0421\u0442\u043E\u0438\u0442 \u043D\u0430 \u0442\u043E\u043C \u043C\u0435\u0441\u0442\u0435, \u0433\u0434\u0435 1 \u043C\u0430\u0440\u0442\u0430 1881 \u0433\u043E\u0434\u0430 \u0441\u043C\u0435\u0440\u0442\u0435\u043B\u044C\u043D\u043E \u0440\u0430\u043D\u0438\u043B\u0438 \u0410\u043B\u0435\u043A\u0441\u0430\u043D\u0434\u0440\u0430 II. \u0412\u044B\u0441\u043E\u0442\u0430 81 \u043C\u0435\u0442\u0440."],kazan:["\u041A\u0430\u0437\u0430\u043D\u0441\u043A\u0438\u0439 \u0441\u043E\u0431\u043E\u0440",985,520,92,60,"\u0415\u0433\u043E \u043F\u043E\u0441\u0442\u0440\u043E\u0438\u043B \u0410\u043D\u0434\u0440\u0435\u0439 \u0412\u043E\u0440\u043E\u043D\u0438\u0445\u0438\u043D. \u0412 1813 \u0433\u043E\u0434\u0443 \u0437\u0434\u0435\u0441\u044C \u043F\u043E\u0445\u043E\u0440\u043E\u043D\u0438\u043B\u0438 \u041A\u0443\u0442\u0443\u0437\u043E\u0432\u0430."],marind:["\u041C\u0430\u0440\u0438\u0438\u043D\u0441\u043A\u0438\u0439 \u0434\u0432\u043E\u0440\u0435\u0446",155,919,90,44,"\u0421\u0432\u0430\u0434\u0435\u0431\u043D\u044B\u0439 \u043F\u043E\u0434\u0430\u0440\u043E\u043A \u041D\u0438\u043A\u043E\u043B\u0430\u044F I \u0434\u043E\u0447\u0435\u0440\u0438 \u041C\u0430\u0440\u0438\u0438, \u0432 \u0435\u0451 \u0447\u0435\u0441\u0442\u044C \u0438 \u043D\u0430\u0437\u0432\u0430\u043D."],nikol:["\u041D\u0438\u043A\u043E\u043B\u044C\u0441\u043A\u0438\u0439 \u043C\u043E\u0440\u0441\u043A\u043E\u0439 \u0441\u043E\u0431\u043E\u0440",-385,1837,85,56,"\u0421\u043E\u0431\u043E\u0440 \u043C\u043E\u0440\u044F\u043A\u043E\u0432 \u0438 \u043E\u0434\u0438\u043D \u0438\u0437 \u0441\u0430\u043C\u044B\u0445 \u044F\u0440\u043A\u0438\u0445 \u043F\u0430\u043C\u044F\u0442\u043D\u0438\u043A\u043E\u0432 \u0435\u043B\u0438\u0437\u0430\u0432\u0435\u0442\u0438\u043D\u0441\u043A\u043E\u0433\u043E \u0431\u0430\u0440\u043E\u043A\u043A\u043E."],troic:["\u0422\u0440\u043E\u0438\u0446\u0435-\u0418\u0437\u043C\u0430\u0439\u043B\u043E\u0432\u0441\u043A\u0438\u0439 \u0441\u043E\u0431\u043E\u0440",-64,2510,90,64,"\u041F\u043E\u043B\u043A\u043E\u0432\u043E\u0439 \u0441\u043E\u0431\u043E\u0440 \u043B\u0435\u0439\u0431-\u0433\u0432\u0430\u0440\u0434\u0438\u0438 \u0418\u0437\u043C\u0430\u0439\u043B\u043E\u0432\u0441\u043A\u043E\u0433\u043E \u043F\u043E\u043B\u043A\u0430, \u043E\u0442\u0441\u044E\u0434\u0430 \u0438 \u0438\u043C\u044F."],lavra:["\u0410\u043B\u0435\u043A\u0441\u0430\u043D\u0434\u0440\u043E-\u041D\u0435\u0432\u0441\u043A\u0430\u044F \u043B\u0430\u0432\u0440\u0430",4553,1993,105,60,"\u041F\u0435\u0440\u0432\u044B\u0439 \u0438 \u0441\u0430\u043C\u044B\u0439 \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u043C\u043E\u043D\u0430\u0441\u0442\u044B\u0440\u044C \u0433\u043E\u0440\u043E\u0434\u0430. \u041B\u0430\u0432\u0440\u043E\u0439 \u043E\u043D \u0441\u0442\u0430\u043B \u0432 1797 \u0433\u043E\u0434\u0443."],tavr:["\u0422\u0430\u0432\u0440\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0434\u0432\u043E\u0440\u0435\u0446",3847,-1001,100,46,"\u041F\u043E\u0441\u0442\u0440\u043E\u0435\u043D \u0418\u0432\u0430\u043D\u043E\u043C \u0421\u0442\u0430\u0440\u043E\u0432\u044B\u043C \u0434\u043B\u044F \u043A\u043D\u044F\u0437\u044F \u041F\u043E\u0442\u0451\u043C\u043A\u0438\u043D\u0430. \u0421 1906 \u0433\u043E\u0434\u0430 \u0437\u0434\u0435\u0441\u044C \u0437\u0430\u0441\u0435\u0434\u0430\u043B\u0430 \u0413\u043E\u0441\u0443\u0434\u0430\u0440\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F \u0434\u0443\u043C\u0430."],smol:["\u0421\u043C\u043E\u043B\u044C\u043D\u044B\u0439 \u0441\u043E\u0431\u043E\u0440",4932,-1102,100,72,"\u0420\u0430\u0441\u0442\u0440\u0435\u043B\u043B\u0438 \u0437\u0430\u0434\u0443\u043C\u0430\u043B \u0440\u044F\u0434\u043E\u043C \u043E\u0433\u0440\u043E\u043C\u043D\u0443\u044E \u043A\u043E\u043B\u043E\u043A\u043E\u043B\u044C\u043D\u044E, \u043D\u043E \u0435\u0451 \u0442\u0430\u043A \u0438 \u043D\u0435 \u043F\u043E\u0441\u0442\u0440\u043E\u0438\u043B\u0438."],mram:["\u041C\u0440\u0430\u043C\u043E\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440\u0435\u0446",1097,-686,85,44,"\u0421 1992 \u0433\u043E\u0434\u0430 \u044D\u0442\u043E \u0444\u0438\u043B\u0438\u0430\u043B \u0420\u0443\u0441\u0441\u043A\u043E\u0433\u043E \u043C\u0443\u0437\u0435\u044F."],mihz:["\u041C\u0438\u0445\u0430\u0439\u043B\u043E\u0432\u0441\u043A\u0438\u0439 \u0437\u0430\u043C\u043E\u043A",1712,-155,88,48,"\u041F\u0430\u0432\u0435\u043B I \u043F\u043E\u0441\u0442\u0440\u043E\u0438\u043B \u0435\u0433\u043E \u043A\u0430\u043A \u0437\u0430\u043C\u043E\u043A \u043D\u0430 \u0432\u043E\u0434\u0435 \u0438 \u0431\u044B\u043B \u0443\u0431\u0438\u0442 \u0437\u0434\u0435\u0441\u044C 12 \u043C\u0430\u0440\u0442\u0430 1801 \u0433\u043E\u0434\u0430."],blag:["\u0411\u043B\u0430\u0433\u043E\u0432\u0435\u0449\u0435\u043D\u0441\u043A\u0438\u0439 \u043C\u043E\u0441\u0442",-965,481,105,42,"\u041F\u0435\u0440\u0432\u044B\u0439 \u043F\u043E\u0441\u0442\u043E\u044F\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0447\u0435\u0440\u0435\u0437 \u041D\u0435\u0432\u0443. \u0415\u0433\u043E \u043E\u0442\u043A\u0440\u044B\u043B\u0438 \u0432 1850 \u0433\u043E\u0434\u0443."],birzh:["\u0411\u0438\u0440\u0436\u0435\u0432\u043E\u0439 \u043C\u043E\u0441\u0442",-205,-792,95,40,"\u0414\u043E 1989 \u0433\u043E\u0434\u0430 \u043D\u0430\u0437\u044B\u0432\u0430\u043B\u0441\u044F \u043C\u043E\u0441\u0442\u043E\u043C \u0421\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u0435\u0439."],tuch:["\u0422\u0443\u0447\u043A\u043E\u0432 \u043C\u043E\u0441\u0442",-1200,-1130,95,40,"\u041F\u0435\u0440\u0435\u043A\u0438\u043D\u0443\u0442 \u0447\u0435\u0440\u0435\u0437 \u041C\u0430\u043B\u0443\u044E \u041D\u0435\u0432\u0443 \u0441 \u0412\u0430\u0441\u0438\u043B\u044C\u0435\u0432\u0441\u043A\u043E\u0433\u043E \u043E\u0441\u0442\u0440\u043E\u0432\u0430 \u043D\u0430 \u041F\u0435\u0442\u0440\u043E\u0433\u0440\u0430\u0434\u0441\u043A\u0443\u044E \u0441\u0442\u043E\u0440\u043E\u043D\u0443."],troim:["\u0422\u0440\u043E\u0438\u0446\u043A\u0438\u0439 \u043C\u043E\u0441\u0442",1138,-1088,120,44,"\u0414\u043E 1965 \u0433\u043E\u0434\u0430 \u0431\u044B\u043B \u0441\u0430\u043C\u044B\u043C \u0434\u043B\u0438\u043D\u043D\u044B\u043C \u0432 \u0433\u043E\u0440\u043E\u0434\u0435: 582 \u043C\u0435\u0442\u0440\u0430."],liter:["\u041B\u0438\u0442\u0435\u0439\u043D\u044B\u0439 \u043C\u043E\u0441\u0442",2364,-1398,115,44,"\u0421\u0442\u043E\u0438\u0442 \u043D\u0430\u0434 \u0441\u0430\u043C\u044B\u043C \u0433\u043B\u0443\u0431\u043E\u043A\u0438\u043C \u043C\u0435\u0441\u0442\u043E\u043C \u041D\u0435\u0432\u044B: \u0442\u0430\u043C \u0434\u043E 24 \u043C\u0435\u0442\u0440\u043E\u0432."],ohta:["\u0411\u043E\u043B\u044C\u0448\u0435\u043E\u0445\u0442\u0438\u043D\u0441\u043A\u0438\u0439 \u043C\u043E\u0441\u0442",5257,-412,115,48,"\u041A\u043E\u0433\u0434\u0430-\u0442\u043E \u043D\u043E\u0441\u0438\u043B \u0438\u043C\u044F \u041F\u0435\u0442\u0440\u0430 \u0412\u0435\u043B\u0438\u043A\u043E\u0433\u043E. \u041C\u0430\u0448\u0438\u043D\u044B \u0435\u0434\u0443\u0442 \u043F\u043E \u043D\u0438\u0437\u0443, \u043C\u0435\u0436\u0434\u0443 \u0441\u0442\u0430\u043B\u044C\u043D\u044B\u043C\u0438 \u0430\u0440\u043A\u0430\u043C\u0438."],kunst:["\u041A\u0443\u043D\u0441\u0442\u043A\u0430\u043C\u0435\u0440\u0430",-153,-282,70,44,"\u041F\u0435\u0440\u0432\u044B\u0439 \u0432 \u0420\u043E\u0441\u0441\u0438\u0438 \u043F\u0443\u0431\u043B\u0438\u0447\u043D\u044B\u0439 \u043C\u0443\u0437\u0435\u0439. \u0415\u0433\u043E \u043E\u0441\u043D\u043E\u0432\u0430\u043B \u041F\u0451\u0442\u0440 I \u0432 1714 \u0433\u043E\u0434\u0443."],zinger:["\u0414\u043E\u043C \u0417\u0438\u043D\u0433\u0435\u0440\u0430",1054,350,60,48,"\u041F\u043E\u0441\u0442\u0440\u043E\u0435\u043D \u043A 1904 \u0433\u043E\u0434\u0443 \u0434\u043B\u044F \u043A\u043E\u043C\u043F\u0430\u043D\u0438\u0438 \u0448\u0432\u0435\u0439\u043D\u044B\u0445 \u043C\u0430\u0448\u0438\u043D. \u0421 1938 \u0433\u043E\u0434\u0430 \u0437\u0434\u0435\u0441\u044C \xAB\u0414\u043E\u043C \u043A\u043D\u0438\u0433\u0438\xBB."],lahta:["\u041B\u0430\u0445\u0442\u0430-\u0446\u0435\u043D\u0442\u0440",-7206,-5358,170,190,"\u0411\u0430\u0448\u043D\u044F \u0432 462 \u043C\u0435\u0442\u0440\u0430, \u0441\u0430\u043C\u043E\u0435 \u0432\u044B\u0441\u043E\u043A\u043E\u0435 \u0437\u0434\u0430\u043D\u0438\u0435 \u0415\u0432\u0440\u043E\u043F\u044B."],arena:["\u0413\u0430\u0437\u043F\u0440\u043E\u043C \u0410\u0440\u0435\u043D\u0430",-4810,-3757,210,95,"\u0421\u0442\u0430\u0434\u0438\u043E\u043D \u043D\u0430 \u041A\u0440\u0435\u0441\u0442\u043E\u0432\u0441\u043A\u043E\u043C \u043E\u0441\u0442\u0440\u043E\u0432\u0435 \u043F\u0440\u0438\u0434\u0443\u043C\u0430\u043B \u044F\u043F\u043E\u043D\u0441\u043A\u0438\u0439 \u0430\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u043E\u0440 \u041A\u0438\u0441\u0451 \u041A\u0443\u0440\u043E\u043A\u0430\u0432\u0430."]};for(let i in an)an[i]={k:i,im:an[i][0],x:an[i][1],z:an[i][2],r:an[i][3],y:an[i][4],f:an[i][5]};V_={isaak:101,vsad:14,admir:72,dvor:47,strelka:32,petro:122,avrora:26,spas:81,kazan:71,nikol:62,troic:80,smol:94,zinger:62,lahta:462,arena:79,ohta:40};for(let i in an)an[i].vv=V_[i]||20;Mr={top:["\u0422\u043E\u043F-10 \u043C\u0435\u0441\u0442",["isaak","vsad","admir","dvor","dvmost","strelka","petro","avrora","spas","kazan"]],dvorcy:["\u0414\u0432\u043E\u0440\u0446\u044B \u0438 \u0441\u043E\u0431\u043E\u0440\u044B",["marind","nikol","troic","lavra","tavr","smol","mram","mihz"]],mosty:["\u041C\u043E\u0441\u0442\u044B \u0438 \u0432\u043E\u0434\u0430",["blag","dvmost","birzh","tuch","troim","liter","ohta"]],svoboda:["\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043F\u043E\u043B\u0451\u0442",null]};W_=(i,t,e,n)=>{let s=Math.atan2(e[1]-i.z,e[0]-i.x),o=(Math.atan2(n[1]-i.z,n[0]-i.x)-s)*t;return o=(o%Mc+Mc)%Mc,o>Mc-.02&&(o=0),[s,o]};Sc=class{constructor(t,e,n){this.h=(l,c)=>Math.max(t.h(l,c),t.h(l+9,c),t.h(l-9,c),t.h(l,c+9),t.h(l,c-9)),this.P=null,this.M=[],this.n=0,this.i=0;let s=this.N=n?70:110,r=new be;this.a=new Float32Array(s*3);let o=new Float32Array(s);for(let l=0;l<s;l++)o[l]=l/s;r.setAttribute("position",new Ge(this.a,3)),r.setAttribute("f",new Ge(o,1)),this.u={uT:le.uT,uPx:le.uPx,uA:{value:0},uS:{value:0}},this.t=new $n(r,new Ae({uniforms:this.u,transparent:!0,depthWrite:!1,blending:Nn,vertexShader:"attribute float f;uniform float uT,uPx,uS;varying float a;void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;float v=.5+.5*sin(f*38.-uT*6.);a=(.35+.65*v)*smoothstep(0.,.12,f)*(1.-smoothstep(.7,1.,f));gl_PointSize=clamp(uPx*(620.+520.*v)/max(4.,-m.z),2.5*uPx,34.*uPx);}",fragmentShader:"uniform float uA;varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;float g=exp(-d*d*5.)+.9*smoothstep(.42,.2,d);gl_FragColor=vec4(vec3(1.7,1.12,.28)*g*a*uA*(1.-smoothstep(.85,1.,d)),1.);}"})),this.t.frustumCulled=!1,this.t.visible=!1,e.add(this.t);let a=new Xe(1,1,1,20,1,!0);a.translate(0,.5,0),this.st=new ae(a,new Ae({uniforms:this.u,transparent:!0,depthWrite:!1,side:Ye,blending:Nn,vertexShader:"varying vec2 q;varying float k;void main(){q=uv;vec3 n=normalize(normalMatrix*normal);vec4 m=modelViewMatrix*vec4(position,1.);k=abs(dot(n,normalize(m.xyz)));gl_Position=projectionMatrix*m;}",fragmentShader:"uniform float uA,uT;varying vec2 q;varying float k;void main(){float a=pow(1.-q.y,1.6)*k*k*(.8+.2*sin(q.y*40.-uT*3.));gl_FragColor=vec4(vec3(1.,.68,.16)*a*.75*uA,1.);}"})),this.st.frustumCulled=!1,this.st.visible=!1,e.add(this.st)}start(t,e){let n=innerWidth<innerHeight?1.3:1.12;t=t.map(s=>s.ish?s:{...s,r:s.r*n,ish:s}),this.M=t,this.n=0,this.ob=0,this.geroj=null,this.gt=0,this.vsego=t.length,this.kon=!1,this.stroj(e)}stop(){this.P=null,this.t.visible=this.st.visible=!1}stroj(t){let e=this.M.slice(this.n);e.length&&(this.b=this.n,this.P=X_(t,e,this.h),this.i=0)}najti(t){let e=this.P,n=1e9,s=this.i;for(let r=this.i;r<Math.min(e.length,this.i+30);r++){let o=Math.hypot(e[r].x-t.x,e[r].z-t.z);o<n&&(n=o,s=r)}this.i=s,this.otkl=n}tochka(t){let e=this.P,n=this.i;for(;n<e.length-1&&e[n].s<t;)n++;return e[n]}sled(){return this.M[this.n]}shag(t,e){if(!this.P)return-1;this.najti(e);let n=this.P,s=-1;if(this.n<this.M.length){let u=this.M[this.n],f=Math.hypot(u.x-e.x,u.z-e.z),d=n[this.i];(d.d&&d.k===this.n-this.b&&this.otkl<60||f<u.r+35)&&(s=this.n++)}if(this.otkl>90&&(this.tp=(this.tp||0)+t)>1.2&&this.n<this.M.length?(this.tp=0,this.stroj(e)):this.otkl<=90&&(this.tp=0),this.n>=this.M.length&&!this.kon){let u=this.M[this.M.length-1];(this.i>=n.length-6||Math.hypot(u.x-e.x,u.z-e.z)>u.r+260)&&(this.kon=!0)}let r=this.a,o=this.N,a=n[this.i].s+24,l=this.i;for(let u=0;u<o;u++){let f=a+u*5.5;for(;l<n.length-1&&n[l+1].s<f;)l++;let d=n[l],h=n[Math.min(n.length-1,l+1)],p=h.s>d.s?Wo((f-d.s)/(h.s-d.s),0,1):0;r[u*3]=d.x+(h.x-d.x)*p,r[u*3+1]=d.y+(h.y-d.y)*p-1.3,r[u*3+2]=d.z+(h.z-d.z)*p,l>=n.length-1&&(r[u*3+1]=-50)}this.t.geometry.attributes.position.needsUpdate=!0,this.t.visible=!0,this.u.uA.value+=(1-this.u.uA.value)*Math.min(1,t*2);let c=this.sled();if(this.st.visible=!!c,c){let u=Math.hypot(c.x-e.x,c.z-e.z),f=Math.max(3.5,u*.006);this.st.position.set(c.x,0,c.z),this.st.scale.set(f,Math.max(320,u*.28),f)}return s}avto(t,e){let n=this.P,s=n[this.i].s,r=Math.max(24,t.v*.95),o=this.tochka(s+r),a=this.tochka(s+Math.max(16,t.v*.8)),l=o.x-t.x,c=o.z-t.z,u=Math.max(8,Math.hypot(l,c));return t.tempo=a.v*(e?1.45:1),[Wo(-G_(Math.atan2(-l,-c)-t.yaw)*1.9,-1,1),Wo(Math.atan2(o.y-t.y,u)*1.9,-1,1)]}vid(t){let e=this.geroj;if(!e)return null;let n=Math.hypot(e.x-t.x,e.z-t.z),s=1-Wo((n-e.r-200)/170,0,1);return s>0?{m:e,w:s}:null}podlet(t,e){this.gt+=t;let n=this.M[this.ob];if(!n)return null;let s=Math.hypot(n.x-e.x,n.z-e.z);return(!this.ob||this.gt>4.5)&&(this.n>this.ob||s<n.r+190&&(this.gt>6.5||!this.ob))?(this.ob++,this.gt=0,this.geroj=n,n):null}}});var Xo,bc,Sr,Tc,Sn,mu,br,wc,xp=Be(()=>{pu();Xo=13400,bc=9900,Sr=(i,t,e)=>Math.max(t,Math.min(e,i)),Tc="#ffc400",Sn=i=>document.querySelector(i),mu=(i,t)=>{for(let e=0;e<t.length;e+=2)e?i.lineTo(t[e],t[e+1]):i.moveTo(t[e],t[e+1]);i.closePath()},br=(i,t,e,n)=>i+" "+(i%10===1&&i%100!==11?t:i%10>1&&i%10<5&&(i%100<10||i%100>20)?e:n),wc=class{constructor(t,e){this.PL=t,this.tel=e;let n=()=>new Path2D;this.zem=n();for(let s of t.land)for(let r of s)mu(this.zem,r);this.park=n();for(let s of t.parks)mu(this.park,s);this.dor=[n(),n(),n()];for(let s of t.dor){let r=this.dor[s[0]>=16?0:s[0]>=11?1:2],o=s[2];for(let a=0;a<o.length;a+=2)a?r.lineTo(o[a],o[a+1]):r.moveTo(o[a],o[a+1])}this.raj=t.raj.map(([s,r,o,a])=>{let l=n(),c=1e9,u=1e9,f=-1e9,d=-1e9;for(let h of a){mu(l,h);for(let p=0;p<h.length;p+=2)c=Math.min(c,h[p]),f=Math.max(f,h[p]),u=Math.min(u,h[p+1]),d=Math.max(d,h[p+1])}return{im:s,x:r,z:o,kk:a,p:l,a:c,b:u,c:f,d}}),this.mc=Sn("#mk"),this.mt=1,this.ryb=-1,this.im="",this.T=[],this.vybor=null,this.put=null,this.kart=Sn("#karta"),this.kc=Sn("#kcv"),this.otkryta=!1,this.S={x:0,z:-600,k:.05},this.vvod()}rajon(t,e){let n=null,s=1e9;for(let r of this.raj){if(t>r.a&&t<r.c&&e>r.b&&e<r.d){let a=!1;for(let l of r.kk)for(let c=0,u=l.length-2;c<l.length;u=c,c+=2)l[c+1]>e!=l[u+1]>e&&t<(l[u]-l[c])*(e-l[c+1])/(l[u+1]-l[c+1])+l[c]&&(a=!a);if(a)return r.im}let o=Math.hypot(r.x-t,r.z-e);o<s&&(s=o,n=r.im)}return n}fon(t,e,n){t.fillStyle="#4a45a8",t.fill(this.zem,"evenodd"),t.fillStyle="#2f7a78",t.fill(this.park),t.lineJoin=t.lineCap="round";let s=[1.7,1.15,.7],r=n?["#9d97ee","#7770cf",""]:["#c4bfff","#9a93ec","#756ecb"];for(let o=2;o>=0;o--)!r[o]||o===2&&e<.055||(t.strokeStyle=r[o],t.lineWidth=Math.max(s[o]*(n?.55:1)/e,[22,14,9][o]),t.stroke(this.dor[o]));t.strokeStyle="#ffffff70",t.lineWidth=(n?.8:1.6)/e,t.setLineDash([7/e,6/e]);for(let o of this.raj)t.stroke(o.p);t.setLineDash([])}mini(t,e,n){if(this.mt+=t,this.mt<.12)return;this.mt=0;let s=this.mc,r=Math.min(devicePixelRatio||1,2),o=Math.round(s.clientWidth*r);if(!o)return;let a=s.getContext("2d"),l=11200,c=o/2/l;if(this.ryb!==o){this.ryb=o,s.width=s.height=o;let h=this.base=document.createElement("canvas");h.width=h.height=o;let p=h.getContext("2d");p.fillStyle="#12105a",p.fillRect(0,0,o,o),p.translate(o/2,o/2),p.scale(c,c),this.fon(p,c,!0)}a.setTransform(1,0,0,1,0,0),a.drawImage(this.base,0,0);let u=h=>o/2+h*c,f=h=>o/2+h*c;if(n.P){a.strokeStyle=Tc,a.lineWidth=2*r,a.beginPath();for(let h=n.i;h<n.P.length;h+=5){let p=n.P[h];h===n.i?a.moveTo(u(p.x),f(p.z)):a.lineTo(u(p.x),f(p.z))}a.stroke(),n.M.forEach((h,p)=>{a.fillStyle=p<n.n?"#ffffff90":"#fff",a.beginPath(),a.arc(u(h.x),f(h.z),(p===n.n?3.6:2.4)*r,0,7),a.fill()})}this.strelka(a,u(e.x),f(e.z),e.yaw,7.5*r);let d=this.rajon(e.x,e.z);d!==this.im&&(this.im=d,Sn("#rajon").textContent=d+" \u0440\u0430\u0439\u043E\u043D")}strelka(t,e,n,s,r){t.save(),t.translate(e,n),t.rotate(-s),t.fillStyle="#ffc40040",t.beginPath(),t.moveTo(0,0),t.arc(0,0,r*3.4,-Math.PI/2-.45,-Math.PI/2+.45),t.fill(),t.fillStyle=Tc,t.strokeStyle="#0b0838",t.lineWidth=r*.3,t.beginPath(),t.moveTo(0,-r*1.35),t.lineTo(r*.95,r*.9),t.lineTo(0,r*.4),t.lineTo(-r*.95,r*.9),t.closePath(),t.stroke(),t.fill(),t.restore()}otkr(t,e){this.po=t,this.otkryta=!0,this.kart.hidden=!1,document.body.classList.add("naKarte"),e.P&&!e.kon?(this.T=e.M.slice(e.n).map(n=>n.ish||n),this.vybor=null):e.P?this.T.length||this.vzyat("top"):(this.T=[],this.vybor="svoboda"),this.razm(),this.vmestit(),this.spisok(),Sn("#kzak").focus({preventScroll:!0})}zakr(){this.otkryta=!1,this.kart.hidden=!0,document.body.classList.remove("naKarte"),this.zakryli?.()}razm(){let t=this.kc,e=this.D=Math.min(devicePixelRatio||1,2);this.w=t.clientWidth,this.h=t.clientHeight,t.width=this.w*e,t.height=this.h*e;let n=Sn("#kverh").getBoundingClientRect(),s=Sn("#kniz").getBoundingClientRect();this.pol=innerWidth>820?{l:s.right+20,v:30,p:90,n:30}:{l:30,v:n.bottom+30,p:30,n:innerHeight-s.top+30},this.min=Math.min(this.w,this.h)/2/Xo*.8,this.ris()}vmestit(){let t=[...this.T,this.po],e=1e9,n=1e9,s=-1e9,r=-1e9;for(let u of t)e=Math.min(e,u.x),s=Math.max(s,u.x),n=Math.min(n,u.z),r=Math.max(r,u.z);let o=this.pol,a=this.w-o.l-o.p,l=this.h-o.v-o.n,c=Sr(Math.min(a/Math.max(s-e,this.T.length?1500:3600),l/Math.max(r-n,this.T.length?1500:3600))*.86,this.min,.22);this.S={k:c,x:(e+s)/2-(o.l+a/2-this.w/2)/c,z:(n+r)/2-(o.v+l/2-this.h/2)/c},this.ris()}vzyat(t){this.vybor=t;let e=Mr[t][1];this.T=e?e.map(n=>an[n]):[]}ris(){this.ramka||(this.ramka=requestAnimationFrame(()=>{this.ramka=0,this.ris_()}))}e(t,e){let n=this.S;return[(t-n.x)*n.k+this.w/2,(e-n.z)*n.k+this.h/2]}ris_(){let t=this.kc,e=t.getContext("2d"),n=this.D,s=this.S,r=s.k;e.setTransform(n,0,0,n,0,0),e.fillStyle="#12105a",e.fillRect(0,0,this.w,this.h),e.translate(this.w/2,this.h/2),e.scale(r,r),e.translate(-s.x,-s.z),this.fon(e,r),e.setTransform(n,0,0,n,0,0);let o=["#kmas","#kzak","#kverh","#kniz","#kosm"].map(h=>{let p=Sn(h).getBoundingClientRect();return[p.left-4,p.top-4,p.width+8,p.height+8]}),a="Geologica,sans-serif",l=(h,p,_,x)=>{for(let m of o)if(h<m[0]+m[2]&&h+_>m[0]&&p<m[1]+m[3]&&p+x>m[1])return!1;return o.push([h,p,_,x]),!0},c=(h,p,_,x,m)=>{e.font=x,e.lineWidth=5,e.lineJoin="round",e.strokeStyle="#1a1660",e.strokeText(h,p,_),e.fillStyle=m,e.fillText(h,p,_)},u=this.T.map(h=>this.e(h.x,h.z)),f=this.e(this.po.x,this.po.z);u.length&&(e.strokeStyle="#0b0838",e.lineWidth=8,e.lineJoin="round",e.beginPath(),e.moveTo(...f),u.forEach(h=>e.lineTo(...h)),e.stroke(),e.strokeStyle=Tc,e.lineWidth=4,e.stroke()),e.textBaseline="middle",o.push([f[0]-16,f[1]-16,32,32]),u.forEach(h=>o.push([h[0]-16,h[1]-16,32,32]));let d=(h,[p,_],x)=>{e.font=(x?"650 ":"500 ")+"17px "+a;let m=e.measureText(h.im).width;for(let[v,S]of[[21,-12],[-21-m,-12],[-m/2,18],[-m/2,-42]])if(p+v>4&&p+v+m<this.w-4&&l(p+v-2,_+S,m+4,24)){e.textAlign="left",c(h.im,p+v,_+S+12,e.font,x?"#ffe28a":"#fff");return}};for(let h of Object.values(an))if(!this.T.includes(h)){let p=this.e(h.x,h.z);o.push([p[0]-8,p[1]-8,16,16])}this.T.forEach((h,p)=>d(h,u[p],!0)),this.zn=[];for(let h of Object.values(an)){let p=this.e(h.x,h.z);this.zn.push([h,p]),!this.T.includes(h)&&(e.fillStyle="#fff",e.strokeStyle="#0b0838",e.lineWidth=2.5,e.beginPath(),e.arc(p[0],p[1],r>.04?6.5:4.5,0,7),e.stroke(),e.fill(),r>.05&&d(h,p,!1))}e.textAlign="center";for(let h of this.raj){let p=this.e(h.x,h.z);e.font="600 18px "+a;let _=e.measureText(h.im).width;r<.2&&p[0]>_/2&&p[0]<this.w-_/2&&l(p[0]-_/2,p[1]-12,_,24)&&c(h.im,p[0],p[1],e.font,"#cfcbff")}u.forEach((h,p)=>{e.fillStyle=Tc,e.strokeStyle="#0b0838",e.lineWidth=3,e.beginPath(),e.arc(h[0],h[1],15,0,7),e.stroke(),e.fill(),e.fillStyle="#0b0838",e.font="750 17px "+a,e.textAlign="center",e.fillText(p+1,h[0],h[1]+1)}),this.strelka(e,f[0],f[1],this.po.yaw,13)}spisok(){document.querySelectorAll("#kniz [data-m]").forEach(t=>t.setAttribute("aria-pressed",this.vybor===t.dataset.m)),Sn("#kub").disabled=!this.T.length,Sn("#kpod").textContent=this.vybor==="svoboda"||!this.T.length?"\u0429\u0451\u043B\u043A\u043D\u0438 \u043F\u043E \u043A\u0430\u0440\u0442\u0435, \u0438 \u0442\u0443\u0434\u0430 \u043B\u044F\u0436\u0435\u0442 \u043C\u0430\u0440\u0448\u0440\u0443\u0442. \u0422\u043E\u0447\u0435\u043A \u043C\u043E\u0436\u043D\u043E \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E.":this.vybor?`${br(this.T.length,"\u043C\u0435\u0441\u0442\u043E","\u043C\u0435\u0441\u0442\u0430","\u043C\u0435\u0441\u0442")} \u043F\u043E \u043F\u043E\u0440\u044F\u0434\u043A\u0443. \u0429\u0451\u043B\u043A\u043D\u0438 \u043F\u043E \u043A\u0430\u0440\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u0434\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0441\u0432\u043E\u0451.`:`\u0412 \u043C\u0430\u0440\u0448\u0440\u0443\u0442\u0435 ${br(this.T.length,"\u0442\u043E\u0447\u043A\u0430","\u0442\u043E\u0447\u043A\u0438","\u0442\u043E\u0447\u0435\u043A")}. \u0429\u0451\u043B\u043A\u043D\u0438 \u043F\u043E \u0442\u043E\u0447\u043A\u0435, \u0447\u0442\u043E\u0431\u044B \u0443\u0431\u0440\u0430\u0442\u044C \u0435\u0451.`}shelk(t,e){let n=-1,s=24;if(this.T.forEach((r,o)=>{let a=this.e(r.x,r.z),l=Math.hypot(a[0]-t,a[1]-e);l<s&&(s=l,n=o)}),n>=0)this.T=this.T.filter((r,o)=>o!==n);else{let r=null;s=22;for(let[c,u]of this.zn){let f=Math.hypot(u[0]-t,u[1]-e);f<s&&(s=f,r=c)}let o=this.S,a=Sr((t-this.w/2)/o.k+o.x,-bc,bc),l=Sr((e-this.h/2)/o.k+o.z,-bc,bc);if(this.T.length>=30)return;this.T=[...this.T,r||{im:this.rajon(a,l)+" \u0440\u0430\u0439\u043E\u043D",x:a,z:l,r:70,y:55,f:""}]}this.vybor=this.T.length?null:"svoboda",this.spisok(),this.ris()}mas(t,e=this.w/2,n=this.h/2){let s=this.S,r=(e-this.w/2)/s.k+s.x,o=(n-this.h/2)/s.k+s.z;s.k=Sr(s.k*t,this.min,.6),s.x=r-(e-this.w/2)/s.k,s.z=o-(n-this.h/2)/s.k,this.kraj()}kraj(){let t=this.S;t.x=Sr(t.x,-Xo,Xo),t.z=Sr(t.z,-Xo,Xo),this.ris()}vvod(){let t=this.kc,e=new Map,n=0,s=0,r=0,o=!1,a=c=>{let u=t.getBoundingClientRect();return[c.clientX-u.left,c.clientY-u.top]};t.addEventListener("pointerdown",c=>{t.setPointerCapture(c.pointerId);let u=a(c);e.set(c.pointerId,u),e.size===1?(n=0,o=!1,[s,r]=u):o=!0}),t.addEventListener("pointermove",c=>{let u=e.get(c.pointerId);if(!u)return;let f=a(c);if(e.size===1)n=Math.max(n,Math.hypot(f[0]-s,f[1]-r)),n>8&&(this.S.x-=(f[0]-u[0])/this.S.k,this.S.z-=(f[1]-u[1])/this.S.k,this.kraj());else{let d=[...e].find(([_])=>_!==c.pointerId)[1],h=Math.hypot(u[0]-d[0],u[1]-d[1]),p=Math.hypot(f[0]-d[0],f[1]-d[1]);this.S.x-=(f[0]-u[0])/2/this.S.k,this.S.z-=(f[1]-u[1])/2/this.S.k,h>10&&this.mas(p/h,(f[0]+d[0])/2,(f[1]+d[1])/2)}e.set(c.pointerId,f)});let l=c=>{e.has(c.pointerId)&&(e.delete(c.pointerId),!e.size&&!o&&n<=8&&c.type==="pointerup"&&this.shelk(s,r))};t.addEventListener("pointerup",l),t.addEventListener("pointercancel",l),t.addEventListener("wheel",c=>{c.preventDefault(),this.mas(Math.exp(-c.deltaY*(c.deltaMode?.05:.0016)),...a(c))},{passive:!1}),Sn("#kpl").onclick=()=>this.mas(1.5),Sn("#kmi").onclick=()=>this.mas(1/1.5),Sn("#kzak").onclick=()=>this.zakr(),Sn("#kub").onclick=()=>{this.T=[],this.vybor="svoboda",this.spisok(),this.ris()},document.querySelectorAll("#kniz [data-m]").forEach(c=>c.onclick=()=>{this.vzyat(c.dataset.m),this.spisok(),this.vmestit()}),Sn("#klet").onclick=()=>{let c=this.T,u=this.vybor;this.zakr(),this.lety?.(c,u)},addEventListener("keydown",c=>{if(this.otkryta){if(c.key==="Escape"){this.zakr();return}if(c.key==="Tab"){let u=[...this.kart.querySelectorAll("button:not(:disabled)")],f=u[0],d=u[u.length-1];c.shiftKey&&document.activeElement===f?(c.preventDefault(),d.focus()):!c.shiftKey&&document.activeElement===d&&(c.preventDefault(),f.focus())}}}),addEventListener("resize",()=>{this.otkryta&&this.razm()})}}});var Y_=_p(()=>{sn();Cd();Rd();Ld();Nd();Ii();vr();ou();sp();cp();up();mp();gp();pu();xp();iu();var Te=i=>document.querySelector(i),qo=i=>new Ut(i),ts=(i,t,e)=>new O(i,t,e),bn=(i,t,e)=>Math.max(t,Math.min(e,i)),mi=i=>i*i*(3-2*i),Zo=new URLSearchParams(location.search),Ni=matchMedia("(pointer:coarse)").matches,es=matchMedia("(prefers-reduced-motion:reduce)").matches,ei=Zo.get("q")==="low",vp=Zo.get("q")==="foto",gi=vp?{karta:4096,tap:4,otr:512,ms:0,cherez:!1,px:1,sloi:20,ten:2048,aa:0,isk:2500,sn:7e3}:ei?{karta:2048,tap:3,otr:256,ms:0,cherez:!0,px:1,sloi:8,ten:1024,aa:0,isk:1500,sn:2500}:Ni?{karta:2048,tap:5,otr:512,ms:0,cherez:!0,px:Math.min(devicePixelRatio,1.5),sloi:14,ten:2048,aa:2,isk:2500,sn:4e3}:{karta:4096,tap:7,otr:1024,ms:4,cherez:!1,px:Math.min(devicePixelRatio,1.6),sloi:24,ten:4096,aa:4,isk:4e3,sn:9e3},Yt={rezh:Li[Zo.get("rezhim")]?Zo.get("rezhim"):"noch",igra:!1,siurp:0,gotovo:!1},Yo=i=>new Promise(t=>setTimeout(t,i||0)),Tr=i=>{Te("#polosa i").style.transform=`scaleX(${i})`};async function q_(){let i=async(L,j)=>{let yt=await fetch(L);if(!yt.ok)throw Error(L);return yt[j]()},t=0,e=L=>L.then(j=>(Tr(++t/5*.6),j)),[n,s,r,o,a]=await Promise.all([e(i("dannye/karta.json","json")),e(i("dannye/plan.json","json")),e(i("dannye/dal.bin","arrayBuffer")),e(i("dannye/kot.json","json")),e(new ho().loadAsync("kartinki/kover.webp"))]);a.colorSpace=ln,a.anisotropy=8;let l=new cc({canvas:Te("#mir"),antialias:!1,powerPreference:"high-performance"});l.toneMapping=xs,l.shadowMap.enabled=!0,l.shadowMap.type=ms,l.shadowMap.autoUpdate=!1,l.info.autoReset=!1;let c=new Ys,u=new xn(60,1,.8,17e3);await Yo();let f=Zd(n,c,gi);Tr(.72),await Yo();let d=[],h=[],p=tp(n,c,d),_=ep(c,p,h,n);_.dv.set(Li[Yt.rezh].most),Vd(n,c,f.MD,d);let x=Hd(r,c,f.MD),m=Xd(s);Tr(.78),await Yo();let v=hp(n,d,h,x);Tr(.84),await Yo();let S=dp(c,n,v);{let L=[],j=[];for(let pt=0;pt<f.fon.length;pt+=2){L.push(f.fon[pt],8.6,f.fon[pt+1]);let Kt=.75+qe()*.5;j.push(1.5*Kt,.82*Kt,.34*Kt)}for(let pt=0;pt<_.lamp.length;pt+=3)L.push(_.lamp[pt],_.lamp[pt+1],_.lamp[pt+2]),j.push(1.9,1.15,.55);Go(c,L,j,900);let yt=[],Ct=[];for(let pt=0;pt<m.length;pt+=2){yt.push(m[pt],9,m[pt+1]);let Kt=.7+qe()*.6;Ct.push(1.5*Kt,.8*Kt,.33*Kt)}Go(c,yt,Ct,1100);let It=[],Qt=[];for(let pt=0;pt<_.gir.length;pt+=3)It.push(_.gir[pt],_.gir[pt+1],_.gir[pt+2]),Qt.push(1.7,.95,.35);It.length&&Go(c,It,Qt,420)}Jd(c,f.mash);let M=pp(c,p),T=ap();c.add(T);let y=new Ne,g=new Ne;y.rotation.order="YXZ";let b=ip(a);b.rotation.y=Math.PI/2;let C=lu(o,gi.sloi);C.G.position.set(0,.1,-.1);let w=new Ne;w.add(b),g.add(w,C.G),y.add(g),c.add(y);let R=[y];c.add(lp(gi,R));let I=9,D=ts(1e9,0,0),U=L=>{if(I+=L,I<.4&&D.distanceTo(u.position)<300)return;I=0,D.copy(u.position),R.length=1;let j=ei?4500:Ni?4800:7600,yt=Ni||ei?1e3:2200;for(let It of x.pl){let Qt=Math.hypot(It.x-u.position.x,It.z-u.position.z);It.m.visible=Qt<j,It.m.visible&&Qt>yt&&R.push(It.m)}let Ct=Ni||ei?330:560;for(let It of S){let Qt=Math.hypot(It.x-u.position.x,It.z-u.position.z),pt=Qt<Ct;It.m[0].visible=pt,It.m[1].visible=!pt&&Qt<4200,pt?R.push(It.m[0]):Qt>yt&&R.push(It.m[1])}},B=new mo("#fff",1);B.castShadow=!0,B.shadow.mapSize.set(gi.ten,gi.ten),Object.assign(B.shadow.camera,{left:-1e3,right:1e3,top:1e3,bottom:-1e3,near:100,far:4200}),B.shadow.bias=-6e-4,B.shadow.normalBias=1.2,B.target.position.set(150,0,0),c.add(B,B.target);let H=new fo("#fff","#fff",1);c.add(H);let k=fp(c,gi.sn),X=new _c(c,gi.isk,ei?260:330),G=Li[Yt.rezh],$=null,st=null,ft=0,Vt=0,W={},K=L=>{G=L,le.uNoch.value=L.noch,le.uOkna.value=L.okna,le.uSneg.value=L.sneg,le.uFlud.value=L.flud,le.uTum.value.fromArray(L.tum);for(let[j,yt]of[["uTumC","tumC"],["uTumS","tumS"],["uSolC","solC"],["uNebo","nebo"],["uGor","gor"],["uObl","obl"],["uZem","zem"],["uVodC","vod"],["uSol","sol"]])le[j].value.copy(L[yt]);le.uZv.value=L.zv,le.uDisk.value=L.disk,le.uLed.value=L.led,B.color.copy(L.solC),B.intensity=L.li,B.position.copy(L.sol).multiplyScalar(2200).add(B.target.position),H.color.copy(L.hs),H.groundColor.copy(L.hz),H.intensity=L.hi,l.toneMappingExposure=L.eks,mt.strength=L.bl,c.environmentIntensity=L.env,k.u.uSn.value=L.sneg_,k.m.visible=L.sneg_>.02,_.dv.set(L.most),M.forEach(j=>j.g.visible=L.led<.3)},at=new pc(l,new We(4,4,{type:Ze,samples:gi.aa}));at.addPass(new mc(c,u));let mt=new xr(new rt(256,256),.5,.62,1);at.addPass(mt),at.addPass(new gc);let ut=new fr(l),ht=new Ys,se=L=>{if(!W[L]){let j=G;K(Li[L]);let yt=le.uDisk.value;le.uDisk.value=0,ht.add(T),W[L]=ut.fromScene(ht,.02,.1,8e3).texture,c.add(T),le.uDisk.value=yt,K(j)}return W[L]};c.environment=se(Yt.rezh),K(Li[Yt.rezh]),l.shadowMap.needsUpdate=!0,Tr(.93),await Yo();let Nt=()=>document.querySelectorAll("[data-r]").forEach(L=>{let j=L.dataset.r===Yt.rezh;L.setAttribute("aria-checked",j),j&&(Te("#vypv>.kn b").textContent=L.textContent.trim())}),Xt=L=>{L!==Yt.rezh&&($=G,Yt.rezh=L,st=Li[L],ft=0,Vt=0,se(L),Nt(),document.body.dataset.r=L)},$t=gi.px,it=!ei,vt=()=>{let L=innerWidth,j=innerHeight;l.setPixelRatio($t),l.setSize(L,j,!1),at.setPixelRatio($t),at.setSize(L,j),mt.setSize(L*$t/2,j*$t/2),u.aspect=L/j,u.fov=L<j?74:60,u.updateProjectionMatrix(),le.uPx.value=j*$t/900};addEventListener("resize",vt),vt(),mt.enabled=it;let V=new vc(v),Ft=()=>{V.dom[3]=innerWidth<innerHeight?-3.1:-3.42},dt=new yc,Wt={},Rt=null,fe=!1,de=99,Me=!1;Ft(),V.yaw=V.dom[3],addEventListener("resize",Ft);let F=new Sc(v,c,Ni),De=new wc(s,Ni),ue=Te("#itog"),we=Te("#iz"),_t=[["perevorot",1.7],["bochka",1.5],["petlya",2],["potyag",1.9]],Se=null,Jt=-1,re=-1;Yt.tryukov=0;let P=ts(0,0,0),A=(L,j,yt)=>(P.set(L,j,yt).project(u),{x:(P.x+1)/2*innerWidth,y:(1-P.y)/2*innerHeight,szadi:P.z>1}),q=()=>{let L=A(V.x,V.y+1.75,V.z),j=A(V.x,V.y+.1,V.z);return{x:L.x,y:L.y,r:Math.max(46,Math.hypot(L.x-j.x,L.y-j.y)*.8),cy:(L.y+j.y)/2}},lt=L=>{let j=q();return Math.hypot(L.clientX-j.x,L.clientY-j.cy)<j.r},nt=0,xt=()=>{let L;do L=Math.random()*6|0;while(L===re);re=L,Yt.myau=L,dt.myau(L),Te("#myau").textContent=["\u041C\u044F\u0443!","\u041C\u044F?","\u041C\u044F\u044F\u044F\u0443!","\u041C\u044F\u0432!","\u041C\u0440\u0440\u043C\u044F\u0443!","\u0423\u0440\u0440\u043C\u044F!"][L],Te("#myau").classList.add("vid"),nt=1.5},Mt=L=>{if(!Se){if(L===void 0){do L=Math.random()*4|0;while(L===Jt);es&&(L=3)}Jt=L,Se={n:L,t:0,d:_t[L][1]},Yt.tryukov++,Yt.tryuk=_t[L][0],xt()}},tt=()=>{w.rotation.z=0,g.rotation.x=0,g.position.z=0,C.G.scale.set(1,1,1),C.G.position.y=.1},et=L=>{if(!Se)return;Se.t+=L;let j=bn(Se.t/Se.d,0,1);if(j>=1){tt(),Se=null;return}let yt=mi(j),Ct=Math.sin(j*Math.PI);if(Se.n===0)C.G.position.y=.1+Ct*2.1,w.rotation.z=mi(bn((j-.14)/.68,0,1))*6.2832;else if(Se.n===1)g.rotation.z+=yt*6.2832,g.position.y+=Ct*.7;else if(Se.n===2){let It=yt*6.2832,Qt=2.1;g.rotation.x=It,g.position.y+=Qt*(1-Math.cos(It)),g.position.z=-Qt*Math.sin(It)}else{let It=Math.min(1,Math.sin(j*Math.PI)*1.5);C.G.scale.set(1-.06*It,1-.26*It,1+.34*It)}},St=()=>{de=0,V.sam=!1,V.tempo=0},Ot={ArrowLeft:"l",KeyA:"l",ArrowRight:"p",KeyD:"p",ArrowUp:"v",KeyW:"v",ArrowDown:"n",KeyS:"n",ShiftLeft:"b",ShiftRight:"b",Space:"b"};addEventListener("keydown",L=>{if(!Yt.igra||De.otkryta||L.target.closest?.("dialog,.menu"))return;if(L.code==="KeyT"&&!L.repeat){Mt();return}let j=Ot[L.code];j&&(L.code==="Space"&&L.target.closest?.("button")||(L.preventDefault(),Wt[j]=1,j!=="b"&&St()))}),addEventListener("keyup",L=>{let j=Ot[L.code];j&&(Wt[j]=0)}),addEventListener("blur",()=>{for(let L in Wt)Wt[L]=0});let N=Te("#mir"),Q=Te("#dj");N.addEventListener("pointermove",L=>{if(Rt&&Rt.id===L.pointerId){let j=L.clientX-Rt.x,yt=L.clientY-Rt.y,Ct=Math.hypot(j,yt),It=64;if(!Rt.d&&Ct<12)return;Rt.d=1,Ct>It&&(j*=It/Ct,yt*=It/Ct),Rt.tx=j/It,Rt.ty=-yt/It,Q.hidden=!1,Q.lastElementChild.style.transform=`translate(${j}px,${yt}px)`,St()}else L.pointerType==="mouse"&&N.classList.toggle("kot",lt(L))}),N.addEventListener("pointerdown",L=>{if(L.button)return;let j=lt(L);if(!Yt.igra){j&&Yt.gotovo&&Mt();return}if(N.setPointerCapture(L.pointerId),Rt){fe=L.pointerId;return}Rt={id:L.pointerId,x:L.clientX,y:L.clientY,tx:0,ty:0,kot:j},Q.style.left=L.clientX+"px",Q.style.top=L.clientY+"px",Q.lastElementChild.style.transform="",Q.hidden=j,N.classList.add("ved")});let ct=L=>{Rt&&Rt.id===L.pointerId&&(Rt.kot&&!Rt.d&&L.type==="pointerup"&&Mt(),Rt=null,Q.hidden=!0,N.classList.remove("ved")),fe===L.pointerId&&(fe=!1)};addEventListener("pointerup",ct),addEventListener("pointercancel",ct);let gt=Te("#bystro");gt.addEventListener("pointerdown",L=>{Me=!0});for(let L of["pointerup","pointercancel","pointerleave","lostpointercapture"])gt.addEventListener(L,()=>Me=!1);gt.addEventListener("contextmenu",L=>L.preventDefault()),document.querySelectorAll("[data-r]").forEach(L=>L.onclick=()=>{Xt(L.dataset.r)}),Nt(),document.body.dataset.r=Yt.rezh,document.addEventListener("visibilitychange",()=>dt.tish(document.hidden)),Te("#zvuk").onclick=L=>{let j=!dt.on;dt.vkl(j),L.currentTarget.setAttribute("aria-pressed",j)};{let L=[...document.querySelectorAll(".vyp")],j=Ct=>L.forEach(It=>{let Qt=It.lastElementChild;Qt.hidden||(Qt.hidden=!0,It.firstElementChild.setAttribute("aria-expanded",!1),Ct&&It.firstElementChild.focus())});for(let Ct of L){let It=Ct.firstElementChild,Qt=Ct.lastElementChild;It.onclick=()=>{let pt=Qt.hidden;j(),Qt.hidden=!pt,It.setAttribute("aria-expanded",pt),pt&&(Qt.querySelector("[aria-checked=true]")||Qt.querySelector("button")).focus({preventScroll:!0})},Qt.addEventListener("click",pt=>{pt.target.closest("[role=menuitemradio]")&&(j(),Yt.igra&&N.focus())}),Qt.addEventListener("keydown",pt=>{let Kt=pt.code==="ArrowDown"?1:pt.code==="ArrowUp"?-1:0;if(!Kt)return;pt.preventDefault();let Bt=[...Qt.querySelectorAll("button")].filter(te=>!te.hidden);Bt[(Bt.indexOf(document.activeElement)+Kt+Bt.length)%Bt.length].focus()})}addEventListener("pointerdown",Ct=>{Ct.target.closest?.(".vyp")||j()},!0),addEventListener("keydown",Ct=>{Ct.key==="Escape"&&j(1)});let yt=()=>document.querySelectorAll("[data-n]").forEach(Ct=>{let It=Ct.dataset.n===dt.n;Ct.setAttribute("aria-checked",It),It&&(Te("#vypm>.kn b").textContent=Ct.textContent.trim())});yt(),document.querySelectorAll("[data-n]").forEach(Ct=>Ct.onclick=()=>{dt.nastr(Ct.dataset.n),yt()}),dt.naTrek=Ct=>{Te("#trek").textContent=`${Ct[1]}, ${Ct[2]}`,Te("#trek").hidden=Te("#sled").hidden=!1},Te("#sled").onclick=()=>dt.dalshe(1.2)}addEventListener("click",()=>{dt.g||(dt.start(),!Yt.igra&&!Se&&xt())},{capture:!0,once:!0}),Te("#izk").onclick=()=>we.showModal(),Te("#izz").onclick=()=>we.close(),we.onclick=L=>{L.target===we&&we.close()};let wt=Te("#nadpis"),Et=0,jt=(L,j=5)=>{wt.textContent=L,wt.classList.add("vid"),Et=j},ot=0,he="top",kt=0,At=7,pe=[];document.querySelectorAll("#marsh [data-m]").forEach(L=>L.onclick=()=>{he=L.dataset.m,document.querySelectorAll("#marsh [data-m]").forEach(j=>j.setAttribute("aria-pressed",j===L))});let Ue=Te("#mesto"),je=0,wr=L=>{Ue.firstElementChild.textContent=L.im,Ue.lastElementChild.textContent=L.f,Ue.lastElementChild.hidden=!L.f,Ue.classList.add("vid"),je=9.5,(L.ish||L).kogda=le.uT.value},Ui=()=>{Te("#hod").textContent=F.P&&!F.kon?`${Math.min(F.n+1,F.vsego)} \u0438\u0437 ${F.vsego}`:""},Jo=(L,j)=>{Yt.vybor=j,kt={put:V.put,t:le.uT.value,tr:Yt.tryukov,si:Yt.siurp},V.sam=!0,de=99,V.tempo=0,L&&L.length?F.start(L,V):(F.stop(),V.blizh()),Ui(),V.zast=0},$o=()=>{let L=(V.put-kt.put)/1e3,j=Math.max(1,Math.round((le.uT.value-kt.t)/60)),yt=[[L.toFixed(1).replace(".",","),"\u043A\u0438\u043B\u043E\u043C\u0435\u0442\u0440\u0430"],[j,br(j,"\u043C\u0438\u043D\u0443\u0442\u0430","\u043C\u0438\u043D\u0443\u0442\u044B","\u043C\u0438\u043D\u0443\u0442").replace(/^\d+\s*/,"")],[F.vsego,br(F.vsego,"\u043C\u0435\u0441\u0442\u043E","\u043C\u0435\u0441\u0442\u0430","\u043C\u0435\u0441\u0442").replace(/^\d+\s*/,"")],[Yt.tryukov-kt.tr,br(Yt.tryukov-kt.tr,"\u0442\u0440\u044E\u043A","\u0442\u0440\u044E\u043A\u0430","\u0442\u0440\u044E\u043A\u043E\u0432").replace(/^\d+\s*/,"")]];Te("#itt").textContent=(Yt.vybor?`\u041C\u0430\u0440\u0448\u0440\u0443\u0442 \xAB${Mr[Yt.vybor][0]}\xBB \u043F\u0440\u043E\u0439\u0434\u0435\u043D.`:"\u0422\u0432\u043E\u0439 \u043C\u0430\u0440\u0448\u0440\u0443\u0442 \u043F\u0440\u043E\u0439\u0434\u0435\u043D.")+(Yt.siurp<5?` \u0421\u044E\u0440\u043F\u0440\u0438\u0437\u043E\u0432 \u043D\u0430\u0439\u0434\u0435\u043D\u043E: ${Yt.siurp} \u0438\u0437 5.`:" \u0412\u0441\u0435 \u043F\u044F\u0442\u044C \u0441\u044E\u0440\u043F\u0440\u0438\u0437\u043E\u0432 \u043D\u0430\u0439\u0434\u0435\u043D\u044B."),Te("#ciferki").replaceChildren(...yt.map(([Ct,It])=>{let Qt=document.createElement("div"),pt=document.createElement("dt"),Kt=document.createElement("dd");return pt.textContent=It,Kt.textContent=Ct,Qt.append(pt,Kt),Qt})),F.stop(),Ui(),V.tempo=0,V.blizh(),Ue.classList.remove("vid"),je=0,xt(),ue.showModal()};Te("#itz").onclick=()=>ue.close(),Te("#itm").onclick=()=>{ue.close(),De.otkr(V,F)},ue.addEventListener("close",()=>N.focus()),Te("#mini").onclick=Te("#mar").onclick=()=>De.otkr(V,F),De.zakryli=()=>N.focus(),De.lety=(L,j)=>Jo(L,j),Te("#poletel").onclick=()=>{if(!Yt.gotovo||Yt.igra)return;Yt.igra=!0,At=5,document.body.classList.add("igra"),dt.start(),N.focus();let L=Mr[he][1];Jo(L&&L.map(j=>an[j]),he)};let jo=()=>jt(Ni?"\u0417\u0430\u0436\u043C\u0438 \u0438 \u0432\u0435\u0434\u0438: \u043A\u043E\u0432\u0451\u0440 \u043F\u043E\u043B\u0435\u0442\u0438\u0442 \u0442\u0443\u0434\u0430. \u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u0411\u0430\u0440\u0441\u0438\u043A\u0430: \u043E\u043D \u043F\u043E\u043A\u0430\u0436\u0435\u0442 \u0442\u0440\u044E\u043A":"\u0417\u0430\u0436\u043C\u0438 \u0438 \u0432\u0435\u0434\u0438 \u0438\u043B\u0438 \u043B\u0435\u0442\u0438 \u0441\u0442\u0440\u0435\u043B\u043A\u0430\u043C\u0438. \u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u0411\u0430\u0440\u0441\u0438\u043A\u0430: \u043E\u043D \u043F\u043E\u043A\u0430\u0436\u0435\u0442 \u0442\u0440\u044E\u043A",8),ni=Te("#znak"),Ts=Te("#znak span"),Ar=Te("#myau"),ns=Te("#metka"),is=0,Qo=L=>{let j=innerWidth,yt=innerHeight,Ct=q(),It=j<yt;Yt.igra&&At>0&&(At-=L)<=0&&jo();let Qt=Yt.gotovo&&(Yt.igra?At>0&&ot>.75:!0)&&!Se;if(ni.classList.toggle("vid",Qt),Qt){let Bt=Ct.x+Ct.r*.5,te=Ct.y-Ct.r*.12;ni.style.transform=`translate(${Bt.toFixed(1)}px,${te.toFixed(1)}px)`,Ts.style.left=Math.min(4,j-(Yt.igra&&yt<560&&!It?228:16)-Ts.offsetWidth-Bt).toFixed(0)+"px"}nt>0&&(nt-=L)<=0&&Ar.classList.remove("vid"),nt>0&&(Ar.style.transform=`translate(${Math.min(j-150,Ct.x+Ct.r*.55).toFixed(1)}px,${Math.max(90,Ct.y-46).toFixed(1)}px)`),je>0&&(je-=L)<=0&&Ue.classList.remove("vid");let pt=Yt.igra&&!document.querySelector(".menu:not([hidden])")&&At<=0&&je<=0&&F.P&&!F.kon&&F.sled(),Kt=!1;if(pt){let Bt=Math.hypot(pt.x-V.x,pt.z-V.z);if(Bt>pt.r+130){Kt=!0;let te=A(pt.x,pt.y+18,pt.z),Lt=te.x,Zt=te.y;te.szadi&&(Lt=Lt<j/2?j:0,Zt=yt*.55);let Fe=ns.offsetWidth/2+12,ke=It?330:je>0||Et>0?170:96;Zt=bn(Zt,ke,yt-(It?190:120)),Lt=bn(Lt,Zt<360&&!It?250+Fe:Fe,j-Fe),ns.style.transform=`translate(${Lt.toFixed(1)}px,${Zt.toFixed(1)}px) translate(-50%,-100%)`,(is-=L)<0&&(is=.25,ns.textContent=`${pt.im}, ${Bt<950?Math.round(Bt/50)*50+" \u043C":(Bt/1e3).toFixed(1).replace(".",",")+" \u043A\u043C"}`)}}ns.classList.toggle("vid",Kt),Yt.igra&&De.mini(L,V,F)},Fi=qo("#ffc44d"),En=[],Ac=()=>{Yt.siurp++,dt.zvon(),jt(`\u0421\u044E\u0440\u043F\u0440\u0438\u0437 ${Yt.siurp} \u0438\u0437 5`,4.5)},Er=(L,j,yt,Ct,It,Qt,pt,Kt=0)=>{for(let Bt=0;Bt<It;Bt++){let te=Math.random()*6.283,Lt=Math.acos(2*Math.random()-1),Zt=Qt*(.55+.45*Math.random());X.add(L,j,yt,Math.sin(Lt)*Math.cos(te)*Zt,Math.cos(Lt)*Zt+Kt,Math.sin(Lt)*Math.sin(te)*Zt,Ct,le.uT.value,pt*(.6+.4*Math.random()))}},Bn=fu(p,qo("#ffca55"));{let L=Je(new cn({color:"#ffb52e",metalness:.35,roughness:.32,side:Ye}),{key:"flyuger",em:"totalEmissiveRadiance+=diffuseColor.rgb*(.22+.35*uNoch);"});Bn.traverse(j=>{j.isMesh&&(j.material=L)})}Bn.scale.setScalar(.17),Bn.position.set(93,75.5,172),c.add(Bn),En.push({x:93,y:75,z:172,r:36,shag(L,j){if(L<0){Bn.rotation.y=Math.sin(le.uT.value*.4)*.6;return}let yt=mi(bn(L/2.5,0,1)),Ct=L*1.1,It=9+2*Math.sin(L*.7),Qt=ts(V.x+Math.cos(Ct)*It,V.y+2.2+Math.sin(L*1.7)*1.6,V.z+Math.sin(Ct)*It);if(L>46){let Bt=mi(bn((L-46)/4,0,1));Qt.lerp(ts(93,75.5,172),Bt)}let pt=Bn.position.clone();Bn.position.lerp(Qt,L<2.5?yt*.12:.25);let Kt=Bn.position.clone().sub(pt);Kt.lengthSq()>1e-5&&(Bn.rotation.y=Math.atan2(-Kt.z,Kt.x)),L<50&&Math.random()<.8&&X.add(pt.x,pt.y,pt.z,Math.random()-.5,-.6,Math.random()-.5,Fi,le.uT.value,1.8)}});let zn=fu(p,qo("#d3122c"));zn.position.set(190,-14,-520),zn.scale.setScalar(1.7),zn.visible=!1,c.add(zn),En.push({x:56,y:22,z:-240,r:38,shag(L){if(L<0)return;zn.visible=!0;let j=mi(bn(L/6,0,1)),yt=L*.035;zn.position.set(190+Math.cos(yt)*90-90,(le.uLed.value*8-1)*j-14*(1-j)+Math.sin(L*.8)*.35,-520+Math.sin(yt)*-90),zn.rotation.set(Math.sin(L*.7)*.02,yt+Math.PI/2,Math.sin(L*.9)*.025);let Ct=mi(bn((L-3)/5,0,1));zn.userData.par.scale.set(1,.06+.94*Ct,1),L<14&&Math.random()<.7&&X.add(zn.position.x+(Math.random()-.5)*50,4+Math.random()*46*j,zn.position.z+(Math.random()-.5)*20,0,1.5,0,Fi,le.uT.value,3)}});{let L=null;for(let Lt of n.b){if(!Lt[0])continue;let Zt=$e(Lt[4][0]),Fe=0,ke=0;for(let Ie of Zt)Fe+=Ie[0],ke+=Ie[1];Fe/=Zt.length,ke/=Zt.length;let xi=Math.hypot(Fe-250,ke-75);if(xi>150)continue;let un=3+Lt[1]/10+Lt[2]/10,Tn=0;if(Zt.forEach((Ie,Ko)=>{let Pr=Zt[(Ko+1)%Zt.length];Tn+=Ie[0]*Pr[1]-Pr[0]*Ie[1]}),Tn=Math.abs(Tn)/2,un<20||un>34||Tn<300||v.h(Fe,ke)<12)continue;let Rr=un-xi*.06;(!L||Rr>L.o)&&(L={x:Fe,z:ke,h:un,o:Rr})}L=L||{x:250,z:75,h:30};let j=new Ne,yt=new Hn,Ct=L.h+.6;j.position.set(L.x,Ct,L.z),yt.box("most","#7a4a35",0,-.5,0,15,.6,9);for(let Lt of[-7,7])for(let Zt of[-4,4])yt.box("most","#5b3a2a",Lt,-4,Zt,.4,8,.4),yt.box("most","#5b3a2a",Lt,1.9,Zt,.16,4.6,.16);yt.mesh(p,j),c.add(j);let It=[],Qt=[],pt=[[2.4,.5,.4],[2.2,1.5,.3],[.5,1.7,1.9],[1.9,.6,1.8],[.7,2,.7]],Kt=(Lt,Zt)=>{for(let Fe=0;Fe<=12;Fe++){let ke=Fe/12;It.push(L.x+Lt[0]+(Zt[0]-Lt[0])*ke,Ct+4.1-Math.sin(ke*Math.PI)*.8,L.z+Lt[1]+(Zt[1]-Lt[1])*ke),Qt.push(...pt[Fe%5])}};Kt([-7,-4],[7,-4]),Kt([7,-4],[7,4]),Kt([7,4],[-7,4]),Kt([-7,4],[-7,-4]),Go(c,It,Qt,330);let Bt=[0,1,2,3,4].map(Lt=>{let Zt=lu(o,ei?3:6);return Zt.G.position.set((Lt-2)*2.7,-.15,Lt%2?1.1:-1),Zt.G.rotation.y=Math.PI,Zt.G.scale.setScalar(1.15),j.add(Zt.G),Zt});j.userData.k=Bt,Yt.krysha=[L.x,Ct,L.z],v.scena=[L.x,L.z,Ct];let te=v.h;v.h=(Lt,Zt)=>Math.abs(Lt-L.x)<8.5&&Math.abs(Zt-L.z)<5.5?Math.max(te(Lt,Zt),Ct+3.4):te(Lt,Zt),En.push({x:L.x,y:Ct+2,z:L.z,r:48,shag(Lt){let Zt=le.uT.value,Fe=Math.hypot(V.x-L.x,V.z-L.z)<420;j.visible=Fe||!0,Bt.forEach((ke,xi)=>{if(ke.G.visible=Fe,!Fe)return;let un=Lt<0?.12:1,Tn=Zt*(Lt<0?1.4:7.4)+xi*(Lt<0?1:0);ke.G.position.y=-.15+Math.abs(Math.sin(Tn/2))*.75*un,ke.G.rotation.z=Math.sin(Tn/2)*.24*un,ke.G.rotation.y=Math.PI+(Lt>0?Math.floor(Zt*.59)%4===3?Zt*7.4:Math.sin(Tn/4+xi)*.5:0),ke.gol.rotation.z=Math.sin(Tn/2+1)*.3*un}),Lt>0&&Lt<25&&Math.random()<.4&&X.add(L.x+(Math.random()-.5)*14,Ct+4,L.z+(Math.random()-.5)*8,(Math.random()-.5)*3,3,(Math.random()-.5)*3,qo().setHSL(Math.random(),.9,.6),Zt,2)}})}En.push({x:-48,y:92,z:547,r:62,shag(L){if(L<0)return;let j=mi(bn(L/5,0,1))*(L>80?mi(bn((95-L)/15,0,1)):1),yt=bn((G.noch-.2)/.6,0,1);le.uSiy.value=j*yt,le.uRad.value=j*(1-yt),L<6&&Math.random()<.9&&Er(-48,104,547,Fi,3,14,2.4)}});let Cr=0;En.push({x:504,y:104,z:-1234,r:62,shag(L,j){if(!(L<0||L>26)&&(Cr-=j,Cr<0)){Cr=.38+Math.random()*.5;let yt=Math.random()*6.283,Ct=70+Math.random()*110,It=qo().setHSL(Math.random(),.95,.58);Er(504+Math.cos(yt)*Ct,120+Math.random()*75,-1234+Math.sin(yt)*Ct,It.multiplyScalar(G.noch>.5?1.6:2.2),ei?60:Ni?130:210,30,2.6,2),dt.buh()}}}),En.forEach(L=>L.t=-1);let ss=0,Ec=ts(0,0,0),E=ts(0,0,0),z=V.yaw,J=9,Y=!0,Z=Zo.get("kadr");Z&&(window.__kadr=Z.split(",").map(Number));let bt=0,Gt=L=>{ot=Yt.igra?Math.min(1,ot+L/(es?.01:2.6)):0;let j=mi(ot),yt=innerWidth<innerHeight,Ct=Ie=>1-Math.exp(-Ie*L),It=z-V.yaw;It=Math.atan2(Math.sin(It),Math.cos(It)),z=V.yaw+It*Math.exp(-3.1*L);let Qt=0,pt=0;if(Yt.igra&&F.P&&!Rt){let Ie=F.vid(V);if(Ie){let Ko=Math.atan2(-(Ie.m.x-V.x),-(Ie.m.z-V.z))-z,Pr=Math.atan2(Math.sin(Ko),Math.cos(Ko));Qt=Math.sign(Pr)*bn(Math.abs(Pr)-(yt?.17:.3),0,1.75)*Ie.w,pt=bn(Math.atan2(V.y-(Ie.m.vv||20)*.5,Math.max(30,Math.hypot(Ie.m.x-V.x,Ie.m.z-V.z)))-.1,0,.34)*Ie.w}}ss+=(Qt-ss)*Ct(1.7),bt+=(pt-bt)*Ct(1.7);let Kt=(yt?10.5:8.6)+(V.v-25)*.05,Bt=z+ss+(1-j)*(Math.PI-.62),te=Kt*j+(yt?8.4:6.2)*(1-j),Lt=(3+V.pit*-1.6)*j+(yt?1.9:1.3)*(1-j),Zt=te,Fe=Math.sin(Bt),ke=Math.cos(Bt);for(let Ie=1.5;Ie<=te+.8;Ie+=.8)if(v.bit(V.x+Fe*Ie,V.y+Lt*Ie/te-1.2,V.z+ke*Ie)){Zt=Math.max(1.6,Ie-1.4);break}J+=(Zt-J)*Ct(Zt<J?14:2.2);let xi=J/te;u.position.set(V.x+Fe*J,Math.max(1.4,V.y+Lt*(.35+.65*xi)+(1-xi)*1.2),V.z+ke*J);let un=yt?0:-1.72*(1-j),Tn=ts(V.x-Math.sin(V.yaw+ss)*7*j+Math.cos(Bt)*un,V.y-Math.tan(bt)*(Kt+7)*j+(1.5+V.pit*5)*j+(yt?1.05:1)*(1-j),V.z-Math.cos(V.yaw+ss)*7*j-Math.sin(Bt)*un);Y&&(E.copy(Tn),Y=!1),E.lerp(Tn,Yt.igra?Ct(9):1),E.distanceTo(Tn)>6&&E.lerp(Tn,.5),u.up.set(0,1,0),u.lookAt(E),u.rotateZ(es?0:-V.kr*.07*j);let Rr=(yt?74:60)+(es?0:bn((V.v-28)/30,0,1)*11);if(Math.abs(u.fov-Rr)>.05&&(u.fov+=(Rr-u.fov)*Ct(3),u.updateProjectionMatrix()),Z){let Ie=window.__kadr||[0,60,0,1,60,0];u.position.set(Ie[0],Ie[1],Ie[2]),u.lookAt(Ie[3],Ie[4],Ie[5])}},Tt=0,Pt=0,qt=0,ee=0,ge=ts(0,0,0),Ht=L=>{le.uT.value+=L;let j=le.uT.value;de+=L;let yt=0,Ct=0,It=!1;Yt.igra&&(Rt&&Rt.d?(yt=Rt.tx,Ct=Rt.ty,de=0):(Wt.l||Wt.p||Wt.v||Wt.n)&&(yt=(Wt.p?1:0)-(Wt.l?1:0),Ct=(Wt.v?1:0)-(Wt.n?1:0),de=0),It=!!(Wt.b||Me||fe!==!1));let Qt=F.P&&!F.kon;if(Yt.igra&&!V.sam&&de>(Qt?2.5:11)&&(Qt||V.blizh(),V.sam=!0),V.sam&&Yt.igra&&(Qt?[yt,Ct]=F.avto(V,It):(V.tempo=0,[yt,Ct]=V.avto())),Yt.igra){let Bt=F.shag(L,V);Bt>=0&&(pe.push(F.M[Bt].im),Bt===F.vsego-1&&(Ui.k=1),Ui());let te=F.P&&F.podlet(L,V);if(te&&wr(te),F.P&&F.kon&&F.ob>=F.vsego&&je<4&&$o(),!F.P&&je<=0&&(ee+=L)>.4){ee=0;for(let Lt of Object.values(an))if(Math.hypot(Lt.x-V.x,Lt.z-V.z)<Lt.r+70&&!(j-Lt.kogda<60)){wr(Lt);break}}Math.hypot(V.x-B.target.position.x,V.z-B.target.position.z)>(Ni||ei?600:480)&&!st&&(B.target.position.set(V.x-Math.sin(V.yaw)*250,0,V.z-Math.cos(V.yaw)*250),B.position.copy(G.sol).multiplyScalar(2200).add(B.target.position),l.shadowMap.needsUpdate=!0)}Yt.sam=V.sam,Yt.igra?V.shag(L,yt,Ct,It):V.visit(j,es?0:1),y.position.set(V.x,V.y,V.z),y.rotation.set(V.pit*.75,V.yaw,-V.kr*.5);let pt=es?.3:1;for(g.position.y=Math.sin(j*1.5)*.09*pt,g.rotation.z=Math.sin(j*1.1)*.025*pt+(Math.random()-.5)*.05*V.udar,et(L),qt=Yt.igra?(j%13>10.2?Math.sin((j%13-10.2)/2.8*Math.PI)*1.15:0)-V.kr*.35:Math.sin(j*.5)*.18-.55,C.gol.rotation.y+=(qt-C.gol.rotation.y)*(1-Math.exp(-5*L)),C.gol.rotation.z=Math.sin(j*.9)*.05,C.gol.rotation.x=-V.pit*.3+Math.sin(j*.7)*.03,Tt+=L*(es?8:26+V.v*.9);Tt>1;)Tt--,ge.set((Math.random()-.5)*3.2,-.05,2.5+Math.random()*.6).applyEuler(y.rotation).add(y.position),X.add(ge.x,ge.y,ge.z,(Math.random()-.5)*.8,-.35-Math.random()*.5,(Math.random()-.5)*.8,Fi,j,1.2+Math.random()*1.8);Pt+=L;let Kt=Pt>.16;Kt&&(Pt=0);for(let Bt of En){if(Bt.t<0&&Yt.igra){let te=Math.hypot(V.x-Bt.x,V.y-Bt.y,V.z-Bt.z);if(te<Bt.r&&ot>.9)Bt.t=0,Ac();else if(Kt&&te<900){let Lt=Math.random()*6.28;X.add(Bt.x+Math.cos(Lt)*7,Bt.y+Math.random()*9-2,Bt.z+Math.sin(Lt)*7,-Math.cos(Lt),2.5,-Math.sin(Lt),Fi,j,2.6)}}Bt.t>=0&&(Bt.t+=L),Bt.shag(Bt.t,L)}for(let Bt of M){let te=Bt.L||(Bt.L=Bt.c.getLength()),Lt=(Bt.f+j*Bt.v/te)%2,Zt=Lt>1?2-Lt:Lt,Fe=Bt.c.getPointAt(Zt),ke=Bt.c.getTangentAt(Zt);Lt>1&&ke.negate(),Bt.g.position.set(Fe.x,.1+Math.sin(j*1.3+Bt.f*9)*.08,Fe.z);let un=Math.atan2(-ke.z,ke.x)-Bt.g.rotation.y;un=Math.atan2(Math.sin(un),Math.cos(un)),Bt.g.rotation.y+=un*Math.min(1,L*1.2)}st&&(ft=Math.min(1,ft+L/(es?.05:2.6)),ft>.5&&!Vt&&(Vt=1,c.environment=W[Yt.rezh],l.shadowMap.needsUpdate=!0),K(op($,st,mi(ft))),ft>=1&&(K(Li[Yt.rezh]),st=null,l.shadowMap.needsUpdate=!0)),X.upd(),dt.veter(bn((V.v-10)/50,0,1),0),Et>0&&(Et-=L)<=0&&wt.classList.remove("vid")},me=0,Oe=0,Re=performance.now(),Pe=0,Qe=0,zt=0,rn=()=>{if(requestAnimationFrame(rn),document.hidden){Re=performance.now();return}let L=performance.now(),j=(L-Re)/1e3;if(Re=L,(De.otkryta||ue.open||we.open)&&!Z)return;let yt=Math.min(j,ei?1:.12);if(Ht(yt),Gt(yt),U(yt),u.updateMatrixWorld(),Qo(yt),!(Z&&me===window.__kadr&&++Oe>2)&&(Z&&me!==window.__kadr&&(me=window.__kadr,Oe=0),!(window.__redko&&!window.__risui)&&(window.__risui=0,l.info.reset(),at.render(),zt++,Z&&Oe===2&&(window.__snimok=[window.__kadr,l.domElement.toDataURL("image/jpeg",.88)]),!vp&&!ei&&j<.5&&(Qe+=j,++Pe===50)))){let Ct=Qe/50;Qe=Pe=0,Ct>.027&&$t>.75?($t=Math.max(.75,$t*.84),vt()):Ct>.03&&mt.enabled&&(mt.enabled=!1)}};gi.aa===0&&(mt.enabled=!0),K(Li[Yt.rezh]),window.__igra={sc:c,R:l,po:V,tv:v,zv:dt,vd:F,ka:De,tryuk:Mt,cam:u,pokaz:pe,MAR:Mr,MESTA:an,get tk(){return Se},get s(){return{bk:Me,x:V.x,y:V.y,z:V.z,yaw:V.yaw,v:V.v,sam:V.sam,udar:V.udar,put:V.put,h:v.h(V.x,V.z),bit:V.y<v.h(V.x,V.z)||!!v.most(V.x,V.y,V.z,0),siurp:Yt.siurp,rezh:Yt.rezh,igra:Yt.igra,kadrov:zt,t:le.uT.value,krysha:Yt.krysha,tri:l.info.render.triangles,vyz:l.info.render.calls}}},Tr(1),rn(),Yt.gotovo=!0,document.body.classList.add("gotovo"),Te("#poletel").disabled=!1}q_().catch(i=>{console.error(i),Te("#oshibka").hidden=!1,Te("#polosa").hidden=!0})});export default Y_();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
