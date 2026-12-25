var Fe=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var Ym=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function Zm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function $m(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yd(){let i=Ur("canvas");return i.style.display="block",i}function Ou(...i){let t="THREE."+i.shift();kr?kr("log",t,...i):console.log(t,...i)}function Zd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ce(...i){i=Zd(i);let t="THREE."+i.shift();if(kr)kr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function he(...i){i=Zd(i);let t="THREE."+i.shift();if(kr)kr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Fi(...i){let t=i.join(" ");t in Ef||(Ef[t]=!0,ce(...i))}function Jd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Qr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]+"-"+Rn[t&255]+Rn[t>>8&255]+"-"+Rn[t>>16&15|64]+Rn[t>>24&255]+"-"+Rn[e&63|128]+Rn[e>>8&255]+"-"+Rn[e>>16&255]+Rn[e>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function Se(i,t,e){return Math.max(t,Math.min(e,i))}function jm(i,t){return(i%t+t)%t}function zh(i,t,e){return(1-e)*i+e*t}function eh(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Bu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Bu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Km(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Bu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function t0(){let i={enabled:!0,workingColorSpace:No,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ze&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ze&&(s.r=Lr(s.r),s.g=Lr(s.g),s.b=Lr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ii?Do:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[No]:{primaries:t,whitePoint:n,transfer:Do,toXYZ:Rf,fromXYZ:Pf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:t,whitePoint:n,transfer:ze,toXYZ:Rf,fromXYZ:Pf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),i}function ls(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Gh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Hl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ce("Texture: Unable to serialize Texture."),{})}function qh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function tu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ys.fromArray(i,r);let l=s.x*Math.abs(Ys.x)+s.y*Math.abs(Ys.y)+s.z*Math.abs(Ys.z),a=t.dot(Ys),c=e.dot(Ys),u=n.dot(Ys);if(Math.max(-Math.max(a,c,u),Math.min(a,c,u))>l)return!1}return!0}function x0(i,t,e,n,s,r,o,l){let a;if(t.side===En?a=n.intersectTriangle(o,r,s,!0,l):a=n.intersectTriangle(s,r,o,t.side===Ls,l),a===null)return null;ml.copy(l),ml.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ml);return c<e.near||c>e.far?null:{distance:c,point:ml.clone(),object:i}}function gl(i,t,e,n,s,r,o,l,a,c){i.getVertexAttribute("position",l,ll),i.getVertexAttribute("position",a,cl),i.getVertexAttribute("position",c,hl);let u=x0(i,t,e,n,ll,cl,hl,Wf);if(u){let h=new B;Fo.getBarycoord(Wf,ll,cl,hl,h),s&&(i.getVertexAttribute("uv",l,ul),i.getVertexAttribute("uv",a,fl),i.getVertexAttribute("uv",c,dl),u.uv=new ht().addScaledVector(ul,h.x).addScaledVector(fl,h.y).addScaledVector(dl,h.z)),r&&(i.getVertexAttribute("uv1",l,ul),i.getVertexAttribute("uv1",a,fl),i.getVertexAttribute("uv1",c,dl),u.uv1=new ht().addScaledVector(ul,h.x).addScaledVector(fl,h.y).addScaledVector(dl,h.z)),o&&(i.getVertexAttribute("normal",l,Gf),i.getVertexAttribute("normal",a,Vf),i.getVertexAttribute("normal",c,Hf),u.normal=new B().addScaledVector(Gf,h.x).addScaledVector(Vf,h.y).addScaledVector(Hf,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:l,b:a,c,normal:new B,materialIndex:0};Fo.getNormal(ll,cl,hl,d.normal),u.face=d,u.barycoord=h}return u}function yl(i,t,e,n,s,r,o){let l=i.geometry.attributes.position;if(Yl.fromBufferAttribute(l,s),Zl.fromBufferAttribute(l,r),e.distanceSqToSegment(Yl,Zl,ou,Jf)>n)return;ou.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ou);if(!(c<t.near||c>t.far))return{distance:c,point:Jf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}function Kf(i,t,e,n,s,r,o){let l=mu.distanceSqToPoint(i);if(l<e){let a=new B;mu.closestPointToPoint(i,a),a.applyMatrix4(n);let c=s.ray.origin.distanceTo(a);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:a,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}function Gu(){let i=0,t=0,e=0,n=0;function s(r,o,l,a){i=r,t=l,e=-3*r+3*o-2*l-a,n=2*r-2*o+l+a}return{initCatmullRom:function(r,o,l,a,c){s(o,l,c*(l-r),c*(a-o))},initNonuniformCatmullRom:function(r,o,l,a,c,u,h){let d=(o-r)/c-(l-r)/(c+u)+(l-o)/u,f=(l-o)/u-(a-o)/(u+h)+(a-l)/h;d*=u,f*=u,s(o,l,d,f)},calc:function(r){let o=r*r,l=o*r;return i+t*r+e*o+n*l}}}function nd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,l=i*i,a=i*l;return(2*e-2*n+r+o)*a+(-3*e+3*n-2*r-o)*l+r*i+e}function y0(i,t){let e=1-i;return e*e*t}function M0(i,t){return 2*(1-i)*i*t}function b0(i,t){return i*i*t}function Po(i,t,e,n){return y0(i,t)+M0(i,e)+b0(i,n)}function S0(i,t){let e=1-i;return e*e*e*t}function T0(i,t){let e=1-i;return 3*e*e*i*t}function w0(i,t){return 3*(1-i)*i*i*t}function A0(i,t){return i*i*i*t}function Io(i,t,e,n,s){return S0(i,t)+T0(i,e)+w0(i,n)+A0(i,s)}function E0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Qd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let l,a,c;if(n&&(r=L0(i,t,r,e)),i.length>80*e){l=i[0],a=i[1];let u=l,h=a;for(let d=e;d<s;d+=e){let f=i[d],x=i[d+1];f<l&&(l=f),x<a&&(a=x),f>u&&(u=f),x>h&&(h=x)}c=Math.max(u-l,h-a),c=c!==0?32767/c:0}return $o(r,o,e,l,a,c,0),o}function Qd(i,t,e,n,s){let r;if(s===H0(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=id(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=id(o/n|0,i[o],i[o+1],r);return r&&Xr(r,r.next)&&(Qo(r),r=r.next),r}function js(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Xr(e,e.next)||an(e.prev,e,e.next)===0)){if(Qo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function $o(i,t,e,n,s,r,o){if(!i)return;!o&&r&&F0(i,n,s,r);let l=i;for(;i.prev!==i.next;){let a=i.prev,c=i.next;if(r?R0(i,n,s,r):C0(i)){t.push(a.i,i.i,c.i),Qo(i),i=c.next,l=c.next;continue}if(i=c,i===l){o?o===1?(i=P0(js(i),t),$o(i,t,e,n,s,r,2)):o===2&&I0(i,t,e,n,s,r):$o(js(i),t,e,n,s,r,1);break}}}function C0(i){let t=i.prev,e=i,n=i.next;if(an(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,l=t.y,a=e.y,c=n.y,u=Math.min(s,r,o),h=Math.min(l,a,c),d=Math.max(s,r,o),f=Math.max(l,a,c),x=n.next;for(;x!==t;){if(x.x>=u&&x.x<=d&&x.y>=h&&x.y<=f&&Ro(s,l,r,a,o,c,x.x,x.y)&&an(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function R0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(an(s,r,o)>=0)return!1;let l=s.x,a=r.x,c=o.x,u=s.y,h=r.y,d=o.y,f=Math.min(l,a,c),x=Math.min(u,h,d),S=Math.max(l,a,c),p=Math.max(u,h,d),m=gu(f,x,t,e,n),M=gu(S,p,t,e,n),b=i.prevZ,_=i.nextZ;for(;b&&b.z>=m&&_&&_.z<=M;){if(b.x>=f&&b.x<=S&&b.y>=x&&b.y<=p&&b!==s&&b!==o&&Ro(l,u,a,h,c,d,b.x,b.y)&&an(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=f&&_.x<=S&&_.y>=x&&_.y<=p&&_!==s&&_!==o&&Ro(l,u,a,h,c,d,_.x,_.y)&&an(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=m;){if(b.x>=f&&b.x<=S&&b.y>=x&&b.y<=p&&b!==s&&b!==o&&Ro(l,u,a,h,c,d,b.x,b.y)&&an(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=M;){if(_.x>=f&&_.x<=S&&_.y>=x&&_.y<=p&&_!==s&&_!==o&&Ro(l,u,a,h,c,d,_.x,_.y)&&an(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function P0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Xr(n,s)&&tp(n,e,e.next,s)&&jo(n,s)&&jo(s,n)&&(t.push(n.i,e.i,s.i),Qo(e),Qo(e.next),e=i=s),e=e.next}while(e!==i);return js(e)}function I0(i,t,e,n,s,r){let o=i;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&B0(o,l)){let a=ep(o,l);o=js(o,o.next),a=js(a,a.next),$o(o,t,e,n,s,r,0),$o(a,t,e,n,s,r,0);return}l=l.next}o=o.next}while(o!==i)}function L0(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let l=t[r]*n,a=r<o-1?t[r+1]*n:i.length,c=Qd(i,l,a,n,!1);c===c.next&&(c.steiner=!0),s.push(O0(c))}s.sort(N0);for(let r=0;r<s.length;r++)e=D0(s[r],e);return e}function N0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function D0(i,t){let e=U0(i,t);if(!e)return t;let n=ep(e,i);return js(n,n.next),js(e,e.next)}function U0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Xr(i,e))return e;do{if(Xr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let l=o,a=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=a&&n!==e.x&&Kd(s<c?n:r,s,a,c,s<c?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);jo(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&k0(o,e)))&&(o=e,u=h)}e=e.next}while(e!==l);return o}function k0(i,t){return an(i.prev,i,t.prev)<0&&an(t.next,i,i.next)<0}function F0(i,t,e,n){let s=i;do s.z===0&&(s.z=gu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,z0(s)}function z0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,l=0;for(let c=0;c<e&&(l++,o=o.nextZ,!!o);c++);let a=e;for(;l>0||a>0&&o;)l!==0&&(a===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,l--):(s=o,o=o.nextZ,a--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function gu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function O0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Kd(i,t,e,n,s,r,o,l){return(s-o)*(t-l)>=(i-o)*(r-l)&&(i-o)*(n-l)>=(e-o)*(t-l)&&(e-o)*(r-l)>=(s-o)*(n-l)}function Ro(i,t,e,n,s,r,o,l){return!(i===o&&t===l)&&Kd(i,t,e,n,s,r,o,l)}function B0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!G0(i,t)&&(jo(i,t)&&jo(t,i)&&V0(i,t)&&(an(i.prev,i,t.prev)||an(i,t.prev,t))||Xr(i,t)&&an(i.prev,i,i.next)>0&&an(t.prev,t,t.next)>0)}function an(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Xr(i,t){return i.x===t.x&&i.y===t.y}function tp(i,t,e,n){let s=Tl(an(i,t,e)),r=Tl(an(i,t,n)),o=Tl(an(e,n,i)),l=Tl(an(e,n,t));return!!(s!==r&&o!==l||s===0&&Sl(i,e,t)||r===0&&Sl(i,n,t)||o===0&&Sl(e,i,n)||l===0&&Sl(e,t,n))}function Sl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Tl(i){return i>0?1:i<0?-1:0}function G0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&tp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function jo(i,t){return an(i.prev,i,i.next)<0?an(i,t,i.next)>=0&&an(i,i.prev,t)>=0:an(i,t,i.prev)<0||an(i,i.next,t)<0}function V0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ep(i,t){let e=xu(i.i,i.x,i.y),n=xu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function id(i,t,e,n){let s=xu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Qo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function xu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function H0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}function sd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function rd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function X0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function q0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}function or(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(od(s))s.isRenderTargetTexture?(ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(od(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Un(i){let t={};for(let e=0;e<i.length;e++){let n=or(i[e]);for(let s in n)t[s]=n[s]}return t}function od(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Y0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Vu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}function Cr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function wl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function np(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function $0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function j0(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let l=np(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let a=$0(r,t,e,n,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}function ad(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ld(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function cd(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}function Q0(){this._document.hidden===!1&&this.reset()}function Xu(i,t,e,n){let s=ag(n);switch(e){case Nu:return i*t;case Mc:return i*t/s.components*s.byteLength;case bc:return i*t/s.components*s.byteLength;case Ds:return i*t*2/s.components*s.byteLength;case Sc:return i*t*2/s.components*s.byteLength;case Du:return i*t*3/s.components*s.byteLength;case Ei:return i*t*4/s.components*s.byteLength;case Tc:return i*t*4/s.components*s.byteLength;case ma:case ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xa:case va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ac:case Cc:return Math.max(i,16)*Math.max(t,8)/4;case wc:case Ec:return Math.max(i,8)*Math.max(t,8)/2;case Rc:case Pc:case Lc:case Nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ic:case _a:case Dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Fc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case zc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Bc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Vc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case qc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Yc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Zc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Jc:case $c:case jc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Qc:case Kc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ya:case th:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ag(i){switch(i){case Hn:case Ru:return{byteLength:1,components:1};case jr:case Pu:case dn:return{byteLength:2,components:1};case _c:case yc:return{byteLength:2,components:4};case Ai:case vc:case Bn:return{byteLength:4,components:1};case Iu:case Lu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var pd,bu,md,er,gd,Jr,Ls,En,Le,ds,$r,ni,Su,Tu,xd,nr,vd,_d,yd,Md,bd,Sd,Td,wd,wu,Au,Ad,Ed,Cd,Rd,Pd,Id,Ld,Nd,Dd,Ll,Nl,Dl,Nr,Ul,kl,Fl,zl,gc,Ud,kd,Wi,aa,la,ca,ir,ha,ua,fa,Eu,ps,Ns,da,pa,Ol,ki,Bl,ln,xc,Cu,zn,Fd,sr,Hn,Ru,Pu,jr,vc,Ai,Bn,dn,_c,yc,rr,Iu,Lu,Nu,Du,Ei,zi,Xi,Mc,bc,Ds,Sc,Tc,ma,ga,xa,va,wc,Ac,Ec,Cc,Rc,Pc,Ic,Lc,Nc,_a,Dc,Uc,kc,Fc,zc,Oc,Bc,Gc,Vc,Hc,Wc,Xc,qc,Yc,Zc,Jc,$c,jc,Qc,Kc,ya,th,Lo,Gl,Rl,uu,fu,du,pu,zd,Ma,Od,ii,yn,No,Do,ze,Pl,Bd,Gd,Vd,Hd,Uu,Wd,Xd,ku,Fu,qd,ba,zu,di,Dr,Jm,Ef,kr,$d,Oi,Rn,Fh,Vl,ht,Ye,B,Oh,Cf,me,Bh,Rf,Pf,Ae,xr,Hl,e0,Fr,n0,Vh,In,He,Wl,cn,Uo,Xl,de,vr,_i,i0,s0,Ss,ja,Jn,If,Lf,un,ko,r0,Nf,_r,is,Qa,bo,o0,a0,Df,Uf,kf,Ff,l0,yr,Hh,Wh,Xh,Ln,Te,c0,zr,jd,yi,Xs,Ut,Pn,Or,Mi,ss,Yh,rs,Mr,br,zf,Zh,Jh,$h,jh,Qh,Kh,Fo,Bi,os,bi,Ka,Sr,Tr,wr,Ts,ws,qs,So,tl,el,Ys,h0,gn,nl,u0,xn,Br,Gr,zt,f0,To,eu,Gi,d0,fi,nu,Ar,$n,wo,Di,il,sl,pe,iu,p0,m0,jn,g0,Si,as,su,rl,ol,Vr,Qn,Of,Zs,al,Bf,ll,cl,hl,Gf,Vf,Hf,ul,fl,dl,ru,pl,Wf,ml,Xt,zo,cs,Er,Xf,xl,qf,v0,Ao,Eo,Kn,Js,_0,vl,Es,Yf,ql,Hr,Yl,Zl,Zf,Co,_l,ou,Jf,Jl,$f,jf,Oo,$l,Qf,mu,Ml,bl,Ti,Bo,hs,us,Go,Vo,Nn,$s,ue,Vi,Ho,ti,Wr,jl,td,ed,au,lu,cu,wi,Wo,Ql,Xo,Kl,qo,Yo,Zo,tc,ec,Jo,Oe,vu,pi,tn,W0,mi,fs,Qs,On,Ko,Hi,Ue,Pe,Cs,Ci,Z0,J0,ke,qr,Ie,Dn,nc,ic,Rs,sc,rc,oc,ac,ei,Ps,lc,cc,hc,ta,Is,uc,Il,fc,ip,Yr,Rr,dc,ea,na,ia,hu,hd,ud,pc,Al,El,Ui,sa,As,fd,dd,Fn,Ks,_u,ra,tr,Pr,Ir,Zr,mc,oa,Hu,K0,Wu,tg,eg,ng,ig,sg,rg,og,Cl,yu,Ke,Uy,Mu,qu=Fe(()=>{pd=0,bu=1,md=2,er=1,gd=2,Jr=3,Ls=0,En=1,Le=2,ds=0,$r=1,ni=2,Su=3,Tu=4,xd=5,nr=100,vd=101,_d=102,yd=103,Md=104,bd=200,Sd=201,Td=202,wd=203,wu=204,Au=205,Ad=206,Ed=207,Cd=208,Rd=209,Pd=210,Id=211,Ld=212,Nd=213,Dd=214,Ll=0,Nl=1,Dl=2,Nr=3,Ul=4,kl=5,Fl=6,zl=7,gc=0,Ud=1,kd=2,Wi=0,aa=1,la=2,ca=3,ir=4,ha=5,ua=6,fa=7,Eu=300,ps=301,Ns=302,da=303,pa=304,Ol=1e3,ki=1001,Bl=1002,ln=1003,xc=1004,Cu=1005,zn=1006,Fd=1007,sr=1008,Hn=1009,Ru=1010,Pu=1011,jr=1012,vc=1013,Ai=1014,Bn=1015,dn=1016,_c=1017,yc=1018,rr=1020,Iu=35902,Lu=35899,Nu=1021,Du=1022,Ei=1023,zi=1026,Xi=1027,Mc=1028,bc=1029,Ds=1030,Sc=1031,Tc=1033,ma=33776,ga=33777,xa=33778,va=33779,wc=35840,Ac=35841,Ec=35842,Cc=35843,Rc=36196,Pc=37492,Ic=37496,Lc=37488,Nc=37489,_a=37490,Dc=37491,Uc=37808,kc=37809,Fc=37810,zc=37811,Oc=37812,Bc=37813,Gc=37814,Vc=37815,Hc=37816,Wc=37817,Xc=37818,qc=37819,Yc=37820,Zc=37821,Jc=36492,$c=36494,jc=36495,Qc=36283,Kc=36284,ya=36285,th=36286,Lo=2300,Gl=2301,Rl=2302,uu=2303,fu=2400,du=2401,pu=2402,zd=3200,Ma=0,Od=1,ii="",yn="srgb",No="srgb-linear",Do="linear",ze="srgb",Pl=7680,Bd=519,Gd=512,Vd=513,Hd=514,Uu=515,Wd=516,Xd=517,ku=518,Fu=519,qd=35044,ba=35048,zu="300 es",di=2e3,Dr=2001;Jm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Jm.Float16Array=Float16Array);Ef={},kr=null;$d={[Ll]:Ll,[Dl]:Fl,[Ul]:Ul,[Nr]:kl,[Nl]:Nl,[Fl]:Dl,[zl]:zl,[kl]:Nr},Oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fh=Math.PI/180,Vl=180/Math.PI;ht=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ye=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,l){let a=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],x=r[o+2],S=r[o+3];if(h!==S||a!==d||c!==f||u!==x){let p=a*d+c*f+u*x+h*S;p<0&&(d=-d,f=-f,x=-x,S=-S,p=-p);let m=1-l;if(p<.9995){let M=Math.acos(p),b=Math.sin(M);m=Math.sin(m*M)/b,l=Math.sin(l*M)/b,a=a*m+d*l,c=c*m+f*l,u=u*m+x*l,h=h*m+S*l}else{a=a*m+d*l,c=c*m+f*l,u=u*m+x*l,h=h*m+S*l;let M=1/Math.sqrt(a*a+c*c+u*u+h*h);a*=M,c*=M,u*=M,h*=M}}t[e]=a,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let l=n[s],a=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],x=r[o+3];return t[e]=l*x+u*h+a*f-c*d,t[e+1]=a*x+u*d+c*h-l*f,t[e+2]=c*x+u*f+l*d-a*h,t[e+3]=u*x-l*h-a*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,l=Math.cos,a=Math.sin,c=l(n/2),u=l(s/2),h=l(r/2),d=a(n/2),f=a(s/2),x=a(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*x,this._y=c*f*h-d*u*x,this._z=c*u*x+d*f*h,this._w=c*u*h-d*f*x;break;case"YXZ":this._x=d*u*h+c*f*x,this._y=c*f*h-d*u*x,this._z=c*u*x-d*f*h,this._w=c*u*h+d*f*x;break;case"ZXY":this._x=d*u*h-c*f*x,this._y=c*f*h+d*u*x,this._z=c*u*x+d*f*h,this._w=c*u*h-d*f*x;break;case"ZYX":this._x=d*u*h-c*f*x,this._y=c*f*h+d*u*x,this._z=c*u*x-d*f*h,this._w=c*u*h+d*f*x;break;case"YZX":this._x=d*u*h+c*f*x,this._y=c*f*h+d*u*x,this._z=c*u*x-d*f*h,this._w=c*u*h-d*f*x;break;case"XZY":this._x=d*u*h-c*f*x,this._y=c*f*h-d*u*x,this._z=c*u*x+d*f*h,this._w=c*u*h+d*f*x;break;default:ce("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],l=e[5],a=e[9],c=e[2],u=e[6],h=e[10],d=n+l+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-a)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>l&&n>h){let f=2*Math.sqrt(1+n-l-h);this._w=(u-a)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(l>h){let f=2*Math.sqrt(1+l-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(a+u)/f}else{let f=2*Math.sqrt(1+h-n-l);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(a+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=e._x,a=e._y,c=e._z,u=e._w;return this._x=n*u+o*l+s*c-r*a,this._y=s*u+o*a+r*l-n*c,this._z=r*u+o*c+n*a-s*l,this._w=o*u-n*l-s*a-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let a=1-e;if(l<.9995){let c=Math.acos(l),u=Math.sin(c);a=Math.sin(a*c)/u,e=Math.sin(e*c)/u,this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this._onChangeCallback()}else this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,l=t.z,a=t.w,c=2*(o*s-l*n),u=2*(l*e-r*s),h=2*(r*n-o*e);return this.x=e+a*c+o*h-l*u,this.y=n+a*u+l*c-r*h,this.z=s+a*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,l=e.y,a=e.z;return this.x=s*a-r*l,this.y=r*o-n*a,this.z=n*l-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Oh.copy(this).projectOnVector(t),this.sub(Oh)}reflect(t){return this.sub(Oh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oh=new B,Cf=new Ye,me=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,l,a,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c)}set(t,e,n,s,r,o,l,a,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=l,u[3]=e,u[4]=r,u[5]=a,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[3],a=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],x=n[8],S=s[0],p=s[3],m=s[6],M=s[1],b=s[4],_=s[7],y=s[2],v=s[5],g=s[8];return r[0]=o*S+l*M+a*y,r[3]=o*p+l*b+a*v,r[6]=o*m+l*_+a*g,r[1]=c*S+u*M+h*y,r[4]=c*p+u*b+h*v,r[7]=c*m+u*_+h*g,r[2]=d*S+f*M+x*y,r[5]=d*p+f*b+x*v,r[8]=d*m+f*_+x*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],u=t[8];return e*o*u-e*l*c-n*r*u+n*l*a+s*r*c-s*o*a}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],u=t[8],h=u*o-l*c,d=l*a-u*r,f=c*r-o*a,x=e*h+n*d+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/x;return t[0]=h*S,t[1]=(s*c-u*n)*S,t[2]=(l*n-s*o)*S,t[3]=d*S,t[4]=(u*e-s*a)*S,t[5]=(s*r-l*e)*S,t[6]=f*S,t[7]=(n*a-c*e)*S,t[8]=(o*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(n*a,n*c,-n*(a*o+c*l)+o+t,-s*c,s*a,-s*(-c*o+a*l)+l+e,0,0,1),this}scale(t,e){return Fi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bh.makeScale(t,e)),this}rotate(t){return Fi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bh.makeRotation(-t)),this}translate(t,e){return Fi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Bh=new me,Rf=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pf=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ae=t0();Hl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{xr===void 0&&(xr=Ur("canvas")),xr.width=t.width,xr.height=t.height;let s=xr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=xr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ur("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ls(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ls(e[n]/255)*255):e[n]=ls(e[n]);return{data:e,width:t.width,height:t.height}}else return ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},e0=0,Fr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=Qr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(Gh(s[o].image)):r.push(Gh(s[o]))}else r=Gh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};n0=0,Vh=new B,In=class i extends Oi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ki,s=ki,r=zn,o=sr,l=Ei,a=Hn,c=i.DEFAULT_ANISOTROPY,u=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=Qr(),this.name="",this.source=new Fr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vh).x}get height(){return this.source.getSize(Vh).y}get depth(){return this.source.getSize(Vh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ce(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Eu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ol:t.x=t.x-Math.floor(t.x);break;case ki:t.x=t.x<0?0:1;break;case Bl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ol:t.y=t.y-Math.floor(t.y);break;case ki:t.y=t.y<0?0:1;break;case Bl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=Eu;In.DEFAULT_ANISOTROPY=1;He=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Se(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,a=t.elements,c=a[0],u=a[4],h=a[8],d=a[1],f=a[5],x=a[9],S=a[2],p=a[6],m=a[10];if(Math.abs(u-d)<.01&&Math.abs(h-S)<.01&&Math.abs(x-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+S)<.1&&Math.abs(x+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,_=(f+1)/2,y=(m+1)/2,v=(u+d)/4,g=(h+S)/4,T=(x+p)/4;return b>_&&b>y?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=v/n,r=g/n):_>y?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=v/s,r=T/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=g/r,s=T/r),this.set(n,s,r,e),this}let M=Math.sqrt((p-x)*(p-x)+(h-S)*(h-S)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(p-x)/M,this.y=(h-S)/M,this.z=(d-u)/M,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this.w=Se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this.w=Se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wl=class extends Oi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new He(0,0,t,e),this.scissorTest=!1,this.viewport=new He(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new In({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:zn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],a=l.images?l.images[0]:l.image;a.width=t,a.height=e,a.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=a.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Fr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends Wl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Uo=class extends In{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Xl=class extends In{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},de=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,l,a,c,u,h,d,f,x,S,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c,u,h,d,f,x,S,p)}set(t,e,n,s,r,o,l,a,c,u,h,d,f,x,S,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=l,m[13]=a,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=x,m[11]=S,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/vr.setFromMatrixColumn(t,0).length(),r=1/vr.setFromMatrixColumn(t,1).length(),o=1/vr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*u,f=o*h,x=l*u,S=l*h;e[0]=a*u,e[4]=-a*h,e[8]=c,e[1]=f+x*c,e[5]=d-S*c,e[9]=-l*a,e[2]=S-d*c,e[6]=x+f*c,e[10]=o*a}else if(t.order==="YXZ"){let d=a*u,f=a*h,x=c*u,S=c*h;e[0]=d+S*l,e[4]=x*l-f,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-l,e[2]=f*l-x,e[6]=S+d*l,e[10]=o*a}else if(t.order==="ZXY"){let d=a*u,f=a*h,x=c*u,S=c*h;e[0]=d-S*l,e[4]=-o*h,e[8]=x+f*l,e[1]=f+x*l,e[5]=o*u,e[9]=S-d*l,e[2]=-o*c,e[6]=l,e[10]=o*a}else if(t.order==="ZYX"){let d=o*u,f=o*h,x=l*u,S=l*h;e[0]=a*u,e[4]=x*c-f,e[8]=d*c+S,e[1]=a*h,e[5]=S*c+d,e[9]=f*c-x,e[2]=-c,e[6]=l*a,e[10]=o*a}else if(t.order==="YZX"){let d=o*a,f=o*c,x=l*a,S=l*c;e[0]=a*u,e[4]=S-d*h,e[8]=x*h+f,e[1]=h,e[5]=o*u,e[9]=-l*u,e[2]=-c*u,e[6]=f*h+x,e[10]=d-S*h}else if(t.order==="XZY"){let d=o*a,f=o*c,x=l*a,S=l*c;e[0]=a*u,e[4]=-h,e[8]=c*u,e[1]=d*h+S,e[5]=o*u,e[9]=f*h-x,e[2]=x*h-f,e[6]=l*u,e[10]=S*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(i0,t,s0)}lookAt(t,e,n){let s=this.elements;return Jn.subVectors(t,e),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),Ss.crossVectors(n,Jn),Ss.lengthSq()===0&&(Math.abs(n.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),Ss.crossVectors(n,Jn)),Ss.normalize(),ja.crossVectors(Jn,Ss),s[0]=Ss.x,s[4]=ja.x,s[8]=Jn.x,s[1]=Ss.y,s[5]=ja.y,s[9]=Jn.y,s[2]=Ss.z,s[6]=ja.z,s[10]=Jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[4],a=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],x=n[2],S=n[6],p=n[10],m=n[14],M=n[3],b=n[7],_=n[11],y=n[15],v=s[0],g=s[4],T=s[8],A=s[12],w=s[1],R=s[5],C=s[9],E=s[13],L=s[2],N=s[6],D=s[10],F=s[14],O=s[3],U=s[7],V=s[11],$=s[15];return r[0]=o*v+l*w+a*L+c*O,r[4]=o*g+l*R+a*N+c*U,r[8]=o*T+l*C+a*D+c*V,r[12]=o*A+l*E+a*F+c*$,r[1]=u*v+h*w+d*L+f*O,r[5]=u*g+h*R+d*N+f*U,r[9]=u*T+h*C+d*D+f*V,r[13]=u*A+h*E+d*F+f*$,r[2]=x*v+S*w+p*L+m*O,r[6]=x*g+S*R+p*N+m*U,r[10]=x*T+S*C+p*D+m*V,r[14]=x*A+S*E+p*F+m*$,r[3]=M*v+b*w+_*L+y*O,r[7]=M*g+b*R+_*N+y*U,r[11]=M*T+b*C+_*D+y*V,r[15]=M*A+b*E+_*F+y*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],l=t[5],a=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],x=t[3],S=t[7],p=t[11],m=t[15],M=a*f-c*d,b=l*f-c*h,_=l*d-a*h,y=o*f-c*u,v=o*d-a*u,g=o*h-l*u;return e*(S*M-p*b+m*_)-n*(x*M-p*y+m*v)+s*(x*b-S*y+m*g)-r*(x*_-S*v+p*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],l=t[9],a=t[2],c=t[6],u=t[10];return e*(o*u-l*c)-n*(r*u-l*a)+s*(r*c-o*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],x=t[12],S=t[13],p=t[14],m=t[15],M=e*l-n*o,b=e*a-s*o,_=e*c-r*o,y=n*a-s*l,v=n*c-r*l,g=s*c-r*a,T=u*S-h*x,A=u*p-d*x,w=u*m-f*x,R=h*p-d*S,C=h*m-f*S,E=d*m-f*p,L=M*E-b*C+_*R+y*w-v*A+g*T;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/L;return t[0]=(l*E-a*C+c*R)*N,t[1]=(s*C-n*E-r*R)*N,t[2]=(S*g-p*v+m*y)*N,t[3]=(d*v-h*g-f*y)*N,t[4]=(a*w-o*E-c*A)*N,t[5]=(e*E-s*w+r*A)*N,t[6]=(p*_-x*g-m*b)*N,t[7]=(u*g-d*_+f*b)*N,t[8]=(o*C-l*w+c*T)*N,t[9]=(n*w-e*C-r*T)*N,t[10]=(x*v-S*_+m*M)*N,t[11]=(h*_-u*v-f*M)*N,t[12]=(l*A-o*R-a*T)*N,t[13]=(e*R-n*A+s*T)*N,t[14]=(S*b-x*y-p*M)*N,t[15]=(u*y-h*b+d*M)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,l=t.y,a=t.z,c=r*o,u=r*l;return this.set(c*o+n,c*l-s*a,c*a+s*l,0,c*l+s*a,u*l+n,u*a-s*o,0,c*a-s*l,u*a+s*o,r*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,l=e._z,a=e._w,c=r+r,u=o+o,h=l+l,d=r*c,f=r*u,x=r*h,S=o*u,p=o*h,m=l*h,M=a*c,b=a*u,_=a*h,y=n.x,v=n.y,g=n.z;return s[0]=(1-(S+m))*y,s[1]=(f+_)*y,s[2]=(x-b)*y,s[3]=0,s[4]=(f-_)*v,s[5]=(1-(d+m))*v,s[6]=(p+M)*v,s[7]=0,s[8]=(x+b)*g,s[9]=(p-M)*g,s[10]=(1-(d+S))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=vr.set(s[0],s[1],s[2]).length(),l=vr.set(s[4],s[5],s[6]).length(),a=vr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),_i.copy(this);let c=1/o,u=1/l,h=1/a;return _i.elements[0]*=c,_i.elements[1]*=c,_i.elements[2]*=c,_i.elements[4]*=u,_i.elements[5]*=u,_i.elements[6]*=u,_i.elements[8]*=h,_i.elements[9]*=h,_i.elements[10]*=h,e.setFromRotationMatrix(_i),n.x=o,n.y=l,n.z=a,this}makePerspective(t,e,n,s,r,o,l=di,a=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),x,S;if(a)x=r/(o-r),S=o*r/(o-r);else if(l===di)x=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(l===Dr)x=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,l=di,a=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),x,S;if(a)x=1/(o-r),S=o/(o-r);else if(l===di)x=-2/(o-r),S=-(o+r)/(o-r);else if(l===Dr)x=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},vr=new B,_i=new de,i0=new B(0,0,0),s0=new B(1,1,1),Ss=new B,ja=new B,Jn=new B,If=new de,Lf=new Ye,un=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],l=s[8],a=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Se(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-Se(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-Se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return If.makeRotationFromQuaternion(t),this.setFromRotationMatrix(If,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Lf.setFromEuler(this),this.setFromQuaternion(Lf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";ko=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},r0=0,Nf=new B,_r=new Ye,is=new de,Qa=new B,bo=new B,o0=new B,a0=new Ye,Df=new B(1,0,0),Uf=new B(0,1,0),kf=new B(0,0,1),Ff={type:"added"},l0={type:"removed"},yr={type:"childadded",child:null},Hh={type:"childremoved",child:null},Wh=!0,Xh=!0,Ln=class i extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=Qr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new un,n=new Ye,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new me}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=Wh,this.matrixWorldAutoUpdate=Xh,this.matrixWorldNeedsUpdate=!1,this.layers=new ko,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _r.setFromAxisAngle(t,e),this.quaternion.multiply(_r),this}rotateOnWorldAxis(t,e){return _r.setFromAxisAngle(t,e),this.quaternion.premultiply(_r),this}rotateX(t){return this.rotateOnAxis(Df,t)}rotateY(t){return this.rotateOnAxis(Uf,t)}rotateZ(t){return this.rotateOnAxis(kf,t)}translateOnAxis(t,e){return Nf.copy(t).applyQuaternion(this.quaternion),this.position.add(Nf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Df,t)}translateY(t){return this.translateOnAxis(Uf,t)}translateZ(t){return this.translateOnAxis(kf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qa.copy(t):Qa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(bo,Qa,this.up):is.lookAt(Qa,bo,this.up),this.quaternion.setFromRotationMatrix(is),s&&(is.extractRotation(s.matrixWorld),_r.setFromRotationMatrix(is),this.quaternion.premultiply(_r.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(he("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ff),yr.child=t,this.dispatchEvent(yr),yr.child=null):he("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(l0),Hh.child=t,this.dispatchEvent(Hh),Hh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),is.multiply(t.parent.matrixWorld)),t.applyMatrix4(is),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ff),yr.child=t,this.dispatchEvent(yr),yr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,t,o0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,a0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,u=a.length;c<u;c++){let h=a[c];r(t.shapes,h)}else r(t.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(t.materials,this.material[a]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(t.animations,a))}}if(e){let l=o(t.geometries),a=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),x=o(t.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(l){let a=[];for(let c in l){let u=l[c];delete u.metadata,a.push(u)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xh=t}};Ln.DEFAULT_UP=new B(0,1,0);Te=class extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},c0={type:"move"},zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let S of t.hand.values()){let p=e.getJointPose(S,n),m=this._getHandJoint(c,S);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,x=.005;c.inputState.pinching&&d>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(c0)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Te;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},Xs={h:0,s:0,l:0};Ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ae.workingColorSpace){if(t=jm(t,1),e=Se(e,0,1),n=Se(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=qh(o,r,t+1/3),this.g=qh(o,r,t),this.b=qh(o,r,t-1/3)}return Ae.colorSpaceToWorking(this,s),this}setStyle(t,e=yn){function n(r){r!==void 0&&parseFloat(r)<1&&ce("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ce("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ce("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=yn){let n=jd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ce("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}copyLinearToSRGB(t){return this.r=Lr(t.r),this.g=Lr(t.g),this.b=Lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=yn){return Ae.workingToColorSpace(Pn.copy(this),t),Math.round(Se(Pn.r*255,0,255))*65536+Math.round(Se(Pn.g*255,0,255))*256+Math.round(Se(Pn.b*255,0,255))}getHexString(t=yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.workingToColorSpace(Pn.copy(this),e);let n=Pn.r,s=Pn.g,r=Pn.b,o=Math.max(n,s,r),l=Math.min(n,s,r),a,c,u=(l+o)/2;if(l===o)a=0,c=0;else{let h=o-l;switch(c=u<=.5?h/(o+l):h/(2-o-l),o){case n:a=(s-r)/h+(s<r?6:0);break;case s:a=(r-n)/h+2;break;case r:a=(n-s)/h+4;break}a/=6}return t.h=a,t.s=c,t.l=u,t}getRGB(t,e=Ae.workingColorSpace){return Ae.workingToColorSpace(Pn.copy(this),e),t.r=Pn.r,t.g=Pn.g,t.b=Pn.b,t}getStyle(t=yn){Ae.workingToColorSpace(Pn.copy(this),t);let e=Pn.r,n=Pn.g,s=Pn.b;return t!==yn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(yi),this.setHSL(yi.h+t,yi.s+e,yi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(yi),t.getHSL(Xs),yi.s===0&&(yi.h=Xs.h),Xs.s===0&&(Xs.h=yi.h);let n=zh(yi.h,Xs.h,e),s=zh(yi.s,Xs.s,e),r=zh(yi.l,Xs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new Ut;Ut.NAMES=jd;Or=class extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Mi=new B,ss=new B,Yh=new B,rs=new B,Mr=new B,br=new B,zf=new B,Zh=new B,Jh=new B,$h=new B,jh=new He,Qh=new He,Kh=new He,Fo=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Mi.subVectors(t,e),s.cross(Mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Mi.subVectors(s,e),ss.subVectors(n,e),Yh.subVectors(t,e);let o=Mi.dot(Mi),l=Mi.dot(ss),a=Mi.dot(Yh),c=ss.dot(ss),u=ss.dot(Yh),h=o*c-l*l;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*a-l*u)*d,x=(o*u-l*a)*d;return r.set(1-f-x,x,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(t,e,n,s,r,o,l,a){return this.getBarycoord(t,e,n,s,rs)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,rs.x),a.addScaledVector(o,rs.y),a.addScaledVector(l,rs.z),a)}static getInterpolatedAttribute(t,e,n,s,r,o){return jh.setScalar(0),Qh.setScalar(0),Kh.setScalar(0),jh.fromBufferAttribute(t,e),Qh.fromBufferAttribute(t,n),Kh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(jh,r.x),o.addScaledVector(Qh,r.y),o.addScaledVector(Kh,r.z),o}static isFrontFacing(t,e,n,s){return Mi.subVectors(n,e),ss.subVectors(t,e),Mi.cross(ss).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mi.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),Mi.cross(ss).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,l;Mr.subVectors(s,n),br.subVectors(r,n),Zh.subVectors(t,n);let a=Mr.dot(Zh),c=br.dot(Zh);if(a<=0&&c<=0)return e.copy(n);Jh.subVectors(t,s);let u=Mr.dot(Jh),h=br.dot(Jh);if(u>=0&&h<=u)return e.copy(s);let d=a*h-u*c;if(d<=0&&a>=0&&u<=0&&a-u>0)return o=a/(a-u),e.copy(n).addScaledVector(Mr,o);$h.subVectors(t,r);let f=Mr.dot($h),x=br.dot($h);if(x>=0&&f<=x)return e.copy(r);let S=f*c-a*x;if(S<=0&&c>=0&&x<=0)return l=c/(c-x),e.copy(n).addScaledVector(br,l);let p=u*x-f*h;if(p<=0&&h-u>=0&&f-x>=0)return zf.subVectors(r,s),l=(h-u)/(h-u+(f-x)),e.copy(s).addScaledVector(zf,l);let m=1/(p+S+d);return o=S*m,l=d*m,e.copy(n).addScaledVector(Mr,o).addScaledVector(br,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bi=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=bi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,bi):bi.fromBufferAttribute(r,o),bi.applyMatrix4(t.matrixWorld),this.expandByPoint(bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ka.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ka.copy(n.boundingBox)),Ka.applyMatrix4(t.matrixWorld),this.union(Ka)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,bi),bi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(So),tl.subVectors(this.max,So),Sr.subVectors(t.a,So),Tr.subVectors(t.b,So),wr.subVectors(t.c,So),!tu(h0,Sr,Tr,wr,tl)))return!1;Ts.subVectors(Tr,Sr),ws.subVectors(wr,Tr),qs.subVectors(Sr,wr);let e=[0,-Ts.z,Ts.y,0,-ws.z,ws.y,0,-qs.z,qs.y,Ts.z,0,-Ts.x,ws.z,0,-ws.x,qs.z,0,-qs.x,-Ts.y,Ts.x,0,-ws.y,ws.x,0,-qs.y,qs.x,0];return tu(e,Sr,Tr,wr,tl)?(el.crossVectors(Ts,ws),e=[el.x,el.y,el.z],tu(e,Sr,Tr,wr,tl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(os[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),os[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),os[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),os[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),os[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),os[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),os[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),os[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(os),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},os=[new B,new B,new B,new B,new B,new B,new B,new B],bi=new B,Ka=new Bi,Sr=new B,Tr=new B,wr=new B,Ts=new B,ws=new B,qs=new B,So=new B,tl=new B,el=new B,Ys=new B,h0=[1,0,0,0,1,0,0,0,1];gn=new B,nl=new ht,u0=0,xn=class extends Oi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:u0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=qd,this.updateRanges=[],this.gpuType=Bn,this.version=0,this._normalizationScale=t!==void 0?Bu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)nl.fromBufferAttribute(this,e),nl.applyMatrix3(t),this.setXY(e,nl.x,nl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix3(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Qm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Km(t,this.array)}},Br=class extends xn{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Gr=class extends xn{constructor(t,e,n){super(new Uint32Array(t),e,n)}},zt=class extends xn{constructor(t,e,n){super(new Float32Array(t),e,n)}},f0=new Bi,To=new B,eu=new B,Gi=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):f0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;To.subVectors(t,this.center);let e=To.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(To,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(eu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(To.copy(t.center).add(eu)),this.expandByPoint(To.copy(t.center).sub(eu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},d0=0,fi=new de,nu=new Ln,Ar=new B,$n=new Bi,wo=new Bi,Di=new B,il=new B,sl=new B,pe=class i extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=Qr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zm(t)?Gr:Br)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new me().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return fi.makeRotationFromQuaternion(t),this.applyMatrix4(fi),this}rotateX(t){return fi.makeRotationX(t),this.applyMatrix4(fi),this}rotateY(t){return fi.makeRotationY(t),this.applyMatrix4(fi),this}rotateZ(t){return fi.makeRotationZ(t),this.applyMatrix4(fi),this}translate(t,e,n){return fi.makeTranslation(t,e,n),this.applyMatrix4(fi),this}scale(t,e,n){return fi.makeScale(t,e,n),this.applyMatrix4(fi),this}lookAt(t){return nu.lookAt(t),nu.updateMatrix(),this.applyMatrix4(nu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new zt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(il.addVectors(this.boundingBox.min,$n.min),sl.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(il),this.boundingBox.expandByPoint(sl)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&he('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if($n.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let l=e[r];wo.setFromBufferAttribute(l),this.morphTargetsRelative?(il.addVectors($n.min,wo.min),sl.addVectors($n.max,wo.max),$n.expandByPoint(il),$n.expandByPoint(sl)):($n.expandByPoint(wo.min),$n.expandByPoint(wo.max))}$n.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Di.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Di));if(e)for(let r=0,o=e.length;r<o;r++){let l=e[r],a=this.morphTargetsRelative;for(let c=0,u=l.count;c<u;c++)Di.fromBufferAttribute(l,c),a&&(Ar.fromBufferAttribute(t,c),Di.add(Ar)),s=Math.max(s,n.distanceToSquared(Di))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&he('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){he("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new xn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],a=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)l[A]=new B,a[A]=new B;let u=new B,h=new B,d=new B,f=new ht,x=new ht,S=new ht,p=new B,m=new B;function M(A,w,R){c[A]=c[w]=c[R]=1,u.fromBufferAttribute(n,A),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,R),f.fromBufferAttribute(r,A),x.fromBufferAttribute(r,w),S.fromBufferAttribute(r,R),h.sub(u),d.sub(u),x.sub(f),S.sub(f);let C=1/(x.x*S.y-S.x*x.y);isFinite(C)&&(p.copy(h).multiplyScalar(S.y).addScaledVector(d,-x.y).multiplyScalar(C),m.copy(d).multiplyScalar(x.x).addScaledVector(h,-S.x).multiplyScalar(C),l[A].add(p),l[w].add(p),l[R].add(p),a[A].add(m),a[w].add(m),a[R].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let A=0,w=b.length;A<w;++A){let R=b[A],C=R.start,E=R.count;for(let L=C,N=Math.min(t.count,C+E);L<N;L+=3)M(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let _=new B,y=new B,v=new B,g=new B;function T(A){v.fromBufferAttribute(s,A),g.copy(v);let w=l[A];_.copy(w),_.sub(v.multiplyScalar(v.dot(w))).normalize(),_.lengthSq()===0&&(Math.abs(g.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(g,_).normalize()),y.crossVectors(g,w);let C=y.dot(a[A])<0?-1:1;o.setXYZW(A,_.x,_.y,_.z,C)}for(let A=0,w=n.count;A<w;++A)c[A]&&T(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new xn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new B,r=new B,o=new B,l=new B,a=new B,c=new B,u=new B,h=new B;if(t)for(let d=0,f=t.count;d<f;d+=3){let x=t.getX(d+0),S=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,S),o.fromBufferAttribute(e,p),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),l.fromBufferAttribute(n,x),a.fromBufferAttribute(n,S),c.fromBufferAttribute(n,p),l.add(u),a.add(u),c.add(u),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(S,a.x,a.y,a.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Di.fromBufferAttribute(t,e),Di.normalize(),t.setXYZ(e,Di.x,Di.y,Di.z)}toNonIndexed(){function t(l,a){let c=l.array,u=l.itemSize,h=l.normalized,d=new c.constructor(a.length*u),f=0,x=0;for(let S=0,p=a.length;S<p;S++){l.isInterleavedBufferAttribute?f=a[S]*l.data.stride+l.offset:f=a[S]*u;for(let m=0;m<u;m++)d[x++]=c[f++]}return new xn(d,u,h)}if(this.index===null)return ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let a=s[l],c=t(a,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=t(d,n);a.push(f)}e.morphAttributes[l]=a}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(t[c]=a[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let a in n){let c=n[a];t.data.attributes[a]=c.toJSON(t.data)}let s={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(s[a]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},iu=new B,p0=new B,m0=new me,jn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=iu.subVectors(n,e).cross(p0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(iu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||m0.getNormalMatrix(t),s=this.coplanarPoint(iu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},g0=0,Si=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=Qr(),this.name="",this.type="Material",this.blending=$r,this.side=Ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wu,this.blendDst=Au,this.blendEquation=nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pl,this.stencilZFail=Pl,this.stencilZPass=Pl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ce(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ut().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new jn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ht().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},as=new B,su=new B,rl=new B,ol=new B,Vr=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,as)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=as.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(as.copy(this.origin).addScaledVector(this.direction,e),as.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){su.copy(t).add(e).multiplyScalar(.5),rl.copy(e).sub(t).normalize(),ol.copy(this.origin).sub(su);let r=t.distanceTo(e)*.5,o=-this.direction.dot(rl),l=ol.dot(this.direction),a=-ol.dot(rl),c=ol.lengthSq(),u=Math.abs(1-o*o),h,d,f,x;if(u>0)if(h=o*a-l,d=o*l-a,x=r*u,h>=0)if(d>=-x)if(d<=x){let S=1/u;h*=S,d*=S,f=h*(h+o*d+2*l)+d*(o*h+d+2*a)+c}else d=r,h=Math.max(0,-(o*d+l)),f=-h*h+d*(d+2*a)+c;else d=-r,h=Math.max(0,-(o*d+l)),f=-h*h+d*(d+2*a)+c;else d<=-x?(h=Math.max(0,-(-o*r+l)),d=h>0?-r:Math.min(Math.max(-r,-a),r),f=-h*h+d*(d+2*a)+c):d<=x?(h=0,d=Math.min(Math.max(-r,-a),r),f=d*(d+2*a)+c):(h=Math.max(0,-(o*r+l)),d=h>0?r:Math.min(Math.max(-r,-a),r),f=-h*h+d*(d+2*a)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+l)),f=-h*h+d*(d+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(su).addScaledVector(rl,d),f}intersectSphere(t,e){if(t.radius<0)return null;as.subVectors(t.center,this.origin);let n=as.dot(this.direction),s=as.dot(as)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,l,a,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(l=(t.min.z-d.z)*h,a=(t.max.z-d.z)*h):(l=(t.max.z-d.z)*h,a=(t.min.z-d.z)*h),n>a||l>s)||((l>n||n!==n)&&(n=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,as)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,l=this.direction,a=l.x,c=l.y,u=l.z,h=t.x-o.x,d=t.y-o.y,f=t.z-o.z,x=e.x-o.x,S=e.y-o.y,p=e.z-o.z,m=n.x-o.x,M=n.y-o.y,b=n.z-o.z,_=Math.abs(a),y=Math.abs(c),v=Math.abs(u),g,T,A,w,R,C,E,L,N,D,F,O;if(_>=y&&_>=v?(A=a,C=h,N=x,O=m,a>=0?(g=c,T=u,w=d,R=f,E=S,L=p,D=M,F=b):(g=u,T=c,w=f,R=d,E=p,L=S,D=b,F=M)):y>=v?(A=c,C=d,N=S,O=M,c>=0?(g=u,T=a,w=f,R=h,E=p,L=x,D=b,F=m):(g=a,T=u,w=h,R=f,E=x,L=p,D=m,F=b)):(A=u,C=f,N=p,O=b,u>=0?(g=a,T=c,w=h,R=d,E=x,L=S,D=m,F=M):(g=c,T=a,w=d,R=h,E=S,L=x,D=M,F=m)),A===0)return null;let U=g/A,V=T/A,$=1/A,nt=w-U*C,dt=R-V*C,W=E-U*N,it=L-V*N,pt=D-U*O,mt=F-V*O,at=pt*it-mt*W,ot=nt*mt-dt*pt,Lt=W*dt-it*nt;if(s){if(at<0||ot<0||Lt<0)return null}else if((at<0||ot<0||Lt<0)&&(at>0||ot>0||Lt>0))return null;let bt=at+ot+Lt;if(bt===0)return null;let Ft=$*(at*C+ot*N+Lt*O);return(bt>0?Ft<0:Ft>0)?null:this.at(Ft/bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qn=class extends Si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Of=new de,Zs=new Vr,al=new Gi,Bf=new B,ll=new B,cl=new B,hl=new B,Gf=new B,Vf=new B,Hf=new B,ul=new ht,fl=new ht,dl=new ht,ru=new He,pl=new He,Wf=new B,ml=new B,Xt=class extends Ln{constructor(t=new pe,e=new Qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(o&&a){pl.setScalar(0);for(let c=0,u=o.length;c<u;c++){let h=a[c];h!==0&&(ru.fromBufferAttribute(o[c],e),l?pl.addScaledVector(ru,h):pl.addScaledVector(ru.sub(n),h))}n.add(pl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),al.copy(n.boundingSphere),al.applyMatrix4(r),Zs.copy(t.ray).recast(t.near),!(al.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere(al,Bf)===null||Zs.origin.distanceToSquared(Bf)>(t.far-t.near)**2))&&(Of.copy(r).invert(),Zs.copy(t.ray).applyMatrix4(Of),!(n.boundingBox!==null&&Zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Zs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(l!==null)if(Array.isArray(o))for(let x=0,S=d.length;x<S;x++){let p=d[x],m=o[p.materialIndex],M=Math.max(p.start,f.start),b=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let _=M,y=b;_<y;_+=3){let v=l.getX(_),g=l.getX(_+1),T=l.getX(_+2);s=gl(this,m,t,n,c,u,h,v,g,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let p=x,m=S;p<m;p+=3){let M=l.getX(p),b=l.getX(p+1),_=l.getX(p+2);s=gl(this,o,t,n,c,u,h,M,b,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let x=0,S=d.length;x<S;x++){let p=d[x],m=o[p.materialIndex],M=Math.max(p.start,f.start),b=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let _=M,y=b;_<y;_+=3){let v=_,g=_+1,T=_+2;s=gl(this,m,t,n,c,u,h,v,g,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),S=Math.min(a.count,f.start+f.count);for(let p=x,m=S;p<m;p+=3){let M=p,b=p+1,_=p+2;s=gl(this,o,t,n,c,u,h,M,b,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};zo=class extends In{constructor(t=null,e=1,n=1,s,r,o,l,a,c=ln,u=ln,h,d){super(null,o,l,a,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cs=class extends xn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Er=new de,Xf=new de,xl=[],qf=new Bi,v0=new de,Ao=new Xt,Eo=new Gi,Kn=class extends Xt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new cs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,v0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Er),qf.copy(t.boundingBox).applyMatrix4(Er),this.boundingBox.union(qf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Er),Eo.copy(t.boundingSphere).applyMatrix4(Er),this.boundingSphere.union(Eo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ao.geometry=this.geometry,Ao.material=this.material,Ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eo.copy(this.boundingSphere),Eo.applyMatrix4(n),t.ray.intersectsSphere(Eo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Er),Xf.multiplyMatrices(n,Er),Ao.matrixWorld=Xf,Ao.raycast(t,xl);for(let o=0,l=xl.length;o<l;o++){let a=xl[o];a.instanceId=r,a.object=this,e.push(a)}xl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new zo(new Float32Array(s*this.count),s,this.count,Mc,Bn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*t;return r[a]=l,r.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Js=new Gi,_0=new ht(.5,.5),vl=new B,Es=class{constructor(t=new jn,e=new jn,n=new jn,s=new jn,r=new jn,o=new jn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=di,n=!1){let s=this.planes,r=t.elements,o=r[0],l=r[1],a=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],x=r[8],S=r[9],p=r[10],m=r[11],M=r[12],b=r[13],_=r[14],y=r[15];if(s[0].setComponents(c-o,f-u,m-x,y-M).normalize(),s[1].setComponents(c+o,f+u,m+x,y+M).normalize(),s[2].setComponents(c+l,f+h,m+S,y+b).normalize(),s[3].setComponents(c-l,f-h,m-S,y-b).normalize(),n)s[4].setComponents(a,d,p,_).normalize(),s[5].setComponents(c-a,f-d,m-p,y-_).normalize();else if(s[4].setComponents(c-a,f-d,m-p,y-_).normalize(),e===di)s[5].setComponents(c+a,f+d,m+p,y+_).normalize();else if(e===Dr)s[5].setComponents(a,d,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Js.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Js.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(t){Js.center.set(0,0,0);let e=_0.distanceTo(t.center);return Js.radius=.7071067811865476+e,Js.applyMatrix4(t.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(vl.x=s.normal.x>0?t.max.x:t.min.x,vl.y=s.normal.y>0?t.max.y:t.min.y,vl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(vl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yf=new de,ql=class i{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Yf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Es),n[s].setFromProjectionMatrix(Yf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Es),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}},Hr=class extends Si{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Yl=new B,Zl=new B,Zf=new de,Co=new Vr,_l=new Gi,ou=new B,Jf=new B,Jl=class extends Ln{constructor(t=new pe,e=new Hr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Yl.fromBufferAttribute(e,s-1),Zl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Yl.distanceTo(Zl);t.setAttribute("lineDistance",new zt(n,1))}else ce("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_l.copy(n.boundingSphere),_l.applyMatrix4(s),_l.radius+=r,t.ray.intersectsSphere(_l)===!1)return;Zf.copy(s).invert(),Co.copy(t.ray).applyMatrix4(Zf);let l=r/s.getMaxScaleOnAxis(),a=l*l,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let S=f,p=x-1;S<p;S+=c){let m=u.getX(S),M=u.getX(S+1),b=yl(this,t,Co,a,m,M,S);b&&e.push(b)}if(this.isLineLoop){let S=u.getX(x-1),p=u.getX(f),m=yl(this,t,Co,a,S,p,x-1);m&&e.push(m)}}else{let f=Math.max(0,o.start),x=Math.min(d.count,o.start+o.count);for(let S=f,p=x-1;S<p;S+=c){let m=yl(this,t,Co,a,S,S+1,S);m&&e.push(m)}if(this.isLineLoop){let S=yl(this,t,Co,a,x-1,f,x-1);S&&e.push(S)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};$f=new B,jf=new B,Oo=class extends Jl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)$f.fromBufferAttribute(e,s),jf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+$f.distanceTo(jf);t.setAttribute("lineDistance",new zt(n,1))}else ce("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},$l=class extends Si{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Qf=new de,mu=new Vr,Ml=new Gi,bl=new B,Ti=class extends Ln{constructor(t=new pe,e=new $l){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ml.copy(n.boundingSphere),Ml.applyMatrix4(s),Ml.radius+=r,t.ray.intersectsSphere(Ml)===!1)return;Qf.copy(s).invert(),mu.copy(t.ray).applyMatrix4(Qf);let l=r/s.getMaxScaleOnAxis(),a=l*l,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let x=d,S=f;x<S;x++){let p=c.getX(x);bl.fromBufferAttribute(h,p),Kf(bl,p,a,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let x=d,S=f;x<S;x++)bl.fromBufferAttribute(h,x),Kf(bl,x,a,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};Bo=class extends In{constructor(t=[],e=ps,n,s,r,o,l,a,c,u){super(t,e,n,s,r,o,l,a,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},hs=class extends In{constructor(t,e,n,s,r,o,l,a,c){super(t,e,n,s,r,o,l,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},us=class extends In{constructor(t,e,n=Ai,s,r,o,l=ln,a=ln,c,u=zi,h=1){if(u!==zi&&u!==Xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,o,l,a,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Go=class extends us{constructor(t,e=Ai,n=ps,s,r,o=ln,l=ln,a,c=zi){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,l,a,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Vo=class extends In{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Nn=class i extends pe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],u=[],h=[],d=0,f=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(a),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(u,3)),this.setAttribute("uv",new zt(h,2));function x(S,p,m,M,b,_,y,v,g,T,A){let w=_/g,R=y/T,C=_/2,E=y/2,L=v/2,N=g+1,D=T+1,F=0,O=0,U=new B;for(let V=0;V<D;V++){let $=V*R-E;for(let nt=0;nt<N;nt++){let dt=nt*w-C;U[S]=dt*M,U[p]=$*b,U[m]=L,c.push(U.x,U.y,U.z),U[S]=0,U[p]=0,U[m]=v>0?1:-1,u.push(U.x,U.y,U.z),h.push(nt/g),h.push(1-V/T),F+=1}}for(let V=0;V<T;V++)for(let $=0;$<g;$++){let nt=d+$+N*V,dt=d+$+N*(V+1),W=d+($+1)+N*(V+1),it=d+($+1)+N*V;a.push(nt,dt,it),a.push(dt,W,it),O+=6}l.addGroup(f,O,A),f+=O,d+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},$s=class i extends pe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],l=[],a=[],c=new B,u=new ht;o.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let f=n+h/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),l.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,a.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new zt(o,3)),this.setAttribute("normal",new zt(l,3)),this.setAttribute("uv",new zt(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ue=class i extends pe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:a};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],x=0,S=[],p=n/2,m=0;M(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new zt(h,3)),this.setAttribute("normal",new zt(d,3)),this.setAttribute("uv",new zt(f,2));function M(){let _=new B,y=new B,v=0,g=(e-t)/n;for(let T=0;T<=r;T++){let A=[],w=T/r,R=w*(e-t)+t;for(let C=0;C<=s;C++){let E=C/s,L=E*a+l,N=Math.sin(L),D=Math.cos(L);y.x=R*N,y.y=-w*n+p,y.z=R*D,h.push(y.x,y.y,y.z),_.set(N,g,D).normalize(),d.push(_.x,_.y,_.z),f.push(E,1-w),A.push(x++)}S.push(A)}for(let T=0;T<s;T++)for(let A=0;A<r;A++){let w=S[A][T],R=S[A+1][T],C=S[A+1][T+1],E=S[A][T+1];(t>0||A!==0)&&(u.push(w,R,E),v+=3),(e>0||A!==r-1)&&(u.push(R,C,E),v+=3)}c.addGroup(m,v,0),m+=v}function b(_){let y=x,v=new ht,g=new B,T=0,A=_===!0?t:e,w=_===!0?1:-1;for(let C=1;C<=s;C++)h.push(0,p*w,0),d.push(0,w,0),f.push(.5,.5),x++;let R=x;for(let C=0;C<=s;C++){let L=C/s*a+l,N=Math.cos(L),D=Math.sin(L);g.x=A*D,g.y=p*w,g.z=A*N,h.push(g.x,g.y,g.z),d.push(0,w,0),v.x=N*.5+.5,v.y=D*.5*w+.5,f.push(v.x,v.y),x++}for(let C=0;C<s;C++){let E=y+C,L=R+C;_===!0?u.push(L,L+1,E):u.push(L+1,L,E),T+=3}c.addGroup(m,T,_===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Vi=class i extends ue{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,l=Math.PI*2){super(0,t,e,n,s,r,o,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ho=class i extends pe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];l(s),c(n),u(),this.setAttribute("position",new zt(r,3)),this.setAttribute("normal",new zt(r.slice(),3)),this.setAttribute("uv",new zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(M){let b=new B,_=new B,y=new B;for(let v=0;v<e.length;v+=3)f(e[v+0],b),f(e[v+1],_),f(e[v+2],y),a(b,_,y,M)}function a(M,b,_,y){let v=y+1,g=[];for(let T=0;T<=v;T++){g[T]=[];let A=M.clone().lerp(_,T/v),w=b.clone().lerp(_,T/v),R=v-T;for(let C=0;C<=R;C++)C===0&&T===v?g[T][C]=A:g[T][C]=A.clone().lerp(w,C/R)}for(let T=0;T<v;T++)for(let A=0;A<2*(v-T)-1;A++){let w=Math.floor(A/2);A%2===0?(d(g[T][w+1]),d(g[T+1][w]),d(g[T][w])):(d(g[T][w+1]),d(g[T+1][w+1]),d(g[T+1][w]))}}function c(M){let b=new B;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(M),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function u(){let M=new B;for(let b=0;b<r.length;b+=3){M.x=r[b+0],M.y=r[b+1],M.z=r[b+2];let _=p(M)/2/Math.PI+.5,y=m(M)/Math.PI+.5;o.push(_,1-y)}x(),h()}function h(){for(let M=0;M<o.length;M+=6){let b=o[M+0],_=o[M+2],y=o[M+4],v=Math.max(b,_,y),g=Math.min(b,_,y);v>.9&&g<.1&&(b<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),y<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,b){let _=M*3;b.x=t[_+0],b.y=t[_+1],b.z=t[_+2]}function x(){let M=new B,b=new B,_=new B,y=new B,v=new ht,g=new ht,T=new ht;for(let A=0,w=0;A<r.length;A+=9,w+=6){M.set(r[A+0],r[A+1],r[A+2]),b.set(r[A+3],r[A+4],r[A+5]),_.set(r[A+6],r[A+7],r[A+8]),v.set(o[w+0],o[w+1]),g.set(o[w+2],o[w+3]),T.set(o[w+4],o[w+5]),y.copy(M).add(b).add(_).divideScalar(3);let R=p(y);S(v,w+0,M,R),S(g,w+2,b,R),S(T,w+4,_,R)}}function S(M,b,_,y){y<0&&M.x===1&&(o[b]=M.x-1),_.x===0&&_.z===0&&(o[b]=y/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ce("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let l=0,a=r-1,c;for(;l<=a;)if(s=Math.floor(l+(a-l)/2),c=n[s]-o,c<0)l=s+1;else if(c>0)a=s-1;else{a=s;break}if(s=a,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),l=this.getPoint(r),a=e||(o.isVector2?new ht:new B);return a.copy(l).sub(o).normalize(),a}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new B,s=[],r=[],o=[],l=new B,a=new de;for(let f=0;f<=t;f++){let x=f/t;s[f]=this.getTangentAt(x,new B)}r[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),l.crossVectors(s[f-1],s[f]),l.length()>Number.EPSILON){l.normalize();let x=Math.acos(Se(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(a.makeRotationAxis(l,x))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Se(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(f=-f);for(let x=1;x<=t;x++)r[x].applyMatrix4(a.makeRotationAxis(s[x],f*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Wr=class extends ti{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,l=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=l,this.aRotation=a}getPoint(t,e=new ht){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,a=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=a-this.aX,f=c-this.aY;a=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(a,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},jl=class extends Wr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};td=new B,ed=new B,au=new Gu,lu=new Gu,cu=new Gu,wi=class extends ti{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,l=Math.floor(o),a=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:a===0&&l===r-1&&(l=r-2,a=1);let c,u;this.closed||l>0?c=s[(l-1)%r]:(ed.subVectors(s[0],s[1]).add(s[0]),c=ed);let h=s[l%r],d=s[(l+1)%r];if(this.closed||l+2<r?u=s[(l+2)%r]:(td.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=td),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(h),f),S=Math.pow(h.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(u),f);S<1e-4&&(S=1),x<1e-4&&(x=S),p<1e-4&&(p=S),au.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,x,S,p),lu.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,x,S,p),cu.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,x,S,p)}else this.curveType==="catmullrom"&&(au.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),lu.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),cu.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(au.calc(a),lu.calc(a),cu.calc(a)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Wo=class extends ti{constructor(t=new ht,e=new ht,n=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(Io(t,s.x,r.x,o.x,l.x),Io(t,s.y,r.y,o.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ql=class extends ti{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(Io(t,s.x,r.x,o.x,l.x),Io(t,s.y,r.y,o.y,l.y),Io(t,s.z,r.z,o.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xo=class extends ti{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kl=class extends ti{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qo=class extends ti{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Po(t,s.x,r.x,o.x),Po(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yo=class extends ti{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Po(t,s.x,r.x,o.x),Po(t,s.y,r.y,o.y),Po(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zo=class extends ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),l=r-o,a=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(nd(l,a.x,c.x,u.x,h.x),nd(l,a.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ht().fromArray(s))}return this}},tc=Object.freeze({__proto__:null,ArcCurve:jl,CatmullRomCurve3:wi,CubicBezierCurve:Wo,CubicBezierCurve3:Ql,EllipseCurve:Wr,LineCurve:Xo,LineCurve3:Kl,QuadraticBezierCurve:qo,QuadraticBezierCurve3:Yo,SplineCurve:Zo}),ec=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,l=this.curves[r],a=l.getLength(),c=a===0?0:1-o/a;return l.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],l=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,a=o.getPoints(l);for(let c=0;c<a.length;c++){let u=a[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new tc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Jo=class extends ec{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Xo(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new qo(this.currentPoint.clone(),new ht(t,e),new ht(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let l=new Wo(this.currentPoint.clone(),new ht(t,e),new ht(n,s),new ht(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Zo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let l=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(t+l,e+a,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,l,a){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,l,a),this}absellipse(t,e,n,s,r,o,l,a){let c=new Wr(t,e,n,s,r,o,l,a);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Oe=class extends Jo{constructor(t){super(t),this.uuid=Qr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Jo().fromJSON(s))}return this}};vu=class{static triangulate(t,e,n=2){return E0(t,e,n)}},pi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];sd(t),rd(n,t);let o=t.length;e.forEach(sd);for(let a=0;a<e.length;a++)s.push(o),o+=e[a].length,rd(n,e[a]);let l=vu.triangulate(n,s);for(let a=0;a<l.length;a+=3)r.push(l.slice(a,a+3));return r}};tn=class i extends pe{constructor(t=new Oe([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let l=0,a=t.length;l<a;l++){let c=t[l];o(c)}this.setAttribute("position",new zt(s,3)),this.setAttribute("uv",new zt(r,2)),this.computeVertexNormals();function o(l){let a=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:f-.1,S=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:W0,b,_=!1,y,v,g,T;if(m){b=m.getSpacedPoints(u),_=!0,d=!1;let ct=m.isCatmullRomCurve3?m.closed:!1;y=m.computeFrenetFrames(u,ct),v=new B,g=new B,T=new B}d||(p=0,f=0,x=0,S=0);let A=l.extractPoints(c),w=A.shape,R=A.holes;!pi.isClockWise(w)&&(w=w.reverse());for(let ct=0,_t=R.length;ct<_t;ct++){let yt=R[ct];pi.isClockWise(yt)&&(R[ct]=yt.reverse())}function E(ct){let yt=10000000000000001e-36,Z=ct[0];for(let wt=1;wt<=ct.length;wt++){let Gt=wt%ct.length,Nt=ct[Gt],Yt=Nt.x-Z.x,ge=Nt.y-Z.y,xe=Yt*Yt+ge*ge,q=Math.max(Math.abs(Nt.x),Math.abs(Nt.y),Math.abs(Z.x),Math.abs(Z.y)),jt=yt*q*q;if(xe<=jt){ct.splice(Gt,1),wt--;continue}Z=Nt}}E(w),R.forEach(E);let L=R.length,N=w;for(let ct=0;ct<L;ct++){let _t=R[ct];w=w.concat(_t)}function D(ct,_t,yt){return _t||he("ExtrudeGeometry: vec does not exist"),ct.clone().addScaledVector(_t,yt)}let F=w.length;function O(ct,_t,yt){let Z,wt,Gt,Nt=ct.x-_t.x,Yt=ct.y-_t.y,ge=yt.x-ct.x,xe=yt.y-ct.y,q=Nt*Nt+Yt*Yt,jt=Nt*xe-Yt*ge;if(Math.abs(jt)>Number.EPSILON){let ae=Math.sqrt(q),we=Math.sqrt(ge*ge+xe*xe),Mt=_t.x-Yt/ae,Xe=_t.y+Nt/ae,Ot=yt.x-xe/we,re=yt.y+ge/we,k=((Ot-Mt)*xe-(re-Xe)*ge)/(Nt*xe-Yt*ge);Z=Mt+Nt*k-ct.x,wt=Xe+Yt*k-ct.y;let P=Z*Z+wt*wt;if(P<=2)return new ht(Z,wt);Gt=Math.sqrt(P/2)}else{let ae=!1;Nt>Number.EPSILON?ge>Number.EPSILON&&(ae=!0):Nt<-Number.EPSILON?ge<-Number.EPSILON&&(ae=!0):Math.sign(Yt)===Math.sign(xe)&&(ae=!0),ae?(Z=-Yt,wt=Nt,Gt=Math.sqrt(q)):(Z=Nt,wt=Yt,Gt=Math.sqrt(q/2))}return new ht(Z/Gt,wt/Gt)}let U=[];for(let ct=0,_t=N.length,yt=_t-1,Z=ct+1;ct<_t;ct++,yt++,Z++)yt===_t&&(yt=0),Z===_t&&(Z=0),U[ct]=O(N[ct],N[yt],N[Z]);let V=[],$,nt=U.concat();for(let ct=0,_t=L;ct<_t;ct++){let yt=R[ct];$=[];for(let Z=0,wt=yt.length,Gt=wt-1,Nt=Z+1;Z<wt;Z++,Gt++,Nt++)Gt===wt&&(Gt=0),Nt===wt&&(Nt=0),$[Z]=O(yt[Z],yt[Gt],yt[Nt]);V.push($),nt=nt.concat($)}let dt;if(p===0)dt=pi.triangulateShape(N,R);else{let ct=[],_t=[];for(let yt=0;yt<p;yt++){let Z=yt/p,wt=f*Math.cos(Z*Math.PI/2),Gt=x*Math.sin(Z*Math.PI/2)+S;for(let Nt=0,Yt=N.length;Nt<Yt;Nt++){let ge=D(N[Nt],U[Nt],Gt);ot(ge.x,ge.y,-wt),Z===0&&ct.push(ge)}for(let Nt=0,Yt=L;Nt<Yt;Nt++){let ge=R[Nt];$=V[Nt];let xe=[];for(let q=0,jt=ge.length;q<jt;q++){let ae=D(ge[q],$[q],Gt);ot(ae.x,ae.y,-wt),Z===0&&xe.push(ae)}Z===0&&_t.push(xe)}}dt=pi.triangulateShape(ct,_t)}let W=dt.length,it=x+S;for(let ct=0;ct<F;ct++){let _t=d?D(w[ct],nt[ct],it):w[ct];_?(g.copy(y.normals[0]).multiplyScalar(_t.x),v.copy(y.binormals[0]).multiplyScalar(_t.y),T.copy(b[0]).add(g).add(v),ot(T.x,T.y,T.z)):ot(_t.x,_t.y,0)}for(let ct=1;ct<=u;ct++)for(let _t=0;_t<F;_t++){let yt=d?D(w[_t],nt[_t],it):w[_t];_?(g.copy(y.normals[ct]).multiplyScalar(yt.x),v.copy(y.binormals[ct]).multiplyScalar(yt.y),T.copy(b[ct]).add(g).add(v),ot(T.x,T.y,T.z)):ot(yt.x,yt.y,h/u*ct)}for(let ct=p-1;ct>=0;ct--){let _t=ct/p,yt=f*Math.cos(_t*Math.PI/2),Z=x*Math.sin(_t*Math.PI/2)+S;for(let wt=0,Gt=N.length;wt<Gt;wt++){let Nt=D(N[wt],U[wt],Z);ot(Nt.x,Nt.y,h+yt)}for(let wt=0,Gt=R.length;wt<Gt;wt++){let Nt=R[wt];$=V[wt];for(let Yt=0,ge=Nt.length;Yt<ge;Yt++){let xe=D(Nt[Yt],$[Yt],Z);_?ot(xe.x,xe.y+b[u-1].y,b[u-1].x+yt):ot(xe.x,xe.y,h+yt)}}}pt(),mt();function pt(){let ct=s.length/3;if(d){let _t=0,yt=F*_t;for(let Z=0;Z<W;Z++){let wt=dt[Z];Lt(wt[2]+yt,wt[1]+yt,wt[0]+yt)}_t=u+p*2,yt=F*_t;for(let Z=0;Z<W;Z++){let wt=dt[Z];Lt(wt[0]+yt,wt[1]+yt,wt[2]+yt)}}else{for(let _t=0;_t<W;_t++){let yt=dt[_t];Lt(yt[2],yt[1],yt[0])}for(let _t=0;_t<W;_t++){let yt=dt[_t];Lt(yt[0]+F*u,yt[1]+F*u,yt[2]+F*u)}}n.addGroup(ct,s.length/3-ct,0)}function mt(){let ct=s.length/3,_t=0;at(N,_t),_t+=N.length;for(let yt=0,Z=R.length;yt<Z;yt++){let wt=R[yt];at(wt,_t),_t+=wt.length}n.addGroup(ct,s.length/3-ct,1)}function at(ct,_t){let yt=ct.length;for(;--yt>=0;){let Z=yt,wt=yt-1;wt<0&&(wt=ct.length-1);for(let Gt=0,Nt=u+p*2;Gt<Nt;Gt++){let Yt=F*Gt,ge=F*(Gt+1),xe=_t+Z+Yt,q=_t+wt+Yt,jt=_t+wt+ge,ae=_t+Z+ge;bt(xe,q,jt,ae)}}}function ot(ct,_t,yt){a.push(ct),a.push(_t),a.push(yt)}function Lt(ct,_t,yt){Ft(ct),Ft(_t),Ft(yt);let Z=s.length/3,wt=M.generateTopUV(n,s,Z-3,Z-2,Z-1);ee(wt[0]),ee(wt[1]),ee(wt[2])}function bt(ct,_t,yt,Z){Ft(ct),Ft(_t),Ft(Z),Ft(_t),Ft(yt),Ft(Z);let wt=s.length/3,Gt=M.generateSideWallUV(n,s,wt-6,wt-3,wt-2,wt-1);ee(Gt[0]),ee(Gt[1]),ee(Gt[3]),ee(Gt[1]),ee(Gt[2]),ee(Gt[3])}function Ft(ct){s.push(a[ct*3+0]),s.push(a[ct*3+1]),s.push(a[ct*3+2])}function ee(ct){r.push(ct.x),r.push(ct.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return X0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let l=e[t.shapes[r]];n.push(l)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new tc[s.type]().fromJSON(s)),new i(n,t.options)}},W0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],l=t[n*3],a=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new ht(r,o),new ht(l,a),new ht(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],l=t[e*3+1],a=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[s*3],f=t[s*3+1],x=t[s*3+2],S=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(l-u)<Math.abs(o-c)?[new ht(o,1-a),new ht(c,1-h),new ht(d,1-x),new ht(S,1-m)]:[new ht(l,1-a),new ht(u,1-h),new ht(f,1-x),new ht(p,1-m)]}};mi=class i extends Ho{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},fs=class i extends pe{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Se(s,0,Math.PI*2);let r=[],o=[],l=[],a=[],c=[],u=1/e,h=new B,d=new ht,f=new B,x=new B,S=new B,p=0,m=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:p=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,f.x=m*1,f.y=-p,f.z=m*0,S.copy(f),f.normalize(),a.push(f.x,f.y,f.z);break;case t.length-1:S.normalize(),a.push(S.x,S.y,S.z);break;default:p=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.x+=S.x,f.y+=S.y,f.z+=S.z,f.normalize(),a.push(f.x,f.y,f.z),S.copy(x)}for(let M=0;M<=e;M++){let b=n+M*u*s,_=Math.sin(b),y=Math.cos(b);for(let v=0;v<=t.length-1;v++){h.x=t[v].x*_,h.y=t[v].y,h.z=t[v].x*y,o.push(h.x,h.y,h.z),d.x=M/e,d.y=v/(t.length-1),l.push(d.x,d.y);let g=a[3*v+0]*_,T=a[3*v+1],A=a[3*v+0]*y;c.push(g,T,A)}}for(let M=0;M<e;M++)for(let b=0;b<t.length-1;b++){let _=b+M*t.length,y=_,v=_+t.length,g=_+t.length+1,T=_+1;r.push(y,v,T),r.push(g,T,v)}this.setIndex(r),this.setAttribute("position",new zt(o,3)),this.setAttribute("uv",new zt(l,2)),this.setAttribute("normal",new zt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Qs=class i extends Ho{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},On=class i extends pe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,l=Math.floor(n),a=Math.floor(s),c=l+1,u=a+1,h=t/l,d=e/a,f=[],x=[],S=[],p=[];for(let m=0;m<u;m++){let M=m*d-o;for(let b=0;b<c;b++){let _=b*h-r;x.push(_,-M,0),S.push(0,0,1),p.push(b/l),p.push(1-m/a)}}for(let m=0;m<a;m++)for(let M=0;M<l;M++){let b=M+c*m,_=M+c*(m+1),y=M+1+c*(m+1),v=M+1+c*m;f.push(b,_,v),f.push(_,y,v)}this.setIndex(f),this.setAttribute("position",new zt(x,3)),this.setAttribute("normal",new zt(S,3)),this.setAttribute("uv",new zt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ko=class i extends pe{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let l=[],a=[],c=[],u=[],h=t,d=(e-t)/s,f=new B,x=new ht;for(let S=0;S<=s;S++){for(let p=0;p<=n;p++){let m=r+p/n*o;f.x=h*Math.cos(m),f.y=h*Math.sin(m),a.push(f.x,f.y,f.z),c.push(0,0,1),x.x=(f.x/e+1)/2,x.y=(f.y/e+1)/2,u.push(x.x,x.y)}h+=d}for(let S=0;S<s;S++){let p=S*(n+1);for(let m=0;m<n;m++){let M=m+p,b=M,_=M+n+1,y=M+n+2,v=M+1;l.push(b,_,v),l.push(_,y,v)}}this.setIndex(l),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Hi=class i extends pe{constructor(t=new Oe([new ht(0,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],l=0,a=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(l,a,u),l+=a,a=0;this.setIndex(n),this.setAttribute("position",new zt(s,3)),this.setAttribute("normal",new zt(r,3)),this.setAttribute("uv",new zt(o,2));function c(u){let h=s.length/3,d=u.extractPoints(e),f=d.shape,x=d.holes;pi.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=x.length;p<m;p++){let M=x[p];pi.isClockWise(M)===!0&&(x[p]=M.reverse())}let S=pi.triangulateShape(f,x);for(let p=0,m=x.length;p<m;p++){let M=x[p];f=f.concat(M)}for(let p=0,m=f.length;p<m;p++){let M=f[p];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let p=0,m=S.length;p<m;p++){let M=S[p],b=M[0]+h,_=M[1]+h,y=M[2]+h;n.push(b,_,y),a+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return q0(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};Ue=class i extends pe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let a=Math.min(o+l,Math.PI),c=0,u=[],h=new B,d=new B,f=[],x=[],S=[],p=[];for(let m=0;m<=n;m++){let M=[],b=m/n,_=o+b*l,y=t*Math.cos(_),v=Math.sqrt(t*t-y*y),g=0;m===0&&o===0?g=.5/e:m===n&&a===Math.PI&&(g=-.5/e);for(let T=0;T<=e;T++){let A=T/e,w=s+A*r;h.x=-v*Math.cos(w),h.y=y,h.z=v*Math.sin(w),x.push(h.x,h.y,h.z),d.copy(h).normalize(),S.push(d.x,d.y,d.z),p.push(A+g,1-b),M.push(c++)}u.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){let b=u[m][M+1],_=u[m][M],y=u[m+1][M],v=u[m+1][M+1];(m!==0||o>0)&&f.push(b,_,v),(m!==n-1||a<Math.PI)&&f.push(_,y,v)}this.setIndex(f),this.setAttribute("position",new zt(x,3)),this.setAttribute("normal",new zt(S,3)),this.setAttribute("uv",new zt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Pe=class i extends pe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let a=[],c=[],u=[],h=[],d=new B,f=new B,x=new B;for(let S=0;S<=n;S++){let p=o+S/n*l;for(let m=0;m<=s;m++){let M=m/s*r;f.x=(t+e*Math.cos(p))*Math.cos(M),f.y=(t+e*Math.cos(p))*Math.sin(M),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),d.x=t*Math.cos(M),d.y=t*Math.sin(M),x.subVectors(f,d).normalize(),u.push(x.x,x.y,x.z),h.push(m/s),h.push(S/n)}}for(let S=1;S<=n;S++)for(let p=1;p<=s;p++){let m=(s+1)*S+p-1,M=(s+1)*(S-1)+p-1,b=(s+1)*(S-1)+p,_=(s+1)*S+p;a.push(m,M,_),a.push(M,b,_)}this.setIndex(a),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(u,3)),this.setAttribute("uv",new zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Cs=class i extends pe{constructor(t=new Yo(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let l=new B,a=new B,c=new ht,u=new B,h=[],d=[],f=[],x=[];S(),this.setIndex(x),this.setAttribute("position",new zt(h,3)),this.setAttribute("normal",new zt(d,3)),this.setAttribute("uv",new zt(f,2));function S(){for(let b=0;b<e;b++)p(b);p(r===!1?e:0),M(),m()}function p(b){u=t.getPointAt(b/e,u);let _=o.normals[b],y=o.binormals[b];for(let v=0;v<=s;v++){let g=v/s*Math.PI*2,T=Math.sin(g),A=-Math.cos(g);a.x=A*_.x+T*y.x,a.y=A*_.y+T*y.y,a.z=A*_.z+T*y.z,a.normalize(),d.push(a.x,a.y,a.z),l.x=u.x+n*a.x,l.y=u.y+n*a.y,l.z=u.z+n*a.z,h.push(l.x,l.y,l.z)}}function m(){for(let b=1;b<=e;b++)for(let _=1;_<=s;_++){let y=(s+1)*(b-1)+(_-1),v=(s+1)*b+(_-1),g=(s+1)*b+_,T=(s+1)*(b-1)+_;x.push(y,v,T),x.push(v,g,T)}}function M(){for(let b=0;b<=e;b++)for(let _=0;_<=s;_++)c.x=b/e,c.y=_/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new tc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};Ci={clone:or,merge:Un},Z0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,J0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ke=class extends Si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Z0,this.fragmentShader=J0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=or(t.uniforms),this.uniformsGroups=Y0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ut().setHex(s.value);break;case"v2":this.uniforms[n].value=new ht().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new He().fromArray(s.value);break;case"m3":this.uniforms[n].value=new me().fromArray(s.value);break;case"m4":this.uniforms[n].value=new de().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},qr=class extends ke{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ie=class extends Si{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ma,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Dn=class extends Si{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ma,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=gc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},nc=class extends Si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ic=class extends Si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Rs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},sc=class extends Rs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fu,endingEnd:fu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case du:r=t,l=2*e-n;break;case pu:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case du:o=t,a=2*n-e;break;case pu:o=1,a=n+s[1]-s[0];break;default:o=t-1,a=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(a-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(n-e)/(s-e),S=x*x,p=S*x,m=-d*p+2*d*S-d*x,M=(1+d)*p+(-1.5-2*d)*S+(-.5+d)*x+1,b=(-1-f)*p+(1.5+f)*S+.5*x,_=f*p-f*S;for(let y=0;y!==l;++y)r[y]=m*o[u+y]+M*o[c+y]+b*o[a+y]+_*o[h+y];return r}},rc=class extends Rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,u=(n-e)/(s-e),h=1-u;for(let d=0;d!==l;++d)r[d]=o[c+d]*h+o[a+d]*u;return r}},oc=class extends Rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ac=class extends Rs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,u=this.inTangents,h=this.outTangents;if(!u||!h){let x=(n-e)/(s-e),S=1-x;for(let p=0;p!==l;++p)r[p]=o[c+p]*S+o[a+p]*x;return r}let d=l*2,f=t-1;for(let x=0;x!==l;++x){let S=o[c+x],p=o[a+x],m=f*d+x*2,M=h[m],b=h[m+1],_=t*d+x*2,y=u[_],v=u[_+1],g=j0(n,e,M,y,s);r[x]=np(g,S,b,v,p)}return r}};ei=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Cr(e,this.TimeBufferType),this.values=Cr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Cr(t.times,Array),values:Cr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),wl(t.settings)&&(n.settings={inTangents:Cr(t.settings.inTangents,Array),outTangents:Cr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new rc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new sc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ac(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Lo:e=this.InterpolantFactoryMethodDiscrete;break;case Gl:e=this.InterpolantFactoryMethodLinear;break;case Rl:e=this.InterpolantFactoryMethodSmooth;break;case uu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ce("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lo;case this.InterpolantFactoryMethodLinear:return Gl;case this.InterpolantFactoryMethodSmooth:return Rl;case this.InterpolantFactoryMethodBezier:return uu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;wl(this.settings)&&(ad(this.settings.inTangents,t),ad(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;wl(this.settings)&&(ld(this.settings.inTangents,t),ld(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(he("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(he("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==r;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){he("KeyframeTrack: Time is not a valid number.",this,l,a),t=!1;break}if(o!==null&&o>a){he("KeyframeTrack: Out of order keys.",this,l,a,o),t=!1;break}o=a}if(s!==void 0&&$m(s))for(let l=0,a=s.length;l!==a;++l){let c=s[l];if(isNaN(c)){he("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Rl,r=t.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=t[l],u=t[l+1];if(c!==u&&(l!==1||c!==t[0]))if(s)a=!0;else{let h=l*n,d=h-n,f=h+n;for(let x=0;x!==n;++x){let S=e[h+x];if(S!==e[d+x]||S!==e[f+x]){a=!0;break}}}if(a){if(l!==o){t[o]=t[l];let h=l*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let l=r*n,a=o*n,c=0;c!==n;++c)e[a+c]=e[l+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,wl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=Gl;Ps=class extends ei{constructor(t,e,n){super(t,e,n)}};Ps.prototype.ValueTypeName="bool";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Lo;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;lc=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};lc.prototype.ValueTypeName="color";cc=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};cc.prototype.ValueTypeName="number";hc=class extends Rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-e)/(s-e),c=t*l;for(let u=c+l;c!==u;c+=4)Ye.slerpFlat(r,0,o,c-l,o,c,a);return r}},ta=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new hc(this.times,this.values,this.getValueSize(),t)}};ta.prototype.ValueTypeName="quaternion";ta.prototype.InterpolantFactoryMethodSmooth=void 0;Is=class extends ei{constructor(t,e,n){super(t,e,n)}};Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=Lo;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;uc=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};uc.prototype.ValueTypeName="vector";Il={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(cd(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!cd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};fc=class{constructor(t,e,n){let s=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){l++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,l),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),a?a(u):u},this.setURLModifier=function(u){return a=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],x=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ip=new fc,Yr=class{constructor(t){this.manager=t!==void 0?t:ip,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Yr.DEFAULT_MATERIAL_NAME="__DEFAULT";Rr=new WeakMap,dc=class extends Yr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Il.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let h=Rr.get(o);h===void 0&&(h=[],Rr.set(o,h)),h.push({onLoad:e,onError:s})}return o}let l=Ur("img");function a(){u(),e&&e(this);let h=Rr.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Rr.delete(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),Il.remove(`image:${t}`);let d=Rr.get(this)||[];for(let f=0;f<d.length;f++){let x=d[f];x.onError&&x.onError(h)}Rr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){l.removeEventListener("load",a,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Il.add(`image:${t}`,l),r.manager.itemStart(t),l.fetchPriority=this.priority,l.src=t,l}},ea=class extends Yr{constructor(t){super(t)}load(t,e,n,s){let r=new In,o=new dc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(l){r.image=l,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},na=class extends Ln{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ia=class extends na{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},hu=new de,hd=new B,ud=new B,pc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Es,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;hd.setFromMatrixPosition(t.matrixWorld),e.position.copy(hd),ud.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ud),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){hu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(hu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,l=s?s.w/r.y:1,a=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Dr||t.reversedDepth?e.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),e.multiply(hu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Al=new B,El=new Ye,Ui=new B,sa=class extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Al,El,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Al,El,Ui.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Al,El,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Al,El,Ui.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},As=new B,fd=new ht,dd=new ht,Fn=class extends sa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vl*2*Math.atan(Math.tan(Fh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){As.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(As.x,As.y).multiplyScalar(-t/As.z),As.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(As.x,As.y).multiplyScalar(-t/As.z)}getViewSize(t,e){return this.getViewBounds(t,fd,dd),e.subVectors(dd,fd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/a,e-=o.offsetY*n/c,s*=o.width/a,n*=o.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ks=class extends sa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,l=s+e,a=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=u*this.view.offsetY,a=l-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},_u=class extends pc{constructor(){super(new Ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ra=class extends na{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.target=new Ln,this.shadow=new _u}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},tr=class extends pe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Pr=-90,Ir=1,Zr=class extends Ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Fn(Pr,Ir,t,e);s.layers=this.layers,this.add(s);let r=new Fn(Pr,Ir,t,e);r.layers=this.layers,this.add(r);let o=new Fn(Pr,Ir,t,e);o.layers=this.layers,this.add(o);let l=new Fn(Pr,Ir,t,e);l.layers=this.layers,this.add(l);let a=new Fn(Pr,Ir,t,e);a.layers=this.layers,this.add(a);let c=new Fn(Pr,Ir,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,l,a]=e;for(let c of e)this.remove(c);if(t===di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===Dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},mc=class extends Fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},oa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Q0.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};Hu="\\[\\]\\.:\\/",K0=new RegExp("["+Hu+"]","g"),Wu="[^"+Hu+"]",tg="[^"+Hu.replace("\\.","")+"]",eg=/((?:WC+[\/:])*)/.source.replace("WC",Wu),ng=/(WCOD+)?/.source.replace("WCOD",tg),ig=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wu),sg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wu),rg=new RegExp("^"+eg+ng+ig+sg+"$"),og=["material","materials","bones","map"],Cl=["__proto__","constructor","prototype"],yu=class{constructor(t,e,n){let s=n||Ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(K0,"")}static parseTrackName(t){let e=rg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);og.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===e||l.uuid===e)return l;let a=n(l.children);if(a)return a}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(Cl.includes(n)||Cl.includes(e.objectIndex)||Cl.includes(s)||Cl.includes(r)){he("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){he("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){he("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){he("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){he("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){he("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){he("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){he("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;he("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){he("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){he("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){he("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ke.Composite=yu;Ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ke.prototype.GetterByBindingType=[Ke.prototype._getValue_direct,Ke.prototype._getValue_array,Ke.prototype._getValue_arrayElement,Ke.prototype._getValue_toArray];Ke.prototype.SetterByBindingTypeAndVersioning=[[Ke.prototype._setValue_direct,Ke.prototype._setValue_direct_setNeedsUpdate,Ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_array,Ke.prototype._setValue_array_setNeedsUpdate,Ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_arrayElement,Ke.prototype._setValue_arrayElement_setNeedsUpdate,Ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_fromArray,Ke.prototype._setValue_fromArray_setNeedsUpdate,Ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Uy=new Float32Array(1),Mu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function wp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function mg(i){let t=new WeakMap;function e(a,c){let u=a.array,h=a.usage,d=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,h),a.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=i.HALF_FLOAT;else if(u instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,u){let h=c.array,d=c.updateRanges;if(i.bindBuffer(u,a),d.length===0)i.bufferSubData(u,0,h);else{d.sort(s);let f=0;for(let x=1;x<d.length;x++){let S=d[f],p=d[x];p.start<=S.start+S.count+1?S.count=Math.max(S.count,p.start+p.count-S.start):(++f,d[f]=p)}d.length=f+1;for(let x=0,S=d.length;x<S;x++){let p=d[x];i.bufferSubData(u,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a,c){return a.start-c.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function l(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let u=t.get(a);if(u===void 0)t.set(a,e(a,c));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,c),u.version=a.version}}return{get:r,remove:o,update:l}}function rh(i,t,e){return new wa(i,{minFilter:sr,generateMipmaps:t,type:dn,colorSpace:No,depthBuffer:e})}function eo(i,t,e){return new ke({name:i,uniforms:t,vertexShader:be.cube_vert,fragmentShader:e,side:En,blending:ds,depthTest:!1,depthWrite:!1})}function sp(i){return eo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function rp(i){return eo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function jx(){return eo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function Kx(i,t,e,n,s,r){let o=new Ut(0),l=s===!0?0:1,a,c,u=null,h=0,d=null,f=new WeakMap,x=null;function S(y){let v=y.isScene===!0?y.background:null;if(v&&v.isTexture){let g=v.mapping;(g===ps||g===Ns||g===da||g===pa)&&y.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=p(y):v=t.get(v)}return v}function p(y){let v=y.background,g=f.get(y);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(y,g));let T=y.backgroundBlurriness;if(g.texture!==v||g.version!==v.pmremVersion||g.blurriness!==T){let A=v.image;if(!(A&&(v.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;x===null&&(x=new Ju(i)),g.renderTarget=x.fromTexture(v,T,g.renderTarget),g.texture!==v&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),v.addEventListener("dispose",g.onTextureDispose),g.texture=v),g.version=v.pmremVersion,g.blurriness=T}return g.renderTarget.texture}function m(y){let v=!1,g=S(y);g===null?b(o,l):g&&g.isColor&&(b(g,1),v=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(y,v){let g=S(v);g&&g.isCubeTexture?(c===void 0&&(c=new Xt(new Nn(1,1,1),new ke({name:"BackgroundCubeMaterial",uniforms:or(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Qx.makeRotationFromEuler(v.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ap),c.material.toneMapped=Ae.getTransfer(g.colorSpace)!==ze,(u!==g||h!==g.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=g,h=g.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(a===void 0&&(a=new Xt(new On(2,2),new ke({name:"BackgroundMaterial",uniforms:or(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:Ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=g,a.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,a.material.toneMapped=Ae.getTransfer(g.colorSpace)!==ze,g.matrixAutoUpdate===!0&&g.updateMatrix(),a.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||h!==g.version||d!==i.toneMapping)&&(a.material.needsUpdate=!0,u=g,h=g.version,d=i.toneMapping),a.layers.enableAll(),y.unshift(a,a.geometry,a.material,0,0,null))}function b(y,v){y.getRGB(nh,Vu(i)),e.buffers.color.setClear(nh.r,nh.g,nh.b,v,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),f=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),l=v,b(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,b(o,l)},render:m,addToRenderList:M,dispose:_}}function tv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function l(R,C,E,L,N){let D=!1,F=h(R,L,E,C);r!==F&&(r=F,c(r.object)),D=f(R,L,E,N),D&&x(R,L,E,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,_(R,C,E,L),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function a(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function u(R){return i.deleteVertexArray(R)}function h(R,C,E,L){let N=L.wireframe===!0,D=n[C.id];D===void 0&&(D={},n[C.id]=D);let F=R.isInstancedMesh===!0?R.id:0,O=D[F];O===void 0&&(O={},D[F]=O);let U=O[E.id];U===void 0&&(U={},O[E.id]=U);let V=U[N];return V===void 0&&(V=d(a()),U[N]=V),V}function d(R){let C=[],E=[],L=[];for(let N=0;N<e;N++)C[N]=0,E[N]=0,L[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:E,attributeDivisors:L,object:R,attributes:{},index:null}}function f(R,C,E,L){let N=r.attributes,D=C.attributes,F=0,O=E.getAttributes();for(let U in O)if(O[U].location>=0){let $=N[U],nt=D[U];if(nt===void 0&&(U==="instanceMatrix"&&R.instanceMatrix&&(nt=R.instanceMatrix),U==="instanceColor"&&R.instanceColor&&(nt=R.instanceColor)),$===void 0||$.attribute!==nt||nt&&$.data!==nt.data)return!0;F++}return r.attributesNum!==F||r.index!==L}function x(R,C,E,L){let N={},D=C.attributes,F=0,O=E.getAttributes();for(let U in O)if(O[U].location>=0){let $=D[U];$===void 0&&(U==="instanceMatrix"&&R.instanceMatrix&&($=R.instanceMatrix),U==="instanceColor"&&R.instanceColor&&($=R.instanceColor));let nt={};nt.attribute=$,$&&$.data&&(nt.data=$.data),N[U]=nt,F++}r.attributes=N,r.attributesNum=F,r.index=L}function S(){let R=r.newAttributes;for(let C=0,E=R.length;C<E;C++)R[C]=0}function p(R){m(R,0)}function m(R,C){let E=r.newAttributes,L=r.enabledAttributes,N=r.attributeDivisors;E[R]=1,L[R]===0&&(i.enableVertexAttribArray(R),L[R]=1),N[R]!==C&&(i.vertexAttribDivisor(R,C),N[R]=C)}function M(){let R=r.newAttributes,C=r.enabledAttributes;for(let E=0,L=C.length;E<L;E++)C[E]!==R[E]&&(i.disableVertexAttribArray(E),C[E]=0)}function b(R,C,E,L,N,D,F){F===!0?i.vertexAttribIPointer(R,C,E,N,D):i.vertexAttribPointer(R,C,E,L,N,D)}function _(R,C,E,L){S();let N=L.attributes,D=E.getAttributes(),F=C.defaultAttributeValues;for(let O in D){let U=D[O];if(U.location>=0){let V=N[O];if(V===void 0&&(O==="instanceMatrix"&&R.instanceMatrix&&(V=R.instanceMatrix),O==="instanceColor"&&R.instanceColor&&(V=R.instanceColor)),V!==void 0){let $=V.normalized,nt=V.itemSize,dt=t.get(V);if(dt===void 0)continue;let W=dt.buffer,it=dt.type,pt=dt.bytesPerElement,mt=it===i.INT||it===i.UNSIGNED_INT||V.gpuType===vc;if(V.isInterleavedBufferAttribute){let at=V.data,ot=at.isInterleavedBuffer===!0?at.stride:at.itemSize,Lt=V.offset;if(at.isInstancedInterleavedBuffer||at.isInstancedBufferAttribute){for(let bt=0;bt<U.locationSize;bt++)m(U.location+bt,at.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let bt=0;bt<U.locationSize;bt++)p(U.location+bt);i.bindBuffer(i.ARRAY_BUFFER,W);for(let bt=0;bt<U.locationSize;bt++)b(U.location+bt,nt/U.locationSize,it,$,ot*pt,(Lt+nt/U.locationSize*bt)*pt,mt)}else{if(V.isInstancedBufferAttribute){for(let at=0;at<U.locationSize;at++)m(U.location+at,V.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let at=0;at<U.locationSize;at++)p(U.location+at);i.bindBuffer(i.ARRAY_BUFFER,W);for(let at=0;at<U.locationSize;at++)b(U.location+at,nt/U.locationSize,it,$,nt*pt,nt/U.locationSize*at*pt,mt)}}else if(F!==void 0){let $=F[O];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(U.location,$);break;case 3:i.vertexAttrib3fv(U.location,$);break;case 4:i.vertexAttrib4fv(U.location,$);break;default:i.vertexAttrib1fv(U.location,$)}}}}M()}function y(){A();for(let R in n){let C=n[R];for(let E in C){let L=C[E];for(let N in L){let D=L[N];for(let F in D)u(D[F].object),delete D[F];delete L[N]}}delete n[R]}}function v(R){if(n[R.id]===void 0)return;let C=n[R.id];for(let E in C){let L=C[E];for(let N in L){let D=L[N];for(let F in D)u(D[F].object),delete D[F];delete L[N]}}delete n[R.id]}function g(R){for(let C in n){let E=n[C];for(let L in E){let N=E[L];if(N[R.id]===void 0)continue;let D=N[R.id];for(let F in D)u(D[F].object),delete D[F];delete N[R.id]}}}function T(R){for(let C in n){let E=n[C],L=R.isInstancedMesh===!0?R.id:0,N=E[L];if(N!==void 0){for(let D in N){let F=N[D];for(let O in F)u(F[O].object),delete F[O];delete N[D]}delete E[L],Object.keys(E).length===0&&delete n[C]}}}function A(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:A,resetDefaultState:w,dispose:y,releaseStatesOfGeometry:v,releaseStatesOfObject:T,releaseStatesOfProgram:g,initAttributes:S,enableAttribute:p,disableUnusedAttributes:M}}function ev(i,t,e){let n;function s(a){n=a}function r(a,c){i.drawArrays(n,a,c),e.update(c,n,1)}function o(a,c,u){u!==0&&(i.drawArraysInstanced(n,a,c,u),e.update(c,n,u))}function l(a,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function nv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==Ei&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(g){let T=g===dn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Hn&&g!==Bn&&!T&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=a(c);u!==c&&(ce("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:_,maxSamples:y,samples:v}}function iv(i){let t=this,e=null,n=0,s=!1,r=!1,o=new jn,l=new me,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){let x=h.clippingPlanes,S=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!s||x===null||x.length===0||r&&!p)r?u(null):c();else{let M=r?0:n,b=M*4,_=m.clippingState||null;a.value=_,_=u(x,d,b,f);for(let y=0;y!==b;++y)_[y]=e[y];m.clippingState=_,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=M}};function c(){a.value!==e&&(a.value=e,a.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,x){let S=h!==null?h.length:0,p=null;if(S!==0){if(p=a.value,x!==!0||p===null){let m=f+S*4,M=d.matrixWorldInverse;l.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let b=0,_=f;b!==S;++b,_+=4)o.copy(h[b]).applyMatrix4(M,l),o.normal.toArray(p,_),p[_+3]=o.constant}a.value=p,a.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,p}}function cv(){return eo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ep}u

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
	`)}function hv(){return eo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cp}},`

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
	`)}function uv(){return eo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${rv}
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
	`)}function fv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===da||f===pa)if(t.has(d)){let x=t.get(d).texture;return l(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let S=new wa(x.height);return S.fromEquirectangularTexture(i,d),t.set(d,S),d.addEventListener("dispose",c),l(S.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,x=f===da||f===pa,S=f===ps||f===Ns;if(x||S){let p=e.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new to(i)),p=x?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let M=d.image;return x&&M&&M.height>0||S&&M&&a(M)?(n===null&&(n=new to(i)),p=x?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function l(d,f){return f===da?d.mapping=ps:f===pa&&(d.mapping=Ns),d}function a(d){let f=0,x=6;for(let S=0;S<x;S++)d[S]!==void 0&&f++;return f===x}function c(d){let f=d.target;f.removeEventListener("dispose",c);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function dv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Fi("WebGLRenderer: "+n+" extension not supported."),s}}}function pv(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function l(x){a(x.target)}function a(x){x.index!==null&&t.remove(x.index);for(let p in x.attributes)t.remove(x.attributes[p]);x.removeEventListener("dispose",l),delete s[x.id],o.unregister(x);let S=r.get(x);S&&(t.remove(S),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,S){return s[S.id]!==void 0||(S.addEventListener("dispose",l),s[S.id]=new WeakRef(S),o.register(S,S.id,S),e.memory.geometries++),S}function u(x){let S=x.attributes;for(let p in S)t.update(S[p],i.ARRAY_BUFFER)}function h(x){let S=x.index,p=x.attributes.position,m=0;if(p===void 0)return;let M=S!==null?S.count:p.count-1,b=p.count>=65535?Gr:Br,_=new b(Math.ceil(M/3)*6,1),y=_.array;if(S!==null){let g=S.array;m=S.version;for(let T=0,A=0;T<M;T+=3){let w=g[T+0],R=g[T+1],C=g[T+2];y[A++]=w,y[A++]=R,y[A++]=R,y[A++]=C,y[A++]=C,y[A++]=w}}else{m=p.version;for(let g=0,T=0;g<M;g+=3){let A=g+0,w=g+1,R=g+2;y[T++]=A,y[T++]=w,y[T++]=w,y[T++]=R,y[T++]=R,y[T++]=A}}_.version=m;let v=r.get(x);v&&t.remove(v),r.set(x,_)}function d(x){let S=r.get(x);if(S){let p=x.index;p!==null&&S.version<p.version&&h(x)}else h(x);return r.get(x)}function f(){for(let x in s){let S=s[x].deref();S!==void 0&&a(S)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function mv(i,t,e){let n;function s(h){n=h}let r,o;function l(h){r=h.type,o=h.bytesPerElement}function a(h,d){i.drawElements(n,d,r,h*o),e.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*o,f),e.update(d,n,f))}function u(h,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let S=0;for(let p=0;p<f;p++)S+=d[p];e.update(S,n,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=u}function gv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:he("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function xv(i,t,e){let n=new WeakMap,s=new He;function r(o,l,a){let c=o.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(l);if(d===void 0||d.count!==h){let A=function(){g.dispose(),n.delete(l),l.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let f=l.morphAttributes.position!==void 0,x=l.morphAttributes.normal!==void 0,S=l.morphAttributes.color!==void 0,p=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],M=l.morphAttributes.color||[],b=0;f===!0&&(b=1),x===!0&&(b=2),S===!0&&(b=3);let _=l.attributes.position.count*b,y=1;_>t.maxTextureSize&&(y=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let v=new Float32Array(_*y*4*h),g=new Uo(v,_,y,h);g.type=Bn,g.needsUpdate=!0;let T=b*4;for(let w=0;w<h;w++){let R=p[w],C=m[w],E=M[w],L=_*y*4*w;for(let N=0;N<R.count;N++){let D=N*T;f===!0&&(s.fromBufferAttribute(R,N),v[L+D+0]=s.x,v[L+D+1]=s.y,v[L+D+2]=s.z,v[L+D+3]=0),x===!0&&(s.fromBufferAttribute(C,N),v[L+D+4]=s.x,v[L+D+5]=s.y,v[L+D+6]=s.z,v[L+D+7]=0),S===!0&&(s.fromBufferAttribute(E,N),v[L+D+8]=s.x,v[L+D+9]=s.y,v[L+D+10]=s.z,v[L+D+11]=E.itemSize===4?s.w:1)}}d={count:h,texture:g,size:new ht(_,y)},n.set(l,d),l.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let S=0;S<c.length;S++)f+=c[S];let x=l.morphTargetsRelative?1:1-f;a.getUniforms().setValue(i,"morphTargetBaseInfluence",x),a.getUniforms().setValue(i,"morphTargetInfluences",c)}a.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),a.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function vv(i,t,e,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,d=t.get(c,h);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function l(){r=new WeakMap}function a(c){let u=c.target;u.removeEventListener("dispose",a),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:l}}function yv(i,t,e,n,s,r){let o=new cn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,c=null,u=new pe;u.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new zt([0,2,0,0,2,0],2));let h=new qr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Xt(u,h),f=new Ks(-1,1,1,-1,0,1),x=null,S=null,p=!1,m,M=null,b=[],_=!1,y=performance.now();this.setSize=function(v,g){o.setSize(v,g),l!==null&&l.setSize(v,g),a!==null&&a.setSize(v,g);for(let T=0;T<b.length;T++){let A=b[T];A.setSize&&A.setSize(v,g)}},this.setEffects=function(v){b=v,_=b.length>0&&b[0].isRenderPass===!0;let g=o.width,T=o.height;b.length>0&&l===null&&(l=new cn(g,T,{type:dn,depthBuffer:!1,stencilBuffer:!1}),a=new cn(g,T,{type:dn,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&b.some(w=>w.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&c===null&&(c=new us(g,T),r===!0&&(c.format=Xi,c.type=rr)),o.dispose(),o.depthTexture=A?c:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let w=0;w<b.length;w++){let R=b[w];R.setSize&&R.setSize(g,T),A&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(v,g){if(p||v.toneMapping===Wi&&b.length===0)return!1;if(M=g,g!==null){let T=g.width,A=g.height;(o.width!==T||o.height!==A)&&this.setSize(T,A)}return _===!1&&v.setRenderTarget(o),m=v.toneMapping,v.toneMapping=Wi,!0},this.hasRenderPass=function(){return _},this.end=function(v){v.toneMapping=m,p=!0;let g=performance.now(),T=(g-y)/1e3;y=g;let A=o,w=l;for(let R=0;R<b.length;R++){let C=b[R];C.enabled!==!1&&(C.render(v,w,A,T),C.needsSwap!==!1&&(A=w,w=w===l?a:l))}if(x!==v.outputColorSpace||S!==v.toneMapping){x=v.outputColorSpace,S=v.toneMapping,h.defines={},Ae.getTransfer(x)===ze&&(h.defines.SRGB_TRANSFER="");let R=_v[S];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=A.texture,v.setRenderTarget(M),v.render(d,f),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}function no(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=lp[s];if(r===void 0&&(r=new Float32Array(s),lp[s]=r),t!==0){n.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(r,l)}return r}function Mn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function bn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ah(i,t){let e=cp[t];e===void 0&&(e=new Int32Array(t),cp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Mv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;i.uniform2fv(this.addr,t),bn(e,t)}}function Sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Mn(e,t))return;i.uniform3fv(this.addr,t),bn(e,t)}}function Tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;i.uniform4fv(this.addr,t),bn(e,t)}}function wv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),bn(e,t)}else{if(Mn(e,n))return;fp.set(n),i.uniformMatrix2fv(this.addr,!1,fp),bn(e,n)}}function Av(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),bn(e,t)}else{if(Mn(e,n))return;up.set(n),i.uniformMatrix3fv(this.addr,!1,up),bn(e,n)}}function Ev(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),bn(e,t)}else{if(Mn(e,n))return;hp.set(n),i.uniformMatrix4fv(this.addr,!1,hp),bn(e,n)}}function Cv(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Rv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;i.uniform2iv(this.addr,t),bn(e,t)}}function Pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;i.uniform3iv(this.addr,t),bn(e,t)}}function Iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;i.uniform4iv(this.addr,t),bn(e,t)}}function Lv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Nv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;i.uniform2uiv(this.addr,t),bn(e,t)}}function Dv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;i.uniform3uiv(this.addr,t),bn(e,t)}}function Uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;i.uniform4uiv(this.addr,t),bn(e,t)}}function lh(i){return i.version===0&&(i.compareFunction=Fu,i.needsUpdate=!0),i}function kv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=lh(Pp):r=Rp,e.setTexture2D(t||r,s)}function Fv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Np,s)}function zv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=lh(Ip):r=Dp,e.setTextureCube(t||r,s)}function Ov(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Lp,s)}function Bv(i){switch(i){case 5126:return Mv;case 35664:return bv;case 35665:return Sv;case 35666:return Tv;case 35674:return wv;case 35675:return Av;case 35676:return Ev;case 5124:case 35670:return Cv;case 35667:case 35671:return Rv;case 35668:case 35672:return Pv;case 35669:case 35673:return Iv;case 5125:return Lv;case 36294:return Nv;case 36295:return Dv;case 36296:return Uv;case 35678:case 36198:case 36298:case 36306:case 35682:return kv;case 35679:case 36299:case 36307:return Fv;case 35680:case 36300:case 36308:case 36293:return zv;case 36289:case 36303:case 36311:case 36292:return Ov}}function Gv(i,t){i.uniform1fv(this.addr,t)}function Vv(i,t){let e=no(t,this.size,2);i.uniform2fv(this.addr,e)}function Hv(i,t){let e=no(t,this.size,3);i.uniform3fv(this.addr,e)}function Wv(i,t){let e=no(t,this.size,4);i.uniform4fv(this.addr,e)}function Xv(i,t){let e=no(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function qv(i,t){let e=no(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Yv(i,t){let e=no(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Zv(i,t){i.uniform1iv(this.addr,t)}function Jv(i,t){i.uniform2iv(this.addr,t)}function $v(i,t){i.uniform3iv(this.addr,t)}function jv(i,t){i.uniform4iv(this.addr,t)}function Qv(i,t){i.uniform1uiv(this.addr,t)}function Kv(i,t){i.uniform2uiv(this.addr,t)}function t_(i,t){i.uniform3uiv(this.addr,t)}function e_(i,t){i.uniform4uiv(this.addr,t)}function n_(i,t,e){let n=this.cache,s=t.length,r=ah(e,s);Mn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=lh(Pp):o=Rp;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||o,r[l])}function i_(i,t,e){let n=this.cache,s=t.length,r=ah(e,s);Mn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Np,r[o])}function s_(i,t,e){let n=this.cache,s=t.length,r=ah(e,s);Mn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=lh(Ip):o=Dp;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||o,r[l])}function r_(i,t,e){let n=this.cache,s=t.length,r=ah(e,s);Mn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Lp,r[o])}function o_(i){switch(i){case 5126:return Gv;case 35664:return Vv;case 35665:return Hv;case 35666:return Wv;case 35674:return Xv;case 35675:return qv;case 35676:return Yv;case 5124:case 35670:return Zv;case 35667:case 35671:return Jv;case 35668:case 35672:return $v;case 35669:case 35673:return jv;case 5125:return Qv;case 36294:return Kv;case 36295:return t_;case 36296:return e_;case 35678:case 36198:case 36298:case 36306:case 35682:return n_;case 35679:case 36299:case 36307:return i_;case 35680:case 36300:case 36308:case 36293:return s_;case 36289:case 36303:case 36311:case 36292:return r_}}function dp(i,t){i.seq.push(t),i.map[t.id]=t}function a_(i,t,e){let n=i.name,s=n.length;for(Yu.lastIndex=0;;){let r=Yu.exec(n),o=Yu.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===s){dp(e,c===void 0?new $u(l,i,t):new ju(l,i,t));break}else{let h=e.map[l];h===void 0&&(h=new Qu(l),dp(e,h)),e=h}}}function pp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function h_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}function u_(i){Ae._getMatrix(mp,Ae.workingColorSpace,i);let t=`mat3( ${mp.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(i)){case Do:return[t,"LinearTransferOETF"];case ze:return[t,"sRGBTransferOETF"];default:return ce("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function gp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+h_(i.getShaderSource(t),l)}else return r}function f_(i,t){let e=u_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function p_(i,t){let e=d_[t];return e===void 0?(ce("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function m_(){Ae.getLuminanceCoefficients(ih);let i=ih.x.toFixed(4),t=ih.y.toFixed(4),e=ih.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function g_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ta).join(`
`)}function x_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function v_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function Ta(i){return i!==""}function xp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function vp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Ku(i){return i.replace(__,y_)}function y_(i,t){let e=be[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ku(e)}function _p(i){return i.replace(M_,b_)}function b_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function T_(i){return S_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function A_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":w_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function C_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":E_[i.combine]||"ENVMAP_BLENDING_NONE"}function R_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,l=e.fragmentShader,a=T_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=A_(e),h=C_(e),d=g_(e),f=x_(r),x=s.createProgram(),S,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ta).join(`
`),S.length>0&&(S+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ta).join(`
`),p.length>0&&(p+=`
`)):(S=[yp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ta).join(`
`),p=[yp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wi?"#define TONE_MAPPING":"",e.toneMapping!==Wi?be.tonemapping_pars_fragment:"",e.toneMapping!==Wi?p_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",be.colorspace_pars_fragment,f_("linearToOutputTexel",e.outputColorSpace),m_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ta).join(`
`)),o=Ku(o),o=xp(o,e),o=vp(o,e),l=Ku(l),l=xp(l,e),l=vp(l,e),o=_p(o),l=_p(l),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,S=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,p=["#define varying in",e.glslVersion===zu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=m+S+o,b=m+p+l,_=pp(s,s.VERTEX_SHADER,M),y=pp(s,s.FRAGMENT_SHADER,b);s.attachShader(x,_),s.attachShader(x,y),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function v(w){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(x)||"",C=s.getShaderInfoLog(_)||"",E=s.getShaderInfoLog(y)||"",L=R.trim(),N=C.trim(),D=E.trim(),F=!0,O=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,_,y);else{let U=gp(s,_,"vertex"),V=gp(s,y,"fragment");he("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+L+`
`+U+`
`+V)}else L!==""?ce("WebGLProgram: Program Info Log:",L):(N===""||D==="")&&(O=!1);O&&(w.diagnostics={runnable:F,programLog:L,vertexShader:{log:N,prefix:S},fragmentShader:{log:D,prefix:p}})}s.deleteShader(_),s.deleteShader(y),g=new Kr(s,x),T=v_(s,x)}let g;this.getUniforms=function(){return g===void 0&&v(this),g};let T;this.getAttributes=function(){return T===void 0&&v(this),T};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(x,l_)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=c_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=_,this.fragmentShader=y,this}function I_(i){return i===Ds||i===_a||i===ya}function L_(i,t,e,n,s,r){let o=new ko,l=new tf,a=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return a.add(g),g===0?"uv":`uv${g}`}function x(g,T,A,w,R,C){let E=w.fog,L=R.geometry,N=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?w.environment:null,D=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,F=t.get(g.envMap||N,D),O=d[g.type],U=n.precision;g.precision!==null&&(U=n.getMaxPrecision(g.precision),U!==g.precision&&ce("WebGLProgram.getParameters:",g.precision,"not supported, using",U,"instead."));let V=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,$=V!==void 0?V.length:0,nt=0;L.morphAttributes.position!==void 0&&(nt=1),L.morphAttributes.normal!==void 0&&(nt=2),L.morphAttributes.color!==void 0&&(nt=3);let dt,W,it,pt;if(O){let Pt=Yi[O];dt=Pt.vertexShader,W=Pt.fragmentShader}else{dt=g.vertexShader,W=g.fragmentShader;let Pt=l.getVertexShaderStage(g),fe=l.getFragmentShaderStage(g);l.update(g,Pt,fe),it=Pt.id,pt=fe.id}let mt=i.getRenderTarget(),at=i.state.buffers.depth.getReversed(),ot=R.isInstancedMesh===!0,Lt=R.isBatchedMesh===!0,bt=!!g.map,Ft=!!g.matcap,ee=!!F,ct=ee&&F.isPMREMTexture===!0,_t=!!g.aoMap,yt=!!g.lightMap,Z=!!g.bumpMap&&g.wireframe===!1,wt=!!g.normalMap,Gt=!!g.displacementMap,Nt=!!g.emissiveMap,Yt=!!g.metalnessMap,ge=!!g.roughnessMap,xe=g.anisotropy>0,q=g.clearcoat>0,jt=g.diffuseRoughness>0,ae=g.dispersion>0,we=g.retroreflectivity>0,Mt=g.iridescence>0,Xe=g.sheen>0,Ot=g.transmission>0,re=xe&&!!g.anisotropyMap,k=q&&!!g.clearcoatMap,P=q&&!!g.clearcoatNormalMap,j=q&&!!g.clearcoatRoughnessMap,H=jt&&!!g.diffuseRoughnessMap,Y=Mt&&!!g.iridescenceMap,lt=Mt&&!!g.iridescenceThicknessMap,ft=Xe&&!!g.sheenColorMap,K=Xe&&!!g.sheenRoughnessMap,Q=!!g.specularMap,gt=!!g.specularColorMap,At=!!g.specularIntensityMap,G=Ot&&!!g.transmissionMap,tt=Ot&&!!g.thicknessMap,ut=!!g.gradientMap,vt=!!g.alphaMap,St=g.alphaTest>0,Rt=!!g.alphaHash,te=!!g.extensions,xt=Wi;g.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(xt=i.toneMapping);let Qt=ct?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Ht={shaderID:O,shaderType:g.type,shaderName:g.name,vertexShader:dt,fragmentShader:W,defines:g.defines,customVertexShaderID:it,customFragmentShaderID:pt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:U,batching:Lt,batchingColor:Lt&&R._colorsTexture!==null,instancing:ot,instancingColor:ot&&R.instanceColor!==null,instancingMorph:ot&&R.morphTexture!==null,outputColorSpace:mt===null?i.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:Ae.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:bt,matcap:Ft,envMap:ee,envMapMode:ee&&F.mapping,envMapPMREM:ct,envMapMaxLod:ct?Qt.length-1:null,envMapSize:ct?Qt[0].width:null,aoMap:_t,lightMap:yt,bumpMap:Z,normalMap:wt,displacementMap:Gt,emissiveMap:Nt,normalMapObjectSpace:wt&&g.normalMapType===Od,normalMapTangentSpace:wt&&g.normalMapType===Ma,packedNormalMap:wt&&g.normalMapType===Ma&&I_(g.normalMap.format),metalnessMap:Yt,roughnessMap:ge,anisotropy:xe,anisotropyMap:re,clearcoat:q,clearcoatMap:k,clearcoatNormalMap:P,clearcoatRoughnessMap:j,diffuseRoughness:jt,diffuseRoughnessMap:H,dispersion:ae,retroreflection:we,iridescence:Mt,iridescenceMap:Y,iridescenceThicknessMap:lt,sheen:Xe,sheenColorMap:ft,sheenRoughnessMap:K,specularMap:Q,specularColorMap:gt,specularIntensityMap:At,transmission:Ot,transmissionMap:G,thicknessMap:tt,gradientMap:ut,opaque:g.transparent===!1&&g.blending===$r&&g.alphaToCoverage===!1,alphaMap:vt,alphaTest:St,alphaHash:Rt,combine:g.combine,mapUv:bt&&f(g.map.channel),aoMapUv:_t&&f(g.aoMap.channel),lightMapUv:yt&&f(g.lightMap.channel),bumpMapUv:Z&&f(g.bumpMap.channel),normalMapUv:wt&&f(g.normalMap.channel),displacementMapUv:Gt&&f(g.displacementMap.channel),emissiveMapUv:Nt&&f(g.emissiveMap.channel),metalnessMapUv:Yt&&f(g.metalnessMap.channel),roughnessMapUv:ge&&f(g.roughnessMap.channel),anisotropyMapUv:re&&f(g.anisotropyMap.channel),clearcoatMapUv:k&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:P&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:H&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:Y&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(g.sheenRoughnessMap.channel),specularMapUv:Q&&f(g.specularMap.channel),specularColorMapUv:gt&&f(g.specularColorMap.channel),specularIntensityMapUv:At&&f(g.specularIntensityMap.channel),transmissionMapUv:G&&f(g.transmissionMap.channel),thicknessMapUv:tt&&f(g.thicknessMap.channel),alphaMapUv:vt&&f(g.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(wt||xe),vertexNormals:!!L.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!L.attributes.uv&&(bt||vt),fog:!!E,useFog:g.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||L.attributes.normal===void 0&&wt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:at,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:nt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:xt,decodeVideoTexture:bt&&g.map.isVideoTexture===!0&&Ae.getTransfer(g.map.colorSpace)===ze,decodeVideoTextureEmissive:Nt&&g.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(g.emissiveMap.colorSpace)===ze,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Le,flipSided:g.side===En,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:te&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&g.extensions.multiDraw===!0||Lt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ht.vertexUv1s=a.has(1),Ht.vertexUv2s=a.has(2),Ht.vertexUv3s=a.has(3),a.clear(),Ht}function S(g){let T=[];if(g.shaderID?T.push(g.shaderID):(T.push(g.customVertexShaderID),T.push(g.customFragmentShaderID)),g.defines!==void 0)for(let A in g.defines)T.push(A),T.push(g.defines[A]);return g.isRawShaderMaterial===!1&&(p(T,g),m(T,g)),T.push(g.customProgramCacheKey),T.join()}function p(g,T){g.push(T.precision),g.push(T.outputColorSpace),g.push(T.envMapMode),g.push(T.envMapPMREM),g.push(T.envMapMaxLod),g.push(T.envMapSize),g.push(T.mapUv),g.push(T.alphaMapUv),g.push(T.lightMapUv),g.push(T.aoMapUv),g.push(T.bumpMapUv),g.push(T.normalMapUv),g.push(T.displacementMapUv),g.push(T.emissiveMapUv),g.push(T.metalnessMapUv),g.push(T.roughnessMapUv),g.push(T.anisotropyMapUv),g.push(T.clearcoatMapUv),g.push(T.clearcoatNormalMapUv),g.push(T.clearcoatRoughnessMapUv),g.push(T.diffuseRoughnessMapUv),g.push(T.iridescenceMapUv),g.push(T.iridescenceThicknessMapUv),g.push(T.sheenColorMapUv),g.push(T.sheenRoughnessMapUv),g.push(T.specularMapUv),g.push(T.specularColorMapUv),g.push(T.specularIntensityMapUv),g.push(T.transmissionMapUv),g.push(T.thicknessMapUv),g.push(T.combine),g.push(T.fogExp2),g.push(T.sizeAttenuation),g.push(T.morphTargetsCount),g.push(T.numSunLights),g.push(T.numDirLights),g.push(T.numPointLights),g.push(T.numSpotLights),g.push(T.numSpotLightMaps),g.push(T.numHemiLights),g.push(T.numRectAreaLights),g.push(T.numSunLightShadows),g.push(T.numDirLightShadows),g.push(T.numPointLightShadows),g.push(T.numSpotLightShadows),g.push(T.numSpotLightShadowsWithMaps),g.push(T.numLightProbeGrids),g.push(T.shadowMapType),g.push(T.toneMapping),g.push(T.numClippingPlanes),g.push(T.numClipIntersection),g.push(T.depthPacking)}function m(g,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function M(g){let T=d[g.type],A;if(T){let w=Yi[T];A=Ci.clone(w.uniforms)}else A=g.uniforms;return A}function b(g,T){let A=u.get(T);return A!==void 0?++A.usedTimes:(A=new R_(i,T,g,s),c.push(A),u.set(T,A)),A}function _(g){if(--g.usedTimes===0){let T=c.indexOf(g);c[T]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function y(g){l.remove(g)}function v(){l.dispose()}return{getParameters:x,getProgramCacheKey:S,getUniforms:M,acquireProgram:b,releaseProgram:_,releaseShaderCache:y,programs:c,dispose:v}}function N_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,a){i.get(o)[l]=a}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function D_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Mp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function bp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function l(d,f,x,S,p,m){let M=i[t];return M===void 0?(M={id:d.id,object:d,geometry:f,material:x,materialVariant:o(d),groupOrder:S,renderOrder:d.renderOrder,z:p,group:m},i[t]=M):(M.id=d.id,M.object=d,M.geometry=f,M.material=x,M.materialVariant=o(d),M.groupOrder=S,M.renderOrder=d.renderOrder,M.z=p,M.group=m),t++,M}function a(d,f,x,S,p,m,M){M.reversedDepth===!0&&(p=-p);let b=l(d,f,x,S,p,m);x.transmission>0?n.push(b):x.transparent===!0?s.push(b):e.push(b)}function c(d,f,x,S,p,m){let M=l(d,f,x,S,p,m);x.transmission>0?n.unshift(M):x.transparent===!0?s.unshift(M):e.unshift(M)}function u(d,f){e.length>1&&e.sort(d||D_),n.length>1&&n.sort(f||Mp),s.length>1&&s.sort(f||Mp)}function h(){for(let d=t,f=i.length;d<f;d++){let x=i[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:u}}function U_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new bp,i.set(n,[o])):s>=r.length?(o=new bp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function k_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new Ut};break;case"SpotLight":e={position:new B,direction:new B,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function F_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function O_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function B_(i){let t=new k_,e=F_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new de,o=new de;function l(c){let u=0,h=0,d=0,f=0,x=0,S=0,p=0,m=0,M=0,b=0,_=0,y=0,v=0,g=0,T=0,A=0;c.sort(O_);for(let R=0,C=c.length;R<C;R++){let E=c[R],L=E.color,N=E.intensity,D=E.distance,F=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===Ds?F=E.shadow.map.texture:F=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)u+=L.r*N,h+=L.g*N,d+=L.b*N;else if(E.isSunLight){let O=t.get(E);if(O.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let U=E.shadow,V=e.get(E);V.shadowIntensity=U.intensity,V.shadowBias=U.bias,V.shadowNormalBias=U.normalBias,V.shadowRadius=U.radius,V.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),n.sunShadow[x]=V,n.sunShadowMap[x]=F;let $=U.getViewportCount();for(let nt=0;nt<$;nt++)n.sunShadowMatrix[S+nt]=U.getMatrix(nt),n.sunShadowCascade[S+nt]=U._cascadeData[nt];S+=$,x++}n.sun[f]=O,f++}else if(E.isDirectionalLight){let O=t.get(E);if(O.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let U=E.shadow,V=e.get(E);V.shadowIntensity=U.intensity,V.shadowBias=U.bias,V.shadowNormalBias=U.normalBias,V.shadowRadius=U.radius,V.shadowMapSize=U.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=F,n.directionalShadowMatrix[p]=E.shadow.matrix,y++}n.directional[p]=O,p++}else if(E.isSpotLight){let O=t.get(E);O.position.setFromMatrixPosition(E.matrixWorld),O.color.copy(L).multiplyScalar(N),O.distance=D,O.coneCos=Math.cos(E.angle),O.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),O.decay=E.decay,n.spot[M]=O;let U=E.shadow;if(E.map&&(n.spotLightMap[T]=E.map,T++,U.updateMatrices(E),E.castShadow&&A++),n.spotLightMatrix[M]=U.matrix,E.castShadow){let V=e.get(E);V.shadowIntensity=U.intensity,V.shadowBias=U.bias,V.shadowNormalBias=U.normalBias,V.shadowRadius=U.radius,V.shadowMapSize=U.mapSize,n.spotShadow[M]=V,n.spotShadowMap[M]=F,g++}M++}else if(E.isRectAreaLight){let O=t.get(E);O.color.copy(L).multiplyScalar(N),O.halfWidth.set(E.width*.5,0,0),O.halfHeight.set(0,E.height*.5,0),n.rectArea[b]=O,b++}else if(E.isPointLight){let O=t.get(E);if(O.color.copy(E.color).multiplyScalar(E.intensity),O.distance=E.distance,O.decay=E.decay,E.castShadow){let U=E.shadow,V=e.get(E);V.shadowIntensity=U.intensity,V.shadowBias=U.bias,V.shadowNormalBias=U.normalBias,V.shadowRadius=U.radius,V.shadowMapSize=U.mapSize,V.shadowCameraNear=U.camera.near,V.shadowCameraFar=U.camera.far,n.pointShadow[m]=V,n.pointShadowMap[m]=F,n.pointShadowMatrix[m]=E.shadow.matrix,v++}n.point[m]=O,m++}else if(E.isHemisphereLight){let O=t.get(E);O.skyColor.copy(E.color).multiplyScalar(N),O.groundColor.copy(E.groundColor).multiplyScalar(N),n.hemi[_]=O,_++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let w=n.hash;(w.sunLength!==f||w.directionalLength!==p||w.pointLength!==m||w.spotLength!==M||w.rectAreaLength!==b||w.hemiLength!==_||w.numSunShadows!==x||w.numDirectionalShadows!==y||w.numPointShadows!==v||w.numSpotShadows!==g||w.numSpotMaps!==T)&&(n.sun.length=f,n.directional.length=p,n.spot.length=M,n.rectArea.length=b,n.point.length=m,n.hemi.length=_,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,w.sunLength=f,w.directionalLength=p,w.pointLength=m,w.spotLength=M,w.rectAreaLength=b,w.hemiLength=_,w.numSunShadows=x,w.numDirectionalShadows=y,w.numPointShadows=v,w.numSpotShadows=g,w.numSpotMaps=T,n.version=z_++)}function a(c,u){let h=0,d=0,f=0,x=0,S=0,p=0,m=u.matrixWorldInverse;for(let M=0,b=c.length;M<b;M++){let _=c[M];if(_.isSunLight){let y=n.sun[h];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),h++}else if(_.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(_.isSpotLight){let y=n.spot[x];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),x++}else if(_.isRectAreaLight){let y=n.rectArea[S];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),S++}else if(_.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let y=n.hemi[p];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),p++}}}return{setup:l,setupView:a,state:n}}function Sp(i){let t=new B_(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function l(h){n.push(h)}function a(){t.setup(e),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:l}}function G_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),l;return o===void 0?(l=new Sp(i),t.set(s,[l])):r>=o.length?(l=new Sp(i),o.push(l)):l=o[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}function q_(i,t,e){let n=new Es,s=new ht,r=new ht,o=new He,l=new nc,a=new ic,c={},u=e.maxTextureSize,h={[Ls]:En,[En]:Ls,[Le]:Le},d=new ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:V_,fragmentShader:H_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new pe;x.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Xt(x,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=er;let m=this.type;this.render=function(v,g,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||v.length===0)return;this.type===gd&&(ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=er);let A=i.getRenderTarget(),w=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),C=i.state;C.setBlending(ds),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let E=m!==this.type;E&&g.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(N=>N.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,N=v.length;L<N;L++){let D=v[L],F=D.shadow;if(F===void 0){ce("WebGLShadowMap:",D,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let O=F.getFrameExtents();s.multiply(O),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/O.x),s.x=r.x*O.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/O.y),s.y=r.y*O.y,F.mapSize.y=r.y));let U=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=U,F.map===null||E===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Jr){if(D.isPointLight){ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new cn(s.x,s.y,{format:Ds,type:dn,minFilter:zn,magFilter:zn,generateMipmaps:!1}),F.map.texture.name=D.name+".shadowMap",F.map.depthTexture=new us(s.x,s.y,Bn),F.map.depthTexture.name=D.name+".shadowMapDepth",F.map.depthTexture.format=zi,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=ln,F.map.depthTexture.magFilter=ln}else D.isPointLight?(F.map=new wa(s.x),F.map.depthTexture=new Go(s.x,Ai)):(F.map=new cn(s.x,s.y),F.map.depthTexture=new us(s.x,s.y,Ai)),F.map.depthTexture.name=D.name+".shadowMap",F.map.depthTexture.format=zi,this.type===er?(F.map.depthTexture.compareFunction=U?ku:Uu,F.map.depthTexture.minFilter=zn,F.map.depthTexture.magFilter=zn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=ln,F.map.depthTexture.magFilter=ln);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let V=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();D.isPointLight!==!0&&F.updateMatrices(D,T);let $=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:T.layers;for(let nt=0;nt<V;nt++){let dt=F.getCamera(nt);if(D.isPointLight){let W=F.camera,it=F.matrix,pt=D.distance||W.far;pt!==W.far&&(W.far=pt,W.updateProjectionMatrix()),Sa.setFromMatrixPosition(D.matrixWorld),W.position.copy(Sa),Zu.copy(W.position),Zu.add(W_[nt]),W.up.copy(X_[nt]),W.lookAt(Zu),W.updateMatrixWorld(),it.makeTranslation(-Sa.x,-Sa.y,-Sa.z),Tp.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Tp,W.coordinateSystem,W.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,nt),i.clear();else{nt===0&&(i.setRenderTarget(F.map),i.clear());let W=F.getViewport(nt);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),C.viewport(o)}n=F.getFrustum(nt),_(g,T,dt,D,$,this.type)}F.isPointLightShadow!==!0&&this.type===Jr&&M(F,T),F.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(A,w,R)};function M(v,g){let T=t.update(S);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null?v.mapPass=new cn(s.x,s.y,{format:Ds,type:dn}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),d.uniforms.shadow_pass.value=v.map.depthTexture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(g,null,T,d,S,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(g,null,T,f,S,null)}function b(v,g,T,A){let w=null,R=T.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(R!==void 0)w=R;else if(w=T.isPointLight===!0?a:l,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let C=w.uuid,E=g.uuid,L=c[C];L===void 0&&(L={},c[C]=L);let N=L[E];N===void 0&&(N=w.clone(),L[E]=N,g.addEventListener("dispose",y)),w=N}if(w.visible=g.visible,w.wireframe=g.wireframe,A===Jr?w.side=g.shadowSide!==null?g.shadowSide:g.side:w.side=g.shadowSide!==null?g.shadowSide:h[g.side],w.alphaMap=g.alphaMap,w.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,w.map=g.map,w.clipShadows=g.clipShadows,w.clippingPlanes=g.clippingPlanes,w.clipIntersection=g.clipIntersection,w.displacementMap=g.displacementMap,w.displacementScale=g.displacementScale,w.displacementBias=g.displacementBias,w.wireframeLinewidth=g.wireframeLinewidth,w.linewidth=g.linewidth,T.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let C=i.properties.get(w);C.light=T}return w}function _(v,g,T,A,w,R){if(v.visible===!1)return;if(v.layers.test(w)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&R===Jr)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,v.matrixWorld);let L=t.update(v),N=v.material;if(Array.isArray(N)){let D=L.groups;for(let F=0,O=D.length;F<O;F++){let U=D[F],V=N[U.materialIndex];if(V&&V.visible){let $=b(v,V,A,R);v.onBeforeShadow(i,v,g,T,L,$,U),i.renderBufferDirect(T,null,L,$,v,U),v.onAfterShadow(i,v,g,T,L,$,U)}}}else if(N.visible){let D=b(v,N,A,R);v.onBeforeShadow(i,v,g,T,L,D,null),i.renderBufferDirect(T,null,L,D,v,null),v.onAfterShadow(i,v,g,T,L,D,null)}}let E=v.children;for(let L=0,N=E.length;L<N;L++)_(E[L],g,T,A,w,R)}function y(v){v.target.removeEventListener("dispose",y);for(let T in c){let A=c[T],w=v.target.uuid;w in A&&(A[w].dispose(),delete A[w])}}}function Y_(i,t){function e(){let G=!1,tt=new He,ut=null,vt=new He(0,0,0,0);return{setMask:function(St){ut!==St&&!G&&(i.colorMask(St,St,St,St),ut=St)},setLocked:function(St){G=St},setClear:function(St,Rt,te,xt,Qt){Qt===!0&&(St*=xt,Rt*=xt,te*=xt),tt.set(St,Rt,te,xt),vt.equals(tt)===!1&&(i.clearColor(St,Rt,te,xt),vt.copy(tt))},reset:function(){G=!1,ut=null,vt.set(-1,0,0,0)}}}function n(){let G=!1,tt=!1,ut=null,vt=null,St=null;return{setReversed:function(Rt){if(tt!==Rt){let te=t.get("EXT_clip_control");Rt?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),tt=Rt;let xt=St;St=null,this.setClear(xt)}},getReversed:function(){return tt},setTest:function(Rt){Rt?at(i.DEPTH_TEST):ot(i.DEPTH_TEST)},setMask:function(Rt){ut!==Rt&&!G&&(i.depthMask(Rt),ut=Rt)},setFunc:function(Rt){if(tt&&(Rt=$d[Rt]),vt!==Rt){switch(Rt){case Ll:i.depthFunc(i.NEVER);break;case Nl:i.depthFunc(i.ALWAYS);break;case Dl:i.depthFunc(i.LESS);break;case Nr:i.depthFunc(i.LEQUAL);break;case Ul:i.depthFunc(i.EQUAL);break;case kl:i.depthFunc(i.GEQUAL);break;case Fl:i.depthFunc(i.GREATER);break;case zl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=Rt}},setLocked:function(Rt){G=Rt},setClear:function(Rt){St!==Rt&&(St=Rt,tt&&(Rt=1-Rt),i.clearDepth(Rt))},reset:function(){G=!1,ut=null,vt=null,St=null,tt=!1}}}function s(){let G=!1,tt=null,ut=null,vt=null,St=null,Rt=null,te=null,xt=null,Qt=null;return{setTest:function(Ht){G||(Ht?at(i.STENCIL_TEST):ot(i.STENCIL_TEST))},setMask:function(Ht){tt!==Ht&&!G&&(i.stencilMask(Ht),tt=Ht)},setFunc:function(Ht,Pt,fe){(ut!==Ht||vt!==Pt||St!==fe)&&(i.stencilFunc(Ht,Pt,fe),ut=Ht,vt=Pt,St=fe)},setOp:function(Ht,Pt,fe){(Rt!==Ht||te!==Pt||xt!==fe)&&(i.stencilOp(Ht,Pt,fe),Rt=Ht,te=Pt,xt=fe)},setLocked:function(Ht){G=Ht},setClear:function(Ht){Qt!==Ht&&(i.clearStencil(Ht),Qt=Ht)},reset:function(){G=!1,tt=null,ut=null,vt=null,St=null,Rt=null,te=null,xt=null,Qt=null}}}let r=new e,o=new n,l=new s,a={},c=new WeakMap,u={},h={},d={},f=new WeakMap,x=[],S=null,p=!1,m=null,M=null,b=null,_=null,y=null,v=null,g=null,T=new Ut(0,0,0),A=0,w=!1,R=null,C=null,E=null,L=null,N=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,O=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(U)[1]),F=O>=1):U.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),F=O>=2);let V=null,$={},nt=i.getParameter(i.SCISSOR_BOX),dt=i.getParameter(i.VIEWPORT),W=new He().fromArray(nt),it=new He().fromArray(dt);function pt(G,tt,ut,vt){let St=new Uint8Array(4),Rt=i.createTexture();i.bindTexture(G,Rt),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let te=0;te<ut;te++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(tt+te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return Rt}let mt={};mt[i.TEXTURE_2D]=pt(i.TEXTURE_2D,i.TEXTURE_2D,1),mt[i.TEXTURE_CUBE_MAP]=pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[i.TEXTURE_2D_ARRAY]=pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),mt[i.TEXTURE_3D]=pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),at(i.DEPTH_TEST),o.setFunc(Nr),wt(!1),Gt(bu),at(i.CULL_FACE),yt(ds);function at(G){u[G]!==!0&&(i.enable(G),u[G]=!0)}function ot(G){u[G]!==!1&&(i.disable(G),u[G]=!1)}function Lt(G,tt){return G===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===tt&&d[i.READ_FRAMEBUFFER]===tt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,tt),d[i.DRAW_FRAMEBUFFER]=tt,d[i.READ_FRAMEBUFFER]=tt,!0):d[G]===tt?!1:(i.bindFramebuffer(G,tt),d[G]=tt,!0)}function bt(G){return G===i.FRAMEBUFFER&&(G=i.DRAW_FRAMEBUFFER),d[G]||null}function Ft(G,tt){let ut=x,vt=!1;if(G){ut=f.get(tt),ut===void 0&&(ut=[],f.set(tt,ut));let St=G.textures;if(ut.length!==St.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let Rt=0,te=St.length;Rt<te;Rt++)ut[Rt]=i.COLOR_ATTACHMENT0+Rt;ut.length=St.length,vt=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,vt=!0);vt&&i.drawBuffers(ut)}function ee(G){return S!==G?(i.useProgram(G),S=G,!0):!1}let ct={[nr]:i.FUNC_ADD,[vd]:i.FUNC_SUBTRACT,[_d]:i.FUNC_REVERSE_SUBTRACT};ct[yd]=i.MIN,ct[Md]=i.MAX;let _t={[bd]:i.ZERO,[Sd]:i.ONE,[Td]:i.SRC_COLOR,[wu]:i.SRC_ALPHA,[Pd]:i.SRC_ALPHA_SATURATE,[Cd]:i.DST_COLOR,[Ad]:i.DST_ALPHA,[wd]:i.ONE_MINUS_SRC_COLOR,[Au]:i.ONE_MINUS_SRC_ALPHA,[Rd]:i.ONE_MINUS_DST_COLOR,[Ed]:i.ONE_MINUS_DST_ALPHA,[Id]:i.CONSTANT_COLOR,[Ld]:i.ONE_MINUS_CONSTANT_COLOR,[Nd]:i.CONSTANT_ALPHA,[Dd]:i.ONE_MINUS_CONSTANT_ALPHA};function yt(G,tt,ut,vt,St,Rt,te,xt,Qt,Ht){if(G===ds){p===!0&&(ot(i.BLEND),p=!1);return}if(p===!1&&(at(i.BLEND),p=!0),G!==xd){if(G!==m||Ht!==w){if((M!==nr||y!==nr)&&(i.blendEquation(i.FUNC_ADD),M=nr,y=nr),Ht)switch(G){case $r:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ni:i.blendFunc(i.ONE,i.ONE);break;case Su:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:he("WebGLState: Invalid blending: ",G);break}else switch(G){case $r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ni:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Su:he("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tu:he("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:he("WebGLState: Invalid blending: ",G);break}b=null,_=null,v=null,g=null,T.set(0,0,0),A=0,m=G,w=Ht}return}St=St||tt,Rt=Rt||ut,te=te||vt,(tt!==M||St!==y)&&(i.blendEquationSeparate(ct[tt],ct[St]),M=tt,y=St),(ut!==b||vt!==_||Rt!==v||te!==g)&&(i.blendFuncSeparate(_t[ut],_t[vt],_t[Rt],_t[te]),b=ut,_=vt,v=Rt,g=te),(xt.equals(T)===!1||Qt!==A)&&(i.blendColor(xt.r,xt.g,xt.b,Qt),T.copy(xt),A=Qt),m=G,w=!1}function Z(G,tt){G.side===Le?ot(i.CULL_FACE):at(i.CULL_FACE);let ut=G.side===En;tt&&(ut=!ut),wt(ut),G.blending===$r&&G.transparent===!1?yt(ds):yt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let vt=G.stencilWrite;l.setTest(vt),vt&&(l.setMask(G.stencilWriteMask),l.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),l.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Yt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function wt(G){R!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),R=G)}function Gt(G){G!==pd?(at(i.CULL_FACE),G!==C&&(G===bu?i.cullFace(i.BACK):G===md?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ot(i.CULL_FACE),C=G}function Nt(G){G!==E&&(F&&i.lineWidth(G),E=G)}function Yt(G,tt,ut){G?(at(i.POLYGON_OFFSET_FILL),(L!==tt||N!==ut)&&(L=tt,N=ut,o.getReversed()&&(tt=-tt,ut=-ut),i.polygonOffset(tt,ut))):ot(i.POLYGON_OFFSET_FILL)}function ge(G){G?at(i.SCISSOR_TEST):ot(i.SCISSOR_TEST)}function xe(G){G===void 0&&(G=i.TEXTURE0+D-1),V!==G&&(i.activeTexture(G),V=G)}function q(G,tt,ut){ut===void 0&&(V===null?ut=i.TEXTURE0+D-1:ut=V);let vt=$[ut];vt===void 0&&(vt={type:void 0,texture:void 0},$[ut]=vt),(vt.type!==G||vt.texture!==tt)&&(V!==ut&&(i.activeTexture(ut),V=ut),i.bindTexture(G,tt||mt[G]),vt.type=G,vt.texture=tt)}function jt(){let G=$[V];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function ae(){try{i.compressedTexImage2D(...arguments)}catch(G){he("WebGLState:",G)}}function we(){try{i.compressedTexImage3D(...arguments)}catch(G){he("WebGLState:",G)}}function Mt(){try{i.texSubImage2D(...arguments)}catch(G){he("WebGLState:",G)}}function Xe(){try{i.texSubImage3D(...arguments)}catch(G){he("WebGLState:",G)}}function Ot(){try{i.compressedTexSubImage2D(...arguments)}catch(G){he("WebGLState:",G)}}function re(){try{i.compressedTexSubImage3D(...arguments)}catch(G){he("WebGLState:",G)}}function k(){try{i.texStorage2D(...arguments)}catch(G){he("WebGLState:",G)}}function P(){try{i.texStorage3D(...arguments)}catch(G){he("WebGLState:",G)}}function j(){try{i.texImage2D(...arguments)}catch(G){he("WebGLState:",G)}}function H(){try{i.texImage3D(...arguments)}catch(G){he("WebGLState:",G)}}function Y(G){return h[G]!==void 0?h[G]:i.getParameter(G)}function lt(G,tt){h[G]!==tt&&(i.pixelStorei(G,tt),h[G]=tt)}function ft(G){W.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),W.copy(G))}function K(G){it.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),it.copy(G))}function Q(G,tt){let ut=c.get(tt);ut===void 0&&(ut=new WeakMap,c.set(tt,ut));let vt=ut.get(G);vt===void 0&&(vt=i.getUniformBlockIndex(tt,G.name),i.uniformBlockBinding(tt,vt,vt),ut.set(G,vt))}function gt(G,tt,ut){let St=c.get(tt).get(G);a[St]!==ut&&(i.bindBufferBase(i.UNIFORM_BUFFER,St,ut),a[St]=ut)}function At(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},V=null,$={},d={},a={},f=new WeakMap,x=[],S=null,p=!1,m=null,M=null,b=null,_=null,y=null,v=null,g=null,T=new Ut(0,0,0),A=0,w=!1,R=null,C=null,E=null,L=null,N=null,W.set(0,0,i.canvas.width,i.canvas.height),it.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:at,disable:ot,bindFramebuffer:Lt,getBoundFramebuffer:bt,drawBuffers:Ft,useProgram:ee,setBlending:yt,setMaterial:Z,setFlipSided:wt,setCullFace:Gt,setLineWidth:Nt,setPolygonOffset:Yt,setScissorTest:ge,activeTexture:xe,bindTexture:q,unbindTexture:jt,compressedTexImage2D:ae,compressedTexImage3D:we,texImage2D:j,texImage3D:H,pixelStorei:lt,getParameter:Y,updateUBOMapping:Q,uniformBlockBinding:gt,texStorage2D:k,texStorage3D:P,texSubImage2D:Mt,texSubImage3D:Xe,compressedTexSubImage2D:Ot,compressedTexSubImage3D:re,scissor:ft,viewport:K,reset:At}}function Z_(i,t,e,n,s,r,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,u=new WeakMap,h=new Set,d,f=new WeakMap,x=new Set,S=new FinalizationRegistry(k=>x.delete(k)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(k,P){return p?new OffscreenCanvas(k,P):Ur("canvas")}function M(k,P,j){let H=1,Y=re(k);if((Y.width>j||Y.height>j)&&(H=j/Math.max(Y.width,Y.height)),H<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let lt=Math.floor(H*Y.width),ft=Math.floor(H*Y.height);d===void 0&&(d=m(lt,ft));let K=P?m(lt,ft):d;return K.width=lt,K.height=ft,K.getContext("2d").drawImage(k,0,0,lt,ft),ce("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+lt+"x"+ft+")."),K}else return"data"in k&&ce("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),k;return k}function b(k){return k.type===Bn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:k.generateMipmaps}function _(k){i.generateMipmap(k)}function y(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(k,P,j,H,Y,lt=!1){if(k!==null){if(i[k]!==void 0)return i[k];ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let ft;H&&(ft=t.get("EXT_texture_norm16"),ft||ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=P;if(P===i.RED&&(j===i.FLOAT&&(K=i.R32F),j===i.HALF_FLOAT&&(K=i.R16F),j===i.UNSIGNED_BYTE&&(K=i.R8),j===i.UNSIGNED_SHORT&&ft&&(K=ft.R16_EXT),j===i.SHORT&&ft&&(K=ft.R16_SNORM_EXT)),P===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(K=i.R8UI),j===i.UNSIGNED_SHORT&&(K=i.R16UI),j===i.UNSIGNED_INT&&(K=i.R32UI),j===i.BYTE&&(K=i.R8I),j===i.SHORT&&(K=i.R16I),j===i.INT&&(K=i.R32I)),P===i.RG&&(j===i.FLOAT&&(K=i.RG32F),j===i.HALF_FLOAT&&(K=i.RG16F),j===i.UNSIGNED_BYTE&&(K=i.RG8),j===i.UNSIGNED_SHORT&&ft&&(K=ft.RG16_EXT),j===i.SHORT&&ft&&(K=ft.RG16_SNORM_EXT)),P===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(K=i.RG8UI),j===i.UNSIGNED_SHORT&&(K=i.RG16UI),j===i.UNSIGNED_INT&&(K=i.RG32UI),j===i.BYTE&&(K=i.RG8I),j===i.SHORT&&(K=i.RG16I),j===i.INT&&(K=i.RG32I)),P===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(K=i.RGB8UI),j===i.UNSIGNED_SHORT&&(K=i.RGB16UI),j===i.UNSIGNED_INT&&(K=i.RGB32UI),j===i.BYTE&&(K=i.RGB8I),j===i.SHORT&&(K=i.RGB16I),j===i.INT&&(K=i.RGB32I)),P===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),j===i.UNSIGNED_INT&&(K=i.RGBA32UI),j===i.BYTE&&(K=i.RGBA8I),j===i.SHORT&&(K=i.RGBA16I),j===i.INT&&(K=i.RGBA32I)),P===i.RGB&&(j===i.UNSIGNED_SHORT&&ft&&(K=ft.RGB16_EXT),j===i.SHORT&&ft&&(K=ft.RGB16_SNORM_EXT),j===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),P===i.RGBA){let Q=lt?Do:Ae.getTransfer(Y);j===i.FLOAT&&(K=i.RGBA32F),j===i.HALF_FLOAT&&(K=i.RGBA16F),j===i.UNSIGNED_BYTE&&(K=Q===ze?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT&&ft&&(K=ft.RGBA16_EXT),j===i.SHORT&&ft&&(K=ft.RGBA16_SNORM_EXT),j===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function g(k,P){let j;return k?P===null||P===Ai||P===rr?j=i.DEPTH24_STENCIL8:P===Bn?j=i.DEPTH32F_STENCIL8:P===jr&&(j=i.DEPTH24_STENCIL8,ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Ai||P===rr?j=i.DEPTH_COMPONENT24:P===Bn?j=i.DEPTH_COMPONENT32F:P===jr&&(j=i.DEPTH_COMPONENT16),j}function T(k,P){return b(k)===!0||k.isFramebufferTexture&&k.minFilter!==ln&&k.minFilter!==zn?Math.log2(Math.max(P.width,P.height))+1:k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?P.mipmaps.length:1}function A(k){let P=new WeakRef(k);n.get(k).__ref=P,x.add(P),S.register(k,P,P)}function w(k){let P=n.get(k).__ref;P!==void 0&&(x.delete(P),S.unregister(P))}function R(k){E(k.target)}function C(k){L(k.target)}function E(k){k.removeEventListener("dispose",R),w(k),D(k),k.isVideoTexture&&u.delete(k),k.isHTMLTexture&&h.delete(k)}function L(k){k.removeEventListener("dispose",C),w(k),O(k)}function N(){for(let k of x){let P=k.deref();P!==void 0&&(P.isRenderTarget===!0?L(P):E(P))}x.clear(),h.clear()}function D(k){let P=n.get(k);if(P.__webglInit===void 0)return;let j=k.source,H=f.get(j);if(H){let Y=H[P.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&F(k),Object.keys(H).length===0&&f.delete(j)}n.remove(k)}function F(k){let P=n.get(k);i.deleteTexture(P.__webglTexture);let j=k.source,H=f.get(j);delete H[P.__cacheKey],o.memory.textures--}function O(k){let P=n.get(k);P.__depthDisposeCallback&&P.__depthDisposeCallback();let j=k.depthTexture;if(j&&j.renderTarget===k&&E(j),k.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(P.__webglFramebuffer[Y]))for(let lt=0;lt<P.__webglFramebuffer[Y].length;lt++)i.deleteFramebuffer(P.__webglFramebuffer[Y][lt]);else i.deleteFramebuffer(P.__webglFramebuffer[Y]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[Y])}else{if(Array.isArray(P.__webglFramebuffer))for(let Y=0;Y<P.__webglFramebuffer.length;Y++)i.deleteFramebuffer(P.__webglFramebuffer[Y]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let Y=0;Y<P.__webglColorRenderbuffer.length;Y++)P.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[Y]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let H=k.textures;for(let Y=0,lt=H.length;Y<lt;Y++){let ft=n.get(H[Y]);ft.__webglTexture&&(i.deleteTexture(ft.__webglTexture),o.memory.textures--),n.remove(H[Y])}n.remove(k)}let U=0;function V(){U=0}function $(){return U}function nt(k){U=k}function dt(){let k=U;return k>=s.maxTextures&&ce("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,k}function W(k){let P=[];return P.push(k.wrapS),P.push(k.wrapT),P.push(k.wrapR||0),P.push(k.magFilter),P.push(k.minFilter),P.push(k.anisotropy),P.push(k.internalFormat),P.push(k.format),P.push(k.type),P.push(k.generateMipmaps),P.push(k.mipmapsAutoUpdate),P.push(k.premultiplyAlpha),P.push(k.flipY),P.push(k.unpackAlignment),P.push(k.colorSpace),P.join()}function it(k,P){let j=n.get(k);if(k.isVideoTexture&&Xe(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&j.__version!==k.version){let H=k.image;if(H===null)ce("WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)ce("WebGLRenderer: Texture marked for update but image is incomplete");else{yt(j,k,P);return}}else k.isExternalTexture&&(j.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+P)}function pt(k,P){let j=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&j.__version!==k.version){yt(j,k,P);return}else k.isExternalTexture&&(j.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+P)}function mt(k,P){let j=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&j.__version!==k.version){yt(j,k,P);return}e.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+P)}function at(k,P){let j=n.get(k);if(k.version>0&&j.__version!==k.version){Z(j,k,P);return}e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+P)}let ot={[Ol]:i.REPEAT,[ki]:i.CLAMP_TO_EDGE,[Bl]:i.MIRRORED_REPEAT},Lt={[ln]:i.NEAREST,[xc]:i.NEAREST_MIPMAP_NEAREST,[Cu]:i.NEAREST_MIPMAP_LINEAR,[zn]:i.LINEAR,[Fd]:i.LINEAR_MIPMAP_NEAREST,[sr]:i.LINEAR_MIPMAP_LINEAR},bt={[Gd]:i.NEVER,[Fu]:i.ALWAYS,[Vd]:i.LESS,[Uu]:i.LEQUAL,[Hd]:i.EQUAL,[ku]:i.GEQUAL,[Wd]:i.GREATER,[Xd]:i.NOTEQUAL};function Ft(k,P){let j=P.magFilter,H=P.minFilter;if(P.type===Bn&&P.format!==zi&&P.format!==Xi&&t.has("OES_texture_float_linear")===!1&&((j!==ln||H!==ln&&H!==xc)&&Fi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=ln,H=H!==ln&&H!==zn&&P.mipmaps.length>0?xc:ln),i.texParameteri(k,i.TEXTURE_WRAP_S,ot[P.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,ot[P.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,ot[P.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,Lt[j]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,Lt[H]),P.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,bt[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===ln||P.minFilter!==Cu&&P.minFilter!==sr||P.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(k,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function ee(k,P){let j=!1;k.__webglInit===void 0&&(k.__webglInit=!0,P.addEventListener("dispose",R),A(P));let H=P.source,Y=f.get(H);Y===void 0&&(Y={},f.set(H,Y));let lt=W(P);if(lt!==k.__cacheKey){Y[lt]===void 0&&(Y[lt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,j=!0),Y[lt].usedTimes++;let ft=Y[k.__cacheKey];ft!==void 0&&(Y[k.__cacheKey].usedTimes--,ft.usedTimes===0&&F(P)),k.__cacheKey=lt,k.__webglTexture=Y[lt].texture}return j}function ct(k,P,j){return Math.floor(Math.floor(k/j)/P)}function _t(k,P,j,H){let lt=k.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,P.width,P.height,j,H,P.data);else{lt.sort((At,G)=>At.start-G.start);let ft=0;for(let At=1;At<lt.length;At++){let G=lt[ft],tt=lt[At],ut=G.start+G.count,vt=ct(tt.start,P.width,4),St=ct(G.start,P.width,4);tt.start<=ut+1&&vt===St&&ct(tt.start+tt.count-1,P.width,4)===vt?G.count=Math.max(G.count,tt.start+tt.count-G.start):(++ft,lt[ft]=tt)}lt.length=ft+1;let K=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),gt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,P.width);for(let At=0,G=lt.length;At<G;At++){let tt=lt[At],ut=Math.floor(tt.start/4),vt=Math.ceil(tt.count/4),St=ut%P.width,Rt=Math.floor(ut/P.width),te=vt,xt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,St),e.pixelStorei(i.UNPACK_SKIP_ROWS,Rt),e.texSubImage2D(i.TEXTURE_2D,0,St,Rt,te,xt,j,H,P.data)}k.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt)}}function yt(k,P,j){let H=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(H=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(H=i.TEXTURE_3D);let Y=ee(k,P),lt=P.source;e.bindTexture(H,k.__webglTexture,i.TEXTURE0+j);let ft=n.get(lt);if(lt.version!==ft.__version||Y===!0){if(e.activeTexture(i.TEXTURE0+j),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let xt=Ae.getPrimaries(Ae.workingColorSpace),Qt=P.colorSpace===ii?null:Ae.getPrimaries(P.colorSpace),Ht=P.colorSpace===ii||xt===Qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}e.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment);let Q=M(P.image,!1,s.maxTextureSize);Q=Ot(P,Q);let gt=r.convert(P.format,P.colorSpace),At=r.convert(P.type),G=v(P.internalFormat,gt,At,P.normalized,P.colorSpace,P.isVideoTexture);Ft(H,P);let tt,ut=P.mipmaps,vt=P.isVideoTexture!==!0,St=ft.__version===void 0||Y===!0,Rt=lt.dataReady,te=T(P,Q);if(P.isDepthTexture)G=g(P.format===Xi,P.type),St&&(vt?e.texStorage2D(i.TEXTURE_2D,1,G,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,G,Q.width,Q.height,0,gt,At,null));else if(P.isDataTexture)if(ut.length>0){vt&&St&&e.texStorage2D(i.TEXTURE_2D,te,G,ut[0].width,ut[0].height);for(let xt=0,Qt=ut.length;xt<Qt;xt++)tt=ut[xt],vt?Rt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,tt.width,tt.height,gt,At,tt.data):e.texImage2D(i.TEXTURE_2D,xt,G,tt.width,tt.height,0,gt,At,tt.data);P.generateMipmaps=!1}else vt?(St&&e.texStorage2D(i.TEXTURE_2D,te,G,Q.width,Q.height),Rt&&_t(P,Q,gt,At)):e.texImage2D(i.TEXTURE_2D,0,G,Q.width,Q.height,0,gt,At,Q.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){vt&&St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,G,ut[0].width,ut[0].height,Q.depth);for(let xt=0,Qt=ut.length;xt<Qt;xt++)if(tt=ut[xt],P.format!==Ei)if(gt!==null)if(vt){if(Rt)if(P.layerUpdates.size>0){let Ht=Xu(tt.width,tt.height,P.format,P.type);for(let Pt of P.layerUpdates){let fe=tt.data.subarray(Pt*Ht/tt.data.BYTES_PER_ELEMENT,(Pt+1)*Ht/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,Pt,tt.width,tt.height,1,gt,fe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,tt.width,tt.height,Q.depth,gt,tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xt,G,tt.width,tt.height,Q.depth,0,tt.data,0,0);else ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else vt?Rt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,tt.width,tt.height,Q.depth,gt,At,tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,xt,G,tt.width,tt.height,Q.depth,0,gt,At,tt.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{vt&&St&&e.texStorage2D(i.TEXTURE_2D,te,G,ut[0].width,ut[0].height);for(let xt=0,Qt=ut.length;xt<Qt;xt++)tt=ut[xt],P.format!==Ei?gt!==null?vt?Rt&&e.compressedTexSubImage2D(i.TEXTURE_2D,xt,0,0,tt.width,tt.height,gt,tt.data):e.compressedTexImage2D(i.TEXTURE_2D,xt,G,tt.width,tt.height,0,tt.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?Rt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,tt.width,tt.height,gt,At,tt.data):e.texImage2D(i.TEXTURE_2D,xt,G,tt.width,tt.height,0,gt,At,tt.data)}else if(P.isDataArrayTexture)if(vt){if(St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,G,Q.width,Q.height,Q.depth),Rt)if(P.layerUpdates.size>0){let xt=Xu(Q.width,Q.height,P.format,P.type);for(let Qt of P.layerUpdates){let Ht=Q.data.subarray(Qt*xt/Q.data.BYTES_PER_ELEMENT,(Qt+1)*xt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Qt,Q.width,Q.height,1,gt,At,Ht)}P.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,gt,At,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,G,Q.width,Q.height,Q.depth,0,gt,At,Q.data);else if(P.isData3DTexture)vt?(St&&e.texStorage3D(i.TEXTURE_3D,te,G,Q.width,Q.height,Q.depth),Rt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,gt,At,Q.data)):e.texImage3D(i.TEXTURE_3D,0,G,Q.width,Q.height,Q.depth,0,gt,At,Q.data);else if(P.isFramebufferTexture){if(St)if(vt)e.texStorage2D(i.TEXTURE_2D,te,G,Q.width,Q.height);else{let xt=Q.width,Qt=Q.height;for(let Ht=0;Ht<te;Ht++)e.texImage2D(i.TEXTURE_2D,Ht,G,xt,Qt,0,gt,At,null),xt>>=1,Qt>>=1}}else if(P.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let xt=i.canvas;if(xt.getAttribute("content")!=="drawable"&&xt.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==xt){xt.appendChild(Q),h.add(P),xt.onpaint=fe=>{let Qe=fe.changedElements;for(let Cn of h)Qe.includes(Cn.image)&&(Cn.needsUpdate=!0)},xt.requestPaint();return}let Qt;try{Qt=xt.getElementImageDefaultSize(Q)}catch(fe){if(fe.name!=="InvalidStateError")throw fe;xt.requestPaint();return}let Ht=Math.ceil(Qt.width),Pt=Math.ceil(Qt.height);if(Ht===0||Pt===0)return;(St||k.__width!==Ht||k.__height!==Pt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ht,Pt,0,i.RGBA,i.UNSIGNED_BYTE,null),k.__width=Ht,k.__height=Pt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Ht,height:Pt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ut.length>0){if(vt&&St){let xt=re(ut[0]);e.texStorage2D(i.TEXTURE_2D,te,G,xt.width,xt.height)}for(let xt=0,Qt=ut.length;xt<Qt;xt++)tt=ut[xt],vt?Rt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,gt,At,tt):e.texImage2D(i.TEXTURE_2D,xt,G,gt,At,tt);P.generateMipmaps=!1}else if(vt){if(St){let xt=re(Q);e.texStorage2D(i.TEXTURE_2D,te,G,xt.width,xt.height)}Rt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,At,Q)}else e.texImage2D(i.TEXTURE_2D,0,G,gt,At,Q);b(P)&&P.mipmapsAutoUpdate===!0&&_(H),ft.__version=lt.version,P.onUpdate&&P.onUpdate(P)}k.__version=P.version}function Z(k,P,j){if(P.image.length!==6)return;let H=ee(k,P),Y=P.source;e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+j);let lt=n.get(Y);if(Y.version!==lt.__version||H===!0){e.activeTexture(i.TEXTURE0+j);let ft=Ae.getPrimaries(Ae.workingColorSpace),K=P.colorSpace===ii?null:Ae.getPrimaries(P.colorSpace),Q=P.colorSpace===ii||ft===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let gt=P.isCompressedTexture||P.image[0].isCompressedTexture,At=P.image[0]&&P.image[0].isDataTexture,G=[];for(let Pt=0;Pt<6;Pt++)!gt&&!At?G[Pt]=M(P.image[Pt],!0,s.maxCubemapSize):G[Pt]=At?P.image[Pt].image:P.image[Pt],G[Pt]=Ot(P,G[Pt]);let tt=G[0],ut=r.convert(P.format,P.colorSpace),vt=r.convert(P.type),St=v(P.internalFormat,ut,vt,P.normalized,P.colorSpace),Rt=P.isVideoTexture!==!0,te=lt.__version===void 0||H===!0,xt=Y.dataReady,Qt=T(P,tt);Ft(i.TEXTURE_CUBE_MAP,P);let Ht;if(P.isDepthTexture){if(St=g(P.format===Xi,P.type),te)if(Rt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,St,tt.width,tt.height);else for(let Pt=0;Pt<6;Pt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,St,tt.width,tt.height,0,ut,vt,null)}else if(gt){Rt&&te&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Qt,St,tt.width,tt.height);for(let Pt=0;Pt<6;Pt++){Ht=G[Pt].mipmaps;for(let fe=0;fe<Ht.length;fe++){let Qe=Ht[fe];P.format!==Ei?ut!==null?Rt?xt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,fe,0,0,Qe.width,Qe.height,ut,Qe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,fe,St,Qe.width,Qe.height,0,Qe.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,fe,0,0,Qe.width,Qe.height,ut,vt,Qe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,fe,St,Qe.width,Qe.height,0,ut,vt,Qe.data)}}}else{if(Ht=P.mipmaps,Rt&&te){Ht.length>0&&Qt++;let Pt=re(G[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Qt,St,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(At){Rt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,G[Pt].width,G[Pt].height,ut,vt,G[Pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,St,G[Pt].width,G[Pt].height,0,ut,vt,G[Pt].data);for(let fe=0;fe<Ht.length;fe++){let Cn=Ht[fe].image[Pt].image;Rt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,fe+1,0,0,Cn.width,Cn.height,ut,vt,Cn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,fe+1,St,Cn.width,Cn.height,0,ut,vt,Cn.data)}}else{Rt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,ut,vt,G[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,St,ut,vt,G[Pt]);for(let fe=0;fe<Ht.length;fe++){let Qe=Ht[fe];Rt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,fe+1,0,0,ut,vt,Qe.image[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,fe+1,St,ut,vt,Qe.image[Pt])}}}b(P)&&P.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),lt.__version=Y.version,P.onUpdate&&P.onUpdate(P)}k.__version=P.version}function wt(k,P,j,H,Y,lt){let ft=r.convert(j.format,j.colorSpace),K=r.convert(j.type),Q=v(j.internalFormat,ft,K,j.normalized,j.colorSpace),gt=n.get(P),At=n.get(j);if(At.__renderTarget=P,!gt.__hasExternalTextures){let G=Math.max(1,P.width>>lt),tt=Math.max(1,P.height>>lt);Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?e.texImage3D(Y,lt,Q,G,tt,P.depth,0,ft,K,null):e.texImage2D(Y,lt,Q,G,tt,0,ft,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,k),Mt(P)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,H,Y,At.__webglTexture,0,we(P)):(Y===i.TEXTURE_2D||Y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,H,Y,At.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(k,P,j){if(i.bindRenderbuffer(i.RENDERBUFFER,k),P.depthBuffer){let H=P.depthTexture,Y=H&&H.isDepthTexture?H.type:null,lt=g(P.stencilBuffer,Y),ft=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Mt(P)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(P),lt,P.width,P.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(P),lt,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,lt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,k)}else{let H=P.textures;for(let Y=0;Y<H.length;Y++){let lt=H[Y],ft=r.convert(lt.format,lt.colorSpace),K=r.convert(lt.type),Q=v(lt.internalFormat,ft,K,lt.normalized,lt.colorSpace);Mt(P)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(P),Q,P.width,P.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(P),Q,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,Q,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Nt(k,P,j){let H=P.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,k),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Y=n.get(P.depthTexture);Y.__renderTarget=P;let lt=H?P.depthTexture.image[0]:P.depthTexture.image;(!Y.__webglTexture||lt.width!==P.width||lt.height!==P.height)&&(lt.width=P.width,lt.height=P.height,P.depthTexture.needsUpdate=!0),H?at(P.depthTexture,0):it(P.depthTexture,0);let ft=Y.__webglTexture,K=we(P),Q=H?i.TEXTURE_CUBE_MAP_POSITIVE_X+j:i.TEXTURE_2D,gt=P.depthTexture.format===Xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(P.depthTexture.format===zi)Mt(P)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,Q,ft,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,gt,Q,ft,0);else if(P.depthTexture.format===Xi)Mt(P)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,Q,ft,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,gt,Q,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Yt(k){let P=n.get(k),j=k.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==k.depthTexture){let H=k.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),H){let Y=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,H.removeEventListener("dispose",Y)};H.addEventListener("dispose",Y),P.__depthDisposeCallback=Y}P.__boundDepthTexture=H}if(k.depthTexture&&!P.__autoAllocateDepthBuffer)if(j)for(let H=0;H<6;H++)Nt(P.__webglFramebuffer[H],k,H);else k.texture.mipmaps.length>0?Nt(P.__webglFramebuffer[0],k,0):Nt(P.__webglFramebuffer,k,0);else if(j){P.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[H]),P.__webglDepthbuffer[H]===void 0)P.__webglDepthbuffer[H]=i.createRenderbuffer(),Gt(P.__webglDepthbuffer[H],k,!1);else{let Y=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=P.__webglDepthbuffer[H];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,lt)}}else if(k.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),Gt(P.__webglDepthbuffer,k,!1);else{let Y=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(k,P,j){let H=n.get(k);P!==void 0&&wt(H.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&Yt(k)}function xe(k){let P=k.texture,j=n.get(k),H=n.get(P);k.addEventListener("dispose",C),A(k);let Y=k.textures,lt=k.isWebGLCubeRenderTarget===!0,ft=Y.length>1;if(ft||(H.__webglTexture===void 0&&(H.__webglTexture=i.createTexture()),H.__version=P.version,o.memory.textures++),lt){j.__webglFramebuffer=[];for(let K=0;K<6;K++)if(P.mipmaps.length>0){j.__webglFramebuffer[K]=[];for(let Q=0;Q<P.mipmaps.length;Q++)j.__webglFramebuffer[K][Q]=i.createFramebuffer()}else j.__webglFramebuffer[K]=i.createFramebuffer()}else{if(P.mipmaps.length>0){j.__webglFramebuffer=[];for(let K=0;K<P.mipmaps.length;K++)j.__webglFramebuffer[K]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(ft)for(let K=0,Q=Y.length;K<Q;K++){let gt=n.get(Y[K]);gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture(),o.memory.textures++)}if(k.samples>0&&Mt(k)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let K=0;K<Y.length;K++){let Q=Y[K];j.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[K]);let gt=r.convert(Q.format,Q.colorSpace),At=r.convert(Q.type),G=v(Q.internalFormat,gt,At,Q.normalized,Q.colorSpace,k.isXRRenderTarget===!0),tt=we(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,G,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,j.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),Gt(j.__webglDepthRenderbuffer,k,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture),Ft(i.TEXTURE_CUBE_MAP,P);for(let K=0;K<6;K++)if(P.mipmaps.length>0)for(let Q=0;Q<P.mipmaps.length;Q++)wt(j.__webglFramebuffer[K][Q],k,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Q);else wt(j.__webglFramebuffer[K],k,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);b(P)?_(i.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let K=0,Q=Y.length;K<Q;K++){let gt=Y[K],At=n.get(gt),G=i.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(G=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(G,At.__webglTexture),Ft(G,gt),wt(j.__webglFramebuffer,k,gt,i.COLOR_ATTACHMENT0+K,G,0),b(gt)&&_(G)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(K=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,H.__webglTexture),Ft(K,P),P.mipmaps.length>0)for(let Q=0;Q<P.mipmaps.length;Q++)wt(j.__webglFramebuffer[Q],k,P,i.COLOR_ATTACHMENT0,K,Q);else wt(j.__webglFramebuffer,k,P,i.COLOR_ATTACHMENT0,K,0);b(P)?_(K):P.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}k.depthBuffer&&Yt(k)}function q(k){let P=k.textures;for(let j=0,H=P.length;j<H;j++){let Y=P[j];if(b(Y)&&Y.mipmapsAutoUpdate===!0){let lt=y(k),ft=n.get(Y).__webglTexture;e.bindTexture(lt,ft),_(lt),e.unbindTexture()}}}let jt=[];function ae(k){if(k.samples>0){if(Mt(k)===!1){let P=k.textures,j=k.width,H=k.height,Y=i.COLOR_BUFFER_BIT,lt=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=n.get(k),K=P.length>1;if(K)for(let gt=0;gt<P.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let gt=0;gt<P.length;gt++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(Y|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(Y|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ft.__webglColorRenderbuffer[gt]);let At=n.get(P[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,At,0)}i.blitFramebuffer(0,0,j,H,0,0,j,H,Y,i.NEAREST),a===!0&&(jt.length=0,jt.push(i.COLOR_ATTACHMENT0+gt),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&jt.push(lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,jt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let gt=0;gt<P.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,ft.__webglColorRenderbuffer[gt]);let At=n.get(P[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,At,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&a){let P=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function we(k){return Math.min(s.maxSamples,k.samples)}function Mt(k){let P=n.get(k);return k.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Xe(k){let P=o.render.frame;u.get(k)!==P&&(u.set(k,P),k.update())}function Ot(k,P){let j=k.colorSpace,H=k.format,Y=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||j!==No&&j!==ii&&(Ae.getTransfer(j)===ze?(H!==Ei||Y!==Hn)&&ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):he("WebGLTextures: Unsupported texture color space:",j)),P}function re(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=dt,this.resetTextureUnits=V,this.getTextureUnits=$,this.setTextureUnits=nt,this.setTexture2D=it,this.setTexture2DArray=pt,this.setTexture3D=mt,this.setTextureCube=at,this.rebindTextures=ge,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=Mt,this.dispose=N}function J_(i,t){function e(n,s=ii){let r,o=Ae.getTransfer(s);if(n===Hn)return i.UNSIGNED_BYTE;if(n===_c)return i.UNSIGNED_SHORT_4_4_4_4;if(n===yc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Iu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ru)return i.BYTE;if(n===Pu)return i.SHORT;if(n===jr)return i.UNSIGNED_SHORT;if(n===vc)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===dn)return i.HALF_FLOAT;if(n===Nu)return i.ALPHA;if(n===Du)return i.RGB;if(n===Ei)return i.RGBA;if(n===zi)return i.DEPTH_COMPONENT;if(n===Xi)return i.DEPTH_STENCIL;if(n===Mc)return i.RED;if(n===bc)return i.RED_INTEGER;if(n===Ds)return i.RG;if(n===Sc)return i.RG_INTEGER;if(n===Tc)return i.RGBA_INTEGER;if(n===ma||n===ga||n===xa||n===va)if(o===ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wc||n===Ac||n===Ec||n===Cc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rc||n===Pc||n===Ic||n===Lc||n===Nc||n===_a||n===Dc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rc||n===Pc)return o===ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ic)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Lc)return r.COMPRESSED_R11_EAC;if(n===Nc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===_a)return r.COMPRESSED_RG11_EAC;if(n===Dc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Uc||n===kc||n===Fc||n===zc||n===Oc||n===Bc||n===Gc||n===Vc||n===Hc||n===Wc||n===Xc||n===qc||n===Yc||n===Zc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Uc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Gc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jc||n===$c||n===jc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Jc)return o===ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qc||n===Kc||n===ya||n===th)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===th)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function K_(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Vu(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,b,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,_)):m.isMeshMatcapMaterial?(r(p,m),x(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),S(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&l(p,m)):m.isPointsMaterial?a(p,m,M,b):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===En&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===En&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let M=t.get(m),b=M.envMap,_=M.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(Q_.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Up),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function l(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function a(p,m,M,b){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=b*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,M){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===En&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,m){m.matcap&&(p.matcap.value=m.matcap)}function S(p,m){let M=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ty(i,t,e,n){let s={},r={};function o(M,b){let _=b.program;n.uniformBlockBinding(M,_,s[M.id])}function l(M,b){let _=s[M.id];_===void 0&&(x(M),_=a(M),s[M.id]=_,M.addEventListener("dispose",p));let y=b.program;n.updateUBOMapping(M,y);let v=t.render.frame;r[M.id]!==v&&(c(M),r[M.id]=v)}function a(M){let b=i.createBuffer(),_=M.__size,y=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,_,y),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(M){let b=s[M.id],_=M.uniforms,y=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let v=0,g=_.length;v<g;v++){let T=_[v];if(Array.isArray(T))for(let A=0,w=T.length;A<w;A++)u(T[A],v,A,y);else u(T,v,0,y)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,b,_,y){if(d(M,b,_,y)===!0){let v=M.__offset,g=M.value;if(Array.isArray(g)){let T=0;for(let A=0;A<g.length;A++){let w=g[A],R=S(w,!0);h(w,M.__data,T),T+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else h(g,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,M.__data)}}function h(M,b,_){typeof M=="number"||typeof M=="boolean"?b[_]=M:M.isMatrix3?(b[_]=M.elements[0],b[_+1]=M.elements[1],b[_+2]=M.elements[2],b[_+3]=0,b[_+4]=M.elements[3],b[_+5]=M.elements[4],b[_+6]=M.elements[5],b[_+7]=0,b[_+8]=M.elements[6],b[_+9]=M.elements[7],b[_+10]=M.elements[8],b[_+11]=0):ArrayBuffer.isView(M)?b.set(M.subarray(0,b.length-_),_):M.toArray(b,_)}function d(M,b,_,y){let v=M.value,g=b+"_"+_;if(Array.isArray(v)){y[g]===void 0&&(y[g]=[]);let T=y[g],A=!1;for(let w=0;w<v.length;w++)f(v[w],T,w)===!0&&(A=!0);return A}return f(v,y,g)}function f(M,b,_){if(b[_]===void 0)return typeof M=="number"||typeof M=="boolean"?b[_]=M:ArrayBuffer.isView(M)?b[_]=M.slice():b[_]=M.clone(),!0;{let y=b[_];if(typeof M=="number"||typeof M=="boolean"){if(y!==M)return b[_]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(y.equals(M)===!1)return y.copy(M),!0}}return!1}function x(M){let b=M.uniforms,_=0,y=16;for(let g=0,T=b.length;g<T;g++){let A=Array.isArray(b[g])?b[g]:[b[g]];for(let w=0,R=A.length;w<R;w++){let C=A[w],E=Array.isArray(C.value)?C.value:[C.value],L=Array.isArray(b[g])||Array.isArray(C.value),N=_;for(let F=0,O=E.length;F<O;F++){let U=E[F],V=S(U,L),$=_%y,nt=$%V.boundary,dt=$+nt;_+=nt,dt!==0&&y-dt<V.storage&&(_+=y-dt),F===0&&(N=_),_+=V.storage}let D=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new D((_-N)/Float32Array.BYTES_PER_ELEMENT),C.__offset=N}}let v=_%y;return v>0&&(_+=y-v),M.__size=_,M.__cache={},this}function S(M,b){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=16,_.storage=48):M.isMatrix4?(_.boundary=16,_.storage=64):M.isTexture?ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(_.boundary=16,_.storage=M.byteLength):ce("WebGLRenderer: Unsupported uniform value type.",M),b===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(M){let b=M.target;b.removeEventListener("dispose",p),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:l,dispose:m}}function ny(){return qi===null&&(qi=new zo(ey,16,16,Ds,dn),qi.name="DFG_LUT",qi.minFilter=zn,qi.magFilter=zn,qi.wrapS=ki,qi.wrapT=ki,qi.generateMipmaps=!1,qi.needsUpdate=!0),qi}var gg,xg,vg,_g,yg,Mg,bg,Sg,Tg,wg,Ag,Eg,Cg,Rg,Pg,Ig,Lg,Ng,Dg,Ug,kg,Fg,zg,Og,Bg,Gg,Vg,Hg,Wg,Xg,qg,Yg,Zg,Jg,$g,jg,Qg,Kg,t1,e1,n1,i1,s1,r1,o1,a1,l1,c1,h1,u1,f1,d1,p1,m1,g1,x1,v1,_1,y1,M1,b1,S1,T1,w1,A1,E1,C1,R1,P1,I1,L1,N1,D1,U1,k1,F1,z1,O1,B1,G1,V1,H1,W1,X1,q1,Y1,Z1,J1,$1,j1,Q1,K1,tx,ex,nx,ix,sx,rx,ox,ax,lx,cx,hx,ux,fx,dx,px,mx,gx,xx,vx,_x,yx,Mx,bx,Sx,Tx,wx,Ax,Ex,Cx,Rx,Px,Ix,Lx,Nx,Dx,Ux,kx,Fx,zx,Ox,Bx,Gx,Vx,Hx,Wx,Xx,qx,Yx,Zx,be,wa,sh,Jx,op,$x,Ju,kt,Yi,nh,Qx,Ap,ap,sv,rv,Ep,Cp,ov,av,lv,to,_v,Rp,Pp,Ip,Lp,Np,Dp,lp,cp,hp,up,fp,$u,ju,Qu,Yu,Kr,l_,c_,mp,d_,ih,__,M_,S_,w_,E_,P_,tf,ef,z_,V_,H_,W_,X_,Tp,Sa,Zu,$_,j_,nf,sf,Q_,Up,ey,qi,oh,en=Fe(()=>{qu();qu();gg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xg=`#ifdef USE_ALPHAHASH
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
#endif`,vg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_g=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bg=`#ifdef USE_AOMAP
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
#endif`,Sg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tg=`#ifdef USE_BATCHING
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
#endif`,wg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ag=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Eg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rg=`#ifdef USE_IRIDESCENCE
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
#endif`,Pg=`#ifdef USE_BUMPMAP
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
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Og=`#define PI 3.141592653589793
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
} // validated`,Bg=`vec3 transformedNormal = objectNormal;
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
#endif`,Gg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xg="gl_FragColor = linearToOutputTexel( gl_FragColor );",qg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yg=`#ifdef USE_ENVMAP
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
#endif`,Zg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jg=`#ifdef USE_ENVMAP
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
#endif`,$g=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jg=`#ifdef USE_ENVMAP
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
#endif`,Qg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,t1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,n1=`#ifdef USE_GRADIENTMAP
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
}`,i1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,s1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,o1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,a1=`#ifdef USE_ANISOTROPY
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
#endif`,l1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,c1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,h1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f1=`PhysicalMaterial material;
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
#endif`,d1=`uniform sampler2D dfgLUT;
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
}`,p1=`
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
#endif`,m1=`#if defined( RE_IndirectDiffuse )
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
#endif`,g1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,x1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,v1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,b1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,T1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,w1=`#if defined( USE_POINTS_UV )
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
#endif`,A1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,E1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R1=`#if defined( USE_MORPHCOLORS )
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
#endif`,P1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I1=`#ifdef USE_MORPHTARGETS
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
#endif`,L1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,D1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,U1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,z1=`#ifdef USE_NORMALMAP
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
#endif`,O1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,G1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,V1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,H1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,W1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,X1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,q1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Y1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Z1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,J1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,j1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tx=`float getShadowMask() {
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
}`,ex=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nx=`#ifdef USE_SKINNING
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
#endif`,ix=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sx=`#ifdef USE_SKINNING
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
#endif`,rx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ox=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ax=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cx=`#ifdef USE_TRANSMISSION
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
#endif`,hx=`#ifdef USE_TRANSMISSION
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
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,px=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gx=`uniform sampler2D t2D;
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
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vx=`uniform float backgroundBlurriness;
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
}`,_x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mx=`#include <common>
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
}`,bx=`#if DEPTH_PACKING == 3200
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
}`,Sx=`#define DISTANCE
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
}`,Tx=`#define DISTANCE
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
}`,wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ax=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ex=`uniform float scale;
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
}`,Cx=`uniform vec3 diffuse;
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
}`,Rx=`#include <common>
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
}`,Px=`uniform vec3 diffuse;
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
}`,Ix=`#define LAMBERT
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
}`,Lx=`#define LAMBERT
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
}`,Nx=`#define MATCAP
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
}`,Dx=`#define MATCAP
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
}`,Ux=`#define NORMAL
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
}`,kx=`#define NORMAL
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
}`,Fx=`#define PHONG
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
}`,zx=`#define PHONG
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
}`,Ox=`#define STANDARD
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
}`,Bx=`#define STANDARD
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
}`,Gx=`#define TOON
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
}`,Vx=`#define TOON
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
}`,Hx=`uniform float size;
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
}`,Wx=`uniform vec3 diffuse;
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
}`,Xx=`#include <common>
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
}`,qx=`uniform vec3 color;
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
}`,Yx=`uniform float rotation;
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
}`,Zx=`uniform vec3 diffuse;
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
}`,be={alphahash_fragment:gg,alphahash_pars_fragment:xg,alphamap_fragment:vg,alphamap_pars_fragment:_g,alphatest_fragment:yg,alphatest_pars_fragment:Mg,aomap_fragment:bg,aomap_pars_fragment:Sg,batching_pars_vertex:Tg,batching_vertex:wg,begin_vertex:Ag,beginnormal_vertex:Eg,bsdfs:Cg,iridescence_fragment:Rg,bumpmap_pars_fragment:Pg,clipping_planes_fragment:Ig,clipping_planes_pars_fragment:Lg,clipping_planes_pars_vertex:Ng,clipping_planes_vertex:Dg,color_fragment:Ug,color_pars_fragment:kg,color_pars_vertex:Fg,color_vertex:zg,common:Og,defaultnormal_vertex:Bg,displacementmap_pars_vertex:Gg,displacementmap_vertex:Vg,emissivemap_fragment:Hg,emissivemap_pars_fragment:Wg,colorspace_fragment:Xg,colorspace_pars_fragment:qg,envmap_fragment:Yg,envmap_common_pars_fragment:Zg,envmap_pars_fragment:Jg,envmap_pars_vertex:$g,envmap_physical_pars_fragment:a1,envmap_vertex:jg,fog_vertex:Qg,fog_pars_vertex:Kg,fog_fragment:t1,fog_pars_fragment:e1,gradientmap_pars_fragment:n1,lightmap_pars_fragment:i1,lights_lambert_fragment:s1,lights_lambert_pars_fragment:r1,lights_pars_begin:o1,lights_toon_fragment:l1,lights_toon_pars_fragment:c1,lights_phong_fragment:h1,lights_phong_pars_fragment:u1,lights_physical_fragment:f1,lights_physical_pars_fragment:d1,lights_fragment_begin:p1,lights_fragment_maps:m1,lights_fragment_end:g1,lightprobes_pars_fragment:x1,logdepthbuf_fragment:v1,logdepthbuf_pars_fragment:_1,logdepthbuf_pars_vertex:y1,logdepthbuf_vertex:M1,map_fragment:b1,map_pars_fragment:S1,map_particle_fragment:T1,map_particle_pars_fragment:w1,metalnessmap_fragment:A1,metalnessmap_pars_fragment:E1,morphinstance_vertex:C1,morphcolor_vertex:R1,morphnormal_vertex:P1,morphtarget_pars_vertex:I1,morphtarget_vertex:L1,normal_fragment_begin:N1,normal_fragment_maps:D1,normal_pars_fragment:U1,normal_pars_vertex:k1,normal_vertex:F1,normalmap_pars_fragment:z1,clearcoat_normal_fragment_begin:O1,clearcoat_normal_fragment_maps:B1,clearcoat_pars_fragment:G1,iridescence_pars_fragment:V1,opaque_fragment:H1,packing:W1,premultiplied_alpha_fragment:X1,project_vertex:q1,dithering_fragment:Y1,dithering_pars_fragment:Z1,roughnessmap_fragment:J1,roughnessmap_pars_fragment:$1,shadowmap_pars_fragment:j1,shadowmap_pars_vertex:Q1,shadowmap_vertex:K1,shadowmask_pars_fragment:tx,skinbase_vertex:ex,skinning_pars_vertex:nx,skinning_vertex:ix,skinnormal_vertex:sx,specularmap_fragment:rx,specularmap_pars_fragment:ox,tonemapping_fragment:ax,tonemapping_pars_fragment:lx,transmission_fragment:cx,transmission_pars_fragment:hx,uv_pars_fragment:ux,uv_pars_vertex:fx,uv_vertex:dx,worldpos_vertex:px,background_vert:mx,background_frag:gx,backgroundCube_vert:xx,backgroundCube_frag:vx,cube_vert:_x,cube_frag:yx,depth_vert:Mx,depth_frag:bx,distance_vert:Sx,distance_frag:Tx,equirect_vert:wx,equirect_frag:Ax,linedashed_vert:Ex,linedashed_frag:Cx,meshbasic_vert:Rx,meshbasic_frag:Px,meshlambert_vert:Ix,meshlambert_frag:Lx,meshmatcap_vert:Nx,meshmatcap_frag:Dx,meshnormal_vert:Ux,meshnormal_frag:kx,meshphong_vert:Fx,meshphong_frag:zx,meshphysical_vert:Ox,meshphysical_frag:Bx,meshtoon_vert:Gx,meshtoon_frag:Vx,points_vert:Hx,points_frag:Wx,shadow_vert:Xx,shadow_frag:qx,sprite_vert:Yx,sprite_frag:Zx},wa=class extends cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Bo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Nn(5,5,5),r=new ke({name:"CubemapFromEquirect",uniforms:or(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:ds});r.uniforms.tEquirect.value=e;let o=new Xt(s,r),l=e.minFilter;return e.minFilter===sr&&(e.minFilter=zn),new Zr(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},sh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Zr(1,10,null),this._boxMesh=new Xt(new Nn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ps||t.mapping===Ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=rp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};Jx=256,op=256,$x=512,Ju=class{constructor(t){this._cubeMapGenerator=new sh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(eh(6/r),16),Jx),l=Math.min(2*o,op),a=2/l,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-a*a/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=rh(o,!1,!1),n.texture.minFilter=zn);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=jx());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/l),d.sourceSize.value=l,d.radius.value=o>16?Math.ceil(4*u/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ps||t.mapping===Ns?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(eh(s),op),$x);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=rh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};kt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},Yi={basic:{uniforms:Un([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:Un([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Ut(0)},envMapIntensity:{value:1}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:Un([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:Un([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:Un([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:Un([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:Un([kt.points,kt.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:Un([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:Un([kt.common,kt.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:Un([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:Un([kt.sprite,kt.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distance:{uniforms:Un([kt.common,kt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distance_vert,fragmentShader:be.distance_frag},shadow:{uniforms:Un([kt.lights,kt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};Yi.physical={uniforms:Un([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new me},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};nh={r:0,b:0,g:0},Qx=new de,Ap=new me;Ap.set(-1,0,0,0,1,0,0,0,1);ap=256,sv=3,rv=20,Ep=256,Cp=16,ov=3,av=new B,lv=new Ut,to=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new sh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:l=av}=r,a=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=a.autoClear,d=a.autoClearColor,f=a.autoClearDepth,x=a.autoClearStencil,S=t.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,S===null&&(t.background=a.getClearColor(lv));let p=new Zr(n,s,u);return p.position.copy(l),p.update(a,t),a.autoClear=h,a.autoClearColor=d,a.autoClearDepth=f,a.autoClearStencil=x,t.background=S,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ap,eh(t))}_fromTexture(t,e){t.mapping===ps||t.mapping===Ns?this._setSize(t.image.length===0?ap:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=rh(t,!1,!1),n=Math.log2(t)-sv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=cv(),this._integrationMaterial=hv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Cp);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-ov)r.roughness.value=l,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let a=l>0?Math.log2(e)+.5*Math.log2(6/(Ep*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=a,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=uv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};_v={[aa]:"LINEAR_TONE_MAPPING",[la]:"REINHARD_TONE_MAPPING",[ca]:"CINEON_TONE_MAPPING",[ir]:"ACES_FILMIC_TONE_MAPPING",[ua]:"AGX_TONE_MAPPING",[fa]:"NEUTRAL_TONE_MAPPING",[ha]:"CUSTOM_TONE_MAPPING"};Rp=new In,Pp=new us(1,1),Ip=new Go(1),Lp=new Uo,Np=new Xl,Dp=new Bo,lp=[],cp=[],hp=new Float32Array(16),up=new Float32Array(9),fp=new Float32Array(4);$u=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Bv(e.type)}},ju=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=o_(e.type)}},Qu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Yu=/(\w+)(\])?(\[|\.)?/g;Kr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=t.getActiveUniform(e,o),a=t.getUniformLocation(e,l.name);a_(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let l=e[r],a=n[l.id];a.needsUpdate!==!1&&l.setValue(t,a.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};l_=37297,c_=0;mp=new me;d_={[aa]:"Linear",[la]:"Reinhard",[ca]:"Cineon",[ir]:"ACESFilmic",[ua]:"AgX",[fa]:"Neutral",[ha]:"Custom"};ih=new B;__=/^[ \t]*#include +<([\w\d./]+)>/gm;M_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;S_={[er]:"SHADOWMAP_TYPE_PCF",[Jr]:"SHADOWMAP_TYPE_VSM"};w_={[Ns]:"ENVMAP_MODE_REFRACTION"};E_={[gc]:"ENVMAP_BLENDING_MULTIPLY",[Ud]:"ENVMAP_BLENDING_MIX",[kd]:"ENVMAP_BLENDING_ADD"};P_=0,tf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ef(t),e.set(t,n)),n}},ef=class{constructor(t){this.id=P_++,this.code=t,this.usedTimes=0}};z_=0;V_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H_=`uniform sampler2D shadow_pass;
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
}`,W_=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],X_=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Tp=new de,Sa=new B,Zu=new B;$_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,j_=`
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

}`,nf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Vo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ke({vertexShader:$_,fragmentShader:j_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new On(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sf=class extends Oi{constructor(t,e){super();let n=this,s=null,r=1,o=null,l="local-floor",a=1,c=null,u=null,h=null,d=null,f=null,x=null,S=typeof XRWebGLBinding<"u",p=new nf,m={},M=e.getContextAttributes(),b=null,_=null,y=[],v=[],g=new ht,T=null,A=null,w=new Fn;w.viewport=new He;let R=new Fn;R.viewport=new He;let C=[w,R],E=new mc,L=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let it=y[W];return it===void 0&&(it=new zr,y[W]=it),it.getTargetRaySpace()},this.getControllerGrip=function(W){let it=y[W];return it===void 0&&(it=new zr,y[W]=it),it.getGripSpace()},this.getHand=function(W){let it=y[W];return it===void 0&&(it=new zr,y[W]=it),it.getHandSpace()};function D(W){let it=v.indexOf(W.inputSource);if(it===-1)return;let pt=y[it];pt!==void 0&&(pt.update(W.inputSource,W.frame,c||o),pt.dispatchEvent({type:W.type,data:W.inputSource}))}function F(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",O);for(let W=0;W<y.length;W++){let it=v[W];it!==null&&(v[W]=null,y[W].disconnect(it))}L=null,N=null,p.reset();for(let W in m)delete m[W];if(t.setRenderTarget(b),f=null,d=null,h=null,s=null,_=null,dt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(g.width,g.height,!1),A!==null){let W=A.camera;W.fov=A.fov,W.zoom=A.zoom,W.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){l=W,n.isPresenting===!0&&ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&S&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",F),s.addEventListener("inputsourceschange",O),M.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(g),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,mt=null,at=null;M.depth&&(at=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=M.stencil?Xi:zi,mt=M.stencil?rr:Ai);let ot={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(ot),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new cn(d.textureWidth,d.textureHeight,{format:Ei,type:Hn,depthTexture:new us(d.textureWidth,d.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let pt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new cn(f.framebufferWidth,f.framebufferHeight,{format:Ei,type:Hn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await s.requestReferenceSpace(l),dt.setContext(s),dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function O(W){for(let it=0;it<W.removed.length;it++){let pt=W.removed[it],mt=v.indexOf(pt);mt>=0&&(v[mt]=null,y[mt].disconnect(pt))}for(let it=0;it<W.added.length;it++){let pt=W.added[it],mt=v.indexOf(pt);if(mt===-1){for(let ot=0;ot<y.length;ot++)if(ot>=v.length){v.push(pt),mt=ot;break}else if(v[ot]===null){v[ot]=pt,mt=ot;break}if(mt===-1)break}let at=y[mt];at&&at.connect(pt)}}function U(W,it){it===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(it.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let it=W.near,pt=W.far;p.texture!==null&&(p.depthNear>0&&(it=p.depthNear),p.depthFar>0&&(pt=p.depthFar)),E.near=R.near=w.near=it,E.far=R.far=w.far=pt,(L!==E.near||N!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),L=E.near,N=E.far),E.layers.mask=W.layers.mask|6,w.layers.mask=E.layers.mask&-5,R.layers.mask=E.layers.mask&-3;let mt=W.parent,at=E.cameras;U(E,mt);for(let ot=0;ot<at.length;ot++)U(at[ot],mt);E.projectionMatrix.copy(w.projectionMatrix),E.projectionMatrixInverse.copy(w.projectionMatrixInverse),A===null&&W.isPerspectiveCamera&&(A={camera:W,fov:W.fov,zoom:W.zoom}),V(W,E,mt)};function V(W,it,pt){pt===null?W.matrix.copy(it.matrixWorld):(W.matrix.copy(pt.matrixWorld),W.matrix.invert(),W.matrix.multiply(it.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(it.projectionMatrix),W.projectionMatrixInverse.copy(it.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Vl*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&f===null))return a},this.setFoveation=function(W){a=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(E)},this.getCameraTexture=function(W){return m[W]};let $=null;function nt(W,it){if(u=it.getViewerPose(c||o),x=it,u!==null){let pt=u.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let mt=!1;pt.length!==E.cameras.length&&(E.cameras.length=0,mt=!0);for(let bt=0;bt<pt.length;bt++){let Ft=pt[bt],ee=null;if(f!==null)ee=f.getViewport(Ft);else{let _t=h.getViewSubImage(d,Ft);ee=_t.viewport,bt===0&&(t.setRenderTargetTextures(_,_t.colorTexture,_t.depthStencilTexture),t.setRenderTarget(_))}let ct=C[bt];ct===void 0&&(ct=new Fn,ct.layers.enable(bt),ct.viewport=new He,C[bt]=ct),ct.matrix.fromArray(Ft.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(Ft.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(ee.x,ee.y,ee.width,ee.height),bt===0&&(E.matrix.copy(ct.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),mt===!0&&E.cameras.push(ct)}let at=s.enabledFeatures;if(at&&at.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){h=n.getBinding();let bt=h.getDepthInformation(pt[0]);bt&&bt.isValid&&bt.texture&&p.init(bt,s.renderState)}if(at&&at.includes("camera-access")&&S){t.state.unbindTexture(),h=n.getBinding();for(let bt=0;bt<pt.length;bt++){let Ft=pt[bt].camera;if(Ft){let ee=m[Ft];ee||(ee=new Vo,m[Ft]=ee);let ct=h.getCameraImage(Ft);ee.sourceTexture=ct}}}}for(let pt=0;pt<y.length;pt++){let mt=v[pt],at=y[pt];mt!==null&&at!==void 0&&at.update(mt,it,c||o)}$&&$(W,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),x=null}let dt=new wp;dt.setAnimationLoop(nt),this.setAnimationLoop=function(W){$=W},this.dispose=function(){}}},Q_=new de,Up=new me;Up.set(-1,0,0,0,1,0,0,0,1);ey=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qi=null;oh=class{constructor(t={}){let{canvas:e=Yd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Hn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let S=f,p=new Set([Tc,Sc,bc]),m=new Set([Hn,Ai,jr,rr,_c,yc]),M=new Uint32Array(4),b=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,v=null,g=[],T=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,R=!1,C=null,E=null,L=null,N=null;this._outputColorSpace=yn;let D=0,F=0,O=null,U=-1,V=null,$=new He,nt=new He,dt=null,W=new Ut(0),it=0,pt=e.width,mt=e.height,at=1,ot=null,Lt=null,bt=new He(0,0,pt,mt),Ft=new He(0,0,pt,mt),ee=!1,ct=new Es,_t=new ql,yt=!1,Z=!1,wt=new de,Gt=new B,Nt=new He,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function xe(){return O===null?at:1}let q=n;function jt(I,X){return e.getContext(I,X)}let ae,we,Mt,Xe,Ot,re,k,P,j,H,Y,lt,ft,K,Q,gt,At,G,tt,ut,vt,St,Rt;try{let I={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Qt,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),q===null){let X="webgl2";if(q=jt(X,I),q===null)throw jt(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(I){throw e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),he("WebGLRenderer: "+I.message),I}function te(){ae=new dv(q),ae.init(),vt=new J_(q,ae),we=new nv(q,ae,t,vt),Mt=new Y_(q,ae),we.reversedDepthBuffer&&d&&Mt.buffers.depth.setReversed(!0),E=q.createFramebuffer(),L=q.createFramebuffer(),N=q.createFramebuffer(),Xe=new gv(q),Ot=new N_,re=new Z_(q,ae,Mt,Ot,we,vt,Xe),k=new fv(w),P=new mg(q),St=new tv(q,P),j=new pv(q,P,Xe,St),H=new vv(q,j,P,St,Xe),G=new xv(q,we,re),Q=new iv(Ot),Y=new L_(w,k,ae,we,St,Q),lt=new K_(w,Ot),ft=new U_,K=new G_(ae),At=new Kx(w,k,Mt,H,x,a),gt=new q_(w,H,we),Rt=new ty(q,Xe,we,Mt),tt=new ev(q,ae,Xe),ut=new mv(q,ae,Xe),Xe.programs=Y.programs,w.capabilities=we,w.extensions=ae,w.properties=Ot,w.renderLists=ft,w.shadowMap=gt,w.state=Mt,w.info=Xe}S!==Hn&&(A=new yv(S,e.width,e.height,l,s,r));let xt=new sf(w,q);this.xr=xt,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let I=ae.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=ae.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(I){I===void 0||I===at||(at=I,this.setSize(pt,mt,!1))},this.getSize=function(I){return I.set(pt,mt)},this.setSize=function(I,X,st=!0){if(xt.isPresenting){ce("WebGLRenderer: Can't change size while VR device is presenting.");return}pt=I,mt=X,e.width=Math.floor(I*at),e.height=Math.floor(X*at),st===!0&&(e.style.width=I+"px",e.style.height=X+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,I,X)},this.getDrawingBufferSize=function(I){return I.set(pt*at,mt*at).floor()},this.setDrawingBufferSize=function(I,X,st){pt=I,mt=X,at=st,e.width=Math.floor(I*st),e.height=Math.floor(X*st),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,I,X)},this.setEffects=function(I){if(S===Hn){he("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let X=0;X<I.length;X++)if(I[X].isOutputPass===!0){ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy($)},this.getViewport=function(I){return I.copy(bt)},this.setViewport=function(I,X,st,J){I.isVector4?bt.set(I.x,I.y,I.z,I.w):bt.set(I,X,st,J),Mt.viewport($.copy(bt).multiplyScalar(xe()).round())},this.getScissor=function(I){return I.copy(Ft)},this.setScissor=function(I,X,st,J){I.isVector4?Ft.set(I.x,I.y,I.z,I.w):Ft.set(I,X,st,J),Mt.scissor(nt.copy(Ft).multiplyScalar(xe()).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(I){Mt.setScissorTest(ee=I)},this.setOpaqueSort=function(I){ot=I},this.setTransparentSort=function(I){Lt=I},this.getClearColor=function(I){return I.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(I=!0,X=!0,st=!0){let J=0;if(I){let et=!1;if(O!==null){let Et=O.texture.format;et=p.has(Et)}if(et){let Et=O.texture.type,Bt=m.has(Et),Tt=At.getClearColor(),It=At.getClearAlpha(),Jt=Tt.r,le=Tt.g,_e=Tt.b;Bt?(M[0]=Jt,M[1]=le,M[2]=_e,M[3]=It,q.clearBufferuiv(q.COLOR,0,M)):(b[0]=Jt,b[1]=le,b[2]=_e,b[3]=It,q.clearBufferiv(q.COLOR,0,b))}else J|=q.COLOR_BUFFER_BIT}X&&(J|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&(J|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&q.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),C=I},this.dispose=function(){e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),A!==null&&A.dispose(),At.dispose(),ft.dispose(),K.dispose(),re.dispose(),Ot.dispose(),k.dispose(),H.dispose(),j.dispose(),St.dispose(),Rt.dispose(),Y.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",pr),xt.removeEventListener("sessionend",Pi),Ii.stop()};function Qt(I){I.preventDefault(),Ou("WebGLRenderer: Context Lost."),R=!0}function Ht(){Ou("WebGLRenderer: Context Restored."),R=!1;let I=Xe.autoReset,X=gt.enabled,st=gt.autoUpdate,J=gt.needsUpdate,et=gt.type;te(),Xe.autoReset=I,gt.enabled=X,gt.autoUpdate=st,gt.needsUpdate=J,gt.type=et}function Pt(I){he("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function fe(I){let X=I.target;X.removeEventListener("dispose",fe),Qe(X)}function Qe(I){Cn(I),Ot.remove(I)}function Cn(I){let X=Ot.get(I).programs;X!==void 0&&(X.forEach(function(st){Y.releaseProgram(st)}),(I.isShaderMaterial||I.isNodeMaterial)&&Y.releaseShaderCache(I))}this.renderBufferDirect=function(I,X,st,J,et,Et){X===null&&(X=Yt);let Bt=et.isMesh&&et.matrixWorld.determinantAffine()<0,Tt=Ws(I,X,st,J,et);Mt.setMaterial(J,Bt);let It=st.index,Jt=1;if(J.wireframe===!0){if(It=j.getWireframeAttribute(st),It===void 0)return;Jt=2}let le=st.drawRange,_e=st.attributes.position,Wt=le.start*Jt,ye=(le.start+le.count)*Jt;Et!==null&&(Wt=Math.max(Wt,Et.start*Jt),ye=Math.min(ye,(Et.start+Et.count)*Jt)),It!==null?(Wt=Math.max(Wt,0),ye=Math.min(ye,It.count)):_e!=null&&(Wt=Math.max(Wt,0),ye=Math.min(ye,_e.count));let sn=ye-Wt;if(sn<0||sn===1/0)return;St.setup(et,J,Tt,st,It);let Ve,Ge=tt;if(It!==null&&(Ve=P.get(It),Ge=ut,Ge.setIndex(Ve)),et.isMesh)J.wireframe===!0?(Mt.setLineWidth(J.wireframeLinewidth*xe()),Ge.setMode(q.LINES)):Ge.setMode(q.TRIANGLES);else if(et.isLine){let _n=J.linewidth;_n===void 0&&(_n=1),Mt.setLineWidth(_n*xe()),et.isLineSegments?Ge.setMode(q.LINES):et.isLineLoop?Ge.setMode(q.LINE_LOOP):Ge.setMode(q.LINE_STRIP)}else et.isPoints?Ge.setMode(q.POINTS):et.isSprite&&Ge.setMode(q.TRIANGLES);if(et.isBatchedMesh)if(ae.get("WEBGL_multi_draw"))Ge.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let _n=et._multiDrawStarts,Vt=et._multiDrawCounts,pn=et._multiDrawCount,De=It?P.get(It).bytesPerElement:1,ns=Ot.get(J).currentProgram.getUniforms();for(let mn=0;mn<pn;mn++)ns.setValue(q,"_gl_DrawID",mn),Ge.render(_n[mn]/De,Vt[mn])}else if(et.isInstancedMesh)Ge.renderInstances(Wt,sn,et.count);else if(st.isInstancedBufferGeometry){let _n=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Vt=Math.min(st.instanceCount,_n);Ge.renderInstances(Wt,sn,Vt)}else Ge.render(Wt,sn)};function xo(I,X,st,J){C!==null&&I.isNodeMaterial&&C.setObject(J,I),yt===!0&&Q.setState(I,st,!1),I.transparent===!0&&I.side===Le&&I.forceSinglePass===!1?(I.side=En,I.needsUpdate=!0,Li(I,X,J),I.side=Ls,I.needsUpdate=!0,Li(I,X,J),I.side=Le):Li(I,X,J)}this.compile=function(I,X,st=null){st===null&&(st=I),C!==null&&C.renderStart(I,X,st),v=K.get(st),v.init(X),T.push(v),st.traverseVisible(function(et){et.isLight&&et.layers.test(X.layers)&&(v.pushLight(et),et.castShadow&&v.pushShadow(et))}),I!==st&&I.traverseVisible(function(et){et.isLight&&et.layers.test(X.layers)&&(v.pushLight(et),et.castShadow&&v.pushShadow(et))}),v.setupLights(),C!==null&&C.updateLights(v.state.lightsArray),Z=this.localClippingEnabled,yt=Q.init(this.clippingPlanes,Z),yt===!0&&Q.setGlobalState(this.clippingPlanes,X),C!==null&&gt.render(v.state.shadowsArray,st,X);let J=new Set;return I.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let Et=et.material;if(Et)if(Array.isArray(Et))for(let Bt=0;Bt<Et.length;Bt++){let Tt=Et[Bt];xo(Tt,st,X,et),J.add(Tt)}else xo(Et,st,X,et),J.add(Et)}),v=T.pop(),C!==null&&C.renderEnd(),J},this.compileAsync=function(I,X,st=null){let J=this.compile(I,X,st);return new Promise(et=>{function Et(){if(J.forEach(function(Bt){let It=Ot.get(Bt).currentProgram;(It===void 0||It.isReady())&&J.delete(Bt)}),J.size===0){et(I);return}setTimeout(Et,10)}ae.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let Ri=null;function qn(I){Ri&&Ri(I)}function pr(){Ii.stop()}function Pi(){Ii.start()}let Ii=new wp;Ii.setAnimationLoop(qn),typeof self<"u"&&Ii.setContext(self),this.setAnimationLoop=function(I){Ri=I,xt.setAnimationLoop(I),I===null?Ii.stop():Ii.start()},xt.addEventListener("sessionstart",pr),xt.addEventListener("sessionend",Pi),this.render=function(I,X){if(X!==void 0&&X.isCamera!==!0){he("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;C!==null&&C.renderStart(I,X);let st=xt.enabled===!0&&xt.isPresenting===!0,J=A!==null&&(O===null||st)&&A.begin(w,O);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(X),X=xt.getCamera()),I.isScene===!0&&I.onBeforeRender(w,I,X,O),v=K.get(I,T.length),v.init(X),v.state.textureUnits=re.getTextureUnits(),T.push(v),wt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?_t.setFromArrayCamera(X):ct.setFromProjectionMatrix(wt,di,X.reversedDepth),Z=this.localClippingEnabled,yt=Q.init(this.clippingPlanes,Z),y=ft.get(I,g.length),y.init(),g.push(y),this.info.render.frame++,xt.enabled===!0&&xt.isPresenting===!0){let Bt=w.xr.getDepthSensingMesh();Bt!==null&&vo(Bt,X,-1/0,w.sortObjects)}vo(I,X,0,w.sortObjects),y.finish(),C!==null&&C.updateLights(v.state.lightsArray),w.sortObjects===!0&&y.sort(ot,Lt),ge=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,ge&&At.addToRenderList(y,I),this.info.autoReset===!0&&this.info.reset(),yt===!0&&Q.beginShadows();let et=v.state.shadowsArray;if(gt.render(et,I,X),yt===!0&&Q.endShadows(),(J&&A.hasRenderPass())===!1){let Bt=y.opaque,Tt=y.transmissive;if(v.setupLights(),X.isArrayCamera){let It=X.cameras;if(Tt.length>0)for(let Jt=0,le=It.length;Jt<le;Jt++){let _e=It[Jt];Xa(Bt,Tt,I,_e)}ge&&At.render(I);for(let Jt=0,le=It.length;Jt<le;Jt++){let _e=It[Jt];Tn(y,I,_e,_e.viewport)}}else Tt.length>0&&Xa(Bt,Tt,I,X),ge&&At.render(I),Tn(y,I,X)}O!==null&&F===0&&(re.updateMultisampleRenderTarget(O),re.updateRenderTargetMipmap(O)),J&&A.end(w),I.isScene===!0&&I.onAfterRender(w,I,X),St.resetDefaultState(),U=-1,V=null,T.pop(),T.length>0?(v=T[T.length-1],re.setTextureUnits(v.state.textureUnits),yt===!0&&Q.setGlobalState(w.clippingPlanes,v.state.camera)):v=null,g.pop(),g.length>0?y=g[g.length-1]:y=null,C!==null&&C.renderEnd()};function vo(I,X,st,J){if(I.visible===!1)return;if(I.layers.test(X.layers)){if(I.isGroup)st=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(X);else if(I.isLight)v.pushLight(I),I.castShadow&&v.pushShadow(I);else if(I.isSprite){let Bt=X.isArrayCamera?_t:ct;if(!I.frustumCulled||I.intersectsFrustum(Bt)){J&&Nt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(wt);let Tt=H.update(I),It=I.material;It.visible&&y.push(I,Tt,It,st,Nt.z,null,X)}}else if(I.isMesh||I.isLine||I.isPoints){let Bt=X.isArrayCamera?_t:ct;if(!I.frustumCulled||I.intersectsFrustum(Bt)){let Tt=H.update(I),It=I.material;if(J&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Nt.copy(I.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Nt.copy(Tt.boundingSphere.center)),Nt.applyMatrix4(I.matrixWorld).applyMatrix4(wt)),Array.isArray(It)){let Jt=Tt.groups;for(let le=0,_e=Jt.length;le<_e;le++){let Wt=Jt[le],ye=It[Wt.materialIndex];ye&&ye.visible&&y.push(I,Tt,ye,st,Nt.z,Wt,X)}}else It.visible&&y.push(I,Tt,It,st,Nt.z,null,X)}}}let Et=I.children;for(let Bt=0,Tt=Et.length;Bt<Tt;Bt++)vo(Et[Bt],X,st,J)}function Tn(I,X,st,J){let{opaque:et,transmissive:Et,transparent:Bt}=I;v.setupLightsView(st),yt===!0&&Q.setGlobalState(w.clippingPlanes,st),J&&Mt.viewport($.copy(J)),et.length>0&&Hs(et,X,st),Et.length>0&&Hs(Et,X,st),Bt.length>0&&Hs(Bt,X,st),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Xa(I,X,st,J){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[J.id]===void 0){let Wt=ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[J.id]=new cn(1,1,{generateMipmaps:!0,type:Wt?dn:Hn,minFilter:sr,samples:Math.max(4,we.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ae.workingColorSpace})}let Et=v.state.transmissionRenderTarget[J.id],Bt=J.viewport||$;Et.setSize(Bt.z*w.transmissionResolutionScale,Bt.w*w.transmissionResolutionScale);let Tt=w.getRenderTarget(),It=w.getActiveCubeFace(),Jt=w.getActiveMipmapLevel();w.setRenderTarget(Et),w.getClearColor(W),it=w.getClearAlpha(),it<1&&w.setClearColor(16777215,.5),w.clear(),ge&&At.render(st);let le=w.toneMapping;w.toneMapping=Wi;let _e=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),v.setupLightsView(J),yt===!0&&Q.setGlobalState(w.clippingPlanes,J),Hs(I,st,J),re.updateMultisampleRenderTarget(Et),re.updateRenderTargetMipmap(Et),ae.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let ye=0,sn=X.length;ye<sn;ye++){let Ve=X[ye],{object:Ge,geometry:_n,material:Vt,group:pn}=Ve;if(Vt.side===Le&&Ge.layers.test(J.layers)){let De=Vt.side;Vt.side=En,Vt.needsUpdate=!0,_o(Ge,st,J,_n,Vt,pn),Vt.side=De,Vt.needsUpdate=!0,Wt=!0}}Wt===!0&&(re.updateMultisampleRenderTarget(Et),re.updateRenderTargetMipmap(Et))}w.setRenderTarget(Tt,It,Jt),w.setClearColor(W,it),_e!==void 0&&(J.viewport=_e),w.toneMapping=le}function Hs(I,X,st){let J=X.isScene===!0?X.overrideMaterial:null;for(let et=0,Et=I.length;et<Et;et++){let Bt=I[et],{object:Tt,geometry:It,group:Jt}=Bt,le=Bt.material;le.allowOverride===!0&&J!==null&&(le=J),Tt.layers.test(st.layers)&&_o(Tt,X,st,It,le,Jt)}}function _o(I,X,st,J,et,Et){C!==null&&et.isNodeMaterial&&C.setObject(I,et),I.onBeforeRender(w,X,st,J,et,Et),I.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),et.onBeforeRender(w,X,st,J,I,Et),et.transparent===!0&&et.side===Le&&et.forceSinglePass===!1?(et.side=En,et.needsUpdate=!0,w.renderBufferDirect(st,X,J,et,I,Et),et.side=Ls,et.needsUpdate=!0,w.renderBufferDirect(st,X,J,et,I,Et),et.side=Le):w.renderBufferDirect(st,X,J,et,I,Et),I.onAfterRender(w,X,st,J,et,Et)}function mr(I){let X=0;for(let st of I)st.texture!==null&&X++;return X}function Li(I,X,st){X.isScene!==!0&&(X=Yt);let J=Ot.get(I),et=v.state.lights,Et=v.state.shadowsArray,Bt=et.state.version,Tt=Y.getParameters(I,et.state,Et,X,st,v.state.lightProbeGridArray),It=Y.getProgramCacheKey(Tt),Jt=J.programs;J.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?X.environment:null,J.fog=X.fog;let le=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;J.envMap=k.get(I.envMap||J.environment,le),J.envMapRotation=J.environment!==null&&I.envMap===null?X.environmentRotation:I.envMapRotation,Jt===void 0&&(I.addEventListener("dispose",fe),Jt=new Map,J.programs=Jt,J.programVariants=new Map);let _e=Jt.get(It);if(_e!==void 0){if(J.currentProgram===_e&&J.lightsStateVersion===Bt)return Ya(I,Tt),_e}else Tt.uniforms=Y.getUniforms(I),C!==null&&I.isNodeMaterial&&C.build(I,st,Tt),I.onBeforeCompile(Tt,w),_e=Y.acquireProgram(Tt,It),Jt.set(It,_e),J.uniforms=Tt.uniforms;let Wt=J.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Wt.clippingPlanes=Q.uniform),Ya(I,Tt),J.needsLights=Uh(I),J.lightsStateVersion=Bt,J.needsLights&&(Wt.ambientLightColor.value=et.state.ambient,Wt.sunLights.value=et.state.sun,Wt.sunLightShadows.value=et.state.sunShadow,Wt.directionalLights.value=et.state.directional,Wt.directionalLightShadows.value=et.state.directionalShadow,Wt.spotLights.value=et.state.spot,Wt.spotLightShadows.value=et.state.spotShadow,Wt.rectAreaLights.value=et.state.rectArea,Wt.ltc_1.value=et.state.rectAreaLTC1,Wt.ltc_2.value=et.state.rectAreaLTC2,Wt.pointLights.value=et.state.point,Wt.pointLightShadows.value=et.state.pointShadow,Wt.hemisphereLights.value=et.state.hemi,Wt.sunShadowMatrix.value=et.state.sunShadowMatrix,Wt.sunShadowCascade.value=et.state.sunShadowCascade,Wt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,Wt.spotLightMatrix.value=et.state.spotLightMatrix,Wt.spotLightMap.value=et.state.spotLightMap,Wt.pointShadowMatrix.value=et.state.pointShadowMatrix),J.numLightProbeGrids=mr(v.state.lightProbeGridArray),J.currentProgram=_e,J.uniformsList=null,_e}function qa(I,X,st,J,et){let Et=Ot.get(I),Bt=Et.currentProgram.id+","+J+","+et,Tt=Et.programVariants.get(Bt);return Tt===void 0?(Tt=Li(I,X,st),Et.programVariants.set(Bt,Tt)):(Et.currentProgram=Tt,Et.uniformsList=null,Et.outputColorSpace=J,Et.toneMapping=et),Tt}function gr(I){if(I.uniformsList===null){let X=I.currentProgram.getUniforms();I.uniformsList=Kr.seqWithValue(X.seq,I.uniforms)}return I.uniformsList}function Ya(I,X){let st=Ot.get(I);st.outputColorSpace=X.outputColorSpace,st.batching=X.batching,st.batchingColor=X.batchingColor,st.instancing=X.instancing,st.instancingColor=X.instancingColor,st.instancingMorph=X.instancingMorph,st.skinning=X.skinning,st.morphTargets=X.morphTargets,st.morphNormals=X.morphNormals,st.morphColors=X.morphColors,st.morphTargetsCount=X.morphTargetsCount,st.numClippingPlanes=X.numClippingPlanes,st.numIntersection=X.numClipIntersection,st.vertexAlphas=X.vertexAlphas,st.vertexTangents=X.vertexTangents,st.toneMapping=X.toneMapping}function Ws(I,X,st,J,et){X.isScene!==!0&&(X=Yt),re.resetTextureUnits();let Et=X.fog,Bt=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?X.environment:null,Tt=O===null?w.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Ae.workingColorSpace,It=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Jt=k.get(J.envMap||Bt,It),le=J.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,_e=!!st.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Wt=!!st.morphAttributes.position,ye=!!st.morphAttributes.normal,sn=!!st.morphAttributes.color,Ve=Wi;J.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Ve=w.toneMapping);let Ge=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,_n=Ge!==void 0?Ge.length:0,Vt=Ot.get(J),pn=v.state.lights;if(yt===!0&&(Z===!0||I!==V)){let qe=I===V&&J.id===U;Q.setState(J,I,qe)}let De=!1,ns=!1;J.version===Vt.__version?Vt.needsLights&&Vt.lightsStateVersion!==pn.state.version||et.isBatchedMesh&&Vt.batching===!1||!et.isBatchedMesh&&Vt.batching===!0||et.isBatchedMesh&&Vt.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&Vt.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&Vt.instancing===!1||!et.isInstancedMesh&&Vt.instancing===!0||et.isSkinnedMesh&&Vt.skinning===!1||!et.isSkinnedMesh&&Vt.skinning===!0||et.isInstancedMesh&&Vt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Vt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Vt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Vt.instancingMorph===!1&&et.morphTexture!==null||Vt.envMap!==Jt||J.fog===!0&&Vt.fog!==Et||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==Q.numPlanes||Vt.numIntersection!==Q.numIntersection)||Vt.vertexAlphas!==le||Vt.vertexTangents!==_e||Vt.morphTargets!==Wt||Vt.morphNormals!==ye||Vt.morphColors!==sn||Vt.morphTargetsCount!==_n||Vt.numLightProbeGrids!==mr(v.state.lightProbeGridArray)?De=!0:(Vt.outputColorSpace!==Tt||Vt.toneMapping!==Ve)&&(ns=!0):(De=!0,Vt.__version=J.version);let mn=Vt.currentProgram;(De===!0||ns===!0)&&(mn=ns===!0?qa(J,X,et,Tt,Ve):Li(J,X,et),C&&J.isNodeMaterial&&C.onUpdateProgram(J,mn,Vt));let ys=!1,ui=!1,Ni=!1,Ce=mn.getUniforms(),fn=Vt.uniforms;if(Mt.useProgram(mn.program)&&(ys=!0,ui=!0,Ni=!0),J.id!==U&&(U=J.id,ui=!0),ys||V!==I){Mt.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Ce.setValue(q,"projectionMatrix",I.projectionMatrix),Ce.setValue(q,"viewMatrix",I.matrixWorldInverse);let z=Ce.map.cameraPosition;z!==void 0&&z.setValue(q,Gt.setFromMatrixPosition(I.matrixWorld)),we.logarithmicDepthBuffer&&Ce.setValue(q,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ce.setValue(q,"isOrthographic",I.isOrthographicCamera===!0),V!==I&&(V=I,ui=!0,Ni=!0)}if(Vt.needsLights&&(pn.state.sunShadowMap.length>0&&Ce.setValue(q,"sunShadowMap",pn.state.sunShadowMap,re),pn.state.directionalShadowMap.length>0&&Ce.setValue(q,"directionalShadowMap",pn.state.directionalShadowMap,re),pn.state.spotShadowMap.length>0&&Ce.setValue(q,"spotShadowMap",pn.state.spotShadowMap,re),pn.state.pointShadowMap.length>0&&Ce.setValue(q,"pointShadowMap",pn.state.pointShadowMap,re)),et.isSkinnedMesh){Ce.setOptional(q,et,"bindMatrix"),Ce.setOptional(q,et,"bindMatrixInverse");let qe=et.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),Ce.setValue(q,"boneTexture",qe.boneTexture,re))}et.isBatchedMesh&&(Ce.setOptional(q,et,"batchingTexture"),Ce.setValue(q,"batchingTexture",et._matricesTexture,re),Ce.setOptional(q,et,"batchingIdTexture"),Ce.setValue(q,"batchingIdTexture",et._indirectTexture,re),Ce.setOptional(q,et,"batchingColorTexture"),et._colorsTexture!==null&&Ce.setValue(q,"batchingColorTexture",et._colorsTexture,re));let kn=st.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&G.update(et,st,mn),(ui||Vt.receiveShadow!==et.receiveShadow)&&(Vt.receiveShadow=et.receiveShadow,Ce.setValue(q,"receiveShadow",et.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&X.environment!==null&&(fn.envMapIntensity.value=X.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=ny()),ui){if(Ce.setValue(q,"toneMappingExposure",w.toneMappingExposure),Vt.needsLights&&es(fn,Ni),Et&&J.fog===!0&&lt.refreshFogUniforms(fn,Et),lt.refreshMaterialUniforms(fn,J,at,mt,v.state.transmissionRenderTarget[I.id]),Vt.needsLights&&Vt.numLightProbeGrids>0){let qe=_,z=0;for(let rt of v.state.lightProbeGridArray)rt.texture!==null&&(qe.textures[z]=rt.texture,qe.min[z]=rt.boundingBox.min,qe.max[z]=rt.boundingBox.max,qe.resolution[z]=rt.resolution,qe.intensity[z]=rt.intensity,z++);for(let rt in qe)qe[rt].length=z;fn.probesSH.value=qe.textures,fn.probesMin.value=qe.min,fn.probesMax.value=qe.max,fn.probesResolution.value=qe.resolution,fn.probesIntensity.value=qe.intensity}Kr.upload(q,gr(Vt),fn,re)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Kr.upload(q,gr(Vt),fn,re),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ce.setValue(q,"center",et.center),Ce.setValue(q,"modelViewMatrix",et.modelViewMatrix),Ce.setValue(q,"normalMatrix",et.normalMatrix),Ce.setValue(q,"modelMatrix",et.matrixWorld),J.uniformsGroups!==void 0){let qe=J.uniformsGroups;for(let z=0,rt=qe.length;z<rt;z++){let Dt=qe[z];Rt.update(Dt,mn),Rt.bind(Dt,mn)}}return mn}function es(I,X){I.ambientLightColor.needsUpdate=X,I.sunLights.needsUpdate=X,I.sunLightShadows.needsUpdate=X,I.directionalLights.needsUpdate=X,I.directionalLightShadows.needsUpdate=X,I.pointLights.needsUpdate=X,I.pointLightShadows.needsUpdate=X,I.spotLights.needsUpdate=X,I.spotLightShadows.needsUpdate=X,I.rectAreaLights.needsUpdate=X,I.hemisphereLights.needsUpdate=X}function Uh(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(I,X,st){let J=Ot.get(I);J.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Ot.get(I.texture).__webglTexture=X,Ot.get(I.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:st,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,X){let st=Ot.get(I);st.__webglFramebuffer=X,st.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(I,X=0,st=0){O=I,D=X,F=st;let J=null,et=!1,Et=!1;if(I){let Tt=Ot.get(I);if(Tt.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(q.FRAMEBUFFER,Tt.__webglFramebuffer),$.copy(I.viewport),nt.copy(I.scissor),dt=I.scissorTest,Mt.viewport($),Mt.scissor(nt),Mt.setScissorTest(dt),U=-1;return}else if(Tt.__webglFramebuffer===void 0)re.setupRenderTarget(I);else if(Tt.__hasExternalTextures)re.rebindTextures(I,Ot.get(I.texture).__webglTexture,Ot.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let le=I.depthTexture;if(Tt.__boundDepthTexture!==le){if(le!==null&&Ot.has(le)&&(I.width!==le.image.width||I.height!==le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(I)}}let It=I.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(Et=!0);let Jt=Ot.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Jt[X])?J=Jt[X][st]:J=Jt[X],et=!0):I.samples>0&&re.useMultisampledRTT(I)===!1?J=Ot.get(I).__webglMultisampledFramebuffer:Array.isArray(Jt)?J=Jt[st]:J=Jt,$.copy(I.viewport),nt.copy(I.scissor),dt=I.scissorTest}else $.copy(bt).multiplyScalar(at).round(),nt.copy(Ft).multiplyScalar(at).round(),dt=ee;if(st!==0&&(J=E),Mt.bindFramebuffer(q.FRAMEBUFFER,J)&&Mt.drawBuffers(I,J),Mt.viewport($),Mt.scissor(nt),Mt.setScissorTest(dt),et){let Tt=Ot.get(I.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+X,Tt.__webglTexture,st)}else if(Et){let Tt=X;for(let It=0;It<I.textures.length;It++){let Jt=Ot.get(I.textures[It]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+It,Jt.__webglTexture,st,Tt)}}else if(I!==null&&st!==0){let Tt=Ot.get(I.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Tt.__webglTexture,st)}U=-1};function yo(I){let X=Ot.get(I);return(X.__readFormat!==I.format||X.__readType!==I.type)&&(X.__readFormat=I.format,X.__readType=I.type,X.__formatReadable=we.textureFormatReadable(I.format),X.__typeReadable=we.textureTypeReadable(I.type)),X}this.readRenderTargetPixels=function(I,X,st,J,et,Et,Bt,Tt=0){if(!(I&&I.isWebGLRenderTarget)){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Ot.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Bt!==void 0&&(It=It[Bt]),Array.isArray(It)&&(It=It[0]),It){let Jt=Mt.getBoundFramebuffer(q.READ_FRAMEBUFFER);Mt.bindFramebuffer(q.READ_FRAMEBUFFER,It);try{let le=I.textures[Tt],_e=le.format,Wt=le.type;I.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Tt);let ye=yo(le);if(ye.__formatReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ye.__typeReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=I.width-J&&st>=0&&st<=I.height-et&&q.readPixels(X,st,J,et,vt.convert(_e),vt.convert(Wt),Et)}finally{Mt.bindFramebuffer(q.READ_FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(I,X,st,J,et,Et,Bt,Tt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Ot.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Bt!==void 0&&(It=It[Bt]),Array.isArray(It)&&(It=It[0]),It)if(X>=0&&X<=I.width-J&&st>=0&&st<=I.height-et){let Jt=Mt.getBoundFramebuffer(q.READ_FRAMEBUFFER);Mt.bindFramebuffer(q.READ_FRAMEBUFFER,It);let le=I.textures[Tt],_e=le.format,Wt=le.type;I.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Tt);let ye=yo(le);if(ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let sn=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,sn),q.bufferData(q.PIXEL_PACK_BUFFER,Et.byteLength,q.STREAM_READ),q.readPixels(X,st,J,et,vt.convert(_e),vt.convert(Wt),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),Mt.bindFramebuffer(q.READ_FRAMEBUFFER,Jt);let Ve=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Jd(q,Ve,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,sn),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Et),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(sn),q.deleteSync(Ve),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,X=null,st=0){let J=Math.pow(2,-st),et=Math.floor(I.image.width*J),Et=Math.floor(I.image.height*J),Bt=X!==null?X.x:0,Tt=X!==null?X.y:0;re.setTexture2D(I,0),Mt.activeTexture(q.TEXTURE0),q.copyTexSubImage2D(q.TEXTURE_2D,st,0,0,Bt,Tt,et,Et),Mt.unbindTexture()},this.copyTextureToTexture=function(I,X,st=null,J=null,et=0,Et=0){let Bt,Tt,It,Jt,le,_e,Wt,ye,sn,Ve=I.isCompressedTexture?I.mipmaps[Et]:I.image;if(st!==null)Bt=st.max.x-st.min.x,Tt=st.max.y-st.min.y,It=st.isBox3?st.max.z-st.min.z:1,Jt=st.min.x,le=st.min.y,_e=st.isBox3?st.min.z:0;else{let Ce=Math.pow(2,-et);Bt=Math.floor(I.width*Ce),Tt=Math.floor(I.height*Ce),I.isDataArrayTexture?It=Ve.depth:I.isData3DTexture?It=Math.floor(Ve.depth*Ce):It=1,Jt=0,le=0,_e=0}J!==null?(Wt=J.x,ye=J.y,sn=J.z):(Wt=0,ye=0,sn=0);let Ge=vt.convert(X.format),_n=vt.convert(X.type),Vt;X.isData3DTexture?(re.setTexture3D(X,0),Vt=q.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(re.setTexture2DArray(X,0),Vt=q.TEXTURE_2D_ARRAY):(re.setTexture2D(X,0),Vt=q.TEXTURE_2D),Mt.activeTexture(q.TEXTURE0),Mt.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,X.flipY),Mt.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),Mt.pixelStorei(q.UNPACK_ALIGNMENT,X.unpackAlignment);let pn=Mt.getParameter(q.UNPACK_ROW_LENGTH),De=Mt.getParameter(q.UNPACK_IMAGE_HEIGHT),ns=Mt.getParameter(q.UNPACK_SKIP_PIXELS),mn=Mt.getParameter(q.UNPACK_SKIP_ROWS),ys=Mt.getParameter(q.UNPACK_SKIP_IMAGES);Mt.pixelStorei(q.UNPACK_ROW_LENGTH,Ve.width),Mt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ve.height),Mt.pixelStorei(q.UNPACK_SKIP_PIXELS,Jt),Mt.pixelStorei(q.UNPACK_SKIP_ROWS,le),Mt.pixelStorei(q.UNPACK_SKIP_IMAGES,_e);let ui=I.isDataArrayTexture||I.isData3DTexture,Ni=X.isDataArrayTexture||X.isData3DTexture;if(I.isDepthTexture){let Ce=Ot.get(I),fn=Ot.get(X),kn=Ot.get(Ce.__renderTarget),qe=Ot.get(fn.__renderTarget);Mt.bindFramebuffer(q.READ_FRAMEBUFFER,kn.__webglFramebuffer),Mt.bindFramebuffer(q.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let z=0;z<It;z++)ui&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ot.get(I).__webglTexture,et,_e+z),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ot.get(X).__webglTexture,Et,sn+z)),q.blitFramebuffer(Jt,le,Jt+Bt,le+Tt,Wt,ye,Wt+Bt,ye+Tt,q.DEPTH_BUFFER_BIT,q.NEAREST);Mt.bindFramebuffer(q.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(et!==0||I.isRenderTargetTexture||Ot.has(I)){let Ce=Ot.get(I),fn=Ot.get(X);Mt.bindFramebuffer(q.READ_FRAMEBUFFER,L),Mt.bindFramebuffer(q.DRAW_FRAMEBUFFER,N);for(let kn=0;kn<It;kn++)ui?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ce.__webglTexture,et,_e+kn):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ce.__webglTexture,et),Ni?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,fn.__webglTexture,Et,sn+kn):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,fn.__webglTexture,Et),et!==0?q.blitFramebuffer(Jt,le,Jt+Bt,le+Tt,Wt,ye,Wt+Bt,ye+Tt,q.COLOR_BUFFER_BIT,q.NEAREST):Ni?q.copyTexSubImage3D(Vt,Et,Wt,ye,sn+kn,Jt,le,Bt,Tt):q.copyTexSubImage2D(Vt,Et,Wt,ye,Jt,le,Bt,Tt);Mt.bindFramebuffer(q.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Ni?I.isDataTexture||I.isData3DTexture?q.texSubImage3D(Vt,Et,Wt,ye,sn,Bt,Tt,It,Ge,_n,Ve.data):X.isCompressedArrayTexture?q.compressedTexSubImage3D(Vt,Et,Wt,ye,sn,Ve.width,Ve.height,It,Ge,Ve.data):q.texSubImage3D(Vt,Et,Wt,ye,sn,Bt,Tt,It,Ge,_n,Ve):I.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Et,Wt,ye,Bt,Tt,Ge,_n,Ve.data):I.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Et,Wt,ye,Ve.width,Ve.height,Ge,Ve.data):q.texSubImage2D(q.TEXTURE_2D,Et,Wt,ye,Bt,Tt,Ge,_n,Ve);Mt.pixelStorei(q.UNPACK_ROW_LENGTH,pn),Mt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,De),Mt.pixelStorei(q.UNPACK_SKIP_PIXELS,ns),Mt.pixelStorei(q.UNPACK_SKIP_ROWS,mn),Mt.pixelStorei(q.UNPACK_SKIP_IMAGES,ys),Et===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&q.generateMipmap(Vt),Mt.unbindTexture()},this.initRenderTarget=function(I){Ot.get(I).__webglFramebuffer===void 0&&re.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?re.setTextureCube(I,0):I.isData3DTexture?re.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?re.setTexture2DArray(I,0):re.setTexture2D(I,0),Mt.unbindTexture()},this.resetState=function(){D=0,F=0,O=null,Mt.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}}});function gi(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},l=i[0].morphTargetsRelative,a=new pe;a.morphTargetsRelative=l;let c=0;for(let u=0;u<i.length;++u){let h=i[u],d=0,f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in h.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(h.attributes[x]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(l!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in h.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[x].length!==i[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;o[x]===void 0&&(o[x]=[]),o[x].push(h.morphAttributes[x]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let x;if(e)x=h.index.count;else if(h.attributes.position!==void 0)x=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;a.addGroup(c,x,u),c+=x}}if(e){let u=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let x=0;x<f.count;++x)h.push(f.getX(x)+u);u+=i[d].attributes.position.count}a.setIndex(h)}for(let u in r){let h=kp(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;a.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){a.morphAttributes=a.morphAttributes||{},a.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let S=0;S<o[u].length;++S)f.push(o[u][S][d]);let x=kp(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;a.morphAttributes[u].push(x)}}}return a}function kp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=u.isInterleavedBufferAttribute?Bn:u.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),l=new xn(o,e,n),a=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=a/e;for(let d=0,f=u.count;d<f;d++)for(let x=0;x<e;x++){let S=u.getComponent(d,x);l.setComponent(d+h,x,S)}}else o.set(u.array,a);a+=u.count*e}return s!==void 0&&(l.gpuType=s),l}var iy,Ab,io=Fe(()=>{en();iy=new Float64Array(1),Ab=new Int32Array(iy.buffer)});function ve(i,{vp:t="",v:e="",fp:n="",col:s="",em:r="",key:o=""}={}){return i.onBeforeCompile=l=>{Object.assign(l.uniforms,se),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform float uT,uSneg;
`+t).replace("#include <begin_vertex>",`#include <begin_vertex>
`+e+`
{vec4 q=vec4(transformed,1.);
#ifdef USE_INSTANCING
q=instanceMatrix*q;
#endif
vW=(modelMatrix*q).xyz;}`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;
`+Us+ks+n).replace("#include <color_fragment>",`#include <color_fragment>
`+s).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+r).replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb=tuman(gl_FragColor.rgb,vW);`)},i.customProgramCacheKey=()=>o+i.type,i}var se,Us,ks,We,si=Fe(()=>{en();se={uT:{value:0},uMuz:{value:0},uNoch:{value:1},uOkna:{value:.4},uSneg:{value:0},uKarta:{value:null},uKarta2:{value:null},uFlud:{value:1},uTum:{value:new B},uTumC:{value:new Ut},uTumS:{value:new Ut},uSol:{value:new B(0,1,0)},uSolC:{value:new Ut},uNebo:{value:new Ut},uGor:{value:new Ut},uZem:{value:new Ut},uPx:{value:1}},Us=`float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*ns(p);p=p*2.03+7.1;a*=.5;}return s;}
`,ks=`uniform vec3 uTum,uTumC,uTumS,uSol;uniform float uT,uNoch,uOkna,uSneg,uFlud;uniform sampler2D uKarta,uKarta2;
vec3 tuman(vec3 c,vec3 w){vec3 d=w-cameraPosition;float l=length(d);d/=l;float k=1./uTum.z,cy=abs(cameraPosition.y),e=(abs(w.y)-cy)*k;
float g=uTum.y*exp(-cy*k)*(abs(e)<.001?1.:(1.-exp(-e))/e);float f=1.-exp(-l*(uTum.x+g));
return mix(c,mix(uTumC,uTumS,pow(max(dot(d,uSol),0.),6.)),clamp(f,0.,1.));}
vec4 karta(vec2 p){vec2 a=abs(p);return mix(texture2D(uKarta,(p+3600.)/7200.),texture2D(uKarta2,(p+13400.)/26800.),smoothstep(3450.,3590.,max(a.x,a.y)));}
`;We=(i=>()=>(i=i*16807%2147483647,i/2147483647))(4242)});function Aa(i,t,e,n="",s=ry,r){let o=new tr;o.index=i.index;for(let c in i.attributes)o.setAttribute(c,i.attributes[c]);o.instanceCount=s;let l=new ke({uniforms:{...se,uVid:{value:t},uDl:{value:e},uN:{value:s},uShA:{value:new Ut},uShB:{value:new Ut},uDv:{value:0},uSk:{value:0}},vertexShader:`uniform float uT,uDl,uN,uDv;varying vec3 vP,vN,vW;varying float vH;${n}
 void main(){vH=float(gl_InstanceID)/(uN-1.);vP=position;vec3 p=position,n=normal;IZGIB
 vec3 c=n*vH*uDl;c.y-=vH*vH*uDl*.45;c.z+=vH*vH*uDl*(.35+.25*sin(uT*7.+position.y*5.+position.x*3.));vec4 w=modelMatrix*vec4(p+c,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*n);gl_Position=projectionMatrix*viewMatrix*w;}`.replace("IZGIB",n?"izgib(p,n);":""),fragmentShader:Us+ks+sy+`uniform float uDl;uniform vec3 uSolC,uNebo,uZem;varying vec3 vP,vN,vW;varying float vH;
 void main(){if(uSk>.5){if(uVid<.5){if(uSk<1.5?(vH>.12&&vP.y>.46&&vP.y<1.15):(vH>.12&&vP.y>.26&&vP.y<1.17))discard;}else if(vP.y>.62)discard;}vec3 q=vP*74.;vec3 c=floor(q),f=fract(q)-.5;float h=h31(c+7.);if(vH>0.){if(h<vH*.92)discard;vec3 of=vec3(h31(c+1.3),h31(c+4.1),h31(c+9.7))-.5;if(length(f-of*.4)>.62*(1.-vH/h*.75))discard;}
 vec3 a=shkura(vP);vec3 n=normalize(vN),v=normalize(cameraPosition-vW);float ao=mix(.38,1.08,vH)*(.75+.4*h);
 float d=max(dot(n,uSol)*.75+.25,0.);vec3 L=mix(uZem,uNebo,n.y*.5+.5)+uSolC*d*.42;L+=vec3(1.,.52,.2)*uNoch*(.35+.55*max(0.,dot(n,normalize(vec3(.3,-.35,.2)))));
 float dn=1.-uNoch;L=mix(L,dot(L,vec3(.33))*vec3(1.28,.98,.72),dn*.75);L=L*(1.+.55*dn)+vec3(.62,.34,.13)*dn;vec3 r=a*L*ao;float rim=pow(1.-max(dot(n,v),0.),2.6);r+=rim*(.2+.8*vH)*mix(uSolC*.5+uNebo*.6,vec3(.55,.5,1.),uNoch*.6)*a*1.3;gl_FragColor=vec4(tuman(r,vW),1.);}`}),a=new Xt(o,l);return a.frustumCulled=!1,a}function rf(i,t){let e=new Te,n=Fp(i.telo),s=Fp(i.golova),r=Aa(n,0,.085,"",t);e.add(r);let o=new Te;o.position.set(0,1.24,-.16);let l=Aa(s,1,.062,"",t),a=new Te,c=new Te;o.add(l,a),e.add(o,c);let u=(O,U={})=>ve(new Ie({color:O,roughness:.35,...U}),{key:"pr"+(U.metalness||0)}),h=ve(new Ie({color:"#ffc400",roughness:.28}),{key:"och",em:"totalEmissiveRadiance+=vec3(1.,.62,.0)*(.2+.55*uNoch);"}),d=.166,f=.124,x=O=>Array.from({length:O},(U,V)=>{let $=V/O*Math.PI*2,nt=Math.cos($),dt=Math.sin($),W=.62;return new B(Math.sign(nt)*Math.abs(nt)**W*d,Math.sign(dt)*Math.abs(dt)**W*f,0)}),S=new Cs(new wi(x(40),!0),72,.021,10,!0),p=new Hi(new Oe(x(40).map(O=>new ht(O.x,O.y)))),m=ve(new Ie({color:"#0b1030",roughness:.06,metalness:.2,transparent:!0,opacity:.56,side:Le,depthWrite:!1}),{key:"linza"}),M=new Qn({color:"#e6f0ff",transparent:!0,opacity:.5,side:Le,depthWrite:!1}),b=ve(new Ie({color:"#9be05a",roughness:.2}),{key:"glaz",em:"totalEmissiveRadiance+=vec3(.42,.75,.16)*(.25+.35*uNoch);"}),_=new Qn({color:"#080a14"}),y=new Qn({color:"#ffffff"}),v=(O,U)=>{let V=new Oe,$=O/2,nt=U/2-$;return V.absarc(0,nt,$,0,Math.PI),V.absarc(0,-nt,$,Math.PI,Math.PI*2),new Hi(V,6)},g=(O,U,V=20)=>a.add(new Xt(new Cs(new wi(O.map($=>new B(...$))),V,U,10),h));for(let O of[-1,1]){let U=new Te,V=new Te;for(let it of[U,V])it.position.set(O*.202,.405,-.505),it.rotation.y=-O*.3;V.add(new Xt(S,h));let $=new Xt(p,m);$.renderOrder=3,V.add($);for(let[it,pt,mt]of[[.017,.1,.105],[.01,.066,.075]]){let at=new Xt(v(it,pt),M);at.position.set(mt,.03,-.006),at.rotation.z=-.5,at.renderOrder=4,V.add(at)}let nt=new Xt(new Ue(.062,20,14),b);nt.scale.set(1.12,1,.42),nt.position.set(-O*.012,-.004,.034),U.add(nt);let dt=new Xt(new Ue(.036,14,10),_);dt.scale.set(.62,1.25,.4),dt.position.set(-O*.012,-.004,.016),U.add(dt);let W=new Xt(new Ue(.011,8,6),y);W.position.set(-O*.012+.014,.026,.004),U.add(W),o.add(U),a.add(V),g([[O*.36,.43,-.455],[O*.425,.435,-.39],[O*.465,.445,-.26],[O*.43,.45,-.08]],.017)}g([[-.042,.43,-.553],[0,.45,-.566],[.042,.43,-.553]],.019,10);let T=new Xt(new Ue(.05,12,8),u("#d9667a"));T.scale.set(1.15,.75,.8),T.position.set(0,.235,-.545),o.add(T);let A=[];for(let O of[-1,1])for(let U=0;U<3;U++)A.push(O*.12,.18-U*.02,-.5,O*.5,.25-U*.09,-.46);let w=new pe;w.setAttribute("position",new zt(A,3)),o.add(new Oo(w,new Hr({color:"#fff6e0",transparent:!0,opacity:.8})));let R=ve(new Ie({color:"#e23b5a",roughness:.9,side:Le}),{key:"sharf",col:"diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.85,.6),step(.5,fract(vW.x*0.+vSh*5.)));",vp:"varying float vSh;",v:"vSh=uv.x*3.;",fp:"varying float vSh;",em:"totalEmissiveRadiance+=diffuseColor.rgb*.18;"}),C=new Xt(new Pe(.33,.085,10,28),R);C.rotation.x=Math.PI/2+.18,C.position.set(0,1.22,-.12),c.add(C);let E=ve(new Ie({color:"#e23b5a",roughness:.9,side:Le}),{key:"sharfv",col:"diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.85,.6),step(.5,fract(vSh*5.)));",vp:"varying float vSh;",v:"vSh=uv.x;{float a=uv.x;transformed.y+=sin(uT*8.-a*5.)*.13*a;transformed.z+=sin(uT*5.3-a*4.)*.16*a;}",fp:"varying float vSh;",em:"totalEmissiveRadiance+=diffuseColor.rgb*.18;"}),L=new On(1.15,.19,18,1);L.translate(.575,0,0);let N=new Xt(L,E);N.position.set(.25,1.24,.12),N.rotation.set(0,-1.35,-.12),c.add(N);let D=new ue(.075,.12,1.35,14,30,!1);D.translate(0,.675,0);let F=Aa(D,2,.085,"void izgib(inout vec3 p,inout vec3 n){float s=p.y,a=1.9-s*1.55+sin(uT*2.2-s*2.5)*.28*s,b=sin(uT*1.7-s*1.8)*.55*s;vec3 c=vec3(0.);float ds=s/12.;vec3 t=vec3(0,1,0);for(int i=0;i<12;i++){float q=(float(i)+.5)*ds,A=1.9-q*1.55+sin(uT*2.2-q*2.5)*.28*q,B=sin(uT*1.7-q*1.8)*.55*q;t=vec3(sin(B)*sin(A+.3),cos(A),sin(A)*cos(B));c+=t*ds;}t=normalize(t);vec3 x=normalize(cross(vec3(0.,.3,1.),t)+vec3(.001,0,0)),z=cross(x,t);p=c+x*p.x+z*p.z;n=normalize(x*n.x+t*n.y+z*n.z);}",t);return F.position.set(.1,.2,.55),e.add(F),{G:e,gol:o,GT:n,GG:s,och:a,sharf:c,hv:N,uT_:r.material.uniforms,uG_:l.material.uniforms}}function zp(i){let n="float vol(vec2 p){float e=.12+.88*smoothstep(.5,2.6,length(p*vec2(.8,1.1)));return e*(sin(p.y*2.1-uT*4.6)*.13+sin(p.x*1.7+p.y*.8-uT*3.1)*.085)+.05*e*p.x*p.x*.35;}",s="vKu=uv;{vec2 q=(modelK*vec4(position,1.)).xz;}",r=new Te;i.colorSpace=yn,i.anisotropy=8;let o=new On(5.4,3.6,54,36);o.rotateX(-Math.PI/2);let l="#include <beginnormal_vertex>",a=(_,y)=>{let v=ve(new Ie({roughness:.95,side:Le,..._}),{key:"kov"+y,vp:n,v:"transformed.y+=vol(position.xz);",em:"totalEmissiveRadiance+=diffuseColor.rgb*(.05+.30*uNoch);"}),g=v.onBeforeCompile;return y||(v.onBeforeCompile=T=>{g(T),T.vertexShader=T.vertexShader.replace(l,l+`
{float e_=.05,h0=vol(position.xz);objectNormal=normalize(vec3(h0-vol(position.xz+vec2(e_,0.)),e_,h0-vol(position.xz+vec2(0.,e_))));}`)}),v},c=new Xt(o,a({map:i},0));r.add(c);let u=[],h=[],d=[],f=[],x=[[0,.026,0],[.035,.03,-.004],[.06,.019,-.012],[.16,.03,-.05],[.27,.036,-.125]];for(let _ of[0,1])for(let y of[-1,1])for(let v=0;v<58-_;v++){let g=_?4:6,T=-3.6/2+.04+(v+_*.5)*(3.6-.08)/57,A=(_?.72:.94)+.17*Math.sin(v*7.7+_)*Math.cos(v*2.9),w=.03*Math.sin(v*2.3+_*2),R=u.length/3,C=(_?.66:.9)+.1*Math.sin(v*4.1),E=_*-.03;x.forEach(([N,D,F],O)=>{for(let U=0;U<g;U++){let V=U/g*Math.PI*2+N*22,$=Math.cos(V),nt=Math.sin(V),dt=C*(O===2?.55:O===4?1.08:.92)*(U%2?.86:1);u.push(y*(5.4/2+N*A),F+E+nt*D*.7,T+$*D+w*N/.27),h.push(y*.15,nt,$),d.push(dt,dt,dt)}});for(let N=0;N<x.length-1;N++)for(let D=0;D<g;D++){let F=R+N*g+D,O=R+N*g+(D+1)%g;f.push(F,O,F+g,O,O+g,F+g)}let L=R+(x.length-1)*g;for(let N=1;N<g-1;N++)f.push(L,L+N,L+N+1);for(let N=0;N<5-_*2;N++){let D=(N-(2-_))*.45,F=u.length/3,O=T+w+D*.05,U=C*(N%2?1.12:.8),V=.27*A+.05+.03*Math.sin(v*5.1+N*2.7);for(let[$,nt]of[[-.009,0],[.009,0],[0,.014]])u.push(y*(5.4/2+.262*A),-.125+E+nt,O+$),h.push(0,.8,$*60),d.push(U,U,U);u.push(y*(5.4/2+V),-.165+E-.012*Math.sin(N*3.3+v),O+D*.07),h.push(y*.4,.8,0),d.push(U,U,U),f.push(F,F+1,F+3,F+1,F+2,F+3,F+2,F,F+3)}}let S=new pe;S.setAttribute("position",new zt(u,3)),S.setAttribute("normal",new zt(h,3)),S.setAttribute("color",new zt(d,3)),S.setIndex(f),r.add(new Xt(S,a({color:"#f2b64e",vertexColors:!0},1)));let p=new Te;p.position.set(2.05,.12,-1.15);let m=ve(new Ie({color:"#d9a441",metalness:.9,roughness:.35}),{key:"fon"}),M=(_,y,v,g)=>{let T=new Xt(new ue(_,y,v,6),m);T.position.y=g,p.add(T)};M(.17,.2,.07,.03),M(.05,.2,.16,.58),M(.2,.2,.04,.48);let b=new Xt(new ue(.13,.13,.38,6),ve(new Qn({color:"#ffb04a"}),{key:"fonsv",col:"diffuseColor.rgb*=1.+1.7*uNoch;"}));return b.position.y=.26,p.add(b),r.add(p),r}var sy,ry,Fp,of=Fe(()=>{en();si();sy=`uniform float uVid,uSk;uniform vec3 uShA,uShB;
vec3 shkura(vec3 p){float n=fbm(p.xz*5.+p.y*3.);vec3 o=mix(vec3(.93,.36,.055),vec3(1.,.52,.12),n);float s;vec3 w=vec3(1.,.93,.82);float m=0.;
if(uVid<.5){s=sin(p.y*17.+n*3.2+abs(p.x)*4.);s*=smoothstep(-.45,.0,p.z)+.25;float sp=smoothstep(.13,.05,abs(p.x))*smoothstep(-.05,.2,p.z);o=mix(o,vec3(.42,.105,.015),max(smoothstep(.15,.6,s)*.85,sp*.8));m=smoothstep(.02,-.14,p.z+.55*abs(p.x)+.12*n+(p.y>1.2?.1:0.))*smoothstep(.2,.45,p.y);m=max(m,smoothstep(.27,.17,p.y+.05*n)*smoothstep(.0,-.2,p.z));}
else if(uVid<1.5){s=sin(p.z*20.+n*3.)*smoothstep(-.35,.1,p.z);float f=sin(p.x*26.)*smoothstep(.42,.6,p.y)*step(p.y,.78);float ck=sin(p.y*30.+abs(p.x)*9.)*smoothstep(.25,.4,abs(p.x))*smoothstep(.5,.4,p.y);o=mix(o,vec3(.42,.105,.015),smoothstep(.2,.7,max(s,max(f,ck)))*.8);m=smoothstep(.06,-.04,p.z+.30+.6*max(0.,p.y-.12)+.45*abs(abs(p.x)-.09))*step(p.y,.42);m=max(m,smoothstep(.12,.02,p.y)*smoothstep(-.1,-.25,p.z));
 float e=smoothstep(.17,.07,abs(abs(p.x)-.31+(p.y-.6)*-.1))*smoothstep(-.09,-.17,p.z+(p.y-.6)*.0)*step(.6,p.y);o=mix(o,vec3(.95,.55,.5),e);}
else if(uVid>2.5)o=mix(vec3(.4,.32,.26),vec3(.78,.67,.57),n);
else{s=sin(p.y*15.+n*2.);o=mix(o,vec3(.42,.105,.015),smoothstep(.1,.5,s)*.85);m=smoothstep(1.22,1.32,p.y);}
o=mix(o,w,clamp(m,0.,1.));return o;}`,ry=18;Fp=i=>{let t=new pe;return t.setAttribute("position",new zt(i.p.map(e=>e/1e3),3)),t.setAttribute("normal",new zt(i.n.map(e=>e/127),3)),t.setIndex(i.i),t}});var $e,Ca,oo,oi,Ea,hf,hn,so,af,ro,Ne,ri,Ze,ms,ch,xi,oy,Vp,lf,cf,hh,Op,Bp,Gp,uh,Hp,Wp=Fe(()=>{en();io();si();of();$e=Math.PI,Ca=(i,t,e)=>new B(i,t,e),oo=[{id:"zh",m:"glaza",n:"\u0416\u0451\u043B\u0442\u044B\u0435 \u043E\u0447\u043A\u0438",c:0,f:"\u041C\u043E\u0438 \u043B\u044E\u0431\u0438\u043C\u044B\u0435!"},{id:"krug",m:"glaza",n:"\u041A\u0440\u0443\u0433\u043B\u044B\u0435 \u043E\u0447\u043A\u0438 \u043F\u043E\u044D\u0442\u0430",c:25,f:"\u0421\u043E\u0447\u0438\u043D\u044F\u044E \u0441\u0442\u0438\u0445\u0438"},{id:"serdce",m:"glaza",n:"\u041E\u0447\u043A\u0438-\u0441\u0435\u0440\u0434\u0435\u0447\u043A\u0438",c:30,f:"\u0412\u0441\u0435\u0445 \u043B\u044E\u0431\u043B\u044E!"},{id:"avia",m:"glaza",n:"\u041E\u0447\u043A\u0438 \u0441 \u0437\u0430\u043A\u0430\u0442\u043E\u043C",c:45,f:"\u0417\u0430\u043A\u0430\u0442 \u0441\u043E \u043C\u043D\u043E\u0439"},{id:"letn",m:"glaza",n:"\u041B\u0451\u0442\u043D\u044B\u0435 \u043E\u0447\u043A\u0438",c:70,f:"\u041E\u0442 \u0432\u0438\u043D\u0442\u0430!"},{id:"ushanka",m:"golova",n:"\u0428\u0430\u043F\u043A\u0430-\u0443\u0448\u0430\u043D\u043A\u0430",c:35,f:"\u0423\u0448\u0438 \u0432 \u0442\u0435\u043F\u043B\u0435!",u:1},{id:"beska",m:"golova",n:"\u0411\u0435\u0441\u043A\u043E\u0437\u044B\u0440\u043A\u0430",c:45,f:"\u041F\u043E\u043B\u043D\u044B\u0439 \u0432\u043F\u0435\u0440\u0451\u0434!"},{id:"naush",m:"golova",n:"\u041D\u0430\u0443\u0448\u043D\u0438\u043A\u0438 \u0434\u0438\u0434\u0436\u0435\u044F",c:60,f:"\u0413\u0440\u043E\u043C\u0447\u0435 \u0431\u0430\u0441!"},{id:"treug",m:"golova",n:"\u0422\u0440\u0435\u0443\u0433\u043E\u043B\u043A\u0430 \u041F\u0435\u0442\u0440\u0430",c:120,f:"\u0413\u043E\u0440\u043E\u0434\u0443 \u0431\u044B\u0442\u044C!",u:1},{id:"shpil",m:"golova",n:"\u0428\u043F\u0438\u043B\u044C \u0441 \u043A\u043E\u0440\u0430\u0431\u043B\u0438\u043A\u043E\u043C",c:200,f:"\u042F \u0432\u044B\u0448\u0435 \u0432\u0441\u0435\u0445!"},{id:"teln",m:"telo",n:"\u0422\u0435\u043B\u044C\u043D\u044F\u0448\u043A\u0430",c:30,f:"\u042F \u043C\u043E\u0440\u044F\u043A!",sk:1},{id:"dozhd",m:"telo",n:"\u0414\u043E\u0436\u0434\u0435\u0432\u0438\u043A",c:55,f:"\u0414\u043E\u0436\u0434\u044F \u043D\u0435 \u0431\u043E\u044E\u0441\u044C",sk:2},{id:"sharf",m:"sheya",n:"\u041A\u0440\u0430\u0441\u043D\u044B\u0439 \u0448\u0430\u0440\u0444",c:0,f:"\u041D\u0435 \u0434\u0443\u0435\u0442!"},{id:"baboch",m:"sheya",n:"\u0411\u0430\u0431\u043E\u0447\u043A\u0430 \u0432 \u0442\u0435\u0430\u0442\u0440",c:20,f:"\u041C\u043D\u0435 \u0432 \u043B\u043E\u0436\u0443"},{id:"koryu",m:"sheya",n:"\u0411\u0443\u0441\u044B \u0438\u0437 \u043A\u043E\u0440\u044E\u0448\u043A\u0438",c:40,f:"\u041F\u0430\u0445\u043D\u0435\u0442 \u043E\u0433\u0443\u0440\u0446\u043E\u043C!"},{id:"plash",m:"spina",n:"\u041F\u043B\u0430\u0449 \u0441\u0443\u043F\u0435\u0440\u0433\u0435\u0440\u043E\u044F",c:40,f:"\u0421\u043F\u0435\u0448\u0443 \u043D\u0430 \u043F\u043E\u043C\u043E\u0449\u044C!"},{id:"plnoch",m:"spina",n:"\u041F\u043B\u0430\u0449 \u0431\u0435\u043B\u044B\u0445 \u043D\u043E\u0447\u0435\u0439",c:90,f:"\u041D\u0435 \u0441\u043F\u0438\u0442\u0441\u044F!"},{id:"krylya",m:"spina",n:"\u041A\u0440\u044B\u043B\u044C\u044F \u0433\u0440\u0438\u0444\u043E\u043D\u0430",c:250,f:"\u042F \u0441 \u0411\u0430\u043D\u043A\u043E\u0432\u0441\u043A\u043E\u0433\u043E!"}],oi=Object.fromEntries(oo.map(i=>[i.id,i])),Ea="totalEmissiveRadiance+=diffuseColor.rgb*(.16+.16*uNoch);",hf="totalEmissiveRadiance+=diffuseColor.rgb*(.24+.3*uNoch);",hn=(i,t={})=>ve(new Ie({color:i,roughness:.75,side:Le,...t}),{key:"gv",em:Ea}),so=(i="#ffb92e")=>ve(new Ie({color:i,roughness:.3,metalness:.3,side:Le}),{key:"gvz",em:hf}),af=(i,t,e={})=>ve(new Ie({color:i,roughness:.06,metalness:.2,transparent:!0,opacity:t,side:Le,depthWrite:!1,...e}),{key:"linza"}),ro=(i=[0,0,0],t=[0,0,0],e=[1,1,1])=>new de().compose(Ca(...i),new Ye().setFromEuler(new un(...t)),Ca(...e.length?e:[e,e,e])),Ne=(i,t,e,n)=>i.applyMatrix4(ro(t,e,n)),ri=(i=16,t=12)=>new Ue(1,i,t),Ze=(i,t)=>new Xt(i.length>1?gi(i.map(e=>(e.index||e.setIndex([...Array(e.attributes.position.count).keys()]),e))):i[0],t),ms=(i,t,e=20,n=!1,s=8)=>new Cs(new wi(i.map(r=>r.isVector3?r:Ca(...r)),n),e,t,s,n),ch=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new hs(n);return s.colorSpace=yn,s.anisotropy=4,s},xi=(...i)=>{let t=new Te;return t.add(...i),t},oy=i=>[[i*.36,.43,-.455],[i*.425,.435,-.39],[i*.465,.445,-.26],[i*.43,.45,-.08]],Vp=[[-.055,.43,-.553],[0,.45,-.566],[.055,.43,-.553]],lf=(i,t,e,n,s)=>{let r=[ms(Vp,t*.9,10)],o=new Te;for(let l of[-1,1]){let a=i(l),c=ro([l*.202,.405,-.505],[0,-l*.3,0]);r.push(ms(a,t,64,!0).applyMatrix4(c),ms(oy(l),t*.85));let u=new Hi(new Oe(a.map(d=>new ht(d.x,d.y))));if(s){let d=u.attributes.position,f=u.attributes.uv;for(let x=0;x<d.count;x++)f.setXY(x,.5-d.getX(x)/.36,.55+d.getY(x)/.32)}let h=new Xt(u.applyMatrix4(c),n);h.renderOrder=3,o.add(h)}return o.add(Ze(r,e)),o},cf=(i,t)=>e=>Array.from({length:i},(n,s)=>{let r=t(s/i*$e*2,e);return Ca(r[0],r[1],0)}),hh={},Op=(i,t,e)=>{let n=new On(1,1,16,28),s=ve(new Ie({map:t,roughness:.8,side:Le}),{key:e,vp:"vec3 plT(float s,float x){float w=mix(.56,1.34,smoothstep(0.,.8,s)),k=s*s*(3.-2.*s);float y=1.255-.1*s-.44*s*s-x*x*mix(.5,.32,s)+sin(uT*7.-s*6.+x*2.)*.1*s+sin(uT*11.-s*9.-x*5.)*.028*s+cos(x*19.)*.022*(.4+s);return vec3(x*w+sin(uT*3.1-s*3.)*.09*s*s,y,.3-x*x*.5*(1.-k)+s*1.62);}",v:"{float s=1.-uv.y,x=uv.x-.5;transformed=plT(s,x);vec3 a=plT(s+.01,x)-transformed,b=plT(s,x+.01)-transformed;vNormal=normalize(normalMatrix*cross(a,b));}",col:`if(!gl_FrontFacing)diffuseColor.rgb=${i};`,em:Ea}),r=new Xt(n,s);return r.frustumCulled=!1,r},Bp=i=>Ze([Ne(new Pe(.34,.075,10,32),[0,1.2,-.09],[$e/2+.18,0,0]),Ne(ri(12,8),[-.12,1.13,-.47],[0,0,0],[.055,.055,.03]),Ne(ri(12,8),[.12,1.13,-.47],[0,0,0],[.055,.055,.03])],i),Gp=(i,t,e)=>{let n=i.GT.attributes,s=new pe,r=n.position.clone(),o=n.normal;for(let l=0;l<r.count;l++){let a=r.getX(l)+o.getX(l)*t,c=r.getY(l)+o.getY(l)*t*.4,u=r.getZ(l)+o.getZ(l)*t;e&&([a,c,u]=e(a,c,u)),r.setXYZ(l,a,c,u)}return s.setAttribute("position",r),s.setAttribute("normal",o),s.setIndex(i.GT.index),s},uh={vp:"varying vec3 vL;",fp:"varying vec3 vL;"},Hp={krug:()=>({g:lf(cf(40,i=>[Math.cos(i)*.142,Math.sin(i)*.142]),.015,so("#ffcf5a"),af("#cfe4ff",.16))}),serdce:()=>({g:lf(cf(56,i=>{let t=Math.sin(i),e=Math.cos;return[t*t*t*.178,(13*e(i)-5*e(2*i)-2*e(3*i)-e(4*i))*.0108+.018]}),.021,hn("#ff3d7f",{roughness:.3}),af("#ff2f78",.4))}),avia:()=>{let i=ch(256,192,(e,n,s)=>{let r=e.createLinearGradient(0,0,0,s);[[0,"#2b3fb8"],[.35,"#a45bd0"],[.55,"#ff7a6b"],[.7,"#ffd27a"],[.71,"#7a3f8f"],[1,"#23195e"]].forEach(o=>r.addColorStop(...o)),e.fillStyle=r,e.fillRect(0,0,n,s),e.fillStyle="#fff3c4",e.beginPath(),e.arc(168,112,15,0,7),e.fill(),e.fillStyle="#231552";for(let o=0;o<14;o++)e.fillRect(o*20,134-o*37%23-4,17,40);e.beginPath(),e.moveTo(60,134),e.lineTo(66,62),e.lineTo(72,134),e.fill(),e.fillStyle="#ffffff50",e.beginPath(),e.moveTo(20,0),e.lineTo(70,0),e.lineTo(10,130),e.lineTo(-40,130),e.fill()}),t=ve(new Ie({map:i,roughness:.1,metalness:.1,side:Le}),{key:"gvl",em:"totalEmissiveRadiance+=diffuseColor.rgb*.5;"});return{g:lf(cf(48,(e,n)=>{let s=Math.sin(e);return[Math.cos(e)*.17*(1-.14*Math.max(0,-s))+(s<0?-s*n*.012:0),s>0?Math.pow(s,.8)*.105:s*.158]}),.013,so(),t,1)}},letn:()=>{let i=[],t=[],e=new Te;for(let n of[-1,1]){let s=ro([n*.202,.405,-.515],[0,-n*.3,0]);i.push(new Pe(.142,.04,10,36).applyMatrix4(s)),t.push(new Pe(.128,.018,8,36).applyMatrix4(ro([0,0,-.026])).applyMatrix4(s));let r=new Xt(new $s(.125,32).applyMatrix4(s),af("#ffb347",.26));r.renderOrder=3,e.add(r)}return i.push(Ne(new ue(1,1,.085,48,1,!0,$e+.72,$e*2-1.44),[0,.43,-.07],[0,0,0],[.535,1,.46]),ms(Vp,.03,10)),t.push(...[-1,1].map(n=>Ne(new Nn(.03,.11,.07),[n*.485,.43,-.24],[0,-n*.45,0]))),e.add(Ze(i,hn("#6b3d22")),Ze(t,so())),{g:e}},ushanka:()=>{let i=gi([Ne(new Pe(1,.2,12,40),[0,.57,-.065],[$e/2,0,0],[.46,.4,.42]),Ne(ri(20,14),[0,.72,-.4],[-.28,0,0],[.3,.17,.085]),...[-1,1].map(n=>Ne(ri(18,14),[n*.475,.745,-.05],[0,0,-n*.1],[.085,.25,.24]))]),t=Ze([Ne(new Ue(1,32,14,0,$e*2,0,$e/2),[0,.56,-.065],[0,0,0],[.475,.45,.42])],hn("#8a6a52")),e=Ze([ms([[-.47,.95,-.05],[-.25,1.05,-.05],[0,1.03,-.05],[.25,1.05,-.05],[.47,.95,-.05]],.014,24),...[-1,1].map(n=>Ne(new Pe(.07,.016,8,20),[n*.075,1.05,-.05],[0,0,n*.35],[1,.6,1]))],hn("#c9a98a"));return{g:xi(Aa(i,3,.075,"",9),t,e)}},beska:()=>{let i=ro([0,.755,-.13],[-.16,0,.12]),t=ch(512,64,(a,c,u)=>{a.fillStyle="#10173d",a.fillRect(0,0,c,u),a.fillStyle="#ffd25a",a.font="800 46px Arial,sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText("\u0411\u0410\u0420\u0421\u0418\u041A",c/2,u/2+3)}),e=new Xt(new ue(.262,.255,.1,40,1,!0,$e/2,$e),hn("#fff",{map:t})),n=Ze([new ue(.262,.255,.1,40,1,!0,-$e/2,$e)],hn("#10173d")),s=Ze([Ne(ri(36,16),[0,.095,0],[0,0,0],[.335,.07,.335]),Ne(new ue(.3,.26,.05,36),[0,.06,0])],hn("#f7f5ee")),r=Ze([Ne(new Pe(.325,.011,8,40),[0,.085,0],[$e/2,0,0])],hn("#2b50c8")),o=[-1,1].map(a=>{let c=new On(.075,.62,1,14);c.translate(0,-.31,0);let u=ve(new Ie({color:"#10173d",roughness:.6,side:Le}),{key:"lent",v:"{float s=1.-uv.y;transformed.z+=s*s*.32+s*.2+sin(uT*8.-s*5.+position.x)*.09*s;transformed.y+=s*.33;transformed.x+=sin(uT*6.1-s*4.)*.06*s;}",em:Ea}),h=new Xt(c,u);return h.position.set(a*.055,-.01,.262),h.frustumCulled=!1,h}),l=xi(e,n,s,r,...o);return l.applyMatrix4(i),{g:l}},naush:()=>{let i=Ze([ms([[-.53,.42,.05],[-.545,.68,.12],[-.36,.93,.17],[0,1.02,.18],[.36,.93,.17],[.545,.68,.12],[.53,.42,.05]],.04,40)],hn("#1b1f3a",{roughness:.35})),t=[],e=[],n=[];for(let r of[-1,1]){let o=[0,0,$e/2];e.push(Ne(new ue(.17,.18,.1,28),[r*.56,.37,.03],o)),t.push(Ne(new Pe(.13,.05,10,28),[r*.505,.37,.03],[0,$e/2,0])),n.push(Ne(new Pe(.125,.022,8,32),[r*.615,.37,.03],[0,$e/2,0]),Ne(new ue(.05,.05,.02,20),[r*.615,.37,.03],o))}let s=ve(new Ie({color:"#22e6ff",roughness:.4}),{key:"naus",fp:"uniform float uMuz;",em:"totalEmissiveRadiance+=mix(vec3(.05,.75,1.),vec3(1.,.15,.75),.5+.5*sin(uT*2.))*(.5+1.6*uMuz);"});return{g:xi(i,Ze(e,hn("#ffc400",{roughness:.3})),Ze(t,hn("#2a2f55")),Ze(n,s))}},treug:()=>{let t=[],e=[],n=[],s=a=>Math.pow(.5+.5*Math.cos(3*a),1.5),r=(a,c)=>{let u=s(a),h=.475,d=.6+.2*u,f=h+(d-h)*(1-(1-c)*(1-c)*.4-0)*c**.6,x=.6+c*c*(.36-.3*u)+c*.02,S=Math.sin(a)*f,p=-Math.cos(a)*f*.93;return[S,x,p-.06]};for(let a=0;a<96;a++)for(let c=0;c<=6;c++)t.push(...r(a/96*$e*2,c/6));for(let a=0;a<96;a++)for(let c=0;c<6;c++){let u=a*7+c,h=(a+1)%96*7+c;e.push(u,h,u+1,h,h+1,u+1)}for(let a=0;a<96;a++)n.push(Ca(...r(a/96*$e*2,1)));let o=new pe;o.setAttribute("position",new zt(t,3)),o.setAttribute("uv",new zt(new Float32Array(t.length/3*2),2)),o.setIndex(e),o.computeVertexNormals();let l=hn("#1d2147",{roughness:.85});return{g:xi(Ze([o,Ne(new Ue(1,32,14,0,$e*2,0,$e/2),[0,.59,-.06],[0,0,0],[.485,.36,.45])],l),Ze([ms(n,.02,160,!0),Ne(ri(14,8),[.37,.86,-.335],[0,0,0],[.055,.055,.03])],so()),Ze([Ne(new Pe(.05,.03,8,24),[.375,.86,-.32],[0,-.75,0])],hn("#f4f1ea")))}},shpil:()=>{let t=(a,c,u,h,d=24)=>Ne(new ue(a,c,u,d),[0,h,-.1]),e=Ze([t(.2,.2,.11,.7150000000000001,4),t(.13,.13,.13,.875,4),t(.15,.15,.02,.96,4)].map(a=>a),hn("#f2bf4c")),n=[t(.215,.215,.025,.66+.12,4),t(.2,.215,.025,.66,4)];for(let a=0;a<4;a++)for(let c of[-.5,.5]){let u=a*$e/2;n.push(Ne(new ue(.014,.014,.14,8),[Math.cos(u)*.115+Math.sin(u)*c*.14,.66+.215,-.1+Math.sin(u)*.115-Math.cos(u)*c*.14]))}let s=Ze([t(.055,.13,.08,.66+.35,16),t(.05,.05,.05,.66+.41,16),t(.006,.055,.62,.66+.74,12),Ne(ri(12,8),[0,.66+1,-.1],[0,0,0],[.028,.028,.028])],so()),r=new Oe;r.moveTo(-.13,.02),r.quadraticCurveTo(0,-.05,.15,.045),r.lineTo(.1,.05),r.lineTo(.09,.05),r.quadraticCurveTo(.13,.13,.05,.2),r.lineTo(.02,.2),r.quadraticCurveTo(.07,.12,.02,.06),r.lineTo(-.02,.06),r.quadraticCurveTo(.02,.13,-.05,.18),r.lineTo(-.07,.18),r.quadraticCurveTo(-.03,.11,-.08,.055),r.closePath();let o=new Xt(new tn(r,{depth:.02,bevelEnabled:!1}),so("#ffd057"));o.position.set(0,.66+1.08,-.1);let l=Ze([ms([[-.5,.3,-.02],[-.42,.6,-.06],[-.17,.7,-.1]],.013,16),ms([[.5,.3,-.02],[.42,.6,-.06],[.17,.7,-.1]],.013,16)],hn("#2a248a"));return{g:xi(e,Ze(n,hn("#fffaf0")),s,o,l),shag:a=>{o.rotation.y=Math.sin(a*.9)*.9+a*.25}}},teln:i=>{let t=ve(new Ie({color:"#ffffff",roughness:.9}),{key:"teln",...uh,v:"vL=position;",col:"{if(vL.y<.43||vL.y>1.18)discard;diffuseColor.rgb=mix(vec3(.93,.95,.98),vec3(.05,.13,.45),smoothstep(.24,.29,abs(fract(vL.y*9.5)-.5)));if(vL.y<.475||vL.y>1.13)diffuseColor.rgb=vec3(.05,.13,.45);diffuseColor.rgb*=.93+.07*sin(vL.x*160.);}",em:Ea});return{b:xi(new Xt(Gp(i,.075),t))}},dozhd:i=>{let t="#ffd21f",e=ve(new Ie({color:t,roughness:.22,side:Le}),{key:"dozhd",...uh,v:"vL=position;{float k=max(0.,.8-position.y);transformed.xz+=normalize(position.xz+vec2(.001))*sin(atan(position.x,position.z)*9.+uT*3.)*.028*k;transformed.z+=k*.05*sin(uT*5.+position.x*4.);}",col:"{if(vL.y<.22||vL.y>1.2)discard;float f=step(vL.z,0.);diffuseColor.rgb*=1.-.35*f*smoothstep(.012,.006,abs(vL.x-.05));vec2 b=vec2(vL.x+.0,fract(vL.y*6.)/6.-.083);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.1,.12,.35),f*smoothstep(.03,.024,length(b)));if(vL.y<.25)diffuseColor.rgb*=.8;}",em:Ea}),n=Ze([Ne(new Ue(1,28,14,0,$e*2,0,$e*.55),[0,1.2,.27],[2.5,0,0],[.33,.24,.2])],hn(t,{roughness:.25}));n.name="kapyushon";let s=Ze([Ne(new Pe(.36,.055,10,32),[0,1.17,-.08],[$e/2+.18,0,0])],hn(t,{roughness:.25}));return{b:xi(new Xt(Gp(i,.095,(r,o,l)=>{let a=1+.34*Math.max(0,.85-o);return[r*a,o,(l-.05)*a+.05]}),e),n,s),kap:n}},baboch:()=>{let i=hn("#8b1fd1",{roughness:.45}),t=[Ne(ri(14,10),[0,1.09,-.545],[0,0,0],[.05,.055,.045])];for(let e of[-1,1])t.push(Ne(new Vi(.125,.23,20,1),[e*.125,1.09,-.54],[0,0,e*$e/2],[1,1,.42]),Ne(ri(14,8),[e*.235,1.09,-.54],[0,0,0],[.03,.122,.05]));return{b:xi(Ze(t,i),Ze([Ne(new Pe(.4,.03,8,40),[0,1.14,-.1],[$e/2-.1,0,0])],hn("#1a1a3e")))}},koryu:()=>{let i=[],t=[Ne(new Pe(.405,.014,8,48),[0,1.13,-.1],[$e/2-.14,0,0])],e=[];for(let r=-3;r<=3;r++){let o=r*.33,l=Math.sin(o)*.44,a=-.1-Math.cos(o)*.47,c=1+Math.abs(r)*.012,u=[0,-o,0],h=ro([l,c,a],u);for(let[d,f,x]of[[ri(14,10),[0,0,0],[.042,.115,.026]],[new Vi(1,1,3),[0,-.135,0],[.05,.07,.012]],[new Vi(1,1,3),[0,-.005,0],[.062,.05,.008]]])i.push(Ne(d,f,[0,0,0],x).applyMatrix4(h));for(let d of[-1,1])e.push(Ne(ri(8,6),[d*0,.066,-.022],[0,0,0],[.011,.011,.008]).applyMatrix4(h))}let n=ve(new Ie({color:"#dbe8f2",roughness:.25,metalness:.25}),{key:"koryu",...uh,v:"vL=position;transformed.z-=max(0.,1.11-position.y)*(.05+.18*sin(uT*5.+position.x*7.));transformed.x+=max(0.,1.11-position.y)*.2*sin(uT*4.+position.x*9.);",col:"diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.3,.42,.45),.45*smoothstep(.0,.1,vL.y-1.03));",em:hf}),s=ve(new Ie({color:"#101430",roughness:.2}),{key:"korg",v:"transformed.z-=max(0.,1.11-position.y)*(.05+.18*sin(uT*5.+position.x*7.));transformed.x+=max(0.,1.11-position.y)*.2*sin(uT*4.+position.x*9.);"});return{b:xi(Ze(i,n),Ze(e,s),Ze(t,hn("#3b5a7a")))}},plash:()=>{let i=hh.p||(hh.p=ch(512,640,(t,e,n)=>{t.fillStyle="#d3122c",t.fillRect(0,0,e,n);let s=e/2,r=330,o=l=>{t.beginPath(),t.moveTo(s-120*l,r-110*l),t.lineTo(s+120*l,r-110*l),t.lineTo(s+120*l,r+10*l),t.quadraticCurveTo(s+100*l,r+100*l,s,r+150*l),t.quadraticCurveTo(s-100*l,r+100*l,s-120*l,r+10*l),t.closePath()};o(1.25),t.fillStyle="#ffc400",t.fill(),o(1.1),t.fillStyle="#1c1670",t.fill(),t.fillStyle="#ffc400",t.font="900 210px Arial,sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("\u0411",s,r+8),t.fillRect(0,n-26,e,26)}));return{b:xi(Op("vec3(.42,.02,.08)",i,"plash"),Bp(hn("#ffc400",{roughness:.4})))}},plnoch:()=>{let i=hh.n||(hh.n=ch(512,640,(t,e,n)=>{let s=t.createLinearGradient(0,0,0,n);[[0,"#1a1a66"],[.3,"#5a4bb8"],[.52,"#d98bc4"],[.68,"#ffc98a"],[.72,"#ffe2a8"],[.73,"#8f7bc9"],[1,"#2a2a80"]].forEach(o=>s.addColorStop(...o)),t.fillStyle=s,t.fillRect(0,0,e,n),t.fillStyle="#fff";for(let o=0;o<70;o++){let l=o*97%260;t.globalAlpha=.9-l/330,t.beginPath(),t.arc(o*151%512,l,1.5+o%3,0,7),t.fill()}t.globalAlpha=1,t.fillStyle="#1d1552",t.strokeStyle="#1d1552",t.lineWidth=15;let r=462;t.fillRect(0,r-24,130,15),t.fillRect(382,r-24,130,15),t.fillRect(112,r-46,34,54),t.fillRect(366,r-46,34,54),t.beginPath(),t.moveTo(130,r-16),t.lineTo(226,r-128),t.moveTo(382,r-16),t.lineTo(286,r-128),t.stroke(),t.lineWidth=4;for(let o=1;o<6;o++)t.beginPath(),t.moveTo(130+o*16,r-10-o*19),t.lineTo(130+o*16,r-34-o*19),t.moveTo(382-o*16,r-10-o*19),t.lineTo(382-o*16,r-34-o*19),t.stroke();t.fillStyle="#ffe9b0";for(let o=0;o<12;o++)t.fillRect(206+o*31%70,r+16+o*13,40+o*17%50,4)}));return{b:xi(Op("vec3(.12,.1,.4)",i,"plash2"),Bp(hn("#3a2fa0",{roughness:.5})))}},krylya:()=>{let i=ve(new Ie({color:"#ffb52e",roughness:.32,metalness:.3,side:Le}),{key:"gkr",...uh,v:"vL=position;transformed.z+=length(position.xy)*length(position.xy)*.1*sin(uT*2.6+.6);",col:"{float l=length(vL.xy);diffuseColor.rgb*=vL.z>.062?vec3(1.12,1.14,1.35):vL.z>.02?vec3(.95,.86,.7):vec3(.78,.6,.4)+.35*smoothstep(.45,1.05,l);}",em:hf}),t=[-1,1].map(e=>{let n=[Ne(ri(14,10),[e*.09,.1,0],[0,0,-e*.8],[.13,.2,.06])];for(let[r,o,l,a,c,u,h]of[[9,.86,.24,.085,-.02,.12,1.75],[8,.56,.17,.08,.03,.2,1.7],[6,.32,.1,.075,.075,.3,1.6]])for(let d=0;d<r;d++){let f=d/(r-1),x=u+(h-u)*f,S=o*(1-.42*f*f);n.push(Ne(ri(8,7),[Math.sin(x)*(l+S/2)*e,Math.cos(x)*(l+S/2),c+d*.004],[0,0,-e*x],[a*(1-.15*f),S/2,.014]))}let s=Ze(n,i);return s.position.set(e*.17,1.02,.42),s.frustumCulled=!1,s});return{b:xi(...t),shag:e=>{let n=Math.sin(e*2.6)*.13;t.forEach((s,r)=>{let o=r?1:-1;s.rotation.set(.62,-o*.45,-o*(n+.02))})}}}}});function Jp({kt:i,sc:t,zv:e,S:n,po:s,vd:r,tv:o,is:l,tiho:a,fraza:c}){let u=ly(),h=lr("#gard"),d=lr("#gar"),f=H=>Zp.includes(H)||u.k.includes(H),x=()=>{try{localStorage.setItem(qp,JSON.stringify(u))}catch{}},S={},p={glaza:"zh",golova:null,telo:null,sheya:"sharf",spina:null},m=new Map,M=(H,Y)=>{if(!H)return;if(H==="zh"){i.och.visible=Y;return}if(H==="sharf"){i.sharf.visible=Y;return}let lt=S[H];if(!lt){if(!Y)return;lt=S[H]=Hp[H](i),lt.g&&i.gol.add(lt.g),lt.b&&i.G.add(lt.b)}lt.g&&(lt.g.visible=Y),lt.b&&(lt.b.visible=Y),lt.shag&&(Y?m.set(H,lt.shag):m.delete(H))},b=H=>{for(let Y of Yp)p[Y]!==H[Y]&&(M(p[Y],!1),p[Y]=H[Y],M(p[Y],!0));i.uT_.uSk.value=p.telo&&oi[p.telo].sk||0,i.uG_.uSk.value=p.golova&&oi[p.golova].u?1:0,S.dozhd&&(S.dozhd.kap.visible=!p.spina),p.spina?(i.hv.position.set(0,1.36,.12),i.hv.rotation.set(0,-ar/2,.42)):(i.hv.position.set(.25,1.24,.12),i.hv.rotation.set(0,-1.35,-.12))};b(u.n);let _=lr("#prib"),y=0,v=0,g=-99,T=0,A=()=>{for(let H of document.querySelectorAll(".rub"))H.textContent=u.r;d.setAttribute("aria-label",`\u0413\u0430\u0440\u0434\u0435\u0440\u043E\u0431, ${u.r} ${Xp(u.r,"\u0438\u0433\u0440\u043E\u0432\u043E\u0439 \u0440\u0443\u0431\u043B\u044C","\u0438\u0433\u0440\u043E\u0432\u044B\u0445 \u0440\u0443\u0431\u043B\u044F","\u0438\u0433\u0440\u043E\u0432\u044B\u0445 \u0440\u0443\u0431\u043B\u0435\u0439")}`)},w=(H,Y)=>{u.r+=H,v+=H,A(),x(),Y&&(_.textContent=`+${H} ${Y}`,_.classList.add("vid"),y=2.6)},R={},C=H=>{!n.igra||T-(R[H]??-99)<60||(R[H]=T,u.m.includes(H)?w(2,"\u0441\u043D\u043E\u0432\u0430 \u0437\u0434\u0435\u0441\u044C"):(u.m.push(H),w(10,"\u043D\u043E\u0432\u043E\u0435 \u043C\u0435\u0441\u0442\u043E")))},E=()=>{n.igra&&!h.open&&T-g>=12&&(g=T,w(5,"\u0437\u0430 \u0442\u0440\u044E\u043A"))},L=gi([new ue(.62,.62,.1,28),new Pe(.62,.085,8,32).rotateX(ar/2),...[-1,1].map(H=>new Ue(.24,12,8).scale(1,.35,.8).translate(0,H*.05,.12)),...[-1,1].flatMap(H=>[-.3,-.1,.1,.3].map(Y=>new Ue(.09,8,6).scale(1,.6,1.2).translate(Y,H*.055,-.2-(Math.abs(Y)<.2?.09:0))))]).rotateX(ar/2),N=new Kn(L,ve(new Ie({color:"#ffbe32",roughness:.28,metalness:.3}),{key:"moneta",em:"totalEmissiveRadiance+=diffuseColor.rgb*(.3+.5*uNoch);"}),40);N.frustumCulled=!1,N.count=0,N.visible=!1,t.add(N);let D=[],F=null,O=4,U=new de,V=new Ye,$=new B(0,1,0),nt=new B,dt=new B,W=new Ut("#ffc44d"),it=(H,Y,lt,ft,K,Q)=>{let gt=H+ft*Q,At=lt+K*Q;Q&&o.h(gt,At)+3>Y&&(gt=H,At=lt);let G=o.h(gt,At)+3;G<Y+12&&D.push({x:gt,y:Math.max(Y,G),z:At})},pt=H=>{let Y=H[Math.min(r.i||0,H.length-1)].s+60,lt=H[H.length-1].s-30,ft=lt-Y;if(ft<60)return;let K=dh(Math.floor(ft/90),1,8),Q=0;for(let gt=0;gt<K;gt++)for(let At=0;At<5;At++){let G=Y+ft*gt/K+At*9;for(;Q<H.length-2&&H[Q+1].s<G;)Q++;let tt=H[Q],ut=H[Q+1],vt=dh((G-tt.s)/(ut.s-tt.s||1),0,1),St=Math.hypot(ut.x-tt.x,ut.z-tt.z)||1;it(tt.x+(ut.x-tt.x)*vt,tt.y+(ut.y-tt.y)*vt,tt.z+(ut.z-tt.z)*vt,-(ut.z-tt.z)/St,(ut.x-tt.x)/St,[0,6,0,-6][gt%4]*Math.sin((At+.5)/5*ar))}},mt=(H,Y)=>{if(!n.igra){N.visible=!1;return}let lt=r.P&&!r.kon?r.P:null;if(lt!==F&&(F=lt,D=[],O=3,lt&&pt(lt)),!lt&&(D.length&&D.every(K=>{let Q=K.x-s.x,gt=K.z-s.z,At=Math.hypot(Q,gt);return At>200||At>12&&-Math.sin(s.yaw)*Q-Math.cos(s.yaw)*gt<0})&&(D=[],O=12),!D.length&&(O-=H)<=0)){O=12;let K=-Math.sin(s.yaw),Q=-Math.cos(s.yaw);for(let gt=0;gt<5;gt++){let At=s.x+K*(75+gt*9),G=s.z+Q*(75+gt*9);o.h(At,G)+3<s.y+12&&it(At,Math.max(s.y,o.h(At,G)+6),G,-Q,K,Math.sin(gt*.8)*4)}}let ft=0;for(let K=D.length-1;K>=0;K--){let Q=D[K],gt=s.x-Q.x,At=s.y+.8-Q.y,G=s.z-Q.z,tt=Math.hypot(gt,At,G);if(tt<3.2){if(D.splice(K,1),w(1),d.classList.remove("bum"),d.offsetWidth,d.classList.add("bum"),e.zvon([19],.4),!a)for(let ut=0;ut<7;ut++)l.add(Q.x,Q.y,Q.z,(Math.random()-.5)*7,Math.random()*6,(Math.random()-.5)*7,W,1.5,.7);continue}if(tt<9){let ut=1-Math.exp(-7*H);Q.x+=gt*ut,Q.y+=At*ut,Q.z+=G*ut}tt<420&&(V.setFromAxisAngle($,Y*2.6+Q.x*.05),dt.setScalar(1),nt.set(Q.x,Q.y+Math.sin(Y*2+Q.z)*.2,Q.z),N.setMatrixAt(ft++,U.compose(nt,V,dt)))}N.count=ft,N.visible=ft>0,ft&&(N.instanceMatrix.needsUpdate=!0)},at="glaza",ot={},Lt=0,bt=0,Ft=0,ee=0,ct=0,_t=null,yt=0,Z=lr("#gas"),wt=lr("#gak"),Gt=lr("#gat"),Nt=[...document.querySelectorAll("#gam button")],Yt={glaza:-.35,golova:-.1,telo:-.2,sheya:-.4,spina:1.95},ge=()=>b({...u.n,...ot}),xe={};for(let H of oo){let Y=document.createElement("button"),lt=document.createElement("i"),ft=document.createElement("b"),K=document.createElement("span"),Q=oo.indexOf(H);Y.className="ve",Y.dataset.id=H.id,lt.style.backgroundPosition=`${Q%6*20}% ${(Q/6|0)*50}%`,ft.textContent=H.n,Y.append(lt,ft,K),Y.onclick=()=>Xe(H),xe[H.id]={b:Y,c:K}}let q=()=>Object.values(ot).filter(H=>H&&!f(H)),jt=()=>q().reduce((H,Y)=>H+oi[Y].c,0),ae=()=>{A();let H=q(),Y=jt(),lt=Y-u.r;Nt.forEach(ft=>{let K=ft.dataset.m===at;ft.setAttribute("aria-selected",K),ft.tabIndex=K?0:-1});for(let ft of oo){let K=xe[ft.id],Q=p[ft.m]===ft.id;K.b.setAttribute("aria-pressed",Q),K.b.classList.toggle("prim",Q&&!f(ft.id)),K.c.className=f(ft.id)?"":"mon",K.c.textContent=f(ft.id)?Q?"\u041D\u0430\u0434\u0435\u0442\u043E":"\u0415\u0441\u0442\u044C":ft.c}wt.disabled=H.length>0&&lt>0,wt.textContent=H.length?lt>0?`\u041D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 ${lt}`:H.length>1?`\u0412\u0437\u044F\u0442\u044C ${H.length} ${Xp(H.length,"\u0432\u0435\u0449\u044C","\u0432\u0435\u0449\u0438","\u0432\u0435\u0449\u0435\u0439")} \u0437\u0430 ${Y}`:`\u0412\u0437\u044F\u0442\u044C \u0437\u0430 ${Y}`:"\u0413\u043E\u0442\u043E\u0432\u043E",Gt.textContent=H.length&&lt>0?"\u0412 \u043F\u043E\u043B\u0451\u0442\u0435 \u043D\u043E\u0432\u043E\u0435 \u043C\u0435\u0441\u0442\u043E \u0434\u0430\u0451\u0442 10, \u0442\u0440\u044E\u043A 5, \u043C\u043E\u043D\u0435\u0442\u0430 1.":H.length>1?"\u041F\u0440\u0438\u043C\u0435\u0440\u043A\u0430: "+H.map(ft=>oi[ft].n.toLowerCase()).join(", "):H.length?"\u041F\u0440\u0438\u043C\u0435\u0440\u043A\u0430: "+oi[H[0]].n.toLowerCase():"\u0418\u0433\u0440\u043E\u0432\u044B\u0435 \u0440\u0443\u0431\u043B\u0438 \u043A\u043E\u043F\u044F\u0442\u0441\u044F \u0432 \u043F\u043E\u043B\u0451\u0442\u0435."},we=(H,Y)=>{at=H,Z.replaceChildren(...oo.filter(lt=>lt.m===H).map(lt=>xe[lt.id].b)),Z.scrollTop=Z.scrollLeft=0,Z.setAttribute("aria-labelledby","ga-"+H),Ft=Yt[H],ae(),Y&&Nt.find(lt=>lt.dataset.m===H).focus()},Mt=(H,Y)=>{ee=1,c(H?H.f:"\u041C\u0443\u0440!",Y?2:1),Y&&!a&&(ct=1)},Xe=H=>{let Y=p[H.m]===H.id;f(H.id)?(delete ot[H.m],u.n[H.m]=Y?null:H.id,x()):Y?delete ot[H.m]:ot[H.m]=H.id,ge(),Ft=Yt[H.m],Y||(Mt(H),e.zvon([14],.35)),ae()},Ot=()=>{let H=q();if(!H.length){h.close();return}let Y=jt();if(!(Y>u.r)){u.r-=Y;for(let lt of H)u.k.push(lt),u.n[oi[lt].m]=lt;ot={},x(),ge(),ae(),e.zvon([7,14],.7),Mt(oi[H[H.length-1]],1)}},re=()=>{h.open||(ot={},we(at),bt=0,h.showModal(),document.body.classList.add("gard"),Nt.find(H=>H.dataset.m===at).focus({preventScroll:!0}))};h.addEventListener("close",()=>{ot={},ge(),Ft=0,_t=null,document.body.classList.remove("gard"),d.focus({preventScroll:!0}),d.blur()}),d.onclick=re,wt.onclick=Ot,lr("#gaz").onclick=()=>h.close(),Nt.forEach((H,Y)=>{H.onclick=()=>we(H.dataset.m),H.onkeydown=lt=>{let ft={ArrowRight:1,ArrowLeft:-1}[lt.key];ft&&(lt.preventDefault(),we(Nt[(Y+ft+5)%5].dataset.m,1))}}),h.addEventListener("pointerdown",H=>{if(H.target===h){_t=H.pointerId,yt=H.clientX,h._p=0;try{h.setPointerCapture(H.pointerId)}catch{}}}),h.addEventListener("pointermove",H=>{if(H.pointerId!==_t)return;let Y=H.clientX-yt;yt=H.clientX,h._p+=Math.abs(Y),Ft+=Y*.011,bt+=Y*.011});let k=H=>{H.pointerId===_t&&(_t=null,H.type==="pointerup"&&h._p<6&&Mt(p.golova&&oi[p.golova]))};h.addEventListener("pointerup",k),h.addEventListener("pointercancel",k),A();let P={D:u,na:p,odet:b,mesto:C,tryuk:E,dat:w,otkr:re,vkladka:we,tron:Xe,vzyat:Ot,get L(){return D},get w(){return Lt},get open(){return h.open},get zar(){return v},nachat(){v=0},ugol:H=>fh(Lt)*(bt+j()-(ar-.62)*fh(H)),shag(H,Y){T+=H,Lt=dh(Lt+(h.open?1:-1)*H/(a?.01:.7),0,1),bt+=(Ft-bt)*(1-Math.exp(-6*H)),ct>0&&(ct=Math.max(0,ct-H/.9)),ee>0&&(ee=Math.max(0,ee-H/.55),i.G.position.y=.1+(a?0:Math.sin((1-ee)*ar)*.42));for(let lt of m.values())lt(a?Y*.3:Y);y>0&&(y-=H)<=0&&_.classList.remove("vid"),h.open||mt(H,Y)},kray(H){if(!h.open)return H;let Y=h.getBoundingClientRect();return Y.width>H*.8?H:Y.left},kadr(H,Y,lt){let ft=fh(Lt);if(ft<=0){H.view&&H.view.enabled&&H.clearViewOffset();return}let K=h.open?h.getBoundingClientRect():P._r;if(!K)return;P._r=K;let Q=K.width>Y*.8;H.setViewOffset(Y,lt,Q?0:(Y-K.left)/2*ft,Q?(lt-K.top)/2*ft:0,Y,lt)}},j=()=>ct>0?fh(1-ct)*ar*2:0;return P}var qp,ar,dh,fh,lr,Yp,Zp,ay,ly,Xp,$p=Fe(()=>{en();io();si();Wp();qp="kover-garderob",ar=Math.PI,dh=(i,t,e)=>Math.min(e,Math.max(t,i)),fh=i=>i*i*(3-2*i),lr=i=>document.querySelector(i),Yp=["glaza","golova","telo","sheya","spina"],Zp=["zh","sharf"],ay=()=>({r:100,k:[],n:{glaza:"zh",golova:null,telo:null,sheya:"sharf",spina:null},m:[]}),ly=()=>{let i=ay();try{let t=JSON.parse(localStorage.getItem(qp));if(t&&typeof t=="object"&&(Number.isFinite(t.r)&&(i.r=dh(Math.floor(t.r),0,999999)),Array.isArray(t.k)&&(i.k=[...new Set(t.k)].filter(e=>oi[e]&&oi[e].c)),Array.isArray(t.m)&&(i.m=[...new Set(t.m)].filter(e=>typeof e=="string").slice(0,200)),t.n&&typeof t.n=="object"))for(let e of Yp){let n=t.n[e];n===null?i.n[e]=null:oi[n]&&oi[n].m===e&&(Zp.includes(n)||i.k.includes(n))&&(i.n[e]=n)}}catch{}return i},Xp=(i,t,e,n)=>{let s=i%100,r=i%10;return s>10&&s<15?n:r===1?t:r>1&&r<5?e:n}});var ao,uf=Fe(()=>{ao={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});var ai,cy,ff,hy,Fs,lo=Fe(()=>{en();ai=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},cy=new Ks(-1,1,1,-1,0,1),ff=class extends pe{constructor(){super(),this.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new zt([0,2,0,0,2,0],2))}},hy=new ff,Fs=class{constructor(t){this._mesh=new Xt(hy,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,cy)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}});var ph,jp=Fe(()=>{en();lo();ph=class extends ai{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ke?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ci.clone(t.uniforms),this.material=new ke({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Fs(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var Ra,mh,Qp=Fe(()=>{lo();Ra=class extends ai{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,l;this.inverse?(o=0,l=1):(o=1,l=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(l),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},mh=class extends ai{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}});var gh,Kp=Fe(()=>{en();uf();jp();Qp();gh=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new ht);this._width=n.width,this._height=n.height,e=new cn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:dn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ph(ao),this.copyPass.material.blending=ds,this.timer=new oa}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let l=this.renderer.getContext(),a=this.renderer.state.buffers.stencil;a.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),a.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}Ra!==void 0&&(o instanceof Ra?n=!0:o instanceof mh&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ht);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var xh,tm=Fe(()=>{en();lo();xh=class extends ai{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ut}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}});var em,nm=Fe(()=>{en();em={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ut(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}});var co,im=Fe(()=>{en();lo();uf();nm();co=class i extends ai{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new ht(t.x,t.y):new ht(256,256),this.clearColor=new Ut(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new cn(r,o,{type:dn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let h=new cn(r,o,{type:dn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let d=new cn(r,o,{type:dn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let l=em;this.highPassUniforms=Ci.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ke({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];let a=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(a[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ht(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ci.clone(ao.uniforms),this.blendMaterial=new ke({uniforms:this.copyUniforms,vertexShader:ao.vertexShader,fragmentShader:ao.fragmentShader,premultipliedAlpha:!0,blending:ni,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ut,this._oldClearAlpha=1,this._basic=new Qn,this._fsQuad=new Fs(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ht(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let l=this.renderTargetBright;for(let a=0;a<this.nMips;a++)this._fsQuad.material=this.separableBlurMaterials[a],this.separableBlurMaterials[a].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[a].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[a]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[a].uniforms.colorTexture.value=this.renderTargetsHorizontal[a].texture,this.separableBlurMaterials[a].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[a]),t.clear(),this._fsQuad.render(t),l=this.renderTargetsVertical[a];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let l=e[o],a=o+1<t?e[o+1]:0,c=l+a;s.push((o*l+(o+1)*a)/c),r.push(c)}return new ke({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ht(.5,.5)},direction:{value:new ht(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new ke({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};co.BlurDirectionX=new ht(1,0);co.BlurDirectionY=new ht(0,1)});var Pa,sm=Fe(()=>{Pa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`}});var vh,rm=Fe(()=>{en();lo();sm();vh=class extends ai{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ci.clone(Pa.uniforms),this.material=new qr({name:Pa.name,uniforms:this.uniforms,vertexShader:Pa.vertexShader,fragmentShader:Pa.fragmentShader}),this._fsQuad=new Fs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ae.getTransfer(this._outputColorSpace)===ze&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===aa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===la?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ca?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ir?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ua?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===fa?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ha&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});function mf(i,t,e,n,s,r,o,l){for(let a=0;a<t.length;a++){let c=t[a],u=t[(a+1)%t.length],h=Math.hypot(u[0]-c[0],u[1]-c[1]);if(h<.05)continue;let d=(u[1]-c[1])/h,f=-(u[0]-c[0])/h,x=n-e,S=l&&h>2.4&&x>4,p=S?Math.max(1,Math.round(h/l[0])):0,m=S?Math.max(1,Math.round(x/l[1])):0,M=S?Math.min(m,38)*.005:.4,b=i.v(c[0],e,c[1],d,0,f,s,0,0,M,r,o);i.v(u[0],e,u[1],d,0,f,s,p,0,M,r,o),i.v(u[0],n,u[1],d,0,f,s,p,m,M,r,o),i.v(c[0],n,c[1],d,0,f,s,0,m,M,r,o),i.i.push(b,b+2,b+1,b,b+3,b+2)}}function Ia(i,t,e,n,s,r,o,l,a,c,u=.5){let h=t.length,d=t.map(r),f=(S,p)=>{let m=s[p],M=t[S],b=d[S];return[b[0]+(M[0]-b[0])*m[0],e+n*m[1],b[1]+(M[1]-b[1])*m[0]]},x=(S,p,m)=>{let M=[p[0]-S[0],p[1]-S[1],p[2]-S[2]],b=[m[0]-S[0],m[1]-S[1],m[2]-S[2]],_=M[2]*b[1]-M[1]*b[2],y=M[0]*b[2]-M[2]*b[0],v=M[1]*b[0]-M[0]*b[1];y=-y;let g=Math.hypot(_,y,v)||1;return[_/g,y/g,v/g]};if(c){let S=i.p.length/3,p=s.length;for(let m=0;m<p;m++)for(let M=0;M<h;M++){let b=f(M,m),_=f((M+1)%h,m),y=f((M+h-1)%h,m),v=Math.min(m,p-2),g=f(M,v),T=f(M,v+1),A=_[0]-y[0],w=_[2]-y[2],R=T[0]-g[0],C=T[1]-g[1],E=T[2]-g[2],L=w*C,N=A*E-w*R,D=-A*C,F=Math.hypot(L,N,D)||1;i.v(...b,L/F,N/F,D/F,o,0,0,u,l,a)}for(let m=0;m<p-1;m++)for(let M=0;M<h;M++){let b=(M+1)%h,_=S+m*h+M,y=S+m*h+b,v=_+h,g=y+h;i.i.push(_,g,y,_,v,g)}}else for(let S=0;S<s.length-1;S++)for(let p=0;p<h;p++){let m=(p+1)%h,M=f(p,S),b=f(m,S),_=f(m,S+1),y=f(p,S+1),v=x(M,b,_);v[1]<0&&(v=v.map(T=>-T));let g=i.v(...M,...v,o,0,0,u,l,a);i.v(...b,...v,o,2,0,u,l,a),i.v(..._,...v,o,2,2,u,l,a),i.v(...y,...v,o,0,2,u,l,a),i.i.push(g,g+2,g+1,g,g+3,g+2)}}function dm(i,t,e,n){let s=new Map,r=(c,u)=>{let h=Math.floor(c/700)+"_"+Math.floor(u/700),d=s.get(h);return d||s.set(h,d=new Zi),d},o=.3,l=new Map;for(let c of i.parts){let[u,h,d,f,x,S,p,m]=c,M=je(m);if(M.length<3)continue;let[b,_]=fy(M),y=r(b,_),v=Math.round(b/60)+"_"+Math.round(_/60);l.has(v)||l.set(v,We()),o=l.get(v);let g=u?3+u/10:2.9,T=3+h/10,A=d?Math.max(f/10,d<3?1:.6):0,w=Math.max(g,T-A),R=0;for(let D of M)R=Math.max(R,Math.hypot(D[0]-b,D[1]-_));let C=x?om(x):(p?hm:am[Math.floor(o*am.length)]).clone();x&&C.lerp(zs("#fff"),.08);let E=d===1||d===2,L=S?om(S):E?(p?o<.55?df:o<.8?cm:pf:pf).clone():d===3&&p?df.clone():lm[Math.floor(o*lm.length)].clone(),N=p?.75:.4;if(w-g>.2&&mf(y,M,g,w,C,o,N,p?R>5?[4.6,6.5]:null:[3.4,4.2]),!d||R<.15)La(y,[M],w,L.multiplyScalar(.9),o,1,N*.5);else{let D=p&&d<4?.5:1;if(d===1)Ia(y,M,w,T-w,uy,()=>[b,_],L,o,.9,!0,D);else if(d===2)Ia(y,M,w,T-w,um,()=>[b,_],L,o,.9,!0,D);else if(d===3)Ia(y,M,w,T-w,fm,()=>[b,_],L,o,.8,!1,D);else{let F=dy(M),O=1e9,U=-1e9,V=1e9,$=-1e9;for(let mt of M){let at=mt[0]*F[0]+mt[1]*F[1],ot=-mt[0]*F[1]+mt[1]*F[0];O=Math.min(O,at),U=Math.max(U,at),V=Math.min(V,ot),$=Math.max($,ot)}let nt=(V+$)/2,dt=($-V)/2,W=d===4?dt:0,it=Math.min(O+W,(O+U)/2),pt=Math.max(U-W,(O+U)/2);Ia(y,M,w,T-w,fm,mt=>{let at=Math.max(it,Math.min(pt,mt[0]*F[0]+mt[1]*F[1]));return[at*F[0]-nt*F[1],at*F[1]+nt*F[0]]},L,o,.4,!1,1)}}(T>70||T>28&&R<9)&&n.push({x:b,z:_,r:Math.max(1,R*(d?.8:1)),h:T})}let a=i.b.map(c=>{let u=c[4][0],h=1e9,d=1e9,f=-1e9,x=-1e9;for(let S=0;S<u.length;S+=2)h=Math.min(h,u[S]),f=Math.max(f,u[S]),d=Math.min(d,u[S+1]),x=Math.max(x,u[S+1]);return[h/10,d/10,f/10,x/10,c.top]});i.cer.forEach(([c,u,h,d,f],x)=>{let S=a.find(v=>c>v[0]&&c<v[2]&&u>v[1]&&u<v[3]),p=(S?S[4]:3+Math.min(18,d*.7))-1,m=r(c,u),M=We(),b=Math.max(2,Math.min(7,Math.min(h,d)*.2)),_=x%5<3?df:x%5===3?cm:pf,y=(v,g,T,A)=>{let w=gf(v,g,A);mf(m,w,T-2,T+A*1.7,hm,M,.8,null),Ia(m,gf(v,g,A*1.08),T+A*1.7,A*1.5,um.map(C=>[C[0]*.88,C[1]]),()=>[v,g],_,M,1,!0,.5);let R=gf(v,g,A*.05+.08,5);mf(m,R,T+A*3.1,T+A*3.9,_,M,1,null)};if(y(c,u,p,b),n.push({x:c,z:u,r:b,h:p+b*3.4}),Math.min(h,d)>19)for(let[v,g]of[[1,1],[1,-1],[-1,1],[-1,-1]]){let T=v*h*.27,A=g*d*.27;y(c+Math.cos(f)*T-Math.sin(f)*A,u+Math.sin(f)*T+Math.cos(f)*A,p,b*.45)}});for(let[c,u]of s){let h=new Xt(u.geo(),e),[d,f]=c.split("_").map(Number);h.castShadow=Math.abs(d+.5)<3&&Math.abs(f+.5)<3,h.receiveShadow=!0,t.add(h)}}function pm(i,t,e){let n=new Int16Array(i),s=n.length/6,r=M=>{let b=new pe;{let _=[],y=[],v=[],g=[],T=[],A=[],w=(E,L,N,D,F,O,U)=>{let V=_.length/3;E.forEach(($,nt)=>{_.push(...$),y.push(L,N,D);let dt=O?.42:1;v.push(dt,dt*.97,dt),g.push(...F[nt]),T.push(O,0,U[nt])}),A.push(V,V+1,V+2,V,V+2,V+3)},R=[[0,0],[1,0],[1,1],[0,1]];for(let[E,L,N,D]of[[[-.5,.5],[.5,.5],0,1],[[.5,.5],[.5,-.5],1,0],[[.5,-.5],[-.5,-.5],0,-1],[[-.5,-.5],[-.5,.5],-1,0]])w([[E[0],0,E[1]],[L[0],0,L[1]],[L[0],1,L[1]],[E[0],1,E[1]]],N,0,D,R,0,[0,0,0,0]),M&&w([[E[0],1,E[1]],[L[0],1,L[1]],[L[0],1,L[1]],[E[0],1,E[1]]],N*.53,.85,D*.53,R,1,[0,0,1,1]);w([[-.5,1,.5],[.5,1,.5],[.5,1,-.5],[-.5,1,-.5]],0,1,0,R,1,M?[1,1,1,1]:[0,0,0,0]);let C=(E,L,N)=>b.setAttribute(E,new zt(L,N));C("position",_,3),C("normal",y,3),C("color",v,3),C("aU",g,2),C("aO",T,3),b.setIndex(A)}return b},o=r(1),l=r(0),a=["#d9bd84","#c9b79c","#b9a791","#e0cfa8","#a9a39c","#cf9a7c","#8f9aa3","#cfc9bd","#b9806a","#a8b49a","#d9b0a0","#9fb0ba"].map(zs),c=new Te,u=[],h=0,d=new de,f=new Ye,x=new un,S=new B,p=new B,m=M=>[Math.floor(n[M*6]/2/1500),Math.floor(n[M*6+1]/2/1500)];for(;h<s;){let[M,b]=m(h),_=h+1;for(;_<s;){let[v,g]=m(_);if(v!==M||g!==b)break;_++}let y=new Kn(o,e,_-h);for(let v=h;v<_;v++){let g=v*6;f.setFromEuler(x.set(0,-n[g+5]/1e4,0)),d.compose(S.set(n[g]/2,3,n[g+1]/2),f,p.set(Math.max(3,n[g+2]/10),Math.max(3,n[g+4]/10),Math.max(3,n[g+3]/10))),y.setMatrixAt(v-h,d),y.setColorAt(v-h,a[(v*7+(v>>3))%a.length])}y.computeBoundingSphere(),c.add(y),u.push({m:y,x:(M+.5)*1500,z:(b+.5)*1500}),h=_}return t.add(c),{pl:u,A:n,n:s,g:o,g0:l}}function mm(i,t){let e=(n,s,r,o)=>La(i,[[[n,s],[r,s],[r,o],[n,o]]],2.9,t,0);e(-6500,-26e3,26e3,-13350),e(13350,-13400,26e3,13400),e(-5e3,13350,26e3,26e3)}function gm(i){let n=.0764179104477612,s=document.createElement("canvas");s.width=s.height=2048;let r=s.getContext("2d",{alpha:!1}),o=u=>(u+13400)*n,l=u=>{for(let h=0;h<u.length;h+=2)h?r.lineTo(o(u[h]),o(u[h+1])):r.moveTo(o(u[h]),o(u[h+1]))};r.fillStyle="#000",r.fillRect(0,0,2048,2048),r.fillStyle="#0f0";for(let u of i.parks)r.beginPath(),l(u),r.closePath(),r.fill();r.globalCompositeOperation="lighter",r.lineCap=r.lineJoin="round";for(let[u,h,d]of i.dor)r.beginPath(),l(d),r.strokeStyle="rgb(46,0,0)",r.lineWidth=Math.max(3,u*2.6*n),r.stroke(),r.strokeStyle="rgb(60,0,170)",r.lineWidth=Math.max(1,u*n),r.stroke();let a=new hs(s);a.flipY=!1,a.anisotropy=4,a.colorSpace=ii,se.uKarta2.value=a;let c=[];for(let[u,h,d]of i.dor){let f=0;for(let x=2;x<d.length;x+=2){let S=d[x-2],p=d[x-1],m=d[x]-S,M=d[x+1]-p,b=Math.hypot(m,M);if(!(b<1)){for(;f<b;f+=u>14?62:88){let _=S+m*f/b,y=p+M*f/b;Math.max(Math.abs(_),Math.abs(y))>3600&&c.push(_,y)}f-=b}}}return c}var zs,om,am,lm,df,cm,pf,hm,um,uy,fm,fy,dy,gf,xf=Fe(()=>{en();si();Os();zs=i=>new Ut(i),om=i=>new Ut(i),am=["#ecdcbc","#e6b765","#dfa88c","#c9d6d8","#e9d3a4","#c98b78","#d7d0c2"].map(zs),lm=["#4f7d6e","#5d6b7d","#48636b","#7b4a42"].map(zs),df=zs("#f2b338"),cm=zs("#3f6fae"),pf=zs("#4d8f7c"),hm=zs("#efe4cd"),um=[[1,0],[1.16,.1],[1.24,.22],[1.16,.36],[.9,.52],[.55,.67],[.26,.8],[.1,.9],[.03,1]],uy=[0,.17,.34,.5,.64,.77,.88,.96,1].map(i=>[Math.cos(i*Math.PI/2)*.985+.015,Math.sin(i*Math.PI/2)]),fm=[[1,0],[.01,1]],fy=i=>{let t=0,e=0,n=0;for(let s=0;s<i.length;s++){let r=i[s],o=i[(s+1)%i.length],l=r[0]*o[1]-o[0]*r[1];n+=l,t+=(r[0]+o[0])*l,e+=(r[1]+o[1])*l}return Math.abs(n)<.01?[i[0][0],i[0][1]]:[t/3/n,e/3/n]};dy=i=>{let t=0,e=[1,0];for(let n=0;n<i.length;n++){let s=i[n],r=i[(n+1)%i.length],o=Math.hypot(r[0]-s[0],r[1]-s[1]);o>t&&(t=o,e=[(r[0]-s[0])/o,(r[1]-s[1])/o])}return e},gf=(i,t,e,n=16)=>Array.from({length:n},(s,r)=>{let o=-r/n*Math.PI*2;return[i+Math.cos(o)*e,t+Math.sin(o)*e]})});var _h,xm=Fe(()=>{en();si();_h=()=>ve(new Dn({vertexColors:!0}),{key:"dom",vp:"attribute vec2 aU;attribute vec3 aO;varying vec2 vU;varying vec3 vO,vNw;varying float vS;",v:`vU=aU;vO=aO;vNw=normal;vS=0.;
#ifdef USE_INSTANCING
{vec3 a_=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));float sd_=fract(dot(instanceMatrix[3].xz,vec2(.0137,.0291)));
 float sk_=min(a_.x,a_.z)*mix(.18,.36,fract(sd_*17.3));sk_=a_.y>27.||fract(sd_*5.7)<.22?.35:min(sk_,5.);
 vS=step(.5,aO.x)*step(1.,sk_);
 if(aO.z>.5){transformed.x-=sign(position.x)*sk_/a_.x;transformed.z-=sign(position.z)*sk_/a_.z;transformed.y+=(sk_<1.?-.5:sk_*.6)/a_.y;}
 vNw=normalize(mat3(instanceMatrix)*(normal/a_/a_));
 float fl_=max(1.,floor(a_.y/3.3+.5));vU=aO.x<.5?aU*vec2(max(1.,floor((abs(normal.x)>.5?a_.z:a_.x)/3.4+.5)),fl_):vec2(aU.x*(abs(normal.x)>.3?a_.z:a_.x),aU.y*sk_);vO=vec3(aO.x>.5?1.:min(fl_,38.)*.005,sd_,0.);}
#endif`,fp:`varying vec2 vU;varying vec3 vO,vNw;varying float vS;float bx(vec2 f,vec2 h,vec2 a){vec2 d=smoothstep(h+a,h-a,abs(f));return d.x*d.y;}
float ark(vec2 f,vec2 h,float k,vec2 a){float y=h.y-k*(1.-sqrt(max(0.,1.-f.x*f.x/h.x/h.x)));return smoothstep(h.x+a.x,h.x-a.x,abs(f.x))*smoothstep(y+a.y,y-a.y,f.y)*smoothstep(-h.y-a.y,-h.y+a.y,f.y);}
float pol(float y,float a,float b,float s){return smoothstep(a-s,a+s,y)*smoothstep(b+s,b-s,y);}`,col:`vec3 svet=vec3(0.);{float sd=floor(vO.y*2048.+.5)/2048.;
if(vO.x<.2){vec2 c=floor(vU),f=fract(vU)-vec2(.5,.47),aa=fwidth(vU)*.7+.004;float far=smoothstep(.12,.42,max(aa.x,aa.y)),nr=1.-far,g=step(vU.y,1.),fl=floor(vO.x*200.+.5);
 float verh_=step(fl-1.,vU.y)*step(1.5,fl),et2=step(1.,vU.y)*step(vU.y,2.)*step(2.5,fl);
 float ty=fract(sd*13.7),t2=fract(sd*29.3),t3=fract(sd*61.7);
 // ty: \u0434\u043E .4 \u043A\u043B\u0430\u0441\u0441\u0438\u043A\u0430, \u0434\u043E .72 \u044D\u043A\u043B\u0435\u043A\u0442\u0438\u043A\u0430, \u0434\u043E .86 \u043A\u0438\u0440\u043F\u0438\u0447\u043D\u044B\u0439 \u043C\u043E\u0434\u0435\u0440\u043D, \u0434\u0430\u043B\u044C\u0448\u0435 \u043F\u0440\u043E\u0441\u0442\u043E\u0439 \u0434\u043E\u0445\u043E\u0434\u043D\u044B\u0439 \u0434\u043E\u043C
 float kl=step(ty,.4),ek=step(.4,ty)*step(ty,.72),kir=step(.72,ty)*step(ty,.86);
 float col_=mod(c.x+floor(t2*7.),mix(5.,8.,step(.5,t3))),vor=g*step(col_,.5)*step(3.,fl),dv=g*step(3.5,col_)*step(col_,4.5);
 vec3 trim=mix(vec3(.93,.9,.84),diffuseColor.rgb*1.25+.08,step(.7,t3));
 vec2 hs=g>.5?(t2>.45?vec2(.33,.3):vec2(.22,.29)):vec2(.18+.04*t3,.27+.05*et2);if(verh_>.5)hs.y*=.82;
 float okr=(verh_*step(.55,t2)+et2*step(.6,t3)*ek+g*step(.3,t2)*kl)*.9;
 vec2 w=f;if(vor>.5){hs=vec2(.4,.42);w.y+=.05;okr=1.;}else if(dv>.5){hs=vec2(.19,.38);w.y+=.09;okr=0.;}
 float kk=okr*hs.x*.82,wn=ark(w,hs,kk,aa),fr=ark(w,hs+vec2(.07,.05),kk*1.2,aa)-wn;
 float sirok=g*step(.3,hs.x)*(1.-vor);
 float bar=max(smoothstep(.028+aa.x,.0,abs(sirok>.5?abs(w.x)-.11:w.x)),smoothstep(.02+aa.y,.0,abs(w.y-.08)))*nr;
 float h=h21(c+sd*vec2(37.,91.)),h2=h21(c*1.7+sd*vec2(11.,53.)),dol=uOkna*(.55+.9*fract(sd*7.31))*(g>.5?1.6:1.);
 float lit=step(h,dol)*(1.-dv);vec3 wc=h2<.62?vec3(1.,.56,.2):h2<.86?vec3(1.,.74,.42):h2<.94?vec3(1.,.42,.3):vec3(.55,.75,1.);
 float shtor=mix(1.,.45+.55*smoothstep(hs.x*.95,hs.x*.35,abs(w.x)),step(.35,h2)*(1.-g)*nr);
 float grad=(.55+.75*smoothstep(-.3,.3,w.y)*(.7+.6*h2))*shtor+.9*exp(-dot(w-vec2(0.,.12),w-vec2(0.,.12))*90.)*step(.5,h2)*nr;
 vec3 st0=diffuseColor.rgb;diffuseColor.rgb*=.9+.2*ns(vW.xz*.15+vW.y*.2);
 // \u043A\u0438\u0440\u043F\u0438\u0447, \u0440\u0443\u0441\u0442, \u0434\u043E\u0449\u0430\u0442\u044B\u0435 \u043F\u043E\u043B\u043E\u0441\u044B \u044D\u043A\u043B\u0435\u043A\u0442\u0438\u043A\u0438
 if(kir>.5){vec2 k=vec2(vU.x*12.+.5*step(.5,fract(vU.y*13.)),vU.y*26.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.47,.2,.14)*(1.+.12*t2),.8);diffuseColor.rgb*=1.-.22*step(.9,max(fract(k.x)*step(.4,fract(k.y)),fract(k.y)))*nr*smoothstep(.16,.03,aa.x*2.);}
 float rust=(step(.88,fract(vU.y*6.))+step(.965,fract(vU.x*2.+.5*step(.5,fract(vU.y*3.)))))*nr;
 diffuseColor.rgb*=1.-g*(.1+.26*min(1.,rust));
 diffuseColor.rgb*=1.-ek*(1.-g)*.13*step(.8,fract(vU.y*8.))*nr*step(t2,.6);
 // \u0446\u043E\u043A\u043E\u043B\u044C, \u043F\u043E\u044F\u0441 \u043D\u0430\u0434 \u043F\u0435\u0440\u0432\u044B\u043C \u044D\u0442\u0430\u0436\u043E\u043C, \u043C\u0435\u0436\u044D\u0442\u0430\u0436\u043D\u044B\u0435 \u0442\u044F\u0433\u0438, \u0432\u0435\u043D\u0447\u0430\u044E\u0449\u0438\u0439 \u043A\u0430\u0440\u043D\u0438\u0437 \u0441 \u0441\u0443\u0445\u0430\u0440\u0438\u043A\u0430\u043C\u0438
 float y=vU.y,ay=aa.y*.8,cok=smoothstep(.15+ay,.15-ay,y);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.3,.27,.27)*(.85+.3*ns(vW.xz*2.)),cok*.85*(1.-vor)*(1.-dv));
 float poyas=pol(y,.93,1.03,ay)*step(1.5,fl),tyaga=pol(fract(y+.03),0.,.05,ay)*step(1.5,y)*step(.3,t3);
 float k1=pol(y,fl-.13,fl+.1,ay),k2=pol(y,fl-.21,fl-.13,ay)*step(.45,fract(vU.x*7.))*nr,friz=pol(y,fl-.36,fl-.33,ay)*kl;
 // \u043F\u0438\u043B\u044F\u0441\u0442\u0440\u044B, \u0441\u0430\u043D\u0434\u0440\u0438\u043A\u0438, \u0437\u0430\u043C\u043A\u043E\u0432\u044B\u0435 \u043A\u0430\u043C\u043D\u0438, \u043F\u043E\u0434\u043E\u043A\u043E\u043D\u043D\u0438\u043A\u0438
 float pil=smoothstep(.41-aa.x,.41+aa.x,abs(f.x))*(1.-g)*step(y,fl-.21)*max(kl*step(.35,t2),step(.8,t3)*ek);
 float pd=hs.y+.085,tr=kl>.5?.09-abs(f.x)*.36:(t2>.5?.085-f.x*f.x*1.1:.035);
 float sand=et2*smoothstep(hs.x+.09+aa.x,hs.x+.09-aa.x,abs(f.x))*smoothstep(pd-ay,pd+ay,f.y)*smoothstep(pd+tr+ay,pd+tr-ay,f.y)*step(1.5,3.-kir);
 float pdk=bx(f-vec2(0.,-hs.y-.06),vec2(hs.x+.07,.022),aa)*(1.-g);
 float svtl=clamp(max(max(fr*.85,pdk),max(max(poyas,tyaga*.6),max(max(k1,k2*.8),max(friz*.6,max(sand,pil*.8))))),0.,1.)*(1.-far*.45);
 diffuseColor.rgb=mix(diffuseColor.rgb,trim,svtl*(1.-g*.35));
 // \u0442\u0435\u043D\u0438 \u043F\u043E\u0434 \u043A\u0430\u0440\u043D\u0438\u0437\u043E\u043C, \u043F\u043E\u044F\u0441\u043E\u043C, \u0441\u0430\u043D\u0434\u0440\u0438\u043A\u043E\u043C \u0438 \u0432 \u043E\u0442\u043A\u043E\u0441\u0435 \u043E\u043A\u043D\u0430
 float ten=.42*smoothstep(fl-.5,fl-.21,y)*(1.-k1)*(1.-k2)*step(1.5,fl)+.3*pol(y,.84,.93,ay)*step(1.5,fl)+.25*pil*smoothstep(.45,.41,abs(f.x));
 diffuseColor.rgb*=1.-ten*nr*(1.-wn);
 // \u0431\u0430\u043B\u043A\u043E\u043D \u0441 \u0440\u0435\u0448\u0451\u0442\u043A\u043E\u0439 \u043D\u0430 \u0432\u0442\u043E\u0440\u043E\u043C \u0438 \u0442\u0440\u0435\u0442\u044C\u0435\u043C \u044D\u0442\u0430\u0436\u0435
 float bk=mod(c.x+floor(t3*9.),mix(4.,3.,ek)),bal=(1.-g)*step(bk,.5)*step(c.y,2.5)*step(3.5,fl)*step(.3,t2)*step(ty,.86),by=f.y+.47;
 float plita=bal*bx(vec2(f.x,by-.02),vec2(.46,.03),aa),resh=bal*step(abs(f.x),.44)*step(by,.3)*max(pol(by,.27,.3,ay),max(step(.62,fract(vU.x*11.)),step(.8,fract(vU.x*5.5+by*4.))*.8)*smoothstep(.12,.05,aa.x)+.45*smoothstep(.05,.12,aa.x))*(1.-far*.5);
 vec3 st=mix(vec3(.05,.07,.12),vec3(.35,.45,.6),(1.-uNoch)*(.3+.5*h2));st*=1.-.5*smoothstep(hs.y*.5,hs.y,w.y)*nr;
 if(dv>.5)st=mix(vec3(.2,.1,.06),st,step(.12,w.y))*(1.-.4*step(.8,fract(w.x*8.))*step(w.y,.12));
 if(vor>.5)st=mix(vec3(.05,.04,.05),vec3(.1,.08,.07),uNoch);
 float rm=vor>.5?max(step(.8,fract(vU.x*9.)),pol(w.y,.05,.09,ay))*nr*.8:dv>.5?0.:bar;
 diffuseColor.rgb=mix(diffuseColor.rgb,st,wn*(1.-.75*rm*(1.-vor)));
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.06,.06,.07),min(1.,resh)*.92+vor*wn*rm*.6);diffuseColor.rgb=mix(diffuseColor.rgb,trim*.8,plita);
 vec3 near_=wc*lit*wn*(1.-.8*rm)*grad*1.3*(1.-.85*min(1.,resh))*(1.-vor),avg=vec3(1.,.6,.28)*dol*.2*2.;
 near_+=vor*wn*vec3(1.,.5,.18)*(.25+.5*smoothstep(.3,-.4,w.y))*(1.-.8*rm)*.8+dv*vec3(1.,.62,.3)*wn*step(.14,w.y)*1.3;
 // \u043C\u0430\u0440\u043A\u0438\u0437\u0430 \u0438 \u0432\u044B\u0432\u0435\u0441\u043A\u0430 \u043D\u0430\u0434 \u0432\u0438\u0442\u0440\u0438\u043D\u043E\u0439
 float vyv=sirok*step(.45,t2)*step(h2,.7)*pol(w.y,.33,.42,ay)*step(abs(w.x),.4)*nr*(1.-dv);vec3 vc=t3<.35?vec3(.12,.35,.3):t3<.7?vec3(.45,.1,.12):vec3(.12,.2,.42);diffuseColor.rgb=mix(diffuseColor.rgb,vc,vyv);near_+=vc*vyv*.9;
 // \u0440\u043E\u0437\u043E\u0432\u043E\u0435 \u043D\u0435\u0431\u043E \u0432 \u0441\u0442\u0451\u043A\u043B\u0430\u0445 \u0431\u0435\u0437 \u0441\u0432\u0435\u0442\u0430
 svet+=mix(near_,avg,far*.6)*(.12+.88*uNoch);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.96,1.),uSneg*.8*max(pol(y,fl-.02,fl+.1,ay),max(plita,pdk*nr)));
}else if(vO.x<.6){diffuseColor.rgb*=.93+.1*ns(vW.xz*.3+vW.y*.4);
 if(vNw.y<.3&&vW.y<4.1){vec2 k=vec2(dot(vW.xz,vec2(-vNw.z,vNw.x))*.5,vW.y*1.7);k.x+=.5*step(1.,mod(k.y,2.));float n=smoothstep(140.,40.,distance(vW,cameraPosition));vec2 q=fract(k);diffuseColor.rgb*=1.-n*.28*max(step(.955,q.x),step(.93,q.y))-.14*h21(floor(k))*n;diffuseColor.rgb*=.55+.45*smoothstep(-.2,1.4,vW.y);}}
else{float d=distance(vW,cameraPosition),bl=smoothstep(330.,70.,d),sk=step(vNw.y,.96),tk=fract(sd*41.3);
 // \u0444\u0430\u043B\u044C\u0446\u044B \u043A\u0440\u043E\u0432\u043B\u0438, \u043D\u0430 \u043F\u043B\u043E\u0441\u043A\u043E\u043C \u0432\u0435\u0440\u0445\u0443 \u043B\u0438\u0441\u0442\u044B; \u0441\u043B\u0443\u0445\u043E\u0432\u044B\u0435 \u0438 \u043C\u0430\u043D\u0441\u0430\u0440\u0434\u043D\u044B\u0435 \u043E\u043A\u043D\u0430 \u043D\u0430 \u0441\u043A\u0430\u0442\u0430\u0445
 float ax=sk>.5?vU.x:dot(vW.xz,vec2(.8,.6)),ay=sk>.5?vU.y:dot(vW.xz,vec2(-.6,.8));
 float sh=smoothstep(.86,.97,fract(ax*1.4))*.3+smoothstep(.93,.99,fract(ay*.42+.5*step(.5,fract(ax*.7))))*.2;
 diffuseColor.rgb*=(.8+.36*ns(vW.xz*.12+sd*9.))*(1.-sh*bl);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.6+vec3(.13,.06,.03),smoothstep(.55,.8,ns(vW.xz*.07+sd*31.))*.45*step(.5,tk));
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.96,1.),uSneg*smoothstep(.3,.75,vNw.y)*(.82+.18*ns(vW.xz*.4))*(1.-.25*sh));
 if(sk>.5&&vU.y>0.){float shag=tk<.45?4.4:8.8;vec2 k=vec2(vU.x/shag,vU.y),f=vec2((fract(k.x)-.5)*shag,vU.y-1.75),a=fwidth(vU)*.7+.01;float fr=smoothstep(900.,300.,d),r=bx(f,vec2(.95,1.05),a)*fr,o=bx(f,vec2(.68,.78),a)*fr,h=h21(vec2(floor(k.x),sd*97.));
  if(tk<.85){diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.75,.71,.64),vec3(.95),uSneg),r);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.06,.08,.12),o);svet+=vec3(1.,.6,.25)*o*step(h,uOkna*1.1)*(1.-.7*smoothstep(.09,.05,min(abs(f.x),abs(f.y-.2))))*2.*uNoch;}}}
 float L=karta(vW.xz+vNw.xz*4.).r;
 svet+=diffuseColor.rgb*vec3(1.,.55,.22)*L*uNoch*2.6*(exp(-max(vW.y-3.,0.)/6.5)+.16*exp(-max(vW.y-3.,0.)/22.))*(vO.x<.6?1.:.45);
 svet+=diffuseColor.rgb*vec3(1.,.66,.34)*vO.z*uFlud*(vO.x<.6?1.:.12)*(.5+.9*exp(-max(vW.y-3.,0.)/9.));}`,em:"totalEmissiveRadiance+=svet;"})});function La(i,t,e,n,s,r=1,o=0){let l=t.map(h=>h.map(d=>new ht(d[0],d[1]))),a=pi.triangulateShape(l[0],l.slice(1)),c=l.flat(),u=i.p.length/3;for(let h of c)i.v(h.x,e,h.y,0,1,0,n,0,0,r,s,o);for(let[h,d,f]of a){let x=c[h],S=c[d],p=c[f];(S.x-x.x)*(p.y-x.y)-(S.y-x.y)*(p.x-x.x)>0?i.i.push(u+h,u+f,u+d):i.i.push(u+h,u+d,u+f)}}function Mh(i,t,e,n,s,r,o,l,a,c,u){let h=Math.floor(l*2048+.5)/2048*41.3%1,d=Math.max(1,Math.round((n-1)/3.9)),f=e+n;for(let p of t)for(let m=0;m<p.length;m++){let M=p[m],b=p[(m+1)%p.length],_=Math.hypot(b[0]-M[0],b[1]-M[1]);if(_<.2)continue;let y=(b[1]-M[1])/_,v=-(b[0]-M[0])/_,g=_<2.2?0:Math.max(1,Math.round(_/3.2)),T=g?Math.min(d,38)*.005:.4,A=i.v(M[0],e,M[1],y,0,v,r,0,0,T,l,a);i.v(b[0],e,b[1],y,0,v,r,g,0,T,l,a),i.v(b[0],f,b[1],y,0,v,r,g,d,T,l,a),i.v(M[0],f,M[1],y,0,v,r,0,d,T,l,a),i.i.push(A,A+2,A+1,A,A+3,A+2)}let x=t,S=f;return s>0&&(x=t.map(p=>my(p,s)),S=f+s*.62,t.forEach((p,m)=>{let M=x[m];for(let b=0;b<p.length;b++){let _=(b+1)%p.length,y=p[b],v=p[_],g=M[b],T=M[_],A=Math.hypot(v[0]-y[0],v[1]-y[1]);if(A<.2)continue;let w=(v[1]-y[1])/A*.53,R=-(v[0]-y[0])/A*.53,C=.85,E=i.v(y[0],f,y[1],w,C,R,o,0,0,1,l,a);if(i.v(v[0],f,v[1],w,C,R,o,A,0,1,l,a),i.v(T[0],S,T[1],w,C,R,o,A,s,1,l,a),i.v(g[0],S,g[1],w,C,R,o,0,s,1,l,a),i.i.push(E,E+2,E+1,E,E+3,E+2),u&&s>=2.9&&h>=.45&&h<.85)for(let L=4.4;L<A-1.2;L+=8.8)L>3&&u.push([y[0]+(v[0]-y[0])*L/A-w/.53*1.75,f+1.75*.62,y[1]+(v[1]-y[1])*L/A-R/.53*1.75,Math.atan2(w,R)]);if(c)for(let L=7;L<A-5;L+=9+We()*14)We()<.75&&c.push([g[0]+(T[0]-g[0])*L/A,S,g[1]+(T[1]-g[1])*L/A,Math.atan2(-(v[1]-y[1]),v[0]-y[0])])}})),La(i,x,S,o,l,1,a),S}function ym(i,t,e){for(let D of i.b){let F=D[4][0];(F[0]===4509&&F[1]===1700||F[0]===5858&&F[1]===855)&&(D[3]=2)}let n=_h(),s=new Map,r=[],o=[],l=[];for(let D of i.b){let F=D[4].map(je),O=F[0][0],U=D[0],V=U?500:1500,$=(U?"c":"o")+Math.floor(O[0]/V)+"_"+Math.floor(O[1]/V),nt=s.get($);nt||s.set($,nt=new Zi);let dt=We(),W=(py[D[3]]||vm[Math.floor(We()*vm.length)]).clone();U||W.lerp(Bs("#a99c96"),.35),D.top=Mh(nt,F,3,D[1]/10,D[2]/10,W,_m[Math.floor(We()*_m.length)],dt,D[3]===1?1:D[3]===4?.62:D[3]?.8:0,U?r:null,U?o:null)}for(let[D,F]of s){let O=new Xt(F.geo(),n);D[0]==="c"&&(O.castShadow=!0),O.receiveShadow=D[0]==="c",t.add(O)}let a=ve(new Dn({color:"#a8644c"}),{key:"trub",vp:"varying vec3 vNw;",v:"vNw=normal;",fp:"varying vec3 vNw;",col:"diffuseColor.rgb*=1.-.25*max(step(.86,fract(vW.y*3.)),step(.95,fract((vW.x+vW.z)*1.6+.5*step(.5,fract(vW.y*1.5)))))*smoothstep(150.,50.,distance(vW,cameraPosition));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95),uSneg*step(.5,vNw.y));"}),c=new Kn(gy(),a,r.length),u=new de,h=new Ye,d=new un;r.forEach((D,F)=>{h.setFromEuler(d.set(0,D[3],0));let O=.8+We()*.6;D[4]=O,u.compose(new B(D[0],D[1]+.6,D[2]),h,new B(O,O,1)),c.setMatrixAt(F,u)}),c.castShadow=!0,t.add(c);let f=new Zi,x=new Zi,S=Bs("#6d6a72"),p=Bs("#b08a84");for(let D of i.land){let F=D.map(je);La(f,F,3,S,0);for(let O of F)for(let U=0;U<O.length;U++){let V=O[U],$=O[(U+1)%O.length],nt=Math.hypot($[0]-V[0],$[1]-V[1]);if(nt<.05||Math.abs(V[0])>5e3||Math.abs(V[1])>5e3)continue;let dt=($[1]-V[1])/nt,W=-($[0]-V[0])/nt,it=x.v(V[0],-1,V[1],dt,0,W,p,0,0,.4,0,0);if(x.v($[0],-1,$[1],dt,0,W,p,nt,0,.4,0,0),x.v($[0],4,$[1],dt,0,W,p,nt,5,.4,0,0),x.v(V[0],4,V[1],dt,0,W,p,0,5,.4,0,0),x.i.push(it,it+2,it+1,it,it+3,it+2),Math.abs(V[0])<1900&&Math.abs(V[1])<1900){let mt=[V[0]-dt*.7,V[1]-W*.7],at=[$[0]-dt*.7,$[1]-W*.7],ot=x.v(V[0],4,V[1],0,1,0,p,0,0,1,0,0);x.v($[0],4,$[1],0,1,0,p,nt,0,1,0,0),x.v(at[0],4,at[1],0,1,0,p,nt,1,1,0,0),x.v(mt[0],4,mt[1],0,1,0,p,0,1,1,0,0),x.i.push(ot,ot+2,ot+1,ot,ot+3,ot+2);let Lt=x.v(mt[0],3,mt[1],-dt,0,-W,p,0,0,.4,0,0);x.v(at[0],3,at[1],-dt,0,-W,p,nt,0,.4,0,0),x.v(at[0],4,at[1],-dt,0,-W,p,nt,1,.4,0,0),x.v(mt[0],4,mt[1],-dt,0,-W,p,0,1,.4,0,0),x.i.push(Lt,Lt+1,Lt+2,Lt,Lt+2,Lt+3)}}}let m=ve(new Dn({vertexColors:!0}),{key:"zem",col:`vec4 K=karta(vW.xz);float d_=smoothstep(900.,60.,distance(vW,cameraPosition)),n_=ns(vW.xz*.5)*.5+ns(vW.xz*.06)*.5;
 vec2 b_=abs(fract(vW.xz*.45+vec2(0.,.5*step(.5,fract(vW.x*.225))))-.5);diffuseColor.rgb*=.8+.35*n_-.12*smoothstep(.44,.5,max(b_.x,b_.y))*d_*d_;
 float dv_=smoothstep(.12,.0,max(K.b,K.r*.7))*smoothstep(.34,.72,fbm(vW.xz*.017)*.75+fbm(vW.xz*.12+4.)*.35)*smoothstep(1500.,2300.,length(vW.xz-vec2(500.,-300.)));diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.09,.17,.08),vec3(.2,.27,.1),n_)*(.8+.4*smoothstep(.25,.75,fbm(vW.xz*.16))),dv_*.9);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.105,.11,.14)*(.8+.4*n_),smoothstep(.2,.7,K.b));
 float gz_=smoothstep(.42,.62,K.g),tr_=ns(vW.xz*3.1)*.55+ns(vW.xz*vec2(9.,7.))*.45,ps_=step(.5,fract((vW.x+vW.z)*.11)),al_=1.-smoothstep(.02,.032,abs(ns(vW.xz*.013+7.)-.5));
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.35,.26)*(.8+.3*tr_),smoothstep(.12,.3,K.g)*(1.-smoothstep(.7,.95,K.b)));
 vec3 tv_=mix(vec3(.08,.2,.06),vec3(.24,.38,.10),n_)*mix(1.,(.55+.9*tr_)*(.93+.14*ps_),d_);vec2 cq_=vW.xz*2.8,ci_=floor(cq_);float ch_=h21(ci_),cv_=step(.72,ch_)*smoothstep(.3,.18,length(fract(cq_)-.5-.36*(vec2(fract(ch_*57.),fract(ch_*131.))-.5)))*d_*d_*smoothstep(.66,.74,ns(vW.xz*.11+3.));tv_=mix(tv_,mix(vec3(.75,.2,.2),vec3(.8,.7,.3),step(.5,ns(vW.xz*.07+9.))),cv_*.75);
 diffuseColor.rgb=mix(diffuseColor.rgb,mix(tv_,vec3(.42,.35,.26)*(.8+.3*tr_),al_*.85),gz_);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.88,.93,1.)*(.86+.16*n_),uSneg*(1.-.62*smoothstep(.3,.8,K.b)*(.6+.5*n_)));
 vec3 svet=(diffuseColor.rgb+.035)*(vec3(1.,.56,.24)*pow(K.r,1.1)*3.1+vec3(.15,.11,.17))*uNoch;`,em:"totalEmissiveRadiance+=svet;"});mm(f,S);let M=new Xt(f.geo(),m);M.receiveShadow=!0,t.add(M);let b=new Xt(x.geo(),n);t.add(b);let _=e.karta,y=document.createElement("canvas");y.width=y.height=_;let v=y.getContext("2d",{alpha:!1}),g=_/7200,T=D=>(D+3600)*g;v.fillStyle="#000",v.fillRect(0,0,_,_),v.globalCompositeOperation="lighter",v.fillStyle="#0f0";for(let D of i.parks){v.beginPath();for(let F of D.map(je))F.forEach((O,U)=>U?v.lineTo(T(O[0]),T(O[1])):v.moveTo(T(O[0]),T(O[1]))),v.closePath();v.fill("evenodd")}v.beginPath(),ho.forEach((D,F)=>F?v.lineTo(T(D[0]),T(D[1])):v.moveTo(T(D[0]),T(D[1]))),v.closePath(),v.fill(),v.globalCompositeOperation="source-over",v.strokeStyle="#00f",v.lineCap=v.lineJoin="round";let A=[],w=[];for(let D of i.roads){let F=je(D[2]);v.lineWidth=Math.max(1.2,D[0]*g),v.beginPath(),F.forEach((O,U)=>U?v.lineTo(T(O[0]),T(O[1])):v.moveTo(T(O[0]),T(O[1]))),v.stroke();for(let O=1;O<F.length;O++){let U=F[O-1],V=F[O],$=Math.hypot(V[0]-U[0],V[1]-U[1]);if($<8)continue;let nt=(V[0]-U[0])/$,dt=(V[1]-U[1])/$,W=(U[0]+V[0])/2,it=(U[1]+V[1])/2,pt=Math.abs(W)<1800&&Math.abs(it)<1800;if(!D[1]){let mt=pt?27:46,at=1;for(let ot=mt*.4;ot<$;ot+=mt)if(at=-at,A.push(U[0]+nt*ot-dt*at*(D[0]/2+1),U[1]+dt*ot+nt*at*(D[0]/2+1)),pt){let Lt=D[0]/2+2.2;l.push(U[0]+nt*(ot+9)+dt*at*Lt,U[1]+dt*(ot+9)-nt*at*Lt,Math.atan2(nt,dt))}}if(D[0]>=10&&$>45){for(let mt=0;mt<$;mt+=pt?34:60)if(We()<.7){let at=We()<.5?1:-1;w.push([at>0?U:V,at>0?V:U,We(),D[0]*.22])}}}}v.globalCompositeOperation="lighter";let R=document.createElement("canvas"),C=Math.ceil(27*g);R.width=R.height=C*2;let E=R.getContext("2d"),L=E.createRadialGradient(C,C,0,C,C,C);L.addColorStop(0,"rgba(255,0,0,.72)"),L.addColorStop(.3,"rgba(255,0,0,.36)"),L.addColorStop(.62,"rgba(255,0,0,.1)"),L.addColorStop(1,"rgba(255,0,0,0)"),E.fillStyle=L,E.fillRect(0,0,C*2,C*2);for(let D=0;D<A.length;D+=2)v.drawImage(R,T(A[D])-C,T(A[D+1])-C);let N=new hs(y);return N.flipY=!1,N.anisotropy=8,N.colorSpace=ii,se.uKarta.value=N,{fon:A,mash:w,MD:n,sluh:o,trot:l,trub:r,tm:a,OGOL:xy,dorogi:i.roads}}function Mm(i,t){let e=t.length,n=[],s=[],r=[];for(let[a,c,u,h]of t)for(let d of[-.75,.75])n.push(a[0],a[1],c[0],c[1]),s.push(u,h,d);let o=new pe;o.setAttribute("position",new zt(new Float32Array(e*6),3)),o.setAttribute("aA",new zt(n,4)),o.setAttribute("aB",new zt(s,3));let l=new Ti(o,new ke({uniforms:se,transparent:!0,depthWrite:!1,blending:ni,vertexShader:yh+"attribute vec4 aA;attribute vec3 aB;uniform float uT,uNoch;varying vec3 vW;void main(){vec2 d=aA.zw-aA.xy;float l=length(d);d/=l;float t=fract(aB.x+uT*(8.+4.*aB.x)/l);vec2 q=aA.xy+d*t*l+vec2(-d.y,d.x)*(aB.y+aB.z);vec3 P=vec3(q.x,3.9,q.y);vW=P;vec3 c=normalize(cameraPosition-P);float f=dot(c.xz,d);vC=mix(vec3(1.,.08,.04),vec3(1.,.9,.7),smoothstep(-.1,.1,f));vec4 v=viewMatrix*vec4(P,1.);gl_Position=projectionMatrix*v;float s=2.2*uPx/-v.z;gl_PointSize=clamp(s,1.4,40.);vA=min(1.,s/1.4)*uNoch*smoothstep(0.,.08,t)*smoothstep(1.,.92,t);}",fragmentShader:yh+"varying vec3 vW;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vC*(exp(-d*d*14.)*2.2+exp(-d*d*4.)*.3)*vA*exp(-distance(vW,cameraPosition)*.0009),1.);}"}));l.frustumCulled=!1,i.add(l)}var Bs,vm,_m,py,ho,Zi,my,je,gy,xy,yh,Na,Os=Fe(()=>{en();io();si();xf();xm();Bs=i=>new Ut(i),vm=["#e6b04c","#f0cd7e","#ecd9a0","#dd9478","#cf6d57","#a4bf98","#8fb2c4","#efe3cb","#dfa15e","#c4bbad","#e8b8a4","#86a89c","#d9c08c","#b9a58e","#e2c6b4","#a9b4b8"].map(Bs),_m=["#3f7a68","#96483a","#5d6b7d","#7b3f3a","#48636b","#4c4f58","#6f7f86","#5b6f5a"].map(Bs),py={1:Bs("#5fae9a"),2:Bs("#f0c65c"),3:Bs("#efd9a6")},ho=[[246,112],[284,150],[280,182],[160,268],[66,340],[-84,456],[-128,404],[-60,330],[40,250],[150,165]],Zi=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[],this.o=[],this.i=[]}v(t,e,n,s,r,o,l,a,c,u,h,d){return this.p.push(t,e,n),this.n.push(s,r,o),this.c.push(l.r,l.g,l.b),this.u.push(a,c),this.o.push(u,h,d),this.p.length/3-1}geo(){let t=new pe,e=(n,s,r)=>t.setAttribute(n,new zt(s,r));return e("position",this.p,3),e("normal",this.n,3),e("color",this.c,3),e("aU",this.u,2),e("aO",this.o,3),t.setIndex(this.i),t.computeBoundingSphere(),t}},my=(i,t)=>i.map((e,n)=>{let s=i[(n+i.length-1)%i.length],r=i[(n+1)%i.length],o=e[0]-s[0],l=e[1]-s[1],a=r[0]-e[0],c=r[1]-e[1],u=Math.hypot(o,l)||1,h=Math.hypot(a,c)||1;o/=u,l/=u,a/=h,c/=h;let d=1+l*c+o*a;return[e[0]+(-l-c)/d*t,e[1]+(o+a)/d*t]}),je=i=>{let t=[];for(let e=0;e<i.length;e+=2)t.push([i[e]/10,i[e+1]/10]);return t};gy=()=>new Nn(1.7,2.7,.9).translate(0,-.15,0),xy=()=>{let i=[[2,.28,1.2,0,1.3,0]].map(([t,e,n,s,r,o])=>new Nn(t,e,n).translate(s,r,o));for(let t of[-.45,.45])i.push(new ue(.16,.22,.6,5,1,!0).translate(t,1.72,0));return gi(i)};yh="uniform float uPx;varying vec3 vC;varying float vA;",Na=(i,t,e,n,s=0)=>{let r=new pe;r.setAttribute("position",new zt(t,3)),r.setAttribute("color",new zt(e,3));let o=new ke({uniforms:{...se,uR:{value:n},uM:{value:s}},transparent:!0,depthWrite:!1,blending:ni,vertexShader:yh+"attribute vec3 color;uniform float uR,uM,uT,uNoch,uMuz;varying vec3 vW;void main(){vC=color;vec4 v=viewMatrix*modelMatrix*vec4(position,1.);vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*v;float s=uR*uPx/-v.z;gl_PointSize=clamp(s,1.6*step(.01,uNoch),90.);vA=min(1.,s/1.6)*uNoch*(1.+.32*uMuz);if(uM>0.)vA*=.35+.65*sin(uT*2.+dot(position,vec3(3.1,7.7,5.3)))*.5+.5;}",fragmentShader:yh+Us+ks.replace("uniform float uT,uNoch","uniform float uT,uNoch")+"varying vec3 vW;void main(){float d=length(gl_PointCoord-.5)*2.;float a=exp(-d*d*22.)*2.6+exp(-d*d*4.)*.35;a*=smoothstep(1.,.7,d);float l=distance(vW,cameraPosition);gl_FragColor=vec4(vC*a*vA*exp(-l*(uTum.x*.8)),1.);}"}),l=new Ti(r,o);return i.add(l),l}});var bm,vy,Wn,vn,Xn,vf,Ji,cr,_f,bh,_y,Da,Sh=Fe(()=>{en();bm=(i,t,e)=>new B(i,t,e),vy=bm(0,1,0),Wn=(i,t,e,n,s,r,o=r,l=5)=>{let a=bm(s[0]-n[0],s[1]-n[1],s[2]-n[2]),c=a.length();if(c<.01)return;let u=new ue(o,r,c,l,1,!0);u.translate(0,c/2,0),u.applyQuaternion(new Ye().setFromUnitVectors(vy,a.normalize())),i.add(t,u,e,...n)},vn=(i,t,e,n,s,r,o=1,l=0,a={})=>{let c=(d,f,x)=>[n+(d*Math.cos(l)+x*Math.sin(l))*o,s+f*o,r+(-d*Math.sin(l)+x*Math.cos(l))*o];a.post&&(i.box(t,a.pc||e,n,s,r,1.1*o,a.post,1.1*o,l),s+=a.post);let u=new fs([[.46,0],[.36,.8],[.27,1.35],[.43,1.95],[.36,2.12],[.1,2.24]].map(d=>new ht(...d)),7);i.add(t,u,e,n,s,r,l,0,0,[o,o,o*.72]),i.add(t,new mi(.24,0),e,...c(0,2.46,.03),l,0,0,o);let h=a.ruka??1;if(Wn(i,t,e,c(.38,2,0),c(.72,h?2.5:1.5,.25),.12*o,.09*o,4),Wn(i,t,e,c(-.38,2,0),c(-.5,1.3,.22),.12*o,.09*o,4),a.zhezl&&Wn(i,t,a.zc||e,c(.74,0,.27),c(.74,3.2,.27),.05*o,.05*o,3),a.kryl)for(let d of[-1,1]){let f=new Oe([[0,0],[d*.5,.9],[d*1.15,1.5],[d*1.2,.6],[d*.8,-.4],[d*.25,-.8]].map(S=>new ht(...S))),x=new tn(f,{depth:.1,bevelEnabled:!1});i.add(t,x,e,...c(0,1.7,-.32),l,0,0,o)}},Xn=(i,t,e,n,s,r,o=0,l={})=>{let a=l.c||"#f3e7cf",c=(h,d)=>[t+h*Math.cos(o)+d*Math.sin(o),n-h*Math.sin(o)+d*Math.cos(o)],u=(h,d,f,x,S,p,m,M)=>{let b=c(f,S);i.box(h,d,b[0],x,b[1],p,m,M,o)};u("kamen",a,0,e-.35,.1,s+.9,r+.7,.35),u(l.tm?"kamen":"svet",l.tm?"#3d4658":l.st||"#d98a45",0,e,.2,s,r,.3),u("kamen",a,0,e,.3,.14,r,.2);for(let h of l.per||[.36,.68])u("kamen",a,0,e+r*h,.3,s,.13,.2);if(u("kamen",a,0,e-.6,.3,s+1.2,.35,.8),l.arka){let h=new ue(s/2,s/2,.3,12,1,!1,-Math.PI/2,Math.PI),d=c(0,.2);i.add(l.tm?"kamen":"svet",h,l.tm?"#3d4658":l.st||"#d98a45",d[0],e+r,d[1],o,-Math.PI/2);let f=c(0,.25);i.add("kamen",new Pe(s/2+.22,.24,5,12,Math.PI),a,f[0],e+r,f[1],o)}else if(l.front!==0){let h=c(0,.3);i.front("kamen",a,h[0],e+r+.45,h[1],s+1.5,.95,.7,o)}},vf=(i,t,e,n,s,r,o,l,a=0,c=11)=>{for(let u=0;u<c;u++){let h=(u-(c-1)/2)/(c/2),d=(l*(1-Math.abs(h))-.5)/2.9;if(d<.25)continue;let f=h*o/2;vn(i,t,e,n+f*Math.cos(a),s+.15,r-f*Math.sin(a),d,a+(u*37%5-2)*.18,{ruka:u%2})}},Ji=(i,t,e,n,s,r=1.1,o=2,l=.07)=>{let a=Math.hypot(s[0]-n[0],s[1]-n[1],s[2]-n[2]),c=Math.max(1,Math.round(a/o));for(let u of[.5,1])Wn(i,t,e,[n[0],n[1]+r*u,n[2]],[s[0],s[1]+r*u,s[2]],l,l,3);for(let u=0;u<=c;u++){let h=u/c,d=[0,1,2].map(f=>n[f]+(s[f]-n[f])*h);Wn(i,t,e,d,[d[0],d[1]+r,d[2]],l,l,3)}},cr=(i,t,e,n,s,r,o,l=0)=>{let a=(h,d)=>[t+h*Math.cos(r)+d*Math.sin(r),n-h*Math.sin(r)+d*Math.cos(r)],c=new Oe;c.absarc(0,0,s,0,Math.PI,!1),i.add("kamen",new tn(c,{depth:.5,bevelEnabled:!1,curveSegments:10}),o,t,e,n,r);let u=a(0,.55);if(i.add("kamen",new Pe(s,s*.1+.08,5,14,Math.PI),"#fbe9cf",u[0],e,u[1],r),l){let h=a(0,.5);bh(i,h[0],e+.1,h[1],s*1.1,s*.8,r,0)}},_f=(i,t,e,n,s,r)=>{let o=(u,h)=>[t+u*Math.cos(r)+h*Math.sin(r),n-u*Math.sin(r)+h*Math.cos(r)],l=o(0,.15);i.add("svet",new ue(s,s,.3,20),"#fff0d0",l[0],e,l[1],r,Math.PI/2),i.add("zoloto",new Pe(s,s*.1,5,20),"#ffd27a",...(u=>[u[0],e,u[1]])(o(0,.3)),r);let a=o(0,.36);i.add("kamen",new Nn(s*.12,s*.8,.08),"#2a211c",a[0],e+s*.32,a[1],r);let c=o(s*.24,.36);i.add("kamen",new Nn(s*.55,s*.13,.08),"#2a211c",c[0],e,c[1],r)},bh=(i,t,e,n,s,r,o,l=1)=>{let a=(h,d)=>[t+h*Math.cos(o)+d*Math.sin(o),n-h*Math.sin(o)+d*Math.cos(o)],c=(h,d,f,x,S,p,m,M)=>{let b=a(f,S);i.box(h,d,b[0],x,b[1],p,m,M,o)};l&&c("kamen","#fbe9cf",0,e-.35,0,s+.8,r+.7,.3),c("kamen","#e2ab45",0,e,.1,s,r,.35),c("kamen","#4f9bb0",0,e,.14,s,r*.22,.35);let u=["#2d62b8","#b8323a","#2f8a6a","#7a3f94"];for(let h=-1;h<=1;h++){let d=h?.72:.9,f=h*s*.3,x=r*d;c("kamen",u[(h+1+(s*7|0))%4],f,e+r*.04,.24,s*.2,x*.66,.35),c("kamen","#f2d9b8",f,e+r*.04+x*.68,.28,s*.09,x*.16,.35);let S=a(f,.3);i.add("zoloto",new ue(s*.095,s*.095,.2,10),"#ffd27a",S[0],e+r*.04+x*.78,S[1],o,Math.PI/2)}},_y={\u041F:"111101101101101",\u0415:"111100110100111",\u0422:"111010010010010",\u0420:"110101110100100",\u0423:"101101011001110",\u0412:"110101110101110",\u041E:"111101101101111",\u041C:"101111111101101",\u041A:"101110100110101",\u0410:"010101111101101",\u0418:"101101111111101",\u041D:"101101111101101",\u042F:"011101011101101",P:"110101110100100",E:"111100110100111",T:"111010010010010",R:"110101110110101",O:"111101101101111",I:"111010010010111",M:"101111111101101",C:"111100100100111",A:"010101111101101",H:"101101111101101",N:"111101101101101",S:"111100111001111",U:"101101101101111",D:"110101101101110"},Da=(i,t,e,n,s,r,o,l="#e7c877")=>{let a=(t.length*4-1)*r;[...t].forEach((c,u)=>{let h=_y[c];if(h)for(let d=0;d<5;d++){let f=0;for(;f<3;){if(h[d*3+f]!=="1"){f++;continue}let x=f;for(;x<3&&h[d*3+x]==="1";)x++;let S=(u*4+(f+x)/2)*r-a/2;i.box("zoloto",l,e+S*Math.cos(o),n+(4-d)*r,s-S*Math.sin(o),(x-f)*r,r,.12,o),f=x}}})}});function Sm(i,t,e,n,s){let r=(p,m)=>i.b.find(M=>M[4][0][0]===p&&M[4][0][1]===m),o="#d8ccb0",l="#ffc24d",a="#c9b189",c=(p,m,M,b,_,y=1)=>vn(p,"kamen",_,m,M,b,y*.95,m*7+b,{ruka:Math.abs(m+b|0)%2}),u=(p,m,M)=>{for(let b=0;b<m.length;b++){let _=m[b],y=m[(b+1)%m.length],v=Math.hypot(y[0]-_[0],y[1]-_[1]);if(v<3)continue;let g=(y[0]-_[0])/v,T=(y[1]-_[1])/v,A=T,w=-g,R=Math.atan2(-T,g);M(v,(C,E)=>[_[0]+g*C+A*E,_[1]+T*C+w*E],R,A,w)}},h="#e3dabf",d=r(4492,-2626);if(d){let p=je(d[4][0]);t(0,0,0,m=>{let M=d[1]/10;u(m,p,(A,w,R)=>{for(let[E,L,N,D]of[[8.6,.7,1.2,h],[M-.9,1.2,2.2,h],[M+.3,1.1,1,h]]){let F=w(A/2,N/2-.2);m.box("kamen",D,F[0],E,F[1],A+(N>1.4?1:.2),L,N,R)}let C=Math.max(1,Math.round(A/5.4));for(let E=0;E<=C;E++){let L=.7+(A-1.4)*E/C,N=w(L,.75);if(m.cyl("kamen",h,N[0],0,N[1],.58,.5,8.6,8),m.cyl("kamen",h,N[0],9.4,N[1],.62,.5,M-11.4,8),m.box("kamen",l,N[0],M-2,N[1],1.5,1.1,1.5,R),(E%2===0||C<3)&&c(m,N[0],M+1.4,N[1],"#94805c",1.15),A>14&&E%3===1){let D=w(L,-4.5);m.box("kamen","#c9b189",D[0],M,D[1],1.5,3.6,1.1,R),m.box("kamen","#7d4a3a",D[0],M+3.6,D[1],1.8,.5,1.4,R)}}});let b=431.9,_=-86.6,y=.63,v=(A,w)=>[b+A*Math.cos(y)+w*Math.sin(y),_-A*Math.sin(y)+w*Math.cos(y)],g=(A,w,R,C,E,L,N,D)=>{let F=v(R,E);m.box(A,w,F[0],C,F[1],L,N,D,y)};g("kamen","#5fae9a",0,0,1.2,30,M+2,3.4);for(let A of[-11.4,-7,-3.4,3.4,7,11.4]){let w=v(A,3.6);m.cyl("kamen",h,w[0],0,w[1],.8,.7,9,10),m.cyl("kamen",h,w[0],9.8,w[1],.8,.66,M-10,10),c(m,w[0],M+5.6,w[1],a,1.3)}g("kamen",h,0,9,2.4,31,.9,4.6),g("kamen",h,0,M-.6,2.4,31.6,1.4,4.8),g("kamen",h,0,M+.8,1.4,30,4.4,3);for(let A of[-9.2,0,9.2]){g("svet","#ff9a3c",A,0,2.95,3.6,5.2,.2);let w=v(A,2.95);m.add("svet",new ue(1.8,1.8,.2,16),"#ff9a3c",w[0],5.2,w[1],y,Math.PI/2),g("svet","#ffc06a",A,11.2,2.95,2.2,5.6,.2)}let T=v(0,3);m.add("svet",new ue(1.5,1.5,.3,20),"#fff0cc",T[0],M+2.9,T[1],y,Math.PI/2)}),e(431.9,-86.6,.63,0,1.6,32,5,34)}let f=r(4509,1700),x=r(5858,855);t(0,0,0,p=>{for(let m of[f,x])if(m){let M=m[1]/10,b=je(m[4][0]);u(p,b,(_,y,v,g,T)=>{let A=y(_/2,0);if(_<4||Math.hypot(A[0]-492,A[1]+5)>142||(A[0]-492)*g+(A[1]+5)*T>0)return;for(let[R,C,E]of[[5.4,.6,1],[M-.6,1.2,1.7],[M+.6,.9,.9]]){let L=y(_/2,E/2-.2);p.box("kamen",o,L[0],R,L[1],_+.3,C,E,v)}let w=Math.max(1,Math.round(_/4.2));for(let R=0;R<=w;R++){let C=y(.8+(_-1.6)*R/w,.6);p.cyl("kamen",o,C[0],6,C[1],.62,.54,M-6.6,8)}})}});{let M=Math.atan2(-.583,-.812);t(571,102.6,M,b=>{let _="#f0c65c",A=new Oe([[-14,0],[-7.2,0],[-7.2,9.5]].map(N=>new ht(...N)));A.absarc(0,9.5,7.2,Math.PI,0,!0);for(let N of[[7.2,0],[28/2,0],[28/2,25],[-28/2,25]])A.lineTo(...N);let w=new tn(A,{depth:12,bevelEnabled:!1,curveSegments:14});b.add("kamen",w,_,0,0,-6);let R=new Oe;R.absarc(0,0,7.2+1.3,0,Math.PI,!1),R.absarc(0,0,7.2,Math.PI,0,!0);let C=new tn(R,{depth:.7,bevelEnabled:!1,curveSegments:16});for(let N of[6,-6.7])b.add("kamen",C,o,0,9.5,N);for(let N of[6.5,-6.5]){for(let D of[-12.8,-9.4,9.4,12.8])b.kol("kamen",o,D,4,N,.8,14.5,10);for(let D of[-11.1,11.1])b.box("kamen",o,D,0,N,6,4,1.8),b.box("kamen","#8b6b45",D,8.6,N*.95,1.4,5,.5);b.box("kamen",o,0,18.4,N,29,1.1,2)}b.box("kamen",o,0,25-.2,0,28+1.4,1.2,14),b.box("kamen",_,0,26,0,17,3.4,9),b.box("kamen",o,0,25+4.4,0,18,.7,10);for(let N of[-3.5,0,3.5])for(let D of[-1,1])b.box("svet","#ffb45e",D*(7.2-.15),5.6,N,.3,2.2,1.1);b.add("svet",new Ue(.9,10,8),"#ffd08a",0,9.5+4.4,0);let E=25+5.1,L="#c08a3e";for(let N=0;N<6;N++){let D=(N-2.5)*2.15,F=Math.abs(N-2.5)*.22;b.box("zoloto",L,D,E+1.7,1.5-F,.95,1.25,2.9,0,-.12),b.box("zoloto",L,D,E+2.7,3.1-F,.6,1.9,.85,0,.5),b.box("zoloto",L,D,E+4.1,3.9-F,.5,.65,1.3,0,.35);for(let[O,U]of[[-.3,.4],[.3,.4],[-.3,2.5],[.3,2.5]])b.box("zoloto",L,D+O,E,U-F,.24,1.9,.26)}b.box("zoloto",L,0,E+1.1,-2.2,3.2,2,2.2);for(let N of[-1,1])b.add("zoloto",new Pe(1.15,.2,6,16),L,N*1.8,E+1.2,-2.2,Math.PI/2);b.lat("zoloto",L,0,E+3,-2.2,[[1.05,0],[.62,1.9],[.72,3],[.25,3.7],[.01,3.8]],10),b.add("zoloto",new Ue(.52,10,8),L,0,E+7.2,-2.2);for(let N of[-1,1])b.box("zoloto",L,N*1.7,E+4.8,-2.6,2.9,1.5,.22,0,0,N*.75),b.box("zoloto",L,N*2.5,E+6.1,-2.7,1.7,1.1,.2,0,0,N*1.05);b.box("zoloto",L,1.15,E+6.2,-1.7,.28,3.2,.28,0,0,-.35),b.add("zoloto",new Pe(.7,.16,6,14),L,1.8,E+9.8,-1.7);for(let N of[-1,1])b.box("zoloto",L,N*6.7,E,1.4,.8,3,.8),b.add("zoloto",new Ue(.45,8,6),L,N*6.7,E+3.4,1.4)}),e(571,102.6,M,0,0,29,14,29),e(571,102.6,M,0,0,18,10,41)}let S=[[357,-14],[438,-73],[511,-126],[533,-94],[586,-60],[597,-30],[595,44],[585,66],[565,90],[543,104],[519,108],[466,93],[455,80],[400,38]];t(0,0,0,p=>{let m=new Hi(new Oe(S.map(g=>new ht(g[0],-g[1]))));m.rotateX(-Math.PI/2),p.add("most",m,"#5d4a50",0,.22,0);let M=(g,T)=>{let A=!1;for(let w=0,R=S.length-1;w<S.length;R=w++){let C=S[w],E=S[R];C[1]>T!=E[1]>T&&g<(E[0]-C[0])*(T-C[1])/(E[1]-C[1])+C[0]&&(A=!A)}return A},b=(g,T,A,w)=>{let R=null;for(let C=-170;C<=171;C+=2){let E=M(g+A*C,T+w*C);if(E&&R===null&&(R=C),(!E||C>=170)&&R!==null){let L=C-R;L>8&&p.box("most","#a88f86",g+A*(R+L/2),.24,T+w*(R+L/2),L,.06,.9,Math.atan2(-w,A)),R=null}}},_=.809,y=-.588;for(let g=-7;g<=7;g++)b(492-y*g*18,-5+_*g*18,_,y),b(492+_*g*18,-5+y*g*18,-y,_);for(let[g,T]of[[16,17.4],[27,28]]){let A=new Ko(g,T,48);A.rotateX(-Math.PI/2),p.add("most",A,"#d8bfa8",492,.34,-5)}let v=(g,T,A=5.4)=>{p.cyl("kamen","#3b3a44",g,0,T,.24,.13,A,6),p.box("kamen","#3b3a44",g,0,T,.9,.6,.9);for(let R of[-.75,0,.75])p.add("svet",new Ue(R?.34:.42,8,6),"#ffd694",g+R*_,A+(R?0:.5),T+R*y);let w=new $s(4.6,20);w.rotateX(-Math.PI/2),p.add("most",w,"#e0b48a",g,.29,T)};for(let[g,T]of[[-9,-9],[9,-9],[9,9],[-9,9]])v(492+g*_-T*y,-5+g*y+T*_,6.2);for(let g=0;g<S.length;g++){let T=S[g],A=S[(g+1)%S.length],w=Math.hypot(A[0]-T[0],A[1]-T[1]),R=Math.max(1,Math.round(w/17));for(let C=0;C<R;C++){let E=C/R,L=T[0]+(A[0]-T[0])*E,N=T[1]+(A[1]-T[1])*E,D=Math.hypot(500-L,-N);v(L+(500-L)/D*4,N-N/D*4)}}})}var Tm=Fe(()=>{en();Os();Sh()});function yy(){let i=(e,n,s,r="")=>ve(new Ie({vertexColors:!0,...n}),{key:e,vp:wm,v:"vNw=normalize(mat3(modelMatrix)*normal);",fp:wm,col:`diffuseColor.rgb*=.9+.18*ns(vW.xz*.5+vW.y*.7);${r}diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.94,.97,1.),uSneg*smoothstep(.45,.8,vNw.y)*.85);`,em:s}),t="float vv_=.55+.45*dot(vNw,normalize(vec3(.5,-.35,.75)));";return{kamen:i("kamen",{roughness:.85,metalness:0},t+"totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.70,.40)*uFlud*(.42+1.35*vv_*vv_)*(.75+.5*exp(-max(vW.y-6.,0.)/22.));"),zoloto:i("zoloto",{roughness:.27,metalness:1},t+"totalEmissiveRadiance+=vec3(1.,.60,.14)*uFlud*(.10+.75*pow(vv_,3.));"),most:i("most",{roughness:.7,metalness:.1},"totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.62,.3)*uFlud*(vNw.y>.6?.55:.38);"),svet:ve(new Qn({vertexColors:!0}),{key:"svet",col:"diffuseColor.rgb*=.25+2.2*uNoch;"})}}function My(i){let t=p=>p.map(m=>[m[0]/10,m[1]/10]),e="#cdbb98",n="#e6d8ba",s="#2c2430",r="#5d8576",o=[[9464,4687],[9467,4747],[9504,4866],[9523,4909],[9576,4984],[9610,5024],[9654,5067],[9713,5105]],l=[[9579,4679],[9586,4719],[9614,4796],[9660,4870],[9689,4909],[9759,4974]],a=[[10029,5066],[10106,5058],[10179,5035],[10249,4997],[10301,4956],[10367,4892],[10384,4867],[10412,4807],[10445,4692]],c=[[10046,5184],[10136,5173],[10229,5139],[10281,5113],[10333,5077],[10380,5035],[10423,4984],[10524,5015],[10550,4860],[10578,4739]].filter((p,m)=>m!==7&&m!==8),u=[[9464,4687],[9369,4651],[9466,4402],[9619,4450],[9599,4503],[9582,4570],[9579,4679]],h=[[10423,4984],[10524,5015],[10578,4739],[10445,4692],[10412,4807]],d=[[9759,4974],[9786,4906],[10050,4989],[10029,5066],[10046,5184],[9998,5182],[9985,5228],[10084,5257],[10061,5339],[10095,5387],[10091,5441],[10061,5485],[10010,5489],[9989,5556],[9905,5531],[9877,5630],[9831,5617],[9805,5704],[9570,5632],[9599,5540],[9556,5525],[9587,5435],[9356,5365],[9344,5402],[9285,5384],[9295,5348],[9243,5332],[9330,5040],[9391,5057],[9406,5016],[9454,5031],[9444,5069],[9699,5146],[9713,5105]],f=(p,m)=>{let M=[0];for(let _=1;_<p.length;_++)M.push(M[_-1]+Math.hypot(p[_][0]-p[_-1][0],p[_][1]-p[_-1][1]));let b=[];for(let _=0;_<m;_++){let y=M[M.length-1]*_/(m-1),v=1;for(;v<p.length-1&&M[v]<y;)v++;let g=(y-M[v-1])/(M[v]-M[v-1]);b.push([p[v-1][0]+(p[v][0]-p[v-1][0])*g,p[v-1][1]+(p[v][1]-p[v-1][1])*g])}return b},x=p=>p.reduce((m,M,b)=>b?m+Math.hypot(M[0]-p[b-1][0],M[1]-p[b-1][1]):0,0),S=(p,m,M)=>p.map((b,_)=>[b[0]+(m[_][0]-b[0])*M,b[1]+(m[_][1]-b[1])*M]);i(0,0,0,p=>{let m=(E,L,N,D)=>{let F=new tn(new Oe(E.map(O=>new ht(O[0],-O[1]))),{depth:D,bevelEnabled:!1});F.rotateX(-Math.PI/2),p.add("kamen",F,L,0,N,0)},M=(E,L)=>{E=t(E),L=t(L);let N=30,D=f(E,N),F=f(L,N),O=(U,V)=>[...S(D,F,U),...S(D,F,V).reverse()];m(O(-.03,1.03),"#a99a80",0,1.6),m(O(.42,.58),"#8a7a5e",1.6,13),m(O(0,1),n,14.4,1.3),m(O(.03,.97),e,15.7,2.2),m(O(-.05,1.05),n,17.9,.8),m(O(.05,.95),r,18.7,.5);for(let[U,V]of[[D,.08],[F,.08]]){let $=U===D?F:D,nt=S(U,$,V),dt=Math.round(x(nt)/3.7);f(nt,dt).forEach(W=>p.kol("kamen","#f1e4c8",W[0],1.6,W[1],.72,12.8,8))}for(let U of[.41,.59])f(S(D,F,U),Math.round(x(D)/7.4)).forEach(V=>p.box("svet","#a8622c",V[0],3,V[1],.5,5,.5))};M(o,l),M(a,c);let b=(E,L,N)=>{E=t(E),m(E,"#a99a80",0,1.6),m(E,e,1.6,L-1.6),m(E,n,L-4.6,.9),m(E,n,L,1),m(E,r,L+1,.4);let D=E.reduce((F,O,U)=>{let V=E[(U+1)%E.length];return F+O[0]*V[1]-V[0]*O[1]},0)>0?1:-1;E.forEach((F,O)=>{let U=E[(O+1)%E.length],V=Math.hypot(U[0]-F[0],U[1]-F[1]);if(V<4)return;let $=(U[0]-F[0])/V,nt=(U[1]-F[1])/V,dt=nt*D,W=-$*D,it=-Math.atan2(nt,$),pt=Math.max(1,Math.round(V/5));for(let mt=0;mt<=pt;mt++){let at=.7+(V-1.4)*mt/pt;p.box("kamen",n,F[0]+$*at+dt*.3,1.6,F[1]+nt*at+W*.3,1.3,L-6,.8,it)}if(N)for(let mt=0;mt<pt;mt++){let at=.7+(V-1.4)*(mt+.5)/pt,ot=F[0]+$*at+dt*.12,Lt=F[1]+nt*at+W*.12;Xn(p,ot,5,Lt,1.7,7,it+(D>0?Math.PI:0),{c:n,tm:(O*3+mt)%3===0,st:"#c47a38"})}})};b(d,19.5,!0),b(u,19.5,!1),b(h,19.5,!1);let _=[978.6,490.6],y=[1005,498.9],v=Math.hypot(y[0]-_[0],y[1]-_[1]),g=(y[0]-_[0])/v,T=(y[1]-_[1])/v,A=T,w=-g,R=-Math.atan2(T,g);for(let E=0;E<2;E++)for(let L=0;L<6;L++){let N=1.6+(v-3.2)*L/5,D=1.8+E*4;p.kol("kamen","#f1e4c8",_[0]+g*N+A*D,1.6,_[1]+T*N+w*D,.95,14,10)}let C=[(_[0]+y[0])/2+A*3.6,(_[1]+y[1])/2+w*3.6];p.box("kamen","#a99a80",C[0],0,C[1],v+2,1.6,9,R),p.box("kamen",n,C[0],15.4,C[1],v+1,3.4,8,R),p.front("kamen",n,C[0],18.8,C[1],v+2,5.6,8.6,R)})}function Am(i,t,e){i.parts=i.parts.filter(a=>{let c=a[7][0]/10-1716,u=a[7][1]/10+1836,h=a[7][0]/10-921.6,d=a[7][1]/10+1814.7,f=a[7][0]/10-946,x=a[7][1]/10+1797;return Math.hypot(c,u)>62&&Math.hypot(h,d)>1&&!(a[1]>380&&Math.hypot(f,x)<12)});let n=yy(),s=_h(),r=(a,c,u,h,d=3)=>{let f=new Te,x=new Sn;return f.position.set(a,d,c),f.rotation.y=u,h(x,f),x.mesh(n,f),t.add(f),f},o=(a,c,u,h,d,f,x,S)=>{let p=Math.cos(u),m=Math.sin(u);e.push({x:a+h*p+d*m,z:c-h*m+d*p,w:f,d:x,ry:u,h:S})},l=(a,c,u,h)=>e.push({x:a,z:c,r:u,h});{r(-48,547,.635,h=>{let d="#cfc4b4",f="#bdb0a2",x="#a25a49",S="#5d7a6a";h.box("kamen",f,0,0,0,96,2,60),h.box("kamen",f,0,0,0,50,2,84),h.box("kamen",d,0,2,0,68,24,46),h.box("kamen",d,0,2,0,38,24,56),h.box("kamen","#ded3c2",0,24.5,0,70,2.2,48),h.box("kamen","#ded3c2",0,24.5,0,40,2.2,58),h.box("kamen",d,0,26.7,0,64,5,42),h.box("kamen","#ded3c2",0,31,0,65,1,43);for(let p of[-1,1])for(let m=-30;m<=30;m+=6)Math.abs(m)>19&&h.box("kamen","#e2d8c8",m,2,p*23.2,1.6,22,.8);for(let p of[-1,1]){for(let m of[-27,-21.5,21.5,27])Xn(h,m,7,p*23,2.4,9,p>0?0:Math.PI,{c:"#e2d8c8",tm:m===27||m===-21.5});h.box("kamen","#8a7560",0,2,p*28.2,6.4,13.4,.8),h.box("kamen","#4a3324",0,2,p*28.4,4.8,12,.9);for(let m of[-1.2,1.2])for(let M=0;M<3;M++)h.box("zoloto","#a9793c",m,3+M*3.6,p*28.7,1.8,2.8,.6);for(let m of[-33,33])vn(h,"kamen","#6b5a48",m,31.2,p*22,1.7,p>0?0:Math.PI,{kryl:1})}for(let p of[-1,1]){for(let m=0;m<8;m++)h.kol("kamen",x,-17.5+m*5,2,p*38.5,1.05,18);for(let m of[0,1.5,5.5,7])h.kol("kamen",x,-17.5+m*5,2,p*33,1.05,18);h.box("kamen","#ded3c2",0,20,p*34.5,40,4,12),h.front("kamen","#cbbfae",0,24,p*34.5,41,8.5,12.6),vf(h,"kamen","#7c6448",0,24.1,p*41,37,7.6,p>0?0:Math.PI,13);for(let m of[-19.5,0,19.5])vn(h,"kamen","#6d5b49",m,24+(m?0:8.3),p*39.6,1.5,p>0?0:Math.PI,{kryl:!m,zhezl:!m})}for(let p of[-1,1]){for(let m=0;m<8;m++)h.kol("kamen",x,p*44,2,-17.5+m*5,1.05,18);h.box("kamen","#ded3c2",p*40,20,0,12,4,40),h.front("kamen","#cbbfae",p*40,24,0,41,8.5,12.6,Math.PI/2),vf(h,"kamen","#7c6448",p*46.5,24.1,0,37,7.6,p*Math.PI/2,13),h.box("kamen","#4a3324",p*34.3,2,0,.9,12,4.8);for(let m of[-19.5,0,19.5])vn(h,"kamen","#6d5b49",p*45,24+(m?0:8.3),m,1.5,p*Math.PI/2,{kryl:!m})}h.box("kamen",d,0,31,0,31,5,31),h.cyl("kamen",f,0,36,0,15.6,15.6,3,48),h.cyl("kamen",d,0,39,0,10.6,10.6,14,48);for(let p=0;p<24;p++){let m=p/24*Math.PI*2;h.kol("kamen",x,Math.cos(m)*13.7,39,Math.sin(m)*13.7,.72,12.4,9),p%2&&h.box("svet","#ffb45e",Math.cos(m)*10.7,41.5,Math.sin(m)*10.7,.5,7,2,-m)}h.cyl("kamen","#e6dccb",0,51.4,0,15,15.3,2.4,48),h.cyl("kamen","#e6dccb",0,53.8,0,15,15,.5,48);for(let p=0;p<24;p++){let m=(p+.5)/24*Math.PI*2;vn(h,"kamen","#6b5a48",Math.cos(m)*14.4,54.1,Math.sin(m)*14.4,1.15,Math.PI/2-m,{ruka:p%2})}h.cyl("kamen",d,0,53,0,11.4,11.4,11,48);for(let p=0;p<12;p++){let m=p/12*Math.PI*2;h.box("svet","#ff9f4a",Math.cos(m)*11.2,56,Math.sin(m)*11.2,.8,5.5,2.2,-m),h.box("kamen","#e6dccb",Math.cos(m+.26)*11.5,54,Math.sin(m+.26)*11.5,.8,9.5,1.4,-m-.26)}h.cyl("kamen","#e6dccb",0,63.4,0,12.6,12.9,1.6,48),h.lat("zoloto","#ffc24d",0,65,0,hr(12.6,16.6,16),48);for(let p=0;p<24;p++){let m=p/24*Math.PI*2;for(let M=0;M<7;M++){let b=M/8*Math.PI/2,_=(M+1)/8*Math.PI/2,y=Gs(Math.cos(m)*12.7*Math.cos(b),65+16.7*Math.sin(b),Math.sin(m)*12.7*Math.cos(b)),v=Gs(Math.cos(m)*12.7*Math.cos(_),65+16.7*Math.sin(_),Math.sin(m)*12.7*Math.cos(_)),g=new ue(.2,.2,y.distanceTo(v),4);g.applyQuaternion(new Ye().setFromUnitVectors(Gs(0,1,0),v.clone().sub(y).normalize()));let T=y.add(v).multiplyScalar(.5);h.add("zoloto",g,"#ffe09a",T.x,T.y,T.z)}}h.cyl("zoloto","#ffd27a",0,81,0,3.6,3.6,1.2,16),h.cyl("kamen","#efe4d0",0,82,0,2.2,2.2,7,12);for(let p=0;p<8;p++){let m=p/8*Math.PI*2;h.kol("kamen","#efe4d0",Math.cos(m)*3,82,Math.sin(m)*3,.32,7,6)}h.cyl("zoloto","#ffd27a",0,89,0,3.6,3.4,.8,16),h.lat("zoloto","#ffc24d",0,89.8,0,hr(3,4,6),16),h.add("zoloto",new Ue(.9,10,8),"#ffd27a",0,94.4,0),gs(h,0,95,0,1.1);for(let p of[-1,1])for(let m of[-1,1]){let M=p*25.5,b=m*15.5;h.box("kamen",d,M,31,b,9.6,3,9.6),h.cyl("kamen",d,M,34,b,2.6,2.6,9,12);for(let _=0;_<8;_++){let y=(_+.5)/8*Math.PI*2;h.kol("kamen",x,M+Math.cos(y)*4,34,b+Math.sin(y)*4,.45,8.4,7)}h.cyl("kamen","#ded3c2",M,42.4,b,4.9,5,1.4,20),h.lat("zoloto","#ffc24d",M,43.8,b,hr(4.3,5.4,8),20),h.cyl("zoloto","#ffd27a",M,49,b,.8,.5,1.8,8),gs(h,M,50.5,b,.6),h.box("svet","#ffb45e",M,36,b,3.8,4.5,3.8)}}),o(-48,547,.635,0,0,98,48,38),o(-48,547,.635,0,0,44,88,38),o(-48,547,.635,0,0,34,34,42),l(-48,547,17,60),l(-48,547,13.5,84),l(-48,547,5,105);for(let h of[-1,1])for(let d of[-1,1])o(-48,547,.635,h*25.5,d*15.5,11,11,55)}{let a=new Zi;for(let f of i.spec.\u0410\u0434\u043C\u0438\u0440\u0430\u043B\u0442\u0435\u0439\u0441\u0442\u0432\u043E||[])Mh(a,f.map(je),3,15,4,Ua("#f2bf4a"),Ua("#54786c"),.3,.95);let c=new Xt(a.geo(),s);c.castShadow=c.receiveShadow=!0,t.add(c);let u=93,h=172,d=.652;r(u,h,d,f=>{let x="#c8923a",S="#d6c8ac";f.box("kamen",x,0,0,0,27,25,25),f.box("kamen",S,0,24,0,28.5,1.8,26.5),f.box("kamen",S,0,17.5,0,28,1,26);for(let p of[-1,1]){let m=p>0?0:Math.PI;f.box("svet","#7a3f1c",0,0,p*12.4,7,8,.8),f.add("svet",new ue(3.5,3.5,.8,24),"#7a3f1c",0,8,p*12.4,0,Math.PI/2),f.add("kamen",new Pe(3.9,.42,6,18,Math.PI),S,0,8,p*12.9);for(let M of[-1,1])f.box("kamen",S,M*3.9,0,p*12.9,.8,8,.7),vn(f,"kamen","#e9dfca",M*2.6,12.4,p*12.9,1.2,m+M*.5,{kryl:1}),vn(f,"kamen","#e9dfca",M*8.8,0,p*15,2,m,{post:3.2,pc:"#b9a98c"}),f.add("kamen",new Ue(1.7,12,9),"#e9dfca",M*8.8,10.2,p*15);for(let M=0;M<11;M++)vn(f,"kamen","#e9dfca",-10+M*2,18.7,p*12.8,1.35+.2*(M%2),m+(M%3-1)*.4,{ruka:M%2,zhezl:M===5});f.box("kamen",S,0,18.4,p*13,26,.3,1.2);for(let M of[-9.5,9.5])f.box("kamen",S,M,3,p*12.7,4.4,7,1.2)}f.box("kamen",x,0,25.8,0,12,12,12);for(let p=0;p<7;p++){let m=-8+p*16/6;for(let M of[-1,1])f.kol("kamen",S,m,25.8,M*8,.62,10.6,8),p&&p<6&&f.kol("kamen",S,M*8,25.8,m,.62,10.6,8)}f.box("kamen",S,0,36.4,0,18.4,1.8,18.4);for(let p=0;p<7;p++){let m=-8+p*16/6;for(let M of[-1,1])vn(f,"kamen","#d8ccb2",m,38.2,M*8.2,1.1,M>0?0:Math.PI,{ruka:p%2}),p&&p<6&&vn(f,"kamen","#d8ccb2",M*8.2,38.2,m,1.1,M*Math.PI/2,{ruka:p%2})}f.box("kamen",x,0,38,0,10,4.6,10),f.lat("zoloto","#ffc24d",0,42.4,0,[[6.2,0],[6,1.4],[5,3],[3.6,4.2],[3.1,4.8]],8),f.cyl("kamen",S,0,47,0,2.9,2.9,3.4,8),f.cyl("zoloto","#ffc24d",0,50.2,0,2.7,.16,19.5,8),f.add("zoloto",new Ue(.7,10,8),"#ffd27a",0,68,0);for(let p=0;p<4;p++){let m=p*Math.PI/2;_f(f,Math.sin(m)*5.3,44.6,Math.cos(m)*5.3,1.25,m)}{let p=new Oe([[-1.9,.5],[-1.3,0],[1.3,0],[2.1,.7]].map(m=>new ht(...m)));f.add("zoloto",new tn(p,{depth:.4,bevelEnabled:!1}),"#ffd27a",0,69.1,-.2);for(let[m,M]of[[-.9,1.9],[0,2.6],[.9,2]])f.box("zoloto","#ffd27a",m,69.6,0,.1,M,.1),f.box("zoloto","#ffe2a0",m,70.1,0,.75,M*.6,.12)}});for(let f of i.spec.\u0410\u0434\u043C\u0438\u0440\u0430\u043B\u0442\u0435\u0439\u0441\u0442\u0432\u043E||[])e.push({p:f.map(je),h:22});o(u,h,d,0,0,29,27,31),o(u,h,d,0,0,20,20,45),l(u,h,7,52),l(u,h,3,73)}{let a=new Zi;for(let f of i.spec["\u041F\u0435\u0442\u0440\u043E\u043F\u0430\u0432\u043B\u043E\u0432\u0441\u043A\u0430\u044F \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u044C"]||[]){let x=f.map(je);Mh(a,x,2,10,0,Ua("#b5654e"),Ua("#8f7a72"),.02,.55),e.push({p:x,h:13})}a.o.forEach((f,x)=>{x%3===0&&a.o[x]===0&&(a.o[x]=.4)});let c=new Xt(a.geo(),s);c.castShadow=!0,t.add(c);let u=528,h=-1246,d=.447;r(u,h,d,f=>{let x="#efb85a",S="#fff0d6",p="#c98d76";f.box("kamen",x,4,0,0,56,18,27),f.box("kamen",S,4,17.5,0,57.5,1.4,28.5),f.front("kamen","#5c7a73",4,18.9,0,29,6,56,Math.PI/2);for(let M of[-1,1])for(let b=-20;b<=28;b+=6)Xn(f,b,5,M*13.35,2.2,7,M>0?0:Math.PI,{c:S,st:"#ffae56"}),f.box("kamen",S,b+3,0,M*13.6,1,17.5,.7);f.cyl("kamen",p,20,22,0,4.6,4.6,10,16),f.cyl("kamen",S,20,32,0,5.4,5.4,1,16),f.lat("kamen","#51756b",20,33,0,hr(5,5.6,8),16),f.cyl("kamen",S,20,38,0,1.5,1.5,3.4,8),f.lat("zoloto","#ffc24d",20,41.4,0,yf(1.8,4),12),gs(f,20,45,0,.6);let m=-27;f.box("kamen",x,m,0,0,12,24,24),f.box("kamen",S,m,23,0,13.4,1.4,25),f.box("kamen",p,m,24,0,11.6,11,14);for(let M of[-11.4,-4.2,4.2,11.4])f.box("kamen",S,m-6.2,0,M,.7,23,1.1);f.box("kamen",S,m-6.2,12.6,0,.8,.9,24.6);for(let M of[-7.8,7.8])Xn(f,m-6.05,3.4,M,2.1,6.6,-Math.PI/2,{c:S,arka:1,st:"#ffae56"}),Xn(f,m-6.05,15,M,1.9,4.6,-Math.PI/2,{c:S,st:"#ffae56"});Xn(f,m-6.05,14.8,0,2.6,5.4,-Math.PI/2,{c:S,arka:1,st:"#ffae56"}),f.box("kamen","#5a3a2a",m-6.3,.6,0,.5,7,3.6),f.box("kamen",S,m-7.4,0,0,3,.6,9);for(let M of[-3.2,3.2])f.cyl("kamen",S,m-7.6,.6,M,.5,.42,7.4,8);f.box("kamen",S,m-7.3,8,0,2.4,.9,8.2),f.front("kamen",S,m-7.3,8.9,0,8.2,2.2,2.4,Math.PI/2),f.box("kamen",S,m,35,0,13,1.4,15.4),f.box("kamen",x,m,36.4,0,10,11,10),f.box("kamen",S,m,47,0,11.6,1.5,11.6),f.box("kamen",p,m,48.5,0,8,8,8),f.box("kamen",S,m,56.5,0,9.2,1.2,9.2);for(let[M,b]of[[28,5.9],[39,5.1],[50,4.1]])for(let[_,y]of[[1,0],[-1,0],[0,1],[0,-1]])f.box("svet","#ffb45e",m+_*b,M,y*(M<30?7.1:b),_?.4:2.6,5,_?2.6:.4);f.lat("zoloto","#ffc24d",m,57.7,0,[[4.6,0],[4.4,2],[3.4,4.4],[2.6,6]],8),f.cyl("kamen",S,m,63.5,0,2.4,2.4,6,8),f.lat("zoloto","#ffc24d",m,69.5,0,[[2.9,0],[2.7,1.8],[1.9,4],[1.7,6]],8),f.cyl("zoloto","#ffc24d",m,75,0,1.75,.16,39,8),f.add("zoloto",new Ue(.9,10,8),"#ffd27a",m,114.4,0),gs(f,m,115,0,1.3),vn(f,"zoloto","#ffd27a",m,115.2,.9,1.1,Math.PI/2,{kryl:1});for(let M=0;M<4;M++){let b=M*Math.PI/2;_f(f,m+Math.sin(b)*4.15,52.6,Math.cos(b)*4.15,1.75,b)}for(let M of[-1,1])for(let b of[-5.4,4.4]){let _=new Oe([[0,0],[5,0],[4.6,1.6],[2.2,3],[.6,6],[0,9]].map(y=>new ht(...y)));f.add("kamen",new tn(_,{depth:1,bevelEnabled:!1}),S,m+b+(M>0?1:0),24.4,M*7,M>0?-Math.PI/2:Math.PI/2)}}),o(u,h,d,4,0,60,31,29),o(u,h,d,20,0,11,11,50),o(u,h,d,-27,0,15,26,40),o(u,h,d,-27,0,12,12,65),o(u,h,d,-27,0,6,6,120)}for(let[a,c]of[[-6,-457],[-110,-632]])r(a,c,.55,u=>{let h="#c4543a";u.cyl("kamen","#b7aca2",0,0,0,8,7.6,2,24),u.box("kamen","#c3b8ae",0,2,0,8,3.6,8),u.cyl("kamen",h,0,5.6,0,2.15,1.8,21,20),u.cyl("kamen","#e2c9b4",0,26.4,0,2.9,2.9,1,20),u.cyl("kamen",h,0,27.4,0,1.5,1.7,2.2,16),u.lat("kamen","#5b4a42",0,29.6,0,[[1,0],[2.5,1.3],[2.7,1.8]],16);for(let d=0;d<4;d++)for(let f of[-1,1]){let x=d%2?Math.PI/2:0,S=new Vi(.95,3.6,4);u.add("kamen",S,"#4f7a66",d%2?0:f*3.2,9.5+d*4.4,d%2?f*3.2:0,-x,0,-f*1.25),vn(u,"kamen","#6fa08a",d%2?0:f*4.3,9.2+d*4.4,d%2?f*4.3:0,.55,d%2?f>0?0:Math.PI:f*Math.PI/2)}for(let d of[-1,1])vn(u,"kamen","#c9bfae",0,2,d*5.4,2.1,d>0?0:Math.PI,{post:1.2,pc:"#a99d90",zhezl:1,zc:"#5b4a42"}),u.box("kamen","#3d2f28",d*4.1,2,0,.3,3,1.5);for(let d=0;d<8;d++){let f=d*Math.PI/4,x=f+Math.PI/4;Ji(u,"kamen","#3b3a44",[Math.cos(f)*2.7,27.4,Math.sin(f)*2.7],[Math.cos(x)*2.7,27.4,Math.sin(x)*2.7],1.1,1.1,.06)}u.lat("svet","#ff9a3c",0,31.2,0,[[1.6,0],[1.9,.8],[1.2,2.2],[.5,3.3],[.05,4.2]],9)}),l(a,c,9,10),l(a,c,4.5,37);{let u=.539+Math.PI/2,h=.539;r(-134,-500,h,d=>{let f="#ddd3c2";d.box("kamen","#b5a897",0,0,0,104,3.5,80),d.box("kamen","#a39786",0,0,0,110,1.2,86),d.box("kamen","#ab9f8e",0,0,0,107,2.4,83);for(let x of[-1,1]){for(let S=-35;S<=35;S+=7)Xn(d,S,5.5,x*26,2.2,7,x>0?0:Math.PI,{c:"#efe7d8",tm:(S/7+x)%3===0});vn(d,"kamen","#cfc3ae",x*44.4,18.8,0,2.3,x*Math.PI/2,{zhezl:1});for(let S of[-1,1])for(let p of[1,2])vn(d,"kamen","#cfc3ae",x*44.4,18.8,S*p*3.4,1.7-p*.25,x*Math.PI/2,{ruka:p%2})}d.box("kamen",f,0,3.5,0,78,17,52);for(let x=0;x<14;x++)for(let S of[-1,1])d.kol("kamen","#e9e0cf",-45.5+x*7,3.5,S*33,1.05,12.5);for(let x=1;x<10;x++)for(let S of[-1,1])d.kol("kamen","#e9e0cf",S*45.5,3.5,-33+x*6.6,1.05,12.5);d.box("kamen","#e9e0cf",0,16,0,95,2.8,70),d.box("kamen",f,0,18.8,0,80,7,54),d.front("kamen","#5e6f72",0,25.8,0,56,6,82,Math.PI/2);for(let x of[-1,1])d.add("svet",new ue(7,7,.6,28,1,!1,-Math.PI/2,Math.PI),"#ffb45e",x*40.2,17.8,0,Math.PI/2*x,Math.PI/2)}),o(-134,-500,h,0,0,106,82,24),o(-134,-500,h,0,0,84,58,36)}r(492,-5,.4,a=>{a.box("kamen","#b9afa6",0,0,0,12,1.6,12),a.box("kamen","#8b5a4c",0,1.6,0,6.4,7.5,6.4),a.cyl("kamen","#a34d42",0,9.1,0,1.85,1.6,27,24),a.box("kamen","#5f4c3c",0,36,0,4,1.4,4),a.cyl("kamen","#5f4c3c",0,37.4,0,1.4,1.4,2.4,12),a.lat("zoloto","#b98a45",0,39.8,0,[[1,0],[.7,1.6],[.6,3],[.3,3.6],[.01,4]],10),a.box("zoloto","#b98a45",.9,41.4,0,1.7,2,.3,0,0,-.4),a.box("zoloto","#b98a45",-.9,41.4,0,1.7,2,.3,0,0,.4),gs(a,.9,42,0,.55)}),l(492,-5,6,16),l(492,-5,4,50),Sm(i,r,o,l,e);{let a=i.spec["\u041A\u0430\u0437\u0430\u043D\u0441\u043A\u0438\u0439 \u0441\u043E\u0431\u043E\u0440"]||[];for(let h of a)e.push({p:h.map(je),h:26});My(r);let c=985,u=520;r(c,u,-.29,h=>{h.box("kamen","#d8c7a6",0,18,0,24,6,24),h.cyl("kamen","#d8c7a6",0,24,0,9,9,16,32);for(let d=0;d<16;d++){let f=d/16*Math.PI*2;h.box("kamen","#f1e4ca",Math.cos(f)*9.1,25,Math.sin(f)*9.1,.7,14,1.2,-f);let x=f+.196;h.box("svet","#ffad55",Math.cos(x)*8.9,28,Math.sin(x)*8.9,.4,8,1.6,-x)}h.cyl("kamen","#f1e4ca",0,40,0,10,10,1.3,32),h.lat("kamen","#6fa394",0,41.3,0,hr(9.4,12,12),32),h.cyl("kamen","#f1e4ca",0,53,0,2,2,4,10),h.lat("zoloto","#ffc24d",0,57,0,hr(2.2,2.6,6),12),gs(h,0,59.4,0,.9)}),l(c,u,11,60),l(c,u,3,68)}{let u=-.21+Math.PI/2;r(1219,-118,-.209,h=>{let d="#8e402c",f="#fbe9cf",x="#2f7f86";h.box("kamen",d,2,0,0,34,20,25),h.box("kamen",f,2,19.6,0,35,1,26),h.box("kamen",d,2,20,0,20,7,20),h.front("kamen",x,2,27,0,20,6,20);for(let _ of[-1,1]){for(let[y,v,g,T]of[[0,1.6,.9,"#d9cbb8"],[3.6,.7,.6,f],[15.2,.6,.6,f],[16.2,1.5,.35,x]])h.box("kamen",T,2,y,_*12.6,35,v,g);for(let y=0;y<5;y++){let v=-11+y*6.5;h.box("svet","#c97a34",v,5,_*12.75,1.7,7,.4),h.add("svet",new ue(.85,.85,.4,12),"#c97a34",v,12,_*12.75,0,Math.PI/2);for(let T of[-1.35,1.35])h.cyl("kamen",f,v+T,4.4,_*12.95,.3,.26,7.6,6);let g=new Pe(1.35,.3,6,12,Math.PI);if(h.add("kamen",g,f,v,12,_*12.95),y<4){h.box("kamen","#a65238",v+3.25,4,_*12.8,1.5,11.4,.7);for(let T of[6,8.6,11.2])h.box("kamen",["#3d7bd6","#ffd23f","#2a9d8f"][(y+(T*5|0))%3],v+3.25,T,_*13.1,.9,.9,.3)}}for(let y=0;y<8;y++){let v=-12.6+y*4.15,g=new ue(2,2,1,14,1,!1,-Math.PI/2,Math.PI);h.add("kamen",g,y%2?d:"#a65238",v,20.4,_*12.4,0,-Math.PI/2),h.add("kamen",new Pe(2,.26,6,14,Math.PI),f,v,20.4,_*12.95),h.add("zoloto",new ue(.75,.75,.3,12),y%2?"#ffc24d":"#6fd0c4",v,21.2,_*13,0,Math.PI/2)}}for(let[_,y,v]of[[0,4.6,15.5],[-8.4,3.3,12.5],[8.4,3.3,12.5]]){h.cyl("kamen",d,18.6,0,_,y,y,v,14);for(let g of[0,v-3.4,v-.7])h.cyl("kamen",f,18.6,g,_,y+.3,y+.3,.8,14);h.lat("zoloto","#e0a83a",18.6,v,_,[[y+.4,0],[y*.8,1.6],[y*.35,2.9],[.01,3.4]],14);for(let g of[-.8,0,.8])h.box("svet","#c97a34",18.6+Math.cos(g)*y,3.4,_+Math.sin(g)*y,1.1,5.4,.35,Math.PI/2-g)}for(let _ of[6,13,20,26.5])h.cyl("kamen",f,-19,_,0,6.75-_*.012,6.72-_*.012,.7,8);for(let _=0;_<3;_++)for(let y=0;y<8;y++){let v=(y+.5)/8*Math.PI*2;h.box("svet","#c97a34",-19+Math.sin(v)*5.95,7.6+_*7,Math.cos(v)*5.95,1.2,4,.4,v)}h.add("kamen",new ue(5.6,6.4,10,8),d,2,34,0),h.add("kamen",new ue(1.7,6.2,20,8),"#a65238",2,49,0);for(let _=0;_<8;_++){let y=_/8*Math.PI*2+.39;h.box("svet","#d08a42",2+Math.cos(y)*5.7,31,Math.sin(y)*5.7,.5,5,1.3,-y)}let S=[["#2a9d8f","#f4d35e"],["#3d7bd6","#ffffff"],["#3fae5a","#ffd23f"],["#d8443a","#fff1d0"],["#e39a2e","#2a7fb8"]],p=(_,y,v,g,T,A)=>{h.cyl("kamen",f,_,y-6,v,g*.72,g*.72,6.2,12);let w=yf(g,T);for(let R=0;R<12;R++){let C=new fs(w.map(E=>new ht(E[0],E[1])),2,R/12*Math.PI*2,Math.PI/6);h.add("kamen",C,A[R%2],_,y,v)}for(let R=0;R<6;R++){let C=R/6*Math.PI*2;h.add("kamen",new Ue(g*.2,6,5),A[1],_+Math.cos(C)*g,y+T*.28,v+Math.sin(C)*g)}gs(h,_,y+T,v,.6)};p(2,60,0,3,7.5,S[0]),p(-6,34,-7.5,3.5,9,S[1]),p(-6,34,7.5,3.5,9,S[2]),p(10,34,-7.5,3.5,9,S[3]),p(10,34,7.5,3.5,9,S[4]),h.cyl("kamen",d,-19,0,0,6.4,6,34,8),h.cyl("kamen",f,-19,33.6,0,6.8,6.8,1.2,16),h.cyl("kamen",d,-19,34.8,0,5,5,8,8);for(let _=0;_<8;_++){let y=_/8*Math.PI*2;h.box("svet","#d08a42",-19+Math.cos(y)*4.9,36,Math.sin(y)*4.9,.4,4.6,1.7,-y)}h.lat("zoloto","#ffc24d",-19,42.8,0,yf(6,13),24),gs(h,-19,55.6,0,.9);for(let _ of[-1,1])p(18,24,_*7,2.4,6,S[_>0?1:2]);let m=Math.PI,M=["#2f7f86","#3d7bd6","#3fae5a","#a65238"];for(let _ of[-1,1]){let y=_>0?0:m;bh(h,-15.05,13.2,_*9.6,4.4,4.8,-m/2);for(let v of[-1.2,1.2])Xn(h,-15.05,5,_*9.6+v,1.1,5.2,-m/2,{c:f,arka:1,st:"#c97a34",per:[.5]});cr(h,-15,20.6,_*9.6,2.4,-m/2,"#a65238",1),bh(h,2,21,_*10.05,7,5.2,y),cr(h,2,27,_*10.2,4.6,y,"#2f7f86",1);for(let v of[-5,9])Xn(h,v,21,_*10,1.3,4,y,{c:f,arka:1,st:"#c97a34",per:[.5]}),cr(h,v,27,_*10.1,1.9,y,M[v>0?1:3]);h.box("kamen",d,-19,0,_*10.6,6,7,6),h.box("svet","#e08a3c",-19,.6,_*13.65,2.6,4.4,.2),h.box("kamen",f,-19,6.6,_*10.6,6.8,.8,6.8),h.add("kamen",new ue(.3,4.6,6,4),"#2f7f86",-19,10.4,_*10.6,m/4);for(let v=1;v<4;v++)h.add("kamen",new ue(4.6-v*1.1+.12,4.6-v*1.1+.42,.4,4),"#f4d35e",-19,7.4+v*1.5,_*10.6,m/4);gs(h,-19,13.4,_*10.6,.45),cr(h,-19,4.8,_*13.6,1.9,y,d)}for(let[_,y]of[[12.1,m/2],[-8.1,-m/2]])for(let v of[-6,0,6])cr(h,_,24,v,2.5,y,M[v/6+1],0),Xn(h,_,20.8,v,1.2,2.8,y,{c:f,st:"#c97a34",front:0,per:[.5]});let b=(_,y,v=1)=>{let g=(6.2-(y-39)/20*4.5)*v;return[2+Math.sin(_)*g,y,Math.cos(_)*g]};for(let _=0;_<8;_++){let y=_*m/4,v=y+m/8,g=Math.cos(m/8);Wn(h,"kamen",f,b(y,39,1.01),b(y,59,1.03),.24,.16,4);for(let[R,C]of[[44.5,"#2f7f86"],[48,"#f4d35e"],[51.5,"#3fae5a"],[55,"#f4d35e"]]){let E=b(v,R,g);h.box("kamen",C,E[0],R,E[2],(6.2-(R-39)/20*4.5)*.42,1.1,.5,v)}let T=b(v,39.6,g*1.02);Xn(h,T[0],39.4,T[2],1,2.4,v,{c:f,arka:1,st:"#d08a42",per:[.5]});let A=-19+Math.sin(v)*6.1,w=Math.cos(v)*6.1;cr(h,-19+Math.sin(v)*5.7,34.8,Math.cos(v)*5.7,1.9,v,d);for(let R of[15.5,17.6,22.2,24.3])for(let C of[-1.15,1.15])h.box("kamen",M[(_+(R|0)+(C>0))%4],A+Math.cos(v)*C*1.15,R,w-Math.sin(v)*C*1.15,1.1,1.3,.5,v);Wn(h,"kamen",f,[-19+Math.sin(y)*6.35,1,Math.cos(y)*6.35],[-19+Math.sin(y)*6.05,33,Math.cos(y)*6.05],.35,.35,5)}});for(let h of[-1,1])o(1219,-118,-.209,-19,h*10.6,7,7,16);o(1219,-118,-.209,2,0,36,27,36),o(1219,-118,-.209,2,0,22,22,50),o(1219,-118,-.209,2,0,8,8,76),o(1219,-118,-.209,-19,0,14,14,64)}r(-153,-282,-0,a=>{let c="#4fa3a5",u="#fff3e0";a.cyl("kamen",c,0,14,0,8,8,12,8),a.cyl("kamen",u,0,26,0,8.8,8.8,1.2,8),a.cyl("kamen",c,0,27,0,6,6,9,8);for(let h=0;h<8;h++){let d=h/8*Math.PI*2;a.box("svet","#ffb45e",Math.cos(d)*5.8,29,Math.sin(d)*5.8,.5,4.6,1.5,-d),a.kol("kamen",u,Math.cos(d+.39)*6.1,27,Math.sin(d+.39)*6.1,.4,9,6)}a.cyl("kamen",u,0,36,0,6.8,6.8,1,16),a.lat("kamen","#5b6d70",0,37,0,hr(5,3.4,8),16),a.cyl("kamen",u,0,40,0,1.8,1.8,3,8),a.add("zoloto",new mi(1.7,1),"#ffc24d",0,44.6,0)}),l(-153,-282,10,30),l(-153,-282,7.5,50),r(946,-1797,.2966,a=>{let c=Math.PI,u="#8d8f96",h="#a3a5aa",d="#2f9fb0",f="#2b6fb5",x="#d9b36a";a.box("kamen",u,-.8,0,-6.5,34.6,16,45),a.box("kamen",h,-.8,0,-6.5,35.6,1.6,46),a.box("kamen",h,-.8,15.4,-6.5,35.4,1.2,45.8),a.box("kamen",u,0,16,0,22,4,22),a.cyl("kamen",h,0,20,0,9.6,9.4,3.2,32);for(let M=0;M<24;M++){let b=M/24*c*2;a.box(M%2?"svet":"kamen",M%2?"#ffb45e":f,Math.sin(b)*9.5,20.5,Math.cos(b)*9.5,1.2,2.1,.4,b)}let S=new fs([[9.3,0],[9.9,2.4],[10,5],[9.2,8.4],[7.6,11.4],[5.2,14],[2.4,15.8],[.05,16.8]].map(M=>new ht(...M)),96),p=S.attributes.position;for(let M=0;M<p.count;M++){let b=Math.atan2(p.getZ(M),p.getX(M)),_=1-.055*(.5+.5*Math.cos(b*48));p.setX(M,p.getX(M)*_),p.setZ(M,p.getZ(M)*_)}S.computeVertexNormals(),a.add("kamen",S,"#37a9b6",0,23.2,0),a.cyl("kamen",f,0,22.9,0,9.7,9.7,.7,32),a.cyl("zoloto","#ffd27a",0,39.8,0,.35,.08,3.6,6),a.add("zoloto",new Pe(.7,.14,5,12,c*1.5),"#ffd27a",0,44,0,0,0,-c/4);let m=(M,b,_,y,v)=>{let g=(C,E)=>[M+C*Math.cos(_)+E*Math.sin(_),b-C*Math.sin(_)+E*Math.cos(_)],T=(C,E,L,N,D,F,O,U)=>{let V=g(L,D);a.box(C,E,V[0],N,V[1],F,O,U,_)};T("kamen",h,0,0,0,y,v,3),T("kamen",f,0,1.6,1.4,y-1.2,v-2.6,.4),T("kamen",d,0,1.6,1.55,y-2.2,v-3.8,.4);let A=new Oe,w=y*.27,R=v*.5;A.moveTo(-w,0),A.lineTo(-w,R),A.quadraticCurveTo(-w*.8,R+w*.9,0,R+w*1.5),A.quadraticCurveTo(w*.8,R+w*.9,w,R),A.lineTo(w,0);for(let[C,E,L,N]of[["kamen",x,1.14,1.7],["kamen","#1f4f86",1,1.82],["svet","#c9803a",.62,1.95]]){let D=g(0,N);a.add(C,new tn(A,{depth:.15,bevelEnabled:!1,curveSegments:8}),E,D[0],1.2,D[1],_,0,0,[L,L,1])}for(let C=0;C<Math.floor((v-4)/1.7);C++)for(let E of[-1,1])T("kamen",C%2?x:"#e8f0ee",E*(y/2-1.45),2.4+C*1.7,1.75,.8,.8,.25);for(let C=-3;C<=3;C++)T("kamen",C%2?"#e8f0ee":x,C*y*.1,v-3,1.75,y*.055,.8,.25)};m(0,-29.6,c,13,18),m(-18.6,-20,-c/2,12,19);for(let M of[-1,1])for(let b=-8;b<=13;b+=5.2)Xn(a,-.8+M*17.3,5,b,1.6,6,M*c/2,{c:h,arka:1,st:"#ffb05a",per:[.5]});for(let M of[-10.5,-5,6,11.5])Xn(a,M,5,16,1.6,6,0,{c:h,arka:1,st:"#ffb05a",per:[.5]});for(let M of[-1,1]){let b=-.8+M*15.8,_=-27.4;a.box("kamen",u,b,0,_,6.4,18,6.4),a.box("kamen",h,b,17.6,_,7,1,7),a.cyl("kamen",h,b,18.4,_,2.5,2.2,17,14);for(let y=0;y<7;y++)for(let v of[-1,1]){let g=[...Array(4)].map((T,A)=>{let w=y/7*c*2+v*A*.42;return[b+Math.cos(w)*2.42,19.4+A*5,_+Math.sin(w)*2.42]});for(let T=0;T<3;T++)Wn(a,"kamen","#777a82",g[T],g[T+1],.12,.12,3)}for(let y=0;y<3;y++)a.cyl("kamen",y%2?u:h,b,35.2+y*.7,_,2.3+y*.35,2.6+y*.35,.7,14);a.cyl("kamen",h,b,37.2,_,2.2,2.1,5.6,12);for(let y=0;y<6;y++){let v=y/6*c*2;a.box("svet","#ffb45e",b+Math.sin(v)*2.05,38.3,_+Math.cos(v)*2.05,.8,2.8,.4,v)}for(let y=0;y<10;y++){let v=y/10*c*2,g=v+c/5;Ji(a,"kamen",u,[b+Math.cos(v)*3.1,37.3,_+Math.sin(v)*3.1],[b+Math.cos(g)*3.1,37.3,_+Math.sin(g)*3.1],1,2,.07)}a.cyl("kamen",u,b,42.8,_,2.4,2.4,.6,12),a.cyl("kamen",d,b,43.4,_,1.3,1.3,3.4,12);for(let y=0;y<6;y++)a.box("kamen",y%2?x:f,b+Math.cos(y*1.047)*1.25,44,_+Math.sin(y*1.047)*1.25,.5,2,.5,-y*1.047);a.lat("kamen","#37a9b6",b,46.8,_,[[1.4,0],[1.75,.7],[1.6,1.6],[.8,2.6],[.05,3.2]],12),a.cyl("zoloto","#ffd27a",b,49.8,_,.14,.05,1.6,5)}});{o(946,-1797,.2966,-.8,-6.5,38,49,16.6),o(946,-1797,.2966,0,0,20,20,24),o(946,-1797,.2966,0,0,15,15,38);for(let c of[-1,1]){let u=-.8+c*15.8,h=-27.4;l(946+u*Math.cos(.2966)+h*Math.sin(.2966),-1797-u*Math.sin(.2966)+h*Math.cos(.2966),3.6,50)}}return r(1716,-1836,-1.125,h=>{let d="#6d7d8b",f="#93a1ab",x="#a3794c",S="#2c3036",p=(y,v,g,T)=>{let A=new Oe,w=14;for(let R=0;R<=w;R++){let C=R/w;A[R?"lineTo":"moveTo"](y+(v-y)*C,m(y+(v-y)*C)*g)}for(let R=w;R>=0;R--){let C=R/w;A.lineTo(y+(v-y)*C,-m(y+(v-y)*C)*g)}return A},m=y=>y>10?Math.max(.02,1-Math.pow((y-10)/52,1.9)):y<-25?Math.max(.12,1-Math.pow((-25-y)/38,2.4)*.88):1,M=(y,v,g,T,A,w,R)=>{let C=new tn(p(g,T,A),{depth:R,bevelEnabled:!1});C.rotateX(-Math.PI/2),h.add(y,C,v,0,w,0)};M("kamen",d,-62,62,8.4,-1,6.4),M("most","#3f9a5a",-62,62,8.52,-.2,.9),M("most",x,-62,62,8.1,5.4,.16),M("kamen",d,-8,62,8.4,5.4,2.5),M("most",x,-8,62,8.1,7.9,.16),h.box("kamen",f,-12,5.5,0,62,2.7,8.4),h.box("kamen",f,26,8,0,16,3,9),h.box("kamen",f,30,11,0,8,2.8,11),h.box("kamen","#b9c3c9",30,13.8,0,9,.4,13),h.cyl("kamen",f,34,11,0,2.6,2.6,4.6,14),h.box("kamen",f,-40,5.5,0,12,3.2,7),h.box("kamen","#b9c3c9",-40,8.7,0,8,.4,11);for(let y of[16,2,-12]){h.cyl("kamen",f,y,8,0,2.5,2.3,17,20),h.cyl("kamen","#b9c3c9",y,21.4,0,2.6,2.6,.5,20),h.cyl("most",S,y,25,0,2.4,2.4,2.2,20),h.cyl("kamen",d,y,8,0,3.2,3,2.6,20);for(let v of[-1,1])h.cyl("kamen",f,y+7,8,v*3.2,.55,.55,4,10),h.add("kamen",new Ue(1.1,10,8),f,y+7.3,12.3,v*3.2)}for(let[y,v]of[[24,43],[-31,40]])h.cyl("kamen",f,y,8,0,.6,.28,v-8,10),h.box("kamen",f,y,v*.62,0,.35,.35,14),h.box("kamen",f,y,v*.8,0,.3,.3,9),h.cyl("kamen",f,y,v*.55,0,1.5,1.7,1.6,12);let b=(y,v,g,T)=>{h.cyl("kamen",d,y,v,g,1.7,1.5,1.4,14),h.box("kamen",d,y,v+1,g,2.4,2.2,3,T);let A=new ue(.2,.34,8.4,10);A.rotateZ(-Math.PI/2),A.translate(4.6,0,0),h.add("kamen",A,"#7f8a93",y,v+2.2,g,T,0,.12)};b(45,8,0,0),b(-52,5.5,0,Math.PI);for(let y of[-1,1]){for(let[v,g]of[[36,8],[20,8],[4,8],[-20,5.5],[-34,5.5]])b(v,g,y*6.4,y>0?-.75:.75);for(let v of[10,-2,-16]){h.add("kamen",new Ue(1,12,8),"#f2f2ee",v,11.6,y*6.2,0,0,0,[4.1,.95,1.15]);for(let g of[-2.6,2.6])h.box("kamen",d,v+g,8,y*7,.25,5.4,.25)}for(let v=-50;v<46;v+=5.5){let g=m(v)*8.4;h.box("svet","#ffc777",v,3.4,y*(g+.02),.75,.75,.25)}for(let v=22;v<32;v+=2.5)h.box("svet","#ffc777",v,12,y*5.5,1.3,1.1,.25)}let _=(y,v,g,T,A)=>{let w=Math.hypot(g-y,T-v);h.box("kamen","#69737b",(y+g)/2,(v+T)/2,0,w,.1,.1,0,0,Math.atan2(T-v,g-y));for(let R=1;R<A;R++){let C=R/A,E=y+(g-y)*C,L=v+(T-v)*C;R%3===0?h.add("svet",new Qs(.42),"#ffd590",E,L,0):h.box("most",["#d8443a","#f4d35e","#2f62b8","#f4f4ee","#2f9a5a"][R%5],E,L-1,0,1.1,.9,.08)}};for(let y of[-1,1]){for(let g=-47;g<48;g+=5.5)h.add("svet",new ue(.26,.26,.3,8),"#e8a04c",g,1.7,y*(m(g)*8.4+.02),0,Math.PI/2);for(let g=-54;g<50;g+=6){if(g>-14&&g<-2)continue;let T=g<-8?5.5:7.9;Ji(h,"kamen","#aab4bc",[g,T,y*m(g)*8],[g+6,T,y*m(g+6)*8],1.1,3,.05)}let v=y*(m(50)*8.4+.35);h.box("kamen","#23262c",50,3.4,v,.35,3,.3),h.add("kamen",new Pe(1.2,.2,5,10,Math.PI),"#23262c",50,4.6,v,0,0,Math.PI)}_(61,9,24,42.5,16),_(24,42.5,-31,39.5,18),_(-31,39.5,-61,7,14),h.cyl("kamen",f,-61,6,0,.15,.12,7,8),h.box("kamen","#ffffff",-63.6,10,0,5,3,.12);for(let y of[-.54,.54])h.box("kamen","#1d57b8",-63.6,11.3,0,5.6,.5,.2,0,0,y);h.box("zoloto","#ffcf6a",54,5.7,3.2,3,.8,.3,.3)},.2),o(1716,-1836,-1.125,0,0,120,17,10),o(1716,-1836,-1.125,2,0,40,8,27),l(1716+24*.431,-1836+24*.902,1.5,43),l(1716-31*.431,-1836-31*.902,1.5,40),r(-268,290,2.6,c=>{let u="#3f4a40",h="#56614f",d=(p,m,M,b,_,y,v=0,g=0,T=u)=>c.add("kamen",new Ue(1,14,10),T,p,m,M,g,0,v,[b,_,y]),f=(p,m,M,b,_,y,v,g,T=u)=>{let A=Gs(b-p,_-m,y-M),w=A.length(),R=new ue(g,v,w,8);R.translate(0,w/2,0),R.applyQuaternion(new Ye().setFromUnitVectors(Gs(0,1,0),A.normalize())),c.add("kamen",R,T,p,m,M)},x=new Oe;x.moveTo(-8.4,0),x.lineTo(-7.2,1.1),x.lineTo(-4.4,2.1),x.lineTo(-1.4,3.3),x.lineTo(1.6,4.5),x.lineTo(4.1,5.1),x.lineTo(5.2,4.7),x.lineTo(4.7,3.4),x.lineTo(4.9,1.6),x.lineTo(5.7,0),x.closePath();let S=new tn(x,{depth:3,bevelEnabled:!0,bevelSize:.55,bevelThickness:.9,bevelSegments:2});S.translate(0,0,-1.5),c.add("kamen",S,"#a89c92"),d(.5,8.1,0,2.25,1.12,1,.62),d(-1,7.1,0,1.25,1.25,1.05,.3),d(2.1,9.2,0,1.1,1.25,.92,.3),f(2.3,9.5,0,3.7,12,0,.85,.5),d(4.25,12.15,0,1.15,.45,.4,-.55),d(3.55,12.75,.2,.12,.4,.12),d(3.55,12.75,-.2,.12,.4,.12);for(let p=0;p<5;p++)d(1.9+p*.38,10.5+p*.52,0,.42,.5,.2,.9,0,"#333d35");for(let p of[-.62,.62])f(-1.3,7,p,-.5,5.4,p*1.1,.62,.36),f(-.5,5.4,p*1.1,-1.7,4.1,p*1.1,.34,.2),f(-1.7,4.1,p*1.1,-1.3,3.1,p*1.1,.22,.26);f(2.6,8.7,.6,4.5,8.9,.75,.45,.28),f(4.5,8.9,.75,4.3,7.2,.75,.25,.2),f(2.6,8.7,-.6,4.7,9.8,-.75,.45,.28),f(4.7,9.8,-.75,5.1,8.2,-.75,.25,.2),f(-2,7.6,0,-3.2,6.9,0,.4,.5,"#333d35"),f(-3.2,6.9,0,-3.5,3.2,0,.5,.22,"#333d35"),f(.6,9.2,0,.35,11.7,0,.78,.72,h),d(.35,11.7,0,.75,.6,.95,0,0,h),d(.45,13,0,.5,.62,.5,0,0,h);for(let p=0;p<7;p++)d(.45+Math.cos(p/7*6.28)*.46,13.45,Math.sin(p/7*6.28)*.46,.2,.22,.2,0,0,h);f(.4,11.8,-.8,3.1,12.4,-1.9,.32,.2,h),d(3.35,12.45,-2,.35,.15,.25,0,0,h),f(.4,11.7,.8,1.9,10.6,.55,.3,.2,h);for(let p of[-1,1])f(.6,9.3,p*.7,1.7,8,p*1.2,.42,.3,h),f(1.7,8,p*1.2,1.1,6.5,p*1.25,.28,.22,h);c.add("kamen",new Vi(1.35,4,10),"#333d35",-.95,9.9,0,0,0,-.62,[1,1,.95]),Da(c,"\u041F\u0415\u0422\u0420\u0423 \u041F\u0415\u0420\u0412\u041E\u041C\u0423",.6,1.75,2.42,.1,0),Da(c,"\u0415\u041A\u0410\u0422\u0415\u0420\u0418\u041D\u0410 \u0412\u0422\u041E\u0420\u0410\u042F",.6,1,2.42,.09,0),Da(c,"PETRO PRIMO",.6,1.75,-2.42,.1,Math.PI),Da(c,"CATHARINA SECUNDA",.6,1,-2.42,.09,Math.PI),[[-3.4,2.5,.6],[-2.9,3,-.1],[-2.2,3.3,.4],[-1.5,3.5,-.2],[-.9,3.9,.2]].forEach((p,m,M)=>{m&&Wn(c,"kamen","#333d35",M[m-1],p,.2-m*.02,.2-m*.03,6)})}).scale.setScalar(1.9),r(-268,290,2.6,c=>{c.cyl("kamen","#8d8478",0,0,0,17,17,.5,40);for(let u=0;u<28;u++){let h=u/28*6.2832;c.cyl("kamen","#3b3a44",Math.cos(h)*15.6,.5,Math.sin(h)*15.6,.22,.16,1.7,6)}c.add("kamen",new Pe(15.6,.12,5,56),"#3b3a44",0,1.9,0,0,Math.PI/2);for(let u=0;u<4;u++){let h=u*1.5708+.785,d=Math.cos(h)*15.6,f=Math.sin(h)*15.6;c.cyl("kamen","#3b3a44",d,.5,f,.3,.2,6,8),c.add("svet",new Ue(.75,10,8),"#ffcf8a",d,7,f)}}),l(-268,290,13,14),l(-268,290,7,33),n}function Em(i,t,e,n){let r=[],o=(b,_,y,v,g)=>(T,A)=>[y+T*Math.cos(g)+A*Math.sin(g),v-T*Math.sin(g)+A*Math.cos(g)];function l(b,_,y,v,g={}){let T=_[0]-b[0],A=_[1]-b[1],w=Math.hypot(T,A),R=Math.atan2(-A,T),C=new Te,E=new Sn,L=(b[0]+_[0])/2,N=(b[1]+_[1])/2,D=g.h||8,F=g.c||"#7d8a96",O=o(0,0,L,N,R);C.position.set(L,0,N),C.rotation.y=R;let U=W=>3.2+(D-3.2)*Math.pow(Math.max(0,1-Math.pow(2*W/w,2)),.8),V=g.raz||0,$=v,nt=[];if(V){let W=(w-V)/2/$;for(let it=0;it<$;it++)nt.push([-w/2+it*W,-w/2+(it+1)*W]),nt.push([V/2+it*W,V/2+(it+1)*W])}else for(let W=0;W<$;W++)nt.push([-w/2+W*w/$,-w/2+(W+1)*w/$]);for(let[W,it]of nt){let pt=new Oe,mt=8;pt.moveTo(W,U(W));for(let ot=1;ot<=mt;ot++){let Lt=W+(it-W)*ot/mt;pt.lineTo(Lt,U(Lt))}for(let ot=mt;ot>=0;ot--){let Lt=ot/mt,bt=W+(it-W)*Lt,Ft=Math.sin(Lt*Math.PI),ee=Math.min(U(W),U(it))-3.4;pt.lineTo(bt,ee+(U(bt)-1.3-ee)*Math.pow(Ft,.6))}for(let ot of[-y/2,y/2-1.4,-.7]){let Lt=new tn(pt,{depth:1.4,bevelEnabled:!1});E.add("most",Lt,F,0,0,ot)}let at=6;for(let ot=0;ot<at;ot++){let Lt=W+(it-W)*(ot+.5)/at,bt=W+(it-W)*ot/at,Ft=W+(it-W)*(ot+1)/at,ee=Math.atan2(U(Ft)-U(bt),Ft-bt);E.box("most","#43464f",Lt,(U(bt)+U(Ft))/2-.9,0,(Ft-bt)/Math.cos(ee)+.1,1,y,0,0,ee);for(let ct of[-1,1]){let _t=ct*(y/2-.3);E.box("most","#8a8a90",Lt,(U(bt)+U(Ft))/2,_t,Ft-bt+.1,.35,.5,0,0,ee),Ji(E,"most","#3c5a57",[bt,U(bt)+.2,_t],[Ft,U(Ft)+.2,_t],1.15,(Ft-bt)/3,.09)}}for(let ot of[W,it])Math.abs(ot)<w/2-3&&!(V&&Math.abs(Math.abs(ot)-V/2)<1)&&(E.box("most","#a98f86",ot,-2,0,5,Math.min(U(ot)-1.2,8)+1.4,y+4),E.cyl("most","#a98f86",ot,-2,y/2+2,2.5,2.5,6,10),E.cyl("most","#a98f86",ot,-2,-y/2-2,2.5,2.5,6,10));for(let ot=W+6;ot<it;ot+=13)for(let Lt of[-1,1]){let[bt,Ft]=O(ot,Lt*(y/2-.8));E.box("most","#2f3a40",ot,U(ot),Lt*(y/2-.8),.22,6,.22),r.push(bt,U(ot)+6.3,Ft)}if(g.girl)for(let ot=0;ot<=1;ot+=.045)for(let Lt of[-1,1]){let bt=W+(it-W)*ot,Ft=Math.min(U(W),U(it))-3.4,[ee,ct]=O(bt,Lt*(y/2+.2));C.userData.gir=C.userData.gir||[],C.userData.gir.push(ee,Ft+(U(bt)-1.3-Ft)*Math.pow(Math.sin(ot*Math.PI),.6),ct)}}let dt=V?[[-w/2,-V/2],[V/2,w/2]]:[[-w/2,w/2]];for(let[W,it]of dt){let pt=Math.ceil((it-W)/25);for(let mt=0;mt<pt;mt++){let at=W+(it-W)*mt/pt,ot=W+(it-W)*(mt+1)/pt,Lt=(at+ot)/2,[bt,Ft]=O(Lt,0);e.push({x:bt,z:Ft,ry:R,w:(ot-at)/2+.5,d:y/2+.5,y0:U(Lt)-2.6,y1:U(Lt)+1.4})}}if(V)for(let W of[-1,1]){let it=W*(V/2+5),pt=U(it);E.box("most","#b59c92",it,-2,0,12,pt+.6,y+7);for(let ot of[-1,1])E.box("most","#d9c3b0",it,pt-1.4,ot*(y/2+1.5),8,5,5),E.box("most","#56726c",it,pt+3.6,ot*(y/2+1.5),9,1,6),E.box("svet","#ffb45e",it,pt+.4,ot*(y/2+4.05),3,1.8,.2);let[mt,at]=O(it,0);e.push({x:mt,z:at,ry:R,w:7,d:y/2+5,y0:-5,y1:pt+1.4});for(let ot of[-1,1]){let[Lt,bt]=O(it,ot*(y/2+1.5));e.push({x:Lt,z:bt,ry:R,w:5,d:3.5,y0:0,y1:pt+5})}}else for(let[W]of nt)if(W>-w/2+3){let[it,pt]=O(W,0);e.push({x:it,z:pt,ry:R,w:3,d:y/2+4,y0:-5,y1:U(W)-1})}return E.mesh(t,C),i.add(C),{g:C,P:O,yt:U,Ln:w,ry:R,cx:L,cz:N}}let a=l([-19,-338],[136,-143],28,2,{h:9.5,raz:62,c:"#6f8794",girl:1}),c=[],u=(b,_,y)=>{let v=y/2-1;for(let g of[-1,1]){let T=new Te,A=new Sn;T.position.set(g*y/2,b.yt(y/2)-.6,0);let w=R=>-g*R;for(let R=0;R<10;R++){let C=(R+.5)*v/10,E=3.4-2.2*(C/v);A.box("most","#3f434d",w(C),-.4,0,v/10+.02,.8,_),A.box("most","#7d95a2",w(C),-E-.2,0,.6,E,_-1);for(let L of[-_/2+.7,-_/6,_/6,_/2-.7])A.box("most","#7d95a2",w(C),-E-.2,L,v/10+.02,E,1);for(let L of[-1,1]){let N=w(C-v/20),D=w(C+v/20),F=L*(_/2-.3),O=L*(_/2+.05),U=3.4-2.2*((C+v/20)/v),V=3.4-2.2*((C-v/20)/v);Ji(A,"most","#3c5a57",[N,.4,F],[D,.4,F],1.15,v/30,.09),Wn(A,"most","#9fb4c0",[N,-V-.1,O],[D,-.3,O],.13,.13,4),Wn(A,"most","#9fb4c0",[N,-.3,O],[D,-U-.1,O],.13,.13,4)}}for(let R=1;R<v;R+=1.5)for(let C of[-_/2-.1,_/2+.1])A.box("svet","#ffc266",w(R),-3.4+2.2*(R/v)-.3,C,.5,.35,.35);for(let R=0;R<5;R++)for(let C of[-1,1])A.box("most","#2f3a40",w(4+R*6),.4,C*(_/2-.8),.22,5.6,.22),A.box("svet","#ffd08a",w(4+R*6),6,C*(_/2-.8),.9,.7,.9);for(let R=-_/2+1;R<_/2;R+=1.6)A.box("svet","#ff5a4a",w(v-.1),-.6,R,.25,.3,.5);A.mesh(t,T),T.traverse(R=>{R.castShadow=!1}),b.g.add(T),c.push({dv:b,L:v,rz:y,piv:T,s:g,box:[0,1,2,3,4].map(R=>{let C={x:0,z:0,ry:b.ry,w:4,d:_/2+1,y0:0,y1:0};return e.push(C),C})})}};u(a,28,62),a.ugol=-1,a.set=b=>{if(!(Math.abs(b-a.ugol)<1e-4)){a.ugol=b;for(let _ of c)_.piv.rotation.z=-_.s*b,_.box.forEach((y,v)=>{let g=3+v*_.L/5,T=_.rz/2-Math.cos(b)*g,A=_.dv.yt(_.rz/2)+Math.sin(b)*g,[w,R]=_.dv.P(_.s*T,0);y.x=w,y.z=R,y.w=3.2*Math.cos(b)+1.6,y.y0=A-3*Math.sin(b)-2.6,y.y1=A+3*Math.sin(b)+1.4})}};let h=55775,d=111400,f=(b,_)=>[(_-30.307)*h,-(b-59.939)*d];u(l(f(59.9335,30.2908),f(59.9361,30.2884),30,3,{h:9,c:"#7c8b98",girl:1,raz:50}),30,50),u(l(f(59.9465,30.3295),f(59.951,30.3256),24,4,{h:10,c:"#5d6f86",girl:1,raz:54}),24,54),l(f(59.9473,30.3034),f(59.9452,30.3031),26,5,{h:7.5,c:"#8a4a40"}),l(f(59.9481,30.2845),f(59.9497,30.2868),28,6,{h:8,c:"#7c8b98"}),u(l(f(59.9501,30.3491),f(59.9535,30.35),30,3,{h:9,c:"#7c8b98",raz:50}),30,50),a.ugol=-1;let x=[[f(59.9421,30.3066),f(59.9403,30.3095)],[f(59.9335,30.2908),f(59.9361,30.2884)],[f(59.9465,30.3295),f(59.951,30.3256)],[f(59.9473,30.3034),f(59.9452,30.3031)],[f(59.9481,30.2845),f(59.9497,30.2868)],[f(59.9501,30.3491),f(59.9535,30.35)]],S=(b,[_,y])=>{let v=y[0]-_[0],g=y[1]-_[1],T=Math.max(0,Math.min(1,((b[0]-_[0])*v+(b[1]-_[1])*g)/(v*v+g*g)));return Math.hypot(b[0]-_[0]-v*T,b[1]-_[1]-g*T)},p=new Sn,m=new Te;for(let b of n.roads){if(!b[1])continue;let _=je(b[2]);for(let y=1;y<_.length;y++){let v=_[y-1],g=_[y],T=Math.hypot(g[0]-v[0],g[1]-v[1]),A=[(v[0]+g[0])/2,(v[1]+g[1])/2];if(T<4||x.some(L=>S(A,L)<42))continue;let w=Math.atan2(v[1]-g[1],g[0]-v[0]),R=b[0]+3,C=Math.hypot(...A)<2e3;p.box("most","#4a4c55",A[0],2.7,A[1],T+2,.6,R,w);let E=[-(g[1]-v[1])/T*R/2,(g[0]-v[0])/T*R/2];for(let L of[-1,1])if(p.box("most","#b59c92",A[0]+E[0]*L,2.2,A[1]+E[1]*L,T+2,2.1,.5,w),C&&T<90)for(let N of[-.42,.42]){let D=A[0]+E[0]*L+(g[0]-v[0])*N,F=A[1]+E[1]*L+(g[1]-v[1])*N;p.box("most","#2f3a40",D,4,F,.3,3.4,.3),r.push(D,7.6,F)}e.push({x:A[0],z:A[1],ry:w,w:T/2+1,d:R/2+.5,y0:1.6,y1:4.6})}}p.mesh(t,m),i.add(m);let M=[];return i.traverse(b=>b.userData.gir&&M.push(...b.userData.gir)),{dv:a,lamp:r,gir:M}}var Ua,Gs,Sn,wm,gs,hr,yf,Th=Fe(()=>{en();io();si();Os();Tm();Sh();Ua=i=>new Ut(i),Gs=(i,t,e)=>new B(i,t,e),Sn=class{constructor(){this.k={}}add(t,e,n,s=0,r=0,o=0,l=0,a=0,c=0,u=1){if(e=e.clone(),!e.index){let S=e.attributes.position.count;e.setIndex([...Array(S).keys()])}e.deleteAttribute("uv");let h=new de().compose(Gs(s,r,o),new Ye().setFromEuler(new un(a,l,c,"YXZ")),Array.isArray(u)?Gs(...u):Gs(u,u,u));e.applyMatrix4(h);let d=e.attributes.position.count,f=new Float32Array(d*3),x=Ua(n);for(let S=0;S<d;S++)f.set([x.r,x.g,x.b],S*3);return e.setAttribute("color",new xn(f,3)),(this.k[t]=this.k[t]||[]).push(e),this}box(t,e,n,s,r,o,l,a,c=0,u=0,h=0){return this.add(t,new Nn(o,l,a),e,n,s+l/2,r,c,u,h)}cyl(t,e,n,s,r,o,l,a,c=24){return this.add(t,new ue(l,o,a,c),e,n,s+a/2,r)}lat(t,e,n,s,r,o,l=32){return this.add(t,new fs(o.map(a=>new ht(a[0],a[1])),l),e,n,s,r)}kol(t,e,n,s,r,o,l,a=10){return this.cyl(t,e,n,s,r,o,o*.86,l,a),this.box(t,e,n,s+l-.5,r,o*2.5,.7,o*2.5),this.box(t,e,n,s,r,o*2.5,.5,o*2.5)}front(t,e,n,s,r,o,l,a,c=0){let u=new Oe([new ht(-o/2,0),new ht(o/2,0),new ht(0,l)]),h=new tn(u,{depth:a,bevelEnabled:!1});return h.translate(0,0,-a/2),this.add(t,h,e,n,s,r,c)}mesh(t,e){for(let n in this.k){let s=new Xt(gi(this.k[n]),t[n]);s.castShadow=s.receiveShadow=!0,e.add(s)}return this.k={},e}},wm="varying vec3 vNw;";gs=(i,t,e,n,s=1)=>{i.box("zoloto","#ffd070",t,e,n,.45*s,5*s,.45*s),i.box("zoloto","#ffd070",t,e+3*s,n,2.6*s,.45*s,.45*s)},hr=(i,t,e=12)=>[...Array(e+1)].map((n,s)=>{let r=s/e*Math.PI/2;return[Math.max(.01,i*Math.cos(r)),t*Math.sin(r)]}),yf=(i,t)=>[[.82,0],[1,.14],[1.06,.28],[.98,.42],[.74,.56],[.44,.68],[.2,.8],[.07,.92],[.01,1]].map(e=>[e[0]*i,e[1]*t])});function Rm(i,t,e,n,s,r,o){let l=o.slab,a=[],c=new de,u=new Ye,h=new un,d=new B,f=new B,x=(b,_)=>{let y=e.h(b,_);return y>=2.9&&y<4.7},S=(b,_,y,v,g,T)=>{let A=new Kn(b,_,y);A.frustumCulled=!1,A.count=0,A.instanceMatrix.setUsage(ba),i.add(A);let w={im:A,set:(R,C)=>{A.count=g.okolo(R,C,v,y,(E,L)=>{T(E),A.setMatrixAt(L,c)}),A.instanceMatrix.needsUpdate=!0}};return a.push(w),w},p=(b,_,y,v,g=1,T=g,A=g)=>c.compose(d.set(b,_,y),u.setFromEuler(h.set(0,v,0)),f.set(g,T,A)),m=ve(new Dn({vertexColors:!0}),{key:"mel",vp:uo,v:"vN_=normal;",fp:uo,col:Cm,em:by});{let b=new Sn,_="#1d2422";b.cyl("a",_,0,0,0,.34,.2,1.1,6),b.cyl("a",_,0,1.1,0,.12,.08,6.5,5),b.box("a",_,0,6.7,0,1.5,.09,.09),b.cyl("s","#ffc27a",0,7.7,0,.22,.42,1.05,6),b.cyl("a",_,0,8.75,0,.5,.06,.5,6);let y=new ur;for(let v=0;v<n.fon.length;v+=2)x(n.fon[v],n.fon[v+1])&&y.add(n.fon[v],n.fon[v+1]);S(ka(b),m,l?420:900,l?300:460,y,v=>p(v[0],3,v[1],v[0]))}{let b=new Sn;b.box("a","#d8cdb8",0,-.7,0,2,2.1,.12),b.box("s","#9c6a34",0,-.35,.05,1.15,1.25,.08),b.box("a","#d8cdb8",0,-.35,.09,.09,1.25,.06),b.box("a","#d8cdb8",0,.35,.09,1.15,.08,.06);let _=new Oe([new ht(-1.25,0),new ht(1.25,0),new ht(0,.85)]),y=new tn(_,{depth:2.7,bevelEnabled:!1});b.add("a",y,"#4e5a5c",0,1.35,-2.5),b.box("a","#b9ad9a",-.96,-.7,-1.3,.1,2.1,2.5),b.box("a","#b9ad9a",.96,-.7,-1.3,.1,2.1,2.5);let v=new ur;for(let g of n.sluh)v.add(g[0],g[2],g[1],g[3]);S(ka(b),m,l?420:1e3,l?330:560,v,g=>p(g[0],g[2],g[1],g[3]))}{let b=new ur;for(let _ of n.trub)b.add(_[0],_[2],_[1]+.6,_[3],_[4]);S(n.OGOL(),n.tm,l?500:1200,l?300:520,b,_=>p(_[0],_[2],_[1],_[3],_[4],_[4],1))}{let b=new Sn;b.cyl("a","#ffffff",0,.62,0,.34,.2,.92,6),b.cyl("a","#20232c",-.1,0,0,.09,.09,.7,4),b.cyl("a","#20232c",.1,0,0,.09,.09,.7,4),b.add("a",new mi(.17,0),"#d9a98a",0,1.72,0),b.cyl("a","#40404a",0,1.76,0,.19,.1,.2,6);let y=ve(new Dn({vertexColors:!0}),{key:"lyud",vp:uo+"varying float vH_;",fp:uo+"varying float vH_;",v:"vN_=normal;{vec3 o=instanceMatrix[3].xyz;vH_=fract(dot(o.xz,vec2(.371,.713)));float t=uT*(.028+.03*vH_)+vH_*9.,f=fract(t),z=(1.-abs(f*2.-1.))*instanceMatrix[1].y*15.-7.5;float id=step(.3,fract(vH_*13.));if(f>.5)transformed.xz=-transformed.xz;transformed.y+=abs(sin(uT*6.+vH_*20.))*.05*id;if(position.y<.65)transformed.z+=sign(position.x)*sin(uT*6.+vH_*20.)*.2*id;transformed.z+=z*id;}",col:"if(min(vColor.r,min(vColor.g,vColor.b))>.97){float h=fract(vH_*37.);diffuseColor.rgb=h<.2?vec3(.42,.06,.07):h<.38?vec3(.05,.11,.26):h<.55?vec3(.35,.22,.1):h<.7?vec3(.06,.2,.15):h<.85?vec3(.55,.5,.44):vec3(.07,.07,.09);}",em:"totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.62,.32)*karta(vW.xz).r*uNoch*1.4;"}),v=new ur,g=[[560,40,110,170],[420,-60,60,60],[-60,440,60,70],[-60,640,45,60],[930,470,60,50],[1230,-60,25,40],[-265,260,45,45],[-20,-455,55,40],[-110,-560,50,60],[90,250,90,60],[520,-1180,45,50],[1660,-1800,40,70],[1190,560,60,30],[640,620,60,30]];for(let[T,A,w,R]of g)for(let C=0;C<w*3;C++){let E=We()*6.283,L=Math.sqrt(We())*R*1.25,N=T+Math.cos(E)*L,D=A+Math.sin(E)*L;x(N,D)&&v.add(N,D,E,.9+We()*.25)}for(let T=0;T<n.trot.length;T+=3)We()<.55&&x(n.trot[T],n.trot[T+1])&&v.add(n.trot[T],n.trot[T+1],n.trot[T+2],.9+We()*.25);S(ka(b),y,l?320:800,l?230:380,v,T=>p(T[0],3.02,T[1],T[2],T[3]))}{let b=new Sn;b.box("a","#ffffff",0,.35,0,1.8,.62,4.3),b.box("a","#10151f",0,.97,-.15,1.6,.52,2.3),b.box("a","#ffffff",0,1.47,-.15,1.5,.08,2),b.box("a","#0b0b0d",0,.1,0,1.86,.42,3),b.box("s","#ffe6b8",-.6,.6,2.13,.36,.2,.08),b.box("s","#ffe6b8",.6,.6,2.13,.36,.2,.08),b.box("s","#ff1808",-.6,.65,-2.13,.36,.16,.08),b.box("s","#ff1808",.6,.65,-2.13,.36,.16,.08);let _=ka(b),y=new tr;y.index=_.index;for(let C in _.attributes)y.setAttribute(C,_.attributes[C]);let v=l?130:320,g=new cs(new Float32Array(v*4),4),T=new cs(new Float32Array(v*2),2);y.setAttribute("aA",g),y.setAttribute("aB",T);let A=ve(new Dn({vertexColors:!0}),{key:"mash",vp:uo+"attribute vec4 aA;attribute vec2 aB;varying float vH_;",fp:uo+"varying float vH_;",v:"{vN_=normal;vec2 d=aA.zw-aA.xy;float l=length(d);d/=l;float t=fract(aB.x+uT*(8.+4.*aB.x)/l),k=smoothstep(0.,.04,t)*smoothstep(1.,.96,t);vH_=aB.x;vec2 n=vec2(-d.y,d.x);vec3 p=position*k;transformed.xz=aA.xy+d*t*l+n*aB.y-n*p.x+d*p.z;transformed.y=3.03+p.y;vec3 N=normal;N.xz=-n*normal.x+d*normal.z;vNormal=normalize(normalMatrix*N);}",col:"if(min(vColor.r,min(vColor.g,vColor.b))>.97&&vColor.r<1.1){float h=fract(vH_*91.7);diffuseColor.rgb=h<.25?vec3(.7):h<.45?vec3(.03):h<.6?vec3(.25,.27,.3):h<.74?vec3(.4,.03,.03):h<.87?vec3(.03,.1,.3):vec3(.85,.55,.05);}"+Cm.replace(".9)",".35)"),em:"if(vColor.r>1.15)totalEmissiveRadiance+=vColor.rgb*(.15+.5*uNoch);else totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.62,.32)*karta(vW.xz).r*uNoch*1.3;"}),w=new Xt(y,A);w.frustumCulled=!1,i.add(w);let R=new ur(200);for(let[C,E,L,N]of n.mash){let D=Math.hypot(E[0]-C[0],E[1]-C[1]);R.add((C[0]+E[0])/2,(C[1]+E[1])/2,C,E,L,N)}a.push({im:w,set:(C,E)=>{y.instanceCount=R.okolo(C,E,l?420:800,v,(L,N)=>{g.setXYZW(N,L[2][0],L[2][1],L[3][0],L[3][1]),T.setXY(N,L[4],L[5])}),g.needsUpdate=T.needsUpdate=!0}})}{let b=[],_=[],y=[],v=[];for(let C of[...n.dorogi].sort((E,L)=>E[0]-L[0])){if(C[1])continue;let E=je(C[2]),L=C[0]/2;if(!E.some(U=>Math.abs(U[0])<1900&&Math.abs(U[1])<1900))continue;let N=0,D=E.length,F=[0];for(let U=1;U<D;U++)F.push(N+=Math.hypot(E[U][0]-E[U-1][0],E[U][1]-E[U-1][1]));if(N<6)continue;let O=b.length/3;for(let U=0;U<D;U++){let V=E[Math.max(0,U-1)],$=E[Math.min(D-1,U+1)],nt=Math.hypot($[0]-V[0],$[1]-V[1])||1,dt=-($[1]-V[1])/nt,W=($[0]-V[0])/nt;for(let it of[-1,1])b.push(E[U][0]+dt*L*it,3.04+L*.002,E[U][1]+W*L*it),_.push(L*it,F[U]),y.push(L,N);U&&v.push(O+U*2-2,O+U*2-1,O+U*2,O+U*2,O+U*2-1,O+U*2+1)}}let T=new pe,A=(C,E,L)=>T.setAttribute(C,new zt(E,L));A("position",b,3),A("aU",_,2),A("aW",y,2),A("normal",b.map((C,E)=>E%3===1?1:0),3),T.setIndex(v);let w=ve(new Dn({color:"#2b2c33",transparent:!0,depthWrite:!1,side:Le,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),{key:"dor",vp:"attribute vec2 aU,aW;varying vec2 vU,vR;",v:"vU=aU;vR=aW;",fp:"varying vec2 vU,vR;",col:`float d=distance(vW,cameraPosition),vid=smoothstep(850.,420.,d);if(vid<.01)discard;float x=abs(vU.x),a=fwidth(vU.x)+.01,ay=fwidth(vU.y)+.01,kr=vR.x-x,kon=min(vU.y,vR.y-vU.y),n=ns(vW.xz*.7)*.5+ns(vW.xz*.09)*.5;diffuseColor.rgb=vec3(.075,.077,.092)*(.75+.55*n);
 float os=step(40.,vR.y)*step(4.6,vR.x)*smoothstep(.09+a,.09,abs(x-.0))*step(9.,kon),pol=step(40.,vR.y)*step(6.,vR.x)*smoothstep(.07+a,.07,abs(x-vR.x*.5))*step(.45,fract(vU.y/7.))*step(12.,kon),ze=step(30.,vR.y)*step(3.4,vR.x)*step(4.,kon)*step(kon,7.6)*step(.5,fract(vU.x*.8))*step(.5,kr);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62,.62,.6),max(ze*.85,max(os,pol)*.7)*smoothstep(500.,120.,d)*(1.-uSneg*.75)*(.7+.3*n));
 float bo=smoothstep(.34+a,.34,kr);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.2,.19,.2),bo*step(5.,kon));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8,.85,.93),uSneg*(.25+.6*smoothstep(1.6,.4,kr))*(.6+.5*n));diffuseColor.a=vid*(vR.x<3.?.75:.95)*smoothstep(0.,.05,kr);
 vec3 svet=(diffuseColor.rgb+.03)*(vec3(1.,.56,.24)*pow(karta(vW.xz).r,1.1)*3.1+vec3(.15,.11,.17))*uNoch;`,em:"totalEmissiveRadiance+=svet;"}),R=new Xt(T,w);R.receiveShadow=!0,R.renderOrder=1,R.frustumCulled=!1,i.add(R),a.push({im:R})}{let b=[],_=[],y=[],v=[],T=[];for(let O of t.land)for(let U of O.map(je))for(let V=0;V<U.length;V++){let $=U[V],nt=U[(V+1)%U.length],dt=Math.hypot(nt[0]-$[0],nt[1]-$[1]);if(dt<.6||Math.abs($[0])>2300||Math.abs($[1])>2300)continue;let W=(nt[1]-$[1])/dt,it=-(nt[0]-$[0])/dt,pt=($[0]+nt[0])/2,mt=($[1]+nt[1])/2;if(!(e.h(pt+W*60,mt+it*60)>2.5||e.h(pt+W*35,mt+it*35)>2.5)){T.push([$,nt,dt,W,it]);continue}let ot=-W*.35,Lt=-it*.35,bt=b.length/3;for(let[Ft,ee]of[[$,0],[nt,dt]])for(let ct of[0,1])b.push(Ft[0]+ot,3.96+ct*1.05,Ft[1]+Lt),_.push(ee,ct),y.push(W,0,it);v.push(bt,bt+1,bt+2,bt+2,bt+1,bt+3)}let A=new pe,w=(O,U,V)=>A.setAttribute(O,new zt(U,V));w("position",b,3),w("normal",y,3),w("aU",_,2),A.setIndex(v);let R=ve(new Dn({color:"#15191b",side:Le}),{key:"resh",vp:"attribute vec2 aU;varying vec2 vU;",v:"vU=aU;",fp:"varying vec2 vU;",col:`float d=distance(vW,cameraPosition);vec2 a=fwidth(vU)*.6;float s=fract(vU.x/3.2)*3.2,st=abs(s-1.6),r=0.;
 r=max(r,step(1.42,st));r=max(r,step(abs(vU.y-.93),.05+a.y));r=max(r,step(abs(vU.y-.1),.04+a.y));r=max(r,step(abs(vU.y-.7),.022+a.y));vec2 q=vec2(fract(vU.x/.4)*.4-.2,vU.y-.4);r=max(r,step(abs(length(q*vec2(1.,.62))-.17),.022+a.x*.5));r=max(r,step(abs(q.x),.016+a.x*.5));q=vec2(fract(vU.x/.2)*.2-.1,vU.y-.815);r=max(r,step(abs(length(q)-.08),.016+a.x*.4));
 if(d>420.||r<.5||h21(floor(gl_FragCoord.xy))<smoothstep(240.,420.,d))discard;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.75,.55,.2),step(1.42,st)*step(.86,vU.y)*.8);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95),uSneg*step(.9,vU.y));`,em:"totalEmissiveRadiance+=(diffuseColor.rgb+.02)*vec3(1.,.6,.3)*karta(vW.xz).r*uNoch;"}),C=new Xt(A,R);C.frustumCulled=!1,i.add(C),a.push({im:C});let E=new Sn,L="#a98a84",N=new Te,D=0,F=[];for(let[O,U,V,$,nt]of T){if(D+=V,V<26||D<170)continue;let dt=(O[0]+U[0])/2,W=(O[1]+U[1])/2;if(Math.abs(dt)>1900||Math.abs(W)>1900||F.some(ot=>Math.hypot(ot[0]-dt,ot[1]-W)<190)||e.most(dt,5,W,6)||!x(dt-$*3,W-nt*3))continue;D=0,F.push([dt,W]);let it=Math.atan2($,nt),pt=Math.cos(it),mt=Math.sin(it),at=(ot,Lt,bt,Ft,ee,ct)=>E.box("kamen",L,dt+ot*pt+bt*mt,Lt,W-ot*mt+bt*pt,Ft,ee,ct,it);at(0,-.6,2.6,9,1.1,5.2);for(let ot of[-1,1]){for(let Lt=0;Lt<7;Lt++)at(ot*(5.1+Lt*1.1),-.6,1.5,1.15,1.55+Lt*.45,3);at(ot*4.2,.5,4.8,.8,1,.8),E.add("kamen",new mi(.55,1),L,dt+ot*4.2*pt+4.8*mt,2,W-ot*4.2*mt+4.8*pt)}at(0,.5,.25,8.5,3.6,.5);for(let ot of[-1,1])at(ot*13,-.6,1.5,.5,5.2,3)}E.mesh(r,N),i.add(N),a.push({im:N})}{let b=[[1539,526],[1561,532],[1612,320],[1655,24],[1649,-34],[1584,-266],[1578,-319],[1427,-753],[1399,-770],[1299,-754],[1255,-834],[1036,-1351],[941,-1580]],_=[0];for(let C=1;C<b.length;C++)_.push(_[C-1]+Math.hypot(b[C][0]-b[C-1][0],b[C][1]-b[C-1][1]));let y=_[_.length-1],v=(C,E,L)=>{C=Math.min(y-.1,Math.max(.1,C));let N=1;for(;_[N]<C;)N++;let D=b[N-1],F=b[N],O=(C-_[N-1])/(_[N]-_[N-1]),U=(F[0]-D[0])/(_[N]-_[N-1]),V=(F[1]-D[1])/(_[N]-_[N-1]);L[0]=D[0]+U*O*(_[N]-_[N-1])-V*1.9*E,L[2]=D[1]+V*O*(_[N]-_[N-1])+U*1.9*E;let $=3;for(let nt=22;nt>3;nt-=.25){let dt=e.most(L[0],nt,L[2],0);if(dt&&dt.y1<20){$=dt.y1;break}}return L[1]=$,L},g=C=>{let E=new Sn,L="#d8403a",N="#efe2c4";E.box("a","#23262c",0,.2,0,2.2,.5,12.6),E.box("a",L,0,.65,0,2.6,1.05,13.6),E.box("a",N,0,1.7,0,2.6,.18,13.6),E.box("s","#c08a48",0,1.88,0,2.52,.95,13.3);for(let D=0;D<8;D++)E.box("a",N,0,1.88,-6.7+D*1.914,2.64,.95,.26);E.box("a",N,0,2.83,0,2.66,.3,13.6),E.box("a","#7f8a8c",0,3.13,0,2.2,.24,12.8);for(let D of[-1,1])E.box("s",D>0?"#ffe2b0":"#ff2010",-.8,.95,D*6.82,.32,.26,.08),E.box("s",D>0?"#ffe2b0":"#ff2010",.8,.95,D*6.82,.32,.26,.08);return C&&(E.box("a","#33383d",0,3.4,-1,.1,1.5,.1,0,.6),E.box("a","#33383d",0,3.4,-1.9,.1,1.5,.1,0,-.6),E.box("a","#33383d",0,4.65,-1.4,1.9,.08,.2)),ka(E)},T=[g(!0),g(!1)],A=[];for(let C of[1,-1])for(let E=0;E<2;E++){let L=new Xt(T[E],m);L.castShadow=!1,i.add(L),A.push({m:L,s:C,j:E})}let w=[0,0,0],R=[0,0,0];a.push({im:null,hod:(C,E,L)=>{for(let N of A){let D=(C*9.5+(N.s>0?y*.42:y*.75))%(y+260),O=(N.s>0?D-60:y-D+60)-N.s*N.j*14.4;v(O+5*N.s,N.s,w),v(O-5*N.s,N.s,R),N.m.visible=O>8&&O<y-8&&Math.hypot(w[0]-E,w[2]-L)<1500,N.m.position.set((w[0]+R[0])/2,(w[1]+R[1])/2+.05,(w[2]+R[2])/2),N.m.rotation.set(Math.atan2(R[1]-w[1],Math.hypot(w[0]-R[0],w[2]-R[2])),Math.atan2(w[0]-R[0],w[2]-R[2]),0,"YXZ")}}}),a.tram=v,a.DL=y}let M=!0;return{obj:a.map(b=>b.im).filter(Boolean),set(b,_){if(M)for(let y of a)y.set&&y.set(b,_)},hod(b,_,y){for(let v of a)v.hod&&v.hod(b,_,y)},pryat(){M=!1;for(let b of a)b.set&&(b.im.visible=!1)}}}var ka,by,Cm,uo,ur,Pm=Fe(()=>{en();io();si();Th();Os();ka=i=>{let t=[];for(let e in i.k){let n=gi(i.k[e]);if(e==="s"){let s=n.attributes.color;for(let r=0;r<s.count*3;r++)s.array[r]*=4}t.push(n)}return i.k={},gi(t)},by="totalEmissiveRadiance+=step(1.15,vColor.r)*vColor.rgb*(.12+.5*uNoch);",Cm="diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.96,1.),uSneg*smoothstep(.5,.8,vN_.y)*.9);",uo="varying vec3 vN_;",ur=class{constructor(t=100){this.sh=t,this.m=new Map}add(t,e,...n){let s=Math.floor(t/this.sh)+"_"+Math.floor(e/this.sh),r=this.m.get(s);r||this.m.set(s,r=[]),r.push([t,e,...n])}okolo(t,e,n,s,r){let o=Math.ceil(n/this.sh),l=Math.floor(t/this.sh),a=Math.floor(e/this.sh),c=[];for(let h=-o;h<=o;h++)for(let d=-o;d<=o;d++){let f=this.m.get(l+h+"_"+(a+d));if(f){let x=Math.hypot((l+h+.5)*this.sh-t,(a+d+.5)*this.sh-e);x<n+this.sh*.5&&c.push([x,f])}}c.sort((h,d)=>h[0]-d[0]);let u=0;for(let[,h]of c)for(let d of h){if(u>=s)return u;r(d,u++)}return u}}});var Fa,Im=Fe(()=>{en();Fa=class i extends Xt{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=e.color!==void 0?new Ut(e.color):new Ut(8355711),r=e.textureWidth||512,o=e.textureHeight||512,l=e.clipBias||0,a=e.shader||i.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,u=new jn,h=new B,d=new B,f=new B,x=new de,S=new B(0,0,-1),p=new He,m=new B,M=new B,b=new He,_=new de,y=new cn(r,o,{samples:c,type:dn}),v=new ke({name:a.name!==void 0?a.name:"unspecified",uniforms:Ci.clone(a.uniforms),fragmentShader:a.fragmentShader,vertexShader:a.vertexShader});v.uniforms.tDiffuse.value=y.texture,v.uniforms.color.value=s,v.uniforms.textureMatrix.value=_,this.material=v,this.onBeforeRender=function(g,T,A){let w=this.getReflectionCamera(A);if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(A.matrixWorld),x.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(x),m.subVectors(d,f),m.dot(h)>0===!0&&this.forceUpdate===!1)return;m.reflect(h).negate(),m.add(d),x.extractRotation(A.matrixWorld),S.set(0,0,-1),S.applyMatrix4(x),S.add(f),M.subVectors(d,S),M.reflect(h).negate(),M.add(d),w.position.copy(m),w.up.set(0,1,0),w.up.applyMatrix4(x),w.up.reflect(h),w.lookAt(M),w.far=A.far,w.updateMatrixWorld(),w.projectionMatrix.copy(A.projectionMatrix),w.projectionMatrix.elements[8]*=-1,w.projectionMatrix.elements[12]*=-1,_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(w.projectionMatrix),_.multiply(w.matrixWorldInverse),_.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,d),u.applyMatrix4(w.matrixWorldInverse),p.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let C=w.projectionMatrix;w.isOrthographicCamera?(b.x=(Math.sign(p.x)+C.elements[8])/C.elements[0],b.y=(Math.sign(p.y)+C.elements[9])/C.elements[5],b.z=-A.far,b.w=1):(b.x=(Math.sign(p.x)+C.elements[8])/C.elements[0],b.y=(Math.sign(p.y)+C.elements[9])/C.elements[5],b.z=-1,b.w=(1+C.elements[10])/C.elements[14]),p.multiplyScalar(2/p.dot(b)),C.elements[2]=p.x,C.elements[6]=p.y,w.isOrthographicCamera?(C.elements[10]=p.z-l,C.elements[14]=p.w-1):(C.elements[10]=p.z+1-l,C.elements[14]=p.w),n.visible=!1;let E=g.getRenderTarget(),L=g.xr.enabled,N=g.shadowMap.autoUpdate;g.xr.enabled=!1,g.shadowMap.autoUpdate=!1,g.setRenderTarget(y),g.state.buffers.depth.setMask(!0),g.autoClear===!1&&g.clear(),g.render(T,w),g.xr.enabled=L,g.shadowMap.autoUpdate=N,g.setRenderTarget(E);let D=A.viewport;D!==void 0&&g.state.viewport(D),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return y},this.dispose=()=>{super.dispose(),y.dispose(),n.material.dispose()},this.getReflectionCamera=function(g){let T=this._reflectionCameras.get(g);return T===void 0&&(T=g.clone(),this._reflectionCameras.set(g,T)),T}}};Fa.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`}});function Nm(){let i=new Xt(new Ue(6e3,48,32),new ke({uniforms:se,side:En,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}",fragmentShader:Sy}));return i.frustumCulled=!1,i.renderOrder=-10,i}function Dm(i,t){let e={name:"Voda",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:"uniform mat4 textureMatrix;varying vec4 vU;varying vec3 vW;void main(){vU=textureMatrix*vec4(position,1.);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:Us+ks+`uniform sampler2D tDiffuse;uniform vec3 uSolC,uVodC,uNebo;uniform float uLed;varying vec4 vU;varying vec3 vW;
 float vl(vec2 p){float t=uT;return ns(p*.09+vec2(t*.16,t*.09))*1.6+ns(p*.31+vec2(-t*.34,t*.25))*.62+ns(p*.95+vec2(t*.7,-t*.55))*.24;}
 vec2 vor(vec2 p){vec2 i=floor(p),f=fract(p);float a=9.,b=9.,id=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y);vec2 o=vec2(h21(i+g),h21(i+g+41.));float d=length(g+o-f);if(d<a){b=a;a=d;id=h21(i+g+7.);}else if(d<b)b=d;}return vec2(b-a,id);}
 void main(){vec3 e=cameraPosition-vW;float L=length(e);e/=L;float far=1./(1.+L*L/90000.);vec2 p=vW.xz;float E=.25+L*.004;float h=vl(p);vec2 g=vec2(vl(p+vec2(E,0.))-h,vl(p+vec2(0.,E))-h)/E;g*=(1.-uLed*.9)*mix(.35,1.,far);
 vec3 n=normalize(vec3(-g.x*.42,1.,-g.y*.42));vec2 uv=vU.xy/vU.w;vec2 b=vec2(n.x,n.z)*.05*(.4+.6*far);
 float jj=h21(gl_FragCoord.xy)-.5;float st=(.010+.030*(1.-e.y))*(1.-uLed*.6);vec3 r=vec3(0.);float ws=0.;for(int i=0;i<TAPS;i++){float k=(float(i)+.5+jj*.9)/float(TAPS)*2.-1.;float w=1.-.55*abs(k);vec2 o=uv+b+vec2(sin(k*5.+h*6.)*.0025,k*st);r+=texture2D(tDiffuse,clamp(o,.002,.998)).rgb*w;ws+=w;}r/=ws;
 float cs=max(dot(e,n),0.);float F=.07+.93*pow(1.-cs,4.);F=clamp(F+.16*uNoch,0.,1.);vec3 c=mix(uVodC*(.8+.5*h*.4),r*mix(vec3(1.),vec3(.86,.93,1.1),.6),F);
 vec3 H=normalize(e+uSol);c+=uSolC*pow(max(dot(n,H),0.),220.)*1.6*(1.-uLed);c+=uNebo*.10*(h-1.2)*far*(1.-uLed);
 if(uLed>.01){vec2 q=p*.028+vec2(ns(p*.05),ns(p*.05+9.))*.7;vec2 v=vor(q);float aa=fwidth(v.x)+.006;float cr=smoothstep(.05+aa,.02,v.x);vec2 v2=vor(q*3.7+3.);float cr2=smoothstep(.03+aa*3.,.0,v2.x)*far;float sn=smoothstep(.30,.62,fbm(p*.035)+v.y*.35-.12);
  vec3 ice=mix(vec3(.30,.55,.68),vec3(.52,.74,.84),fbm(p*.2));ice=mix(ice,r,.18+.5*F);vec3 snow=vec3(.86,.92,1.)*(.86+.2*ns(p*.35));vec3 i=mix(ice,snow,sn);i=mix(i,vec3(.75,.88,.95),cr2*.45*(1.-sn));float pol=smoothstep(.60,.66,fbm(p*.006+4.));vec3 w=mix(vec3(.03,.13,.22),r,.25+.6*F);i=mix(i,w,max(cr*.85,pol*smoothstep(.12,.3,v.x*0.+v.y)));c=mix(c,i,uLed);}
 gl_FragColor=vec4(tuman(c,vW),1.);}`.replaceAll("TAPS",i.tap)},n=new Fa(new On(52e3,52e3),{textureWidth:i.otr,textureHeight:i.otr,clipBias:.02,multisample:i.ms,shader:e});n.rotation.x=-Math.PI/2;let s=n.material.uniforms;for(let l in se)s[l]=se[l];let r=n.onBeforeRender,o=0;return n.onBeforeRender=function(l,a,c){if(i.cherez&&o++%2)return;let u=t.map(h=>h.visible);t.forEach(h=>h.visible=!1),r.call(n,l,a,c),t.forEach((h,d)=>h.visible=u[d])},n}var Be,Mf,xs,Lm,Sy,Um=Fe(()=>{en();Im();si();Be=i=>new Ut(i),Mf=(i,t,e)=>new B(i,t,e).normalize();Object.assign(se,{uSiy:{value:0},uRad:{value:0},uZv:{value:1},uObl:{value:Be("#fff")},uDisk:{value:1},uLed:{value:0},uVodC:{value:Be("#000")}});xs={noch:{noch:1,okna:.42,sneg:0,flud:1,tum:[16e-5,.0011,26],tumC:Be("#20255c"),tumS:Be("#4a4c96"),sol:Mf(.62,.36,-.7),solC:Be("#8fa6ff"),li:.75,nebo:Be("#060a2c"),gor:Be("#2b2a72"),obl:Be("#39408c"),zem:Be("#1a1730"),hs:Be("#4a58c0"),hz:Be("#2a1c3c"),hi:.75,zv:1,disk:1,led:0,vod:Be("#050a22"),eks:1.12,bl:.55,env:.7,most:1.08,sneg_:0},belaya:{noch:.42,okna:.2,sneg:0,flud:.42,tum:[2e-4,.0014,24],tumC:Be("#c79fb4"),tumS:Be("#ffb27a"),sol:Mf(.55,.13,-.82),solC:Be("#ffb27c"),li:2.1,nebo:Be("#4b6fbe"),gor:Be("#efa99a"),obl:Be("#ffc3a8"),zem:Be("#6d5a78"),hs:Be("#93a4e6"),hz:Be("#7a5a70"),hi:1.25,zv:.05,disk:.9,led:0,vod:Be("#2b3f74"),eks:.92,bl:.28,env:.9,most:1.08,sneg_:0},zima:{noch:0,okna:.06,sneg:1,flud:0,tum:[13e-5,6e-4,30],tumC:Be("#b9d3ee"),tumS:Be("#fff0d2"),sol:Mf(.66,.3,.52),solC:Be("#ffd49a"),li:4.1,nebo:Be("#2f7fd6"),gor:Be("#a9d0f2"),obl:Be("#ffffff"),zem:Be("#8d9cb8"),hs:Be("#a9cdfa"),hz:Be("#a6a9c0"),hi:.8,zv:0,disk:1.4,led:1,vod:Be("#1c4468"),eks:.84,bl:.16,env:.55,most:0,sneg_:1}},Lm=(i,t,e)=>{let n={};for(let s in i){let r=i[s],o=t[s];n[s]=typeof r=="number"?r+(o-r)*e:Array.isArray(r)?r.map((l,a)=>l+(o[a]-l)*e):r.isColor?r.clone().lerp(o,e):r.clone().lerp(o,e).normalize()}return n},Sy=Us+ks+`uniform vec3 uSolC,uNebo,uGor,uObl;uniform float uSiy,uRad,uZv,uDisk;varying vec3 vD;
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
gl_FragColor=vec4(c,1.);}`});function km(i,t,e,n){let s=document.createElement("canvas");s.width=s.height=li;let r=s.getContext("2d",{alpha:!1,willReadFrequently:!0}),o=A=>(A+fr)*li/(2*fr);r.fillStyle="#000",r.fillRect(0,0,li,li),r.lineJoin="round";let l=(A,w,R)=>{let C=Math.min(255,Math.round(w*2));r.fillStyle=r.strokeStyle=`rgb(${C},${C},${C})`,r.beginPath();for(let E of A)E.forEach((L,N)=>N?r.lineTo(o(L[0]),o(L[1])):r.moveTo(o(L[0]),o(L[1]))),r.closePath();r.fill("evenodd"),R&&(r.lineWidth=R,r.stroke())};for(let A of i.land)l(A.map(je),4,0);let a=[];for(let A of i.b){let w=A[4].map(je);Math.abs(w[0][0])<fr+100&&Math.abs(w[0][1])<fr+100&&a.push([w,3+A[1]/10+A[2]/10*.62])}for(let A of t)A.p&&a.push([A.p,A.h+3]);for(let A of i.parts){let w=je(A[7]);Math.abs(w[0][0])<fr+100&&Math.abs(w[0][1])<fr+100&&a.push([[w],3+A[1]/10-(A[2]?A[3]/20:0)])}a.sort((A,w)=>A[1]-w[1]);for(let[A,w]of a)l(A,w,3.2);let c=r.getImageData(0,0,li,li).data,u=new Uint8Array(li*li);for(let A=0;A<li*li;A++)u[A]=c[A*4];s.width=1;let h=t.filter(A=>!A.p),d=2240,f=13440,x=A=>(A+f)*d/(2*f);s.width=s.height=d,r.fillStyle="#000",r.fillRect(0,0,d,d);let S=(A,w)=>{let R=Math.min(255,Math.ceil(w));r.fillStyle=`rgb(${R},${R},${R})`,r.beginPath(),A.forEach((C,E)=>E?r.lineTo(x(C[0]),x(C[1])):r.moveTo(x(C[0]),x(C[1]))),r.closePath(),r.fill()};for(let A of i.land)S(je(A[0]),4);for(let A of i.b){let w=je(A[4][0]);Math.max(Math.abs(w[0][0]),Math.abs(w[0][1]))>fr-100&&S(w,(A.top||20)+1)}for(let A=0;A<n.n;A++){let w=n.A,R=A*6,C=w[R]/2,E=w[R+1]/2,L=w[R+2]/20+4,N=w[R+3]/20+4,D=w[R+5]/1e4,F=Math.cos(D),O=Math.sin(D);S([[L,N],[L,-N],[-L,-N],[-L,N]].map(([U,V])=>[C+F*U-O*V,E+O*U+F*V]),3+w[R+4]/10+1)}let p=r.getImageData(0,0,d,d).data,m=new Uint8Array(d*d);for(let A=0;A<d*d;A++)m[A]=p[A*4];s.width=1;let M=new Map;for(let A of h){let w=(A.r||Math.hypot(A.w,A.d)/2)+3;for(let R=Math.floor((A.x-w)/64);R<=Math.floor((A.x+w)/64);R++)for(let C=Math.floor((A.z-w)/64);C<=Math.floor((A.z+w)/64);C++){let E=R*1e3+C;M.has(E)||M.set(E,[]),M.get(E).push(A)}}let b=(A,w)=>{let R=x(A)|0,C=x(w)|0;return R<0||C<0||R>=d||C>=d?4:m[C*d+R]},_=(A,w)=>{let R=o(A)|0,C=o(w)|0,E=R<0||C<0||R>=li||C>=li?b(A,w):u[C*li+R]/2;for(let L of M.get(Math.floor(A/64)*1e3+Math.floor(w/64))||[]){let N=A-L.x,D=w-L.z;if(L.r)L.h>E&&N*N+D*D<(L.r+1.6)**2&&(E=L.h);else if(L.h+3>E){let F=Math.cos(L.ry),O=Math.sin(L.ry);Math.abs(N*F-D*O)<L.w/2+1.6&&Math.abs(N*O+D*F)<L.d/2+1.6&&(E=L.h+3)}}return E},y=(A,w,R,C=1.7)=>{for(let E of e){if(w>E.y1+C||w<E.y0-C)continue;let L=A-E.x,N=R-E.z;if(Math.abs(L)+Math.abs(N)>90)continue;let D=Math.cos(E.ry),F=Math.sin(E.ry);if(Math.abs(L*D-N*F)<E.w+C&&Math.abs(L*F+N*D)<E.d+C)return E}return null},T={h:_,most:y,ryad:(A,w,R)=>e.filter(C=>Math.abs(C.x-A)<R+C.w&&Math.abs(C.z-w)<R+C.w).map(C=>({b:C,c:Math.cos(C.ry),s:Math.sin(C.ry)})),verh:(A,w,R,C=3)=>{let E=0;for(let{b:L,c:N,s:D}of R){let F=A-L.x,O=w-L.z;L.y1>E&&Math.abs(F*N-O*D)<L.w+C&&Math.abs(F*D+O*N)<L.d+C&&(E=L.y1)}return E},bit:(A,w,R)=>w<T.h(A,R)+1.7||!!y(A,w,R)};return T}var li,fr,dr,za,bf,wh,Fm=Fe(()=>{Os();li=1800,fr=1800;dr=(i,t,e)=>Math.max(t,Math.min(e,i)),za=i=>(i%=Math.PI*2,i>Math.PI?i-Math.PI*2:i<-Math.PI?i+Math.PI*2:i),bf=[[56,24,-240],[200,38,-560],[400,60,-1010],[430,80,-1230],[560,85,-1360],[720,60,-1180],[760,34,-760],[600,26,-520],[430,48,-230],[440,60,-60],[330,58,110],[140,62,60],[10,58,130],[-60,62,300],[-150,74,480],[-110,84,640],[40,80,640],[90,66,500],[-20,60,380],[-230,34,330],[-300,24,160],[-190,22,70]],wh=class{constructor(t){this.tv=t,this.reset()}reset(){this.dom=[-60,34,-60,-3.42],Object.assign(this,{x:this.dom[0],y:this.dom[1],z:this.dom[2],yaw:this.dom[3],pit:0,kr:0,v:20,k:0,put:0,udar:0,zast:0,pol:void 0,ps:0,pv:0,ust:0,stor:0,vp:0})}opora(t,e,n){let s=this.tv,r=Math.max(80,this.v*1.6),o=50,l=Math.max(7,this.v*.45),a=s.ryad(this.x,this.z,r+8),c=0;for(let h=0;h<=o;h++){let d=r*h/o,f=.5*Math.max(0,d-l);for(let x of[-3,0,3]){let S=this.x+e*d-n*x,p=this.z+n*d+e*x,m=Math.max(s.h(S,p),s.verh(S,p,a)),M=m+3-f;if(M<=c)continue;let b=M-this.y,_=b>0?dr((40-(m-this.y))/14,0,1):1;c=Math.max(c,b>0?this.y+b*_:M)}}this.pol===void 0&&(this.pol=this.ps=c,this.pv=0),this.pol=Math.max(c,this.pol-this.v*.15*t);let u=this.ps;this.ps+=(this.pol-this.ps)*(1-Math.exp(-6*t)),this.pv+=((this.ps-u)/t/Math.max(12,this.v)-this.pv)*(1-Math.exp(-8*t))}avto(){let t=bf[this.k],e=t[0]-this.x,n=t[2]-this.z,s=Math.hypot(e,n);return(s<32||s<75&&Math.abs(za(Math.atan2(-e,-n)-this.yaw))>1.5)&&(this.k=(this.k+1)%bf.length),[dr(-za(Math.atan2(-e,-n)-this.yaw)*1.6,-1,1),dr((t[1]-this.y)/Math.max(s,25)*2.6,-1,1)]}blizh(){let t=1e9;bf.forEach((e,n)=>{let s=e[0]-this.x,r=e[2]-this.z,o=Math.hypot(s,r),l=Math.abs(za(Math.atan2(-s,-r)-this.yaw)),a=o+l*260;a<t&&o>50&&(t=a,this.k=n)})}visit(t,e){let[n,s,r,o]=this.dom;this.x=n,this.z=r,this.y=s+Math.sin(t*.5)*.6*e,this.yaw=o+Math.sin(t*.16)*.07*e,this.kr=Math.sin(t*.35)*.12*e,this.pit=0,this.v=20}shag(t,e,n,s){let r=Math.ceil(t/.03);for(let o=0;o<r;o++)this.sh(t/r,e,n,s)}sh(t,e,n,s){let r=this.tv,o=g=>1-Math.exp(-g*t);this.kr+=(e-this.kr)*o(3.2);let l=n*.72,a=Math.max(0,Math.abs(this.x)-10200)*Math.sign(this.x),c=Math.max(0,Math.abs(this.z)-10200)*Math.sign(this.z),u=Math.hypot(a,c);if(u>0){let g=za(Math.atan2(a,c)-this.yaw);this.yaw+=g*o(.02*Math.min(60,u))}l=Math.min(l,(530-this.y)/60);let h=-Math.sin(this.yaw),d=-Math.cos(this.yaw);this.opora(t,h,d);let f=Math.min(.95,(this.ps-this.y)/(.8*dr(this.v,18,42))+dr(this.pv,-.15,.6)),x=dr((f-l)/.2,0,1);l=Math.max(l,f),this.pit+=(l-this.pit)*o(2.8+2.2*x),this.yaw=za(this.yaw-this.kr*.95*t);let S=dr((this.y-50)/250,0,1),p=(this.tempo||(s?62+S*70:26+S*16))*(1-Math.abs(this.kr)*.12);this.v+=(p-this.v)*o(s?1.6:1.1);let m=Math.cos(this.pit)*this.v,M=h*m*t,b=d*m*t,_=Math.sin(this.pit)*this.v*t,y=0;if(!r.bit(this.x+M,this.y+_,this.z+b))this.x+=M,this.y+=_,this.z+=b;else{y=1,r.bit(this.x+M,this.y,this.z)?y=2:this.x+=M,r.bit(this.x,this.y,this.z+b)?y=y===2?3:2:this.z+=b,r.bit(this.x,this.y+_,this.z)||(this.y+=_);let g=T=>{let A=0;for(let w of[6,14,26])A+=r.bit(this.x-Math.sin(this.yaw+T)*w,this.y,this.z-Math.cos(this.yaw+T)*w)?1:0;return A};this.stor||(this.stor=g(.7)<=g(-.7)?1:-1),this.v+=(12-this.v)*o(3)}y?(this.udar+=(1-this.udar)*o(4),this.zast+=t):(this.udar*=Math.exp(-3*t),this.zast=Math.max(0,this.zast-t*2),this.udar<.05&&(this.stor=0)),this.ust+=((y?this.stor*1.5:0)-this.ust)*o(6),this.yaw+=this.ust*t,this.vp+=((this.zast>.35?16:0)-this.vp)*o(5),this.vp>.05&&!r.most(this.x,this.y+this.vp*t,this.z)&&(this.y+=this.vp*t);let v=r.h(this.x,this.z)+1.75;this.y<v&&v-this.y<8&&(this.y+=(v-this.y)*o(9)),this.y<2.3&&(this.y=2.3),this.put+=Math.hypot(M,b)}}});function zm(i,t){let e=[];for(let o=0;o<t*3;o++)e.push(Math.random());let n=new pe;n.setAttribute("position",new zt(e,3));let s={...se,uSn:{value:0}},r=new Ti(n,new ke({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:"uniform float uT,uPx,uSn;varying float vA;void main(){vec3 B=vec3(90.,60.,90.);vec3 q=position*B+vec3(sin(uT*.7+position.z*40.)*2.+uT*2.2,-uT*(3.5+3.*position.x),cos(uT*.6+position.x*40.)*2.);vec3 w=cameraPosition+mod(q-cameraPosition,B)-B*.5;vec4 v=viewMatrix*vec4(w,1.);gl_Position=projectionMatrix*v;float d=-v.z;gl_PointSize=clamp(.11*uPx/d,1.2,14.);vA=uSn*smoothstep(46.,20.,d)*smoothstep(1.,4.,d)*.85;}",fragmentShader:"varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(1.,1.,1.05),vA*smoothstep(1.,.2,d));}"}));return r.frustumCulled=!1,i.add(r),{m:r,u:s}}function Om(i,t,e){let n=[];for(let h=0;h<t.trees.length;h+=2)n.push([t.trees[h]/10,t.trees[h+1]/10]);{let h=(f,x)=>{let S=!1;for(let p=0,m=ho.length-1;p<ho.length;m=p++){let[M,b]=ho[p],[_,y]=ho[m];b>x!=y>x&&f<(_-M)*(x-b)/(y-b)+M&&(S=!S)}return S},d=[];for(let f=0;f<1600&&d.length<230;f++){let x=-130+We()*420,S=110+We()*350;h(x,S)&&e.h(x,S)<4.6&&d.every(p=>Math.hypot(p[0]-x,p[1]-S)>7.5)&&d.push([x,S])}n.push(...d)}let s=h=>{let d=h?[[0,6.1,0,2.5,"#517c37"],[1.5,4.9,.6,1.75,"#64903d"],[-1.4,5.1,-.5,1.8,"#466e33"],[.2,4.5,-1.6,1.6,"#4c7834"],[-.5,4.6,1.6,1.6,"#5a873a"],[.3,8,.1,1.55,"#6d9a45"]]:[[0,5.9,0,2.9,"#517c37"],[.9,4.7,.9,2,"#5d8a3b"],[-1.1,4.8,-.7,2,"#466e33"]],f=new Sn,x="#4a3a2c";if(f.cyl("a",x,0,0,0,.3,.17,4,h?6:4),h)for(let[S,p]of[[.6,.6],[2.7,.7],[4.8,.6]])f.add("a",new ue(.06,.12,2.6,4),x,Math.sin(S)*.8,4,Math.cos(S)*.8,S,p);return d.forEach(([S,p,m,M,b],_)=>{let y=new mi(1,h&&!_?2:h?1:0),v=y.attributes.position;for(let w=0;w<v.count;w++){let R=v.getX(w),C=v.getY(w),E=v.getZ(w),L=.88+.2*Math.sin(R*5.1+C*3.3+_)*Math.cos(E*4.7+C*2+_*2);v.setXYZ(w,R*L,C*L*.92,E*L)}f.add("a",y,b,S,p,m,_,0,0,M);let g=f.k.a[f.k.a.length-1],T=g.attributes.position,A=g.attributes.normal;for(let w=0;w<T.count;w++){let R=new B(T.getX(w)*.8+(T.getX(w)-S)*.8,T.getY(w)-4.6,T.getZ(w)*.8+(T.getZ(w)-m)*.8).normalize();A.setXYZ(w,R.x,R.y,R.z)}}),f},r=ve(new Dn({vertexColors:!0}),{key:"der",vp:"varying float vY_;varying vec3 vL;",v:"vY_=position.y;vL=position;",fp:"varying float vY_;varying vec3 vL;",col:"float kr_=smoothstep(2.6,3.4,vY_);diffuseColor.rgb*=1.-kr_*.15*(1.-smoothstep(3.,8.,vY_));float lh=smoothstep(.2,.8,ns(vL.xz*4.6+vL.y*2.9)*.5+ns(vL.yx*8.3+vL.z*5.1)*.5),dl_=distance(vW,cameraPosition);if(vY_>3.3&&kr_>.5){float pr=ns(vL.xz*5.3+vL.y*3.1)*.55+ns(vL.xy*9.7+vL.z*4.3)*.45,kn_=abs(dot(normalize(vNormal),normalize(vViewPosition)));if(pr<(.52*smoothstep(.4,.05,kn_)+uSneg*.3)*smoothstep(420.,140.,dl_))discard;lh=mix(lh,smoothstep(.3,.7,ns(vL.xz*15.+vL.y*11.)),.55*smoothstep(70.,25.,dl_));}diffuseColor.rgb*=mix(1.,.62+.76*lh,kr_*smoothstep(260.,60.,dl_))*(.72+.5*smoothstep(3.5,8.,vY_));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.88,.94,1.),uSneg*kr_*(.6+.4*ns(vL.xz*3.+vL.y*2.)));",em:"totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.55,.22)*karta(vW.xz).r*uNoch*2.6*smoothstep(9.,2.,vY_)+diffuseColor.rgb*vec3(.3,.38,.6)*uNoch*.35*kr_;{vec3 q=vL*2.1,i=floor(q),f=fract(q)-.5;float h=h31(i);if(kr_>.5&&h>.8)totalEmissiveRadiance+=vec3(1.,.62,.25)*uNoch*smoothstep(.22,.05,length(f))*2.6;}"}),o=[2,0].map(h=>{let d=new Te;return s(h).mesh({a:r},d),d.children[0].geometry}),l=new Map,a=new de,c=new Ye,u=new un;return n.forEach(h=>{let d=.85+We()*.7;a.compose(new B(h[0],3,h[1]),c.setFromEuler(u.set(0,We()*6,0)),new B(d,d*(.9+We()*.3),d));let f=Math.floor(h[0]/400)+"_"+Math.floor(h[1]/400);l.has(f)||l.set(f,[]),l.get(f).push(a.clone())}),[...l].map(([h,d])=>{let[f,x]=h.split("_").map(Number),S=o.map(p=>{let m=new Kn(p,r,d.length);return d.forEach((M,b)=>m.setMatrixAt(b,M)),m.castShadow=!0,i.add(m),m});return{x:(f+.5)*400,z:(x+.5)*400,m:S}})}function Sf(i,t){let e=new Te,n=new Sn,s=new Oe;s.moveTo(-11,0),s.quadraticCurveTo(-3,-3.2,9,-1.2),s.quadraticCurveTo(13,.6,15,3.4),s.lineTo(8,2),s.lineTo(-8,2),s.lineTo(-12.5,4.2),s.closePath();for(let[c,u]of[[1,5],[0,3]]){let h=new tn(s,{depth:u,bevelEnabled:!0,bevelSize:.5,bevelThickness:1.2,bevelSegments:3});h.translate(0,1.6,-u/2),n.add("most",h,"#6a3c26")}n.box("zoloto","#ffc24d",0,3.5,0,21,.35,7.6);for(let[c,u]of[[-6,20],[1,24],[7.5,19]])n.cyl("most","#5b3a26",c,2,0,.3,.16,u,8);let r=new ue(.18,.08,9,6);n.add("most",r,"#5b3a26",17,6.6,0,0,0,-1.15);for(let c=0;c<9;c++)for(let u of[-1,1])n.box("svet","#ffc066",-9+c*2.2,2.6,u*3.75,.7,.7,.2);n.mesh(i,e);let o=ve(new Ie({color:t,roughness:.75,side:Le}),{key:"parus",v:"transformed.z+=sin(uT*1.6+position.x*.4+position.y*.3)*.18;",em:"totalEmissiveRadiance+=diffuseColor.rgb*(.10+.5*uNoch);"}),l=new Te;for(let[c,u,h]of[[-6,20,9],[1,24,11],[7.5,19,9]])for(let d=0;d<3;d++){let f=u*.27,x=h*(1-d*.2),S=new On(x,f,8,6),p=S.attributes.position;for(let M=0;M<p.count;M++){let b=p.getX(M)/x*2,_=p.getY(M)/f*2;p.setZ(M,2.1*(1-b*b*.8)*(1-_*_*.7)),p.setX(M,p.getX(M)*(1-.08*_))}S.computeVertexNormals();let m=new Xt(S,o);m.rotation.y=Math.PI/2,m.position.set(c,4.8+f/2+d*(f+.35),0),l.add(m)}let a=new pe;return a.setAttribute("position",new zt([9,19,0,9,6,0,20,9.5,0],3)),a.computeVertexNormals(),l.add(new Xt(a,o)),e.add(l),e.userData.par=l,e}function Bm(i,t){let e={...t,kamen:ve(new Ie({vertexColors:!0,roughness:.7}),{key:"kater",em:"totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.72,.45)*uNoch*.10;"})};return[[[-560,330],[-330,210],[-160,90],[-60,-60],[20,-210]],[[120,-330],[330,-520],[560,-640],[820,-690],[1050,-660]],[[-60,-600],[90,-560],[240,-430],[430,-450],[700,-600]],[[-240,120],[-420,250],[-640,350],[-820,430]],[[250,-800],[120,-720],[-20,-760],[-160,-860]]].map((s,r)=>{let o=new Te,l=new Sn,a=new Oe;a.moveTo(-8,0),a.lineTo(6,0),a.lineTo(9.5,2.2),a.lineTo(-8.6,2.2);let c=new tn(a,{depth:4.4,bevelEnabled:!1});c.translate(0,0,-2.2),l.add("kamen",c,r%2?"#e9edf4":"#27406e"),l.box("kamen","#fff6e6",-1,2.2,0,11,.4,4),l.box("svet","#8f5a28",-1,2.7,0,10.4,1.3,3.5),l.box("kamen",r%2?"#c43b4c":"#f0f2f6",-1,4,0,11.6,.35,4.2);for(let u=0;u<5;u++)l.box("svet","#ff9a4a",-6+u*2.6,4.5,0,.3,.3,.3);for(let u of[-1,1]){for(let h=0;h<8;h++)l.box("kamen","#fff6e6",-6.2+h*1.5,2.6,u*1.78,.16,1.5,.1);l.box("kamen",r%2?"#c43b4c":"#e9edf4",-.6,1.5,u*2.22,15,.28,.08),Ji(l,"kamen","#d9dee6",[-8.4,2.2,u*2.05],[-6.6,2.2,u*2.05],.9,.9,.04),Ji(l,"kamen","#d9dee6",[4.8,2.2,u*2.05],[8.2,2.2,u*1.95],.9,1.1,.04);for(let h of[-7.4,3.2])l.add("kamen",new Pe(.38,.13,5,10),"#e8553a",h,1.2,u*2.3);l.add("svet",new Qs(.22),u>0?"#4dff8a":"#ff4a3d",7.6,2.9,u*1.7),Ji(l,"kamen","#d9dee6",[-6.4,4.35,u*1.95],[3,4.35,u*1.95],.8,2.2,.04)}l.box("kamen","#fff6e6",5.6,2.2,0,2.2,1.9,2.6),l.box("svet","#4a6478",6.72,3,0,.08,.8,2.1),l.box("kamen",r%2?"#c43b4c":"#27406e",5.6,4.1,0,2.8,.2,3);for(let u=0;u<9;u++)vn(l,"kamen",["#d8443a","#3d7bd6","#f4d35e","#e9edf4","#7a4fa0"][(u*3+r)%5],-6+u,4.35,(u*7%5-2)*.55,.58,u%2?0:Math.PI,{ruka:u%3===0});return Wn(l,"kamen","#d9dee6",[-8.2,2.2,0],[-8.8,5.6,0],.07,.05,4),["#ffffff","#1d57b8","#d8443a"].forEach((u,h)=>l.box("kamen",u,-9.6,5.2-h*.32,0,1.5,.32,.05)),l.mesh(e,o),i.add(o),{g:o,c:new wi(s.map(u=>new B(u[0],.1,u[1]))),f:We(),v:5+r}})}var Ah,Gm=Fe(()=>{Os();en();si();Th();Sh();Ah=class{constructor(t,e,n){this.n=e,this.j=0;let s=new pe;this.P=new Float32Array(e*3),this.V=new Float32Array(e*3),this.C=new Float32Array(e*3),this.B=new Float32Array(e*2).fill(-1e4),this.a=[["position",this.P,3],["aV",this.V,3],["color",this.C,3],["aB",this.B,2]].map(([r,o,l])=>{let a=new xn(o,l);return a.usage=ba,s.setAttribute(r,a),a}),this.m=new Ti(s,new ke({uniforms:{...se,uR:{value:n}},transparent:!0,depthWrite:!1,blending:ni,vertexShader:"attribute vec3 aV,color;attribute vec2 aB;uniform float uT,uR,uPx;varying vec3 vC;varying float vA;void main(){float t=uT-aB.x,k=t/aB.y;vC=color;vA=(k<0.||k>1.)?0.:pow(1.-k,1.4)*(.7+.3*sin(uT*21.+aB.x*77.+position.x*9.));float e=(1.-exp(-t*1.5))/1.5;vec3 p=position+aV*e;p.y-=1.6*t*t*step(3.,length(aV));vec4 v=viewMatrix*vec4(p,1.);gl_Position=vA<=0.?vec4(9.,9.,9.,1.):projectionMatrix*v;gl_PointSize=clamp(uR*uPx/-v.z*(length(aV)>8.?2.6:1.),1.5,60.);}",fragmentShader:"varying vec3 vC;varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vC*(exp(-d*d*16.)*3.+exp(-d*d*4.)*.35)*vA*smoothstep(1.,.7,d),1.);}"})),this.m.frustumCulled=!1,t.add(this.m)}add(t,e,n,s,r,o,l,a,c){let u=this.j++%this.n,h=u*3;this.P.set([t,e,n],h),this.V.set([s,r,o],h),this.C.set([l.r,l.g,l.b],h),this.B.set([a,c],u*2),this.gr=1}upd(){this.gr&&(this.a.forEach(t=>t.needsUpdate=!0),this.gr=0)}}});var vs,Tf,Ty,Eh,Vm=Fe(()=>{vs="Kevin MacLeod",Tf={db:["\u0414\u0440\u0430\u043C-\u043D-\u0431\u0435\u0439\u0441",[["db1","Eternal Fire","1000 Handz"],["db2","Liquid Motion","Joseph Sacco"],["db3","Incursion","1000 Handz"],["db4","Cloud 11","1000 Handz"],["db5","Devotion","1000 Handz"],["db6","Highland Clouds","Joseph Sacco"],["db7","Master Key","1000 Handz"],["db8","Legendary","1000 Handz"],["db9","Floating Sugar High","Joseph Sacco"],["db10","Superwave","1000 Handz"]]],fh:["\u0424\u0440\u0430\u043D\u0446\u0443\u0437\u0441\u043A\u0438\u0439 \u0445\u0430\u0443\u0441",[["fh1","Motherboard Encore","Lenny Pixels"],["fh2","Space Age Boogie Machine","John Bartmann"],["fh3","Funky n Blinky","Lenny Pixels"],["fh4","Disco High","UltraCat"],["fh5","The Beat of Nuts n Bolts","Lenny Pixels"],["fh6","Disco 2","Magenta Six"],["fh7","I Gonna Blow Your Circuits","Lenny Pixels"]]],sw:["\u0421\u0438\u043D\u0442\u0432\u0435\u0439\u0432",[["sw1","Outrun","JMHBM"],["sw2","Night Drive","1000 Handz"],["sw3","Neon","JMHBM"],["sw4","Midnight Circuit","1000 Handz"],["sw5","Rearview","1000 Handz"],["sw6","Nightfall","JMHBM"]]],fo:["\u0424\u043E\u043D\u043A",[["fo1","Only Human","HoliznaCC0"],["fo2","Pantheon","HoliznaCC0"],["fo3","Phonk Remix","HoliznaCC0"],["fo4","Re Adusjtment","HoliznaCC0"],["fo5","Phonk ish","HoliznaCC0"]]],lo:["\u041B\u043E\u0443-\u0444\u0430\u0439",[["lo1","summer sunset","AvapXia"],["lo2","resetting my sleep schedule","AvapXia"],["lo3","Streetlight Star","Joseph Sacco"],["lo4","Night Song","Joseph Sacco"],["lo5","Looking Sharp","Joseph Sacco"]]],dj:["\u0414\u0438\u0434\u0436\u0435\u0439\u0441\u043A\u0438\u0439 \u0441\u0435\u0442",[["dj1","Night City","ENDRUDARK"],["dj2","Dreams","ENDRUDARK"],["dj3","Dimension","Creo"],["dj4","Vanishing Horizon","Jason Shaw"],["dj5","Time Passing By","Jason Shaw"],["dj6","Voltaic",vs]]],ha:["\u0425\u0430\u0443\u0441",[["ha1","jazz 54","Ratio"],["ha2","house in charge","Ratio"],["ha3","inside the desk","Ratio"],["ha4","Invisible","Camilla North x Jens East"],["ha5","Pulse Of Sunset","BFCMUSIC"]]],ja:["\u0414\u0436\u0430\u0437",[["ja1","Ahmad","William Ross Chernoff\u2019s Nomads"],["ja2","Aim to Stay","William Ross Chernoff\u2019s Nomads"],["ja3","Dances and Dames",vs],["ja4","I Knew a Guy",vs],["ja5","Garden Blossoms","Ignacio Tapia Carmagnani"],["ja6","Off to Osaka",vs]]],kl:["\u041A\u043B\u0430\u0441\u0441\u0438\u043A\u0430",[["kl1","\u0413\u0438\u043C\u043D\u043E\u043F\u0435\u0434\u0438\u044F \u2116 1, \u0421\u0430\u0442\u0438",vs],["kl2","\u0422\u0430\u043D\u0435\u0446 \u0444\u0435\u0438 \u0414\u0440\u0430\u0436\u0435, \u0427\u0430\u0439\u043A\u043E\u0432\u0441\u043A\u0438\u0439",vs],["kl3","\u0412 \u043F\u0435\u0449\u0435\u0440\u0435 \u0433\u043E\u0440\u043D\u043E\u0433\u043E \u043A\u043E\u0440\u043E\u043B\u044F, \u0413\u0440\u0438\u0433",vs],["kl4","\u041A\u0430\u043D\u043E\u043D, \u041F\u0430\u0445\u0435\u043B\u044C\u0431\u0435\u043B\u044C",vs],["kl5","\u0413\u0438\u043C\u043D\u043E\u043F\u0435\u0434\u0438\u044F \u2116 3, \u0421\u0430\u0442\u0438",vs]]],sl:["\u0421\u043B\u0443\u0447\u0430\u0439\u043D\u043E",null]};Tf.sl[1]=Object.values(Tf).flatMap(i=>i[1]||[]);Ty=i=>{i=[...i];for(let t=i.length-1;t>0;t--){let e=Math.random()*(t+1)|0;[i[t],i[e]]=[i[e],i[t]]}return i},Eh=class{constructor(){this.on=!0,this.n="db",this.oh=[],this.A=[],this.en=0,this.naTrek=()=>{}}start(){let t=this.x||(this.x=new(window.AudioContext||window.webkitAudioContext));if(t.resume(),this.g)return;this.g=t.createGain(),this.g.gain.value=this.on?1:0,this.g.connect(t.destination);let e=t.sampleRate*3,n=t.createBuffer(1,e,t.sampleRate),s=n.getChannelData(0),r=0;for(let l=0;l<e;l++)r=r*.97+(Math.random()*2-1)*.03,s[l]=r*6;for(let l=0;l<4e3;l++)s[l]=s[l]*l/4e3+s[e-4e3+l]*(1-l/4e3);let o=t.createBufferSource();o.buffer=n,o.loop=!0,o.loopEnd=(e-4e3)/t.sampleRate,this.f=t.createBiquadFilter(),this.f.type="bandpass",this.f.Q.value=.6,this.w=t.createGain(),this.w.gain.value=0,o.connect(this.f).connect(this.w).connect(this.g),o.start(),this.an=t.createAnalyser(),this.an.fftSize=1024,this.an.smoothingTimeConstant=.8,this.sp=new Uint8Array(96),this.mu=t.createGain(),this.an.connect(this.mu).connect(this.g);for(let l=0;l<4;l++){let a=new Audio;a.load(),a.preload="auto",a.crossOrigin="anonymous";let c=t.createGain();c.gain.value=0,t.createMediaElementSource(a).connect(c).connect(this.an),a.addEventListener("ended",()=>{this.A[this.k]?.a===a&&this.dalshe()}),a.addEventListener("timeupdate",()=>{this.A[this.k]?.a===a&&a.duration&&a.duration-a.currentTime<4.5&&!a.konec&&(a.konec=1,this.dalshe())}),a.addEventListener("error",()=>{this.A[this.k]?.a===a&&(this.sboj=(this.sboj||0)+1)<4&&setTimeout(()=>this.dalshe(),800)}),a.addEventListener("playing",()=>this.sboj=0),this.A.push({a,g:c})}this.k=0,this.dalshe(1.2)}nastr(t){this.n=t,this.oh=[],this.g&&this.dalshe()}dalshe(t=3.5){if(!this.g)return;this.oh.length||(this.oh=Ty(Tf[this.n][1]),this.t&&this.oh[0][0]===this.t[0]&&this.oh.push(this.oh.shift()));let e=this.t=this.oh.shift(),n=this.A[this.k],s=this.A.filter(l=>l!==n).sort((l,a)=>l.g.gain.value-a.g.gain.value)[0],r=s.g.gain.value>.004?.09:0;this.k=this.A.indexOf(s),clearTimeout(s.st);for(let l of this.A)if(l!==s&&l.g.gain.value>0){let a=l===n?t:Math.min(t,.6);this.ramp(l.g,0,a),clearTimeout(l.st),l.st=setTimeout(()=>{this.A[this.k]!==l&&l.a.pause()},a*1e3+80)}let o=()=>{let l=this.x.currentTime;s.a.konec=0,s.a.src="../elkina-kover-2412-3/muz/"+e[0]+".mp3",s.g.gain.cancelScheduledValues(l),s.g.gain.setValueAtTime(0,l),this.ramp(s.g,.5,t),this.on&&!this.tih&&s.a.play().catch(()=>{})};r?(this.ramp(s.g,0,.07),s.st=setTimeout(o,r*1e3)):o(),this.vt=0,this.naTrek(e)}energia(t){let e=0;if(this.an&&this.on&&!this.tih&&(e=.5,this.vt=(this.vt||0)+t,this.vt>3.6)){this.an.getByteFrequencyData(this.sp);let n=0,s=0;for(let l=1;l<5;l++)n+=this.sp[l];for(let l=5;l<96;l++)s+=this.sp[l];let r=this.vv=(this.vv??0)+((n/4*.6+s/91*.4)/255-(this.vv??0))*(this.vt-t<=3.6?1:1-Math.exp(-t/.35)),o=t/Math.min(14,this.vt-3.5);this.vt-t<=3.6&&(this.sr=r,this.ot=.03),this.sr+=(r-this.sr)*Math.min(1,o),this.ot+=(Math.abs(r-this.sr)-this.ot)*t/14,e=Math.min(1,Math.max(0,.5+(r-this.sr)/(4*this.ot+.05)))}return this.en+=(e-this.en)*(1-Math.exp(-t/.5))}ramp(t,e,n){let s=this.x.currentTime,r=t.gain.value;t.gain.cancelScheduledValues(s),t.gain.setValueAtTime(r,s),t.gain.linearRampToValueAtTime(e,s+n)}veter(t,e){if(!this.w)return;let n=this.x.currentTime;this.w.gain.setTargetAtTime(.03+t*.16,n,.3),this.f.frequency.setTargetAtTime(260+t*900+e*120,n,.3)}zvon(t=[0,4,7,11,14,19],e=1){if(!this.g||!this.on)return;let n=this.x;t.forEach((s,r)=>{for(let[o,l]of[[1,.13],[2.76,.035]]){let a=n.createOscillator(),c=n.createGain(),u=n.currentTime+r*.095;a.frequency.value=587.3*2**(s/12)*o,c.gain.setValueAtTime(0,u),c.gain.linearRampToValueAtTime(l*e,u+.012),c.gain.exponentialRampToValueAtTime(4e-4,u+2.2),a.connect(c).connect(this.g),a.start(u),a.stop(u+2.3)}})}buh(){if(!this.g||!this.on)return;let t=this.x,e=t.createOscillator(),n=t.createGain(),s=t.currentTime;e.frequency.setValueAtTime(110,s),e.frequency.exponentialRampToValueAtTime(34,s+.35),n.gain.setValueAtTime(.22,s),n.gain.exponentialRampToValueAtTime(.001,s+.6),e.connect(n).connect(this.g),e.start(),e.stop(s+.7)}myau(t=0){if(!this.g||!this.on)return;let e=this.x,n=[[.72,430,640,360,0,0],[.42,560,820,610,0,0],[1.15,380,600,290,14,.05],[.34,620,760,480,0,0],[.95,470,900,420,22,.08],[.6,360,470,520,9,.03]][t%6],[s,r,o,l,a,c]=n,u=e.currentTime+.02,h=e.createOscillator(),d=e.createOscillator(),f=e.createGain(),x=e.createGain(),S=(m,M)=>{m.setValueAtTime(r*M,u),m.linearRampToValueAtTime(o*M,u+s*.34),m.linearRampToValueAtTime(o*.93*M,u+s*.55),m.exponentialRampToValueAtTime(l*M,u+s)};h.type="sawtooth",d.type="triangle",S(h.frequency,1),S(d.frequency,1.004);let p=e.createGain();if(p.gain.value=.5,h.connect(f),d.connect(p).connect(f),a){let m=e.createOscillator(),M=e.createGain();m.frequency.value=6.5,M.gain.value=a,m.connect(M),M.connect(h.frequency),M.connect(d.frequency),m.start(u),m.stop(u+s)}if(c){let m=e.createBuffer(1,e.sampleRate*s|0,e.sampleRate),M=m.getChannelData(0);for(let y=0;y<M.length;y++)M[y]=Math.random()*2-1;let b=e.createBufferSource(),_=e.createGain();_.gain.value=c,b.buffer=m,b.connect(_).connect(f),b.start(u)}for(let[m,M,b]of[[5,1,[320,980,1050,420]],[7,.75,[1900,2300,1750,900]],[9,.32,[3100,3500,3200,2700]]]){let _=e.createBiquadFilter(),y=e.createGain();_.type="bandpass",_.Q.value=m,y.gain.value=M,_.frequency.setValueAtTime(b[0],u),_.frequency.linearRampToValueAtTime(b[1],u+s*.3),_.frequency.linearRampToValueAtTime(b[2],u+s*.6),_.frequency.linearRampToValueAtTime(b[3],u+s),f.connect(_).connect(y).connect(x)}x.gain.setValueAtTime(0,u),x.gain.linearRampToValueAtTime(.18,u+.06),x.gain.linearRampToValueAtTime(.62,u+s*.32),x.gain.linearRampToValueAtTime(.5,u+s*.62),x.gain.exponentialRampToValueAtTime(.002,u+s),x.connect(this.g);for(let m of[h,d])m.start(u),m.stop(u+s+.05);this.ramp(this.mu,.45,.08),clearTimeout(this.mt),this.mt=setTimeout(()=>this.ramp(this.mu,1,.7),s*1e3)}tish(t){if(this.tih=t,!this.g)return;let e=this.A[this.k].a;t?(this.x.suspend(),this.A.forEach(n=>n.a.pause())):(this.x.resume(),this.on&&e.play().catch(()=>{}))}vkl(t){if(this.on=t,!this.g)return;this.g.gain.setTargetAtTime(t?1:0,this.x.currentTime,.1);let e=this.A[this.k].a;t?(this.x.resume(),e.play().catch(()=>{})):setTimeout(()=>{this.on||this.A.forEach(n=>n.a.pause())},500)}}});function Ay(i,t,e,n){let s=e.x-i.x,r=e.z-i.z,o=Math.hypot(s,r),l=(t*i.r-n*e.r)/o;if(Math.abs(l)>=1||o<1)return null;let a=Math.atan2(r,s)+Math.asin(l)*1,c=Math.cos(a),u=Math.sin(a),h=-u,d=c;return{ux:c,uz:u,p:[i.x-t*i.r*h,i.z-t*i.r*d],q:[e.x-n*e.r*h,e.z-n*e.r*d],L:0}}function Cy(i,t,e){let n=-Math.sin(i.yaw),s=-Math.cos(i.yaw),r=t.length,o=null,l=[1,-1].map(f=>({c:{x:i.x-f*-1*0+-s*f*60,z:i.z+n*f*60,r:60},s:f,cost:0,pr:null,p:[i.x,i.z]}));for(let f=0;f<r;f++){let x=[];for(let S of[1,-1]){let p=null;for(let m of l){let M=Ay(m.c,m.s,t[f],S);if(!M)continue;let[b,_]=Ey(m.c,m.s,m.p,M.p),y=Math.hypot(M.q[0]-M.p[0],M.q[1]-M.p[1]),v=m.cost+_*m.c.r+y;f>0&&(_<1.7&&(v+=(1.7-_)*900),_>5.2&&(v+=(_-5.2)*200)),(!p||v<p.cost)&&(p={c:t[f],s:S,cost:v,pr:m,p:M.q,k:M,A:b,d:_,i:f})}p&&x.push(p)}if(!x.length){let S=l[0];x.push({c:t[f],s:1,cost:S.cost+1e4,pr:S,p:[t[f].x+t[f].r,t[f].z],k:null,A:0,d:0,i:f})}l=x}o=l.reduce((f,x)=>x.cost<f.cost?x:f);let a=[];for(let f=o;f.pr;f=f.pr)a.unshift(f);let c=[],u=8,h=(f,x,S,p)=>c.push({x:f,z:x,k:S,d:p});for(let f of a){let x=f.pr;if(f.k){let S=Math.max(1,Math.ceil(f.d*x.c.r/u));for(let M=0;M<S;M++){let b=f.A+x.s*f.d*M/S;h(x.c.x+Math.cos(b)*x.c.r,x.c.z+Math.sin(b)*x.c.r,f.i-1,1)}let p=Math.hypot(f.k.q[0]-f.k.p[0],f.k.q[1]-f.k.p[1]),m=Math.max(1,Math.round(p/u));for(let M=0;M<m;M++)h(f.k.p[0]+(f.k.q[0]-f.k.p[0])*M/m,f.k.p[1]+(f.k.q[1]-f.k.p[1])*M/m,f.i,0)}else{let S=Math.hypot(f.p[0]-x.p[0],f.p[1]-x.p[1]),p=Math.max(1,Math.round(S/u));for(let m=0;m<p;m++)h(x.p[0]+(f.p[0]-x.p[0])*m/p,x.p[1]+(f.p[1]-x.p[1])*m/p,f.i,0)}}{let f=Math.atan2(o.p[1]-o.c.z,o.p[0]-o.c.x),x=Math.ceil(4.4*o.c.r/u);for(let S=0;S<=x;S++){let p=f+o.s*4.4*S/x;h(o.c.x+Math.cos(p)*o.c.r,o.c.z+Math.sin(p)*o.c.r,r-1,1)}}let d=0;c.forEach((f,x)=>{x&&(d+=Math.hypot(f.x-c[x-1].x,f.z-c[x-1].z)),f.s=d});for(let f=0;f<c.length;){let x=f;for(;x<c.length&&c[x].d===c[f].d&&c[x].k===c[f].k;)x++;let S=c[x-1].s-c[f].s;for(let p=f;p<x;p++){let m=c[p];if(m.d)m.y=m.k<0?i.y:t[m.k].y,m.v=m.k<0?34:27;else{let M=m.k>0?t[m.k-1].y:i.y,b=t[m.k].y,_=(p-f)/Math.max(1,x-f);m.y=Math.max(M+(b-M)*_,Math.min(210,50+S*.045,b+Math.max(0,c[x-1].s-m.s-40)*.27)),m.v=fo(30+S*.055,32,150)}}f=x}for(let f of c)f.y=Math.max(f.y,e(f.x,f.z)+13);c[0].y=Math.min(c[0].y,Math.max(i.y,e(i.x,i.z)+3));for(let f=1;f<c.length;f++)c[f].y=Math.max(c[f].y,c[f-1].y-(c[f].s-c[f-1].s)*.32);for(let f=c.length-2;f>0;f--)c[f].y=Math.max(c[f].y,c[f+1].y-(c[f+1].s-c[f].s)*.36);for(let f=0;f<2;f++){let x=c.map(S=>S.y);for(let S=3;S<c.length-3;S++){let p=0;for(let m=-3;m<=3;m++)p+=x[S+m];c[S].y=Math.max(p/7,e(c[S].x,c[S].z)+7)}}for(let f=1;f<c.length;f++)c[f].v=Math.min(c[f].v,Math.sqrt(c[f-1].v**2+44*(c[f].s-c[f-1].s)));for(let f=c.length-2;f>=0;f--)c[f].v=Math.min(c[f].v,Math.sqrt(c[f+1].v**2+34*(c[f+1].s-c[f].s)));return c}var fo,Hm,Ch,nn,wy,po,Ey,Rh,Ph=Fe(()=>{en();si();fo=(i,t,e)=>Math.max(t,Math.min(e,i)),Hm=i=>Math.atan2(Math.sin(i),Math.cos(i)),Ch=Math.PI*2,nn={isaak:["\u0418\u0441\u0430\u0430\u043A\u0438\u0435\u0432\u0441\u043A\u0438\u0439 \u0441\u043E\u0431\u043E\u0440",-48,547,108,72,"\u041F\u043E\u0441\u0442\u0440\u043E\u0435\u043D \u043F\u043E \u043F\u0440\u043E\u0435\u043A\u0442\u0443 \u041E\u0433\u044E\u0441\u0442\u0430 \u041C\u043E\u043D\u0444\u0435\u0440\u0440\u0430\u043D\u0430. \u042D\u0442\u043E \u0443\u0436\u0435 \u0447\u0435\u0442\u0432\u0451\u0440\u0442\u044B\u0439 \u0445\u0440\u0430\u043C \u0432 \u0447\u0435\u0441\u0442\u044C \u0418\u0441\u0430\u0430\u043A\u0438\u044F \u0414\u0430\u043B\u043C\u0430\u0442\u0441\u043A\u043E\u0433\u043E \u0432 \u0433\u043E\u0440\u043E\u0434\u0435."],vsad:["\u041C\u0435\u0434\u043D\u044B\u0439 \u0432\u0441\u0430\u0434\u043D\u0438\u043A",-268,290,50,24,"\u041F\u0430\u043C\u044F\u0442\u043D\u0438\u043A \u043E\u0442\u043B\u0438\u0442 \u0438\u0437 \u0431\u0440\u043E\u043D\u0437\u044B. \u041C\u0435\u0434\u043D\u044B\u043C \u0435\u0433\u043E \u0441\u0434\u0435\u043B\u0430\u043B\u0430 \u043F\u043E\u044D\u043C\u0430 \u041F\u0443\u0448\u043A\u0438\u043D\u0430."],admir:["\u0410\u0434\u043C\u0438\u0440\u0430\u043B\u0442\u0435\u0439\u0441\u0442\u0432\u043E",93,172,88,60,"\u041D\u0430\u0447\u0438\u043D\u0430\u043B\u043E\u0441\u044C \u043A\u0430\u043A \u043A\u043E\u0440\u0430\u0431\u0435\u043B\u044C\u043D\u0430\u044F \u0432\u0435\u0440\u0444\u044C. \u041A\u043E\u0440\u0430\u0431\u043B\u0438\u043A \u043D\u0430 \u0448\u043F\u0438\u043B\u0435 \u0441\u0442\u0430\u043B \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u043C \u0433\u043E\u0440\u043E\u0434\u0430."],dvor:["\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u044C",492,-5,118,44,"\u0410\u043B\u0435\u043A\u0441\u0430\u043D\u0434\u0440\u043E\u0432\u0441\u043A\u0443\u044E \u043A\u043E\u043B\u043E\u043D\u043D\u0443 \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u043B\u0438 \u0432 1834 \u0433\u043E\u0434\u0443 \u0432 \u043F\u0430\u043C\u044F\u0442\u044C \u043E \u043F\u043E\u0431\u0435\u0434\u0435 \u043D\u0430\u0434 \u041D\u0430\u043F\u043E\u043B\u0435\u043E\u043D\u043E\u043C."],dvmost:["\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0439 \u043C\u043E\u0441\u0442",58,-240,92,40,"\u041F\u044F\u0442\u044C \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u0432, \u043E\u043A\u043E\u043B\u043E 260 \u043C\u0435\u0442\u0440\u043E\u0432. \u0421\u0440\u0435\u0434\u043D\u0438\u0439 \u043F\u0440\u043E\u043B\u0451\u0442 \u043D\u043E\u0447\u044C\u044E \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u0435\u0442\u0441\u044F \u0434\u0432\u0443\u043C\u044F \u043A\u0440\u044B\u043B\u044C\u044F\u043C\u0438."],strelka:["\u0421\u0442\u0440\u0435\u043B\u043A\u0430 \u0412\u0430\u0441\u0438\u043B\u044C\u0435\u0432\u0441\u043A\u043E\u0433\u043E \u043E\u0441\u0442\u0440\u043E\u0432\u0430",-6,-457,96,42,"\u0414\u043E 1885 \u0433\u043E\u0434\u0430 \u0437\u0434\u0435\u0441\u044C \u0431\u044B\u043B \u043C\u043E\u0440\u0441\u043A\u043E\u0439 \u043F\u043E\u0440\u0442, \u0430 \u0420\u043E\u0441\u0442\u0440\u0430\u043B\u044C\u043D\u044B\u0435 \u043A\u043E\u043B\u043E\u043D\u043D\u044B \u0441\u043B\u0443\u0436\u0438\u043B\u0438 \u0435\u043C\u0443 \u0444\u043E\u043D\u0430\u0440\u044F\u043C\u0438."],petro:["\u041F\u0435\u0442\u0440\u043E\u043F\u0430\u0432\u043B\u043E\u0432\u0441\u043A\u0430\u044F \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u044C",504,-1234,112,74,"\u0417\u0430\u043B\u043E\u0436\u0435\u043D\u0430 27 \u043C\u0430\u044F 1703 \u0433\u043E\u0434\u0430 \u043F\u043E \u043D\u043E\u0432\u043E\u043C\u0443 \u0441\u0442\u0438\u043B\u044E. \u042D\u0442\u043E\u0442 \u0434\u0435\u043D\u044C \u0441\u0447\u0438\u0442\u0430\u044E\u0442 \u0434\u043D\u0451\u043C \u0440\u043E\u0436\u0434\u0435\u043D\u0438\u044F \u041F\u0435\u0442\u0435\u0440\u0431\u0443\u0440\u0433\u0430."],avrora:["\u041A\u0440\u0435\u0439\u0441\u0435\u0440 \xAB\u0410\u0432\u0440\u043E\u0440\u0430\xBB",1718,-1829,82,30,"\u0425\u043E\u043B\u043E\u0441\u0442\u043E\u0439 \u0432\u044B\u0441\u0442\u0440\u0435\u043B \u0435\u0433\u043E \u043F\u0443\u0448\u043A\u0438 \u043E\u0441\u0435\u043D\u044C\u044E 1917 \u0433\u043E\u0434\u0430 \u0441\u0442\u0430\u043B \u0441\u0438\u0433\u043D\u0430\u043B\u043E\u043C \u043A \u0448\u0442\u0443\u0440\u043C\u0443 \u0417\u0438\u043C\u043D\u0435\u0433\u043E."],spas:["\u0421\u043F\u0430\u0441 \u043D\u0430 \u041A\u0440\u043E\u0432\u0438",1219,-118,76,56,"\u0421\u0442\u043E\u0438\u0442 \u043D\u0430 \u0442\u043E\u043C \u043C\u0435\u0441\u0442\u0435, \u0433\u0434\u0435 \u0432 \u043C\u0430\u0440\u0442\u0435 1881 \u0433\u043E\u0434\u0430 \u0441\u043C\u0435\u0440\u0442\u0435\u043B\u044C\u043D\u043E \u0440\u0430\u043D\u0438\u043B\u0438 \u0410\u043B\u0435\u043A\u0441\u0430\u043D\u0434\u0440\u0430 II. \u0412\u044B\u0441\u043E\u0442\u0430 81 \u043C\u0435\u0442\u0440."],kazan:["\u041A\u0430\u0437\u0430\u043D\u0441\u043A\u0438\u0439 \u0441\u043E\u0431\u043E\u0440",985,520,92,60,"\u0415\u0433\u043E \u043F\u043E\u0441\u0442\u0440\u043E\u0438\u043B \u0410\u043D\u0434\u0440\u0435\u0439 \u0412\u043E\u0440\u043E\u043D\u0438\u0445\u0438\u043D. \u0412 1813 \u0433\u043E\u0434\u0443 \u0437\u0434\u0435\u0441\u044C \u043F\u043E\u0445\u043E\u0440\u043E\u043D\u0438\u043B\u0438 \u041A\u0443\u0442\u0443\u0437\u043E\u0432\u0430."],marind:["\u041C\u0430\u0440\u0438\u0438\u043D\u0441\u043A\u0438\u0439 \u0434\u0432\u043E\u0440\u0435\u0446",155,919,90,44,"\u0421\u0432\u0430\u0434\u0435\u0431\u043D\u044B\u0439 \u043F\u043E\u0434\u0430\u0440\u043E\u043A \u041D\u0438\u043A\u043E\u043B\u0430\u044F I \u0434\u043E\u0447\u0435\u0440\u0438 \u041C\u0430\u0440\u0438\u0438, \u0432 \u0435\u0451 \u0447\u0435\u0441\u0442\u044C \u0438 \u043D\u0430\u0437\u0432\u0430\u043D."],nikol:["\u041D\u0438\u043A\u043E\u043B\u044C\u0441\u043A\u0438\u0439 \u043C\u043E\u0440\u0441\u043A\u043E\u0439 \u0441\u043E\u0431\u043E\u0440",-385,1837,85,56,"\u0421\u043E\u0431\u043E\u0440 \u043C\u043E\u0440\u044F\u043A\u043E\u0432 \u0438 \u043E\u0434\u0438\u043D \u0438\u0437 \u0441\u0430\u043C\u044B\u0445 \u044F\u0440\u043A\u0438\u0445 \u043F\u0430\u043C\u044F\u0442\u043D\u0438\u043A\u043E\u0432 \u0435\u043B\u0438\u0437\u0430\u0432\u0435\u0442\u0438\u043D\u0441\u043A\u043E\u0433\u043E \u0431\u0430\u0440\u043E\u043A\u043A\u043E."],troic:["\u0422\u0440\u043E\u0438\u0446\u0435-\u0418\u0437\u043C\u0430\u0439\u043B\u043E\u0432\u0441\u043A\u0438\u0439 \u0441\u043E\u0431\u043E\u0440",-64,2510,90,64,"\u041F\u043E\u043B\u043A\u043E\u0432\u043E\u0439 \u0441\u043E\u0431\u043E\u0440 \u043B\u0435\u0439\u0431-\u0433\u0432\u0430\u0440\u0434\u0438\u0438 \u0418\u0437\u043C\u0430\u0439\u043B\u043E\u0432\u0441\u043A\u043E\u0433\u043E \u043F\u043E\u043B\u043A\u0430, \u043E\u0442\u0441\u044E\u0434\u0430 \u0438 \u0438\u043C\u044F."],lavra:["\u0410\u043B\u0435\u043A\u0441\u0430\u043D\u0434\u0440\u043E-\u041D\u0435\u0432\u0441\u043A\u0430\u044F \u043B\u0430\u0432\u0440\u0430",4553,1993,105,60,"\u041F\u0435\u0440\u0432\u044B\u0439 \u0438 \u0441\u0430\u043C\u044B\u0439 \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u043C\u043E\u043D\u0430\u0441\u0442\u044B\u0440\u044C \u0433\u043E\u0440\u043E\u0434\u0430. \u041B\u0430\u0432\u0440\u043E\u0439 \u043E\u043D \u0441\u0442\u0430\u043B \u0432 1797 \u0433\u043E\u0434\u0443."],tavr:["\u0422\u0430\u0432\u0440\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0434\u0432\u043E\u0440\u0435\u0446",3847,-1001,100,46,"\u041F\u043E\u0441\u0442\u0440\u043E\u0435\u043D \u0418\u0432\u0430\u043D\u043E\u043C \u0421\u0442\u0430\u0440\u043E\u0432\u044B\u043C \u0434\u043B\u044F \u043A\u043D\u044F\u0437\u044F \u041F\u043E\u0442\u0451\u043C\u043A\u0438\u043D\u0430. \u0421 1906 \u0433\u043E\u0434\u0430 \u0437\u0434\u0435\u0441\u044C \u0437\u0430\u0441\u0435\u0434\u0430\u043B\u0430 \u0413\u043E\u0441\u0443\u0434\u0430\u0440\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F \u0434\u0443\u043C\u0430."],smol:["\u0421\u043C\u043E\u043B\u044C\u043D\u044B\u0439 \u0441\u043E\u0431\u043E\u0440",4932,-1102,100,72,"\u0420\u0430\u0441\u0442\u0440\u0435\u043B\u043B\u0438 \u0437\u0430\u0434\u0443\u043C\u0430\u043B \u0440\u044F\u0434\u043E\u043C \u043E\u0433\u0440\u043E\u043C\u043D\u0443\u044E \u043A\u043E\u043B\u043E\u043A\u043E\u043B\u044C\u043D\u044E, \u043D\u043E \u0435\u0451 \u0442\u0430\u043A \u0438 \u043D\u0435 \u043F\u043E\u0441\u0442\u0440\u043E\u0438\u043B\u0438."],mram:["\u041C\u0440\u0430\u043C\u043E\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440\u0435\u0446",1097,-686,85,44,"\u0421 1992 \u0433\u043E\u0434\u0430 \u044D\u0442\u043E \u0444\u0438\u043B\u0438\u0430\u043B \u0420\u0443\u0441\u0441\u043A\u043E\u0433\u043E \u043C\u0443\u0437\u0435\u044F."],mihz:["\u041C\u0438\u0445\u0430\u0439\u043B\u043E\u0432\u0441\u043A\u0438\u0439 \u0437\u0430\u043C\u043E\u043A",1712,-155,88,48,"\u041F\u0430\u0432\u0435\u043B I \u043F\u043E\u0441\u0442\u0440\u043E\u0438\u043B \u0435\u0433\u043E \u043A\u0430\u043A \u0437\u0430\u043C\u043E\u043A \u043D\u0430 \u0432\u043E\u0434\u0435 \u0438 \u0431\u044B\u043B \u0443\u0431\u0438\u0442 \u0437\u0434\u0435\u0441\u044C \u0432 \u043C\u0430\u0440\u0442\u0435 1801 \u0433\u043E\u0434\u0430."],blag:["\u0411\u043B\u0430\u0433\u043E\u0432\u0435\u0449\u0435\u043D\u0441\u043A\u0438\u0439 \u043C\u043E\u0441\u0442",-965,481,105,42,"\u041F\u0435\u0440\u0432\u044B\u0439 \u043F\u043E\u0441\u0442\u043E\u044F\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0447\u0435\u0440\u0435\u0437 \u041D\u0435\u0432\u0443. \u0415\u0433\u043E \u043E\u0442\u043A\u0440\u044B\u043B\u0438 \u0432 1850 \u0433\u043E\u0434\u0443."],birzh:["\u0411\u0438\u0440\u0436\u0435\u0432\u043E\u0439 \u043C\u043E\u0441\u0442",-205,-792,95,40,"\u0414\u043E 1989 \u0433\u043E\u0434\u0430 \u043D\u0430\u0437\u044B\u0432\u0430\u043B\u0441\u044F \u043C\u043E\u0441\u0442\u043E\u043C \u0421\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u0435\u0439."],tuch:["\u0422\u0443\u0447\u043A\u043E\u0432 \u043C\u043E\u0441\u0442",-1200,-1130,95,40,"\u041F\u0435\u0440\u0435\u043A\u0438\u043D\u0443\u0442 \u0447\u0435\u0440\u0435\u0437 \u041C\u0430\u043B\u0443\u044E \u041D\u0435\u0432\u0443 \u0441 \u0412\u0430\u0441\u0438\u043B\u044C\u0435\u0432\u0441\u043A\u043E\u0433\u043E \u043E\u0441\u0442\u0440\u043E\u0432\u0430 \u043D\u0430 \u041F\u0435\u0442\u0440\u043E\u0433\u0440\u0430\u0434\u0441\u043A\u0443\u044E \u0441\u0442\u043E\u0440\u043E\u043D\u0443."],troim:["\u0422\u0440\u043E\u0438\u0446\u043A\u0438\u0439 \u043C\u043E\u0441\u0442",1138,-1088,120,44,"\u0414\u043E 1965 \u0433\u043E\u0434\u0430 \u0431\u044B\u043B \u0441\u0430\u043C\u044B\u043C \u0434\u043B\u0438\u043D\u043D\u044B\u043C \u0432 \u0433\u043E\u0440\u043E\u0434\u0435: 582 \u043C\u0435\u0442\u0440\u0430."],liter:["\u041B\u0438\u0442\u0435\u0439\u043D\u044B\u0439 \u043C\u043E\u0441\u0442",2364,-1398,115,44,"\u0421\u0442\u043E\u0438\u0442 \u043D\u0430\u0434 \u0441\u0430\u043C\u044B\u043C \u0433\u043B\u0443\u0431\u043E\u043A\u0438\u043C \u043C\u0435\u0441\u0442\u043E\u043C \u041D\u0435\u0432\u044B: \u0442\u0430\u043C \u0434\u043E 24 \u043C\u0435\u0442\u0440\u043E\u0432."],ohta:["\u0411\u043E\u043B\u044C\u0448\u0435\u043E\u0445\u0442\u0438\u043D\u0441\u043A\u0438\u0439 \u043C\u043E\u0441\u0442",5257,-412,115,48,"\u041A\u043E\u0433\u0434\u0430-\u0442\u043E \u043D\u043E\u0441\u0438\u043B \u0438\u043C\u044F \u041F\u0435\u0442\u0440\u0430 \u0412\u0435\u043B\u0438\u043A\u043E\u0433\u043E. \u041C\u0430\u0448\u0438\u043D\u044B \u0435\u0434\u0443\u0442 \u043F\u043E \u043D\u0438\u0437\u0443, \u043C\u0435\u0436\u0434\u0443 \u0441\u0442\u0430\u043B\u044C\u043D\u044B\u043C\u0438 \u0430\u0440\u043A\u0430\u043C\u0438."],kunst:["\u041A\u0443\u043D\u0441\u0442\u043A\u0430\u043C\u0435\u0440\u0430",-153,-282,70,44,"\u041F\u0435\u0440\u0432\u044B\u0439 \u0432 \u0420\u043E\u0441\u0441\u0438\u0438 \u043F\u0443\u0431\u043B\u0438\u0447\u043D\u044B\u0439 \u043C\u0443\u0437\u0435\u0439. \u0415\u0433\u043E \u043E\u0441\u043D\u043E\u0432\u0430\u043B \u041F\u0451\u0442\u0440 I \u0432 1714 \u0433\u043E\u0434\u0443."],zinger:["\u0414\u043E\u043C \u0417\u0438\u043D\u0433\u0435\u0440\u0430",1054,350,60,48,"\u041F\u043E\u0441\u0442\u0440\u043E\u0435\u043D \u043A 1904 \u0433\u043E\u0434\u0443 \u0434\u043B\u044F \u043A\u043E\u043C\u043F\u0430\u043D\u0438\u0438 \u0448\u0432\u0435\u0439\u043D\u044B\u0445 \u043C\u0430\u0448\u0438\u043D. \u0421 1938 \u0433\u043E\u0434\u0430 \u0437\u0434\u0435\u0441\u044C \xAB\u0414\u043E\u043C \u043A\u043D\u0438\u0433\u0438\xBB."],lahta:["\u041B\u0430\u0445\u0442\u0430-\u0446\u0435\u043D\u0442\u0440",-7206,-5358,170,190,"\u0411\u0430\u0448\u043D\u044F \u0432 462 \u043C\u0435\u0442\u0440\u0430, \u0441\u0430\u043C\u043E\u0435 \u0432\u044B\u0441\u043E\u043A\u043E\u0435 \u0437\u0434\u0430\u043D\u0438\u0435 \u0415\u0432\u0440\u043E\u043F\u044B."],arena:["\u0413\u0430\u0437\u043F\u0440\u043E\u043C \u0410\u0440\u0435\u043D\u0430",-4810,-3757,210,95,"\u0421\u0442\u0430\u0434\u0438\u043E\u043D \u043D\u0430 \u041A\u0440\u0435\u0441\u0442\u043E\u0432\u0441\u043A\u043E\u043C \u043E\u0441\u0442\u0440\u043E\u0432\u0435 \u043F\u0440\u0438\u0434\u0443\u043C\u0430\u043B \u044F\u043F\u043E\u043D\u0441\u043A\u0438\u0439 \u0430\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u043E\u0440 \u041A\u0438\u0441\u0451 \u041A\u0443\u0440\u043E\u043A\u0430\u0432\u0430."]};for(let i in nn)nn[i]={k:i,im:nn[i][0],x:nn[i][1],z:nn[i][2],r:nn[i][3],y:nn[i][4],f:nn[i][5]};wy={isaak:101,vsad:30,admir:72,dvor:47,strelka:32,petro:122,avrora:26,spas:81,kazan:71,nikol:62,troic:80,smol:94,zinger:62,lahta:462,arena:79,ohta:40};for(let i in nn)nn[i].vv=wy[i]||20;po={top:["\u0422\u043E\u043F-10 \u043C\u0435\u0441\u0442",["isaak","vsad","admir","dvor","dvmost","strelka","petro","avrora","spas","kazan"]],dvorcy:["\u0414\u0432\u043E\u0440\u0446\u044B \u0438 \u0441\u043E\u0431\u043E\u0440\u044B",["marind","nikol","troic","lavra","tavr","smol","mram","mihz"]],mosty:["\u041C\u043E\u0441\u0442\u044B \u0438 \u0432\u043E\u0434\u0430",["blag","dvmost","birzh","tuch","troim","liter","ohta"]],svoboda:["\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043F\u043E\u043B\u0451\u0442",null]};Ey=(i,t,e,n)=>{let s=Math.atan2(e[1]-i.z,e[0]-i.x),o=(Math.atan2(n[1]-i.z,n[0]-i.x)-s)*t;return o=(o%Ch+Ch)%Ch,o>Ch-.02&&(o=0),[s,o]};Rh=class{constructor(t,e,n){this.h=(a,c)=>Math.max(t.h(a,c),t.h(a+9,c),t.h(a-9,c),t.h(a,c+9),t.h(a,c-9)),this.P=null,this.M=[],this.n=0,this.i=0;let s=this.N=n?70:110,r=new pe;this.a=new Float32Array(s*3);let o=new Float32Array(s);for(let a=0;a<s;a++)o[a]=a/s;r.setAttribute("position",new xn(this.a,3)),r.setAttribute("f",new xn(o,1)),this.u={uT:se.uT,uPx:se.uPx,uA:{value:0},uS:{value:0}},this.t=new Ti(r,new ke({uniforms:this.u,transparent:!0,depthWrite:!1,blending:ni,vertexShader:"attribute float f;uniform float uT,uPx,uS;varying float a;void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;float v=.5+.5*sin(f*38.-uT*6.);a=(.35+.65*v)*smoothstep(0.,.12,f)*(1.-smoothstep(.7,1.,f));gl_PointSize=clamp(uPx*(620.+520.*v)/max(4.,-m.z),2.5*uPx,34.*uPx);}",fragmentShader:"uniform float uA;varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;float g=exp(-d*d*5.)+.9*smoothstep(.42,.2,d);gl_FragColor=vec4(vec3(1.7,1.12,.28)*g*a*uA*(1.-smoothstep(.85,1.,d)),1.);}"})),this.t.frustumCulled=!1,this.t.visible=!1,e.add(this.t);let l=new ue(1,1,1,20,1,!0);l.translate(0,.5,0),this.g={value:0},this.st=new Xt(l,new ke({uniforms:{...this.u,uG:this.g},transparent:!0,depthWrite:!1,side:Le,blending:ni,vertexShader:"varying vec2 q;varying float k;void main(){q=uv;vec3 n=normalize(normalMatrix*normal);vec4 m=modelViewMatrix*vec4(position,1.);k=abs(dot(n,normalize(m.xyz)));gl_Position=projectionMatrix*m;}",fragmentShader:"uniform float uA,uT,uG;varying vec2 q;varying float k;void main(){float a=uG*smoothstep(0.,.05,q.y)*pow(1.-q.y,1.6)*k*k*(.8+.2*sin(q.y*40.-uT*3.));gl_FragColor=vec4(vec3(1.,.68,.16)*a*.75*uA,1.);}"})),this.st.frustumCulled=!1,this.st.visible=!1,e.add(this.st)}start(t,e){let n=innerWidth<innerHeight?1.3:1.12;t=t.map(s=>s.ish?s:{...s,r:s.r*n,ish:s}),this.M=t,this.n=0,this.ob=0,this.geroj=null,this.gt=0,this.vsego=t.length,this.kon=!1,this.stroj(e)}stop(){this.P=null,this.t.visible=this.st.visible=!1}stroj(t){let e=this.M.slice(this.n);e.length&&(this.b=this.n,this.P=Cy(t,e,this.h),this.i=0)}najti(t){let e=this.P,n=1e9,s=this.i;for(let r=this.i;r<Math.min(e.length,this.i+30);r++){let o=Math.hypot(e[r].x-t.x,e[r].z-t.z);o<n&&(n=o,s=r)}this.i=s,this.otkl=n}tochka(t){let e=this.P,n=this.i;for(;n<e.length-1&&e[n].s<t;)n++;return e[n]}sled(){return this.M[this.n]}shag(t,e){if(!this.P)return-1;this.najti(e);let n=this.P,s=-1;if(this.n<this.M.length){let u=this.M[this.n],h=Math.hypot(u.x-e.x,u.z-e.z),d=n[this.i];(d.d&&d.k===this.n-this.b&&this.otkl<60||h<u.r+35)&&(s=this.n++)}if(this.otkl>90&&(this.tp=(this.tp||0)+t)>1.2&&this.n<this.M.length?(this.tp=0,this.stroj(e)):this.otkl<=90&&(this.tp=0),this.n>=this.M.length&&!this.kon){let u=this.M[this.M.length-1];(this.i>=n.length-6||Math.hypot(u.x-e.x,u.z-e.z)>u.r+260)&&(this.kon=!0)}let r=this.a,o=this.N,l=n[this.i].s+24,a=this.i;for(let u=0;u<o;u++){let h=l+u*5.5;for(;a<n.length-1&&n[a+1].s<h;)a++;let d=n[a],f=n[Math.min(n.length-1,a+1)],x=f.s>d.s?fo((h-d.s)/(f.s-d.s),0,1):0;r[u*3]=d.x+(f.x-d.x)*x,r[u*3+1]=d.y+(f.y-d.y)*x-1.3,r[u*3+2]=d.z+(f.z-d.z)*x,a>=n.length-1&&(r[u*3+1]=-50)}this.t.geometry.attributes.position.needsUpdate=!0,this.t.visible=!0,this.u.uA.value+=(1-this.u.uA.value)*Math.min(1,t*2);let c=this.sled();if(this.st.visible=!!c,c){let u=Math.hypot(c.x-e.x,c.z-e.z),h=Math.max(3.5,u*.006);this.g.value+=((c===this.geroj?0:fo((u-c.r-190)/170,0,1))-this.g.value)*Math.min(1,t*3),this.st.position.set(c.x,c.vv+8,c.z),this.st.scale.set(h,Math.max(320,u*.28),h)}return s}avto(t,e){let n=this.P,s=n[this.i].s,r=Math.max(24,t.v*.95),o=this.tochka(s+r),l=this.tochka(s+Math.max(16,t.v*.8)),a=o.x-t.x,c=o.z-t.z,u=Math.max(8,Math.hypot(a,c));return t.tempo=l.v*(e?1.45:1),[fo(-Hm(Math.atan2(-a,-c)-t.yaw)*1.9,-1,1),fo(Math.atan2(o.y-t.y,u)*1.9,-1,1)]}vid(t){let e=this.geroj;if(!e)return null;let n=Math.hypot(e.x-t.x,e.z-t.z),s=1-fo((n-e.r-200)/170,0,1);return s>0?{m:e,w:s}:null}podlet(t,e){this.gt+=t;let n=this.M[this.ob];if(!n)return null;let s=Math.hypot(n.x-e.x,n.z-e.z);return(!this.ob||this.gt>4.5)&&(this.n>this.ob||s<n.r+190&&(this.gt>6.5||!this.ob)&&Math.abs(Hm(Math.atan2(-(n.x-e.x),-(n.z-e.z))-e.yaw))<.6)?(this.ob++,this.gt=0,this.geroj=n,n):null}}});var Oa,Ih,mo,Lh,Vn,wf,$i,Nh,Wm=Fe(()=>{Ph();Oa=13400,Ih=9900,mo=(i,t,e)=>Math.max(t,Math.min(e,i)),Lh="#ffc400",Vn=i=>document.querySelector(i),wf=(i,t)=>{for(let e=0;e<t.length;e+=2)e?i.lineTo(t[e],t[e+1]):i.moveTo(t[e],t[e+1]);i.closePath()},$i=(i,t,e,n)=>i+" "+(i%10===1&&i%100!==11?t:i%10>1&&i%10<5&&(i%100<10||i%100>20)?e:n),Nh=class{constructor(t,e){this.PL=t,this.tel=e;let n=()=>new Path2D;this.zem=n();for(let s of t.land)for(let r of s)wf(this.zem,r);this.park=n();for(let s of t.parks)wf(this.park,s);this.dor=[n(),n(),n()];for(let s of t.dor){let r=this.dor[s[0]>=16?0:s[0]>=11?1:2],o=s[2];for(let l=0;l<o.length;l+=2)l?r.lineTo(o[l],o[l+1]):r.moveTo(o[l],o[l+1])}this.raj=t.raj.map(([s,r,o,l])=>{let a=n(),c=1e9,u=1e9,h=-1e9,d=-1e9;for(let f of l){wf(a,f);for(let x=0;x<f.length;x+=2)c=Math.min(c,f[x]),h=Math.max(h,f[x]),u=Math.min(u,f[x+1]),d=Math.max(d,f[x+1])}return{im:s,x:r,z:o,kk:l,p:a,a:c,b:u,c:h,d}}),this.mc=Vn("#mk"),this.mt=1,this.ryb=-1,this.im="",this.T=[],this.vybor=null,this.put=null,this.kart=Vn("#karta"),this.kc=Vn("#kcv"),this.otkryta=!1,this.S={x:0,z:-600,k:.05},this.vvod()}rajon(t,e){let n=null,s=1e9;for(let r of this.raj){if(t>r.a&&t<r.c&&e>r.b&&e<r.d){let l=!1;for(let a of r.kk)for(let c=0,u=a.length-2;c<a.length;u=c,c+=2)a[c+1]>e!=a[u+1]>e&&t<(a[u]-a[c])*(e-a[c+1])/(a[u+1]-a[c+1])+a[c]&&(l=!l);if(l)return r.im}let o=Math.hypot(r.x-t,r.z-e);o<s&&(s=o,n=r.im)}return n}fon(t,e,n){t.fillStyle="#4a45a8",t.fill(this.zem,"evenodd"),t.fillStyle="#2f7a78",t.fill(this.park),t.lineJoin=t.lineCap="round";let s=[1.7,1.15,.7],r=n?["#9d97ee","#7770cf",""]:["#c4bfff","#9a93ec","#756ecb"];for(let o=2;o>=0;o--)!r[o]||o===2&&e<.055||(t.strokeStyle=r[o],t.lineWidth=Math.max(s[o]*(n?.55:1)/e,[22,14,9][o]),t.stroke(this.dor[o]));t.strokeStyle="#ffffff70",t.lineWidth=(n?.8:1.6)/e,t.setLineDash([7/e,6/e]);for(let o of this.raj)t.stroke(o.p);t.setLineDash([])}mini(t,e,n){if(this.mt+=t,this.mt<.12)return;this.mt=0;let s=this.mc,r=Math.min(devicePixelRatio||1,2),o=Math.round(s.clientWidth*r),l=Math.round(s.clientHeight*r);if(!o)return;let a=s.getContext("2d"),c=11200,u=o/2/c,h=l>o*1.3,d=o/3400,f=(m,M,b)=>{let _=document.createElement("canvas");_.width=_.height=m;let y=_.getContext("2d");return y.fillStyle="#12105a",y.fillRect(0,0,m,m),y.translate(m/2,m/2),y.scale(M,M),this.fon(y,M,b),_};this.ryb!==o+l*1e4&&(this.ryb=o+l*1e4,s.width=o,s.height=l,this.base=f(o,u,!0),this.bl=h?f(Math.round(2*c*d/1.5),d/1.5,!0):null);let x=this.rajon(e.x,e.z);x!==this.im&&(this.im=x,Vn("#rajon").textContent=x+" \u0440\u0430\u0439\u043E\u043D"),a.setTransform(1,0,0,1,0,0),a.drawImage(this.base,0,0);let S=this.raj.find(m=>m.im===x);S&&(a.save(),a.beginPath(),a.rect(0,0,o,o),a.clip(),a.translate(o/2,o/2),a.scale(u,u),a.fillStyle="#ffffff3d",a.fill(S.p),a.strokeStyle="#fff",a.lineWidth=1.4*r/u,a.stroke(S.p),a.restore());let p=(m,M,b,_)=>{if(n.P){a.lineJoin="round",a.beginPath();for(let y=n.i;y<n.P.length;y+=_?2:5){let v=n.P[y];y===n.i?a.moveTo(m(v.x),M(v.z)):a.lineTo(m(v.x),M(v.z))}a.strokeStyle="#0b0838",a.lineWidth=(_?6:4)*r,a.stroke(),a.strokeStyle=Lh,a.lineWidth=(_?3.2:2.2)*r,a.stroke(),n.M.forEach((y,v)=>{let g=m(y.x),T=M(y.z);a.fillStyle=v<n.n?"#bdb9f5":"#fff",a.strokeStyle="#0b0838",a.lineWidth=1.5*r,a.beginPath(),a.arc(g,T,(_?v===n.n?8:6:v===n.n?3.6:2.2)*r,0,7),_&&a.stroke(),a.fill()})}this.strelka(a,m(e.x),M(e.z),e.yaw,b*r)};if(p(m=>o/2+m*u,m=>o/2+m*u,7.5,!1),h){let m=o+3*r,M=l-m,b=o/2,_=m+M/2,y=this.bl.width,v=1.5;a.save(),a.beginPath(),a.rect(0,o,o,l-o),a.clip(),a.fillStyle="#12105a",a.fillRect(0,o,o,l-o),a.drawImage(this.bl,b-(y/2+e.x*d/v)*v,_-(y/2+e.z*d/v)*v,y*v,y*v),p(g=>b+(g-e.x)*d,g=>_+(g-e.z)*d,10,!0),a.fillStyle="#fff",a.fillRect(0,o,o,3*r),a.restore()}}strelka(t,e,n,s,r){t.save(),t.translate(e,n),t.rotate(-s),t.fillStyle="#ffc40040",t.beginPath(),t.moveTo(0,0),t.arc(0,0,r*3.4,-Math.PI/2-.45,-Math.PI/2+.45),t.fill(),t.fillStyle=Lh,t.strokeStyle="#0b0838",t.lineWidth=r*.3,t.beginPath(),t.moveTo(0,-r*1.35),t.lineTo(r*.95,r*.9),t.lineTo(0,r*.4),t.lineTo(-r*.95,r*.9),t.closePath(),t.stroke(),t.fill(),t.restore()}otkr(t,e){this.po=t,this.otkryta=!0,this.kart.hidden=!1,document.body.classList.add("naKarte"),this.T0=null,e.P&&!e.kon?(this.T0=this.T=e.M.slice(e.n).map(n=>n.ish||n),this.vybor=null):e.P?this.T.length||this.vzyat("top"):(this.T=[],this.vybor="svoboda"),this.razm(),this.vmestit(),this.spisok(),Vn("#kzak").focus({preventScroll:!0})}zakr(){this.otkryta=!1,this.kart.hidden=!0,document.body.classList.remove("naKarte"),this.zakryli?.()}razm(){let t=this.kc,e=this.D=Math.min(devicePixelRatio||1,2);this.w=t.clientWidth,this.h=t.clientHeight,t.width=this.w*e,t.height=this.h*e;let n=Vn("#kverh").getBoundingClientRect(),s=Vn("#kniz").getBoundingClientRect();this.pol=innerWidth>820||innerHeight<=560&&innerWidth>=560?{l:s.right+20,v:30,p:90,n:30}:{l:30,v:n.bottom+30,p:78,n:innerHeight-s.top+30},this.min=Math.min(this.w,this.h)/2/Oa*.8,this.ris()}vmestit(){let t=[...this.T,this.po],e=1e9,n=1e9,s=-1e9,r=-1e9;for(let u of t)e=Math.min(e,u.x),s=Math.max(s,u.x),n=Math.min(n,u.z),r=Math.max(r,u.z);let o=this.pol,l=this.w-o.l-o.p,a=this.h-o.v-o.n,c=mo(Math.min(l/Math.max(s-e,this.T.length?1500:3600),a/Math.max(r-n,this.T.length?1500:3600))*.86,this.min,.22);this.S={k:c,x:(e+s)/2-(o.l+l/2-this.w/2)/c,z:(n+r)/2-(o.v+a/2-this.h/2)/c},this.ris()}vzyat(t){this.vybor=t;let e=po[t][1];this.T=e?e.map(n=>nn[n]):[]}ris(){this.ramka||(this.ramka=requestAnimationFrame(()=>{this.ramka=0,this.ris_()}))}e(t,e){let n=this.S;return[(t-n.x)*n.k+this.w/2,(e-n.z)*n.k+this.h/2]}ris_(){let t=this.kc,e=t.getContext("2d"),n=this.D,s=this.S,r=s.k;e.setTransform(n,0,0,n,0,0),e.fillStyle="#12105a",e.fillRect(0,0,this.w,this.h),e.translate(this.w/2,this.h/2),e.scale(r,r),e.translate(-s.x,-s.z),this.fon(e,r),e.setTransform(n,0,0,n,0,0);let o=["#kmas","#kzak","#kverh","#kniz","#kosm"].map(y=>{let v=Vn(y).getBoundingClientRect();return[v.left-4,v.top-4,v.width+8,v.height+8]}),l="Geologica,sans-serif",a=(y,v,g,T)=>{for(let A of o)if(y<A[0]+A[2]&&y+g>A[0]&&v<A[1]+A[3]&&v+T>A[1])return!1;return!0},c=(y,v,g,T)=>a(y,v,g,T)&&!!o.push([y,v,g,T]),u=y=>[[21,-12],[-21-y,-12],[-y/2,18],[-y/2,-42],[17,-34],[-17-y,-34],[17,10],[-17-y,10]],h=(y,v,g,T,A)=>{e.font=T,e.lineWidth=5,e.lineJoin="round",e.strokeStyle="#1a1660",e.strokeText(y,v,g),e.fillStyle=A,e.fillText(y,v,g)},d=this.T.map(y=>this.e(y.x,y.z)),f=this.e(this.po.x,this.po.z);d.length&&(e.strokeStyle="#0b0838",e.lineWidth=8,e.lineJoin="round",e.beginPath(),e.moveTo(...f),d.forEach(y=>e.lineTo(...y)),e.stroke(),e.strokeStyle=Lh,e.lineWidth=4,e.stroke()),e.textBaseline="middle",o.push([f[0]-16,f[1]-16,32,32]),d.forEach(y=>o.push([y[0]-16,y[1]-16,32,32]));let x=(y,[v,g],T)=>{e.font=(T?"650 ":"500 ")+"17px "+l;let A=e.measureText(y.im).width;for(let[w,R]of u(A))if(v+w>4&&v+w+A<this.w-4&&c(v+w-2,g+R,A+4,24))return e.textAlign="left",h(y.im,v+w,g+R+12,e.font,T?"#ffe28a":"#fff"),!0;return!1},S=Object.values(nn).filter(y=>!this.T.includes(y)).map(y=>{let v=this.e(y.x,y.z);return[v[0]-8,v[1]-8,16,16,y]}),p=o.length;o.push(...S);let m=this.T.filter((y,v)=>!x(y,d[v],!0));o.splice(p,S.length);let M=o.length;m.forEach(y=>x(y,this.e(y.x,y.z),!0));let b=new Set(S.filter(y=>o.slice(M).some(v=>v[0]<y[0]+y[2]&&v[0]+v[2]>y[0]&&v[1]<y[1]+y[3]&&v[1]+v[3]>y[1])).map(y=>y[4]));S.forEach(y=>b.has(y[4])||o.push(y));let _=[];this.zn=[];for(let y of Object.values(nn)){if(b.has(y))continue;let v=this.e(y.x,y.z);this.zn.push([y,v]),!this.T.includes(y)&&(e.fillStyle="#fff",e.strokeStyle="#0b0838",e.lineWidth=2.5,e.beginPath(),e.arc(v[0],v[1],r>.04?6.5:4.5,0,7),e.stroke(),e.fill(),r>.05&&_.push([y,v]))}e.font="500 17px "+l;for(let y of _)y[2]=u(e.measureText(y[0].im).width).map(([v,g])=>[y[1][0]+v,y[1][1]+g,e.measureText(y[0].im).width]).filter(([v,g,T])=>v>4&&v+T<this.w-4);for(;_.length;){for(let A of _)A[2]=A[2].filter(([w,R,C])=>a(w-2,R,C+4,24));_.sort((A,w)=>A[2].length-w[2].length);let[y,,v]=_.shift();if(!v.length)continue;let g=v[0],T=1e9;for(let A of v){let w=0;for(let R of _){let C=R[2].filter(([E,L,N])=>!(E-2<A[0]+A[2]+2&&E+N+2>A[0]-2&&L<A[1]+24&&L+24>A[1])).length;C<R[2].length&&(w+=C?1/C:20)}w<T-.01&&(T=w,g=A)}o.push([g[0]-2,g[1],g[2]+4,24]),e.textAlign="left",h(y.im,g[0],g[1]+12,"500 17px "+l,"#fff")}e.textAlign="center";for(let y of this.raj){let v=this.e(y.x,y.z);e.font="600 18px "+l;let g=e.measureText(y.im).width;r<.2&&v[0]>g/2&&v[0]<this.w-g/2&&c(v[0]-g/2,v[1]-12,g,24)&&h(y.im,v[0],v[1],e.font,"#cfcbff")}this.strelka(e,f[0],f[1],this.po.yaw,13),d.forEach((y,v)=>{e.fillStyle=Lh,e.strokeStyle="#0b0838",e.lineWidth=3,e.beginPath(),e.arc(y[0],y[1],15,0,7),e.stroke(),e.fill(),e.fillStyle="#0b0838",e.font="750 17px "+l,e.textAlign="center",e.fillText(v+1,y[0],y[1]+1)})}spisok(){document.querySelectorAll("#kniz [data-m]").forEach(t=>t.setAttribute("aria-pressed",this.vybor===t.dataset.m)),Vn("#kub").disabled=!this.T.length,Vn("#kpod").textContent=this.vybor==="svoboda"||!this.T.length?`${$i(Object.keys(nn).length,"\u0433\u043B\u0430\u0432\u043D\u043E\u0435 \u043C\u0435\u0441\u0442\u043E","\u0433\u043B\u0430\u0432\u043D\u044B\u0445 \u043C\u0435\u0441\u0442\u0430","\u0433\u043B\u0430\u0432\u043D\u044B\u0445 \u043C\u0435\u0441\u0442")} \u0438 ${$i(this.raj.length,"\u0440\u0430\u0439\u043E\u043D","\u0440\u0430\u0439\u043E\u043D\u0430","\u0440\u0430\u0439\u043E\u043D\u043E\u0432")} \u0433\u043E\u0440\u043E\u0434\u0430.`:this.vybor?`${$i(this.T.length,"\u043C\u0435\u0441\u0442\u043E","\u043C\u0435\u0441\u0442\u0430","\u043C\u0435\u0441\u0442")} \u043F\u043E \u043F\u043E\u0440\u044F\u0434\u043A\u0443.`:this.T===this.T0?`\u0412\u043F\u0435\u0440\u0435\u0434\u0438 ${$i(this.T.length,"\u043C\u0435\u0441\u0442\u043E","\u043C\u0435\u0441\u0442\u0430","\u043C\u0435\u0441\u0442")}.`:`\u0412 \u043C\u0430\u0440\u0448\u0440\u0443\u0442\u0435 ${$i(this.T.length,"\u0442\u043E\u0447\u043A\u0430","\u0442\u043E\u0447\u043A\u0438","\u0442\u043E\u0447\u0435\u043A")}.`}shelk(t,e){let n=-1,s=24;if(this.T.forEach((r,o)=>{let l=this.e(r.x,r.z),a=Math.hypot(l[0]-t,l[1]-e);a<s&&(s=a,n=o)}),n>=0)this.T=this.T.filter((r,o)=>o!==n);else{let r=null;s=22;for(let[c,u]of this.zn){let h=Math.hypot(u[0]-t,u[1]-e);h<s&&(s=h,r=c)}let o=this.S,l=mo((t-this.w/2)/o.k+o.x,-Ih,Ih),a=mo((e-this.h/2)/o.k+o.z,-Ih,Ih);if(this.T.length>=30)return;this.T=[...this.T,r||{im:"\u0422\u0432\u043E\u044F \u0442\u043E\u0447\u043A\u0430",x:l,z:a,r:70,y:55,f:this.rajon(l,a)+" \u0440\u0430\u0439\u043E\u043D"}]}this.vybor=this.T.length?null:"svoboda",this.spisok(),this.ris()}mas(t,e=this.w/2,n=this.h/2){let s=this.S,r=(e-this.w/2)/s.k+s.x,o=(n-this.h/2)/s.k+s.z;s.k=mo(s.k*t,this.min,.6),s.x=r-(e-this.w/2)/s.k,s.z=o-(n-this.h/2)/s.k,this.kraj()}kraj(){let t=this.S;t.x=mo(t.x,-Oa,Oa),t.z=mo(t.z,-Oa,Oa),this.ris()}vvod(){let t=this.kc,e=new Map,n=0,s=0,r=0,o=!1,l=c=>{let u=t.getBoundingClientRect();return[c.clientX-u.left,c.clientY-u.top]};t.addEventListener("pointerdown",c=>{t.setPointerCapture(c.pointerId);let u=l(c);e.set(c.pointerId,u),e.size===1?(n=0,o=!1,[s,r]=u):o=!0}),t.addEventListener("pointermove",c=>{let u=e.get(c.pointerId);if(!u)return;let h=l(c);if(e.size===1)n=Math.max(n,Math.hypot(h[0]-s,h[1]-r)),n>8&&(this.S.x-=(h[0]-u[0])/this.S.k,this.S.z-=(h[1]-u[1])/this.S.k,this.kraj());else{let d=[...e].find(([S])=>S!==c.pointerId)[1],f=Math.hypot(u[0]-d[0],u[1]-d[1]),x=Math.hypot(h[0]-d[0],h[1]-d[1]);this.S.x-=(h[0]-u[0])/2/this.S.k,this.S.z-=(h[1]-u[1])/2/this.S.k,f>10&&this.mas(x/f,(h[0]+d[0])/2,(h[1]+d[1])/2)}e.set(c.pointerId,h)});let a=c=>{e.has(c.pointerId)&&(e.delete(c.pointerId),!e.size&&!o&&n<=8&&c.type==="pointerup"&&this.shelk(s,r))};t.addEventListener("pointerup",a),t.addEventListener("pointercancel",a),t.addEventListener("wheel",c=>{c.preventDefault(),this.mas(Math.exp(-c.deltaY*(c.deltaMode?.05:.0016)),...l(c))},{passive:!1}),Vn("#kpl").onclick=()=>this.mas(1.5),Vn("#kmi").onclick=()=>this.mas(1/1.5),Vn("#kzak").onclick=()=>this.zakr(),Vn("#kub").onclick=()=>{this.T=[],this.vybor="svoboda",this.spisok(),this.ris()},document.querySelectorAll("#kniz [data-m]").forEach(c=>c.onclick=()=>{this.vzyat(c.dataset.m),this.spisok(),this.vmestit()}),Vn("#klet").onclick=()=>{let c=this.T,u=this.vybor,h=c===this.T0;this.zakr(),h||this.lety?.(c,u)},addEventListener("keydown",c=>{if(this.otkryta){if(c.key==="Escape"){this.zakr();return}if(c.key==="Tab"){let u=[...this.kart.querySelectorAll("button:not(:disabled)")],h=u[0],d=u[u.length-1];c.shiftKey&&document.activeElement===h?(c.preventDefault(),d.focus()):!c.shiftKey&&document.activeElement===d&&(c.preventDefault(),h.focus())}}}),addEventListener("resize",()=>{this.otkryta&&this.razm()})}}});var ji,Ba,Ry,Ga,_s,Py,Iy,Dh,Xm=Fe(()=>{Ph();ji=i=>document.querySelector(i),Ba=(i,t,e)=>Math.max(t,Math.min(e,i)),Ry=i=>Math.atan2(Math.sin(i),Math.cos(i)),Ga=Math.PI*2,_s=96,Py=[["\u0421\u043E\u0431\u043E\u0440\u044B \u0438 \u0446\u0435\u0440\u043A\u0432\u0438",["kazan","isaak","spas","annen","smol","nikol","troic","lavra"]],["\u0414\u0432\u043E\u0440\u0446\u044B \u0438 \u043C\u0443\u0437\u0435\u0438",["mihz","admir","mram","marind","tavr","kunst"]],["\u041F\u043B\u043E\u0449\u0430\u0434\u0438, \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u044C, \u043A\u043E\u0440\u0430\u0431\u043B\u044C",["dvor","petro","strelka","vsad","avrora","zinger"]],["\u041C\u043E\u0441\u0442\u044B",["dvmost","troim","liter","blag","birzh","tuch","ohta"]],["\u041D\u043E\u0432\u044B\u0439 \u041F\u0435\u0442\u0435\u0440\u0431\u0443\u0440\u0433",["lahta","arena"]]],Iy=i=>i<950?Math.max(50,Math.round(i/50)*50)+" \u043C":(i/1e3).toFixed(1).replace(".0","").replace(".",",")+" \u043A\u043C",Dh=class{constructor(t){Object.assign(this,t),this.m=null,this.k=null,this.t=0,this.kesh={},this.ryadom=null,this.perenos=!1,this.okno=ji("#mest"),this.kn=ji("#obl"),this.sht=ji("#shtora");let e=ji("#mspis");for(let[n,s]of Py){let r=s.filter(a=>nn[a]);if(!r.length)continue;let o=document.createElement("h3"),l=document.createElement("div");o.textContent=n;for(let a of r){let c=document.createElement("button"),u=document.createElement("span"),h=document.createElement("small");c.dataset.k=a,u.textContent=nn[a].im,c.append(u,h),c.onclick=()=>{this.okno.close(),this.ka.otkryta&&this.ka.zakr(),this.k_(nn[a])},l.append(c)}e.append(o,l)}ji("#mes").onclick=ji("#kspis").onclick=()=>this.spisok(),ji("#mesz").onclick=()=>this.okno.close(),ji("#izx").onclick=()=>this.proekt.close(),ji("#mespro").onclick=()=>{this.okno.close(),this.proekt.showModal()};for(let n of[this.okno,this.proekt])n.addEventListener("click",s=>{s.target===n&&n.close()}),n.addEventListener("keydown",s=>s.stopPropagation()),n.addEventListener("close",()=>{this.S.igra&&!this.ka.otkryta&&this.cv.focus()});this.kn.onclick=()=>{this.m?this.vyhod():this.ryadom&&this.nachat(this.ryadom),this.cv.focus()}}get otkryt(){return this.okno.open}spisok(){let{po:t}=this;this.okno.querySelectorAll("[data-k]").forEach(e=>{let n=nn[e.dataset.k];e.lastElementChild.textContent=Iy(Math.hypot(n.x-t.x,n.z-t.z))}),this.okno.showModal(),ji("#mspis").scrollTop=0}kolco(t){let e=innerWidth<innerHeight,n=t.k+e;if(this.kesh[n])return this.kesh[n];let{tv:s}=this,r=null;for(let o of[1,1.12,1.25,1.4,1.6]){let l=t.r*(e?1.25:1.08)*o,a=[];for(let x=0;x<_s;x++){let S=x/_s*Ga,p=s.ryad(t.x+Math.cos(S)*l,t.z+Math.sin(S)*l,30),m=0;for(let M=-15;M<=15;M+=5)for(let b of[-.3,0,.3]){let _=S+b*Ga/_s,y=t.x+Math.cos(_)*(l+M),v=t.z+Math.sin(_)*(l+M);m=Math.max(m,s.h(y,v),s.verh(y,v,p))}a.push(Math.max(t.y,m+9))}let c=Math.max(2,Math.ceil(38/(Ga*l/_s))),u=x=>a.map((S,p)=>x(Array.from({length:2*c+1},(m,M)=>h[(p+M-c+_s)%_s]))),h=a;h=u(x=>Math.max(...x)),h=u(x=>x.reduce((S,p)=>S+p)/x.length);let d=Math.max(...h),f=d+(o-1)*40;if((!r||f<r.o)&&(r={r:l,Y:h,o:f,vr:d}),d<=t.y+10)break}return this.kesh[n]=r}y(t){let e=(t/Ga%1+1)%1*_s,n=Math.floor(e),s=e-n,r=this.k.Y;return r[n%_s]*(1-s)+r[(n+1)%_s]*s}kurs(t,e){let{m:n,k:s,s:r}=this,o=t-n.x,l=e-n.z,a=Math.hypot(o,l)||1,c=Math.atan((a-s.r)/55),u=Math.cos(c),h=Math.sin(c),d=o/a,f=l/a;return Math.atan2(f*r*u+d*h,-d*r*u+f*h)}k_(t){let{po:e}=this;if(!this.perenos){if(this.vd.stop(),this.hod(),Math.hypot(t.x-e.x,t.z-e.z)<this.kolco(t).r+420){this.nachat(t);return}if(this.tiho){this.perenesti(t);return}this.perenos=!0,this.sht.textContent=t.im,this.sht.classList.add("vid"),setTimeout(()=>{this.perenesti(t),setTimeout(()=>{this.sht.classList.remove("vid"),this.perenos=!1},420)},480)}}perenesti(t){let{po:e,tv:n}=this;this.nachat(t),this.s=1;let s=this.k.r+190,r=null;for(let o=0;o<32;o++){let l=o/32*Ga,a=t.x+Math.cos(l)*s,c=t.z+Math.sin(l)*s,u=0,h=a,d=c;for(let f=0;f<34;f++){let x=n.ryad(a,c,20);for(let[p,m]of[[0,0],[9,0],[-9,0],[0,9],[0,-9]])u=Math.max(u,n.h(a+p,c+m),n.verh(a+p,c+m,x));let S=this.kurs(a,c);a-=Math.sin(S)*7,c-=Math.cos(S)*7}(!r||u<r.H-.5)&&(r={H:u,x:h,z:d})}Object.assign(e,{x:r.x,z:r.z,y:Math.max(t.y,r.H+10),yaw:this.kurs(r.x,r.z),pit:0,kr:0,v:26,udar:0,zast:0,ust:0,stor:0,vp:0,pol:void 0}),this.naPerenos()}nachat(t){let{po:e}=this;this.m=t,this.k=this.kolco(t);let n=e.x-t.x,s=e.z-t.z;this.s=-n*Math.cos(e.yaw)+s*Math.sin(e.yaw)>=0?1:-1,this.kart=!1,e.sam=!0,e.tempo=0,this.igrok(!1),this.vid_()}vyhod(){this.m=null,this.po.tempo=0,this.po.sam=!1,this.igrok(!0),this.vid_()}avto(t){let{po:e,m:n,k:s,s:r}=this,o=e.x-n.x,l=e.z-n.z,a=Math.hypot(o,l),c=a-s.r,u=1/(1+(c/45)**2),h=Math.atan2(l,o);e.tempo=(Ba(s.r*.25,17,30)+Ba((c-90)/200,0,1)*16)*(this.tiho?.75:1)*(t?1.4:1);let d=Math.max(22,e.v),f=this.y(h+r*d/s.r*u);return!this.kart&&c<110&&(this.kart=!0,this.kartochka(n)),[Ba(-Ry(this.kurs(e.x,e.z)-e.yaw)*1.9+r*e.v/s.r/.95*u,-1,1),Ba(Math.atan2(f-e.y,d)*1.9,-1,1)]}vid(){let{po:t,m:e,k:n}=this;if(!e)return null;let s=1-Ba((Math.hypot(e.x-t.x,e.z-t.z)-n.r-120)/150,0,1);return s>0?{m:e,w:s}:null}shag(t,e){if(this.m&&e&&this.vyhod(),(this.t-=t)>0)return;this.t=.2;let{po:n}=this,s=null,r=1;if(!this.m)for(let o of Object.values(nn)){let l=(Math.hypot(o.x-n.x,o.z-n.z)-o.r)/200*(o===this.ryadom?.8:1);l<r&&(r=l,s=o)}(s!==this.ryadom||this.m!==this.pm)&&(this.ryadom=s,this.vid_())}vid_(){this.pm=this.m;let t=this.m||this.ryadom,[e,n]=this.kn.children;this.kn.hidden=!t,document.body.classList.toggle("blz",!!t),t&&(e.textContent=this.m?"\u041B\u0435\u0442\u0435\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435":"\u041E\u0431\u043B\u0435\u0442\u0435\u0442\u044C",n.textContent=this.m?"":t.im,n.hidden=!!this.m)}}});var Ny=Ym(()=>{en();$p();Kp();tm();im();rm();si();Pm();Os();Th();of();Um();Fm();Gm();Vm();Ph();Wm();Xm();xf();var Ee=i=>document.querySelector(i),Va=i=>new Ut(i),Vs=(i,t,e)=>new B(i,t,e),wn=(i,t,e)=>Math.max(t,Math.min(e,i)),Qi=i=>i*i*(3-2*i),Wa=new URLSearchParams(location.search),ts=matchMedia("(pointer:coarse)").matches,ci=matchMedia("(prefers-reduced-motion:reduce)").matches,hi=Wa.get("q")==="low",qm=Wa.get("q")==="foto",Ki=qm?{karta:4096,tap:4,otr:512,ms:0,cherez:!1,px:1,sloi:20,ten:2048,aa:0,isk:2500,sn:7e3}:hi?{karta:2048,tap:3,otr:256,ms:0,cherez:!0,px:1,sloi:8,ten:1024,aa:0,isk:1500,sn:2500}:ts?{karta:2048,tap:5,otr:512,ms:0,cherez:!0,px:Math.min(devicePixelRatio,1.5),sloi:14,ten:2048,aa:2,isk:2500,sn:4e3}:{karta:4096,tap:7,otr:1024,ms:4,cherez:!1,px:Math.min(devicePixelRatio,1.6),sloi:24,ten:4096,aa:4,isk:4e3,sn:9e3},Zt={rezh:xs[Wa.get("rezhim")]?Wa.get("rezhim"):"noch",igra:!1,siurp:0,gotovo:!1},Ha=i=>new Promise(t=>setTimeout(t,i||0)),go=i=>{Ee("#polosa i").style.transform=`scaleX(${i})`};async function Ly(){let i=async(z,rt)=>{let Dt=await fetch(z);if(!Dt.ok)throw Error(z);return Dt[rt]()},t=0,e=z=>z.then(rt=>(go(++t/5*.6),rt)),[n,s,r,o,l]=await Promise.all([e(i("dannye/karta.json","json")),e(i("dannye/plan.json","json")),e(i("dannye/dal.bin","arrayBuffer")),e(i("dannye/kot.json","json")),e(new ea().loadAsync("kartinki/kover.webp"))]);l.colorSpace=yn,l.anisotropy=8;let a=new oh({canvas:Ee("#mir"),antialias:!1,powerPreference:"high-performance"});a.toneMapping=ir,a.shadowMap.enabled=!0,a.shadowMap.type=er,a.shadowMap.autoUpdate=!1,a.info.autoReset=!1;let c=new Or,u=new Fn(60,1,.8,17e3);await Ha();let h=ym(n,c,Ki);go(.72),await Ha();let d=[],f=[],x=Am(n,c,d),S=Em(c,x,f,n);S.dv.set(xs[Zt.rezh].most),dm(n,c,h.MD,d);let p=pm(r,c,h.MD),m=gm(s);go(.78),await Ha();let M=km(n,d,f,p);go(.84),await Ha();let b=Om(c,n,M),_=Rm(c,n,M,h,S,x,{slab:hi||ts});{let z=[],rt=[];for(let $t=0;$t<h.fon.length;$t+=2){z.push(h.fon[$t],8.6,h.fon[$t+1]);let Me=.75+We()*.5;rt.push(1.5*Me,.82*Me,.34*Me)}for(let $t=0;$t<S.lamp.length;$t+=3)z.push(S.lamp[$t],S.lamp[$t+1],S.lamp[$t+2]),rt.push(1.9,1.15,.55);Na(c,z,rt,900);let Dt=[],Ct=[];for(let $t=0;$t<m.length;$t+=2){Dt.push(m[$t],9,m[$t+1]);let Me=.7+We()*.6;Ct.push(1.5*Me,.8*Me,.33*Me)}Na(c,Dt,Ct,1100);let qt=[],Kt=[];for(let $t=0;$t<S.gir.length;$t+=3)qt.push(S.gir[$t],S.gir[$t+1],S.gir[$t+2]),Kt.push(1.7,.95,.35);qt.length&&Na(c,qt,Kt,420)}Mm(c,h.mash);let y=Bm(c,x),v=Nm();c.add(v);let g=new Te,T=new Te;g.rotation.order="YXZ";let A=zp(l);A.rotation.y=Math.PI/2;let w=rf(o,Ki.sloi);w.G.position.set(0,.1,-.1);let R=new Te;R.add(A),T.add(R,w.G),g.add(T),c.add(g);let C=[g];c.add(Dm(Ki,C));let E=9,L=Vs(1e9,0,0),N=z=>{if(E+=z,E<.4&&L.distanceTo(u.position)<300)return;E=0,L.copy(u.position),C.length=1,C.push(..._.obj),_.set(u.position.x,u.position.z);let rt=hi?4500:ts?4800:7600,Dt=ts||hi?1e3:2200,Ct=ts||hi?1800:3400;for(let Kt of p.pl){let $t=Math.hypot(Kt.x-u.position.x,Kt.z-u.position.z);Kt.m.visible=$t<rt,Kt.m.geometry=$t<Ct?p.g:p.g0,Kt.m.visible&&$t>Dt&&C.push(Kt.m)}let qt=ts||hi?330:560;for(let Kt of b){let $t=Math.hypot(Kt.x-u.position.x,Kt.z-u.position.z),Me=$t<qt;Kt.m[0].visible=Me,Kt.m[1].visible=!Me&&$t<4200,Me?C.push(Kt.m[0]):$t>Dt&&C.push(Kt.m[1])}},D=new ra("#fff",1);D.castShadow=!0,D.shadow.mapSize.set(Ki.ten,Ki.ten),Object.assign(D.shadow.camera,{left:-1e3,right:1e3,top:1e3,bottom:-1e3,near:100,far:4200}),D.shadow.bias=-6e-4,D.shadow.normalBias=1.2,D.target.position.set(150,0,0),c.add(D,D.target);let F=new ia("#fff","#fff",1);c.add(F);let O=zm(c,Ki.sn),U=new Ah(c,Ki.isk,hi?260:330),V=xs[Zt.rezh],$=null,nt=null,dt=0,W=0,it={},pt=z=>{V=z,se.uNoch.value=z.noch,se.uOkna.value=z.okna,se.uSneg.value=z.sneg,se.uFlud.value=z.flud,se.uTum.value.fromArray(z.tum);for(let[rt,Dt]of[["uTumC","tumC"],["uTumS","tumS"],["uSolC","solC"],["uNebo","nebo"],["uGor","gor"],["uObl","obl"],["uZem","zem"],["uVodC","vod"],["uSol","sol"]])se[rt].value.copy(z[Dt]);se.uZv.value=z.zv,se.uDisk.value=z.disk,se.uLed.value=z.led,D.color.copy(z.solC),D.intensity=z.li,D.position.copy(z.sol).multiplyScalar(2200).add(D.target.position),F.color.copy(z.hs),F.groundColor.copy(z.hz),F.intensity=z.hi,a.toneMappingExposure=z.eks,at.strength=z.bl,c.environmentIntensity=z.env,O.u.uSn.value=z.sneg_,O.m.visible=z.sneg_>.02,S.dv.set(z.most),y.forEach(rt=>rt.g.visible=z.led<.3)},mt=new gh(a,new cn(4,4,{type:dn,samples:Ki.aa}));mt.addPass(new xh(c,u));let at=new co(new ht(256,256),.5,.62,1);mt.addPass(at),mt.addPass(new vh);let ot=new to(a),Lt=new Or,bt=z=>{if(!it[z]){let rt=V;pt(xs[z]);let Dt=se.uDisk.value;se.uDisk.value=0,Lt.add(v),it[z]=ot.fromScene(Lt,.02,.1,8e3).texture,c.add(v),se.uDisk.value=Dt,pt(rt)}return it[z]};c.environment=bt(Zt.rezh),pt(xs[Zt.rezh]),a.shadowMap.needsUpdate=!0,go(.93),await Ha();let Ft=()=>document.querySelectorAll("[data-r]").forEach(z=>{let rt=z.dataset.r===Zt.rezh;z.setAttribute("aria-checked",rt),rt&&(Ee("#vypv>.kn b").textContent=z.textContent.trim(),Ee("#vypv>.kn path").setAttribute("d",{belaya:"M13 8.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zM13 2v2.5M13 21.5V24M2 13h2.5M21.5 13H24M5.2 5.2l1.8 1.8M19 19l1.8 1.8M20.8 5.2L19 7M7 19l-1.8 1.8",zima:"M13 2.5v21M3.9 7.750l18.2 10.5M22.1 7.750L3.9 18.250M10 4.5l3 3 3-3M10 21.5l3-3 3 3"}[Zt.rezh]||"M21 15.5A9 9 0 0 1 10.5 5 9 9 0 1 0 21 15.5z"))}),ee=z=>{z!==Zt.rezh&&($=V,Zt.rezh=z,nt=xs[z],dt=0,W=0,bt(z),Ft(),document.body.dataset.r=z)},ct=Ki.px,_t=!hi,yt=()=>{let z=innerWidth,rt=innerHeight;a.setPixelRatio(ct),a.setSize(z,rt,!1),mt.setPixelRatio(ct),mt.setSize(z,rt),at.setSize(z*ct/2,rt*ct/2),u.aspect=z/rt,u.fov=z<rt?74:60,u.updateProjectionMatrix(),se.uPx.value=rt*ct/900};addEventListener("resize",yt),yt(),at.enabled=_t;let Z=new wh(M),wt=()=>{Z.dom[3]=innerWidth<innerHeight?-3.1:-3.42},Gt=new Eh,Nt={},Yt=null,ge=!1,xe=99,q=!1;wt(),Z.yaw=Z.dom[3],addEventListener("resize",wt);let jt=new Rh(M,c,ts),ae=new Nh(s,ts),we=Ee("#itog"),Mt=Ee("#iz"),Xe=[["perevorot",1.7],["bochka",1.5],["petlya",2],["potyag",1.9]],Ot=null,re=-1,k=-1;Zt.tryukov=0;let P=Vs(0,0,0),j=(z,rt,Dt)=>(P.set(z,rt,Dt).project(u),{x:(P.x+1)/2*innerWidth,y:(1-P.y)/2*innerHeight,szadi:P.z>1}),H=()=>{let z=j(Z.x,Z.y+1.75,Z.z),rt=j(Z.x,Z.y+.1,Z.z);return{x:z.x,y:z.y,r:Math.max(46,Math.hypot(z.x-rt.x,z.y-rt.y)*.8),cy:(z.y+rt.y)/2}},Y=z=>{let rt=H();return Math.hypot(z.clientX-rt.x,z.clientY-rt.cy)<rt.r},lt=0,ft=()=>{let z;do z=Math.random()*6|0;while(z===k);k=z,Zt.myau=z,Gt.myau(z),Ee("#myau").textContent=["\u041C\u044F\u0443!","\u041C\u044F?","\u041C\u044F\u044F\u044F\u0443!","\u041C\u044F\u0432!","\u041C\u0440\u0440\u043C\u044F\u0443!","\u0423\u0440\u0440\u043C\u044F!"][z],Ee("#myau").classList.add("vid"),lt=1.5},K=z=>{if(!Ot){if(z===void 0){do z=Math.random()*4|0;while(z===re);ci&&(z=3)}re=z,Ot={n:z,t:0,d:Xe[z][1]},Zt.tryukov++,Zt.tryuk=Xe[z][0],ft()}},Q=()=>{R.rotation.z=0,T.rotation.x=0,T.position.z=0,w.G.scale.set(1,1,1),w.G.position.y=.1},gt=z=>{if(!Ot)return;Ot.t+=z;let rt=wn(Ot.t/Ot.d,0,1);if(rt>=1){Q(),Ot=null,Qt.tryuk();return}let Dt=Qi(rt),Ct=Math.sin(rt*Math.PI);if(Ot.n===0)w.G.position.y=.1+Ct*2.1,R.rotation.z=Qi(wn((rt-.14)/.68,0,1))*6.2832;else if(Ot.n===1)T.rotation.z+=Dt*6.2832,T.position.y+=Ct*.7;else if(Ot.n===2){let qt=Dt*6.2832,Kt=2.1;T.rotation.x=qt,T.position.y+=Kt*(1-Math.cos(qt)),T.position.z=-Kt*Math.sin(qt)}else{let qt=Math.min(1,Math.sin(rt*Math.PI)*1.5);w.G.scale.set(1-.06*qt,1-.26*qt,1+.34*qt)}},At=()=>{Tn.m&&Tn.vyhod(),xe=0,Z.sam=!1,Z.tempo=0},G={ArrowLeft:"l",KeyA:"l",ArrowRight:"p",KeyD:"p",ArrowUp:"v",KeyW:"v",ArrowDown:"n",KeyS:"n",ShiftLeft:"b",ShiftRight:"b",Space:"b"};addEventListener("keydown",z=>{if(!Zt.igra||ae.otkryta||z.target.closest?.("dialog,.menu"))return;if(z.code==="KeyT"&&!z.repeat){K();return}let rt=G[z.code];rt&&(z.code==="Space"&&z.target.closest?.("button")||(z.preventDefault(),Nt[rt]=1,rt!=="b"&&At()))}),addEventListener("keyup",z=>{let rt=G[z.code];rt&&(Nt[rt]=0)}),addEventListener("blur",()=>{for(let z in Nt)Nt[z]=0});let tt=Ee("#mir"),ut=Ee("#dj");tt.addEventListener("pointermove",z=>{if(Yt&&Yt.id===z.pointerId){let rt=z.clientX-Yt.x,Dt=z.clientY-Yt.y,Ct=Math.hypot(rt,Dt),qt=64;if(!Yt.d&&Ct<12)return;Yt.d=1,Ct>qt&&(rt*=qt/Ct,Dt*=qt/Ct),Yt.tx=rt/qt,Yt.ty=-Dt/qt,ut.hidden=!1,ut.lastElementChild.style.transform=`translate(${rt}px,${Dt}px)`,At()}else z.pointerType==="mouse"&&tt.classList.toggle("kot",Y(z))}),tt.addEventListener("pointerdown",z=>{if(z.button)return;let rt=Y(z);if(!Zt.igra){rt&&Zt.gotovo&&K();return}if(tt.setPointerCapture(z.pointerId),Yt){ge=z.pointerId;return}Yt={id:z.pointerId,x:z.clientX,y:z.clientY,tx:0,ty:0,kot:rt},ut.style.left=z.clientX+"px",ut.style.top=z.clientY+"px",ut.lastElementChild.style.transform="",ut.hidden=rt,tt.classList.add("ved")});let vt=z=>{Yt&&Yt.id===z.pointerId&&(Yt.kot&&!Yt.d&&z.type==="pointerup"&&K(),Yt=null,ut.hidden=!0,tt.classList.remove("ved")),ge===z.pointerId&&(ge=!1)};addEventListener("pointerup",vt),addEventListener("pointercancel",vt);let St=Ee("#bystro");St.addEventListener("pointerdown",z=>{q=!0});for(let z of["pointerup","pointercancel","pointerleave","lostpointercapture"])St.addEventListener(z,()=>q=!1);St.addEventListener("keydown",z=>{(z.code==="Space"||z.code==="Enter")&&(z.preventDefault(),q=!0)});for(let z of["keyup","blur"])St.addEventListener(z,()=>q=!1);St.addEventListener("contextmenu",z=>z.preventDefault()),document.querySelectorAll("[data-r]").forEach(z=>z.onclick=()=>{ee(z.dataset.r)}),Ft(),document.body.dataset.r=Zt.rezh,document.addEventListener("visibilitychange",()=>Gt.tish(document.hidden)),Ee("#zvuk").onclick=z=>{let rt=!Gt.on;Gt.vkl(rt),z.currentTarget.setAttribute("aria-pressed",rt)};{let z=[...document.querySelectorAll(".vyp")],rt=Ct=>z.forEach(qt=>{let Kt=qt.lastElementChild;Kt.hidden||(Kt.hidden=!0,qt.firstElementChild.setAttribute("aria-expanded",!1),Ct&&qt.firstElementChild.focus())});for(let Ct of z){let qt=Ct.firstElementChild,Kt=Ct.lastElementChild;qt.onclick=()=>{let $t=Kt.hidden;rt(),Kt.hidden=!$t,qt.setAttribute("aria-expanded",$t),$t&&(Kt.querySelector("[aria-checked=true]")||Kt.querySelector("button")).focus({preventScroll:!0})},Kt.addEventListener("click",$t=>{$t.target.closest("[role=menuitemradio]")&&(rt(),Zt.igra&&tt.focus())}),Kt.addEventListener("keydown",$t=>{let Me=$t.code==="ArrowDown"?1:$t.code==="ArrowUp"?-1:0;if(!Me)return;$t.preventDefault();let Je=[...Kt.querySelectorAll("button")].filter(oe=>!oe.hidden);Je[(Je.indexOf(document.activeElement)+Me+Je.length)%Je.length].focus()})}addEventListener("pointerdown",Ct=>{Ct.target.closest?.(".vyp")||rt()},!0),addEventListener("keydown",Ct=>{Ct.key==="Escape"&&rt(1)});let Dt=()=>document.querySelectorAll("[data-n]").forEach(Ct=>{let qt=Ct.dataset.n===Gt.n;Ct.setAttribute("aria-checked",qt),qt&&(Ee("#vypm>.kn b").textContent=Ct.textContent.trim())});Dt(),document.querySelectorAll("[data-n]").forEach(Ct=>Ct.onclick=()=>{Gt.nastr(Ct.dataset.n),Dt()}),Gt.naTrek=Ct=>{Ee("#trek").textContent=`${Ct[1]}, ${Ct[2]}`,Ee("#trek").hidden=Ee("#sled").hidden=!1},Ee("#sled").onclick=()=>Gt.dalshe(1.2)}addEventListener("click",()=>{Gt.g||(Gt.start(),Zt.igra||(Ot?Gt.myau(k):ft()))},{capture:!0,once:!0}),Ee("#izk").onclick=()=>Mt.showModal(),Ee("#izz").onclick=()=>Mt.close();let Rt=Ee("#nadpis"),te=0,xt=(z,rt=5)=>{Rt.textContent=z,Rt.classList.add("vid"),te=rt},Qt=Jp({kt:w,sc:c,zv:Gt,S:Zt,po:Z,vd:jt,tv:M,is:U,tiho:ci,fraza:(z,rt)=>{Gt.myau(rt),Ee("#myau").textContent=z,Ee("#myau").classList.add("vid"),lt=2.6}}),Ht=0,Pt="top",fe=0,Qe=7,Cn=3.2,xo=[];document.querySelectorAll("#marsh [data-m]").forEach(z=>z.onclick=()=>{Pt=z.dataset.m,document.querySelectorAll("#marsh [data-m]").forEach(rt=>rt.setAttribute("aria-pressed",rt===z))});let Ri=Ee("#mesto"),qn=0,pr=z=>{Ri.firstElementChild.textContent=z.im,Ri.lastElementChild.textContent=z.f,Ri.lastElementChild.hidden=!z.f,Ri.classList.add("vid"),qn=9.5,Qt.mesto(z.im),(z.ish||z).kogda=se.uT.value},Pi=()=>{Ee("#hod").textContent=jt.P&&!jt.kon?`${Math.min(qn>0&&jt.ob?jt.ob:jt.ob+1,jt.vsego)} \u0438\u0437 ${jt.vsego}`:""},Ii=(z,rt)=>{Tn.m&&Tn.vyhod(),Zt.vybor=rt,fe={put:Z.put,t:se.uT.value,tr:Zt.tryukov,si:Zt.siurp},Qt.nachat(),Z.sam=!0,xe=99,Z.tempo=0,z&&z.length?jt.start(z,Z):(jt.stop(),Z.blizh()),Pi(),Z.zast=0},vo=()=>{Qt.dat(20,"\u0437\u0430 \u043C\u0430\u0440\u0448\u0440\u0443\u0442");let z=(Z.put-fe.put)/1e3,rt=Math.max(1,Math.round((se.uT.value-fe.t)/60)),Dt=[[z.toFixed(1).replace(".",","),"\u043A\u0438\u043B\u043E\u043C\u0435\u0442\u0440\u0430"],[rt,$i(rt,"\u043C\u0438\u043D\u0443\u0442\u0430","\u043C\u0438\u043D\u0443\u0442\u044B","\u043C\u0438\u043D\u0443\u0442").replace(/^\d+\s*/,"")],[jt.vsego,$i(jt.vsego,"\u043C\u0435\u0441\u0442\u043E","\u043C\u0435\u0441\u0442\u0430","\u043C\u0435\u0441\u0442").replace(/^\d+\s*/,"")],[Zt.tryukov-fe.tr,$i(Zt.tryukov-fe.tr,"\u0442\u0440\u044E\u043A","\u0442\u0440\u044E\u043A\u0430","\u0442\u0440\u044E\u043A\u043E\u0432").replace(/^\d+\s*/,"")]];Ee("#itt").textContent=(Zt.vybor?`\u041C\u0430\u0440\u0448\u0440\u0443\u0442 \xAB${po[Zt.vybor][0]}\xBB \u043F\u0440\u043E\u0439\u0434\u0435\u043D.`:"\u0422\u0432\u043E\u0439 \u043C\u0430\u0440\u0448\u0440\u0443\u0442 \u043F\u0440\u043E\u0439\u0434\u0435\u043D.")+(Zt.siurp?Zt.siurp<5?` \u0421\u044E\u0440\u043F\u0440\u0438\u0437\u043E\u0432 \u043D\u0430\u0439\u0434\u0435\u043D\u043E: ${Zt.siurp} \u0438\u0437 5.`:" \u0412\u0441\u0435 \u043F\u044F\u0442\u044C \u0441\u044E\u0440\u043F\u0440\u0438\u0437\u043E\u0432 \u043D\u0430\u0439\u0434\u0435\u043D\u044B.":" \u0412 \u0433\u043E\u0440\u043E\u0434\u0435 \u0441\u043F\u0440\u044F\u0442\u0430\u043D\u043E \u043F\u044F\u0442\u044C \u0441\u044E\u0440\u043F\u0440\u0438\u0437\u043E\u0432: \u0437\u0430\u0433\u043B\u044F\u0434\u044B\u0432\u0430\u0439 \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u0443 \u043E\u0442 \u043C\u0430\u0440\u0448\u0440\u0443\u0442\u0430.")+` \u0417\u0430\u0440\u0430\u0431\u043E\u0442\u0430\u043D\u043E ${Qt.zar} ${$i(Qt.zar,"\u0438\u0433\u0440\u043E\u0432\u043E\u0439 \u0440\u0443\u0431\u043B\u044C","\u0438\u0433\u0440\u043E\u0432\u044B\u0445 \u0440\u0443\u0431\u043B\u044F","\u0438\u0433\u0440\u043E\u0432\u044B\u0445 \u0440\u0443\u0431\u043B\u0435\u0439").replace(/^\d+\s*/,"")}.`,Ee("#ciferki").replaceChildren(...Dt.map(([Ct,qt])=>{let Kt=document.createElement("div"),$t=document.createElement("dt"),Me=document.createElement("dd");return $t.textContent=qt,Me.textContent=Ct,Kt.append($t,Me),Kt})),jt.stop(),Pi(),Z.tempo=0,Z.blizh(),Ri.classList.remove("vid"),qn=0,ft(),we.showModal()};Ee("#itz").onclick=()=>we.close(),Ee("#itm").onclick=()=>{we.close(),ae.otkr(Z,jt)},we.addEventListener("close",()=>tt.focus()),Ee("#mini").onclick=Ee("#mar").onclick=()=>ae.otkr(Z,jt),ae.zakryli=()=>tt.focus(),ae.lety=(z,rt)=>z.length===1&&z[0].k?Tn.k_(z[0]):Ii(z,rt);let Tn=new Dh({po:Z,tv:M,vd:jt,ka:ae,S:Zt,cv:tt,tiho:ci,proekt:Mt,hod:Pi,kartochka:pr,igrok:z=>{xe=z?0:99},naPerenos:()=>{Bt=Z.yaw,J=Wt=0,le=!0}});Ee("#poletel").onclick=()=>{if(!Zt.gotovo||Zt.igra)return;Zt.igra=!0,Qe=2,document.body.classList.add("igra"),Gt.start(),tt.focus();let z=po[Pt][1];Ii(z&&z.map(rt=>nn[rt]),Pt)};let Xa=()=>xt("\u0411\u0430\u0440\u0441\u0438\u043A \u043B\u044E\u0431\u0438\u0442, \u043A\u043E\u0433\u0434\u0430 \u0435\u0433\u043E \u0433\u043B\u0430\u0434\u044F\u0442",6),Hs=Ee("#znak"),_o=Ee("#znak span"),mr=Ee("#myau"),Li=Ee("#metka"),qa=0,gr=.6,Ya=z=>{let rt=innerWidth,Dt=innerHeight,Ct=H(),qt=rt<Dt;if(Zt.igra&&Qe>0&&Cn<=-1&&(Qe-=z)<=0&&Xa(),Cn>-1){Cn-=Math.min(z,.05),Hs.classList.toggle("vid",Cn>0),gr+=((Zt.igra&&!qt?.05:.6)-gr)*Math.min(1,z*4);let Me=Ct.x+Ct.r*gr,Je=Ct.y-Ct.r*.26;Hs.style.transform=`translate(${Me.toFixed(1)}px,${Je.toFixed(1)}px)`,_o.style.left=Math.min(4,rt-(Zt.igra&&Dt<560&&!qt?228:16)-_o.offsetWidth-Me).toFixed(0)+"px"}lt>0&&(lt-=z)<=0&&mr.classList.remove("vid"),lt>0&&(mr.style.transform=`translate(${Math.max(8,Math.min(Qt.kray(rt)-mr.offsetWidth-10,Ct.x+Ct.r*.95)).toFixed(1)}px,${(document.body.classList.contains("gard")?Math.max(12,Math.min(Ct.y-84,Ct.y-Ct.r*1.75-54)):Math.max(qt&&te>0?342:Dt<560&&!qt&&(te>0||qn>0)?150:90,Ct.y-84)).toFixed(1)}px)`),qn>0&&(qn-=z)<=0&&(Ri.classList.remove("vid"),Pi());let Kt=Zt.igra&&!document.querySelector("#myau.vid")&&!document.querySelector(".menu:not([hidden])")&&Qe<=0&&qn<=0&&!Tn.m&&jt.P&&!jt.kon&&jt.sled(),$t=!1;if(Kt){let Me=Math.hypot(Kt.x-Z.x,Kt.z-Z.z);if(Me>Kt.r+130){$t=!0;let Je=j(Kt.x,Kt.y+18,Kt.z),oe=Je.x,ie=Je.y;Je.szadi&&(oe=oe<rt/2?rt:0,ie=Dt*.55);let ne=Li.offsetWidth/2+12,rn=qt?330:qn>0||te>0?170:96;ie=wn(ie,rn,Dt-(qt?190:120)),oe=wn(oe,ie<360&&!qt?250+ne:ne,rt-ne),Li.style.transform=`translate(${oe.toFixed(1)}px,${ie.toFixed(1)}px) translate(-50%,-100%)`,(qa-=z)<0&&(qa=.25,Li.textContent=`${Kt.im}, ${Me<950?Math.round(Me/50)*50+" \u043C":(Me/1e3).toFixed(1).replace(".",",")+" \u043A\u043C"}`)}}Li.classList.toggle("vid",$t),Zt.igra&&ae.mini(z,Z,jt)},Ws=Va("#ffc44d"),es=[],Uh=()=>{Zt.siurp++,Qt.dat(15,"\u0441\u044E\u0440\u043F\u0440\u0438\u0437"),Gt.zvon(),xt(`\u0421\u044E\u0440\u043F\u0440\u0438\u0437 ${Zt.siurp} \u0438\u0437 5`,4.5)},yo=(z,rt,Dt,Ct,qt,Kt,$t,Me=0)=>{for(let Je=0;Je<qt;Je++){let oe=Math.random()*6.283,ie=Math.acos(2*Math.random()-1),ne=Kt*(.55+.45*Math.random());U.add(z,rt,Dt,Math.sin(ie)*Math.cos(oe)*ne,Math.cos(ie)*ne+Me,Math.sin(ie)*Math.sin(oe)*ne,Ct,se.uT.value,$t*(.6+.4*Math.random()))}},I=Sf(x,Va("#ffca55"));{let z=ve(new Ie({color:"#ffb52e",metalness:.35,roughness:.32,side:Le}),{key:"flyuger",em:"totalEmissiveRadiance+=diffuseColor.rgb*(.22+.35*uNoch);"});I.traverse(rt=>{rt.isMesh&&(rt.material=z)})}I.scale.setScalar(.17),I.position.set(93,72.75,172),c.add(I),es.push({x:93,y:75,z:172,r:36,shag(z,rt){if(z<0){I.rotation.y=Math.sin(se.uT.value*.4)*.6;return}let Dt=Qi(wn(z/2.5,0,1)),Ct=z*1.1,qt=9+2*Math.sin(z*.7),Kt=Vs(Z.x+Math.cos(Ct)*qt,Z.y+2.2+Math.sin(z*1.7)*1.6,Z.z+Math.sin(Ct)*qt);if(z>46){let Je=Qi(wn((z-46)/4,0,1));Kt.lerp(Vs(93,75.5,172),Je)}let $t=I.position.clone();I.position.lerp(Kt,z<2.5?Dt*.12:.25);let Me=I.position.clone().sub($t);Me.lengthSq()>1e-5&&(I.rotation.y=Math.atan2(-Me.z,Me.x)),z<50&&Math.random()<.8&&U.add($t.x,$t.y,$t.z,Math.random()-.5,-.6,Math.random()-.5,Ws,se.uT.value,1.8)}});let X=Sf(x,Va("#d3122c"));X.position.set(190,-14,-520),X.scale.setScalar(1.7),X.visible=!1,c.add(X),es.push({x:56,y:22,z:-240,r:38,shag(z){if(z<0)return;X.visible=!0;let rt=Qi(wn(z/6,0,1)),Dt=z*.035;X.position.set(190+Math.cos(Dt)*90-90,(se.uLed.value*8-1)*rt-14*(1-rt)+Math.sin(z*.8)*.35,-520+Math.sin(Dt)*-90),X.rotation.set(Math.sin(z*.7)*.02,Dt+Math.PI/2,Math.sin(z*.9)*.025);let Ct=Qi(wn((z-3)/5,0,1));X.userData.par.scale.set(1,.06+.94*Ct,1),z<14&&Math.random()<.7&&U.add(X.position.x+(Math.random()-.5)*50,4+Math.random()*46*rt,X.position.z+(Math.random()-.5)*20,0,1.5,0,Ws,se.uT.value,3)}});{let z=null;for(let ie of n.b){if(!ie[0])continue;let ne=je(ie[4][0]),rn=0,on=0;for(let Ms of ne)rn+=Ms[0],on+=Ms[1];rn/=ne.length,on/=ne.length;let Yn=Math.hypot(rn-250,on-75);if(Yn>150)continue;let Zn=3+ie[1]/10+ie[2]/10,An=0;if(ne.forEach((Ms,Ja)=>{let Mo=ne[(Ja+1)%ne.length];An+=Ms[0]*Mo[1]-Mo[0]*Ms[1]}),An=Math.abs(An)/2,Zn<20||Zn>34||An<300||M.h(rn,on)<12)continue;let Za=Zn-Yn*.06;(!z||Za>z.o)&&(z={x:rn,z:on,h:Zn,o:Za})}z=z||{x:250,z:75,h:30};let rt=new Te,Dt=new Sn,Ct=z.h+.6;rt.position.set(z.x,Ct,z.z),Dt.box("most","#7a4a35",0,-.5,0,15,.6,9);for(let ie of[-7,7])for(let ne of[-4,4])Dt.box("most","#5b3a2a",ie,-4,ne,.4,8,.4),Dt.box("most","#5b3a2a",ie,1.9,ne,.16,4.6,.16);Dt.mesh(x,rt),c.add(rt);let qt=[],Kt=[],$t=[[2.4,.5,.4],[2.2,1.5,.3],[.5,1.7,1.9],[1.9,.6,1.8],[.7,2,.7]],Me=(ie,ne)=>{for(let rn=0;rn<=12;rn++){let on=rn/12;qt.push(z.x+ie[0]+(ne[0]-ie[0])*on,Ct+4.1-Math.sin(on*Math.PI)*.8,z.z+ie[1]+(ne[1]-ie[1])*on),Kt.push(...$t[rn%5])}};Me([-7,-4],[7,-4]),Me([7,-4],[7,4]),Me([7,4],[-7,4]),Me([-7,4],[-7,-4]),Na(c,qt,Kt,330);let Je=[0,1,2,3,4].map(ie=>{let ne=rf(o,hi?3:6);return ne.G.position.set((ie-2)*2.7,-.15,ie%2?1.1:-1),ne.G.rotation.y=Math.PI,ne.G.scale.setScalar(1.15),rt.add(ne.G),ne});rt.userData.k=Je,Zt.krysha=[z.x,Ct,z.z],M.scena=[z.x,z.z,Ct];let oe=M.h;M.h=(ie,ne)=>Math.abs(ie-z.x)<8.5&&Math.abs(ne-z.z)<5.5?Math.max(oe(ie,ne),Ct+3.4):oe(ie,ne),es.push({x:z.x,y:Ct+2,z:z.z,r:48,shag(ie){let ne=se.uT.value,rn=Math.hypot(Z.x-z.x,Z.z-z.z)<420;rt.visible=rn||!0,Je.forEach((on,Yn)=>{if(on.G.visible=rn,!rn)return;let Zn=ie<0?.12:1,An=ne*(ie<0?1.4:7.4)+Yn*(ie<0?1:0);on.G.position.y=-.15+Math.abs(Math.sin(An/2))*.75*Zn,on.G.rotation.z=Math.sin(An/2)*.24*Zn,on.G.rotation.y=Math.PI+(ie>0?Math.floor(ne*.59)%4===3?ne*7.4:Math.sin(An/4+Yn)*.5:0),on.gol.rotation.z=Math.sin(An/2+1)*.3*Zn}),ie>0&&ie<25&&Math.random()<.4&&U.add(z.x+(Math.random()-.5)*14,Ct+4,z.z+(Math.random()-.5)*8,(Math.random()-.5)*3,3,(Math.random()-.5)*3,Va().setHSL(Math.random(),.9,.6),ne,2)}})}es.push({x:-48,y:92,z:547,r:62,shag(z){if(z<0)return;let rt=Qi(wn(z/5,0,1))*(z>80?Qi(wn((95-z)/15,0,1)):1),Dt=wn((V.noch-.2)/.6,0,1);se.uSiy.value=rt*Dt,se.uRad.value=rt*(1-Dt),z<6&&Math.random()<.9&&yo(-48,104,547,Ws,3,14,2.4)}});let st=0;es.push({x:504,y:104,z:-1234,r:62,shag(z,rt){if(!(z<0||z>26)&&(st-=rt,st<0)){st=.38+Math.random()*.5;let Dt=Math.random()*6.283,Ct=70+Math.random()*110,qt=Va().setHSL(Math.random(),.95,.58);yo(504+Math.cos(Dt)*Ct,120+Math.random()*75,-1234+Math.sin(Dt)*Ct,qt.multiplyScalar(V.noch>.5?1.6:2.2),hi?60:ts?130:210,30,2.6,2),Gt.buh()}}}),es.forEach(z=>z.t=-1);let J=0,et=Vs(0,0,0),Et=Vs(0,0,0),Bt=Z.yaw,Tt=9,It=9,Jt=0,le=!0,_e=Wa.get("kadr");_e&&(window.__kadr=_e.split(",").map(Number));let Wt=0,ye=0,sn=z=>{Ht=Zt.igra?Math.min(1,Ht+z/(ci?.01:2.6)):0;let rt=Qi(Ht),Dt=innerWidth<innerHeight,Ct=Re=>1-Math.exp(-Re*z),qt=Bt-Z.yaw;qt=Math.atan2(Math.sin(qt),Math.cos(qt)),Bt=Z.yaw+qt*Math.exp(-3.1*z);let Kt=0,$t=0;if(Zt.igra&&(jt.P||Tn.m)&&!Yt){let Re=Tn.m?Tn.vid():jt.vid(Z);if(Re){let vi=Math.atan2(-(Re.m.x-Z.x),-(Re.m.z-Z.z))-Bt,bs=Math.atan2(Math.sin(vi),Math.cos(vi));Kt=Math.sign(bs)*wn(Math.abs(bs)-(Dt?.17:.3),0,1.75)*Re.w,$t=wn(Math.atan2(Z.y-(Re.m.vv||20)*.5,Math.max(30,Math.hypot(Re.m.x-Z.x,Re.m.z-Z.z)))-.1,0,.34)*Re.w}}J+=(Kt-J)*Ct(1.7),Wt+=($t-Wt)*Ct(1.7),ye+=((Ot&&Ot.n<3?1:0)-ye)*Ct(4);let Me=(Dt?10.5:8.6)+ye*3.4+(Z.v-25)*.05,Je=Bt+J+(1-rt)*(Math.PI-.62),oe=rt*(1-Qt.w*Qt.w*(3-2*Qt.w)),ie=Me*oe+(Dt?8.4:6.2)*(1-oe),ne=(3+Z.pit*-1.6)*oe+(Dt?1.9:1.3)*(1-oe),rn=0,on=ie,Yn=Math.sin(Je),Zn=Math.cos(Je),An=(Re,vi)=>M.bit(Z.x+Yn*Re,Z.y+(ne+vi)*Re/ie-1.2*Math.min(1,Re/6),Z.z+Zn*Re),Za=M.ryad(Z.x,Z.z,16);for(let Re=3;Re<=ie+3;Re+=.6){let vi=Z.x+Yn*Re,bs=Z.z+Zn*Re,$a=Math.max(M.h(vi,bs),M.verh(vi,bs,Za,1.7))+3.1-Z.y;rn=Math.max(rn,$a*Math.min(1,ie/Re)*wn((ie+3-Re)/2.4,0,1)-ne*wn(Re/ie,0,1))}Jt+=(wn(rn,0,5)-Jt)*Ct(rn>Jt?5:1.6);for(let Re=1.5;Re<=ie+.8;Re+=.8)if(An(Re,Jt)){let vi=Re-.8,bs=Re;for(let $a=0;$a<5;$a++){let kh=(vi+bs)/2;An(kh,Jt)?bs=kh:vi=kh}on=Math.max(2.4,vi-.9);break}It+=(Math.min(on,ie)-It)*Ct(on<It?16:3),Tt+=(It-Tt)*Ct(on<Tt?16:4);let Ms=Tt/ie;u.position.set(Z.x+Yn*Tt,Math.max(1.4,Z.y+(ne+Jt)*(.35+.65*Ms)+(1-Ms)*1.2),Z.z+Zn*Tt);let Ja=Dt?0:-1.72*(1-rt)*(1-Qt.w),Mo=Vs(-Math.sin(Z.yaw+J)*4.2*oe+Math.cos(Je)*Ja,-Math.tan(Wt)*(Me+7)*oe+(1.5+Z.pit*5)*oe+(Dt?1.05:1)*(1-oe),-Math.cos(Z.yaw+J)*4.2*oe-Math.sin(Je)*Ja);le&&(Et.copy(Mo),le=!1),Et.lerp(Mo,Zt.igra?Ct(9):1),u.up.set(0,1,0),u.lookAt(Et.x+Z.x,Et.y+Z.y,Et.z+Z.z),u.rotateZ(ci?0:-Z.kr*.07*rt);let Af=(Dt?74:60)+(ci?0:wn((Z.v-28)/30,0,1)*11);if(Math.abs(u.fov-Af)>.05&&(u.fov+=(Af-u.fov)*Ct(3),u.updateProjectionMatrix()),_e){let Re=window.__kadr||[0,60,0,1,60,0];u.position.set(Re[0],Re[1],Re[2]),u.lookAt(Re[3],Re[4],Re[5])}},Ve=0,Ge=0,_n=0,Vt=0,pn=Vs(0,0,0),De=z=>{se.uT.value+=z;let rt=se.uT.value,Dt=ci?.3:1;fe&&(fe.t+=z),g.rotation.x*=.93,g.rotation.z*=.93,T.position.y=Math.sin(rt*1.5)*.09*Dt,T.rotation.z=Math.sin(rt*1.1)*.025*Dt,gt(z),w.gol.rotation.y*=.9,w.gol.rotation.x*=.9,w.gol.rotation.z=Math.sin(rt*.9)*.05;let Ct=Gt.energia(z);se.uMuz.value=ci?0:Ct,U.upd()},ns=z=>{se.uT.value+=z;let rt=se.uT.value;xe+=z;let Dt=0,Ct=0,qt=!1;Zt.igra&&(Yt&&Yt.d?(Dt=Yt.tx,Ct=Yt.ty,xe=0):(Nt.l||Nt.p||Nt.v||Nt.n)&&(Dt=(Nt.p?1:0)-(Nt.l?1:0),Ct=(Nt.v?1:0)-(Nt.n?1:0),xe=0),qt=!!(Nt.b||q||ge!==!1)),Zt.igra&&Tn.shag(z,xe===0);let Kt=jt.P&&!jt.kon;if(Zt.igra&&!Z.sam&&xe>(Kt?2.5:11)&&(Kt||Z.blizh(),Z.sam=!0),Z.sam&&Zt.igra&&(Tn.m?[Dt,Ct]=Tn.avto(qt):Kt?[Dt,Ct]=jt.avto(Z,qt):(Z.tempo=0,[Dt,Ct]=Z.avto())),Zt.igra){if(!Tn.m){let oe=jt.shag(z,Z);oe>=0&&(xo.push(jt.M[oe].im),oe===jt.vsego-1&&(Pi.k=1),Pi());let ie=jt.P&&jt.podlet(z,Z);if(ie&&(pr(ie),Pi()),jt.P&&jt.kon&&jt.ob>=jt.vsego&&qn<4&&vo(),!jt.P&&qn<=0&&(Vt+=z)>.4){Vt=0;for(let ne of Object.values(nn))if(Math.hypot(ne.x-Z.x,ne.z-Z.z)<ne.r+70&&!(rt-ne.kogda<60)){pr(ne);break}}}Math.hypot(Z.x-D.target.position.x,Z.z-D.target.position.z)>(ts||hi?600:480)&&!nt&&(D.target.position.set(Z.x-Math.sin(Z.yaw)*250,0,Z.z-Math.cos(Z.yaw)*250),D.position.copy(V.sol).multiplyScalar(2200).add(D.target.position),a.shadowMap.needsUpdate=!0)}Zt.sam=Z.sam,Zt.igra?Z.shag(z,Dt,Ct,qt):Z.visit(rt,ci?0:1),g.position.set(Z.x,Z.y,Z.z),g.rotation.set(Z.pit*.75,Z.yaw,-Z.kr*.5);let $t=ci?.3:1;T.position.y=Math.sin(rt*1.5)*.09*$t,T.rotation.z=Math.sin(rt*1.1)*.025*$t+Math.sin(rt*17)*.022*Z.udar*$t,gt(z),_n=Zt.igra?(rt%13>10.2?Math.sin((rt%13-10.2)/2.8*Math.PI)*1.15:0)-Z.kr*.35:Math.sin(rt*.5)*.18-.55,w.gol.rotation.y+=(_n-w.gol.rotation.y)*(1-Math.exp(-5*z)),w.gol.rotation.z=Math.sin(rt*.9)*.05,w.gol.rotation.x=-Z.pit*.3+Math.sin(rt*.7)*.03;let Me=Gt.energia(z);for(se.uMuz.value=ci?0:Me,Ve+=z*(ci?8:(26+Z.v*.9)*(1+.5*Me));Ve>1;)Ve--,pn.set((Math.random()-.5)*3.2,-.05,2.5+Math.random()*.6).applyEuler(g.rotation).add(g.position),U.add(pn.x,pn.y,pn.z,(Math.random()-.5)*.8,(-.35-Math.random()*.5)*(1+.7*se.uMuz.value),(Math.random()-.5)*.8,Ws,rt,1.2+Math.random()*1.8);Ge+=z;let Je=Ge>.16;Je&&(Ge=0);for(let oe of es){if(oe.t<0&&Zt.igra){let ie=Math.hypot(Z.x-oe.x,Z.y-oe.y,Z.z-oe.z);if(ie<oe.r&&Ht>.9)oe.t=0,Uh();else if(Je&&ie<900){let ne=Math.random()*6.28;U.add(oe.x+Math.cos(ne)*7,oe.y+Math.random()*9-2,oe.z+Math.sin(ne)*7,-Math.cos(ne),2.5,-Math.sin(ne),Ws,rt,2.6)}}oe.t>=0&&(oe.t+=z),oe.shag(oe.t,z)}_.hod(rt,u.position.x,u.position.z);for(let oe of y){let ie=oe.L||(oe.L=oe.c.getLength()),ne=(oe.f+rt*oe.v/ie)%2,rn=ne>1?2-ne:ne,on=oe.c.getPointAt(rn),Yn=oe.c.getTangentAt(rn);ne>1&&Yn.negate(),oe.g.position.set(on.x,.1+Math.sin(rt*1.3+oe.f*9)*.08,on.z);let An=Math.atan2(-Yn.z,Yn.x)-oe.g.rotation.y;An=Math.atan2(Math.sin(An),Math.cos(An)),oe.g.rotation.y+=An*Math.min(1,z*1.2)}nt&&(dt=Math.min(1,dt+z/(ci?.05:2.6)),dt>.5&&!W&&(W=1,c.environment=it[Zt.rezh],a.shadowMap.needsUpdate=!0),pt(Lm($,nt,Qi(dt))),dt>=1&&(pt(xs[Zt.rezh]),nt=null,a.shadowMap.needsUpdate=!0)),U.upd(),Gt.veter(wn((Z.v-10)/50,0,1),0),te>0&&!(qn>0&&innerHeight<560&&innerWidth>innerHeight)&&(te-=z)<=0&&Rt.classList.remove("vid")},mn=0,ys=0,ui=performance.now(),Ni=0,Ce=0,fn=0,kn=!1,qe=z=>{if(requestAnimationFrame(qe),document.hidden){ui=performance.now();return}let rt=z||performance.now(),Dt=Math.max(0,(rt-ui)/1e3);if(ui=rt,kn&&(kn=!1,yt()),(ae.otkryta||we.open||Mt.open||Tn.otkryt)&&!_e)return;let Ct=Math.min(Dt,hi?1:.12);if(Qt.open&&Zt.igra?De(Ct):ns(Ct),Qt.shag(Ct,se.uT.value),g.rotation.y=Z.yaw+Qt.ugol(Ht),sn(Ct),Qt.kadr(u,innerWidth,innerHeight),N(Ct),u.updateMatrixWorld(),Ya(Ct),!(_e&&mn===window.__kadr&&++ys>2)&&(_e&&mn!==window.__kadr&&(mn=window.__kadr,ys=0),!(window.__redko&&!window.__risui)&&(window.__risui=0,a.info.reset(),mt.render(),fn++,_e&&ys===2&&(window.__snimok=[window.__kadr,a.domElement.toDataURL("image/jpeg",.88)]),!qm&&!hi&&Dt<.5&&(Ce+=Dt,++Ni===50)))){let qt=Ce/50;Ce=Ni=0,qt>.027&&ct>.75?(ct=Math.max(.75,ct*.84),kn=!0):qt>.03&&at.enabled?at.enabled=!1:qt>.033&&_.pryat()}};Ki.aa===0&&(at.enabled=!0),pt(xs[Zt.rezh]),window.__igra={ob:Tn,gd:Qt,sc:c,R:a,po:Z,kat:y,tv:M,zv:Gt,vd:jt,ka:ae,tryuk:K,cam:u,pokaz:xo,MAR:po,MESTA:nn,get tk(){return Ot},get s(){return{bk:q,x:Z.x,y:Z.y,z:Z.z,yaw:Z.yaw,v:Z.v,sam:Z.sam,udar:Z.udar,put:Z.put,h:M.h(Z.x,Z.z),bit:Z.y<M.h(Z.x,Z.z)||!!M.most(Z.x,Z.y,Z.z,0),siurp:Zt.siurp,rezh:Zt.rezh,igra:Zt.igra,kadrov:fn,t:se.uT.value,krysha:Zt.krysha,tri:a.info.render.triangles,vyz:a.info.render.calls}}},go(1),qe(),Zt.gotovo=!0,document.body.classList.add("gotovo"),Ee("#poletel").disabled=!1}Ly().catch(i=>{console.error(i),Ee("#oshibka").hidden=!1,Ee("#polosa").hidden=!0})});export default Ny();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
