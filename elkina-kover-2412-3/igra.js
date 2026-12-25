var Be=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var Om=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function Bm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Vm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ir(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bd(){let i=Ir("canvas");return i.style.display="block",i}function Iu(...i){let t="THREE."+i.shift();Lr?Lr("log",t,...i):console.log(t,...i)}function Gd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ce(...i){i=Gd(i);let t="THREE."+i.shift();if(Lr)Lr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function he(...i){i=Gd(i);let t="THREE."+i.shift();if(Lr)Lr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ki(...i){let t=i.join(" ");t in yf||(yf[t]=!0,ce(...i))}function Vd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Zr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[t&255]+An[t>>8&255]+"-"+An[t>>16&15|64]+An[t>>24&255]+"-"+An[e&63|128]+An[e>>8&255]+"-"+An[e>>16&255]+An[e>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function Se(i,t,e){return Math.max(t,Math.min(e,i))}function Hm(i,t){return(i%t+t)%t}function Ph(i,t,e){return(1-e)*i+e*t}function Zc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Lu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Lu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Xm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Lu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function qm(){let i={enabled:!0,workingColorSpace:Ro,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ke&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ke&&(s.r=Cr(s.r),s.g=Cr(s.g),s.b=Cr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ei?Po:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ro]:{primaries:t,whitePoint:n,transfer:Po,toXYZ:bf,fromXYZ:Sf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:t,whitePoint:n,transfer:ke,toXYZ:bf,fromXYZ:Sf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),i}function ss(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Nh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ce("Texture: Unable to serialize Texture."),{})}function zh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function qh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ws.fromArray(i,r);let l=s.x*Math.abs(Ws.x)+s.y*Math.abs(Ws.y)+s.z*Math.abs(Ws.z),a=t.dot(Ws),c=e.dot(Ws),u=n.dot(Ws);if(Math.max(-Math.max(a,c,u),Math.min(a,c,u))>l)return!1}return!0}function c0(i,t,e,n,s,r,o,l){let a;if(t.side===wn?a=n.intersectTriangle(o,r,s,!0,l):a=n.intersectTriangle(s,r,o,t.side===Cs,l),a===null)return null;ll.copy(l),ll.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ll);return c<e.near||c>e.far?null:{distance:c,point:ll.clone(),object:i}}function cl(i,t,e,n,s,r,o,l,a,c){i.getVertexAttribute("position",l,el),i.getVertexAttribute("position",a,nl),i.getVertexAttribute("position",c,il);let u=c0(i,t,e,n,el,nl,il,kf);if(u){let h=new B;No.getBarycoord(kf,el,nl,il,h),s&&(i.getVertexAttribute("uv",l,sl),i.getVertexAttribute("uv",a,rl),i.getVertexAttribute("uv",c,ol),u.uv=new ht().addScaledVector(sl,h.x).addScaledVector(rl,h.y).addScaledVector(ol,h.z)),r&&(i.getVertexAttribute("uv1",l,sl),i.getVertexAttribute("uv1",a,rl),i.getVertexAttribute("uv1",c,ol),u.uv1=new ht().addScaledVector(sl,h.x).addScaledVector(rl,h.y).addScaledVector(ol,h.z)),o&&(i.getVertexAttribute("normal",l,Df),i.getVertexAttribute("normal",a,Uf),i.getVertexAttribute("normal",c,Ff),u.normal=new B().addScaledVector(Df,h.x).addScaledVector(Uf,h.y).addScaledVector(Ff,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:l,b:a,c,normal:new B,materialIndex:0};No.getNormal(el,nl,il,d.normal),u.face=d,u.barycoord=h}return u}function dl(i,t,e,n,s,r,o){let l=i.geometry.attributes.position;if(Bl.fromBufferAttribute(l,s),Gl.fromBufferAttribute(l,r),e.distanceSqToSegment(Bl,Gl,Qh,Vf)>n)return;Qh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Qh);if(!(c<t.near||c>t.far))return{distance:c,point:Vf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}function qf(i,t,e,n,s,r,o){let l=au.distanceSqToPoint(i);if(l<e){let a=new B;au.closestPointToPoint(i,a),a.applyMatrix4(n);let c=s.ray.origin.distanceTo(a);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:a,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}function Nu(){let i=0,t=0,e=0,n=0;function s(r,o,l,a){i=r,t=l,e=-3*r+3*o-2*l-a,n=2*r-2*o+l+a}return{initCatmullRom:function(r,o,l,a,c){s(o,l,c*(l-r),c*(a-o))},initNonuniformCatmullRom:function(r,o,l,a,c,u,h){let d=(o-r)/c-(l-r)/(c+u)+(l-o)/u,f=(l-o)/u-(a-o)/(u+h)+(a-l)/h;d*=u,f*=u,s(o,l,d,f)},calc:function(r){let o=r*r,l=o*r;return i+t*r+e*o+n*l}}}function Jf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,l=i*i,a=i*l;return(2*e-2*n+r+o)*a+(-3*e+3*n-2*r-o)*l+r*i+e}function f0(i,t){let e=1-i;return e*e*t}function d0(i,t){return 2*(1-i)*i*t}function p0(i,t){return i*i*t}function Ao(i,t,e,n){return f0(i,t)+d0(i,e)+p0(i,n)}function m0(i,t){let e=1-i;return e*e*e*t}function g0(i,t){let e=1-i;return 3*e*e*i*t}function x0(i,t){return 3*(1-i)*i*i*t}function v0(i,t){return i*i*i*t}function Eo(i,t,e,n,s){return m0(i,t)+g0(i,e)+x0(i,n)+v0(i,s)}function _0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Xd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let l,a,c;if(n&&(r=T0(i,t,r,e)),i.length>80*e){l=i[0],a=i[1];let u=l,h=a;for(let d=e;d<s;d+=e){let f=i[d],x=i[d+1];f<l&&(l=f),x<a&&(a=x),f>u&&(u=f),x>h&&(h=x)}c=Math.max(u-l,h-a),c=c!==0?32767/c:0}return qo(r,o,e,l,a,c,0),o}function Xd(i,t,e,n,s){let r;if(s===U0(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=$f(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=$f(o/n|0,i[o],i[o+1],r);return r&&Gr(r,r.next)&&(Zo(r),r=r.next),r}function Zs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Gr(e,e.next)||rn(e.prev,e,e.next)===0)){if(Zo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function qo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&R0(i,n,s,r);let l=i;for(;i.prev!==i.next;){let a=i.prev,c=i.next;if(r?M0(i,n,s,r):y0(i)){t.push(a.i,i.i,c.i),Zo(i),i=c.next,l=c.next;continue}if(i=c,i===l){o?o===1?(i=b0(Zs(i),t),qo(i,t,e,n,s,r,2)):o===2&&S0(i,t,e,n,s,r):qo(Zs(i),t,e,n,s,r,1);break}}}function y0(i){let t=i.prev,e=i,n=i.next;if(rn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,l=t.y,a=e.y,c=n.y,u=Math.min(s,r,o),h=Math.min(l,a,c),d=Math.max(s,r,o),f=Math.max(l,a,c),x=n.next;for(;x!==t;){if(x.x>=u&&x.x<=d&&x.y>=h&&x.y<=f&&wo(s,l,r,a,o,c,x.x,x.y)&&rn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function M0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(rn(s,r,o)>=0)return!1;let l=s.x,a=r.x,c=o.x,u=s.y,h=r.y,d=o.y,f=Math.min(l,a,c),x=Math.min(u,h,d),S=Math.max(l,a,c),p=Math.max(u,h,d),m=lu(f,x,t,e,n),M=lu(S,p,t,e,n),b=i.prevZ,_=i.nextZ;for(;b&&b.z>=m&&_&&_.z<=M;){if(b.x>=f&&b.x<=S&&b.y>=x&&b.y<=p&&b!==s&&b!==o&&wo(l,u,a,h,c,d,b.x,b.y)&&rn(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=f&&_.x<=S&&_.y>=x&&_.y<=p&&_!==s&&_!==o&&wo(l,u,a,h,c,d,_.x,_.y)&&rn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=m;){if(b.x>=f&&b.x<=S&&b.y>=x&&b.y<=p&&b!==s&&b!==o&&wo(l,u,a,h,c,d,b.x,b.y)&&rn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=M;){if(_.x>=f&&_.x<=S&&_.y>=x&&_.y<=p&&_!==s&&_!==o&&wo(l,u,a,h,c,d,_.x,_.y)&&rn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function b0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Gr(n,s)&&Yd(n,e,e.next,s)&&Yo(n,s)&&Yo(s,n)&&(t.push(n.i,e.i,s.i),Zo(e),Zo(e.next),e=i=s),e=e.next}while(e!==i);return Zs(e)}function S0(i,t,e,n,s,r){let o=i;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&L0(o,l)){let a=Zd(o,l);o=Zs(o,o.next),a=Zs(a,a.next),qo(o,t,e,n,s,r,0),qo(a,t,e,n,s,r,0);return}l=l.next}o=o.next}while(o!==i)}function T0(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let l=t[r]*n,a=r<o-1?t[r+1]*n:i.length,c=Xd(i,l,a,n,!1);c===c.next&&(c.steiner=!0),s.push(I0(c))}s.sort(w0);for(let r=0;r<s.length;r++)e=A0(s[r],e);return e}function w0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function A0(i,t){let e=E0(i,t);if(!e)return t;let n=Zd(e,i);return Zs(n,n.next),Zs(e,e.next)}function E0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Gr(i,e))return e;do{if(Gr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let l=o,a=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=a&&n!==e.x&&qd(s<c?n:r,s,a,c,s<c?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);Yo(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&C0(o,e)))&&(o=e,u=h)}e=e.next}while(e!==l);return o}function C0(i,t){return rn(i.prev,i,t.prev)<0&&rn(t.next,i,i.next)<0}function R0(i,t,e,n){let s=i;do s.z===0&&(s.z=lu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,P0(s)}function P0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,l=0;for(let c=0;c<e&&(l++,o=o.nextZ,!!o);c++);let a=e;for(;l>0||a>0&&o;)l!==0&&(a===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,l--):(s=o,o=o.nextZ,a--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function lu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function I0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function qd(i,t,e,n,s,r,o,l){return(s-o)*(t-l)>=(i-o)*(r-l)&&(i-o)*(n-l)>=(e-o)*(t-l)&&(e-o)*(r-l)>=(s-o)*(n-l)}function wo(i,t,e,n,s,r,o,l){return!(i===o&&t===l)&&qd(i,t,e,n,s,r,o,l)}function L0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!N0(i,t)&&(Yo(i,t)&&Yo(t,i)&&D0(i,t)&&(rn(i.prev,i,t.prev)||rn(i,t.prev,t))||Gr(i,t)&&rn(i.prev,i,i.next)>0&&rn(t.prev,t,t.next)>0)}function rn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Gr(i,t){return i.x===t.x&&i.y===t.y}function Yd(i,t,e,n){let s=xl(rn(i,t,e)),r=xl(rn(i,t,n)),o=xl(rn(e,n,i)),l=xl(rn(e,n,t));return!!(s!==r&&o!==l||s===0&&gl(i,e,t)||r===0&&gl(i,n,t)||o===0&&gl(e,i,n)||l===0&&gl(e,t,n))}function gl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function xl(i){return i>0?1:i<0?-1:0}function N0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Yd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Yo(i,t){return rn(i.prev,i,i.next)<0?rn(i,t,i.next)>=0&&rn(i,i.prev,t)>=0:rn(i,t,i.prev)<0||rn(i,i.next,t)<0}function D0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Zd(i,t){let e=cu(i.i,i.x,i.y),n=cu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function $f(i,t,e,n){let s=cu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Zo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function cu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function U0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}function jf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Qf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function k0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function z0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}function ir(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Kf(s))s.isRenderTargetTexture?(ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Kf(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ln(i){let t={};for(let e=0;e<i.length;e++){let n=ir(i[e]);for(let s in n)t[s]=n[s]}return t}function Kf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function O0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Du(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}function Tr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function vl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Jd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function V0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function H0(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let l=Jd(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let a=V0(r,t,e,n,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}function td(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ed(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function nd(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}function W0(){this._document.hidden===!1&&this.reset()}function ku(i,t,e,n){let s=K0(n);switch(e){case wu:return i*t;case pc:return i*t/s.components*s.byteLength;case mc:return i*t/s.components*s.byteLength;case Ps:return i*t*2/s.components*s.byteLength;case gc:return i*t*2/s.components*s.byteLength;case Au:return i*t*3/s.components*s.byteLength;case Ei:return i*t*4/s.components*s.byteLength;case xc:return i*t*4/s.components*s.byteLength;case ua:case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case da:case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _c:case Mc:return Math.max(i,16)*Math.max(t,8)/4;case vc:case yc:return Math.max(i,8)*Math.max(t,8)/2;case bc:case Sc:case wc:case Ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tc:case ma:case Ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Nc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case kc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case zc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Bc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Gc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Vc:case Hc:case Wc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Xc:case qc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ga:case Yc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function K0(i){switch(i){case Bn:case Mu:return{byteLength:1,components:1};case Yr:case bu:case fn:return{byteLength:2,components:1};case fc:case dc:return{byteLength:2,components:4};case Ai:case uc:case kn:return{byteLength:4,components:1};case Su:case Tu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var ad,pu,ld,Qs,cd,Xr,Cs,wn,Ne,cs,qr,ti,mu,gu,hd,Ks,ud,fd,dd,pd,md,gd,xd,vd,xu,vu,_d,yd,Md,bd,Sd,Td,wd,Ad,Ed,wl,Al,El,Rr,Cl,Rl,Pl,Il,cc,Cd,Rd,Wi,ia,sa,ra,tr,oa,aa,la,_u,hs,Rs,ca,ha,Ll,Fi,Nl,on,hc,yu,Un,Pd,er,Bn,Mu,bu,Yr,uc,Ai,kn,fn,fc,dc,nr,Su,Tu,wu,Au,Ei,zi,Xi,pc,mc,Ps,gc,xc,ua,fa,da,pa,vc,_c,yc,Mc,bc,Sc,Tc,wc,Ac,ma,Ec,Cc,Rc,Pc,Ic,Lc,Nc,Dc,Uc,Fc,kc,zc,Oc,Bc,Gc,Vc,Hc,Wc,Xc,qc,ga,Yc,Co,Dl,bl,iu,su,ru,ou,Id,xa,Ld,ei,xn,Ro,Po,ke,Sl,Nd,Dd,Ud,Fd,Eu,kd,zd,Cu,Ru,Od,va,Pu,hi,Pr,Gm,yf,Lr,Hd,Oi,An,Rh,Ul,ht,qe,B,Ih,Mf,me,Lh,bf,Sf,Ae,dr,Fl,Ym,Nr,Zm,Dh,Cn,Ve,kl,an,Io,zl,de,pr,_i,Jm,$m,_s,Wa,Yn,Tf,wf,cn,Lo,jm,Af,mr,Ki,Xa,vo,Qm,Km,Ef,Cf,Rf,Pf,t0,gr,Uh,Fh,kh,Rn,Te,e0,Dr,Wd,yi,Vs,Ut,En,Ur,Mi,ts,Oh,es,xr,vr,If,Bh,Gh,Vh,Hh,Wh,Xh,No,Bi,ns,bi,qa,_r,yr,Mr,ys,Ms,Hs,_o,Ya,Za,Ws,n0,pn,Ja,i0,mn,Fr,kr,zt,s0,yo,Yh,Gi,r0,ci,Zh,br,Zn,Mo,Di,$a,ja,pe,Jh,o0,a0,Jn,l0,Si,is,$h,Qa,Ka,zr,$n,Lf,Xs,tl,Nf,el,nl,il,Df,Uf,Ff,sl,rl,ol,jh,al,kf,ll,Xt,Do,rs,Sr,zf,hl,Of,h0,bo,So,jn,qs,u0,ul,Ss,Bf,Ol,Or,Bl,Gl,Gf,To,fl,Qh,Vf,Vl,Hf,Wf,Uo,Hl,Xf,au,pl,ml,Ti,Fo,os,as,ko,zo,Pn,Ys,ue,Vi,Oo,Qn,Br,Wl,Yf,Zf,Kh,tu,eu,wi,Bo,Xl,Go,ql,Vo,Ho,Wo,Yl,Zl,Xo,ze,hu,ui,tn,F0,fi,ls,Js,Fn,Jo,Hi,Ue,Pe,Ts,Ci,B0,G0,Fe,Vr,Le,In,Jl,$l,ws,jl,Ql,Kl,tc,Kn,As,ec,nc,ic,$o,Es,sc,Tl,rc,$d,Hr,wr,oc,jo,Qo,Ko,nu,id,sd,ac,_l,yl,Ui,ta,bs,rd,od,Dn,$s,uu,ea,js,Ar,Er,Wr,lc,na,Uu,X0,Fu,q0,Y0,Z0,J0,$0,j0,Q0,Ml,fu,Ke,Ty,du,zu=Be(()=>{ad=0,pu=1,ld=2,Qs=1,cd=2,Xr=3,Cs=0,wn=1,Ne=2,cs=0,qr=1,ti=2,mu=3,gu=4,hd=5,Ks=100,ud=101,fd=102,dd=103,pd=104,md=200,gd=201,xd=202,vd=203,xu=204,vu=205,_d=206,yd=207,Md=208,bd=209,Sd=210,Td=211,wd=212,Ad=213,Ed=214,wl=0,Al=1,El=2,Rr=3,Cl=4,Rl=5,Pl=6,Il=7,cc=0,Cd=1,Rd=2,Wi=0,ia=1,sa=2,ra=3,tr=4,oa=5,aa=6,la=7,_u=300,hs=301,Rs=302,ca=303,ha=304,Ll=1e3,Fi=1001,Nl=1002,on=1003,hc=1004,yu=1005,Un=1006,Pd=1007,er=1008,Bn=1009,Mu=1010,bu=1011,Yr=1012,uc=1013,Ai=1014,kn=1015,fn=1016,fc=1017,dc=1018,nr=1020,Su=35902,Tu=35899,wu=1021,Au=1022,Ei=1023,zi=1026,Xi=1027,pc=1028,mc=1029,Ps=1030,gc=1031,xc=1033,ua=33776,fa=33777,da=33778,pa=33779,vc=35840,_c=35841,yc=35842,Mc=35843,bc=36196,Sc=37492,Tc=37496,wc=37488,Ac=37489,ma=37490,Ec=37491,Cc=37808,Rc=37809,Pc=37810,Ic=37811,Lc=37812,Nc=37813,Dc=37814,Uc=37815,Fc=37816,kc=37817,zc=37818,Oc=37819,Bc=37820,Gc=37821,Vc=36492,Hc=36494,Wc=36495,Xc=36283,qc=36284,ga=36285,Yc=36286,Co=2300,Dl=2301,bl=2302,iu=2303,su=2400,ru=2401,ou=2402,Id=3200,xa=0,Ld=1,ei="",xn="srgb",Ro="srgb-linear",Po="linear",ke="srgb",Sl=7680,Nd=519,Dd=512,Ud=513,Fd=514,Eu=515,kd=516,zd=517,Cu=518,Ru=519,Od=35044,va=35048,Pu="300 es",hi=2e3,Pr=2001;Gm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Gm.Float16Array=Float16Array);yf={},Lr=null;Hd={[wl]:wl,[El]:Pl,[Cl]:Cl,[Rr]:Rl,[Al]:Al,[Pl]:El,[Il]:Il,[Rl]:Rr},Oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Rh=Math.PI/180,Ul=180/Math.PI;ht=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,l){let a=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],x=r[o+2],S=r[o+3];if(h!==S||a!==d||c!==f||u!==x){let p=a*d+c*f+u*x+h*S;p<0&&(d=-d,f=-f,x=-x,S=-S,p=-p);let m=1-l;if(p<.9995){let M=Math.acos(p),b=Math.sin(M);m=Math.sin(m*M)/b,l=Math.sin(l*M)/b,a=a*m+d*l,c=c*m+f*l,u=u*m+x*l,h=h*m+S*l}else{a=a*m+d*l,c=c*m+f*l,u=u*m+x*l,h=h*m+S*l;let M=1/Math.sqrt(a*a+c*c+u*u+h*h);a*=M,c*=M,u*=M,h*=M}}t[e]=a,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let l=n[s],a=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],x=r[o+3];return t[e]=l*x+u*h+a*f-c*d,t[e+1]=a*x+u*d+c*h-l*f,t[e+2]=c*x+u*f+l*d-a*h,t[e+3]=u*x-l*h-a*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,l=Math.cos,a=Math.sin,c=l(n/2),u=l(s/2),h=l(r/2),d=a(n/2),f=a(s/2),x=a(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*x,this._y=c*f*h-d*u*x,this._z=c*u*x+d*f*h,this._w=c*u*h-d*f*x;break;case"YXZ":this._x=d*u*h+c*f*x,this._y=c*f*h-d*u*x,this._z=c*u*x-d*f*h,this._w=c*u*h+d*f*x;break;case"ZXY":this._x=d*u*h-c*f*x,this._y=c*f*h+d*u*x,this._z=c*u*x+d*f*h,this._w=c*u*h-d*f*x;break;case"ZYX":this._x=d*u*h-c*f*x,this._y=c*f*h+d*u*x,this._z=c*u*x-d*f*h,this._w=c*u*h+d*f*x;break;case"YZX":this._x=d*u*h+c*f*x,this._y=c*f*h+d*u*x,this._z=c*u*x-d*f*h,this._w=c*u*h-d*f*x;break;case"XZY":this._x=d*u*h-c*f*x,this._y=c*f*h-d*u*x,this._z=c*u*x+d*f*h,this._w=c*u*h+d*f*x;break;default:ce("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],l=e[5],a=e[9],c=e[2],u=e[6],h=e[10],d=n+l+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-a)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>l&&n>h){let f=2*Math.sqrt(1+n-l-h);this._w=(u-a)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(l>h){let f=2*Math.sqrt(1+l-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(a+u)/f}else{let f=2*Math.sqrt(1+h-n-l);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(a+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=e._x,a=e._y,c=e._z,u=e._w;return this._x=n*u+o*l+s*c-r*a,this._y=s*u+o*a+r*l-n*c,this._z=r*u+o*c+n*a-s*l,this._w=o*u-n*l-s*a-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let a=1-e;if(l<.9995){let c=Math.acos(l),u=Math.sin(c);a=Math.sin(a*c)/u,e=Math.sin(e*c)/u,this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this._onChangeCallback()}else this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,l=t.z,a=t.w,c=2*(o*s-l*n),u=2*(l*e-r*s),h=2*(r*n-o*e);return this.x=e+a*c+o*h-l*u,this.y=n+a*u+l*c-r*h,this.z=s+a*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,l=e.y,a=e.z;return this.x=s*a-r*l,this.y=r*o-n*a,this.z=n*l-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ih.copy(this).projectOnVector(t),this.sub(Ih)}reflect(t){return this.sub(Ih.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ih=new B,Mf=new qe,me=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,l,a,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c)}set(t,e,n,s,r,o,l,a,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=l,u[3]=e,u[4]=r,u[5]=a,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[3],a=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],x=n[8],S=s[0],p=s[3],m=s[6],M=s[1],b=s[4],_=s[7],y=s[2],v=s[5],g=s[8];return r[0]=o*S+l*M+a*y,r[3]=o*p+l*b+a*v,r[6]=o*m+l*_+a*g,r[1]=c*S+u*M+h*y,r[4]=c*p+u*b+h*v,r[7]=c*m+u*_+h*g,r[2]=d*S+f*M+x*y,r[5]=d*p+f*b+x*v,r[8]=d*m+f*_+x*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],u=t[8];return e*o*u-e*l*c-n*r*u+n*l*a+s*r*c-s*o*a}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],u=t[8],h=u*o-l*c,d=l*a-u*r,f=c*r-o*a,x=e*h+n*d+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/x;return t[0]=h*S,t[1]=(s*c-u*n)*S,t[2]=(l*n-s*o)*S,t[3]=d*S,t[4]=(u*e-s*a)*S,t[5]=(s*r-l*e)*S,t[6]=f*S,t[7]=(n*a-c*e)*S,t[8]=(o*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(n*a,n*c,-n*(a*o+c*l)+o+t,-s*c,s*a,-s*(-c*o+a*l)+l+e,0,0,1),this}scale(t,e){return ki("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Lh.makeScale(t,e)),this}rotate(t){return ki("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Lh.makeRotation(-t)),this}translate(t,e){return ki("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Lh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Lh=new me,bf=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sf=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ae=qm();Fl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{dr===void 0&&(dr=Ir("canvas")),dr.width=t.width,dr.height=t.height;let s=dr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=dr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ir("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ss(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ss(e[n]/255)*255):e[n]=ss(e[n]);return{data:e,width:t.width,height:t.height}}else return ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ym=0,Nr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=Zr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(Nh(s[o].image)):r.push(Nh(s[o]))}else r=Nh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};Zm=0,Dh=new B,Cn=class i extends Oi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Fi,s=Fi,r=Un,o=er,l=Ei,a=Bn,c=i.DEFAULT_ANISOTROPY,u=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=Zr(),this.name="",this.source=new Nr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dh).x}get height(){return this.source.getSize(Dh).y}get depth(){return this.source.getSize(Dh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ce(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_u)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ll:t.x=t.x-Math.floor(t.x);break;case Fi:t.x=t.x<0?0:1;break;case Nl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ll:t.y=t.y-Math.floor(t.y);break;case Fi:t.y=t.y<0?0:1;break;case Nl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=_u;Cn.DEFAULT_ANISOTROPY=1;Ve=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Se(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,a=t.elements,c=a[0],u=a[4],h=a[8],d=a[1],f=a[5],x=a[9],S=a[2],p=a[6],m=a[10];if(Math.abs(u-d)<.01&&Math.abs(h-S)<.01&&Math.abs(x-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+S)<.1&&Math.abs(x+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,_=(f+1)/2,y=(m+1)/2,v=(u+d)/4,g=(h+S)/4,T=(x+p)/4;return b>_&&b>y?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=v/n,r=g/n):_>y?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=v/s,r=T/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=g/r,s=T/r),this.set(n,s,r,e),this}let M=Math.sqrt((p-x)*(p-x)+(h-S)*(h-S)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(p-x)/M,this.y=(h-S)/M,this.z=(d-u)/M,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this.w=Se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this.w=Se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kl=class extends Oi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Cn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],a=l.images?l.images[0]:l.image;a.width=t,a.height=e,a.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=a.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Nr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends kl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Io=class extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},zl=class extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},de=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,l,a,c,u,h,d,f,x,S,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c,u,h,d,f,x,S,p)}set(t,e,n,s,r,o,l,a,c,u,h,d,f,x,S,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=l,m[13]=a,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=x,m[11]=S,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/pr.setFromMatrixColumn(t,0).length(),r=1/pr.setFromMatrixColumn(t,1).length(),o=1/pr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*u,f=o*h,x=l*u,S=l*h;e[0]=a*u,e[4]=-a*h,e[8]=c,e[1]=f+x*c,e[5]=d-S*c,e[9]=-l*a,e[2]=S-d*c,e[6]=x+f*c,e[10]=o*a}else if(t.order==="YXZ"){let d=a*u,f=a*h,x=c*u,S=c*h;e[0]=d+S*l,e[4]=x*l-f,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-l,e[2]=f*l-x,e[6]=S+d*l,e[10]=o*a}else if(t.order==="ZXY"){let d=a*u,f=a*h,x=c*u,S=c*h;e[0]=d-S*l,e[4]=-o*h,e[8]=x+f*l,e[1]=f+x*l,e[5]=o*u,e[9]=S-d*l,e[2]=-o*c,e[6]=l,e[10]=o*a}else if(t.order==="ZYX"){let d=o*u,f=o*h,x=l*u,S=l*h;e[0]=a*u,e[4]=x*c-f,e[8]=d*c+S,e[1]=a*h,e[5]=S*c+d,e[9]=f*c-x,e[2]=-c,e[6]=l*a,e[10]=o*a}else if(t.order==="YZX"){let d=o*a,f=o*c,x=l*a,S=l*c;e[0]=a*u,e[4]=S-d*h,e[8]=x*h+f,e[1]=h,e[5]=o*u,e[9]=-l*u,e[2]=-c*u,e[6]=f*h+x,e[10]=d-S*h}else if(t.order==="XZY"){let d=o*a,f=o*c,x=l*a,S=l*c;e[0]=a*u,e[4]=-h,e[8]=c*u,e[1]=d*h+S,e[5]=o*u,e[9]=f*h-x,e[2]=x*h-f,e[6]=l*u,e[10]=S*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jm,t,$m)}lookAt(t,e,n){let s=this.elements;return Yn.subVectors(t,e),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),_s.crossVectors(n,Yn),_s.lengthSq()===0&&(Math.abs(n.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),_s.crossVectors(n,Yn)),_s.normalize(),Wa.crossVectors(Yn,_s),s[0]=_s.x,s[4]=Wa.x,s[8]=Yn.x,s[1]=_s.y,s[5]=Wa.y,s[9]=Yn.y,s[2]=_s.z,s[6]=Wa.z,s[10]=Yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[4],a=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],x=n[2],S=n[6],p=n[10],m=n[14],M=n[3],b=n[7],_=n[11],y=n[15],v=s[0],g=s[4],T=s[8],A=s[12],w=s[1],R=s[5],C=s[9],E=s[13],I=s[2],N=s[6],D=s[10],k=s[14],O=s[3],U=s[7],V=s[11],J=s[15];return r[0]=o*v+l*w+a*I+c*O,r[4]=o*g+l*R+a*N+c*U,r[8]=o*T+l*C+a*D+c*V,r[12]=o*A+l*E+a*k+c*J,r[1]=u*v+h*w+d*I+f*O,r[5]=u*g+h*R+d*N+f*U,r[9]=u*T+h*C+d*D+f*V,r[13]=u*A+h*E+d*k+f*J,r[2]=x*v+S*w+p*I+m*O,r[6]=x*g+S*R+p*N+m*U,r[10]=x*T+S*C+p*D+m*V,r[14]=x*A+S*E+p*k+m*J,r[3]=M*v+b*w+_*I+y*O,r[7]=M*g+b*R+_*N+y*U,r[11]=M*T+b*C+_*D+y*V,r[15]=M*A+b*E+_*k+y*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],l=t[5],a=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],x=t[3],S=t[7],p=t[11],m=t[15],M=a*f-c*d,b=l*f-c*h,_=l*d-a*h,y=o*f-c*u,v=o*d-a*u,g=o*h-l*u;return e*(S*M-p*b+m*_)-n*(x*M-p*y+m*v)+s*(x*b-S*y+m*g)-r*(x*_-S*v+p*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],l=t[9],a=t[2],c=t[6],u=t[10];return e*(o*u-l*c)-n*(r*u-l*a)+s*(r*c-o*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],x=t[12],S=t[13],p=t[14],m=t[15],M=e*l-n*o,b=e*a-s*o,_=e*c-r*o,y=n*a-s*l,v=n*c-r*l,g=s*c-r*a,T=u*S-h*x,A=u*p-d*x,w=u*m-f*x,R=h*p-d*S,C=h*m-f*S,E=d*m-f*p,I=M*E-b*C+_*R+y*w-v*A+g*T;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/I;return t[0]=(l*E-a*C+c*R)*N,t[1]=(s*C-n*E-r*R)*N,t[2]=(S*g-p*v+m*y)*N,t[3]=(d*v-h*g-f*y)*N,t[4]=(a*w-o*E-c*A)*N,t[5]=(e*E-s*w+r*A)*N,t[6]=(p*_-x*g-m*b)*N,t[7]=(u*g-d*_+f*b)*N,t[8]=(o*C-l*w+c*T)*N,t[9]=(n*w-e*C-r*T)*N,t[10]=(x*v-S*_+m*M)*N,t[11]=(h*_-u*v-f*M)*N,t[12]=(l*A-o*R-a*T)*N,t[13]=(e*R-n*A+s*T)*N,t[14]=(S*b-x*y-p*M)*N,t[15]=(u*y-h*b+d*M)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,l=t.y,a=t.z,c=r*o,u=r*l;return this.set(c*o+n,c*l-s*a,c*a+s*l,0,c*l+s*a,u*l+n,u*a-s*o,0,c*a-s*l,u*a+s*o,r*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,l=e._z,a=e._w,c=r+r,u=o+o,h=l+l,d=r*c,f=r*u,x=r*h,S=o*u,p=o*h,m=l*h,M=a*c,b=a*u,_=a*h,y=n.x,v=n.y,g=n.z;return s[0]=(1-(S+m))*y,s[1]=(f+_)*y,s[2]=(x-b)*y,s[3]=0,s[4]=(f-_)*v,s[5]=(1-(d+m))*v,s[6]=(p+M)*v,s[7]=0,s[8]=(x+b)*g,s[9]=(p-M)*g,s[10]=(1-(d+S))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=pr.set(s[0],s[1],s[2]).length(),l=pr.set(s[4],s[5],s[6]).length(),a=pr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),_i.copy(this);let c=1/o,u=1/l,h=1/a;return _i.elements[0]*=c,_i.elements[1]*=c,_i.elements[2]*=c,_i.elements[4]*=u,_i.elements[5]*=u,_i.elements[6]*=u,_i.elements[8]*=h,_i.elements[9]*=h,_i.elements[10]*=h,e.setFromRotationMatrix(_i),n.x=o,n.y=l,n.z=a,this}makePerspective(t,e,n,s,r,o,l=hi,a=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),x,S;if(a)x=r/(o-r),S=o*r/(o-r);else if(l===hi)x=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(l===Pr)x=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,l=hi,a=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),x,S;if(a)x=1/(o-r),S=o/(o-r);else if(l===hi)x=-2/(o-r),S=-(o+r)/(o-r);else if(l===Pr)x=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},pr=new B,_i=new de,Jm=new B(0,0,0),$m=new B(1,1,1),_s=new B,Wa=new B,Yn=new B,Tf=new de,wf=new qe,cn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],l=s[8],a=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Se(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-Se(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-Se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Tf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Tf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wf.setFromEuler(this),this.setFromQuaternion(wf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";Lo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},jm=0,Af=new B,mr=new qe,Ki=new de,Xa=new B,vo=new B,Qm=new B,Km=new qe,Ef=new B(1,0,0),Cf=new B(0,1,0),Rf=new B(0,0,1),Pf={type:"added"},t0={type:"removed"},gr={type:"childadded",child:null},Uh={type:"childremoved",child:null},Fh=!0,kh=!0,Rn=class i extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=Zr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new cn,n=new qe,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new me}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=Fh,this.matrixWorldAutoUpdate=kh,this.matrixWorldNeedsUpdate=!1,this.layers=new Lo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return mr.setFromAxisAngle(t,e),this.quaternion.multiply(mr),this}rotateOnWorldAxis(t,e){return mr.setFromAxisAngle(t,e),this.quaternion.premultiply(mr),this}rotateX(t){return this.rotateOnAxis(Ef,t)}rotateY(t){return this.rotateOnAxis(Cf,t)}rotateZ(t){return this.rotateOnAxis(Rf,t)}translateOnAxis(t,e){return Af.copy(t).applyQuaternion(this.quaternion),this.position.add(Af.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ef,t)}translateY(t){return this.translateOnAxis(Cf,t)}translateZ(t){return this.translateOnAxis(Rf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Xa.copy(t):Xa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(vo,Xa,this.up):Ki.lookAt(Xa,vo,this.up),this.quaternion.setFromRotationMatrix(Ki),s&&(Ki.extractRotation(s.matrixWorld),mr.setFromRotationMatrix(Ki),this.quaternion.premultiply(mr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(he("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pf),gr.child=t,this.dispatchEvent(gr),gr.child=null):he("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(t0),Uh.child=t,this.dispatchEvent(Uh),Uh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pf),gr.child=t,this.dispatchEvent(gr),gr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,t,Qm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,Km,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,u=a.length;c<u;c++){let h=a[c];r(t.shapes,h)}else r(t.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(t.materials,this.material[a]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(t.animations,a))}}if(e){let l=o(t.geometries),a=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),x=o(t.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(l){let a=[];for(let c in l){let u=l[c];delete u.metadata,a.push(u)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ki('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ki('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ki('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ki('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kh=t}};Rn.DEFAULT_UP=new B(0,1,0);Te=class extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},e0={type:"move"},Dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let S of t.hand.values()){let p=e.getJointPose(S,n),m=this._getHandJoint(c,S);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,x=.005;c.inputState.pinching&&d>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(e0)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Te;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Wd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},Vs={h:0,s:0,l:0};Ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ae.workingColorSpace){if(t=Hm(t,1),e=Se(e,0,1),n=Se(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=zh(o,r,t+1/3),this.g=zh(o,r,t),this.b=zh(o,r,t-1/3)}return Ae.colorSpaceToWorking(this,s),this}setStyle(t,e=xn){function n(r){r!==void 0&&parseFloat(r)<1&&ce("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ce("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ce("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xn){let n=Wd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ce("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}copyLinearToSRGB(t){return this.r=Cr(t.r),this.g=Cr(t.g),this.b=Cr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xn){return Ae.workingToColorSpace(En.copy(this),t),Math.round(Se(En.r*255,0,255))*65536+Math.round(Se(En.g*255,0,255))*256+Math.round(Se(En.b*255,0,255))}getHexString(t=xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.workingToColorSpace(En.copy(this),e);let n=En.r,s=En.g,r=En.b,o=Math.max(n,s,r),l=Math.min(n,s,r),a,c,u=(l+o)/2;if(l===o)a=0,c=0;else{let h=o-l;switch(c=u<=.5?h/(o+l):h/(2-o-l),o){case n:a=(s-r)/h+(s<r?6:0);break;case s:a=(r-n)/h+2;break;case r:a=(n-s)/h+4;break}a/=6}return t.h=a,t.s=c,t.l=u,t}getRGB(t,e=Ae.workingColorSpace){return Ae.workingToColorSpace(En.copy(this),e),t.r=En.r,t.g=En.g,t.b=En.b,t}getStyle(t=xn){Ae.workingToColorSpace(En.copy(this),t);let e=En.r,n=En.g,s=En.b;return t!==xn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(yi),this.setHSL(yi.h+t,yi.s+e,yi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(yi),t.getHSL(Vs),yi.s===0&&(yi.h=Vs.h),Vs.s===0&&(Vs.h=yi.h);let n=Ph(yi.h,Vs.h,e),s=Ph(yi.s,Vs.s,e),r=Ph(yi.l,Vs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new Ut;Ut.NAMES=Wd;Ur=class extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Mi=new B,ts=new B,Oh=new B,es=new B,xr=new B,vr=new B,If=new B,Bh=new B,Gh=new B,Vh=new B,Hh=new Ve,Wh=new Ve,Xh=new Ve,No=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Mi.subVectors(t,e),s.cross(Mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Mi.subVectors(s,e),ts.subVectors(n,e),Oh.subVectors(t,e);let o=Mi.dot(Mi),l=Mi.dot(ts),a=Mi.dot(Oh),c=ts.dot(ts),u=ts.dot(Oh),h=o*c-l*l;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*a-l*u)*d,x=(o*u-l*a)*d;return r.set(1-f-x,x,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,es)===null?!1:es.x>=0&&es.y>=0&&es.x+es.y<=1}static getInterpolation(t,e,n,s,r,o,l,a){return this.getBarycoord(t,e,n,s,es)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,es.x),a.addScaledVector(o,es.y),a.addScaledVector(l,es.z),a)}static getInterpolatedAttribute(t,e,n,s,r,o){return Hh.setScalar(0),Wh.setScalar(0),Xh.setScalar(0),Hh.fromBufferAttribute(t,e),Wh.fromBufferAttribute(t,n),Xh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Hh,r.x),o.addScaledVector(Wh,r.y),o.addScaledVector(Xh,r.z),o}static isFrontFacing(t,e,n,s){return Mi.subVectors(n,e),ts.subVectors(t,e),Mi.cross(ts).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mi.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),Mi.cross(ts).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,l;xr.subVectors(s,n),vr.subVectors(r,n),Bh.subVectors(t,n);let a=xr.dot(Bh),c=vr.dot(Bh);if(a<=0&&c<=0)return e.copy(n);Gh.subVectors(t,s);let u=xr.dot(Gh),h=vr.dot(Gh);if(u>=0&&h<=u)return e.copy(s);let d=a*h-u*c;if(d<=0&&a>=0&&u<=0&&a-u>0)return o=a/(a-u),e.copy(n).addScaledVector(xr,o);Vh.subVectors(t,r);let f=xr.dot(Vh),x=vr.dot(Vh);if(x>=0&&f<=x)return e.copy(r);let S=f*c-a*x;if(S<=0&&c>=0&&x<=0)return l=c/(c-x),e.copy(n).addScaledVector(vr,l);let p=u*x-f*h;if(p<=0&&h-u>=0&&f-x>=0)return If.subVectors(r,s),l=(h-u)/(h-u+(f-x)),e.copy(s).addScaledVector(If,l);let m=1/(p+S+d);return o=S*m,l=d*m,e.copy(n).addScaledVector(xr,o).addScaledVector(vr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bi=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=bi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,bi):bi.fromBufferAttribute(r,o),bi.applyMatrix4(t.matrixWorld),this.expandByPoint(bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qa.copy(n.boundingBox)),qa.applyMatrix4(t.matrixWorld),this.union(qa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,bi),bi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(_o),Ya.subVectors(this.max,_o),_r.subVectors(t.a,_o),yr.subVectors(t.b,_o),Mr.subVectors(t.c,_o),!qh(n0,_r,yr,Mr,Ya)))return!1;ys.subVectors(yr,_r),Ms.subVectors(Mr,yr),Hs.subVectors(_r,Mr);let e=[0,-ys.z,ys.y,0,-Ms.z,Ms.y,0,-Hs.z,Hs.y,ys.z,0,-ys.x,Ms.z,0,-Ms.x,Hs.z,0,-Hs.x,-ys.y,ys.x,0,-Ms.y,Ms.x,0,-Hs.y,Hs.x,0];return qh(e,_r,yr,Mr,Ya)?(Za.crossVectors(ys,Ms),e=[Za.x,Za.y,Za.z],qh(e,_r,yr,Mr,Ya)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ns),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ns=[new B,new B,new B,new B,new B,new B,new B,new B],bi=new B,qa=new Bi,_r=new B,yr=new B,Mr=new B,ys=new B,Ms=new B,Hs=new B,_o=new B,Ya=new B,Za=new B,Ws=new B,n0=[1,0,0,0,1,0,0,0,1];pn=new B,Ja=new ht,i0=0,mn=class extends Oi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:i0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Od,this.updateRanges=[],this.gpuType=kn,this.version=0,this._normalizationScale=t!==void 0?Lu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ja.fromBufferAttribute(this,e),Ja.applyMatrix3(t),this.setXY(e,Ja.x,Ja.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix3(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Wm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Xm(t,this.array)}},Fr=class extends mn{constructor(t,e,n){super(new Uint16Array(t),e,n)}},kr=class extends mn{constructor(t,e,n){super(new Uint32Array(t),e,n)}},zt=class extends mn{constructor(t,e,n){super(new Float32Array(t),e,n)}},s0=new Bi,yo=new B,Yh=new B,Gi=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):s0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yo.subVectors(t,this.center);let e=yo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(yo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yo.copy(t.center).add(Yh)),this.expandByPoint(yo.copy(t.center).sub(Yh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},r0=0,ci=new de,Zh=new Rn,br=new B,Zn=new Bi,Mo=new Bi,Di=new B,$a=new B,ja=new B,pe=class i extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=Zr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bm(t)?kr:Fr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new me().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ci.makeRotationFromQuaternion(t),this.applyMatrix4(ci),this}rotateX(t){return ci.makeRotationX(t),this.applyMatrix4(ci),this}rotateY(t){return ci.makeRotationY(t),this.applyMatrix4(ci),this}rotateZ(t){return ci.makeRotationZ(t),this.applyMatrix4(ci),this}translate(t,e,n){return ci.makeTranslation(t,e,n),this.applyMatrix4(ci),this}scale(t,e,n){return ci.makeScale(t,e,n),this.applyMatrix4(ci),this}lookAt(t){return Zh.lookAt(t),Zh.updateMatrix(),this.applyMatrix4(Zh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new zt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Zn.setFromBufferAttribute(r),this.morphTargetsRelative?($a.addVectors(this.boundingBox.min,Zn.min),ja.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint($a),this.boundingBox.expandByPoint(ja)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&he('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(Zn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let l=e[r];Mo.setFromBufferAttribute(l),this.morphTargetsRelative?($a.addVectors(Zn.min,Mo.min),ja.addVectors(Zn.max,Mo.max),Zn.expandByPoint($a),Zn.expandByPoint(ja)):(Zn.expandByPoint(Mo.min),Zn.expandByPoint(Mo.max))}Zn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Di.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Di));if(e)for(let r=0,o=e.length;r<o;r++){let l=e[r],a=this.morphTargetsRelative;for(let c=0,u=l.count;c<u;c++)Di.fromBufferAttribute(l,c),a&&(br.fromBufferAttribute(t,c),Di.add(br)),s=Math.max(s,n.distanceToSquared(Di))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&he('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){he("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new mn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],a=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)l[A]=new B,a[A]=new B;let u=new B,h=new B,d=new B,f=new ht,x=new ht,S=new ht,p=new B,m=new B;function M(A,w,R){c[A]=c[w]=c[R]=1,u.fromBufferAttribute(n,A),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,R),f.fromBufferAttribute(r,A),x.fromBufferAttribute(r,w),S.fromBufferAttribute(r,R),h.sub(u),d.sub(u),x.sub(f),S.sub(f);let C=1/(x.x*S.y-S.x*x.y);isFinite(C)&&(p.copy(h).multiplyScalar(S.y).addScaledVector(d,-x.y).multiplyScalar(C),m.copy(d).multiplyScalar(x.x).addScaledVector(h,-S.x).multiplyScalar(C),l[A].add(p),l[w].add(p),l[R].add(p),a[A].add(m),a[w].add(m),a[R].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let A=0,w=b.length;A<w;++A){let R=b[A],C=R.start,E=R.count;for(let I=C,N=Math.min(t.count,C+E);I<N;I+=3)M(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let _=new B,y=new B,v=new B,g=new B;function T(A){v.fromBufferAttribute(s,A),g.copy(v);let w=l[A];_.copy(w),_.sub(v.multiplyScalar(v.dot(w))).normalize(),_.lengthSq()===0&&(Math.abs(g.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(g,_).normalize()),y.crossVectors(g,w);let C=y.dot(a[A])<0?-1:1;o.setXYZW(A,_.x,_.y,_.z,C)}for(let A=0,w=n.count;A<w;++A)c[A]&&T(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new mn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new B,r=new B,o=new B,l=new B,a=new B,c=new B,u=new B,h=new B;if(t)for(let d=0,f=t.count;d<f;d+=3){let x=t.getX(d+0),S=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,S),o.fromBufferAttribute(e,p),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),l.fromBufferAttribute(n,x),a.fromBufferAttribute(n,S),c.fromBufferAttribute(n,p),l.add(u),a.add(u),c.add(u),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(S,a.x,a.y,a.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Di.fromBufferAttribute(t,e),Di.normalize(),t.setXYZ(e,Di.x,Di.y,Di.z)}toNonIndexed(){function t(l,a){let c=l.array,u=l.itemSize,h=l.normalized,d=new c.constructor(a.length*u),f=0,x=0;for(let S=0,p=a.length;S<p;S++){l.isInterleavedBufferAttribute?f=a[S]*l.data.stride+l.offset:f=a[S]*u;for(let m=0;m<u;m++)d[x++]=c[f++]}return new mn(d,u,h)}if(this.index===null)return ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let a=s[l],c=t(a,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=t(d,n);a.push(f)}e.morphAttributes[l]=a}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(t[c]=a[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let a in n){let c=n[a];t.data.attributes[a]=c.toJSON(t.data)}let s={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(s[a]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jh=new B,o0=new B,a0=new me,Jn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Jh.subVectors(n,e).cross(o0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Jh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||a0.getNormalMatrix(t),s=this.coplanarPoint(Jh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},l0=0,Si=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=Zr(),this.name="",this.type="Material",this.blending=qr,this.side=Cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xu,this.blendDst=vu,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sl,this.stencilZFail=Sl,this.stencilZPass=Sl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ce(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ut().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Jn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ht().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},is=new B,$h=new B,Qa=new B,Ka=new B,zr=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,is)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=is.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(is.copy(this.origin).addScaledVector(this.direction,e),is.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){$h.copy(t).add(e).multiplyScalar(.5),Qa.copy(e).sub(t).normalize(),Ka.copy(this.origin).sub($h);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Qa),l=Ka.dot(this.direction),a=-Ka.dot(Qa),c=Ka.lengthSq(),u=Math.abs(1-o*o),h,d,f,x;if(u>0)if(h=o*a-l,d=o*l-a,x=r*u,h>=0)if(d>=-x)if(d<=x){let S=1/u;h*=S,d*=S,f=h*(h+o*d+2*l)+d*(o*h+d+2*a)+c}else d=r,h=Math.max(0,-(o*d+l)),f=-h*h+d*(d+2*a)+c;else d=-r,h=Math.max(0,-(o*d+l)),f=-h*h+d*(d+2*a)+c;else d<=-x?(h=Math.max(0,-(-o*r+l)),d=h>0?-r:Math.min(Math.max(-r,-a),r),f=-h*h+d*(d+2*a)+c):d<=x?(h=0,d=Math.min(Math.max(-r,-a),r),f=d*(d+2*a)+c):(h=Math.max(0,-(o*r+l)),d=h>0?r:Math.min(Math.max(-r,-a),r),f=-h*h+d*(d+2*a)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+l)),f=-h*h+d*(d+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy($h).addScaledVector(Qa,d),f}intersectSphere(t,e){if(t.radius<0)return null;is.subVectors(t.center,this.origin);let n=is.dot(this.direction),s=is.dot(is)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,l,a,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(l=(t.min.z-d.z)*h,a=(t.max.z-d.z)*h):(l=(t.max.z-d.z)*h,a=(t.min.z-d.z)*h),n>a||l>s)||((l>n||n!==n)&&(n=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,is)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,l=this.direction,a=l.x,c=l.y,u=l.z,h=t.x-o.x,d=t.y-o.y,f=t.z-o.z,x=e.x-o.x,S=e.y-o.y,p=e.z-o.z,m=n.x-o.x,M=n.y-o.y,b=n.z-o.z,_=Math.abs(a),y=Math.abs(c),v=Math.abs(u),g,T,A,w,R,C,E,I,N,D,k,O;if(_>=y&&_>=v?(A=a,C=h,N=x,O=m,a>=0?(g=c,T=u,w=d,R=f,E=S,I=p,D=M,k=b):(g=u,T=c,w=f,R=d,E=p,I=S,D=b,k=M)):y>=v?(A=c,C=d,N=S,O=M,c>=0?(g=u,T=a,w=f,R=h,E=p,I=x,D=b,k=m):(g=a,T=u,w=h,R=f,E=x,I=p,D=m,k=b)):(A=u,C=f,N=p,O=b,u>=0?(g=a,T=c,w=h,R=d,E=x,I=S,D=m,k=M):(g=c,T=a,w=d,R=h,E=S,I=x,D=M,k=m)),A===0)return null;let U=g/A,V=T/A,J=1/A,it=w-U*C,dt=R-V*C,W=E-U*N,st=I-V*N,pt=D-U*O,mt=k-V*O,at=pt*st-mt*W,ot=it*mt-dt*pt,Lt=W*dt-st*it;if(s){if(at<0||ot<0||Lt<0)return null}else if((at<0||ot<0||Lt<0)&&(at>0||ot>0||Lt>0))return null;let Tt=at+ot+Lt;if(Tt===0)return null;let kt=J*(at*C+ot*N+Lt*O);return(Tt>0?kt<0:kt>0)?null:this.at(kt/Tt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$n=class extends Si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Lf=new de,Xs=new zr,tl=new Gi,Nf=new B,el=new B,nl=new B,il=new B,Df=new B,Uf=new B,Ff=new B,sl=new ht,rl=new ht,ol=new ht,jh=new Ve,al=new Ve,kf=new B,ll=new B,Xt=class extends Rn{constructor(t=new pe,e=new $n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(o&&a){al.setScalar(0);for(let c=0,u=o.length;c<u;c++){let h=a[c];h!==0&&(jh.fromBufferAttribute(o[c],e),l?al.addScaledVector(jh,h):al.addScaledVector(jh.sub(n),h))}n.add(al)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tl.copy(n.boundingSphere),tl.applyMatrix4(r),Xs.copy(t.ray).recast(t.near),!(tl.containsPoint(Xs.origin)===!1&&(Xs.intersectSphere(tl,Nf)===null||Xs.origin.distanceToSquared(Nf)>(t.far-t.near)**2))&&(Lf.copy(r).invert(),Xs.copy(t.ray).applyMatrix4(Lf),!(n.boundingBox!==null&&Xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Xs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(l!==null)if(Array.isArray(o))for(let x=0,S=d.length;x<S;x++){let p=d[x],m=o[p.materialIndex],M=Math.max(p.start,f.start),b=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let _=M,y=b;_<y;_+=3){let v=l.getX(_),g=l.getX(_+1),T=l.getX(_+2);s=cl(this,m,t,n,c,u,h,v,g,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let p=x,m=S;p<m;p+=3){let M=l.getX(p),b=l.getX(p+1),_=l.getX(p+2);s=cl(this,o,t,n,c,u,h,M,b,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let x=0,S=d.length;x<S;x++){let p=d[x],m=o[p.materialIndex],M=Math.max(p.start,f.start),b=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let _=M,y=b;_<y;_+=3){let v=_,g=_+1,T=_+2;s=cl(this,m,t,n,c,u,h,v,g,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),S=Math.min(a.count,f.start+f.count);for(let p=x,m=S;p<m;p+=3){let M=p,b=p+1,_=p+2;s=cl(this,o,t,n,c,u,h,M,b,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};Do=class extends Cn{constructor(t=null,e=1,n=1,s,r,o,l,a,c=on,u=on,h,d){super(null,o,l,a,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rs=class extends mn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Sr=new de,zf=new de,hl=[],Of=new Bi,h0=new de,bo=new Xt,So=new Gi,jn=class extends Xt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new rs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,h0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Sr),Of.copy(t.boundingBox).applyMatrix4(Sr),this.boundingBox.union(Of)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Sr),So.copy(t.boundingSphere).applyMatrix4(Sr),this.boundingSphere.union(So)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(bo.geometry=this.geometry,bo.material=this.material,bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),So.copy(this.boundingSphere),So.applyMatrix4(n),t.ray.intersectsSphere(So)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Sr),zf.multiplyMatrices(n,Sr),bo.matrixWorld=zf,bo.raycast(t,hl);for(let o=0,l=hl.length;o<l;o++){let a=hl[o];a.instanceId=r,a.object=this,e.push(a)}hl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new rs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Do(new Float32Array(s*this.count),s,this.count,pc,kn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*t;return r[a]=l,r.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},qs=new Gi,u0=new ht(.5,.5),ul=new B,Ss=class{constructor(t=new Jn,e=new Jn,n=new Jn,s=new Jn,r=new Jn,o=new Jn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hi,n=!1){let s=this.planes,r=t.elements,o=r[0],l=r[1],a=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],x=r[8],S=r[9],p=r[10],m=r[11],M=r[12],b=r[13],_=r[14],y=r[15];if(s[0].setComponents(c-o,f-u,m-x,y-M).normalize(),s[1].setComponents(c+o,f+u,m+x,y+M).normalize(),s[2].setComponents(c+l,f+h,m+S,y+b).normalize(),s[3].setComponents(c-l,f-h,m-S,y-b).normalize(),n)s[4].setComponents(a,d,p,_).normalize(),s[5].setComponents(c-a,f-d,m-p,y-_).normalize();else if(s[4].setComponents(c-a,f-d,m-p,y-_).normalize(),e===hi)s[5].setComponents(c+a,f+d,m+p,y+_).normalize();else if(e===Pr)s[5].setComponents(a,d,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qs)}intersectsSprite(t){qs.center.set(0,0,0);let e=u0.distanceTo(t.center);return qs.radius=.7071067811865476+e,qs.applyMatrix4(t.matrixWorld),this.intersectsSphere(qs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ul.x=s.normal.x>0?t.max.x:t.min.x,ul.y=s.normal.y>0?t.max.y:t.min.y,ul.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ul)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bf=new de,Ol=class i{constructor(){this.coordinateSystem=hi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Bf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ss),n[s].setFromProjectionMatrix(Bf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ss),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}},Or=class extends Si{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Bl=new B,Gl=new B,Gf=new de,To=new zr,fl=new Gi,Qh=new B,Vf=new B,Vl=class extends Rn{constructor(t=new pe,e=new Or){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Bl.fromBufferAttribute(e,s-1),Gl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Bl.distanceTo(Gl);t.setAttribute("lineDistance",new zt(n,1))}else ce("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fl.copy(n.boundingSphere),fl.applyMatrix4(s),fl.radius+=r,t.ray.intersectsSphere(fl)===!1)return;Gf.copy(s).invert(),To.copy(t.ray).applyMatrix4(Gf);let l=r/s.getMaxScaleOnAxis(),a=l*l,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let S=f,p=x-1;S<p;S+=c){let m=u.getX(S),M=u.getX(S+1),b=dl(this,t,To,a,m,M,S);b&&e.push(b)}if(this.isLineLoop){let S=u.getX(x-1),p=u.getX(f),m=dl(this,t,To,a,S,p,x-1);m&&e.push(m)}}else{let f=Math.max(0,o.start),x=Math.min(d.count,o.start+o.count);for(let S=f,p=x-1;S<p;S+=c){let m=dl(this,t,To,a,S,S+1,S);m&&e.push(m)}if(this.isLineLoop){let S=dl(this,t,To,a,x-1,f,x-1);S&&e.push(S)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};Hf=new B,Wf=new B,Uo=class extends Vl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Hf.fromBufferAttribute(e,s),Wf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Hf.distanceTo(Wf);t.setAttribute("lineDistance",new zt(n,1))}else ce("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Hl=class extends Si{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Xf=new de,au=new zr,pl=new Gi,ml=new B,Ti=class extends Rn{constructor(t=new pe,e=new Hl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pl.copy(n.boundingSphere),pl.applyMatrix4(s),pl.radius+=r,t.ray.intersectsSphere(pl)===!1)return;Xf.copy(s).invert(),au.copy(t.ray).applyMatrix4(Xf);let l=r/s.getMaxScaleOnAxis(),a=l*l,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let x=d,S=f;x<S;x++){let p=c.getX(x);ml.fromBufferAttribute(h,p),qf(ml,p,a,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let x=d,S=f;x<S;x++)ml.fromBufferAttribute(h,x),qf(ml,x,a,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};Fo=class extends Cn{constructor(t=[],e=hs,n,s,r,o,l,a,c,u){super(t,e,n,s,r,o,l,a,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},os=class extends Cn{constructor(t,e,n,s,r,o,l,a,c){super(t,e,n,s,r,o,l,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},as=class extends Cn{constructor(t,e,n=Ai,s,r,o,l=on,a=on,c,u=zi,h=1){if(u!==zi&&u!==Xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,o,l,a,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Nr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ko=class extends as{constructor(t,e=Ai,n=hs,s,r,o=on,l=on,a,c=zi){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,l,a,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},zo=class extends Cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Pn=class i extends pe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],u=[],h=[],d=0,f=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(a),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(u,3)),this.setAttribute("uv",new zt(h,2));function x(S,p,m,M,b,_,y,v,g,T,A){let w=_/g,R=y/T,C=_/2,E=y/2,I=v/2,N=g+1,D=T+1,k=0,O=0,U=new B;for(let V=0;V<D;V++){let J=V*R-E;for(let it=0;it<N;it++){let dt=it*w-C;U[S]=dt*M,U[p]=J*b,U[m]=I,c.push(U.x,U.y,U.z),U[S]=0,U[p]=0,U[m]=v>0?1:-1,u.push(U.x,U.y,U.z),h.push(it/g),h.push(1-V/T),k+=1}}for(let V=0;V<T;V++)for(let J=0;J<g;J++){let it=d+J+N*V,dt=d+J+N*(V+1),W=d+(J+1)+N*(V+1),st=d+(J+1)+N*V;a.push(it,dt,st),a.push(dt,W,st),O+=6}l.addGroup(f,O,A),f+=O,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ys=class i extends pe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],l=[],a=[],c=new B,u=new ht;o.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let f=n+h/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),l.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,a.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new zt(o,3)),this.setAttribute("normal",new zt(l,3)),this.setAttribute("uv",new zt(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ue=class i extends pe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:a};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],x=0,S=[],p=n/2,m=0;M(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new zt(h,3)),this.setAttribute("normal",new zt(d,3)),this.setAttribute("uv",new zt(f,2));function M(){let _=new B,y=new B,v=0,g=(e-t)/n;for(let T=0;T<=r;T++){let A=[],w=T/r,R=w*(e-t)+t;for(let C=0;C<=s;C++){let E=C/s,I=E*a+l,N=Math.sin(I),D=Math.cos(I);y.x=R*N,y.y=-w*n+p,y.z=R*D,h.push(y.x,y.y,y.z),_.set(N,g,D).normalize(),d.push(_.x,_.y,_.z),f.push(E,1-w),A.push(x++)}S.push(A)}for(let T=0;T<s;T++)for(let A=0;A<r;A++){let w=S[A][T],R=S[A+1][T],C=S[A+1][T+1],E=S[A][T+1];(t>0||A!==0)&&(u.push(w,R,E),v+=3),(e>0||A!==r-1)&&(u.push(R,C,E),v+=3)}c.addGroup(m,v,0),m+=v}function b(_){let y=x,v=new ht,g=new B,T=0,A=_===!0?t:e,w=_===!0?1:-1;for(let C=1;C<=s;C++)h.push(0,p*w,0),d.push(0,w,0),f.push(.5,.5),x++;let R=x;for(let C=0;C<=s;C++){let I=C/s*a+l,N=Math.cos(I),D=Math.sin(I);g.x=A*D,g.y=p*w,g.z=A*N,h.push(g.x,g.y,g.z),d.push(0,w,0),v.x=N*.5+.5,v.y=D*.5*w+.5,f.push(v.x,v.y),x++}for(let C=0;C<s;C++){let E=y+C,I=R+C;_===!0?u.push(I,I+1,E):u.push(I+1,I,E),T+=3}c.addGroup(m,T,_===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Vi=class i extends ue{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,l=Math.PI*2){super(0,t,e,n,s,r,o,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Oo=class i extends pe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];l(s),c(n),u(),this.setAttribute("position",new zt(r,3)),this.setAttribute("normal",new zt(r.slice(),3)),this.setAttribute("uv",new zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(M){let b=new B,_=new B,y=new B;for(let v=0;v<e.length;v+=3)f(e[v+0],b),f(e[v+1],_),f(e[v+2],y),a(b,_,y,M)}function a(M,b,_,y){let v=y+1,g=[];for(let T=0;T<=v;T++){g[T]=[];let A=M.clone().lerp(_,T/v),w=b.clone().lerp(_,T/v),R=v-T;for(let C=0;C<=R;C++)C===0&&T===v?g[T][C]=A:g[T][C]=A.clone().lerp(w,C/R)}for(let T=0;T<v;T++)for(let A=0;A<2*(v-T)-1;A++){let w=Math.floor(A/2);A%2===0?(d(g[T][w+1]),d(g[T+1][w]),d(g[T][w])):(d(g[T][w+1]),d(g[T+1][w+1]),d(g[T+1][w]))}}function c(M){let b=new B;for(let _=0;_<r.length;_+=3)b.x=r[_+0],b.y=r[_+1],b.z=r[_+2],b.normalize().multiplyScalar(M),r[_+0]=b.x,r[_+1]=b.y,r[_+2]=b.z}function u(){let M=new B;for(let b=0;b<r.length;b+=3){M.x=r[b+0],M.y=r[b+1],M.z=r[b+2];let _=p(M)/2/Math.PI+.5,y=m(M)/Math.PI+.5;o.push(_,1-y)}x(),h()}function h(){for(let M=0;M<o.length;M+=6){let b=o[M+0],_=o[M+2],y=o[M+4],v=Math.max(b,_,y),g=Math.min(b,_,y);v>.9&&g<.1&&(b<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),y<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,b){let _=M*3;b.x=t[_+0],b.y=t[_+1],b.z=t[_+2]}function x(){let M=new B,b=new B,_=new B,y=new B,v=new ht,g=new ht,T=new ht;for(let A=0,w=0;A<r.length;A+=9,w+=6){M.set(r[A+0],r[A+1],r[A+2]),b.set(r[A+3],r[A+4],r[A+5]),_.set(r[A+6],r[A+7],r[A+8]),v.set(o[w+0],o[w+1]),g.set(o[w+2],o[w+3]),T.set(o[w+4],o[w+5]),y.copy(M).add(b).add(_).divideScalar(3);let R=p(y);S(v,w+0,M,R),S(g,w+2,b,R),S(T,w+4,_,R)}}function S(M,b,_,y){y<0&&M.x===1&&(o[b]=M.x-1),_.x===0&&_.z===0&&(o[b]=y/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},Qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ce("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let l=0,a=r-1,c;for(;l<=a;)if(s=Math.floor(l+(a-l)/2),c=n[s]-o,c<0)l=s+1;else if(c>0)a=s-1;else{a=s;break}if(s=a,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),l=this.getPoint(r),a=e||(o.isVector2?new ht:new B);return a.copy(l).sub(o).normalize(),a}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new B,s=[],r=[],o=[],l=new B,a=new de;for(let f=0;f<=t;f++){let x=f/t;s[f]=this.getTangentAt(x,new B)}r[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),l.crossVectors(s[f-1],s[f]),l.length()>Number.EPSILON){l.normalize();let x=Math.acos(Se(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(a.makeRotationAxis(l,x))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Se(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(f=-f);for(let x=1;x<=t;x++)r[x].applyMatrix4(a.makeRotationAxis(s[x],f*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Br=class extends Qn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,l=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=l,this.aRotation=a}getPoint(t,e=new ht){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,a=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=a-this.aX,f=c-this.aY;a=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(a,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Wl=class extends Br{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};Yf=new B,Zf=new B,Kh=new Nu,tu=new Nu,eu=new Nu,wi=class extends Qn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,l=Math.floor(o),a=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:a===0&&l===r-1&&(l=r-2,a=1);let c,u;this.closed||l>0?c=s[(l-1)%r]:(Zf.subVectors(s[0],s[1]).add(s[0]),c=Zf);let h=s[l%r],d=s[(l+1)%r];if(this.closed||l+2<r?u=s[(l+2)%r]:(Yf.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Yf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(h),f),S=Math.pow(h.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(u),f);S<1e-4&&(S=1),x<1e-4&&(x=S),p<1e-4&&(p=S),Kh.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,x,S,p),tu.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,x,S,p),eu.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,x,S,p)}else this.curveType==="catmullrom"&&(Kh.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),tu.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),eu.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Kh.calc(a),tu.calc(a),eu.calc(a)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Bo=class extends Qn{constructor(t=new ht,e=new ht,n=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(Eo(t,s.x,r.x,o.x,l.x),Eo(t,s.y,r.y,o.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xl=class extends Qn{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(Eo(t,s.x,r.x,o.x,l.x),Eo(t,s.y,r.y,o.y,l.y),Eo(t,s.z,r.z,o.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Go=class extends Qn{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ql=class extends Qn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vo=class extends Qn{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ao(t,s.x,r.x,o.x),Ao(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ho=class extends Qn{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ao(t,s.x,r.x,o.x),Ao(t,s.y,r.y,o.y),Ao(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wo=class extends Qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),l=r-o,a=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Jf(l,a.x,c.x,u.x,h.x),Jf(l,a.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ht().fromArray(s))}return this}},Yl=Object.freeze({__proto__:null,ArcCurve:Wl,CatmullRomCurve3:wi,CubicBezierCurve:Bo,CubicBezierCurve3:Xl,EllipseCurve:Br,LineCurve:Go,LineCurve3:ql,QuadraticBezierCurve:Vo,QuadraticBezierCurve3:Ho,SplineCurve:Wo}),Zl=class extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,l=this.curves[r],a=l.getLength(),c=a===0?0:1-o/a;return l.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],l=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,a=o.getPoints(l);for(let c=0;c<a.length;c++){let u=a[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Yl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Xo=class extends Zl{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Go(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Vo(this.currentPoint.clone(),new ht(t,e),new ht(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let l=new Bo(this.currentPoint.clone(),new ht(t,e),new ht(n,s),new ht(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Wo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let l=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(t+l,e+a,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,l,a){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,l,a),this}absellipse(t,e,n,s,r,o,l,a){let c=new Br(t,e,n,s,r,o,l,a);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ze=class extends Xo{constructor(t){super(t),this.uuid=Zr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Xo().fromJSON(s))}return this}};hu=class{static triangulate(t,e,n=2){return _0(t,e,n)}},ui=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];jf(t),Qf(n,t);let o=t.length;e.forEach(jf);for(let a=0;a<e.length;a++)s.push(o),o+=e[a].length,Qf(n,e[a]);let l=hu.triangulate(n,s);for(let a=0;a<l.length;a+=3)r.push(l.slice(a,a+3));return r}};tn=class i extends pe{constructor(t=new ze([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let l=0,a=t.length;l<a;l++){let c=t[l];o(c)}this.setAttribute("position",new zt(s,3)),this.setAttribute("uv",new zt(r,2)),this.computeVertexNormals();function o(l){let a=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:f-.1,S=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:F0,b,_=!1,y,v,g,T;if(m){b=m.getSpacedPoints(u),_=!0,d=!1;let ct=m.isCatmullRomCurve3?m.closed:!1;y=m.computeFrenetFrames(u,ct),v=new B,g=new B,T=new B}d||(p=0,f=0,x=0,S=0);let A=l.extractPoints(c),w=A.shape,R=A.holes;!ui.isClockWise(w)&&(w=w.reverse());for(let ct=0,yt=R.length;ct<yt;ct++){let Mt=R[ct];ui.isClockWise(Mt)&&(R[ct]=Mt.reverse())}function E(ct){let Mt=10000000000000001e-36,Z=ct[0];for(let Ct=1;Ct<=ct.length;Ct++){let Gt=Ct%ct.length,Nt=ct[Gt],qt=Nt.x-Z.x,ge=Nt.y-Z.y,ve=qt*qt+ge*ge,X=Math.max(Math.abs(Nt.x),Math.abs(Nt.y),Math.abs(Z.x),Math.abs(Z.y)),$t=Mt*X*X;if(ve<=$t){ct.splice(Gt,1),Ct--;continue}Z=Nt}}E(w),R.forEach(E);let I=R.length,N=w;for(let ct=0;ct<I;ct++){let yt=R[ct];w=w.concat(yt)}function D(ct,yt,Mt){return yt||he("ExtrudeGeometry: vec does not exist"),ct.clone().addScaledVector(yt,Mt)}let k=w.length;function O(ct,yt,Mt){let Z,Ct,Gt,Nt=ct.x-yt.x,qt=ct.y-yt.y,ge=Mt.x-ct.x,ve=Mt.y-ct.y,X=Nt*Nt+qt*qt,$t=Nt*ve-qt*ge;if(Math.abs($t)>Number.EPSILON){let le=Math.sqrt(X),we=Math.sqrt(ge*ge+ve*ve),bt=yt.x-qt/le,Xe=yt.y+Nt/le,Ot=Mt.x-ve/we,re=Mt.y+ge/we,F=((Ot-bt)*ve-(re-Xe)*ge)/(Nt*ve-qt*ge);Z=bt+Nt*F-ct.x,Ct=Xe+qt*F-ct.y;let P=Z*Z+Ct*Ct;if(P<=2)return new ht(Z,Ct);Gt=Math.sqrt(P/2)}else{let le=!1;Nt>Number.EPSILON?ge>Number.EPSILON&&(le=!0):Nt<-Number.EPSILON?ge<-Number.EPSILON&&(le=!0):Math.sign(qt)===Math.sign(ve)&&(le=!0),le?(Z=-qt,Ct=Nt,Gt=Math.sqrt(X)):(Z=Nt,Ct=qt,Gt=Math.sqrt(X/2))}return new ht(Z/Gt,Ct/Gt)}let U=[];for(let ct=0,yt=N.length,Mt=yt-1,Z=ct+1;ct<yt;ct++,Mt++,Z++)Mt===yt&&(Mt=0),Z===yt&&(Z=0),U[ct]=O(N[ct],N[Mt],N[Z]);let V=[],J,it=U.concat();for(let ct=0,yt=I;ct<yt;ct++){let Mt=R[ct];J=[];for(let Z=0,Ct=Mt.length,Gt=Ct-1,Nt=Z+1;Z<Ct;Z++,Gt++,Nt++)Gt===Ct&&(Gt=0),Nt===Ct&&(Nt=0),J[Z]=O(Mt[Z],Mt[Gt],Mt[Nt]);V.push(J),it=it.concat(J)}let dt;if(p===0)dt=ui.triangulateShape(N,R);else{let ct=[],yt=[];for(let Mt=0;Mt<p;Mt++){let Z=Mt/p,Ct=f*Math.cos(Z*Math.PI/2),Gt=x*Math.sin(Z*Math.PI/2)+S;for(let Nt=0,qt=N.length;Nt<qt;Nt++){let ge=D(N[Nt],U[Nt],Gt);ot(ge.x,ge.y,-Ct),Z===0&&ct.push(ge)}for(let Nt=0,qt=I;Nt<qt;Nt++){let ge=R[Nt];J=V[Nt];let ve=[];for(let X=0,$t=ge.length;X<$t;X++){let le=D(ge[X],J[X],Gt);ot(le.x,le.y,-Ct),Z===0&&ve.push(le)}Z===0&&yt.push(ve)}}dt=ui.triangulateShape(ct,yt)}let W=dt.length,st=x+S;for(let ct=0;ct<k;ct++){let yt=d?D(w[ct],it[ct],st):w[ct];_?(g.copy(y.normals[0]).multiplyScalar(yt.x),v.copy(y.binormals[0]).multiplyScalar(yt.y),T.copy(b[0]).add(g).add(v),ot(T.x,T.y,T.z)):ot(yt.x,yt.y,0)}for(let ct=1;ct<=u;ct++)for(let yt=0;yt<k;yt++){let Mt=d?D(w[yt],it[yt],st):w[yt];_?(g.copy(y.normals[ct]).multiplyScalar(Mt.x),v.copy(y.binormals[ct]).multiplyScalar(Mt.y),T.copy(b[ct]).add(g).add(v),ot(T.x,T.y,T.z)):ot(Mt.x,Mt.y,h/u*ct)}for(let ct=p-1;ct>=0;ct--){let yt=ct/p,Mt=f*Math.cos(yt*Math.PI/2),Z=x*Math.sin(yt*Math.PI/2)+S;for(let Ct=0,Gt=N.length;Ct<Gt;Ct++){let Nt=D(N[Ct],U[Ct],Z);ot(Nt.x,Nt.y,h+Mt)}for(let Ct=0,Gt=R.length;Ct<Gt;Ct++){let Nt=R[Ct];J=V[Ct];for(let qt=0,ge=Nt.length;qt<ge;qt++){let ve=D(Nt[qt],J[qt],Z);_?ot(ve.x,ve.y+b[u-1].y,b[u-1].x+Mt):ot(ve.x,ve.y,h+Mt)}}}pt(),mt();function pt(){let ct=s.length/3;if(d){let yt=0,Mt=k*yt;for(let Z=0;Z<W;Z++){let Ct=dt[Z];Lt(Ct[2]+Mt,Ct[1]+Mt,Ct[0]+Mt)}yt=u+p*2,Mt=k*yt;for(let Z=0;Z<W;Z++){let Ct=dt[Z];Lt(Ct[0]+Mt,Ct[1]+Mt,Ct[2]+Mt)}}else{for(let yt=0;yt<W;yt++){let Mt=dt[yt];Lt(Mt[2],Mt[1],Mt[0])}for(let yt=0;yt<W;yt++){let Mt=dt[yt];Lt(Mt[0]+k*u,Mt[1]+k*u,Mt[2]+k*u)}}n.addGroup(ct,s.length/3-ct,0)}function mt(){let ct=s.length/3,yt=0;at(N,yt),yt+=N.length;for(let Mt=0,Z=R.length;Mt<Z;Mt++){let Ct=R[Mt];at(Ct,yt),yt+=Ct.length}n.addGroup(ct,s.length/3-ct,1)}function at(ct,yt){let Mt=ct.length;for(;--Mt>=0;){let Z=Mt,Ct=Mt-1;Ct<0&&(Ct=ct.length-1);for(let Gt=0,Nt=u+p*2;Gt<Nt;Gt++){let qt=k*Gt,ge=k*(Gt+1),ve=yt+Z+qt,X=yt+Ct+qt,$t=yt+Ct+ge,le=yt+Z+ge;Tt(ve,X,$t,le)}}}function ot(ct,yt,Mt){a.push(ct),a.push(yt),a.push(Mt)}function Lt(ct,yt,Mt){kt(ct),kt(yt),kt(Mt);let Z=s.length/3,Ct=M.generateTopUV(n,s,Z-3,Z-2,Z-1);ee(Ct[0]),ee(Ct[1]),ee(Ct[2])}function Tt(ct,yt,Mt,Z){kt(ct),kt(yt),kt(Z),kt(yt),kt(Mt),kt(Z);let Ct=s.length/3,Gt=M.generateSideWallUV(n,s,Ct-6,Ct-3,Ct-2,Ct-1);ee(Gt[0]),ee(Gt[1]),ee(Gt[3]),ee(Gt[1]),ee(Gt[2]),ee(Gt[3])}function kt(ct){s.push(a[ct*3+0]),s.push(a[ct*3+1]),s.push(a[ct*3+2])}function ee(ct){r.push(ct.x),r.push(ct.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return k0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let l=e[t.shapes[r]];n.push(l)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Yl[s.type]().fromJSON(s)),new i(n,t.options)}},F0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],l=t[n*3],a=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new ht(r,o),new ht(l,a),new ht(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],l=t[e*3+1],a=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[s*3],f=t[s*3+1],x=t[s*3+2],S=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(l-u)<Math.abs(o-c)?[new ht(o,1-a),new ht(c,1-h),new ht(d,1-x),new ht(S,1-m)]:[new ht(l,1-a),new ht(u,1-h),new ht(f,1-x),new ht(p,1-m)]}};fi=class i extends Oo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ls=class i extends pe{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Se(s,0,Math.PI*2);let r=[],o=[],l=[],a=[],c=[],u=1/e,h=new B,d=new ht,f=new B,x=new B,S=new B,p=0,m=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:p=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,f.x=m*1,f.y=-p,f.z=m*0,S.copy(f),f.normalize(),a.push(f.x,f.y,f.z);break;case t.length-1:S.normalize(),a.push(S.x,S.y,S.z);break;default:p=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.x+=S.x,f.y+=S.y,f.z+=S.z,f.normalize(),a.push(f.x,f.y,f.z),S.copy(x)}for(let M=0;M<=e;M++){let b=n+M*u*s,_=Math.sin(b),y=Math.cos(b);for(let v=0;v<=t.length-1;v++){h.x=t[v].x*_,h.y=t[v].y,h.z=t[v].x*y,o.push(h.x,h.y,h.z),d.x=M/e,d.y=v/(t.length-1),l.push(d.x,d.y);let g=a[3*v+0]*_,T=a[3*v+1],A=a[3*v+0]*y;c.push(g,T,A)}}for(let M=0;M<e;M++)for(let b=0;b<t.length-1;b++){let _=b+M*t.length,y=_,v=_+t.length,g=_+t.length+1,T=_+1;r.push(y,v,T),r.push(g,T,v)}this.setIndex(r),this.setAttribute("position",new zt(o,3)),this.setAttribute("uv",new zt(l,2)),this.setAttribute("normal",new zt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Js=class i extends Oo{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Fn=class i extends pe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,l=Math.floor(n),a=Math.floor(s),c=l+1,u=a+1,h=t/l,d=e/a,f=[],x=[],S=[],p=[];for(let m=0;m<u;m++){let M=m*d-o;for(let b=0;b<c;b++){let _=b*h-r;x.push(_,-M,0),S.push(0,0,1),p.push(b/l),p.push(1-m/a)}}for(let m=0;m<a;m++)for(let M=0;M<l;M++){let b=M+c*m,_=M+c*(m+1),y=M+1+c*(m+1),v=M+1+c*m;f.push(b,_,v),f.push(_,y,v)}this.setIndex(f),this.setAttribute("position",new zt(x,3)),this.setAttribute("normal",new zt(S,3)),this.setAttribute("uv",new zt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Jo=class i extends pe{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let l=[],a=[],c=[],u=[],h=t,d=(e-t)/s,f=new B,x=new ht;for(let S=0;S<=s;S++){for(let p=0;p<=n;p++){let m=r+p/n*o;f.x=h*Math.cos(m),f.y=h*Math.sin(m),a.push(f.x,f.y,f.z),c.push(0,0,1),x.x=(f.x/e+1)/2,x.y=(f.y/e+1)/2,u.push(x.x,x.y)}h+=d}for(let S=0;S<s;S++){let p=S*(n+1);for(let m=0;m<n;m++){let M=m+p,b=M,_=M+n+1,y=M+n+2,v=M+1;l.push(b,_,v),l.push(_,y,v)}}this.setIndex(l),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Hi=class i extends pe{constructor(t=new ze([new ht(0,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],l=0,a=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(l,a,u),l+=a,a=0;this.setIndex(n),this.setAttribute("position",new zt(s,3)),this.setAttribute("normal",new zt(r,3)),this.setAttribute("uv",new zt(o,2));function c(u){let h=s.length/3,d=u.extractPoints(e),f=d.shape,x=d.holes;ui.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=x.length;p<m;p++){let M=x[p];ui.isClockWise(M)===!0&&(x[p]=M.reverse())}let S=ui.triangulateShape(f,x);for(let p=0,m=x.length;p<m;p++){let M=x[p];f=f.concat(M)}for(let p=0,m=f.length;p<m;p++){let M=f[p];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let p=0,m=S.length;p<m;p++){let M=S[p],b=M[0]+h,_=M[1]+h,y=M[2]+h;n.push(b,_,y),a+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return z0(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};Ue=class i extends pe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let a=Math.min(o+l,Math.PI),c=0,u=[],h=new B,d=new B,f=[],x=[],S=[],p=[];for(let m=0;m<=n;m++){let M=[],b=m/n,_=o+b*l,y=t*Math.cos(_),v=Math.sqrt(t*t-y*y),g=0;m===0&&o===0?g=.5/e:m===n&&a===Math.PI&&(g=-.5/e);for(let T=0;T<=e;T++){let A=T/e,w=s+A*r;h.x=-v*Math.cos(w),h.y=y,h.z=v*Math.sin(w),x.push(h.x,h.y,h.z),d.copy(h).normalize(),S.push(d.x,d.y,d.z),p.push(A+g,1-b),M.push(c++)}u.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){let b=u[m][M+1],_=u[m][M],y=u[m+1][M],v=u[m+1][M+1];(m!==0||o>0)&&f.push(b,_,v),(m!==n-1||a<Math.PI)&&f.push(_,y,v)}this.setIndex(f),this.setAttribute("position",new zt(x,3)),this.setAttribute("normal",new zt(S,3)),this.setAttribute("uv",new zt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Pe=class i extends pe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let a=[],c=[],u=[],h=[],d=new B,f=new B,x=new B;for(let S=0;S<=n;S++){let p=o+S/n*l;for(let m=0;m<=s;m++){let M=m/s*r;f.x=(t+e*Math.cos(p))*Math.cos(M),f.y=(t+e*Math.cos(p))*Math.sin(M),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),d.x=t*Math.cos(M),d.y=t*Math.sin(M),x.subVectors(f,d).normalize(),u.push(x.x,x.y,x.z),h.push(m/s),h.push(S/n)}}for(let S=1;S<=n;S++)for(let p=1;p<=s;p++){let m=(s+1)*S+p-1,M=(s+1)*(S-1)+p-1,b=(s+1)*(S-1)+p,_=(s+1)*S+p;a.push(m,M,_),a.push(M,b,_)}this.setIndex(a),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(u,3)),this.setAttribute("uv",new zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Ts=class i extends pe{constructor(t=new Ho(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let l=new B,a=new B,c=new ht,u=new B,h=[],d=[],f=[],x=[];S(),this.setIndex(x),this.setAttribute("position",new zt(h,3)),this.setAttribute("normal",new zt(d,3)),this.setAttribute("uv",new zt(f,2));function S(){for(let b=0;b<e;b++)p(b);p(r===!1?e:0),M(),m()}function p(b){u=t.getPointAt(b/e,u);let _=o.normals[b],y=o.binormals[b];for(let v=0;v<=s;v++){let g=v/s*Math.PI*2,T=Math.sin(g),A=-Math.cos(g);a.x=A*_.x+T*y.x,a.y=A*_.y+T*y.y,a.z=A*_.z+T*y.z,a.normalize(),d.push(a.x,a.y,a.z),l.x=u.x+n*a.x,l.y=u.y+n*a.y,l.z=u.z+n*a.z,h.push(l.x,l.y,l.z)}}function m(){for(let b=1;b<=e;b++)for(let _=1;_<=s;_++){let y=(s+1)*(b-1)+(_-1),v=(s+1)*b+(_-1),g=(s+1)*b+_,T=(s+1)*(b-1)+_;x.push(y,v,T),x.push(v,g,T)}}function M(){for(let b=0;b<=e;b++)for(let _=0;_<=s;_++)c.x=b/e,c.y=_/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Yl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};Ci={clone:ir,merge:Ln},B0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,G0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fe=class extends Si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=B0,this.fragmentShader=G0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ir(t.uniforms),this.uniformsGroups=O0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ut().setHex(s.value);break;case"v2":this.uniforms[n].value=new ht().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ve().fromArray(s.value);break;case"m3":this.uniforms[n].value=new me().fromArray(s.value);break;case"m4":this.uniforms[n].value=new de().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Vr=class extends Fe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Le=class extends Si{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xa,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},In=class extends Si{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xa,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=cc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Jl=class extends Si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Id,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},$l=class extends Si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};ws=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},jl=class extends ws{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:su,endingEnd:su}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case ru:r=t,l=2*e-n;break;case ou:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case ru:o=t,a=2*n-e;break;case ou:o=1,a=n+s[1]-s[0];break;default:o=t-1,a=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(a-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(n-e)/(s-e),S=x*x,p=S*x,m=-d*p+2*d*S-d*x,M=(1+d)*p+(-1.5-2*d)*S+(-.5+d)*x+1,b=(-1-f)*p+(1.5+f)*S+.5*x,_=f*p-f*S;for(let y=0;y!==l;++y)r[y]=m*o[u+y]+M*o[c+y]+b*o[a+y]+_*o[h+y];return r}},Ql=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,u=(n-e)/(s-e),h=1-u;for(let d=0;d!==l;++d)r[d]=o[c+d]*h+o[a+d]*u;return r}},Kl=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},tc=class extends ws{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,u=this.inTangents,h=this.outTangents;if(!u||!h){let x=(n-e)/(s-e),S=1-x;for(let p=0;p!==l;++p)r[p]=o[c+p]*S+o[a+p]*x;return r}let d=l*2,f=t-1;for(let x=0;x!==l;++x){let S=o[c+x],p=o[a+x],m=f*d+x*2,M=h[m],b=h[m+1],_=t*d+x*2,y=u[_],v=u[_+1],g=H0(n,e,M,y,s);r[x]=Jd(g,S,b,v,p)}return r}};Kn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Tr(e,this.TimeBufferType),this.values=Tr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Tr(t.times,Array),values:Tr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),vl(t.settings)&&(n.settings={inTangents:Tr(t.settings.inTangents,Array),outTangents:Tr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new tc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Co:e=this.InterpolantFactoryMethodDiscrete;break;case Dl:e=this.InterpolantFactoryMethodLinear;break;case bl:e=this.InterpolantFactoryMethodSmooth;break;case iu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ce("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Co;case this.InterpolantFactoryMethodLinear:return Dl;case this.InterpolantFactoryMethodSmooth:return bl;case this.InterpolantFactoryMethodBezier:return iu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;vl(this.settings)&&(td(this.settings.inTangents,t),td(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;vl(this.settings)&&(ed(this.settings.inTangents,t),ed(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(he("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(he("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==r;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){he("KeyframeTrack: Time is not a valid number.",this,l,a),t=!1;break}if(o!==null&&o>a){he("KeyframeTrack: Out of order keys.",this,l,a,o),t=!1;break}o=a}if(s!==void 0&&Vm(s))for(let l=0,a=s.length;l!==a;++l){let c=s[l];if(isNaN(c)){he("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===bl,r=t.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=t[l],u=t[l+1];if(c!==u&&(l!==1||c!==t[0]))if(s)a=!0;else{let h=l*n,d=h-n,f=h+n;for(let x=0;x!==n;++x){let S=e[h+x];if(S!==e[d+x]||S!==e[f+x]){a=!0;break}}}if(a){if(l!==o){t[o]=t[l];let h=l*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let l=r*n,a=o*n,c=0;c!==n;++c)e[a+c]=e[l+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,vl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Kn.prototype.ValueTypeName="";Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=Dl;As=class extends Kn{constructor(t,e,n){super(t,e,n)}};As.prototype.ValueTypeName="bool";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=Co;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;ec=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}};ec.prototype.ValueTypeName="color";nc=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}};nc.prototype.ValueTypeName="number";ic=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-e)/(s-e),c=t*l;for(let u=c+l;c!==u;c+=4)qe.slerpFlat(r,0,o,c-l,o,c,a);return r}},$o=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ic(this.times,this.values,this.getValueSize(),t)}};$o.prototype.ValueTypeName="quaternion";$o.prototype.InterpolantFactoryMethodSmooth=void 0;Es=class extends Kn{constructor(t,e,n){super(t,e,n)}};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=Co;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;sc=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}};sc.prototype.ValueTypeName="vector";Tl={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(nd(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!nd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};rc=class{constructor(t,e,n){let s=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){l++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,l),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),a?a(u):u},this.setURLModifier=function(u){return a=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],x=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$d=new rc,Hr=class{constructor(t){this.manager=t!==void 0?t:$d,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Hr.DEFAULT_MATERIAL_NAME="__DEFAULT";wr=new WeakMap,oc=class extends Hr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Tl.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let h=wr.get(o);h===void 0&&(h=[],wr.set(o,h)),h.push({onLoad:e,onError:s})}return o}let l=Ir("img");function a(){u(),e&&e(this);let h=wr.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}wr.delete(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),Tl.remove(`image:${t}`);let d=wr.get(this)||[];for(let f=0;f<d.length;f++){let x=d[f];x.onError&&x.onError(h)}wr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){l.removeEventListener("load",a,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Tl.add(`image:${t}`,l),r.manager.itemStart(t),l.fetchPriority=this.priority,l.src=t,l}},jo=class extends Hr{constructor(t){super(t)}load(t,e,n,s){let r=new Cn,o=new oc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(l){r.image=l,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Qo=class extends Rn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ko=class extends Qo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},nu=new de,id=new B,sd=new B,ac=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ss,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;id.setFromMatrixPosition(t.matrixWorld),e.position.copy(id),sd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(sd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){nu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(nu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,l=s?s.w/r.y:1,a=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Pr||t.reversedDepth?e.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),e.multiply(nu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},_l=new B,yl=new qe,Ui=new B,ta=class extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(_l,yl,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_l,yl,Ui.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(_l,yl,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_l,yl,Ui.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},bs=new B,rd=new ht,od=new ht,Dn=class extends ta{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ul*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Rh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ul*2*Math.atan(Math.tan(Rh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bs.x,bs.y).multiplyScalar(-t/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bs.x,bs.y).multiplyScalar(-t/bs.z)}getViewSize(t,e){return this.getViewBounds(t,rd,od),e.subVectors(od,rd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Rh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/a,e-=o.offsetY*n/c,s*=o.width/a,n*=o.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},$s=class extends ta{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,l=s+e,a=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=u*this.view.offsetY,a=l-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},uu=class extends ac{constructor(){super(new $s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ea=class extends Qo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.target=new Rn,this.shadow=new uu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},js=class extends pe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Ar=-90,Er=1,Wr=class extends Rn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dn(Ar,Er,t,e);s.layers=this.layers,this.add(s);let r=new Dn(Ar,Er,t,e);r.layers=this.layers,this.add(r);let o=new Dn(Ar,Er,t,e);o.layers=this.layers,this.add(o);let l=new Dn(Ar,Er,t,e);l.layers=this.layers,this.add(l);let a=new Dn(Ar,Er,t,e);a.layers=this.layers,this.add(a);let c=new Dn(Ar,Er,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,l,a]=e;for(let c of e)this.remove(c);if(t===hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===Pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},lc=class extends Dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},na=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=W0.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};Uu="\\[\\]\\.:\\/",X0=new RegExp("["+Uu+"]","g"),Fu="[^"+Uu+"]",q0="[^"+Uu.replace("\\.","")+"]",Y0=/((?:WC+[\/:])*)/.source.replace("WC",Fu),Z0=/(WCOD+)?/.source.replace("WCOD",q0),J0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fu),$0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fu),j0=new RegExp("^"+Y0+Z0+J0+$0+"$"),Q0=["material","materials","bones","map"],Ml=["__proto__","constructor","prototype"],fu=class{constructor(t,e,n){let s=n||Ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(X0,"")}static parseTrackName(t){let e=j0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Q0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===e||l.uuid===e)return l;let a=n(l.children);if(a)return a}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ml.includes(n)||Ml.includes(e.objectIndex)||Ml.includes(s)||Ml.includes(r)){he("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){he("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){he("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){he("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){he("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){he("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){he("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){he("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;he("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){he("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){he("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){he("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ke.Composite=fu;Ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ke.prototype.GetterByBindingType=[Ke.prototype._getValue_direct,Ke.prototype._getValue_array,Ke.prototype._getValue_arrayElement,Ke.prototype._getValue_toArray];Ke.prototype.SetterByBindingTypeAndVersioning=[[Ke.prototype._setValue_direct,Ke.prototype._setValue_direct_setNeedsUpdate,Ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_array,Ke.prototype._setValue_array_setNeedsUpdate,Ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_arrayElement,Ke.prototype._setValue_arrayElement_setNeedsUpdate,Ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_fromArray,Ke.prototype._setValue_fromArray_setNeedsUpdate,Ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Ty=new Float32Array(1),du=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function vp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ag(i){let t=new WeakMap;function e(a,c){let u=a.array,h=a.usage,d=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,h),a.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=i.HALF_FLOAT;else if(u instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,u){let h=c.array,d=c.updateRanges;if(i.bindBuffer(u,a),d.length===0)i.bufferSubData(u,0,h);else{d.sort(s);let f=0;for(let x=1;x<d.length;x++){let S=d[f],p=d[x];p.start<=S.start+S.count+1?S.count=Math.max(S.count,p.start+p.count-S.start):(++f,d[f]=p)}d.length=f+1;for(let x=0,S=d.length;x<S;x++){let p=d[x];i.bufferSubData(u,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a,c){return a.start-c.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function l(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let u=t.get(a);if(u===void 0)t.set(a,e(a,c));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,c),u.version=a.version}}return{get:r,remove:o,update:l}}function Qc(i,t,e){return new Ma(i,{minFilter:er,generateMipmaps:t,type:fn,colorSpace:Ro,depthBuffer:e})}function jr(i,t,e){return new Fe({name:i,uniforms:t,vertexShader:be.cube_vert,fragmentShader:e,side:wn,blending:cs,depthTest:!1,depthWrite:!1})}function jd(i){return jr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Qd(i){return jr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function Hx(){return jr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function Xx(i,t,e,n,s,r){let o=new Ut(0),l=s===!0?0:1,a,c,u=null,h=0,d=null,f=new WeakMap,x=null;function S(y){let v=y.isScene===!0?y.background:null;if(v&&v.isTexture){let g=v.mapping;(g===hs||g===Rs||g===ca||g===ha)&&y.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=p(y):v=t.get(v)}return v}function p(y){let v=y.background,g=f.get(y);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(y,g));let T=y.backgroundBlurriness;if(g.texture!==v||g.version!==v.pmremVersion||g.blurriness!==T){let A=v.image;if(!(A&&(v.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;x===null&&(x=new Gu(i)),g.renderTarget=x.fromTexture(v,T,g.renderTarget),g.texture!==v&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),v.addEventListener("dispose",g.onTextureDispose),g.texture=v),g.version=v.pmremVersion,g.blurriness=T}return g.renderTarget.texture}function m(y){let v=!1,g=S(y);g===null?b(o,l):g&&g.isColor&&(b(g,1),v=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(y,v){let g=S(v);g&&g.isCubeTexture?(c===void 0&&(c=new Xt(new Pn(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:ir(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Wx.makeRotationFromEuler(v.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(_p),c.material.toneMapped=Ae.getTransfer(g.colorSpace)!==ke,(u!==g||h!==g.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=g,h=g.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(a===void 0&&(a=new Xt(new Fn(2,2),new Fe({name:"BackgroundMaterial",uniforms:ir(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:Cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=g,a.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,a.material.toneMapped=Ae.getTransfer(g.colorSpace)!==ke,g.matrixAutoUpdate===!0&&g.updateMatrix(),a.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||h!==g.version||d!==i.toneMapping)&&(a.material.needsUpdate=!0,u=g,h=g.version,d=i.toneMapping),a.layers.enableAll(),y.unshift(a,a.geometry,a.material,0,0,null))}function b(y,v){y.getRGB(Jc,Du(i)),e.buffers.color.setClear(Jc.r,Jc.g,Jc.b,v,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),f=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),l=v,b(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,b(o,l)},render:m,addToRenderList:M,dispose:_}}function qx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function l(R,C,E,I,N){let D=!1,k=h(R,I,E,C);r!==k&&(r=k,c(r.object)),D=f(R,I,E,N),D&&x(R,I,E,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,_(R,C,E,I),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function a(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function u(R){return i.deleteVertexArray(R)}function h(R,C,E,I){let N=I.wireframe===!0,D=n[C.id];D===void 0&&(D={},n[C.id]=D);let k=R.isInstancedMesh===!0?R.id:0,O=D[k];O===void 0&&(O={},D[k]=O);let U=O[E.id];U===void 0&&(U={},O[E.id]=U);let V=U[N];return V===void 0&&(V=d(a()),U[N]=V),V}function d(R){let C=[],E=[],I=[];for(let N=0;N<e;N++)C[N]=0,E[N]=0,I[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:E,attributeDivisors:I,object:R,attributes:{},index:null}}function f(R,C,E,I){let N=r.attributes,D=C.attributes,k=0,O=E.getAttributes();for(let U in O)if(O[U].location>=0){let J=N[U],it=D[U];if(it===void 0&&(U==="instanceMatrix"&&R.instanceMatrix&&(it=R.instanceMatrix),U==="instanceColor"&&R.instanceColor&&(it=R.instanceColor)),J===void 0||J.attribute!==it||it&&J.data!==it.data)return!0;k++}return r.attributesNum!==k||r.index!==I}function x(R,C,E,I){let N={},D=C.attributes,k=0,O=E.getAttributes();for(let U in O)if(O[U].location>=0){let J=D[U];J===void 0&&(U==="instanceMatrix"&&R.instanceMatrix&&(J=R.instanceMatrix),U==="instanceColor"&&R.instanceColor&&(J=R.instanceColor));let it={};it.attribute=J,J&&J.data&&(it.data=J.data),N[U]=it,k++}r.attributes=N,r.attributesNum=k,r.index=I}function S(){let R=r.newAttributes;for(let C=0,E=R.length;C<E;C++)R[C]=0}function p(R){m(R,0)}function m(R,C){let E=r.newAttributes,I=r.enabledAttributes,N=r.attributeDivisors;E[R]=1,I[R]===0&&(i.enableVertexAttribArray(R),I[R]=1),N[R]!==C&&(i.vertexAttribDivisor(R,C),N[R]=C)}function M(){let R=r.newAttributes,C=r.enabledAttributes;for(let E=0,I=C.length;E<I;E++)C[E]!==R[E]&&(i.disableVertexAttribArray(E),C[E]=0)}function b(R,C,E,I,N,D,k){k===!0?i.vertexAttribIPointer(R,C,E,N,D):i.vertexAttribPointer(R,C,E,I,N,D)}function _(R,C,E,I){S();let N=I.attributes,D=E.getAttributes(),k=C.defaultAttributeValues;for(let O in D){let U=D[O];if(U.location>=0){let V=N[O];if(V===void 0&&(O==="instanceMatrix"&&R.instanceMatrix&&(V=R.instanceMatrix),O==="instanceColor"&&R.instanceColor&&(V=R.instanceColor)),V!==void 0){let J=V.normalized,it=V.itemSize,dt=t.get(V);if(dt===void 0)continue;let W=dt.buffer,st=dt.type,pt=dt.bytesPerElement,mt=st===i.INT||st===i.UNSIGNED_INT||V.gpuType===uc;if(V.isInterleavedBufferAttribute){let at=V.data,ot=at.isInterleavedBuffer===!0?at.stride:at.itemSize,Lt=V.offset;if(at.isInstancedInterleavedBuffer||at.isInstancedBufferAttribute){for(let Tt=0;Tt<U.locationSize;Tt++)m(U.location+Tt,at.meshPerAttribute);R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Tt=0;Tt<U.locationSize;Tt++)p(U.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Tt=0;Tt<U.locationSize;Tt++)b(U.location+Tt,it/U.locationSize,st,J,ot*pt,(Lt+it/U.locationSize*Tt)*pt,mt)}else{if(V.isInstancedBufferAttribute){for(let at=0;at<U.locationSize;at++)m(U.location+at,V.meshPerAttribute);R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let at=0;at<U.locationSize;at++)p(U.location+at);i.bindBuffer(i.ARRAY_BUFFER,W);for(let at=0;at<U.locationSize;at++)b(U.location+at,it/U.locationSize,st,J,it*pt,it/U.locationSize*at*pt,mt)}}else if(k!==void 0){let J=k[O];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(U.location,J);break;case 3:i.vertexAttrib3fv(U.location,J);break;case 4:i.vertexAttrib4fv(U.location,J);break;default:i.vertexAttrib1fv(U.location,J)}}}}M()}function y(){A();for(let R in n){let C=n[R];for(let E in C){let I=C[E];for(let N in I){let D=I[N];for(let k in D)u(D[k].object),delete D[k];delete I[N]}}delete n[R]}}function v(R){if(n[R.id]===void 0)return;let C=n[R.id];for(let E in C){let I=C[E];for(let N in I){let D=I[N];for(let k in D)u(D[k].object),delete D[k];delete I[N]}}delete n[R.id]}function g(R){for(let C in n){let E=n[C];for(let I in E){let N=E[I];if(N[R.id]===void 0)continue;let D=N[R.id];for(let k in D)u(D[k].object),delete D[k];delete N[R.id]}}}function T(R){for(let C in n){let E=n[C],I=R.isInstancedMesh===!0?R.id:0,N=E[I];if(N!==void 0){for(let D in N){let k=N[D];for(let O in k)u(k[O].object),delete k[O];delete N[D]}delete E[I],Object.keys(E).length===0&&delete n[C]}}}function A(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:A,resetDefaultState:w,dispose:y,releaseStatesOfGeometry:v,releaseStatesOfObject:T,releaseStatesOfProgram:g,initAttributes:S,enableAttribute:p,disableUnusedAttributes:M}}function Yx(i,t,e){let n;function s(a){n=a}function r(a,c){i.drawArrays(n,a,c),e.update(c,n,1)}function o(a,c,u){u!==0&&(i.drawArraysInstanced(n,a,c,u),e.update(c,n,u))}function l(a,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function Zx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==Ei&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(g){let T=g===fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Bn&&g!==kn&&!T&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=a(c);u!==c&&(ce("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:_,maxSamples:y,samples:v}}function Jx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Jn,l=new me,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){let x=h.clippingPlanes,S=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!s||x===null||x.length===0||r&&!p)r?u(null):c();else{let M=r?0:n,b=M*4,_=m.clippingState||null;a.value=_,_=u(x,d,b,f);for(let y=0;y!==b;++y)_[y]=e[y];m.clippingState=_,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=M}};function c(){a.value!==e&&(a.value=e,a.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,x){let S=h!==null?h.length:0,p=null;if(S!==0){if(p=a.value,x!==!0||p===null){let m=f+S*4,M=d.matrixWorldInverse;l.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let b=0,_=f;b!==S;++b,_+=4)o.copy(h[b]).applyMatrix4(M,l),o.normal.toArray(p,_),p[_+3]=o.constant}a.value=p,a.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,p}}function ev(){return jr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yp}u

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
	`)}function nv(){return jr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Mp}},`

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
	`)}function iv(){return jr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${jx}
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
	`)}function sv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===ca||f===ha)if(t.has(d)){let x=t.get(d).texture;return l(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let S=new Ma(x.height);return S.fromEquirectangularTexture(i,d),t.set(d,S),d.addEventListener("dispose",c),l(S.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,x=f===ca||f===ha,S=f===hs||f===Rs;if(x||S){let p=e.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new $r(i)),p=x?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let M=d.image;return x&&M&&M.height>0||S&&M&&a(M)?(n===null&&(n=new $r(i)),p=x?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function l(d,f){return f===ca?d.mapping=hs:f===ha&&(d.mapping=Rs),d}function a(d){let f=0,x=6;for(let S=0;S<x;S++)d[S]!==void 0&&f++;return f===x}function c(d){let f=d.target;f.removeEventListener("dispose",c);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function rv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ki("WebGLRenderer: "+n+" extension not supported."),s}}}function ov(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function l(x){a(x.target)}function a(x){x.index!==null&&t.remove(x.index);for(let p in x.attributes)t.remove(x.attributes[p]);x.removeEventListener("dispose",l),delete s[x.id],o.unregister(x);let S=r.get(x);S&&(t.remove(S),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,S){return s[S.id]!==void 0||(S.addEventListener("dispose",l),s[S.id]=new WeakRef(S),o.register(S,S.id,S),e.memory.geometries++),S}function u(x){let S=x.attributes;for(let p in S)t.update(S[p],i.ARRAY_BUFFER)}function h(x){let S=x.index,p=x.attributes.position,m=0;if(p===void 0)return;let M=S!==null?S.count:p.count-1,b=p.count>=65535?kr:Fr,_=new b(Math.ceil(M/3)*6,1),y=_.array;if(S!==null){let g=S.array;m=S.version;for(let T=0,A=0;T<M;T+=3){let w=g[T+0],R=g[T+1],C=g[T+2];y[A++]=w,y[A++]=R,y[A++]=R,y[A++]=C,y[A++]=C,y[A++]=w}}else{m=p.version;for(let g=0,T=0;g<M;g+=3){let A=g+0,w=g+1,R=g+2;y[T++]=A,y[T++]=w,y[T++]=w,y[T++]=R,y[T++]=R,y[T++]=A}}_.version=m;let v=r.get(x);v&&t.remove(v),r.set(x,_)}function d(x){let S=r.get(x);if(S){let p=x.index;p!==null&&S.version<p.version&&h(x)}else h(x);return r.get(x)}function f(){for(let x in s){let S=s[x].deref();S!==void 0&&a(S)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function av(i,t,e){let n;function s(h){n=h}let r,o;function l(h){r=h.type,o=h.bytesPerElement}function a(h,d){i.drawElements(n,d,r,h*o),e.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*o,f),e.update(d,n,f))}function u(h,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let S=0;for(let p=0;p<f;p++)S+=d[p];e.update(S,n,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=u}function lv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:he("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function cv(i,t,e){let n=new WeakMap,s=new Ve;function r(o,l,a){let c=o.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(l);if(d===void 0||d.count!==h){let A=function(){g.dispose(),n.delete(l),l.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let f=l.morphAttributes.position!==void 0,x=l.morphAttributes.normal!==void 0,S=l.morphAttributes.color!==void 0,p=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],M=l.morphAttributes.color||[],b=0;f===!0&&(b=1),x===!0&&(b=2),S===!0&&(b=3);let _=l.attributes.position.count*b,y=1;_>t.maxTextureSize&&(y=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let v=new Float32Array(_*y*4*h),g=new Io(v,_,y,h);g.type=kn,g.needsUpdate=!0;let T=b*4;for(let w=0;w<h;w++){let R=p[w],C=m[w],E=M[w],I=_*y*4*w;for(let N=0;N<R.count;N++){let D=N*T;f===!0&&(s.fromBufferAttribute(R,N),v[I+D+0]=s.x,v[I+D+1]=s.y,v[I+D+2]=s.z,v[I+D+3]=0),x===!0&&(s.fromBufferAttribute(C,N),v[I+D+4]=s.x,v[I+D+5]=s.y,v[I+D+6]=s.z,v[I+D+7]=0),S===!0&&(s.fromBufferAttribute(E,N),v[I+D+8]=s.x,v[I+D+9]=s.y,v[I+D+10]=s.z,v[I+D+11]=E.itemSize===4?s.w:1)}}d={count:h,texture:g,size:new ht(_,y)},n.set(l,d),l.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let S=0;S<c.length;S++)f+=c[S];let x=l.morphTargetsRelative?1:1-f;a.getUniforms().setValue(i,"morphTargetBaseInfluence",x),a.getUniforms().setValue(i,"morphTargetInfluences",c)}a.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),a.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function hv(i,t,e,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,d=t.get(c,h);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function l(){r=new WeakMap}function a(c){let u=c.target;u.removeEventListener("dispose",a),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:l}}function fv(i,t,e,n,s,r){let o=new an(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,c=null,u=new pe;u.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new zt([0,2,0,0,2,0],2));let h=new Vr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Xt(u,h),f=new $s(-1,1,1,-1,0,1),x=null,S=null,p=!1,m,M=null,b=[],_=!1,y=performance.now();this.setSize=function(v,g){o.setSize(v,g),l!==null&&l.setSize(v,g),a!==null&&a.setSize(v,g);for(let T=0;T<b.length;T++){let A=b[T];A.setSize&&A.setSize(v,g)}},this.setEffects=function(v){b=v,_=b.length>0&&b[0].isRenderPass===!0;let g=o.width,T=o.height;b.length>0&&l===null&&(l=new an(g,T,{type:fn,depthBuffer:!1,stencilBuffer:!1}),a=new an(g,T,{type:fn,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&b.some(w=>w.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&c===null&&(c=new as(g,T),r===!0&&(c.format=Xi,c.type=nr)),o.dispose(),o.depthTexture=A?c:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let w=0;w<b.length;w++){let R=b[w];R.setSize&&R.setSize(g,T),A&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(v,g){if(p||v.toneMapping===Wi&&b.length===0)return!1;if(M=g,g!==null){let T=g.width,A=g.height;(o.width!==T||o.height!==A)&&this.setSize(T,A)}return _===!1&&v.setRenderTarget(o),m=v.toneMapping,v.toneMapping=Wi,!0},this.hasRenderPass=function(){return _},this.end=function(v){v.toneMapping=m,p=!0;let g=performance.now(),T=(g-y)/1e3;y=g;let A=o,w=l;for(let R=0;R<b.length;R++){let C=b[R];C.enabled!==!1&&(C.render(v,w,A,T),C.needsSwap!==!1&&(A=w,w=w===l?a:l))}if(x!==v.outputColorSpace||S!==v.toneMapping){x=v.outputColorSpace,S=v.toneMapping,h.defines={},Ae.getTransfer(x)===ke&&(h.defines.SRGB_TRANSFER="");let R=uv[S];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=A.texture,v.setRenderTarget(M),v.render(d,f),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}function Qr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ep[s];if(r===void 0&&(r=new Float32Array(s),ep[s]=r),t!==0){n.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(r,l)}return r}function vn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function _n(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function th(i,t){let e=np[t];e===void 0&&(e=new Int32Array(t),np[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function dv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2fv(this.addr,t),_n(e,t)}}function mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(vn(e,t))return;i.uniform3fv(this.addr,t),_n(e,t)}}function gv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4fv(this.addr,t),_n(e,t)}}function xv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),_n(e,t)}else{if(vn(e,n))return;rp.set(n),i.uniformMatrix2fv(this.addr,!1,rp),_n(e,n)}}function vv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),_n(e,t)}else{if(vn(e,n))return;sp.set(n),i.uniformMatrix3fv(this.addr,!1,sp),_n(e,n)}}function _v(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),_n(e,t)}else{if(vn(e,n))return;ip.set(n),i.uniformMatrix4fv(this.addr,!1,ip),_n(e,n)}}function yv(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2iv(this.addr,t),_n(e,t)}}function bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;i.uniform3iv(this.addr,t),_n(e,t)}}function Sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4iv(this.addr,t),_n(e,t)}}function Tv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function wv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2uiv(this.addr,t),_n(e,t)}}function Av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;i.uniform3uiv(this.addr,t),_n(e,t)}}function Ev(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4uiv(this.addr,t),_n(e,t)}}function eh(i){return i.version===0&&(i.compareFunction=Ru,i.needsUpdate=!0),i}function Cv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=eh(Sp):r=bp,e.setTexture2D(t||r,s)}function Rv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ap,s)}function Pv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=eh(Tp):r=Ep,e.setTextureCube(t||r,s)}function Iv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||wp,s)}function Lv(i){switch(i){case 5126:return dv;case 35664:return pv;case 35665:return mv;case 35666:return gv;case 35674:return xv;case 35675:return vv;case 35676:return _v;case 5124:case 35670:return yv;case 35667:case 35671:return Mv;case 35668:case 35672:return bv;case 35669:case 35673:return Sv;case 5125:return Tv;case 36294:return wv;case 36295:return Av;case 36296:return Ev;case 35678:case 36198:case 36298:case 36306:case 35682:return Cv;case 35679:case 36299:case 36307:return Rv;case 35680:case 36300:case 36308:case 36293:return Pv;case 36289:case 36303:case 36311:case 36292:return Iv}}function Nv(i,t){i.uniform1fv(this.addr,t)}function Dv(i,t){let e=Qr(t,this.size,2);i.uniform2fv(this.addr,e)}function Uv(i,t){let e=Qr(t,this.size,3);i.uniform3fv(this.addr,e)}function Fv(i,t){let e=Qr(t,this.size,4);i.uniform4fv(this.addr,e)}function kv(i,t){let e=Qr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function zv(i,t){let e=Qr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ov(i,t){let e=Qr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Bv(i,t){i.uniform1iv(this.addr,t)}function Gv(i,t){i.uniform2iv(this.addr,t)}function Vv(i,t){i.uniform3iv(this.addr,t)}function Hv(i,t){i.uniform4iv(this.addr,t)}function Wv(i,t){i.uniform1uiv(this.addr,t)}function Xv(i,t){i.uniform2uiv(this.addr,t)}function qv(i,t){i.uniform3uiv(this.addr,t)}function Yv(i,t){i.uniform4uiv(this.addr,t)}function Zv(i,t,e){let n=this.cache,s=t.length,r=th(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=eh(Sp):o=bp;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||o,r[l])}function Jv(i,t,e){let n=this.cache,s=t.length,r=th(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ap,r[o])}function $v(i,t,e){let n=this.cache,s=t.length,r=th(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=eh(Tp):o=Ep;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||o,r[l])}function jv(i,t,e){let n=this.cache,s=t.length,r=th(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||wp,r[o])}function Qv(i){switch(i){case 5126:return Nv;case 35664:return Dv;case 35665:return Uv;case 35666:return Fv;case 35674:return kv;case 35675:return zv;case 35676:return Ov;case 5124:case 35670:return Bv;case 35667:case 35671:return Gv;case 35668:case 35672:return Vv;case 35669:case 35673:return Hv;case 5125:return Wv;case 36294:return Xv;case 36295:return qv;case 36296:return Yv;case 35678:case 36198:case 36298:case 36306:case 35682:return Zv;case 35679:case 36299:case 36307:return Jv;case 35680:case 36300:case 36308:case 36293:return $v;case 36289:case 36303:case 36311:case 36292:return jv}}function op(i,t){i.seq.push(t),i.map[t.id]=t}function Kv(i,t,e){let n=i.name,s=n.length;for(Ou.lastIndex=0;;){let r=Ou.exec(n),o=Ou.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===s){op(e,c===void 0?new Vu(l,i,t):new Hu(l,i,t));break}else{let h=e.map[l];h===void 0&&(h=new Wu(l),op(e,h)),e=h}}}function ap(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function n_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}function i_(i){Ae._getMatrix(lp,Ae.workingColorSpace,i);let t=`mat3( ${lp.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(i)){case Po:return[t,"LinearTransferOETF"];case ke:return[t,"sRGBTransferOETF"];default:return ce("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function cp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+n_(i.getShaderSource(t),l)}else return r}function s_(i,t){let e=i_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function o_(i,t){let e=r_[t];return e===void 0?(ce("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function a_(){Ae.getLuminanceCoefficients($c);let i=$c.x.toFixed(4),t=$c.y.toFixed(4),e=$c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ya).join(`
`)}function c_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function h_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function ya(i){return i!==""}function hp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function up(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Xu(i){return i.replace(u_,f_)}function f_(i,t){let e=be[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Xu(e)}function fp(i){return i.replace(d_,p_)}function p_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function g_(i){return m_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function v_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":x_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function y_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":__[i.combine]||"ENVMAP_BLENDING_NONE"}function M_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,l=e.fragmentShader,a=g_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=v_(e),h=y_(e),d=l_(e),f=c_(r),x=s.createProgram(),S,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ya).join(`
`),S.length>0&&(S+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ya).join(`
`),p.length>0&&(p+=`
`)):(S=[dp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ya).join(`
`),p=[dp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wi?"#define TONE_MAPPING":"",e.toneMapping!==Wi?be.tonemapping_pars_fragment:"",e.toneMapping!==Wi?o_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",be.colorspace_pars_fragment,s_("linearToOutputTexel",e.outputColorSpace),a_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ya).join(`
`)),o=Xu(o),o=hp(o,e),o=up(o,e),l=Xu(l),l=hp(l,e),l=up(l,e),o=fp(o),l=fp(l),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,S=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,p=["#define varying in",e.glslVersion===Pu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=m+S+o,b=m+p+l,_=ap(s,s.VERTEX_SHADER,M),y=ap(s,s.FRAGMENT_SHADER,b);s.attachShader(x,_),s.attachShader(x,y),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function v(w){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(x)||"",C=s.getShaderInfoLog(_)||"",E=s.getShaderInfoLog(y)||"",I=R.trim(),N=C.trim(),D=E.trim(),k=!0,O=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,_,y);else{let U=cp(s,_,"vertex"),V=cp(s,y,"fragment");he("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+I+`
`+U+`
`+V)}else I!==""?ce("WebGLProgram: Program Info Log:",I):(N===""||D==="")&&(O=!1);O&&(w.diagnostics={runnable:k,programLog:I,vertexShader:{log:N,prefix:S},fragmentShader:{log:D,prefix:p}})}s.deleteShader(_),s.deleteShader(y),g=new Jr(s,x),T=h_(s,x)}let g;this.getUniforms=function(){return g===void 0&&v(this),g};let T;this.getAttributes=function(){return T===void 0&&v(this),T};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(x,t_)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=e_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=_,this.fragmentShader=y,this}function S_(i){return i===Ps||i===ma||i===ga}function T_(i,t,e,n,s,r){let o=new Lo,l=new qu,a=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return a.add(g),g===0?"uv":`uv${g}`}function x(g,T,A,w,R,C){let E=w.fog,I=R.geometry,N=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?w.environment:null,D=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,k=t.get(g.envMap||N,D),O=d[g.type],U=n.precision;g.precision!==null&&(U=n.getMaxPrecision(g.precision),U!==g.precision&&ce("WebGLProgram.getParameters:",g.precision,"not supported, using",U,"instead."));let V=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,J=V!==void 0?V.length:0,it=0;I.morphAttributes.position!==void 0&&(it=1),I.morphAttributes.normal!==void 0&&(it=2),I.morphAttributes.color!==void 0&&(it=3);let dt,W,st,pt;if(O){let It=Yi[O];dt=It.vertexShader,W=It.fragmentShader}else{dt=g.vertexShader,W=g.fragmentShader;let It=l.getVertexShaderStage(g),fe=l.getFragmentShaderStage(g);l.update(g,It,fe),st=It.id,pt=fe.id}let mt=i.getRenderTarget(),at=i.state.buffers.depth.getReversed(),ot=R.isInstancedMesh===!0,Lt=R.isBatchedMesh===!0,Tt=!!g.map,kt=!!g.matcap,ee=!!k,ct=ee&&k.isPMREMTexture===!0,yt=!!g.aoMap,Mt=!!g.lightMap,Z=!!g.bumpMap&&g.wireframe===!1,Ct=!!g.normalMap,Gt=!!g.displacementMap,Nt=!!g.emissiveMap,qt=!!g.metalnessMap,ge=!!g.roughnessMap,ve=g.anisotropy>0,X=g.clearcoat>0,$t=g.diffuseRoughness>0,le=g.dispersion>0,we=g.retroreflectivity>0,bt=g.iridescence>0,Xe=g.sheen>0,Ot=g.transmission>0,re=ve&&!!g.anisotropyMap,F=X&&!!g.clearcoatMap,P=X&&!!g.clearcoatNormalMap,$=X&&!!g.clearcoatRoughnessMap,H=$t&&!!g.diffuseRoughnessMap,Y=bt&&!!g.iridescenceMap,lt=bt&&!!g.iridescenceThicknessMap,ft=Xe&&!!g.sheenColorMap,K=Xe&&!!g.sheenRoughnessMap,j=!!g.specularMap,gt=!!g.specularColorMap,Rt=!!g.specularIntensityMap,G=Ot&&!!g.transmissionMap,nt=Ot&&!!g.thicknessMap,ut=!!g.gradientMap,_t=!!g.alphaMap,wt=g.alphaTest>0,Pt=!!g.alphaHash,te=!!g.extensions,xt=Wi;g.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(xt=i.toneMapping);let jt=ct?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Vt={shaderID:O,shaderType:g.type,shaderName:g.name,vertexShader:dt,fragmentShader:W,defines:g.defines,customVertexShaderID:st,customFragmentShaderID:pt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:U,batching:Lt,batchingColor:Lt&&R._colorsTexture!==null,instancing:ot,instancingColor:ot&&R.instanceColor!==null,instancingMorph:ot&&R.morphTexture!==null,outputColorSpace:mt===null?i.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:Ae.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Tt,matcap:kt,envMap:ee,envMapMode:ee&&k.mapping,envMapPMREM:ct,envMapMaxLod:ct?jt.length-1:null,envMapSize:ct?jt[0].width:null,aoMap:yt,lightMap:Mt,bumpMap:Z,normalMap:Ct,displacementMap:Gt,emissiveMap:Nt,normalMapObjectSpace:Ct&&g.normalMapType===Ld,normalMapTangentSpace:Ct&&g.normalMapType===xa,packedNormalMap:Ct&&g.normalMapType===xa&&S_(g.normalMap.format),metalnessMap:qt,roughnessMap:ge,anisotropy:ve,anisotropyMap:re,clearcoat:X,clearcoatMap:F,clearcoatNormalMap:P,clearcoatRoughnessMap:$,diffuseRoughness:$t,diffuseRoughnessMap:H,dispersion:le,retroreflection:we,iridescence:bt,iridescenceMap:Y,iridescenceThicknessMap:lt,sheen:Xe,sheenColorMap:ft,sheenRoughnessMap:K,specularMap:j,specularColorMap:gt,specularIntensityMap:Rt,transmission:Ot,transmissionMap:G,thicknessMap:nt,gradientMap:ut,opaque:g.transparent===!1&&g.blending===qr&&g.alphaToCoverage===!1,alphaMap:_t,alphaTest:wt,alphaHash:Pt,combine:g.combine,mapUv:Tt&&f(g.map.channel),aoMapUv:yt&&f(g.aoMap.channel),lightMapUv:Mt&&f(g.lightMap.channel),bumpMapUv:Z&&f(g.bumpMap.channel),normalMapUv:Ct&&f(g.normalMap.channel),displacementMapUv:Gt&&f(g.displacementMap.channel),emissiveMapUv:Nt&&f(g.emissiveMap.channel),metalnessMapUv:qt&&f(g.metalnessMap.channel),roughnessMapUv:ge&&f(g.roughnessMap.channel),anisotropyMapUv:re&&f(g.anisotropyMap.channel),clearcoatMapUv:F&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:P&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:H&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:Y&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(g.sheenRoughnessMap.channel),specularMapUv:j&&f(g.specularMap.channel),specularColorMapUv:gt&&f(g.specularColorMap.channel),specularIntensityMapUv:Rt&&f(g.specularIntensityMap.channel),transmissionMapUv:G&&f(g.transmissionMap.channel),thicknessMapUv:nt&&f(g.thicknessMap.channel),alphaMapUv:_t&&f(g.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Ct||ve),vertexNormals:!!I.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!I.attributes.uv&&(Tt||_t),fog:!!E,useFog:g.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||I.attributes.normal===void 0&&Ct===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:at,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:it,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(It=>It.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:xt,decodeVideoTexture:Tt&&g.map.isVideoTexture===!0&&Ae.getTransfer(g.map.colorSpace)===ke,decodeVideoTextureEmissive:Nt&&g.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(g.emissiveMap.colorSpace)===ke,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ne,flipSided:g.side===wn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:te&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&g.extensions.multiDraw===!0||Lt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Vt.vertexUv1s=a.has(1),Vt.vertexUv2s=a.has(2),Vt.vertexUv3s=a.has(3),a.clear(),Vt}function S(g){let T=[];if(g.shaderID?T.push(g.shaderID):(T.push(g.customVertexShaderID),T.push(g.customFragmentShaderID)),g.defines!==void 0)for(let A in g.defines)T.push(A),T.push(g.defines[A]);return g.isRawShaderMaterial===!1&&(p(T,g),m(T,g)),T.push(g.customProgramCacheKey),T.join()}function p(g,T){g.push(T.precision),g.push(T.outputColorSpace),g.push(T.envMapMode),g.push(T.envMapPMREM),g.push(T.envMapMaxLod),g.push(T.envMapSize),g.push(T.mapUv),g.push(T.alphaMapUv),g.push(T.lightMapUv),g.push(T.aoMapUv),g.push(T.bumpMapUv),g.push(T.normalMapUv),g.push(T.displacementMapUv),g.push(T.emissiveMapUv),g.push(T.metalnessMapUv),g.push(T.roughnessMapUv),g.push(T.anisotropyMapUv),g.push(T.clearcoatMapUv),g.push(T.clearcoatNormalMapUv),g.push(T.clearcoatRoughnessMapUv),g.push(T.diffuseRoughnessMapUv),g.push(T.iridescenceMapUv),g.push(T.iridescenceThicknessMapUv),g.push(T.sheenColorMapUv),g.push(T.sheenRoughnessMapUv),g.push(T.specularMapUv),g.push(T.specularColorMapUv),g.push(T.specularIntensityMapUv),g.push(T.transmissionMapUv),g.push(T.thicknessMapUv),g.push(T.combine),g.push(T.fogExp2),g.push(T.sizeAttenuation),g.push(T.morphTargetsCount),g.push(T.numSunLights),g.push(T.numDirLights),g.push(T.numPointLights),g.push(T.numSpotLights),g.push(T.numSpotLightMaps),g.push(T.numHemiLights),g.push(T.numRectAreaLights),g.push(T.numSunLightShadows),g.push(T.numDirLightShadows),g.push(T.numPointLightShadows),g.push(T.numSpotLightShadows),g.push(T.numSpotLightShadowsWithMaps),g.push(T.numLightProbeGrids),g.push(T.shadowMapType),g.push(T.toneMapping),g.push(T.numClippingPlanes),g.push(T.numClipIntersection),g.push(T.depthPacking)}function m(g,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function M(g){let T=d[g.type],A;if(T){let w=Yi[T];A=Ci.clone(w.uniforms)}else A=g.uniforms;return A}function b(g,T){let A=u.get(T);return A!==void 0?++A.usedTimes:(A=new M_(i,T,g,s),c.push(A),u.set(T,A)),A}function _(g){if(--g.usedTimes===0){let T=c.indexOf(g);c[T]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function y(g){l.remove(g)}function v(){l.dispose()}return{getParameters:x,getProgramCacheKey:S,getUniforms:M,acquireProgram:b,releaseProgram:_,releaseShaderCache:y,programs:c,dispose:v}}function w_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,a){i.get(o)[l]=a}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function A_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function pp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function mp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function l(d,f,x,S,p,m){let M=i[t];return M===void 0?(M={id:d.id,object:d,geometry:f,material:x,materialVariant:o(d),groupOrder:S,renderOrder:d.renderOrder,z:p,group:m},i[t]=M):(M.id=d.id,M.object=d,M.geometry=f,M.material=x,M.materialVariant=o(d),M.groupOrder=S,M.renderOrder=d.renderOrder,M.z=p,M.group=m),t++,M}function a(d,f,x,S,p,m,M){M.reversedDepth===!0&&(p=-p);let b=l(d,f,x,S,p,m);x.transmission>0?n.push(b):x.transparent===!0?s.push(b):e.push(b)}function c(d,f,x,S,p,m){let M=l(d,f,x,S,p,m);x.transmission>0?n.unshift(M):x.transparent===!0?s.unshift(M):e.unshift(M)}function u(d,f){e.length>1&&e.sort(d||A_),n.length>1&&n.sort(f||pp),s.length>1&&s.sort(f||pp)}function h(){for(let d=t,f=i.length;d<f;d++){let x=i[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:u}}function E_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new mp,i.set(n,[o])):s>=r.length?(o=new mp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function C_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new Ut};break;case"SpotLight":e={position:new B,direction:new B,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function R_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function I_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function L_(i){let t=new C_,e=R_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new de,o=new de;function l(c){let u=0,h=0,d=0,f=0,x=0,S=0,p=0,m=0,M=0,b=0,_=0,y=0,v=0,g=0,T=0,A=0;c.sort(I_);for(let R=0,C=c.length;R<C;R++){let E=c[R],I=E.color,N=E.intensity,D=E.distance,k=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===Ps?k=E.shadow.map.texture:k=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)u+=I.r*N,h+=I.g*N,d+=I.b*N;else if(E.isSunLight){let O=t.get(E);if(O.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let U=E.shadow,V=e.get(E);V.shadowIntensity=U.intensity,V.shadowBias=U.bias,V.shadowNormalBias=U.normalBias,V.shadowRadius=U.radius,V.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),n.sunShadow[x]=V,n.sunShadowMap[x]=k;let J=U.getViewportCount();for(let it=0;it<J;it++)n.sunShadowMatrix[S+it]=U.getMatrix(it),n.sunShadowCascade[S+it]=U._cascadeData[it];S+=J,x++}n.sun[f]=O,f++}else if(E.isDirectionalLight){let O=t.get(E);if(O.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let U=E.shadow,V=e.get(E);V.shadowIntensity=U.intensity,V.shadowBias=U.bias,V.shadowNormalBias=U.normalBias,V.shadowRadius=U.radius,V.shadowMapSize=U.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=k,n.directionalShadowMatrix[p]=E.shadow.matrix,y++}n.directional[p]=O,p++}else if(E.isSpotLight){let O=t.get(E);O.position.setFromMatrixPosition(E.matrixWorld),O.color.copy(I).multiplyScalar(N),O.distance=D,O.coneCos=Math.cos(E.angle),O.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),O.decay=E.decay,n.spot[M]=O;let U=E.shadow;if(E.map&&(n.spotLightMap[T]=E.map,T++,U.updateMatrices(E),E.castShadow&&A++),n.spotLightMatrix[M]=U.matrix,E.castShadow){let V=e.get(E);V.shadowIntensity=U.intensity,V.shadowBias=U.bias,V.shadowNormalBias=U.normalBias,V.shadowRadius=U.radius,V.shadowMapSize=U.mapSize,n.spotShadow[M]=V,n.spotShadowMap[M]=k,g++}M++}else if(E.isRectAreaLight){let O=t.get(E);O.color.copy(I).multiplyScalar(N),O.halfWidth.set(E.width*.5,0,0),O.halfHeight.set(0,E.height*.5,0),n.rectArea[b]=O,b++}else if(E.isPointLight){let O=t.get(E);if(O.color.copy(E.color).multiplyScalar(E.intensity),O.distance=E.distance,O.decay=E.decay,E.castShadow){let U=E.shadow,V=e.get(E);V.shadowIntensity=U.intensity,V.shadowBias=U.bias,V.shadowNormalBias=U.normalBias,V.shadowRadius=U.radius,V.shadowMapSize=U.mapSize,V.shadowCameraNear=U.camera.near,V.shadowCameraFar=U.camera.far,n.pointShadow[m]=V,n.pointShadowMap[m]=k,n.pointShadowMatrix[m]=E.shadow.matrix,v++}n.point[m]=O,m++}else if(E.isHemisphereLight){let O=t.get(E);O.skyColor.copy(E.color).multiplyScalar(N),O.groundColor.copy(E.groundColor).multiplyScalar(N),n.hemi[_]=O,_++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let w=n.hash;(w.sunLength!==f||w.directionalLength!==p||w.pointLength!==m||w.spotLength!==M||w.rectAreaLength!==b||w.hemiLength!==_||w.numSunShadows!==x||w.numDirectionalShadows!==y||w.numPointShadows!==v||w.numSpotShadows!==g||w.numSpotMaps!==T)&&(n.sun.length=f,n.directional.length=p,n.spot.length=M,n.rectArea.length=b,n.point.length=m,n.hemi.length=_,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,w.sunLength=f,w.directionalLength=p,w.pointLength=m,w.spotLength=M,w.rectAreaLength=b,w.hemiLength=_,w.numSunShadows=x,w.numDirectionalShadows=y,w.numPointShadows=v,w.numSpotShadows=g,w.numSpotMaps=T,n.version=P_++)}function a(c,u){let h=0,d=0,f=0,x=0,S=0,p=0,m=u.matrixWorldInverse;for(let M=0,b=c.length;M<b;M++){let _=c[M];if(_.isSunLight){let y=n.sun[h];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),h++}else if(_.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(_.isSpotLight){let y=n.spot[x];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),x++}else if(_.isRectAreaLight){let y=n.rectArea[S];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),S++}else if(_.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let y=n.hemi[p];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),p++}}}return{setup:l,setupView:a,state:n}}function gp(i){let t=new L_(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function l(h){n.push(h)}function a(){t.setup(e),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:l}}function N_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),l;return o===void 0?(l=new gp(i),t.set(s,[l])):r>=o.length?(l=new gp(i),o.push(l)):l=o[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}function z_(i,t,e){let n=new Ss,s=new ht,r=new ht,o=new Ve,l=new Jl,a=new $l,c={},u=e.maxTextureSize,h={[Cs]:wn,[wn]:Cs,[Ne]:Ne},d=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:D_,fragmentShader:U_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new pe;x.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Xt(x,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qs;let m=this.type;this.render=function(v,g,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||v.length===0)return;this.type===cd&&(ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qs);let A=i.getRenderTarget(),w=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),C=i.state;C.setBlending(cs),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let E=m!==this.type;E&&g.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(N=>N.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,N=v.length;I<N;I++){let D=v[I],k=D.shadow;if(k===void 0){ce("WebGLShadowMap:",D,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let O=k.getFrameExtents();s.multiply(O),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/O.x),s.x=r.x*O.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/O.y),s.y=r.y*O.y,k.mapSize.y=r.y));let U=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=U,k.map===null||E===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Xr){if(D.isPointLight){ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new an(s.x,s.y,{format:Ps,type:fn,minFilter:Un,magFilter:Un,generateMipmaps:!1}),k.map.texture.name=D.name+".shadowMap",k.map.depthTexture=new as(s.x,s.y,kn),k.map.depthTexture.name=D.name+".shadowMapDepth",k.map.depthTexture.format=zi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=on,k.map.depthTexture.magFilter=on}else D.isPointLight?(k.map=new Ma(s.x),k.map.depthTexture=new ko(s.x,Ai)):(k.map=new an(s.x,s.y),k.map.depthTexture=new as(s.x,s.y,Ai)),k.map.depthTexture.name=D.name+".shadowMap",k.map.depthTexture.format=zi,this.type===Qs?(k.map.depthTexture.compareFunction=U?Cu:Eu,k.map.depthTexture.minFilter=Un,k.map.depthTexture.magFilter=Un):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=on,k.map.depthTexture.magFilter=on);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let V=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();D.isPointLight!==!0&&k.updateMatrices(D,T);let J=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:T.layers;for(let it=0;it<V;it++){let dt=k.getCamera(it);if(D.isPointLight){let W=k.camera,st=k.matrix,pt=D.distance||W.far;pt!==W.far&&(W.far=pt,W.updateProjectionMatrix()),_a.setFromMatrixPosition(D.matrixWorld),W.position.copy(_a),Bu.copy(W.position),Bu.add(F_[it]),W.up.copy(k_[it]),W.lookAt(Bu),W.updateMatrixWorld(),st.makeTranslation(-_a.x,-_a.y,-_a.z),xp.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),k._frustum.setFromProjectionMatrix(xp,W.coordinateSystem,W.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,it),i.clear();else{it===0&&(i.setRenderTarget(k.map),i.clear());let W=k.getViewport(it);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),C.viewport(o)}n=k.getFrustum(it),_(g,T,dt,D,J,this.type)}k.isPointLightShadow!==!0&&this.type===Xr&&M(k,T),k.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(A,w,R)};function M(v,g){let T=t.update(S);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null?v.mapPass=new an(s.x,s.y,{format:Ps,type:fn}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),d.uniforms.shadow_pass.value=v.map.depthTexture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(g,null,T,d,S,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(g,null,T,f,S,null)}function b(v,g,T,A){let w=null,R=T.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(R!==void 0)w=R;else if(w=T.isPointLight===!0?a:l,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let C=w.uuid,E=g.uuid,I=c[C];I===void 0&&(I={},c[C]=I);let N=I[E];N===void 0&&(N=w.clone(),I[E]=N,g.addEventListener("dispose",y)),w=N}if(w.visible=g.visible,w.wireframe=g.wireframe,A===Xr?w.side=g.shadowSide!==null?g.shadowSide:g.side:w.side=g.shadowSide!==null?g.shadowSide:h[g.side],w.alphaMap=g.alphaMap,w.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,w.map=g.map,w.clipShadows=g.clipShadows,w.clippingPlanes=g.clippingPlanes,w.clipIntersection=g.clipIntersection,w.displacementMap=g.displacementMap,w.displacementScale=g.displacementScale,w.displacementBias=g.displacementBias,w.wireframeLinewidth=g.wireframeLinewidth,w.linewidth=g.linewidth,T.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let C=i.properties.get(w);C.light=T}return w}function _(v,g,T,A,w,R){if(v.visible===!1)return;if(v.layers.test(w)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&R===Xr)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,v.matrixWorld);let I=t.update(v),N=v.material;if(Array.isArray(N)){let D=I.groups;for(let k=0,O=D.length;k<O;k++){let U=D[k],V=N[U.materialIndex];if(V&&V.visible){let J=b(v,V,A,R);v.onBeforeShadow(i,v,g,T,I,J,U),i.renderBufferDirect(T,null,I,J,v,U),v.onAfterShadow(i,v,g,T,I,J,U)}}}else if(N.visible){let D=b(v,N,A,R);v.onBeforeShadow(i,v,g,T,I,D,null),i.renderBufferDirect(T,null,I,D,v,null),v.onAfterShadow(i,v,g,T,I,D,null)}}let E=v.children;for(let I=0,N=E.length;I<N;I++)_(E[I],g,T,A,w,R)}function y(v){v.target.removeEventListener("dispose",y);for(let T in c){let A=c[T],w=v.target.uuid;w in A&&(A[w].dispose(),delete A[w])}}}function O_(i,t){function e(){let G=!1,nt=new Ve,ut=null,_t=new Ve(0,0,0,0);return{setMask:function(wt){ut!==wt&&!G&&(i.colorMask(wt,wt,wt,wt),ut=wt)},setLocked:function(wt){G=wt},setClear:function(wt,Pt,te,xt,jt){jt===!0&&(wt*=xt,Pt*=xt,te*=xt),nt.set(wt,Pt,te,xt),_t.equals(nt)===!1&&(i.clearColor(wt,Pt,te,xt),_t.copy(nt))},reset:function(){G=!1,ut=null,_t.set(-1,0,0,0)}}}function n(){let G=!1,nt=!1,ut=null,_t=null,wt=null;return{setReversed:function(Pt){if(nt!==Pt){let te=t.get("EXT_clip_control");Pt?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),nt=Pt;let xt=wt;wt=null,this.setClear(xt)}},getReversed:function(){return nt},setTest:function(Pt){Pt?at(i.DEPTH_TEST):ot(i.DEPTH_TEST)},setMask:function(Pt){ut!==Pt&&!G&&(i.depthMask(Pt),ut=Pt)},setFunc:function(Pt){if(nt&&(Pt=Hd[Pt]),_t!==Pt){switch(Pt){case wl:i.depthFunc(i.NEVER);break;case Al:i.depthFunc(i.ALWAYS);break;case El:i.depthFunc(i.LESS);break;case Rr:i.depthFunc(i.LEQUAL);break;case Cl:i.depthFunc(i.EQUAL);break;case Rl:i.depthFunc(i.GEQUAL);break;case Pl:i.depthFunc(i.GREATER);break;case Il:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=Pt}},setLocked:function(Pt){G=Pt},setClear:function(Pt){wt!==Pt&&(wt=Pt,nt&&(Pt=1-Pt),i.clearDepth(Pt))},reset:function(){G=!1,ut=null,_t=null,wt=null,nt=!1}}}function s(){let G=!1,nt=null,ut=null,_t=null,wt=null,Pt=null,te=null,xt=null,jt=null;return{setTest:function(Vt){G||(Vt?at(i.STENCIL_TEST):ot(i.STENCIL_TEST))},setMask:function(Vt){nt!==Vt&&!G&&(i.stencilMask(Vt),nt=Vt)},setFunc:function(Vt,It,fe){(ut!==Vt||_t!==It||wt!==fe)&&(i.stencilFunc(Vt,It,fe),ut=Vt,_t=It,wt=fe)},setOp:function(Vt,It,fe){(Pt!==Vt||te!==It||xt!==fe)&&(i.stencilOp(Vt,It,fe),Pt=Vt,te=It,xt=fe)},setLocked:function(Vt){G=Vt},setClear:function(Vt){jt!==Vt&&(i.clearStencil(Vt),jt=Vt)},reset:function(){G=!1,nt=null,ut=null,_t=null,wt=null,Pt=null,te=null,xt=null,jt=null}}}let r=new e,o=new n,l=new s,a={},c=new WeakMap,u={},h={},d={},f=new WeakMap,x=[],S=null,p=!1,m=null,M=null,b=null,_=null,y=null,v=null,g=null,T=new Ut(0,0,0),A=0,w=!1,R=null,C=null,E=null,I=null,N=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,O=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(U)[1]),k=O>=1):U.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),k=O>=2);let V=null,J={},it=i.getParameter(i.SCISSOR_BOX),dt=i.getParameter(i.VIEWPORT),W=new Ve().fromArray(it),st=new Ve().fromArray(dt);function pt(G,nt,ut,_t){let wt=new Uint8Array(4),Pt=i.createTexture();i.bindTexture(G,Pt),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let te=0;te<ut;te++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,_t,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(nt+te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return Pt}let mt={};mt[i.TEXTURE_2D]=pt(i.TEXTURE_2D,i.TEXTURE_2D,1),mt[i.TEXTURE_CUBE_MAP]=pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[i.TEXTURE_2D_ARRAY]=pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),mt[i.TEXTURE_3D]=pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),at(i.DEPTH_TEST),o.setFunc(Rr),Ct(!1),Gt(pu),at(i.CULL_FACE),Mt(cs);function at(G){u[G]!==!0&&(i.enable(G),u[G]=!0)}function ot(G){u[G]!==!1&&(i.disable(G),u[G]=!1)}function Lt(G,nt){return G===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===nt&&d[i.READ_FRAMEBUFFER]===nt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,nt),d[i.DRAW_FRAMEBUFFER]=nt,d[i.READ_FRAMEBUFFER]=nt,!0):d[G]===nt?!1:(i.bindFramebuffer(G,nt),d[G]=nt,!0)}function Tt(G){return G===i.FRAMEBUFFER&&(G=i.DRAW_FRAMEBUFFER),d[G]||null}function kt(G,nt){let ut=x,_t=!1;if(G){ut=f.get(nt),ut===void 0&&(ut=[],f.set(nt,ut));let wt=G.textures;if(ut.length!==wt.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let Pt=0,te=wt.length;Pt<te;Pt++)ut[Pt]=i.COLOR_ATTACHMENT0+Pt;ut.length=wt.length,_t=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,_t=!0);_t&&i.drawBuffers(ut)}function ee(G){return S!==G?(i.useProgram(G),S=G,!0):!1}let ct={[Ks]:i.FUNC_ADD,[ud]:i.FUNC_SUBTRACT,[fd]:i.FUNC_REVERSE_SUBTRACT};ct[dd]=i.MIN,ct[pd]=i.MAX;let yt={[md]:i.ZERO,[gd]:i.ONE,[xd]:i.SRC_COLOR,[xu]:i.SRC_ALPHA,[Sd]:i.SRC_ALPHA_SATURATE,[Md]:i.DST_COLOR,[_d]:i.DST_ALPHA,[vd]:i.ONE_MINUS_SRC_COLOR,[vu]:i.ONE_MINUS_SRC_ALPHA,[bd]:i.ONE_MINUS_DST_COLOR,[yd]:i.ONE_MINUS_DST_ALPHA,[Td]:i.CONSTANT_COLOR,[wd]:i.ONE_MINUS_CONSTANT_COLOR,[Ad]:i.CONSTANT_ALPHA,[Ed]:i.ONE_MINUS_CONSTANT_ALPHA};function Mt(G,nt,ut,_t,wt,Pt,te,xt,jt,Vt){if(G===cs){p===!0&&(ot(i.BLEND),p=!1);return}if(p===!1&&(at(i.BLEND),p=!0),G!==hd){if(G!==m||Vt!==w){if((M!==Ks||y!==Ks)&&(i.blendEquation(i.FUNC_ADD),M=Ks,y=Ks),Vt)switch(G){case qr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ti:i.blendFunc(i.ONE,i.ONE);break;case mu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:he("WebGLState: Invalid blending: ",G);break}else switch(G){case qr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ti:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case mu:he("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gu:he("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:he("WebGLState: Invalid blending: ",G);break}b=null,_=null,v=null,g=null,T.set(0,0,0),A=0,m=G,w=Vt}return}wt=wt||nt,Pt=Pt||ut,te=te||_t,(nt!==M||wt!==y)&&(i.blendEquationSeparate(ct[nt],ct[wt]),M=nt,y=wt),(ut!==b||_t!==_||Pt!==v||te!==g)&&(i.blendFuncSeparate(yt[ut],yt[_t],yt[Pt],yt[te]),b=ut,_=_t,v=Pt,g=te),(xt.equals(T)===!1||jt!==A)&&(i.blendColor(xt.r,xt.g,xt.b,jt),T.copy(xt),A=jt),m=G,w=!1}function Z(G,nt){G.side===Ne?ot(i.CULL_FACE):at(i.CULL_FACE);let ut=G.side===wn;nt&&(ut=!ut),Ct(ut),G.blending===qr&&G.transparent===!1?Mt(cs):Mt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let _t=G.stencilWrite;l.setTest(_t),_t&&(l.setMask(G.stencilWriteMask),l.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),l.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),qt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(G){R!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),R=G)}function Gt(G){G!==ad?(at(i.CULL_FACE),G!==C&&(G===pu?i.cullFace(i.BACK):G===ld?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ot(i.CULL_FACE),C=G}function Nt(G){G!==E&&(k&&i.lineWidth(G),E=G)}function qt(G,nt,ut){G?(at(i.POLYGON_OFFSET_FILL),(I!==nt||N!==ut)&&(I=nt,N=ut,o.getReversed()&&(nt=-nt,ut=-ut),i.polygonOffset(nt,ut))):ot(i.POLYGON_OFFSET_FILL)}function ge(G){G?at(i.SCISSOR_TEST):ot(i.SCISSOR_TEST)}function ve(G){G===void 0&&(G=i.TEXTURE0+D-1),V!==G&&(i.activeTexture(G),V=G)}function X(G,nt,ut){ut===void 0&&(V===null?ut=i.TEXTURE0+D-1:ut=V);let _t=J[ut];_t===void 0&&(_t={type:void 0,texture:void 0},J[ut]=_t),(_t.type!==G||_t.texture!==nt)&&(V!==ut&&(i.activeTexture(ut),V=ut),i.bindTexture(G,nt||mt[G]),_t.type=G,_t.texture=nt)}function $t(){let G=J[V];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function le(){try{i.compressedTexImage2D(...arguments)}catch(G){he("WebGLState:",G)}}function we(){try{i.compressedTexImage3D(...arguments)}catch(G){he("WebGLState:",G)}}function bt(){try{i.texSubImage2D(...arguments)}catch(G){he("WebGLState:",G)}}function Xe(){try{i.texSubImage3D(...arguments)}catch(G){he("WebGLState:",G)}}function Ot(){try{i.compressedTexSubImage2D(...arguments)}catch(G){he("WebGLState:",G)}}function re(){try{i.compressedTexSubImage3D(...arguments)}catch(G){he("WebGLState:",G)}}function F(){try{i.texStorage2D(...arguments)}catch(G){he("WebGLState:",G)}}function P(){try{i.texStorage3D(...arguments)}catch(G){he("WebGLState:",G)}}function $(){try{i.texImage2D(...arguments)}catch(G){he("WebGLState:",G)}}function H(){try{i.texImage3D(...arguments)}catch(G){he("WebGLState:",G)}}function Y(G){return h[G]!==void 0?h[G]:i.getParameter(G)}function lt(G,nt){h[G]!==nt&&(i.pixelStorei(G,nt),h[G]=nt)}function ft(G){W.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),W.copy(G))}function K(G){st.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),st.copy(G))}function j(G,nt){let ut=c.get(nt);ut===void 0&&(ut=new WeakMap,c.set(nt,ut));let _t=ut.get(G);_t===void 0&&(_t=i.getUniformBlockIndex(nt,G.name),i.uniformBlockBinding(nt,_t,_t),ut.set(G,_t))}function gt(G,nt,ut){let wt=c.get(nt).get(G);a[wt]!==ut&&(i.bindBufferBase(i.UNIFORM_BUFFER,wt,ut),a[wt]=ut)}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},V=null,J={},d={},a={},f=new WeakMap,x=[],S=null,p=!1,m=null,M=null,b=null,_=null,y=null,v=null,g=null,T=new Ut(0,0,0),A=0,w=!1,R=null,C=null,E=null,I=null,N=null,W.set(0,0,i.canvas.width,i.canvas.height),st.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:at,disable:ot,bindFramebuffer:Lt,getBoundFramebuffer:Tt,drawBuffers:kt,useProgram:ee,setBlending:Mt,setMaterial:Z,setFlipSided:Ct,setCullFace:Gt,setLineWidth:Nt,setPolygonOffset:qt,setScissorTest:ge,activeTexture:ve,bindTexture:X,unbindTexture:$t,compressedTexImage2D:le,compressedTexImage3D:we,texImage2D:$,texImage3D:H,pixelStorei:lt,getParameter:Y,updateUBOMapping:j,uniformBlockBinding:gt,texStorage2D:F,texStorage3D:P,texSubImage2D:bt,texSubImage3D:Xe,compressedTexSubImage2D:Ot,compressedTexSubImage3D:re,scissor:ft,viewport:K,reset:Rt}}function B_(i,t,e,n,s,r,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,u=new WeakMap,h=new Set,d,f=new WeakMap,x=new Set,S=new FinalizationRegistry(F=>x.delete(F)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(F,P){return p?new OffscreenCanvas(F,P):Ir("canvas")}function M(F,P,$){let H=1,Y=re(F);if((Y.width>$||Y.height>$)&&(H=$/Math.max(Y.width,Y.height)),H<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let lt=Math.floor(H*Y.width),ft=Math.floor(H*Y.height);d===void 0&&(d=m(lt,ft));let K=P?m(lt,ft):d;return K.width=lt,K.height=ft,K.getContext("2d").drawImage(F,0,0,lt,ft),ce("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+lt+"x"+ft+")."),K}else return"data"in F&&ce("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),F;return F}function b(F){return F.type===kn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function _(F){i.generateMipmap(F)}function y(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(F,P,$,H,Y,lt=!1){if(F!==null){if(i[F]!==void 0)return i[F];ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let ft;H&&(ft=t.get("EXT_texture_norm16"),ft||ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=P;if(P===i.RED&&($===i.FLOAT&&(K=i.R32F),$===i.HALF_FLOAT&&(K=i.R16F),$===i.UNSIGNED_BYTE&&(K=i.R8),$===i.UNSIGNED_SHORT&&ft&&(K=ft.R16_EXT),$===i.SHORT&&ft&&(K=ft.R16_SNORM_EXT)),P===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(K=i.R8UI),$===i.UNSIGNED_SHORT&&(K=i.R16UI),$===i.UNSIGNED_INT&&(K=i.R32UI),$===i.BYTE&&(K=i.R8I),$===i.SHORT&&(K=i.R16I),$===i.INT&&(K=i.R32I)),P===i.RG&&($===i.FLOAT&&(K=i.RG32F),$===i.HALF_FLOAT&&(K=i.RG16F),$===i.UNSIGNED_BYTE&&(K=i.RG8),$===i.UNSIGNED_SHORT&&ft&&(K=ft.RG16_EXT),$===i.SHORT&&ft&&(K=ft.RG16_SNORM_EXT)),P===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(K=i.RG8UI),$===i.UNSIGNED_SHORT&&(K=i.RG16UI),$===i.UNSIGNED_INT&&(K=i.RG32UI),$===i.BYTE&&(K=i.RG8I),$===i.SHORT&&(K=i.RG16I),$===i.INT&&(K=i.RG32I)),P===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(K=i.RGB8UI),$===i.UNSIGNED_SHORT&&(K=i.RGB16UI),$===i.UNSIGNED_INT&&(K=i.RGB32UI),$===i.BYTE&&(K=i.RGB8I),$===i.SHORT&&(K=i.RGB16I),$===i.INT&&(K=i.RGB32I)),P===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),$===i.UNSIGNED_INT&&(K=i.RGBA32UI),$===i.BYTE&&(K=i.RGBA8I),$===i.SHORT&&(K=i.RGBA16I),$===i.INT&&(K=i.RGBA32I)),P===i.RGB&&($===i.UNSIGNED_SHORT&&ft&&(K=ft.RGB16_EXT),$===i.SHORT&&ft&&(K=ft.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),P===i.RGBA){let j=lt?Po:Ae.getTransfer(Y);$===i.FLOAT&&(K=i.RGBA32F),$===i.HALF_FLOAT&&(K=i.RGBA16F),$===i.UNSIGNED_BYTE&&(K=j===ke?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&ft&&(K=ft.RGBA16_EXT),$===i.SHORT&&ft&&(K=ft.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function g(F,P){let $;return F?P===null||P===Ai||P===nr?$=i.DEPTH24_STENCIL8:P===kn?$=i.DEPTH32F_STENCIL8:P===Yr&&($=i.DEPTH24_STENCIL8,ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Ai||P===nr?$=i.DEPTH_COMPONENT24:P===kn?$=i.DEPTH_COMPONENT32F:P===Yr&&($=i.DEPTH_COMPONENT16),$}function T(F,P){return b(F)===!0||F.isFramebufferTexture&&F.minFilter!==on&&F.minFilter!==Un?Math.log2(Math.max(P.width,P.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?P.mipmaps.length:1}function A(F){let P=new WeakRef(F);n.get(F).__ref=P,x.add(P),S.register(F,P,P)}function w(F){let P=n.get(F).__ref;P!==void 0&&(x.delete(P),S.unregister(P))}function R(F){E(F.target)}function C(F){I(F.target)}function E(F){F.removeEventListener("dispose",R),w(F),D(F),F.isVideoTexture&&u.delete(F),F.isHTMLTexture&&h.delete(F)}function I(F){F.removeEventListener("dispose",C),w(F),O(F)}function N(){for(let F of x){let P=F.deref();P!==void 0&&(P.isRenderTarget===!0?I(P):E(P))}x.clear(),h.clear()}function D(F){let P=n.get(F);if(P.__webglInit===void 0)return;let $=F.source,H=f.get($);if(H){let Y=H[P.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&k(F),Object.keys(H).length===0&&f.delete($)}n.remove(F)}function k(F){let P=n.get(F);i.deleteTexture(P.__webglTexture);let $=F.source,H=f.get($);delete H[P.__cacheKey],o.memory.textures--}function O(F){let P=n.get(F);P.__depthDisposeCallback&&P.__depthDisposeCallback();let $=F.depthTexture;if($&&$.renderTarget===F&&E($),F.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(P.__webglFramebuffer[Y]))for(let lt=0;lt<P.__webglFramebuffer[Y].length;lt++)i.deleteFramebuffer(P.__webglFramebuffer[Y][lt]);else i.deleteFramebuffer(P.__webglFramebuffer[Y]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[Y])}else{if(Array.isArray(P.__webglFramebuffer))for(let Y=0;Y<P.__webglFramebuffer.length;Y++)i.deleteFramebuffer(P.__webglFramebuffer[Y]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let Y=0;Y<P.__webglColorRenderbuffer.length;Y++)P.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[Y]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let H=F.textures;for(let Y=0,lt=H.length;Y<lt;Y++){let ft=n.get(H[Y]);ft.__webglTexture&&(i.deleteTexture(ft.__webglTexture),o.memory.textures--),n.remove(H[Y])}n.remove(F)}let U=0;function V(){U=0}function J(){return U}function it(F){U=F}function dt(){let F=U;return F>=s.maxTextures&&ce("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,F}function W(F){let P=[];return P.push(F.wrapS),P.push(F.wrapT),P.push(F.wrapR||0),P.push(F.magFilter),P.push(F.minFilter),P.push(F.anisotropy),P.push(F.internalFormat),P.push(F.format),P.push(F.type),P.push(F.generateMipmaps),P.push(F.mipmapsAutoUpdate),P.push(F.premultiplyAlpha),P.push(F.flipY),P.push(F.unpackAlignment),P.push(F.colorSpace),P.join()}function st(F,P){let $=n.get(F);if(F.isVideoTexture&&Xe(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&$.__version!==F.version){let H=F.image;if(H===null)ce("WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)ce("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt($,F,P);return}}else F.isExternalTexture&&($.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+P)}function pt(F,P){let $=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&$.__version!==F.version){Mt($,F,P);return}else F.isExternalTexture&&($.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+P)}function mt(F,P){let $=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&$.__version!==F.version){Mt($,F,P);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+P)}function at(F,P){let $=n.get(F);if(F.version>0&&$.__version!==F.version){Z($,F,P);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+P)}let ot={[Ll]:i.REPEAT,[Fi]:i.CLAMP_TO_EDGE,[Nl]:i.MIRRORED_REPEAT},Lt={[on]:i.NEAREST,[hc]:i.NEAREST_MIPMAP_NEAREST,[yu]:i.NEAREST_MIPMAP_LINEAR,[Un]:i.LINEAR,[Pd]:i.LINEAR_MIPMAP_NEAREST,[er]:i.LINEAR_MIPMAP_LINEAR},Tt={[Dd]:i.NEVER,[Ru]:i.ALWAYS,[Ud]:i.LESS,[Eu]:i.LEQUAL,[Fd]:i.EQUAL,[Cu]:i.GEQUAL,[kd]:i.GREATER,[zd]:i.NOTEQUAL};function kt(F,P){let $=P.magFilter,H=P.minFilter;if(P.type===kn&&P.format!==zi&&P.format!==Xi&&t.has("OES_texture_float_linear")===!1&&(($!==on||H!==on&&H!==hc)&&ki("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=on,H=H!==on&&H!==Un&&P.mipmaps.length>0?hc:on),i.texParameteri(F,i.TEXTURE_WRAP_S,ot[P.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,ot[P.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,ot[P.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,Lt[$]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,Lt[H]),P.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,Tt[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===on||P.minFilter!==yu&&P.minFilter!==er||P.type===kn&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function ee(F,P){let $=!1;F.__webglInit===void 0&&(F.__webglInit=!0,P.addEventListener("dispose",R),A(P));let H=P.source,Y=f.get(H);Y===void 0&&(Y={},f.set(H,Y));let lt=W(P);if(lt!==F.__cacheKey){Y[lt]===void 0&&(Y[lt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),Y[lt].usedTimes++;let ft=Y[F.__cacheKey];ft!==void 0&&(Y[F.__cacheKey].usedTimes--,ft.usedTimes===0&&k(P)),F.__cacheKey=lt,F.__webglTexture=Y[lt].texture}return $}function ct(F,P,$){return Math.floor(Math.floor(F/$)/P)}function yt(F,P,$,H){let lt=F.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,P.width,P.height,$,H,P.data);else{lt.sort((Rt,G)=>Rt.start-G.start);let ft=0;for(let Rt=1;Rt<lt.length;Rt++){let G=lt[ft],nt=lt[Rt],ut=G.start+G.count,_t=ct(nt.start,P.width,4),wt=ct(G.start,P.width,4);nt.start<=ut+1&&_t===wt&&ct(nt.start+nt.count-1,P.width,4)===_t?G.count=Math.max(G.count,nt.start+nt.count-G.start):(++ft,lt[ft]=nt)}lt.length=ft+1;let K=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),gt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,P.width);for(let Rt=0,G=lt.length;Rt<G;Rt++){let nt=lt[Rt],ut=Math.floor(nt.start/4),_t=Math.ceil(nt.count/4),wt=ut%P.width,Pt=Math.floor(ut/P.width),te=_t,xt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Pt),e.texSubImage2D(i.TEXTURE_2D,0,wt,Pt,te,xt,$,H,P.data)}F.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt)}}function Mt(F,P,$){let H=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(H=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(H=i.TEXTURE_3D);let Y=ee(F,P),lt=P.source;e.bindTexture(H,F.__webglTexture,i.TEXTURE0+$);let ft=n.get(lt);if(lt.version!==ft.__version||Y===!0){if(e.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let xt=Ae.getPrimaries(Ae.workingColorSpace),jt=P.colorSpace===ei?null:Ae.getPrimaries(P.colorSpace),Vt=P.colorSpace===ei||xt===jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}e.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment);let j=M(P.image,!1,s.maxTextureSize);j=Ot(P,j);let gt=r.convert(P.format,P.colorSpace),Rt=r.convert(P.type),G=v(P.internalFormat,gt,Rt,P.normalized,P.colorSpace,P.isVideoTexture);kt(H,P);let nt,ut=P.mipmaps,_t=P.isVideoTexture!==!0,wt=ft.__version===void 0||Y===!0,Pt=lt.dataReady,te=T(P,j);if(P.isDepthTexture)G=g(P.format===Xi,P.type),wt&&(_t?e.texStorage2D(i.TEXTURE_2D,1,G,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,G,j.width,j.height,0,gt,Rt,null));else if(P.isDataTexture)if(ut.length>0){_t&&wt&&e.texStorage2D(i.TEXTURE_2D,te,G,ut[0].width,ut[0].height);for(let xt=0,jt=ut.length;xt<jt;xt++)nt=ut[xt],_t?Pt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,nt.width,nt.height,gt,Rt,nt.data):e.texImage2D(i.TEXTURE_2D,xt,G,nt.width,nt.height,0,gt,Rt,nt.data);P.generateMipmaps=!1}else _t?(wt&&e.texStorage2D(i.TEXTURE_2D,te,G,j.width,j.height),Pt&&yt(P,j,gt,Rt)):e.texImage2D(i.TEXTURE_2D,0,G,j.width,j.height,0,gt,Rt,j.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){_t&&wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,G,ut[0].width,ut[0].height,j.depth);for(let xt=0,jt=ut.length;xt<jt;xt++)if(nt=ut[xt],P.format!==Ei)if(gt!==null)if(_t){if(Pt)if(P.layerUpdates.size>0){let Vt=ku(nt.width,nt.height,P.format,P.type);for(let It of P.layerUpdates){let fe=nt.data.subarray(It*Vt/nt.data.BYTES_PER_ELEMENT,(It+1)*Vt/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,It,nt.width,nt.height,1,gt,fe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,nt.width,nt.height,j.depth,gt,nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xt,G,nt.width,nt.height,j.depth,0,nt.data,0,0);else ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?Pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,nt.width,nt.height,j.depth,gt,Rt,nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,xt,G,nt.width,nt.height,j.depth,0,gt,Rt,nt.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{_t&&wt&&e.texStorage2D(i.TEXTURE_2D,te,G,ut[0].width,ut[0].height);for(let xt=0,jt=ut.length;xt<jt;xt++)nt=ut[xt],P.format!==Ei?gt!==null?_t?Pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,xt,0,0,nt.width,nt.height,gt,nt.data):e.compressedTexImage2D(i.TEXTURE_2D,xt,G,nt.width,nt.height,0,nt.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?Pt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,nt.width,nt.height,gt,Rt,nt.data):e.texImage2D(i.TEXTURE_2D,xt,G,nt.width,nt.height,0,gt,Rt,nt.data)}else if(P.isDataArrayTexture)if(_t){if(wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,G,j.width,j.height,j.depth),Pt)if(P.layerUpdates.size>0){let xt=ku(j.width,j.height,P.format,P.type);for(let jt of P.layerUpdates){let Vt=j.data.subarray(jt*xt/j.data.BYTES_PER_ELEMENT,(jt+1)*xt/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,jt,j.width,j.height,1,gt,Rt,Vt)}P.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,gt,Rt,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,G,j.width,j.height,j.depth,0,gt,Rt,j.data);else if(P.isData3DTexture)_t?(wt&&e.texStorage3D(i.TEXTURE_3D,te,G,j.width,j.height,j.depth),Pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,gt,Rt,j.data)):e.texImage3D(i.TEXTURE_3D,0,G,j.width,j.height,j.depth,0,gt,Rt,j.data);else if(P.isFramebufferTexture){if(wt)if(_t)e.texStorage2D(i.TEXTURE_2D,te,G,j.width,j.height);else{let xt=j.width,jt=j.height;for(let Vt=0;Vt<te;Vt++)e.texImage2D(i.TEXTURE_2D,Vt,G,xt,jt,0,gt,Rt,null),xt>>=1,jt>>=1}}else if(P.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let xt=i.canvas;if(xt.getAttribute("content")!=="drawable"&&xt.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==xt){xt.appendChild(j),h.add(P),xt.onpaint=fe=>{let Qe=fe.changedElements;for(let Nn of h)Qe.includes(Nn.image)&&(Nn.needsUpdate=!0)},xt.requestPaint();return}let jt;try{jt=xt.getElementImageDefaultSize(j)}catch(fe){if(fe.name!=="InvalidStateError")throw fe;xt.requestPaint();return}let Vt=Math.ceil(jt.width),It=Math.ceil(jt.height);if(Vt===0||It===0)return;(wt||F.__width!==Vt||F.__height!==It)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Vt,It,0,i.RGBA,i.UNSIGNED_BYTE,null),F.__width=Vt,F.__height=It),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:Vt,height:It}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ut.length>0){if(_t&&wt){let xt=re(ut[0]);e.texStorage2D(i.TEXTURE_2D,te,G,xt.width,xt.height)}for(let xt=0,jt=ut.length;xt<jt;xt++)nt=ut[xt],_t?Pt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,gt,Rt,nt):e.texImage2D(i.TEXTURE_2D,xt,G,gt,Rt,nt);P.generateMipmaps=!1}else if(_t){if(wt){let xt=re(j);e.texStorage2D(i.TEXTURE_2D,te,G,xt.width,xt.height)}Pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,Rt,j)}else e.texImage2D(i.TEXTURE_2D,0,G,gt,Rt,j);b(P)&&P.mipmapsAutoUpdate===!0&&_(H),ft.__version=lt.version,P.onUpdate&&P.onUpdate(P)}F.__version=P.version}function Z(F,P,$){if(P.image.length!==6)return;let H=ee(F,P),Y=P.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+$);let lt=n.get(Y);if(Y.version!==lt.__version||H===!0){e.activeTexture(i.TEXTURE0+$);let ft=Ae.getPrimaries(Ae.workingColorSpace),K=P.colorSpace===ei?null:Ae.getPrimaries(P.colorSpace),j=P.colorSpace===ei||ft===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let gt=P.isCompressedTexture||P.image[0].isCompressedTexture,Rt=P.image[0]&&P.image[0].isDataTexture,G=[];for(let It=0;It<6;It++)!gt&&!Rt?G[It]=M(P.image[It],!0,s.maxCubemapSize):G[It]=Rt?P.image[It].image:P.image[It],G[It]=Ot(P,G[It]);let nt=G[0],ut=r.convert(P.format,P.colorSpace),_t=r.convert(P.type),wt=v(P.internalFormat,ut,_t,P.normalized,P.colorSpace),Pt=P.isVideoTexture!==!0,te=lt.__version===void 0||H===!0,xt=Y.dataReady,jt=T(P,nt);kt(i.TEXTURE_CUBE_MAP,P);let Vt;if(P.isDepthTexture){if(wt=g(P.format===Xi,P.type),te)if(Pt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,wt,nt.width,nt.height);else for(let It=0;It<6;It++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,wt,nt.width,nt.height,0,ut,_t,null)}else if(gt){Pt&&te&&e.texStorage2D(i.TEXTURE_CUBE_MAP,jt,wt,nt.width,nt.height);for(let It=0;It<6;It++){Vt=G[It].mipmaps;for(let fe=0;fe<Vt.length;fe++){let Qe=Vt[fe];P.format!==Ei?ut!==null?Pt?xt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,fe,0,0,Qe.width,Qe.height,ut,Qe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,fe,wt,Qe.width,Qe.height,0,Qe.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,fe,0,0,Qe.width,Qe.height,ut,_t,Qe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,fe,wt,Qe.width,Qe.height,0,ut,_t,Qe.data)}}}else{if(Vt=P.mipmaps,Pt&&te){Vt.length>0&&jt++;let It=re(G[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,jt,wt,It.width,It.height)}for(let It=0;It<6;It++)if(Rt){Pt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,G[It].width,G[It].height,ut,_t,G[It].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,wt,G[It].width,G[It].height,0,ut,_t,G[It].data);for(let fe=0;fe<Vt.length;fe++){let Nn=Vt[fe].image[It].image;Pt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,fe+1,0,0,Nn.width,Nn.height,ut,_t,Nn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,fe+1,wt,Nn.width,Nn.height,0,ut,_t,Nn.data)}}else{Pt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,ut,_t,G[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,wt,ut,_t,G[It]);for(let fe=0;fe<Vt.length;fe++){let Qe=Vt[fe];Pt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,fe+1,0,0,ut,_t,Qe.image[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,fe+1,wt,ut,_t,Qe.image[It])}}}b(P)&&P.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),lt.__version=Y.version,P.onUpdate&&P.onUpdate(P)}F.__version=P.version}function Ct(F,P,$,H,Y,lt){let ft=r.convert($.format,$.colorSpace),K=r.convert($.type),j=v($.internalFormat,ft,K,$.normalized,$.colorSpace),gt=n.get(P),Rt=n.get($);if(Rt.__renderTarget=P,!gt.__hasExternalTextures){let G=Math.max(1,P.width>>lt),nt=Math.max(1,P.height>>lt);Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?e.texImage3D(Y,lt,j,G,nt,P.depth,0,ft,K,null):e.texImage2D(Y,lt,j,G,nt,0,ft,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),bt(P)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,H,Y,Rt.__webglTexture,0,we(P)):(Y===i.TEXTURE_2D||Y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,H,Y,Rt.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(F,P,$){if(i.bindRenderbuffer(i.RENDERBUFFER,F),P.depthBuffer){let H=P.depthTexture,Y=H&&H.isDepthTexture?H.type:null,lt=g(P.stencilBuffer,Y),ft=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;bt(P)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(P),lt,P.width,P.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(P),lt,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,lt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,F)}else{let H=P.textures;for(let Y=0;Y<H.length;Y++){let lt=H[Y],ft=r.convert(lt.format,lt.colorSpace),K=r.convert(lt.type),j=v(lt.internalFormat,ft,K,lt.normalized,lt.colorSpace);bt(P)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(P),j,P.width,P.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(P),j,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,j,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Nt(F,P,$){let H=P.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Y=n.get(P.depthTexture);Y.__renderTarget=P;let lt=H?P.depthTexture.image[0]:P.depthTexture.image;(!Y.__webglTexture||lt.width!==P.width||lt.height!==P.height)&&(lt.width=P.width,lt.height=P.height,P.depthTexture.needsUpdate=!0),H?at(P.depthTexture,0):st(P.depthTexture,0);let ft=Y.__webglTexture,K=we(P),j=H?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,gt=P.depthTexture.format===Xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(P.depthTexture.format===zi)bt(P)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,j,ft,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,gt,j,ft,0);else if(P.depthTexture.format===Xi)bt(P)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,j,ft,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,gt,j,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qt(F){let P=n.get(F),$=F.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==F.depthTexture){let H=F.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),H){let Y=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,H.removeEventListener("dispose",Y)};H.addEventListener("dispose",Y),P.__depthDisposeCallback=Y}P.__boundDepthTexture=H}if(F.depthTexture&&!P.__autoAllocateDepthBuffer)if($)for(let H=0;H<6;H++)Nt(P.__webglFramebuffer[H],F,H);else F.texture.mipmaps.length>0?Nt(P.__webglFramebuffer[0],F,0):Nt(P.__webglFramebuffer,F,0);else if($){P.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[H]),P.__webglDepthbuffer[H]===void 0)P.__webglDepthbuffer[H]=i.createRenderbuffer(),Gt(P.__webglDepthbuffer[H],F,!1);else{let Y=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=P.__webglDepthbuffer[H];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,lt)}}else if(F.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),Gt(P.__webglDepthbuffer,F,!1);else{let Y=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(F,P,$){let H=n.get(F);P!==void 0&&Ct(H.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&qt(F)}function ve(F){let P=F.texture,$=n.get(F),H=n.get(P);F.addEventListener("dispose",C),A(F);let Y=F.textures,lt=F.isWebGLCubeRenderTarget===!0,ft=Y.length>1;if(ft||(H.__webglTexture===void 0&&(H.__webglTexture=i.createTexture()),H.__version=P.version,o.memory.textures++),lt){$.__webglFramebuffer=[];for(let K=0;K<6;K++)if(P.mipmaps.length>0){$.__webglFramebuffer[K]=[];for(let j=0;j<P.mipmaps.length;j++)$.__webglFramebuffer[K][j]=i.createFramebuffer()}else $.__webglFramebuffer[K]=i.createFramebuffer()}else{if(P.mipmaps.length>0){$.__webglFramebuffer=[];for(let K=0;K<P.mipmaps.length;K++)$.__webglFramebuffer[K]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(ft)for(let K=0,j=Y.length;K<j;K++){let gt=n.get(Y[K]);gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&bt(F)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let K=0;K<Y.length;K++){let j=Y[K];$.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[K]);let gt=r.convert(j.format,j.colorSpace),Rt=r.convert(j.type),G=v(j.internalFormat,gt,Rt,j.normalized,j.colorSpace,F.isXRRenderTarget===!0),nt=we(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,G,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,$.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),Gt($.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture),kt(i.TEXTURE_CUBE_MAP,P);for(let K=0;K<6;K++)if(P.mipmaps.length>0)for(let j=0;j<P.mipmaps.length;j++)Ct($.__webglFramebuffer[K][j],F,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,j);else Ct($.__webglFramebuffer[K],F,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);b(P)?_(i.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let K=0,j=Y.length;K<j;K++){let gt=Y[K],Rt=n.get(gt),G=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(G=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(G,Rt.__webglTexture),kt(G,gt),Ct($.__webglFramebuffer,F,gt,i.COLOR_ATTACHMENT0+K,G,0),b(gt)&&_(G)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(K=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,H.__webglTexture),kt(K,P),P.mipmaps.length>0)for(let j=0;j<P.mipmaps.length;j++)Ct($.__webglFramebuffer[j],F,P,i.COLOR_ATTACHMENT0,K,j);else Ct($.__webglFramebuffer,F,P,i.COLOR_ATTACHMENT0,K,0);b(P)?_(K):P.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}F.depthBuffer&&qt(F)}function X(F){let P=F.textures;for(let $=0,H=P.length;$<H;$++){let Y=P[$];if(b(Y)&&Y.mipmapsAutoUpdate===!0){let lt=y(F),ft=n.get(Y).__webglTexture;e.bindTexture(lt,ft),_(lt),e.unbindTexture()}}}let $t=[];function le(F){if(F.samples>0){if(bt(F)===!1){let P=F.textures,$=F.width,H=F.height,Y=i.COLOR_BUFFER_BIT,lt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=n.get(F),K=P.length>1;if(K)for(let gt=0;gt<P.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let gt=0;gt<P.length;gt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(Y|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(Y|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ft.__webglColorRenderbuffer[gt]);let Rt=n.get(P[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Rt,0)}i.blitFramebuffer(0,0,$,H,0,0,$,H,Y,i.NEAREST),a===!0&&($t.length=0,$t.push(i.COLOR_ATTACHMENT0+gt),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&$t.push(lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$t))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let gt=0;gt<P.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,ft.__webglColorRenderbuffer[gt]);let Rt=n.get(P[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,Rt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&a){let P=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function we(F){return Math.min(s.maxSamples,F.samples)}function bt(F){let P=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Xe(F){let P=o.render.frame;u.get(F)!==P&&(u.set(F,P),F.update())}function Ot(F,P){let $=F.colorSpace,H=F.format,Y=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||$!==Ro&&$!==ei&&(Ae.getTransfer($)===ke?(H!==Ei||Y!==Bn)&&ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):he("WebGLTextures: Unsupported texture color space:",$)),P}function re(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=dt,this.resetTextureUnits=V,this.getTextureUnits=J,this.setTextureUnits=it,this.setTexture2D=st,this.setTexture2DArray=pt,this.setTexture3D=mt,this.setTextureCube=at,this.rebindTextures=ge,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=bt,this.dispose=N}function G_(i,t){function e(n,s=ei){let r,o=Ae.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===fc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Su)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Tu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mu)return i.BYTE;if(n===bu)return i.SHORT;if(n===Yr)return i.UNSIGNED_SHORT;if(n===uc)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===fn)return i.HALF_FLOAT;if(n===wu)return i.ALPHA;if(n===Au)return i.RGB;if(n===Ei)return i.RGBA;if(n===zi)return i.DEPTH_COMPONENT;if(n===Xi)return i.DEPTH_STENCIL;if(n===pc)return i.RED;if(n===mc)return i.RED_INTEGER;if(n===Ps)return i.RG;if(n===gc)return i.RG_INTEGER;if(n===xc)return i.RGBA_INTEGER;if(n===ua||n===fa||n===da||n===pa)if(o===ke)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vc||n===_c||n===yc||n===Mc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_c)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bc||n===Sc||n===Tc||n===wc||n===Ac||n===ma||n===Ec)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bc||n===Sc)return o===ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===wc)return r.COMPRESSED_R11_EAC;if(n===Ac)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ma)return r.COMPRESSED_RG11_EAC;if(n===Ec)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Cc||n===Rc||n===Pc||n===Ic||n===Lc||n===Nc||n===Dc||n===Uc||n===Fc||n===kc||n===zc||n===Oc||n===Bc||n===Gc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ic)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Nc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Uc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gc)return o===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vc||n===Hc||n===Wc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Vc)return o===ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xc||n===qc||n===ga||n===Yc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===qc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ga)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===nr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function X_(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Du(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,b,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,_)):m.isMeshMatcapMaterial?(r(p,m),x(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),S(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&l(p,m)):m.isPointsMaterial?a(p,m,M,b):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===wn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===wn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let M=t.get(m),b=M.envMap,_=M.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(W_.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Cp),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function l(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function a(p,m,M,b){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=b*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,M){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===wn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,m){m.matcap&&(p.matcap.value=m.matcap)}function S(p,m){let M=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function q_(i,t,e,n){let s={},r={};function o(M,b){let _=b.program;n.uniformBlockBinding(M,_,s[M.id])}function l(M,b){let _=s[M.id];_===void 0&&(x(M),_=a(M),s[M.id]=_,M.addEventListener("dispose",p));let y=b.program;n.updateUBOMapping(M,y);let v=t.render.frame;r[M.id]!==v&&(c(M),r[M.id]=v)}function a(M){let b=i.createBuffer(),_=M.__size,y=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,_,y),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(M){let b=s[M.id],_=M.uniforms,y=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let v=0,g=_.length;v<g;v++){let T=_[v];if(Array.isArray(T))for(let A=0,w=T.length;A<w;A++)u(T[A],v,A,y);else u(T,v,0,y)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,b,_,y){if(d(M,b,_,y)===!0){let v=M.__offset,g=M.value;if(Array.isArray(g)){let T=0;for(let A=0;A<g.length;A++){let w=g[A],R=S(w,!0);h(w,M.__data,T),T+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else h(g,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,M.__data)}}function h(M,b,_){typeof M=="number"||typeof M=="boolean"?b[_]=M:M.isMatrix3?(b[_]=M.elements[0],b[_+1]=M.elements[1],b[_+2]=M.elements[2],b[_+3]=0,b[_+4]=M.elements[3],b[_+5]=M.elements[4],b[_+6]=M.elements[5],b[_+7]=0,b[_+8]=M.elements[6],b[_+9]=M.elements[7],b[_+10]=M.elements[8],b[_+11]=0):ArrayBuffer.isView(M)?b.set(M.subarray(0,b.length-_),_):M.toArray(b,_)}function d(M,b,_,y){let v=M.value,g=b+"_"+_;if(Array.isArray(v)){y[g]===void 0&&(y[g]=[]);let T=y[g],A=!1;for(let w=0;w<v.length;w++)f(v[w],T,w)===!0&&(A=!0);return A}return f(v,y,g)}function f(M,b,_){if(b[_]===void 0)return typeof M=="number"||typeof M=="boolean"?b[_]=M:ArrayBuffer.isView(M)?b[_]=M.slice():b[_]=M.clone(),!0;{let y=b[_];if(typeof M=="number"||typeof M=="boolean"){if(y!==M)return b[_]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(y.equals(M)===!1)return y.copy(M),!0}}return!1}function x(M){let b=M.uniforms,_=0,y=16;for(let g=0,T=b.length;g<T;g++){let A=Array.isArray(b[g])?b[g]:[b[g]];for(let w=0,R=A.length;w<R;w++){let C=A[w],E=Array.isArray(C.value)?C.value:[C.value],I=Array.isArray(b[g])||Array.isArray(C.value),N=_;for(let k=0,O=E.length;k<O;k++){let U=E[k],V=S(U,I),J=_%y,it=J%V.boundary,dt=J+it;_+=it,dt!==0&&y-dt<V.storage&&(_+=y-dt),k===0&&(N=_),_+=V.storage}let D=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new D((_-N)/Float32Array.BYTES_PER_ELEMENT),C.__offset=N}}let v=_%y;return v>0&&(_+=y-v),M.__size=_,M.__cache={},this}function S(M,b){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=16,_.storage=48):M.isMatrix4?(_.boundary=16,_.storage=64):M.isTexture?ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(_.boundary=16,_.storage=M.byteLength):ce("WebGLRenderer: Unsupported uniform value type.",M),b===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(M){let b=M.target;b.removeEventListener("dispose",p),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:l,dispose:m}}function Z_(){return qi===null&&(qi=new Do(Y_,16,16,Ps,fn),qi.name="DFG_LUT",qi.minFilter=Un,qi.magFilter=Un,qi.wrapS=Fi,qi.wrapT=Fi,qi.generateMipmaps=!1,qi.needsUpdate=!0),qi}var lg,cg,hg,ug,fg,dg,pg,mg,gg,xg,vg,_g,yg,Mg,bg,Sg,Tg,wg,Ag,Eg,Cg,Rg,Pg,Ig,Lg,Ng,Dg,Ug,Fg,kg,zg,Og,Bg,Gg,Vg,Hg,Wg,Xg,qg,Yg,Zg,Jg,$g,jg,Qg,Kg,t1,e1,n1,i1,s1,r1,o1,a1,l1,c1,h1,u1,f1,d1,p1,m1,g1,x1,v1,_1,y1,M1,b1,S1,T1,w1,A1,E1,C1,R1,P1,I1,L1,N1,D1,U1,F1,k1,z1,O1,B1,G1,V1,H1,W1,X1,q1,Y1,Z1,J1,$1,j1,Q1,K1,tx,ex,nx,ix,sx,rx,ox,ax,lx,cx,hx,ux,fx,dx,px,mx,gx,xx,vx,_x,yx,Mx,bx,Sx,Tx,wx,Ax,Ex,Cx,Rx,Px,Ix,Lx,Nx,Dx,Ux,Fx,kx,zx,Ox,Bx,be,Ma,jc,Gx,Kd,Vx,Gu,Ft,Yi,Jc,Wx,_p,tp,$x,jx,yp,Mp,Qx,Kx,tv,$r,uv,bp,Sp,Tp,wp,Ap,Ep,ep,np,ip,sp,rp,Vu,Hu,Wu,Ou,Jr,t_,e_,lp,r_,$c,u_,d_,m_,x_,__,b_,qu,Yu,P_,D_,U_,F_,k_,xp,_a,Bu,V_,H_,Zu,Ju,W_,Cp,Y_,qi,Kc,en=Be(()=>{zu();zu();lg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cg=`#ifdef USE_ALPHAHASH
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
#endif`,hg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ug=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pg=`#ifdef USE_AOMAP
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
#endif`,mg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gg=`#ifdef USE_BATCHING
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
#endif`,xg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_g=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mg=`#ifdef USE_IRIDESCENCE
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
#endif`,bg=`#ifdef USE_BUMPMAP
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
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ig=`#define PI 3.141592653589793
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
} // validated`,Lg=`vec3 transformedNormal = objectNormal;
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
#endif`,Ng=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ug=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kg="gl_FragColor = linearToOutputTexel( gl_FragColor );",zg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Og=`#ifdef USE_ENVMAP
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
#endif`,Bg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Gg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Wg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zg=`#ifdef USE_GRADIENTMAP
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
}`,Jg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$g=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Kg=`#ifdef USE_ANISOTROPY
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
#endif`,t1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,e1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,n1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,i1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,s1=`PhysicalMaterial material;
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
#endif`,r1=`uniform sampler2D dfgLUT;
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
}`,o1=`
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
#endif`,a1=`#if defined( RE_IndirectDiffuse )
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
#endif`,l1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,c1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,h1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,u1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,p1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,m1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,g1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,x1=`#if defined( USE_POINTS_UV )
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
#endif`,v1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,y1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,M1=`#if defined( USE_MORPHCOLORS )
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
#endif`,b1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S1=`#ifdef USE_MORPHTARGETS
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
#endif`,T1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,A1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,E1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,P1=`#ifdef USE_NORMALMAP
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
#endif`,I1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,L1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,N1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,U1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,F1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,k1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,z1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,B1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,G1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,V1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,H1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,q1=`float getShadowMask() {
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
}`,Y1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Z1=`#ifdef USE_SKINNING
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
#endif`,J1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$1=`#ifdef USE_SKINNING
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
#endif`,j1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Q1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,K1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ex=`#ifdef USE_TRANSMISSION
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
#endif`,nx=`#ifdef USE_TRANSMISSION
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
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ox=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ax=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lx=`uniform sampler2D t2D;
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hx=`uniform float backgroundBlurriness;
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
}`,ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dx=`#include <common>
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
}`,px=`#if DEPTH_PACKING == 3200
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
}`,mx=`#define DISTANCE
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
}`,gx=`#define DISTANCE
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
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_x=`uniform float scale;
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
}`,yx=`uniform vec3 diffuse;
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
}`,Mx=`#include <common>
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
}`,bx=`uniform vec3 diffuse;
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
}`,Sx=`#define LAMBERT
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
}`,Tx=`#define LAMBERT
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
}`,wx=`#define MATCAP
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
}`,Ax=`#define MATCAP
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
}`,Ex=`#define NORMAL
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
}`,Cx=`#define NORMAL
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
}`,Rx=`#define PHONG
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
}`,Px=`#define PHONG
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
}`,Ix=`#define STANDARD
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
}`,Lx=`#define STANDARD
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
}`,Nx=`#define TOON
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
}`,Dx=`#define TOON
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
}`,Ux=`uniform float size;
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
}`,Fx=`uniform vec3 diffuse;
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
}`,kx=`#include <common>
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
}`,zx=`uniform vec3 color;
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
}`,Ox=`uniform float rotation;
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
}`,Bx=`uniform vec3 diffuse;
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
}`,be={alphahash_fragment:lg,alphahash_pars_fragment:cg,alphamap_fragment:hg,alphamap_pars_fragment:ug,alphatest_fragment:fg,alphatest_pars_fragment:dg,aomap_fragment:pg,aomap_pars_fragment:mg,batching_pars_vertex:gg,batching_vertex:xg,begin_vertex:vg,beginnormal_vertex:_g,bsdfs:yg,iridescence_fragment:Mg,bumpmap_pars_fragment:bg,clipping_planes_fragment:Sg,clipping_planes_pars_fragment:Tg,clipping_planes_pars_vertex:wg,clipping_planes_vertex:Ag,color_fragment:Eg,color_pars_fragment:Cg,color_pars_vertex:Rg,color_vertex:Pg,common:Ig,defaultnormal_vertex:Lg,displacementmap_pars_vertex:Ng,displacementmap_vertex:Dg,emissivemap_fragment:Ug,emissivemap_pars_fragment:Fg,colorspace_fragment:kg,colorspace_pars_fragment:zg,envmap_fragment:Og,envmap_common_pars_fragment:Bg,envmap_pars_fragment:Gg,envmap_pars_vertex:Vg,envmap_physical_pars_fragment:Kg,envmap_vertex:Hg,fog_vertex:Wg,fog_pars_vertex:Xg,fog_fragment:qg,fog_pars_fragment:Yg,gradientmap_pars_fragment:Zg,lightmap_pars_fragment:Jg,lights_lambert_fragment:$g,lights_lambert_pars_fragment:jg,lights_pars_begin:Qg,lights_toon_fragment:t1,lights_toon_pars_fragment:e1,lights_phong_fragment:n1,lights_phong_pars_fragment:i1,lights_physical_fragment:s1,lights_physical_pars_fragment:r1,lights_fragment_begin:o1,lights_fragment_maps:a1,lights_fragment_end:l1,lightprobes_pars_fragment:c1,logdepthbuf_fragment:h1,logdepthbuf_pars_fragment:u1,logdepthbuf_pars_vertex:f1,logdepthbuf_vertex:d1,map_fragment:p1,map_pars_fragment:m1,map_particle_fragment:g1,map_particle_pars_fragment:x1,metalnessmap_fragment:v1,metalnessmap_pars_fragment:_1,morphinstance_vertex:y1,morphcolor_vertex:M1,morphnormal_vertex:b1,morphtarget_pars_vertex:S1,morphtarget_vertex:T1,normal_fragment_begin:w1,normal_fragment_maps:A1,normal_pars_fragment:E1,normal_pars_vertex:C1,normal_vertex:R1,normalmap_pars_fragment:P1,clearcoat_normal_fragment_begin:I1,clearcoat_normal_fragment_maps:L1,clearcoat_pars_fragment:N1,iridescence_pars_fragment:D1,opaque_fragment:U1,packing:F1,premultiplied_alpha_fragment:k1,project_vertex:z1,dithering_fragment:O1,dithering_pars_fragment:B1,roughnessmap_fragment:G1,roughnessmap_pars_fragment:V1,shadowmap_pars_fragment:H1,shadowmap_pars_vertex:W1,shadowmap_vertex:X1,shadowmask_pars_fragment:q1,skinbase_vertex:Y1,skinning_pars_vertex:Z1,skinning_vertex:J1,skinnormal_vertex:$1,specularmap_fragment:j1,specularmap_pars_fragment:Q1,tonemapping_fragment:K1,tonemapping_pars_fragment:tx,transmission_fragment:ex,transmission_pars_fragment:nx,uv_pars_fragment:ix,uv_pars_vertex:sx,uv_vertex:rx,worldpos_vertex:ox,background_vert:ax,background_frag:lx,backgroundCube_vert:cx,backgroundCube_frag:hx,cube_vert:ux,cube_frag:fx,depth_vert:dx,depth_frag:px,distance_vert:mx,distance_frag:gx,equirect_vert:xx,equirect_frag:vx,linedashed_vert:_x,linedashed_frag:yx,meshbasic_vert:Mx,meshbasic_frag:bx,meshlambert_vert:Sx,meshlambert_frag:Tx,meshmatcap_vert:wx,meshmatcap_frag:Ax,meshnormal_vert:Ex,meshnormal_frag:Cx,meshphong_vert:Rx,meshphong_frag:Px,meshphysical_vert:Ix,meshphysical_frag:Lx,meshtoon_vert:Nx,meshtoon_frag:Dx,points_vert:Ux,points_frag:Fx,shadow_vert:kx,shadow_frag:zx,sprite_vert:Ox,sprite_frag:Bx},Ma=class extends an{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Fo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pn(5,5,5),r=new Fe({name:"CubemapFromEquirect",uniforms:ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:cs});r.uniforms.tEquirect.value=e;let o=new Xt(s,r),l=e.minFilter;return e.minFilter===er&&(e.minFilter=Un),new Wr(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},jc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Wr(1,10,null),this._boxMesh=new Xt(new Pn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===hs||t.mapping===Rs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=jd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};Gx=256,Kd=256,Vx=512,Gu=class{constructor(t){this._cubeMapGenerator=new jc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Zc(6/r),16),Gx),l=Math.min(2*o,Kd),a=2/l,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-a*a/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Qc(o,!1,!1),n.texture.minFilter=Un);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Hx());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/l),d.sourceSize.value=l,d.radius.value=o>16?Math.ceil(4*u/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===hs||t.mapping===Rs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Zc(s),Kd),Vx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Qc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};Ft={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},Yi={basic:{uniforms:Ln([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:Ln([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Ut(0)},envMapIntensity:{value:1}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:Ln([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:Ln([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:Ln([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new Ut(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:Ln([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:Ln([Ft.points,Ft.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:Ln([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:Ln([Ft.common,Ft.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:Ln([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:Ln([Ft.sprite,Ft.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distance:{uniforms:Ln([Ft.common,Ft.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distance_vert,fragmentShader:be.distance_frag},shadow:{uniforms:Ln([Ft.lights,Ft.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};Yi.physical={uniforms:Ln([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new me},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};Jc={r:0,b:0,g:0},Wx=new de,_p=new me;_p.set(-1,0,0,0,1,0,0,0,1);tp=256,$x=3,jx=20,yp=256,Mp=16,Qx=3,Kx=new B,tv=new Ut,$r=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new jc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:l=Kx}=r,a=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=a.autoClear,d=a.autoClearColor,f=a.autoClearDepth,x=a.autoClearStencil,S=t.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,S===null&&(t.background=a.getClearColor(tv));let p=new Wr(n,s,u);return p.position.copy(l),p.update(a,t),a.autoClear=h,a.autoClearColor=d,a.autoClearDepth=f,a.autoClearStencil=x,t.background=S,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(tp,Zc(t))}_fromTexture(t,e){t.mapping===hs||t.mapping===Rs?this._setSize(t.image.length===0?tp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Qc(t,!1,!1),n=Math.log2(t)-$x;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Qc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ev(),this._integrationMaterial=nv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Mp);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-Qx)r.roughness.value=l,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let a=l>0?Math.log2(e)+.5*Math.log2(6/(yp*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=a,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=iv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};uv={[ia]:"LINEAR_TONE_MAPPING",[sa]:"REINHARD_TONE_MAPPING",[ra]:"CINEON_TONE_MAPPING",[tr]:"ACES_FILMIC_TONE_MAPPING",[aa]:"AGX_TONE_MAPPING",[la]:"NEUTRAL_TONE_MAPPING",[oa]:"CUSTOM_TONE_MAPPING"};bp=new Cn,Sp=new as(1,1),Tp=new ko(1),wp=new Io,Ap=new zl,Ep=new Fo,ep=[],np=[],ip=new Float32Array(16),sp=new Float32Array(9),rp=new Float32Array(4);Vu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Lv(e.type)}},Hu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qv(e.type)}},Wu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Ou=/(\w+)(\])?(\[|\.)?/g;Jr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=t.getActiveUniform(e,o),a=t.getUniformLocation(e,l.name);Kv(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let l=e[r],a=n[l.id];a.needsUpdate!==!1&&l.setValue(t,a.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};t_=37297,e_=0;lp=new me;r_={[ia]:"Linear",[sa]:"Reinhard",[ra]:"Cineon",[tr]:"ACESFilmic",[aa]:"AgX",[la]:"Neutral",[oa]:"Custom"};$c=new B;u_=/^[ \t]*#include +<([\w\d./]+)>/gm;d_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;m_={[Qs]:"SHADOWMAP_TYPE_PCF",[Xr]:"SHADOWMAP_TYPE_VSM"};x_={[Rs]:"ENVMAP_MODE_REFRACTION"};__={[cc]:"ENVMAP_BLENDING_MULTIPLY",[Cd]:"ENVMAP_BLENDING_MIX",[Rd]:"ENVMAP_BLENDING_ADD"};b_=0,qu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Yu(t),e.set(t,n)),n}},Yu=class{constructor(t){this.id=b_++,this.code=t,this.usedTimes=0}};P_=0;D_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U_=`uniform sampler2D shadow_pass;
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
}`,F_=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],k_=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],xp=new de,_a=new B,Bu=new B;V_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H_=`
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

}`,Zu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new zo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Fe({vertexShader:V_,fragmentShader:H_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new Fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ju=class extends Oi{constructor(t,e){super();let n=this,s=null,r=1,o=null,l="local-floor",a=1,c=null,u=null,h=null,d=null,f=null,x=null,S=typeof XRWebGLBinding<"u",p=new Zu,m={},M=e.getContextAttributes(),b=null,_=null,y=[],v=[],g=new ht,T=null,A=null,w=new Dn;w.viewport=new Ve;let R=new Dn;R.viewport=new Ve;let C=[w,R],E=new lc,I=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let st=y[W];return st===void 0&&(st=new Dr,y[W]=st),st.getTargetRaySpace()},this.getControllerGrip=function(W){let st=y[W];return st===void 0&&(st=new Dr,y[W]=st),st.getGripSpace()},this.getHand=function(W){let st=y[W];return st===void 0&&(st=new Dr,y[W]=st),st.getHandSpace()};function D(W){let st=v.indexOf(W.inputSource);if(st===-1)return;let pt=y[st];pt!==void 0&&(pt.update(W.inputSource,W.frame,c||o),pt.dispatchEvent({type:W.type,data:W.inputSource}))}function k(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",O);for(let W=0;W<y.length;W++){let st=v[W];st!==null&&(v[W]=null,y[W].disconnect(st))}I=null,N=null,p.reset();for(let W in m)delete m[W];if(t.setRenderTarget(b),f=null,d=null,h=null,s=null,_=null,dt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(g.width,g.height,!1),A!==null){let W=A.camera;W.fov=A.fov,W.zoom=A.zoom,W.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){l=W,n.isPresenting===!0&&ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&S&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",k),s.addEventListener("inputsourceschange",O),M.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(g),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,mt=null,at=null;M.depth&&(at=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=M.stencil?Xi:zi,mt=M.stencil?nr:Ai);let ot={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(ot),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new an(d.textureWidth,d.textureHeight,{format:Ei,type:Bn,depthTexture:new as(d.textureWidth,d.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let pt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new an(f.framebufferWidth,f.framebufferHeight,{format:Ei,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await s.requestReferenceSpace(l),dt.setContext(s),dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function O(W){for(let st=0;st<W.removed.length;st++){let pt=W.removed[st],mt=v.indexOf(pt);mt>=0&&(v[mt]=null,y[mt].disconnect(pt))}for(let st=0;st<W.added.length;st++){let pt=W.added[st],mt=v.indexOf(pt);if(mt===-1){for(let ot=0;ot<y.length;ot++)if(ot>=v.length){v.push(pt),mt=ot;break}else if(v[ot]===null){v[ot]=pt,mt=ot;break}if(mt===-1)break}let at=y[mt];at&&at.connect(pt)}}function U(W,st){st===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(st.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let st=W.near,pt=W.far;p.texture!==null&&(p.depthNear>0&&(st=p.depthNear),p.depthFar>0&&(pt=p.depthFar)),E.near=R.near=w.near=st,E.far=R.far=w.far=pt,(I!==E.near||N!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),I=E.near,N=E.far),E.layers.mask=W.layers.mask|6,w.layers.mask=E.layers.mask&-5,R.layers.mask=E.layers.mask&-3;let mt=W.parent,at=E.cameras;U(E,mt);for(let ot=0;ot<at.length;ot++)U(at[ot],mt);E.projectionMatrix.copy(w.projectionMatrix),E.projectionMatrixInverse.copy(w.projectionMatrixInverse),A===null&&W.isPerspectiveCamera&&(A={camera:W,fov:W.fov,zoom:W.zoom}),V(W,E,mt)};function V(W,st,pt){pt===null?W.matrix.copy(st.matrixWorld):(W.matrix.copy(pt.matrixWorld),W.matrix.invert(),W.matrix.multiply(st.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(st.projectionMatrix),W.projectionMatrixInverse.copy(st.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ul*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&f===null))return a},this.setFoveation=function(W){a=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(E)},this.getCameraTexture=function(W){return m[W]};let J=null;function it(W,st){if(u=st.getViewerPose(c||o),x=st,u!==null){let pt=u.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let mt=!1;pt.length!==E.cameras.length&&(E.cameras.length=0,mt=!0);for(let Tt=0;Tt<pt.length;Tt++){let kt=pt[Tt],ee=null;if(f!==null)ee=f.getViewport(kt);else{let yt=h.getViewSubImage(d,kt);ee=yt.viewport,Tt===0&&(t.setRenderTargetTextures(_,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(_))}let ct=C[Tt];ct===void 0&&(ct=new Dn,ct.layers.enable(Tt),ct.viewport=new Ve,C[Tt]=ct),ct.matrix.fromArray(kt.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(kt.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(ee.x,ee.y,ee.width,ee.height),Tt===0&&(E.matrix.copy(ct.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),mt===!0&&E.cameras.push(ct)}let at=s.enabledFeatures;if(at&&at.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){h=n.getBinding();let Tt=h.getDepthInformation(pt[0]);Tt&&Tt.isValid&&Tt.texture&&p.init(Tt,s.renderState)}if(at&&at.includes("camera-access")&&S){t.state.unbindTexture(),h=n.getBinding();for(let Tt=0;Tt<pt.length;Tt++){let kt=pt[Tt].camera;if(kt){let ee=m[kt];ee||(ee=new zo,m[kt]=ee);let ct=h.getCameraImage(kt);ee.sourceTexture=ct}}}}for(let pt=0;pt<y.length;pt++){let mt=v[pt],at=y[pt];mt!==null&&at!==void 0&&at.update(mt,st,c||o)}J&&J(W,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),x=null}let dt=new vp;dt.setAnimationLoop(it),this.setAnimationLoop=function(W){J=W},this.dispose=function(){}}},W_=new de,Cp=new me;Cp.set(-1,0,0,0,1,0,0,0,1);Y_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qi=null;Kc=class{constructor(t={}){let{canvas:e=Bd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Bn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let S=f,p=new Set([xc,gc,mc]),m=new Set([Bn,Ai,Yr,nr,fc,dc]),M=new Uint32Array(4),b=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,v=null,g=[],T=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,R=!1,C=null,E=null,I=null,N=null;this._outputColorSpace=xn;let D=0,k=0,O=null,U=-1,V=null,J=new Ve,it=new Ve,dt=null,W=new Ut(0),st=0,pt=e.width,mt=e.height,at=1,ot=null,Lt=null,Tt=new Ve(0,0,pt,mt),kt=new Ve(0,0,pt,mt),ee=!1,ct=new Ss,yt=new Ol,Mt=!1,Z=!1,Ct=new de,Gt=new B,Nt=new Ve,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function ve(){return O===null?at:1}let X=n;function $t(L,q){return e.getContext(L,q)}let le,we,bt,Xe,Ot,re,F,P,$,H,Y,lt,ft,K,j,gt,Rt,G,nt,ut,_t,wt,Pt;try{let L={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",It,!1),X===null){let q="webgl2";if(X=$t(q,L),X===null)throw $t(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(L){throw e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),he("WebGLRenderer: "+L.message),L}function te(){le=new rv(X),le.init(),_t=new G_(X,le),we=new Zx(X,le,t,_t),bt=new O_(X,le),we.reversedDepthBuffer&&d&&bt.buffers.depth.setReversed(!0),E=X.createFramebuffer(),I=X.createFramebuffer(),N=X.createFramebuffer(),Xe=new lv(X),Ot=new w_,re=new B_(X,le,bt,Ot,we,_t,Xe),F=new sv(w),P=new ag(X),wt=new qx(X,P),$=new ov(X,P,Xe,wt),H=new hv(X,$,P,wt,Xe),G=new cv(X,we,re),j=new Jx(Ot),Y=new T_(w,F,le,we,wt,j),lt=new X_(w,Ot),ft=new E_,K=new N_(le),Rt=new Xx(w,F,bt,H,x,a),gt=new z_(w,H,we),Pt=new q_(X,Xe,we,bt),nt=new Yx(X,le,Xe),ut=new av(X,le,Xe),Xe.programs=Y.programs,w.capabilities=we,w.extensions=le,w.properties=Ot,w.renderLists=ft,w.shadowMap=gt,w.state=bt,w.info=Xe}S!==Bn&&(A=new fv(S,e.width,e.height,l,s,r));let xt=new Ju(w,X);this.xr=xt,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let L=le.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=le.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(L){L===void 0||L===at||(at=L,this.setSize(pt,mt,!1))},this.getSize=function(L){return L.set(pt,mt)},this.setSize=function(L,q,rt=!0){if(xt.isPresenting){ce("WebGLRenderer: Can't change size while VR device is presenting.");return}pt=L,mt=q,e.width=Math.floor(L*at),e.height=Math.floor(q*at),rt===!0&&(e.style.width=L+"px",e.style.height=q+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,L,q)},this.getDrawingBufferSize=function(L){return L.set(pt*at,mt*at).floor()},this.setDrawingBufferSize=function(L,q,rt){pt=L,mt=q,at=rt,e.width=Math.floor(L*rt),e.height=Math.floor(q*rt),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,L,q)},this.setEffects=function(L){if(S===Bn){he("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let q=0;q<L.length;q++)if(L[q].isOutputPass===!0){ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(J)},this.getViewport=function(L){return L.copy(Tt)},this.setViewport=function(L,q,rt,Q){L.isVector4?Tt.set(L.x,L.y,L.z,L.w):Tt.set(L,q,rt,Q),bt.viewport(J.copy(Tt).multiplyScalar(ve()).round())},this.getScissor=function(L){return L.copy(kt)},this.setScissor=function(L,q,rt,Q){L.isVector4?kt.set(L.x,L.y,L.z,L.w):kt.set(L,q,rt,Q),bt.scissor(it.copy(kt).multiplyScalar(ve()).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(L){bt.setScissorTest(ee=L)},this.setOpaqueSort=function(L){ot=L},this.setTransparentSort=function(L){Lt=L},this.getClearColor=function(L){return L.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(L=!0,q=!0,rt=!0){let Q=0;if(L){let et=!1;if(O!==null){let At=O.texture.format;et=p.has(At)}if(et){let At=O.texture.type,Bt=m.has(At),Et=Rt.getClearColor(),Dt=Rt.getClearAlpha(),Yt=Et.r,ae=Et.g,Me=Et.b;Bt?(M[0]=Yt,M[1]=ae,M[2]=Me,M[3]=Dt,X.clearBufferuiv(X.COLOR,0,M)):(b[0]=Yt,b[1]=ae,b[2]=Me,b[3]=Dt,X.clearBufferiv(X.COLOR,0,b))}else Q|=X.COLOR_BUFFER_BIT}q&&(Q|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(Q|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&X.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),C=L},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),A!==null&&A.dispose(),Rt.dispose(),ft.dispose(),K.dispose(),re.dispose(),Ot.dispose(),F.dispose(),H.dispose(),$.dispose(),wt.dispose(),Pt.dispose(),Y.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",po),xt.removeEventListener("sessionend",Qi),Ii.stop()};function jt(L){L.preventDefault(),Iu("WebGLRenderer: Context Lost."),R=!0}function Vt(){Iu("WebGLRenderer: Context Restored."),R=!1;let L=Xe.autoReset,q=gt.enabled,rt=gt.autoUpdate,Q=gt.needsUpdate,et=gt.type;te(),Xe.autoReset=L,gt.enabled=q,gt.autoUpdate=rt,gt.needsUpdate=Q,gt.type=et}function It(L){he("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function fe(L){let q=L.target;q.removeEventListener("dispose",fe),Qe(q)}function Qe(L){Nn(L),Ot.remove(L)}function Nn(L){let q=Ot.get(L).programs;q!==void 0&&(q.forEach(function(rt){Y.releaseProgram(rt)}),(L.isShaderMaterial||L.isNodeMaterial)&&Y.releaseShaderCache(L))}this.renderBufferDirect=function(L,q,rt,Q,et,At){q===null&&(q=qt);let Bt=et.isMesh&&et.matrixWorld.determinantAffine()<0,Et=Eh(L,q,rt,Q,et);bt.setMaterial(Q,Bt);let Dt=rt.index,Yt=1;if(Q.wireframe===!0){if(Dt=$.getWireframeAttribute(rt),Dt===void 0)return;Yt=2}let ae=rt.drawRange,Me=rt.attributes.position,Zt=ae.start*Yt,_e=(ae.start+ae.count)*Yt;At!==null&&(Zt=Math.max(Zt,At.start*Yt),_e=Math.min(_e,(At.start+At.count)*Yt)),Dt!==null?(Zt=Math.max(Zt,0),_e=Math.min(_e,Dt.count)):Me!=null&&(Zt=Math.max(Zt,0),_e=Math.min(_e,Me.count));let Ze=_e-Zt;if(Ze<0||Ze===1/0)return;wt.setup(et,Q,Et,rt,Dt);let He,Ge=nt;if(Dt!==null&&(He=P.get(Dt),Ge=ut,Ge.setIndex(He)),et.isMesh)Q.wireframe===!0?(bt.setLineWidth(Q.wireframeLinewidth*ve()),Ge.setMode(X.LINES)):Ge.setMode(X.TRIANGLES);else if(et.isLine){let hn=Q.linewidth;hn===void 0&&(hn=1),bt.setLineWidth(hn*ve()),et.isLineSegments?Ge.setMode(X.LINES):et.isLineLoop?Ge.setMode(X.LINE_LOOP):Ge.setMode(X.LINE_STRIP)}else et.isPoints?Ge.setMode(X.POINTS):et.isSprite&&Ge.setMode(X.TRIANGLES);if(et.isBatchedMesh)if(le.get("WEBGL_multi_draw"))Ge.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let hn=et._multiDrawStarts,Ht=et._multiDrawCounts,Sn=et._multiDrawCount,Ie=Dt?P.get(Dt).bytesPerElement:1,xi=Ot.get(Q).currentProgram.getUniforms();for(let dn=0;dn<Sn;dn++)xi.setValue(X,"_gl_DrawID",dn),Ge.render(hn[dn]/Ie,Ht[dn])}else if(et.isInstancedMesh)Ge.renderInstances(Zt,Ze,et.count);else if(rt.isInstancedBufferGeometry){let hn=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Ht=Math.min(rt.instanceCount,hn);Ge.renderInstances(Zt,Ze,Ht)}else Ge.render(Zt,Ze)};function fo(L,q,rt,Q){C!==null&&L.isNodeMaterial&&C.setObject(Q,L),Mt===!0&&j.setState(L,rt,!1),L.transparent===!0&&L.side===Ne&&L.forceSinglePass===!1?(L.side=wn,L.needsUpdate=!0,ms(L,q,Q),L.side=Cs,L.needsUpdate=!0,ms(L,q,Q),L.side=Ne):ms(L,q,Q)}this.compile=function(L,q,rt=null){rt===null&&(rt=L),C!==null&&C.renderStart(L,q,rt),v=K.get(rt),v.init(q),T.push(v),rt.traverseVisible(function(et){et.isLight&&et.layers.test(q.layers)&&(v.pushLight(et),et.castShadow&&v.pushShadow(et))}),L!==rt&&L.traverseVisible(function(et){et.isLight&&et.layers.test(q.layers)&&(v.pushLight(et),et.castShadow&&v.pushShadow(et))}),v.setupLights(),C!==null&&C.updateLights(v.state.lightsArray),Z=this.localClippingEnabled,Mt=j.init(this.clippingPlanes,Z),Mt===!0&&j.setGlobalState(this.clippingPlanes,q),C!==null&&gt.render(v.state.shadowsArray,rt,q);let Q=new Set;return L.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let At=et.material;if(At)if(Array.isArray(At))for(let Bt=0;Bt<At.length;Bt++){let Et=At[Bt];fo(Et,rt,q,et),Q.add(Et)}else fo(At,rt,q,et),Q.add(At)}),v=T.pop(),C!==null&&C.renderEnd(),Q},this.compileAsync=function(L,q,rt=null){let Q=this.compile(L,q,rt);return new Promise(et=>{function At(){if(Q.forEach(function(Bt){let Dt=Ot.get(Bt).currentProgram;(Dt===void 0||Dt.isReady())&&Q.delete(Bt)}),Q.size===0){et(L);return}setTimeout(At,10)}le.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let Pi=null;function Hn(L){Pi&&Pi(L)}function po(){Ii.stop()}function Qi(){Ii.start()}let Ii=new vp;Ii.setAnimationLoop(Hn),typeof self<"u"&&Ii.setContext(self),this.setAnimationLoop=function(L){Pi=L,xt.setAnimationLoop(L),L===null?Ii.stop():Ii.start()},xt.addEventListener("sessionstart",po),xt.addEventListener("sessionend",Qi),this.render=function(L,q){if(q!==void 0&&q.isCamera!==!0){he("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;C!==null&&C.renderStart(L,q);let rt=xt.enabled===!0&&xt.isPresenting===!0,Q=A!==null&&(O===null||rt)&&A.begin(w,O);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(q),q=xt.getCamera()),L.isScene===!0&&L.onBeforeRender(w,L,q,O),v=K.get(L,T.length),v.init(q),v.state.textureUnits=re.getTextureUnits(),T.push(v),Ct.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?yt.setFromArrayCamera(q):ct.setFromProjectionMatrix(Ct,hi,q.reversedDepth),Z=this.localClippingEnabled,Mt=j.init(this.clippingPlanes,Z),y=ft.get(L,g.length),y.init(),g.push(y),this.info.render.frame++,xt.enabled===!0&&xt.isPresenting===!0){let Bt=w.xr.getDepthSensingMesh();Bt!==null&&mo(Bt,q,-1/0,w.sortObjects)}mo(L,q,0,w.sortObjects),y.finish(),C!==null&&C.updateLights(v.state.lightsArray),w.sortObjects===!0&&y.sort(ot,Lt),ge=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,ge&&Rt.addToRenderList(y,L),this.info.autoReset===!0&&this.info.reset(),Mt===!0&&j.beginShadows();let et=v.state.shadowsArray;if(gt.render(et,L,q),Mt===!0&&j.endShadows(),(Q&&A.hasRenderPass())===!1){let Bt=y.opaque,Et=y.transmissive;if(v.setupLights(),q.isArrayCamera){let Dt=q.cameras;if(Et.length>0)for(let Yt=0,ae=Dt.length;Yt<ae;Yt++){let Me=Dt[Yt];go(Bt,Et,L,Me)}ge&&Rt.render(L);for(let Yt=0,ae=Dt.length;Yt<ae;Yt++){let Me=Dt[Yt];Oa(y,L,Me,Me.viewport)}}else Et.length>0&&go(Bt,Et,L,q),ge&&Rt.render(L),Oa(y,L,q)}O!==null&&k===0&&(re.updateMultisampleRenderTarget(O),re.updateRenderTargetMipmap(O)),Q&&A.end(w),L.isScene===!0&&L.onAfterRender(w,L,q),wt.resetDefaultState(),U=-1,V=null,T.pop(),T.length>0?(v=T[T.length-1],re.setTextureUnits(v.state.textureUnits),Mt===!0&&j.setGlobalState(w.clippingPlanes,v.state.camera)):v=null,g.pop(),g.length>0?y=g[g.length-1]:y=null,C!==null&&C.renderEnd()};function mo(L,q,rt,Q){if(L.visible===!1)return;if(L.layers.test(q.layers)){if(L.isGroup)rt=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(q);else if(L.isLight)v.pushLight(L),L.castShadow&&v.pushShadow(L);else if(L.isSprite){let Bt=q.isArrayCamera?yt:ct;if(!L.frustumCulled||L.intersectsFrustum(Bt)){Q&&Nt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Ct);let Et=H.update(L),Dt=L.material;Dt.visible&&y.push(L,Et,Dt,rt,Nt.z,null,q)}}else if(L.isMesh||L.isLine||L.isPoints){let Bt=q.isArrayCamera?yt:ct;if(!L.frustumCulled||L.intersectsFrustum(Bt)){let Et=H.update(L),Dt=L.material;if(Q&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Nt.copy(L.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Nt.copy(Et.boundingSphere.center)),Nt.applyMatrix4(L.matrixWorld).applyMatrix4(Ct)),Array.isArray(Dt)){let Yt=Et.groups;for(let ae=0,Me=Yt.length;ae<Me;ae++){let Zt=Yt[ae],_e=Dt[Zt.materialIndex];_e&&_e.visible&&y.push(L,Et,_e,rt,Nt.z,Zt,q)}}else Dt.visible&&y.push(L,Et,Dt,rt,Nt.z,null,q)}}}let At=L.children;for(let Bt=0,Et=At.length;Bt<Et;Bt++)mo(At[Bt],q,rt,Q)}function Oa(L,q,rt,Q){let{opaque:et,transmissive:At,transparent:Bt}=L;v.setupLightsView(rt),Mt===!0&&j.setGlobalState(w.clippingPlanes,rt),Q&&bt.viewport(J.copy(Q)),et.length>0&&Os(et,q,rt),At.length>0&&Os(At,q,rt),Bt.length>0&&Os(Bt,q,rt),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function go(L,q,rt,Q){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[Q.id]===void 0){let Zt=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[Q.id]=new an(1,1,{generateMipmaps:!0,type:Zt?fn:Bn,minFilter:er,samples:Math.max(4,we.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ae.workingColorSpace})}let At=v.state.transmissionRenderTarget[Q.id],Bt=Q.viewport||J;At.setSize(Bt.z*w.transmissionResolutionScale,Bt.w*w.transmissionResolutionScale);let Et=w.getRenderTarget(),Dt=w.getActiveCubeFace(),Yt=w.getActiveMipmapLevel();w.setRenderTarget(At),w.getClearColor(W),st=w.getClearAlpha(),st<1&&w.setClearColor(16777215,.5),w.clear(),ge&&Rt.render(rt);let ae=w.toneMapping;w.toneMapping=Wi;let Me=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),v.setupLightsView(Q),Mt===!0&&j.setGlobalState(w.clippingPlanes,Q),Os(L,rt,Q),re.updateMultisampleRenderTarget(At),re.updateRenderTargetMipmap(At),le.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let _e=0,Ze=q.length;_e<Ze;_e++){let He=q[_e],{object:Ge,geometry:hn,material:Ht,group:Sn}=He;if(Ht.side===Ne&&Ge.layers.test(Q.layers)){let Ie=Ht.side;Ht.side=wn,Ht.needsUpdate=!0,fr(Ge,rt,Q,hn,Ht,Sn),Ht.side=Ie,Ht.needsUpdate=!0,Zt=!0}}Zt===!0&&(re.updateMultisampleRenderTarget(At),re.updateRenderTargetMipmap(At))}w.setRenderTarget(Et,Dt,Yt),w.setClearColor(W,st),Me!==void 0&&(Q.viewport=Me),w.toneMapping=ae}function Os(L,q,rt){let Q=q.isScene===!0?q.overrideMaterial:null;for(let et=0,At=L.length;et<At;et++){let Bt=L[et],{object:Et,geometry:Dt,group:Yt}=Bt,ae=Bt.material;ae.allowOverride===!0&&Q!==null&&(ae=Q),Et.layers.test(rt.layers)&&fr(Et,q,rt,Dt,ae,Yt)}}function fr(L,q,rt,Q,et,At){C!==null&&et.isNodeMaterial&&C.setObject(L,et),L.onBeforeRender(w,q,rt,Q,et,At),L.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),et.onBeforeRender(w,q,rt,Q,L,At),et.transparent===!0&&et.side===Ne&&et.forceSinglePass===!1?(et.side=wn,et.needsUpdate=!0,w.renderBufferDirect(rt,q,Q,et,L,At),et.side=Cs,et.needsUpdate=!0,w.renderBufferDirect(rt,q,Q,et,L,At),et.side=Ne):w.renderBufferDirect(rt,q,Q,et,L,At),L.onAfterRender(w,q,rt,Q,et,At)}function Bs(L){let q=0;for(let rt of L)rt.texture!==null&&q++;return q}function ms(L,q,rt){q.isScene!==!0&&(q=qt);let Q=Ot.get(L),et=v.state.lights,At=v.state.shadowsArray,Bt=et.state.version,Et=Y.getParameters(L,et.state,At,q,rt,v.state.lightProbeGridArray),Dt=Y.getProgramCacheKey(Et),Yt=Q.programs;Q.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?q.environment:null,Q.fog=q.fog;let ae=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;Q.envMap=F.get(L.envMap||Q.environment,ae),Q.envMapRotation=Q.environment!==null&&L.envMap===null?q.environmentRotation:L.envMapRotation,Yt===void 0&&(L.addEventListener("dispose",fe),Yt=new Map,Q.programs=Yt,Q.programVariants=new Map);let Me=Yt.get(Dt);if(Me!==void 0){if(Q.currentProgram===Me&&Q.lightsStateVersion===Bt)return Li(L,Et),Me}else Et.uniforms=Y.getUniforms(L),C!==null&&L.isNodeMaterial&&C.build(L,rt,Et),L.onBeforeCompile(Et,w),Me=Y.acquireProgram(Et,Dt),Yt.set(Dt,Me),Q.uniforms=Et.uniforms;let Zt=Q.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Zt.clippingPlanes=j.uniform),Li(L,Et),Q.needsLights=gi(L),Q.lightsStateVersion=Bt,Q.needsLights&&(Zt.ambientLightColor.value=et.state.ambient,Zt.sunLights.value=et.state.sun,Zt.sunLightShadows.value=et.state.sunShadow,Zt.directionalLights.value=et.state.directional,Zt.directionalLightShadows.value=et.state.directionalShadow,Zt.spotLights.value=et.state.spot,Zt.spotLightShadows.value=et.state.spotShadow,Zt.rectAreaLights.value=et.state.rectArea,Zt.ltc_1.value=et.state.rectAreaLTC1,Zt.ltc_2.value=et.state.rectAreaLTC2,Zt.pointLights.value=et.state.point,Zt.pointLightShadows.value=et.state.pointShadow,Zt.hemisphereLights.value=et.state.hemi,Zt.sunShadowMatrix.value=et.state.sunShadowMatrix,Zt.sunShadowCascade.value=et.state.sunShadowCascade,Zt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,Zt.spotLightMatrix.value=et.state.spotLightMatrix,Zt.spotLightMap.value=et.state.spotLightMap,Zt.pointShadowMatrix.value=et.state.pointShadowMatrix),Q.numLightProbeGrids=Bs(v.state.lightProbeGridArray),Q.currentProgram=Me,Q.uniformsList=null,Me}function Ah(L,q,rt,Q,et){let At=Ot.get(L),Bt=At.currentProgram.id+","+Q+","+et,Et=At.programVariants.get(Bt);return Et===void 0?(Et=ms(L,q,rt),At.programVariants.set(Bt,Et)):(At.currentProgram=Et,At.uniformsList=null,At.outputColorSpace=Q,At.toneMapping=et),Et}function gs(L){if(L.uniformsList===null){let q=L.currentProgram.getUniforms();L.uniformsList=Jr.seqWithValue(q.seq,L.uniforms)}return L.uniformsList}function Li(L,q){let rt=Ot.get(L);rt.outputColorSpace=q.outputColorSpace,rt.batching=q.batching,rt.batchingColor=q.batchingColor,rt.instancing=q.instancing,rt.instancingColor=q.instancingColor,rt.instancingMorph=q.instancingMorph,rt.skinning=q.skinning,rt.morphTargets=q.morphTargets,rt.morphNormals=q.morphNormals,rt.morphColors=q.morphColors,rt.morphTargetsCount=q.morphTargetsCount,rt.numClippingPlanes=q.numClippingPlanes,rt.numIntersection=q.numClipIntersection,rt.vertexAlphas=q.vertexAlphas,rt.vertexTangents=q.vertexTangents,rt.toneMapping=q.toneMapping}function Eh(L,q,rt,Q,et){q.isScene!==!0&&(q=qt),re.resetTextureUnits();let At=q.fog,Bt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?q.environment:null,Et=O===null?w.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Ae.workingColorSpace,Dt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Yt=F.get(Q.envMap||Bt,Dt),ae=Q.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,Me=!!rt.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Zt=!!rt.morphAttributes.position,_e=!!rt.morphAttributes.normal,Ze=!!rt.morphAttributes.color,He=Wi;Q.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(He=w.toneMapping);let Ge=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,hn=Ge!==void 0?Ge.length:0,Ht=Ot.get(Q),Sn=v.state.lights;if(Mt===!0&&(Z===!0||L!==V)){let tt=L===V&&Q.id===U;j.setState(Q,L,tt)}let Ie=!1,xi=!1;Q.version===Ht.__version?Ht.needsLights&&Ht.lightsStateVersion!==Sn.state.version||et.isBatchedMesh&&Ht.batching===!1||!et.isBatchedMesh&&Ht.batching===!0||et.isBatchedMesh&&Ht.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&Ht.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&Ht.instancing===!1||!et.isInstancedMesh&&Ht.instancing===!0||et.isSkinnedMesh&&Ht.skinning===!1||!et.isSkinnedMesh&&Ht.skinning===!0||et.isInstancedMesh&&Ht.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Ht.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Ht.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Ht.instancingMorph===!1&&et.morphTexture!==null||Ht.envMap!==Yt||Q.fog===!0&&Ht.fog!==At||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==j.numPlanes||Ht.numIntersection!==j.numIntersection)||Ht.vertexAlphas!==ae||Ht.vertexTangents!==Me||Ht.morphTargets!==Zt||Ht.morphNormals!==_e||Ht.morphColors!==Ze||Ht.morphTargetsCount!==hn||Ht.numLightProbeGrids!==Bs(v.state.lightProbeGridArray)?Ie=!0:(Ht.outputColorSpace!==Et||Ht.toneMapping!==He)&&(xi=!0):(Ie=!0,Ht.__version=Q.version);let dn=Ht.currentProgram;(Ie===!0||xi===!0)&&(dn=xi===!0?Ah(Q,q,et,Et,He):ms(Q,q,et),C&&Q.isNodeMaterial&&C.onUpdateProgram(Q,dn,Ht));let Gs=!1,li=!1,Ni=!1,Ce=dn.getUniforms(),un=Ht.uniforms;if(bt.useProgram(dn.program)&&(Gs=!0,li=!0,Ni=!0),Q.id!==U&&(U=Q.id,li=!0),Gs||V!==L){bt.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Ce.setValue(X,"projectionMatrix",L.projectionMatrix),Ce.setValue(X,"viewMatrix",L.matrixWorldInverse);let St=Ce.map.cameraPosition;St!==void 0&&St.setValue(X,Gt.setFromMatrixPosition(L.matrixWorld)),we.logarithmicDepthBuffer&&Ce.setValue(X,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Ce.setValue(X,"isOrthographic",L.isOrthographicCamera===!0),V!==L&&(V=L,li=!0,Ni=!0)}if(Ht.needsLights&&(Sn.state.sunShadowMap.length>0&&Ce.setValue(X,"sunShadowMap",Sn.state.sunShadowMap,re),Sn.state.directionalShadowMap.length>0&&Ce.setValue(X,"directionalShadowMap",Sn.state.directionalShadowMap,re),Sn.state.spotShadowMap.length>0&&Ce.setValue(X,"spotShadowMap",Sn.state.spotShadowMap,re),Sn.state.pointShadowMap.length>0&&Ce.setValue(X,"pointShadowMap",Sn.state.pointShadowMap,re)),et.isSkinnedMesh){Ce.setOptional(X,et,"bindMatrix"),Ce.setOptional(X,et,"bindMatrixInverse");let tt=et.skeleton;tt&&(tt.boneTexture===null&&tt.computeBoneTexture(),Ce.setValue(X,"boneTexture",tt.boneTexture,re))}et.isBatchedMesh&&(Ce.setOptional(X,et,"batchingTexture"),Ce.setValue(X,"batchingTexture",et._matricesTexture,re),Ce.setOptional(X,et,"batchingIdTexture"),Ce.setValue(X,"batchingIdTexture",et._indirectTexture,re),Ce.setOptional(X,et,"batchingColorTexture"),et._colorsTexture!==null&&Ce.setValue(X,"batchingColorTexture",et._colorsTexture,re));let z=rt.morphAttributes;if((z.position!==void 0||z.normal!==void 0||z.color!==void 0)&&G.update(et,rt,dn),(li||Ht.receiveShadow!==et.receiveShadow)&&(Ht.receiveShadow=et.receiveShadow,Ce.setValue(X,"receiveShadow",et.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&q.environment!==null&&(un.envMapIntensity.value=q.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=Z_()),li){if(Ce.setValue(X,"toneMappingExposure",w.toneMappingExposure),Ht.needsLights&&Ba(un,Ni),At&&Q.fog===!0&&lt.refreshFogUniforms(un,At),lt.refreshMaterialUniforms(un,Q,at,mt,v.state.transmissionRenderTarget[L.id]),Ht.needsLights&&Ht.numLightProbeGrids>0){let tt=_,St=0;for(let vt of v.state.lightProbeGridArray)vt.texture!==null&&(tt.textures[St]=vt.texture,tt.min[St]=vt.boundingBox.min,tt.max[St]=vt.boundingBox.max,tt.resolution[St]=vt.resolution,tt.intensity[St]=vt.intensity,St++);for(let vt in tt)tt[vt].length=St;un.probesSH.value=tt.textures,un.probesMin.value=tt.min,un.probesMax.value=tt.max,un.probesResolution.value=tt.resolution,un.probesIntensity.value=tt.intensity}Jr.upload(X,gs(Ht),un,re)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Jr.upload(X,gs(Ht),un,re),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Ce.setValue(X,"center",et.center),Ce.setValue(X,"modelViewMatrix",et.modelViewMatrix),Ce.setValue(X,"normalMatrix",et.normalMatrix),Ce.setValue(X,"modelMatrix",et.matrixWorld),Q.uniformsGroups!==void 0){let tt=Q.uniformsGroups;for(let St=0,vt=tt.length;St<vt;St++){let Wt=tt[St];Pt.update(Wt,dn),Pt.bind(Wt,dn)}}return dn}function Ba(L,q){L.ambientLightColor.needsUpdate=q,L.sunLights.needsUpdate=q,L.sunLightShadows.needsUpdate=q,L.directionalLights.needsUpdate=q,L.directionalLightShadows.needsUpdate=q,L.pointLights.needsUpdate=q,L.pointLightShadows.needsUpdate=q,L.spotLights.needsUpdate=q,L.spotLightShadows.needsUpdate=q,L.rectAreaLights.needsUpdate=q,L.hemisphereLights.needsUpdate=q}function gi(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(L,q,rt){let Q=Ot.get(L);Q.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Ot.get(L.texture).__webglTexture=q,Ot.get(L.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:rt,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,q){let rt=Ot.get(L);rt.__webglFramebuffer=q,rt.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(L,q=0,rt=0){O=L,D=q,k=rt;let Q=null,et=!1,At=!1;if(L){let Et=Ot.get(L);if(Et.__useDefaultFramebuffer!==void 0){bt.bindFramebuffer(X.FRAMEBUFFER,Et.__webglFramebuffer),J.copy(L.viewport),it.copy(L.scissor),dt=L.scissorTest,bt.viewport(J),bt.scissor(it),bt.setScissorTest(dt),U=-1;return}else if(Et.__webglFramebuffer===void 0)re.setupRenderTarget(L);else if(Et.__hasExternalTextures)re.rebindTextures(L,Ot.get(L.texture).__webglTexture,Ot.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let ae=L.depthTexture;if(Et.__boundDepthTexture!==ae){if(ae!==null&&Ot.has(ae)&&(L.width!==ae.image.width||L.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(L)}}let Dt=L.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(At=!0);let Yt=Ot.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Yt[q])?Q=Yt[q][rt]:Q=Yt[q],et=!0):L.samples>0&&re.useMultisampledRTT(L)===!1?Q=Ot.get(L).__webglMultisampledFramebuffer:Array.isArray(Yt)?Q=Yt[rt]:Q=Yt,J.copy(L.viewport),it.copy(L.scissor),dt=L.scissorTest}else J.copy(Tt).multiplyScalar(at).round(),it.copy(kt).multiplyScalar(at).round(),dt=ee;if(rt!==0&&(Q=E),bt.bindFramebuffer(X.FRAMEBUFFER,Q)&&bt.drawBuffers(L,Q),bt.viewport(J),bt.scissor(it),bt.setScissorTest(dt),et){let Et=Ot.get(L.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+q,Et.__webglTexture,rt)}else if(At){let Et=q;for(let Dt=0;Dt<L.textures.length;Dt++){let Yt=Ot.get(L.textures[Dt]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Dt,Yt.__webglTexture,rt,Et)}}else if(L!==null&&rt!==0){let Et=Ot.get(L.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Et.__webglTexture,rt)}U=-1};function Wn(L){let q=Ot.get(L);return(q.__readFormat!==L.format||q.__readType!==L.type)&&(q.__readFormat=L.format,q.__readType=L.type,q.__formatReadable=we.textureFormatReadable(L.format),q.__typeReadable=we.textureTypeReadable(L.type)),q}this.readRenderTargetPixels=function(L,q,rt,Q,et,At,Bt,Et=0){if(!(L&&L.isWebGLRenderTarget)){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Ot.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Bt!==void 0&&(Dt=Dt[Bt]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt){let Yt=bt.getBoundFramebuffer(X.READ_FRAMEBUFFER);bt.bindFramebuffer(X.READ_FRAMEBUFFER,Dt);try{let ae=L.textures[Et],Me=ae.format,Zt=ae.type;L.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Et);let _e=Wn(ae);if(_e.__formatReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_e.__typeReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=L.width-Q&&rt>=0&&rt<=L.height-et&&X.readPixels(q,rt,Q,et,_t.convert(Me),_t.convert(Zt),At)}finally{bt.bindFramebuffer(X.READ_FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(L,q,rt,Q,et,At,Bt,Et=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Ot.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Bt!==void 0&&(Dt=Dt[Bt]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt)if(q>=0&&q<=L.width-Q&&rt>=0&&rt<=L.height-et){let Yt=bt.getBoundFramebuffer(X.READ_FRAMEBUFFER);bt.bindFramebuffer(X.READ_FRAMEBUFFER,Dt);let ae=L.textures[Et],Me=ae.format,Zt=ae.type;L.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Et);let _e=Wn(ae);if(_e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Ze),X.bufferData(X.PIXEL_PACK_BUFFER,At.byteLength,X.STREAM_READ),X.readPixels(q,rt,Q,et,_t.convert(Me),_t.convert(Zt),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),bt.bindFramebuffer(X.READ_FRAMEBUFFER,Yt);let He=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Vd(X,He,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Ze),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,At),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(Ze),X.deleteSync(He),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,q=null,rt=0){let Q=Math.pow(2,-rt),et=Math.floor(L.image.width*Q),At=Math.floor(L.image.height*Q),Bt=q!==null?q.x:0,Et=q!==null?q.y:0;re.setTexture2D(L,0),bt.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,rt,0,0,Bt,Et,et,At),bt.unbindTexture()},this.copyTextureToTexture=function(L,q,rt=null,Q=null,et=0,At=0){let Bt,Et,Dt,Yt,ae,Me,Zt,_e,Ze,He=L.isCompressedTexture?L.mipmaps[At]:L.image;if(rt!==null)Bt=rt.max.x-rt.min.x,Et=rt.max.y-rt.min.y,Dt=rt.isBox3?rt.max.z-rt.min.z:1,Yt=rt.min.x,ae=rt.min.y,Me=rt.isBox3?rt.min.z:0;else{let Ce=Math.pow(2,-et);Bt=Math.floor(L.width*Ce),Et=Math.floor(L.height*Ce),L.isDataArrayTexture?Dt=He.depth:L.isData3DTexture?Dt=Math.floor(He.depth*Ce):Dt=1,Yt=0,ae=0,Me=0}Q!==null?(Zt=Q.x,_e=Q.y,Ze=Q.z):(Zt=0,_e=0,Ze=0);let Ge=_t.convert(q.format),hn=_t.convert(q.type),Ht;q.isData3DTexture?(re.setTexture3D(q,0),Ht=X.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(re.setTexture2DArray(q,0),Ht=X.TEXTURE_2D_ARRAY):(re.setTexture2D(q,0),Ht=X.TEXTURE_2D),bt.activeTexture(X.TEXTURE0),bt.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,q.flipY),bt.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),bt.pixelStorei(X.UNPACK_ALIGNMENT,q.unpackAlignment);let Sn=bt.getParameter(X.UNPACK_ROW_LENGTH),Ie=bt.getParameter(X.UNPACK_IMAGE_HEIGHT),xi=bt.getParameter(X.UNPACK_SKIP_PIXELS),dn=bt.getParameter(X.UNPACK_SKIP_ROWS),Gs=bt.getParameter(X.UNPACK_SKIP_IMAGES);bt.pixelStorei(X.UNPACK_ROW_LENGTH,He.width),bt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,He.height),bt.pixelStorei(X.UNPACK_SKIP_PIXELS,Yt),bt.pixelStorei(X.UNPACK_SKIP_ROWS,ae),bt.pixelStorei(X.UNPACK_SKIP_IMAGES,Me);let li=L.isDataArrayTexture||L.isData3DTexture,Ni=q.isDataArrayTexture||q.isData3DTexture;if(L.isDepthTexture){let Ce=Ot.get(L),un=Ot.get(q),z=Ot.get(Ce.__renderTarget),tt=Ot.get(un.__renderTarget);bt.bindFramebuffer(X.READ_FRAMEBUFFER,z.__webglFramebuffer),bt.bindFramebuffer(X.DRAW_FRAMEBUFFER,tt.__webglFramebuffer);for(let St=0;St<Dt;St++)li&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ot.get(L).__webglTexture,et,Me+St),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ot.get(q).__webglTexture,At,Ze+St)),X.blitFramebuffer(Yt,ae,Yt+Bt,ae+Et,Zt,_e,Zt+Bt,_e+Et,X.DEPTH_BUFFER_BIT,X.NEAREST);bt.bindFramebuffer(X.READ_FRAMEBUFFER,null),bt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(et!==0||L.isRenderTargetTexture||Ot.has(L)){let Ce=Ot.get(L),un=Ot.get(q);bt.bindFramebuffer(X.READ_FRAMEBUFFER,I),bt.bindFramebuffer(X.DRAW_FRAMEBUFFER,N);for(let z=0;z<Dt;z++)li?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ce.__webglTexture,et,Me+z):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ce.__webglTexture,et),Ni?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,un.__webglTexture,At,Ze+z):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,un.__webglTexture,At),et!==0?X.blitFramebuffer(Yt,ae,Yt+Bt,ae+Et,Zt,_e,Zt+Bt,_e+Et,X.COLOR_BUFFER_BIT,X.NEAREST):Ni?X.copyTexSubImage3D(Ht,At,Zt,_e,Ze+z,Yt,ae,Bt,Et):X.copyTexSubImage2D(Ht,At,Zt,_e,Yt,ae,Bt,Et);bt.bindFramebuffer(X.READ_FRAMEBUFFER,null),bt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Ni?L.isDataTexture||L.isData3DTexture?X.texSubImage3D(Ht,At,Zt,_e,Ze,Bt,Et,Dt,Ge,hn,He.data):q.isCompressedArrayTexture?X.compressedTexSubImage3D(Ht,At,Zt,_e,Ze,He.width,He.height,Dt,Ge,He.data):X.texSubImage3D(Ht,At,Zt,_e,Ze,Bt,Et,Dt,Ge,hn,He):L.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,At,Zt,_e,Bt,Et,Ge,hn,He.data):L.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,At,Zt,_e,He.width,He.height,Ge,He.data):X.texSubImage2D(X.TEXTURE_2D,At,Zt,_e,Bt,Et,Ge,hn,He);bt.pixelStorei(X.UNPACK_ROW_LENGTH,Sn),bt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ie),bt.pixelStorei(X.UNPACK_SKIP_PIXELS,xi),bt.pixelStorei(X.UNPACK_SKIP_ROWS,dn),bt.pixelStorei(X.UNPACK_SKIP_IMAGES,Gs),At===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&X.generateMipmap(Ht),bt.unbindTexture()},this.initRenderTarget=function(L){Ot.get(L).__webglFramebuffer===void 0&&re.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?re.setTextureCube(L,0):L.isData3DTexture?re.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?re.setTexture2DArray(L,0):re.setTexture2D(L,0),bt.unbindTexture()},this.resetState=function(){D=0,k=0,O=null,bt.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}}});function di(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},l=i[0].morphTargetsRelative,a=new pe;a.morphTargetsRelative=l;let c=0;for(let u=0;u<i.length;++u){let h=i[u],d=0,f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in h.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(h.attributes[x]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(l!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in h.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[x].length!==i[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;o[x]===void 0&&(o[x]=[]),o[x].push(h.morphAttributes[x]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let x;if(e)x=h.index.count;else if(h.attributes.position!==void 0)x=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;a.addGroup(c,x,u),c+=x}}if(e){let u=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let x=0;x<f.count;++x)h.push(f.getX(x)+u);u+=i[d].attributes.position.count}a.setIndex(h)}for(let u in r){let h=Rp(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;a.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){a.morphAttributes=a.morphAttributes||{},a.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let S=0;S<o[u].length;++S)f.push(o[u][S][d]);let x=Rp(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;a.morphAttributes[u].push(x)}}}return a}function Rp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=u.isInterleavedBufferAttribute?kn:u.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),l=new mn(o,e,n),a=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=a/e;for(let d=0,f=u.count;d<f;d++)for(let x=0;x<e;x++){let S=u.getComponent(d,x);l.setComponent(d+h,x,S)}}else o.set(u.array,a);a+=u.count*e}return s!==void 0&&(l.gpuType=s),l}var J_,mb,Kr=Be(()=>{en();J_=new Float64Array(1),mb=new Int32Array(J_.buffer)});function xe(i,{vp:t="",v:e="",fp:n="",col:s="",em:r="",key:o=""}={}){return i.onBeforeCompile=l=>{Object.assign(l.uniforms,se),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform float uT,uSneg;
`+t).replace("#include <begin_vertex>",`#include <begin_vertex>
`+e+`
{vec4 q=vec4(transformed,1.);
#ifdef USE_INSTANCING
q=instanceMatrix*q;
#endif
vW=(modelMatrix*q).xyz;}`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;
`+Is+Ls+n).replace("#include <color_fragment>",`#include <color_fragment>
`+s).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+r).replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb=tuman(gl_FragColor.rgb,vW);`)},i.customProgramCacheKey=()=>o+i.type,i}var se,Is,Ls,We,ni=Be(()=>{en();se={uT:{value:0},uMuz:{value:0},uNoch:{value:1},uOkna:{value:.4},uSneg:{value:0},uKarta:{value:null},uKarta2:{value:null},uFlud:{value:1},uTum:{value:new B},uTumC:{value:new Ut},uTumS:{value:new Ut},uSol:{value:new B(0,1,0)},uSolC:{value:new Ut},uNebo:{value:new Ut},uGor:{value:new Ut},uZem:{value:new Ut},uPx:{value:1}},Is=`float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*ns(p);p=p*2.03+7.1;a*=.5;}return s;}
`,Ls=`uniform vec3 uTum,uTumC,uTumS,uSol;uniform float uT,uNoch,uOkna,uSneg,uFlud;uniform sampler2D uKarta,uKarta2;
vec3 tuman(vec3 c,vec3 w){vec3 d=w-cameraPosition;float l=length(d);d/=l;float k=1./uTum.z,cy=abs(cameraPosition.y),e=(abs(w.y)-cy)*k;
float g=uTum.y*exp(-cy*k)*(abs(e)<.001?1.:(1.-exp(-e))/e);float f=1.-exp(-l*(uTum.x+g));
return mix(c,mix(uTumC,uTumS,pow(max(dot(d,uSol),0.),6.)),clamp(f,0.,1.));}
vec4 karta(vec2 p){vec2 a=abs(p);return mix(texture2D(uKarta,(p+3600.)/7200.),texture2D(uKarta2,(p+13400.)/26800.),smoothstep(3450.,3590.,max(a.x,a.y)));}
`;We=(i=>()=>(i=i*16807%2147483647,i/2147483647))(4242)});function ba(i,t,e,n="",s=j_,r){let o=new js;o.index=i.index;for(let c in i.attributes)o.setAttribute(c,i.attributes[c]);o.instanceCount=s;let l=new Fe({uniforms:{...se,uVid:{value:t},uDl:{value:e},uN:{value:s},uShA:{value:new Ut},uShB:{value:new Ut},uDv:{value:0},uSk:{value:0}},vertexShader:`uniform float uT,uDl,uN,uDv;varying vec3 vP,vN,vW;varying float vH;${n}
 void main(){vH=float(gl_InstanceID)/(uN-1.);vP=position;vec3 p=position,n=normal;IZGIB
 vec3 c=n*vH*uDl;c.y-=vH*vH*uDl*.45;c.z+=vH*vH*uDl*(.35+.25*sin(uT*7.+position.y*5.+position.x*3.));vec4 w=modelMatrix*vec4(p+c,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*n);gl_Position=projectionMatrix*viewMatrix*w;}`.replace("IZGIB",n?"izgib(p,n);":""),fragmentShader:Is+Ls+$_+`uniform float uDl;uniform vec3 uSolC,uNebo,uZem;varying vec3 vP,vN,vW;varying float vH;
 void main(){if(uSk>.5){if(uVid<.5){if(uSk<1.5?(vH>.12&&vP.y>.46&&vP.y<1.15):(vH>.12&&vP.y>.26&&vP.y<1.17))discard;}else if(vP.y>.62)discard;}vec3 q=vP*74.;vec3 c=floor(q),f=fract(q)-.5;float h=h31(c+7.);if(vH>0.){if(h<vH*.92)discard;vec3 of=vec3(h31(c+1.3),h31(c+4.1),h31(c+9.7))-.5;if(length(f-of*.4)>.62*(1.-vH/h*.75))discard;}
 vec3 a=shkura(vP);vec3 n=normalize(vN),v=normalize(cameraPosition-vW);float ao=mix(.38,1.08,vH)*(.75+.4*h);
 float d=max(dot(n,uSol)*.75+.25,0.);vec3 L=mix(uZem,uNebo,n.y*.5+.5)+uSolC*d*.42;L+=vec3(1.,.52,.2)*uNoch*(.35+.55*max(0.,dot(n,normalize(vec3(.3,-.35,.2)))));
 float dn=1.-uNoch;L=mix(L,dot(L,vec3(.33))*vec3(1.28,.98,.72),dn*.75);L=L*(1.+.55*dn)+vec3(.62,.34,.13)*dn;vec3 r=a*L*ao;float rim=pow(1.-max(dot(n,v),0.),2.6);r+=rim*(.2+.8*vH)*mix(uSolC*.5+uNebo*.6,vec3(.55,.5,1.),uNoch*.6)*a*1.3;gl_FragColor=vec4(tuman(r,vW),1.);}`}),a=new Xt(o,l);return a.frustumCulled=!1,a}function $u(i,t){let e=new Te,n=Pp(i.telo),s=Pp(i.golova),r=ba(n,0,.085,"",t);e.add(r);let o=new Te;o.position.set(0,1.24,-.16);let l=ba(s,1,.062,"",t),a=new Te,c=new Te;o.add(l,a),e.add(o,c);let u=(O,U={})=>xe(new Le({color:O,roughness:.35,...U}),{key:"pr"+(U.metalness||0)}),h=xe(new Le({color:"#ffc400",roughness:.28}),{key:"och",em:"totalEmissiveRadiance+=vec3(1.,.62,.0)*(.2+.55*uNoch);"}),d=.166,f=.124,x=O=>Array.from({length:O},(U,V)=>{let J=V/O*Math.PI*2,it=Math.cos(J),dt=Math.sin(J),W=.62;return new B(Math.sign(it)*Math.abs(it)**W*d,Math.sign(dt)*Math.abs(dt)**W*f,0)}),S=new Ts(new wi(x(40),!0),72,.021,10,!0),p=new Hi(new ze(x(40).map(O=>new ht(O.x,O.y)))),m=xe(new Le({color:"#0b1030",roughness:.06,metalness:.2,transparent:!0,opacity:.56,side:Ne,depthWrite:!1}),{key:"linza"}),M=new $n({color:"#e6f0ff",transparent:!0,opacity:.5,side:Ne,depthWrite:!1}),b=xe(new Le({color:"#9be05a",roughness:.2}),{key:"glaz",em:"totalEmissiveRadiance+=vec3(.42,.75,.16)*(.25+.35*uNoch);"}),_=new $n({color:"#080a14"}),y=new $n({color:"#ffffff"}),v=(O,U)=>{let V=new ze,J=O/2,it=U/2-J;return V.absarc(0,it,J,0,Math.PI),V.absarc(0,-it,J,Math.PI,Math.PI*2),new Hi(V,6)},g=(O,U,V=20)=>a.add(new Xt(new Ts(new wi(O.map(J=>new B(...J))),V,U,10),h));for(let O of[-1,1]){let U=new Te,V=new Te;for(let st of[U,V])st.position.set(O*.202,.405,-.505),st.rotation.y=-O*.3;V.add(new Xt(S,h));let J=new Xt(p,m);J.renderOrder=3,V.add(J);for(let[st,pt,mt]of[[.017,.1,.105],[.01,.066,.075]]){let at=new Xt(v(st,pt),M);at.position.set(mt,.03,-.006),at.rotation.z=-.5,at.renderOrder=4,V.add(at)}let it=new Xt(new Ue(.062,20,14),b);it.scale.set(1.12,1,.42),it.position.set(-O*.012,-.004,.034),U.add(it);let dt=new Xt(new Ue(.036,14,10),_);dt.scale.set(.62,1.25,.4),dt.position.set(-O*.012,-.004,.016),U.add(dt);let W=new Xt(new Ue(.011,8,6),y);W.position.set(-O*.012+.014,.026,.004),U.add(W),o.add(U),a.add(V),g([[O*.36,.43,-.455],[O*.425,.435,-.39],[O*.465,.445,-.26],[O*.43,.45,-.08]],.017)}g([[-.042,.43,-.553],[0,.45,-.566],[.042,.43,-.553]],.019,10);let T=new Xt(new Ue(.05,12,8),u("#d9667a"));T.scale.set(1.15,.75,.8),T.position.set(0,.235,-.545),o.add(T);let A=[];for(let O of[-1,1])for(let U=0;U<3;U++)A.push(O*.12,.18-U*.02,-.5,O*.5,.25-U*.09,-.46);let w=new pe;w.setAttribute("position",new zt(A,3)),o.add(new Uo(w,new Or({color:"#fff6e0",transparent:!0,opacity:.8})));let R=xe(new Le({color:"#e23b5a",roughness:.9,side:Ne}),{key:"sharf",col:"diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.85,.6),step(.5,fract(vW.x*0.+vSh*5.)));",vp:"varying float vSh;",v:"vSh=uv.x*3.;",fp:"varying float vSh;",em:"totalEmissiveRadiance+=diffuseColor.rgb*.18;"}),C=new Xt(new Pe(.33,.085,10,28),R);C.rotation.x=Math.PI/2+.18,C.position.set(0,1.22,-.12),c.add(C);let E=xe(new Le({color:"#e23b5a",roughness:.9,side:Ne}),{key:"sharfv",col:"diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.85,.6),step(.5,fract(vSh*5.)));",vp:"varying float vSh;",v:"vSh=uv.x;{float a=uv.x;transformed.y+=sin(uT*8.-a*5.)*.13*a;transformed.z+=sin(uT*5.3-a*4.)*.16*a;}",fp:"varying float vSh;",em:"totalEmissiveRadiance+=diffuseColor.rgb*.18;"}),I=new Fn(1.15,.19,18,1);I.translate(.575,0,0);let N=new Xt(I,E);N.position.set(.25,1.24,.12),N.rotation.set(0,-1.35,-.12),c.add(N);let D=new ue(.075,.12,1.35,14,30,!1);D.translate(0,.675,0);let k=ba(D,2,.085,"void izgib(inout vec3 p,inout vec3 n){float s=p.y,a=1.9-s*1.55+sin(uT*2.2-s*2.5)*.28*s,b=sin(uT*1.7-s*1.8)*.55*s;vec3 c=vec3(0.);float ds=s/12.;vec3 t=vec3(0,1,0);for(int i=0;i<12;i++){float q=(float(i)+.5)*ds,A=1.9-q*1.55+sin(uT*2.2-q*2.5)*.28*q,B=sin(uT*1.7-q*1.8)*.55*q;t=vec3(sin(B)*sin(A+.3),cos(A),sin(A)*cos(B));c+=t*ds;}t=normalize(t);vec3 x=normalize(cross(vec3(0.,.3,1.),t)+vec3(.001,0,0)),z=cross(x,t);p=c+x*p.x+z*p.z;n=normalize(x*n.x+t*n.y+z*n.z);}",t);return k.position.set(.1,.2,.55),e.add(k),{G:e,gol:o,GT:n,GG:s,och:a,sharf:c,hv:N,uT_:r.material.uniforms,uG_:l.material.uniforms}}function Ip(i){let n="float vol(vec2 p){float e=.12+.88*smoothstep(.5,2.6,length(p*vec2(.8,1.1)));return e*(sin(p.y*2.1-uT*4.6)*.13+sin(p.x*1.7+p.y*.8-uT*3.1)*.085)+.05*e*p.x*p.x*.35;}",s="vKu=uv;{vec2 q=(modelK*vec4(position,1.)).xz;}",r=new Te;i.colorSpace=xn,i.anisotropy=8;let o=new Fn(5.4,3.6,54,36);o.rotateX(-Math.PI/2);let l="#include <beginnormal_vertex>",a=(_,y)=>{let v=xe(new Le({roughness:.95,side:Ne,..._}),{key:"kov"+y,vp:n,v:"transformed.y+=vol(position.xz);",em:"totalEmissiveRadiance+=diffuseColor.rgb*(.05+.30*uNoch);"}),g=v.onBeforeCompile;return y||(v.onBeforeCompile=T=>{g(T),T.vertexShader=T.vertexShader.replace(l,l+`
{float e_=.05,h0=vol(position.xz);objectNormal=normalize(vec3(h0-vol(position.xz+vec2(e_,0.)),e_,h0-vol(position.xz+vec2(0.,e_))));}`)}),v},c=new Xt(o,a({map:i},0));r.add(c);let u=[],h=[],d=[],f=[],x=[[0,.026,0],[.035,.03,-.004],[.06,.019,-.012],[.16,.03,-.05],[.27,.036,-.125]];for(let _ of[0,1])for(let y of[-1,1])for(let v=0;v<58-_;v++){let g=_?4:6,T=-3.6/2+.04+(v+_*.5)*(3.6-.08)/57,A=(_?.72:.94)+.17*Math.sin(v*7.7+_)*Math.cos(v*2.9),w=.03*Math.sin(v*2.3+_*2),R=u.length/3,C=(_?.66:.9)+.1*Math.sin(v*4.1),E=_*-.03;x.forEach(([N,D,k],O)=>{for(let U=0;U<g;U++){let V=U/g*Math.PI*2+N*22,J=Math.cos(V),it=Math.sin(V),dt=C*(O===2?.55:O===4?1.08:.92)*(U%2?.86:1);u.push(y*(5.4/2+N*A),k+E+it*D*.7,T+J*D+w*N/.27),h.push(y*.15,it,J),d.push(dt,dt,dt)}});for(let N=0;N<x.length-1;N++)for(let D=0;D<g;D++){let k=R+N*g+D,O=R+N*g+(D+1)%g;f.push(k,O,k+g,O,O+g,k+g)}let I=R+(x.length-1)*g;for(let N=1;N<g-1;N++)f.push(I,I+N,I+N+1);for(let N=0;N<5-_*2;N++){let D=(N-(2-_))*.45,k=u.length/3,O=T+w+D*.05,U=C*(N%2?1.12:.8),V=.27*A+.05+.03*Math.sin(v*5.1+N*2.7);for(let[J,it]of[[-.009,0],[.009,0],[0,.014]])u.push(y*(5.4/2+.262*A),-.125+E+it,O+J),h.push(0,.8,J*60),d.push(U,U,U);u.push(y*(5.4/2+V),-.165+E-.012*Math.sin(N*3.3+v),O+D*.07),h.push(y*.4,.8,0),d.push(U,U,U),f.push(k,k+1,k+3,k+1,k+2,k+3,k+2,k,k+3)}}let S=new pe;S.setAttribute("position",new zt(u,3)),S.setAttribute("normal",new zt(h,3)),S.setAttribute("color",new zt(d,3)),S.setIndex(f),r.add(new Xt(S,a({color:"#f2b64e",vertexColors:!0},1)));let p=new Te;p.position.set(2.05,.12,-1.15);let m=xe(new Le({color:"#d9a441",metalness:.9,roughness:.35}),{key:"fon"}),M=(_,y,v,g)=>{let T=new Xt(new ue(_,y,v,6),m);T.position.y=g,p.add(T)};M(.17,.2,.07,.03),M(.05,.2,.16,.58),M(.2,.2,.04,.48);let b=new Xt(new ue(.13,.13,.38,6),xe(new $n({color:"#ffb04a"}),{key:"fonsv",col:"diffuseColor.rgb*=1.+1.7*uNoch;"}));return b.position.y=.26,p.add(b),r.add(p),r}var $_,j_,Pp,ju=Be(()=>{en();ni();$_=`uniform float uVid,uSk;uniform vec3 uShA,uShB;
vec3 shkura(vec3 p){float n=fbm(p.xz*5.+p.y*3.);vec3 o=mix(vec3(.93,.36,.055),vec3(1.,.52,.12),n);float s;vec3 w=vec3(1.,.93,.82);float m=0.;
if(uVid<.5){s=sin(p.y*17.+n*3.2+abs(p.x)*4.);s*=smoothstep(-.45,.0,p.z)+.25;float sp=smoothstep(.13,.05,abs(p.x))*smoothstep(-.05,.2,p.z);o=mix(o,vec3(.42,.105,.015),max(smoothstep(.15,.6,s)*.85,sp*.8));m=smoothstep(.02,-.14,p.z+.55*abs(p.x)+.12*n+(p.y>1.2?.1:0.))*smoothstep(.2,.45,p.y);m=max(m,smoothstep(.27,.17,p.y+.05*n)*smoothstep(.0,-.2,p.z));}
else if(uVid<1.5){s=sin(p.z*20.+n*3.)*smoothstep(-.35,.1,p.z);float f=sin(p.x*26.)*smoothstep(.42,.6,p.y)*step(p.y,.78);float ck=sin(p.y*30.+abs(p.x)*9.)*smoothstep(.25,.4,abs(p.x))*smoothstep(.5,.4,p.y);o=mix(o,vec3(.42,.105,.015),smoothstep(.2,.7,max(s,max(f,ck)))*.8);m=smoothstep(.06,-.04,p.z+.30+.6*max(0.,p.y-.12)+.45*abs(abs(p.x)-.09))*step(p.y,.42);m=max(m,smoothstep(.12,.02,p.y)*smoothstep(-.1,-.25,p.z));
 float e=smoothstep(.17,.07,abs(abs(p.x)-.31+(p.y-.6)*-.1))*smoothstep(-.09,-.17,p.z+(p.y-.6)*.0)*step(.6,p.y);o=mix(o,vec3(.95,.55,.5),e);}
else if(uVid>2.5)o=mix(vec3(.4,.32,.26),vec3(.78,.67,.57),n);
else{s=sin(p.y*15.+n*2.);o=mix(o,vec3(.42,.105,.015),smoothstep(.1,.5,s)*.85);m=smoothstep(1.22,1.32,p.y);}
o=mix(o,w,clamp(m,0.,1.));return o;}`,j_=18;Pp=i=>{let t=new pe;return t.setAttribute("position",new zt(i.p.map(e=>e/1e3),3)),t.setAttribute("normal",new zt(i.n.map(e=>e/127),3)),t.setIndex(i.i),t}});var $e,Ta,no,si,Sa,ef,ln,to,Qu,eo,De,ii,Ye,us,nh,pi,Q_,Up,Ku,tf,ih,Lp,Np,Dp,sh,Fp,kp=Be(()=>{en();Kr();ni();ju();$e=Math.PI,Ta=(i,t,e)=>new B(i,t,e),no=[{id:"zh",m:"glaza",n:"\u0416\u0451\u043B\u0442\u044B\u0435 \u043E\u0447\u043A\u0438",c:0,f:"\u041C\u043E\u0438 \u043B\u044E\u0431\u0438\u043C\u044B\u0435!"},{id:"krug",m:"glaza",n:"\u041A\u0440\u0443\u0433\u043B\u044B\u0435 \u043E\u0447\u043A\u0438 \u043F\u043E\u044D\u0442\u0430",c:25,f:"\u0421\u043E\u0447\u0438\u043D\u044F\u044E \u0441\u0442\u0438\u0445\u0438"},{id:"serdce",m:"glaza",n:"\u041E\u0447\u043A\u0438-\u0441\u0435\u0440\u0434\u0435\u0447\u043A\u0438",c:30,f:"\u0412\u0441\u0435\u0445 \u043B\u044E\u0431\u043B\u044E!"},{id:"avia",m:"glaza",n:"\u041E\u0447\u043A\u0438 \u0441 \u0437\u0430\u043A\u0430\u0442\u043E\u043C",c:45,f:"\u0417\u0430\u043A\u0430\u0442 \u0441\u043E \u043C\u043D\u043E\u0439"},{id:"letn",m:"glaza",n:"\u041B\u0451\u0442\u043D\u044B\u0435 \u043E\u0447\u043A\u0438",c:70,f:"\u041E\u0442 \u0432\u0438\u043D\u0442\u0430!"},{id:"ushanka",m:"golova",n:"\u0428\u0430\u043F\u043A\u0430-\u0443\u0448\u0430\u043D\u043A\u0430",c:35,f:"\u0423\u0448\u0438 \u0432 \u0442\u0435\u043F\u043B\u0435!",u:1},{id:"beska",m:"golova",n:"\u0411\u0435\u0441\u043A\u043E\u0437\u044B\u0440\u043A\u0430",c:45,f:"\u041F\u043E\u043B\u043D\u044B\u0439 \u0432\u043F\u0435\u0440\u0451\u0434!"},{id:"naush",m:"golova",n:"\u041D\u0430\u0443\u0448\u043D\u0438\u043A\u0438 \u0434\u0438\u0434\u0436\u0435\u044F",c:60,f:"\u0413\u0440\u043E\u043C\u0447\u0435 \u0431\u0430\u0441!"},{id:"treug",m:"golova",n:"\u0422\u0440\u0435\u0443\u0433\u043E\u043B\u043A\u0430 \u041F\u0435\u0442\u0440\u0430",c:120,f:"\u0413\u043E\u0440\u043E\u0434\u0443 \u0431\u044B\u0442\u044C!",u:1},{id:"shpil",m:"golova",n:"\u0428\u043F\u0438\u043B\u044C \u0441 \u043A\u043E\u0440\u0430\u0431\u043B\u0438\u043A\u043E\u043C",c:200,f:"\u042F \u0432\u044B\u0448\u0435 \u0432\u0441\u0435\u0445!"},{id:"teln",m:"telo",n:"\u0422\u0435\u043B\u044C\u043D\u044F\u0448\u043A\u0430",c:30,f:"\u042F \u043C\u043E\u0440\u044F\u043A!",sk:1},{id:"dozhd",m:"telo",n:"\u0414\u043E\u0436\u0434\u0435\u0432\u0438\u043A",c:55,f:"\u0414\u043E\u0436\u0434\u044F \u043D\u0435 \u0431\u043E\u044E\u0441\u044C",sk:2},{id:"sharf",m:"sheya",n:"\u041A\u0440\u0430\u0441\u043D\u044B\u0439 \u0448\u0430\u0440\u0444",c:0,f:"\u041D\u0435 \u0434\u0443\u0435\u0442!"},{id:"baboch",m:"sheya",n:"\u0411\u0430\u0431\u043E\u0447\u043A\u0430 \u0432 \u0442\u0435\u0430\u0442\u0440",c:20,f:"\u041C\u043D\u0435 \u0432 \u043B\u043E\u0436\u0443"},{id:"koryu",m:"sheya",n:"\u0411\u0443\u0441\u044B \u0438\u0437 \u043A\u043E\u0440\u044E\u0448\u043A\u0438",c:40,f:"\u041F\u0430\u0445\u043D\u0435\u0442 \u043E\u0433\u0443\u0440\u0446\u043E\u043C!"},{id:"plash",m:"spina",n:"\u041F\u043B\u0430\u0449 \u0441\u0443\u043F\u0435\u0440\u0433\u0435\u0440\u043E\u044F",c:40,f:"\u0421\u043F\u0435\u0448\u0443 \u043D\u0430 \u043F\u043E\u043C\u043E\u0449\u044C!"},{id:"plnoch",m:"spina",n:"\u041F\u043B\u0430\u0449 \u0431\u0435\u043B\u044B\u0445 \u043D\u043E\u0447\u0435\u0439",c:90,f:"\u041D\u0435 \u0441\u043F\u0438\u0442\u0441\u044F!"},{id:"krylya",m:"spina",n:"\u041A\u0440\u044B\u043B\u044C\u044F \u0433\u0440\u0438\u0444\u043E\u043D\u0430",c:250,f:"\u042F \u0441 \u0411\u0430\u043D\u043A\u043E\u0432\u0441\u043A\u043E\u0433\u043E!"}],si=Object.fromEntries(no.map(i=>[i.id,i])),Sa="totalEmissiveRadiance+=diffuseColor.rgb*(.16+.16*uNoch);",ef="totalEmissiveRadiance+=diffuseColor.rgb*(.24+.3*uNoch);",ln=(i,t={})=>xe(new Le({color:i,roughness:.75,side:Ne,...t}),{key:"gv",em:Sa}),to=(i="#ffb92e")=>xe(new Le({color:i,roughness:.3,metalness:.3,side:Ne}),{key:"gvz",em:ef}),Qu=(i,t,e={})=>xe(new Le({color:i,roughness:.06,metalness:.2,transparent:!0,opacity:t,side:Ne,depthWrite:!1,...e}),{key:"linza"}),eo=(i=[0,0,0],t=[0,0,0],e=[1,1,1])=>new de().compose(Ta(...i),new qe().setFromEuler(new cn(...t)),Ta(...e.length?e:[e,e,e])),De=(i,t,e,n)=>i.applyMatrix4(eo(t,e,n)),ii=(i=16,t=12)=>new Ue(1,i,t),Ye=(i,t)=>new Xt(i.length>1?di(i.map(e=>(e.index||e.setIndex([...Array(e.attributes.position.count).keys()]),e))):i[0],t),us=(i,t,e=20,n=!1,s=8)=>new Ts(new wi(i.map(r=>r.isVector3?r:Ta(...r)),n),e,t,s,n),nh=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new os(n);return s.colorSpace=xn,s.anisotropy=4,s},pi=(...i)=>{let t=new Te;return t.add(...i),t},Q_=i=>[[i*.36,.43,-.455],[i*.425,.435,-.39],[i*.465,.445,-.26],[i*.43,.45,-.08]],Up=[[-.055,.43,-.553],[0,.45,-.566],[.055,.43,-.553]],Ku=(i,t,e,n,s)=>{let r=[us(Up,t*.9,10)],o=new Te;for(let l of[-1,1]){let a=i(l),c=eo([l*.202,.405,-.505],[0,-l*.3,0]);r.push(us(a,t,64,!0).applyMatrix4(c),us(Q_(l),t*.85));let u=new Hi(new ze(a.map(d=>new ht(d.x,d.y))));if(s){let d=u.attributes.position,f=u.attributes.uv;for(let x=0;x<d.count;x++)f.setXY(x,.5-d.getX(x)/.36,.55+d.getY(x)/.32)}let h=new Xt(u.applyMatrix4(c),n);h.renderOrder=3,o.add(h)}return o.add(Ye(r,e)),o},tf=(i,t)=>e=>Array.from({length:i},(n,s)=>{let r=t(s/i*$e*2,e);return Ta(r[0],r[1],0)}),ih={},Lp=(i,t,e)=>{let n=new Fn(1,1,16,28),s=xe(new Le({map:t,roughness:.8,side:Ne}),{key:e,vp:"vec3 plT(float s,float x){float w=mix(.56,1.34,smoothstep(0.,.8,s)),k=s*s*(3.-2.*s);float y=1.255-.1*s-.44*s*s-x*x*mix(.5,.32,s)+sin(uT*7.-s*6.+x*2.)*.1*s+sin(uT*11.-s*9.-x*5.)*.028*s+cos(x*19.)*.022*(.4+s);return vec3(x*w+sin(uT*3.1-s*3.)*.09*s*s,y,.3-x*x*.5*(1.-k)+s*1.62);}",v:"{float s=1.-uv.y,x=uv.x-.5;transformed=plT(s,x);vec3 a=plT(s+.01,x)-transformed,b=plT(s,x+.01)-transformed;vNormal=normalize(normalMatrix*cross(a,b));}",col:`if(!gl_FrontFacing)diffuseColor.rgb=${i};`,em:Sa}),r=new Xt(n,s);return r.frustumCulled=!1,r},Np=i=>Ye([De(new Pe(.34,.075,10,32),[0,1.2,-.09],[$e/2+.18,0,0]),De(ii(12,8),[-.12,1.13,-.47],[0,0,0],[.055,.055,.03]),De(ii(12,8),[.12,1.13,-.47],[0,0,0],[.055,.055,.03])],i),Dp=(i,t,e)=>{let n=i.GT.attributes,s=new pe,r=n.position.clone(),o=n.normal;for(let l=0;l<r.count;l++){let a=r.getX(l)+o.getX(l)*t,c=r.getY(l)+o.getY(l)*t*.4,u=r.getZ(l)+o.getZ(l)*t;e&&([a,c,u]=e(a,c,u)),r.setXYZ(l,a,c,u)}return s.setAttribute("position",r),s.setAttribute("normal",o),s.setIndex(i.GT.index),s},sh={vp:"varying vec3 vL;",fp:"varying vec3 vL;"},Fp={krug:()=>({g:Ku(tf(40,i=>[Math.cos(i)*.142,Math.sin(i)*.142]),.015,to("#ffcf5a"),Qu("#cfe4ff",.16))}),serdce:()=>({g:Ku(tf(56,i=>{let t=Math.sin(i),e=Math.cos;return[t*t*t*.178,(13*e(i)-5*e(2*i)-2*e(3*i)-e(4*i))*.0108+.018]}),.021,ln("#ff3d7f",{roughness:.3}),Qu("#ff2f78",.4))}),avia:()=>{let i=nh(256,192,(e,n,s)=>{let r=e.createLinearGradient(0,0,0,s);[[0,"#2b3fb8"],[.35,"#a45bd0"],[.55,"#ff7a6b"],[.7,"#ffd27a"],[.71,"#7a3f8f"],[1,"#23195e"]].forEach(o=>r.addColorStop(...o)),e.fillStyle=r,e.fillRect(0,0,n,s),e.fillStyle="#fff3c4",e.beginPath(),e.arc(168,112,15,0,7),e.fill(),e.fillStyle="#231552";for(let o=0;o<14;o++)e.fillRect(o*20,134-o*37%23-4,17,40);e.beginPath(),e.moveTo(60,134),e.lineTo(66,62),e.lineTo(72,134),e.fill(),e.fillStyle="#ffffff50",e.beginPath(),e.moveTo(20,0),e.lineTo(70,0),e.lineTo(10,130),e.lineTo(-40,130),e.fill()}),t=xe(new Le({map:i,roughness:.1,metalness:.1,side:Ne}),{key:"gvl",em:"totalEmissiveRadiance+=diffuseColor.rgb*.5;"});return{g:Ku(tf(48,(e,n)=>{let s=Math.sin(e);return[Math.cos(e)*.17*(1-.14*Math.max(0,-s))+(s<0?-s*n*.012:0),s>0?Math.pow(s,.8)*.105:s*.158]}),.013,to(),t,1)}},letn:()=>{let i=[],t=[],e=new Te;for(let n of[-1,1]){let s=eo([n*.202,.405,-.515],[0,-n*.3,0]);i.push(new Pe(.142,.04,10,36).applyMatrix4(s)),t.push(new Pe(.128,.018,8,36).applyMatrix4(eo([0,0,-.026])).applyMatrix4(s));let r=new Xt(new Ys(.125,32).applyMatrix4(s),Qu("#ffb347",.26));r.renderOrder=3,e.add(r)}return i.push(De(new ue(1,1,.085,48,1,!0,$e+.72,$e*2-1.44),[0,.43,-.07],[0,0,0],[.535,1,.46]),us(Up,.03,10)),t.push(...[-1,1].map(n=>De(new Pn(.03,.11,.07),[n*.485,.43,-.24],[0,-n*.45,0]))),e.add(Ye(i,ln("#6b3d22")),Ye(t,to())),{g:e}},ushanka:()=>{let i=di([De(new Pe(1,.2,12,40),[0,.57,-.065],[$e/2,0,0],[.46,.4,.42]),De(ii(20,14),[0,.72,-.4],[-.28,0,0],[.3,.17,.085]),...[-1,1].map(n=>De(ii(18,14),[n*.475,.745,-.05],[0,0,-n*.1],[.085,.25,.24]))]),t=Ye([De(new Ue(1,32,14,0,$e*2,0,$e/2),[0,.56,-.065],[0,0,0],[.475,.45,.42])],ln("#8a6a52")),e=Ye([us([[-.47,.95,-.05],[-.25,1.05,-.05],[0,1.03,-.05],[.25,1.05,-.05],[.47,.95,-.05]],.014,24),...[-1,1].map(n=>De(new Pe(.07,.016,8,20),[n*.075,1.05,-.05],[0,0,n*.35],[1,.6,1]))],ln("#c9a98a"));return{g:pi(ba(i,3,.075,"",9),t,e)}},beska:()=>{let i=eo([0,.755,-.13],[-.16,0,.12]),t=nh(512,64,(a,c,u)=>{a.fillStyle="#10173d",a.fillRect(0,0,c,u),a.fillStyle="#ffd25a",a.font="800 46px Arial,sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText("\u0411\u0410\u0420\u0421\u0418\u041A",c/2,u/2+3)}),e=new Xt(new ue(.262,.255,.1,40,1,!0,$e/2,$e),ln("#fff",{map:t})),n=Ye([new ue(.262,.255,.1,40,1,!0,-$e/2,$e)],ln("#10173d")),s=Ye([De(ii(36,16),[0,.095,0],[0,0,0],[.335,.07,.335]),De(new ue(.3,.26,.05,36),[0,.06,0])],ln("#f7f5ee")),r=Ye([De(new Pe(.325,.011,8,40),[0,.085,0],[$e/2,0,0])],ln("#2b50c8")),o=[-1,1].map(a=>{let c=new Fn(.075,.62,1,14);c.translate(0,-.31,0);let u=xe(new Le({color:"#10173d",roughness:.6,side:Ne}),{key:"lent",v:"{float s=1.-uv.y;transformed.z+=s*s*.32+s*.2+sin(uT*8.-s*5.+position.x)*.09*s;transformed.y+=s*.33;transformed.x+=sin(uT*6.1-s*4.)*.06*s;}",em:Sa}),h=new Xt(c,u);return h.position.set(a*.055,-.01,.262),h.frustumCulled=!1,h}),l=pi(e,n,s,r,...o);return l.applyMatrix4(i),{g:l}},naush:()=>{let i=Ye([us([[-.53,.42,.05],[-.545,.68,.12],[-.36,.93,.17],[0,1.02,.18],[.36,.93,.17],[.545,.68,.12],[.53,.42,.05]],.04,40)],ln("#1b1f3a",{roughness:.35})),t=[],e=[],n=[];for(let r of[-1,1]){let o=[0,0,$e/2];e.push(De(new ue(.17,.18,.1,28),[r*.56,.37,.03],o)),t.push(De(new Pe(.13,.05,10,28),[r*.505,.37,.03],[0,$e/2,0])),n.push(De(new Pe(.125,.022,8,32),[r*.615,.37,.03],[0,$e/2,0]),De(new ue(.05,.05,.02,20),[r*.615,.37,.03],o))}let s=xe(new Le({color:"#22e6ff",roughness:.4}),{key:"naus",fp:"uniform float uMuz;",em:"totalEmissiveRadiance+=mix(vec3(.05,.75,1.),vec3(1.,.15,.75),.5+.5*sin(uT*2.))*(.5+1.6*uMuz);"});return{g:pi(i,Ye(e,ln("#ffc400",{roughness:.3})),Ye(t,ln("#2a2f55")),Ye(n,s))}},treug:()=>{let t=[],e=[],n=[],s=a=>Math.pow(.5+.5*Math.cos(3*a),1.5),r=(a,c)=>{let u=s(a),h=.475,d=.6+.2*u,f=h+(d-h)*(1-(1-c)*(1-c)*.4-0)*c**.6,x=.6+c*c*(.36-.3*u)+c*.02,S=Math.sin(a)*f,p=-Math.cos(a)*f*.93;return[S,x,p-.06]};for(let a=0;a<96;a++)for(let c=0;c<=6;c++)t.push(...r(a/96*$e*2,c/6));for(let a=0;a<96;a++)for(let c=0;c<6;c++){let u=a*7+c,h=(a+1)%96*7+c;e.push(u,h,u+1,h,h+1,u+1)}for(let a=0;a<96;a++)n.push(Ta(...r(a/96*$e*2,1)));let o=new pe;o.setAttribute("position",new zt(t,3)),o.setAttribute("uv",new zt(new Float32Array(t.length/3*2),2)),o.setIndex(e),o.computeVertexNormals();let l=ln("#1d2147",{roughness:.85});return{g:pi(Ye([o,De(new Ue(1,32,14,0,$e*2,0,$e/2),[0,.59,-.06],[0,0,0],[.485,.36,.45])],l),Ye([us(n,.02,160,!0),De(ii(14,8),[.37,.86,-.335],[0,0,0],[.055,.055,.03])],to()),Ye([De(new Pe(.05,.03,8,24),[.375,.86,-.32],[0,-.75,0])],ln("#f4f1ea")))}},shpil:()=>{let t=(a,c,u,h,d=24)=>De(new ue(a,c,u,d),[0,h,-.1]),e=Ye([t(.2,.2,.11,.7150000000000001,4),t(.13,.13,.13,.875,4),t(.15,.15,.02,.96,4)].map(a=>a),ln("#f2bf4c")),n=[t(.215,.215,.025,.66+.12,4),t(.2,.215,.025,.66,4)];for(let a=0;a<4;a++)for(let c of[-.5,.5]){let u=a*$e/2;n.push(De(new ue(.014,.014,.14,8),[Math.cos(u)*.115+Math.sin(u)*c*.14,.66+.215,-.1+Math.sin(u)*.115-Math.cos(u)*c*.14]))}let s=Ye([t(.055,.13,.08,.66+.35,16),t(.05,.05,.05,.66+.41,16),t(.006,.055,.62,.66+.74,12),De(ii(12,8),[0,.66+1,-.1],[0,0,0],[.028,.028,.028])],to()),r=new ze;r.moveTo(-.13,.02),r.quadraticCurveTo(0,-.05,.15,.045),r.lineTo(.1,.05),r.lineTo(.09,.05),r.quadraticCurveTo(.13,.13,.05,.2),r.lineTo(.02,.2),r.quadraticCurveTo(.07,.12,.02,.06),r.lineTo(-.02,.06),r.quadraticCurveTo(.02,.13,-.05,.18),r.lineTo(-.07,.18),r.quadraticCurveTo(-.03,.11,-.08,.055),r.closePath();let o=new Xt(new tn(r,{depth:.02,bevelEnabled:!1}),to("#ffd057"));o.position.set(0,.66+1.08,-.1);let l=Ye([us([[-.5,.3,-.02],[-.42,.6,-.06],[-.17,.7,-.1]],.013,16),us([[.5,.3,-.02],[.42,.6,-.06],[.17,.7,-.1]],.013,16)],ln("#2a248a"));return{g:pi(e,Ye(n,ln("#fffaf0")),s,o,l),shag:a=>{o.rotation.y=Math.sin(a*.9)*.9+a*.25}}},teln:i=>{let t=xe(new Le({color:"#ffffff",roughness:.9}),{key:"teln",...sh,v:"vL=position;",col:"{if(vL.y<.43||vL.y>1.18)discard;diffuseColor.rgb=mix(vec3(.93,.95,.98),vec3(.05,.13,.45),smoothstep(.24,.29,abs(fract(vL.y*9.5)-.5)));if(vL.y<.475||vL.y>1.13)diffuseColor.rgb=vec3(.05,.13,.45);diffuseColor.rgb*=.93+.07*sin(vL.x*160.);}",em:Sa});return{b:pi(new Xt(Dp(i,.075),t))}},dozhd:i=>{let t="#ffd21f",e=xe(new Le({color:t,roughness:.22,side:Ne}),{key:"dozhd",...sh,v:"vL=position;{float k=max(0.,.8-position.y);transformed.xz+=normalize(position.xz+vec2(.001))*sin(atan(position.x,position.z)*9.+uT*3.)*.028*k;transformed.z+=k*.05*sin(uT*5.+position.x*4.);}",col:"{if(vL.y<.22||vL.y>1.2)discard;float f=step(vL.z,0.);diffuseColor.rgb*=1.-.35*f*smoothstep(.012,.006,abs(vL.x-.05));vec2 b=vec2(vL.x+.0,fract(vL.y*6.)/6.-.083);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.1,.12,.35),f*smoothstep(.03,.024,length(b)));if(vL.y<.25)diffuseColor.rgb*=.8;}",em:Sa}),n=Ye([De(new Ue(1,28,14,0,$e*2,0,$e*.55),[0,1.2,.27],[2.5,0,0],[.33,.24,.2])],ln(t,{roughness:.25}));n.name="kapyushon";let s=Ye([De(new Pe(.36,.055,10,32),[0,1.17,-.08],[$e/2+.18,0,0])],ln(t,{roughness:.25}));return{b:pi(new Xt(Dp(i,.095,(r,o,l)=>{let a=1+.34*Math.max(0,.85-o);return[r*a,o,(l-.05)*a+.05]}),e),n,s),kap:n}},baboch:()=>{let i=ln("#8b1fd1",{roughness:.45}),t=[De(ii(14,10),[0,1.09,-.545],[0,0,0],[.05,.055,.045])];for(let e of[-1,1])t.push(De(new Vi(.125,.23,20,1),[e*.125,1.09,-.54],[0,0,e*$e/2],[1,1,.42]),De(ii(14,8),[e*.235,1.09,-.54],[0,0,0],[.03,.122,.05]));return{b:pi(Ye(t,i),Ye([De(new Pe(.4,.03,8,40),[0,1.14,-.1],[$e/2-.1,0,0])],ln("#1a1a3e")))}},koryu:()=>{let i=[],t=[De(new Pe(.405,.014,8,48),[0,1.13,-.1],[$e/2-.14,0,0])],e=[];for(let r=-3;r<=3;r++){let o=r*.33,l=Math.sin(o)*.44,a=-.1-Math.cos(o)*.47,c=1+Math.abs(r)*.012,u=[0,-o,0],h=eo([l,c,a],u);for(let[d,f,x]of[[ii(14,10),[0,0,0],[.042,.115,.026]],[new Vi(1,1,3),[0,-.135,0],[.05,.07,.012]],[new Vi(1,1,3),[0,-.005,0],[.062,.05,.008]]])i.push(De(d,f,[0,0,0],x).applyMatrix4(h));for(let d of[-1,1])e.push(De(ii(8,6),[d*0,.066,-.022],[0,0,0],[.011,.011,.008]).applyMatrix4(h))}let n=xe(new Le({color:"#dbe8f2",roughness:.25,metalness:.25}),{key:"koryu",...sh,v:"vL=position;transformed.z-=max(0.,1.11-position.y)*(.05+.18*sin(uT*5.+position.x*7.));transformed.x+=max(0.,1.11-position.y)*.2*sin(uT*4.+position.x*9.);",col:"diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.3,.42,.45),.45*smoothstep(.0,.1,vL.y-1.03));",em:ef}),s=xe(new Le({color:"#101430",roughness:.2}),{key:"korg",v:"transformed.z-=max(0.,1.11-position.y)*(.05+.18*sin(uT*5.+position.x*7.));transformed.x+=max(0.,1.11-position.y)*.2*sin(uT*4.+position.x*9.);"});return{b:pi(Ye(i,n),Ye(e,s),Ye(t,ln("#3b5a7a")))}},plash:()=>{let i=ih.p||(ih.p=nh(512,640,(t,e,n)=>{t.fillStyle="#d3122c",t.fillRect(0,0,e,n);let s=e/2,r=330,o=l=>{t.beginPath(),t.moveTo(s-120*l,r-110*l),t.lineTo(s+120*l,r-110*l),t.lineTo(s+120*l,r+10*l),t.quadraticCurveTo(s+100*l,r+100*l,s,r+150*l),t.quadraticCurveTo(s-100*l,r+100*l,s-120*l,r+10*l),t.closePath()};o(1.25),t.fillStyle="#ffc400",t.fill(),o(1.1),t.fillStyle="#1c1670",t.fill(),t.fillStyle="#ffc400",t.font="900 210px Arial,sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("\u0411",s,r+8),t.fillRect(0,n-26,e,26)}));return{b:pi(Lp("vec3(.42,.02,.08)",i,"plash"),Np(ln("#ffc400",{roughness:.4})))}},plnoch:()=>{let i=ih.n||(ih.n=nh(512,640,(t,e,n)=>{let s=t.createLinearGradient(0,0,0,n);[[0,"#1a1a66"],[.3,"#5a4bb8"],[.52,"#d98bc4"],[.68,"#ffc98a"],[.72,"#ffe2a8"],[.73,"#8f7bc9"],[1,"#2a2a80"]].forEach(o=>s.addColorStop(...o)),t.fillStyle=s,t.fillRect(0,0,e,n),t.fillStyle="#fff";for(let o=0;o<70;o++){let l=o*97%260;t.globalAlpha=.9-l/330,t.beginPath(),t.arc(o*151%512,l,1.5+o%3,0,7),t.fill()}t.globalAlpha=1,t.fillStyle="#1d1552",t.strokeStyle="#1d1552",t.lineWidth=15;let r=462;t.fillRect(0,r-24,130,15),t.fillRect(382,r-24,130,15),t.fillRect(112,r-46,34,54),t.fillRect(366,r-46,34,54),t.beginPath(),t.moveTo(130,r-16),t.lineTo(226,r-128),t.moveTo(382,r-16),t.lineTo(286,r-128),t.stroke(),t.lineWidth=4;for(let o=1;o<6;o++)t.beginPath(),t.moveTo(130+o*16,r-10-o*19),t.lineTo(130+o*16,r-34-o*19),t.moveTo(382-o*16,r-10-o*19),t.lineTo(382-o*16,r-34-o*19),t.stroke();t.fillStyle="#ffe9b0";for(let o=0;o<12;o++)t.fillRect(206+o*31%70,r+16+o*13,40+o*17%50,4)}));return{b:pi(Lp("vec3(.12,.1,.4)",i,"plash2"),Np(ln("#3a2fa0",{roughness:.5})))}},krylya:()=>{let i=xe(new Le({color:"#ffb52e",roughness:.32,metalness:.3,side:Ne}),{key:"gkr",...sh,v:"vL=position;transformed.z+=length(position.xy)*length(position.xy)*.1*sin(uT*2.6+.6);",col:"{float l=length(vL.xy);diffuseColor.rgb*=vL.z>.062?vec3(1.12,1.14,1.35):vL.z>.02?vec3(.95,.86,.7):vec3(.78,.6,.4)+.35*smoothstep(.45,1.05,l);}",em:ef}),t=[-1,1].map(e=>{let n=[De(ii(14,10),[e*.09,.1,0],[0,0,-e*.8],[.13,.2,.06])];for(let[r,o,l,a,c,u,h]of[[9,.86,.24,.085,-.02,.12,1.75],[8,.56,.17,.08,.03,.2,1.7],[6,.32,.1,.075,.075,.3,1.6]])for(let d=0;d<r;d++){let f=d/(r-1),x=u+(h-u)*f,S=o*(1-.42*f*f);n.push(De(ii(8,7),[Math.sin(x)*(l+S/2)*e,Math.cos(x)*(l+S/2),c+d*.004],[0,0,-e*x],[a*(1-.15*f),S/2,.014]))}let s=Ye(n,i);return s.position.set(e*.17,1.02,.42),s.frustumCulled=!1,s});return{b:pi(...t),shag:e=>{let n=Math.sin(e*2.6)*.13;t.forEach((s,r)=>{let o=r?1:-1;s.rotation.set(.62,-o*.45,-o*(n+.02))})}}}}});function Vp({kt:i,sc:t,zv:e,S:n,po:s,vd:r,tv:o,is:l,tiho:a,fraza:c}){let u=ty(),h=rr("#gard"),d=rr("#gar"),f=H=>Gp.includes(H)||u.k.includes(H),x=()=>{try{localStorage.setItem(Op,JSON.stringify(u))}catch{}},S={},p={glaza:"zh",golova:null,telo:null,sheya:"sharf",spina:null},m=new Map,M=(H,Y)=>{if(!H)return;if(H==="zh"){i.och.visible=Y;return}if(H==="sharf"){i.sharf.visible=Y;return}let lt=S[H];if(!lt){if(!Y)return;lt=S[H]=Fp[H](i),lt.g&&i.gol.add(lt.g),lt.b&&i.G.add(lt.b)}lt.g&&(lt.g.visible=Y),lt.b&&(lt.b.visible=Y),lt.shag&&(Y?m.set(H,lt.shag):m.delete(H))},b=H=>{for(let Y of Bp)p[Y]!==H[Y]&&(M(p[Y],!1),p[Y]=H[Y],M(p[Y],!0));i.uT_.uSk.value=p.telo&&si[p.telo].sk||0,i.uG_.uSk.value=p.golova&&si[p.golova].u?1:0,S.dozhd&&(S.dozhd.kap.visible=!p.spina),p.spina?(i.hv.position.set(0,1.36,.12),i.hv.rotation.set(0,-sr/2,.42)):(i.hv.position.set(.25,1.24,.12),i.hv.rotation.set(0,-1.35,-.12))};b(u.n);let _=rr("#prib"),y=0,v=0,g=-99,T=0,A=()=>{for(let H of document.querySelectorAll(".rub"))H.textContent=u.r;d.setAttribute("aria-label",`\u0413\u0430\u0440\u0434\u0435\u0440\u043E\u0431, ${u.r} ${zp(u.r,"\u0438\u0433\u0440\u043E\u0432\u043E\u0439 \u0440\u0443\u0431\u043B\u044C","\u0438\u0433\u0440\u043E\u0432\u044B\u0445 \u0440\u0443\u0431\u043B\u044F","\u0438\u0433\u0440\u043E\u0432\u044B\u0445 \u0440\u0443\u0431\u043B\u0435\u0439")}`)},w=(H,Y)=>{u.r+=H,v+=H,A(),x(),Y&&(_.textContent=`+${H} ${Y}`,_.classList.add("vid"),y=2.6)},R={},C=H=>{!n.igra||T-(R[H]??-99)<60||(R[H]=T,u.m.includes(H)?w(2,"\u0441\u043D\u043E\u0432\u0430 \u0437\u0434\u0435\u0441\u044C"):(u.m.push(H),w(10,"\u043D\u043E\u0432\u043E\u0435 \u043C\u0435\u0441\u0442\u043E")))},E=()=>{n.igra&&!h.open&&T-g>=12&&(g=T,w(5,"\u0437\u0430 \u0442\u0440\u044E\u043A"))},I=di([new ue(.62,.62,.1,28),new Pe(.62,.085,8,32).rotateX(sr/2),...[-1,1].map(H=>new Ue(.24,12,8).scale(1,.35,.8).translate(0,H*.05,.12)),...[-1,1].flatMap(H=>[-.3,-.1,.1,.3].map(Y=>new Ue(.09,8,6).scale(1,.6,1.2).translate(Y,H*.055,-.2-(Math.abs(Y)<.2?.09:0))))]).rotateX(sr/2),N=new jn(I,xe(new Le({color:"#ffbe32",roughness:.28,metalness:.3}),{key:"moneta",em:"totalEmissiveRadiance+=diffuseColor.rgb*(.3+.5*uNoch);"}),40);N.frustumCulled=!1,N.count=0,N.visible=!1,t.add(N);let D=[],k=null,O=4,U=new de,V=new qe,J=new B(0,1,0),it=new B,dt=new B,W=new Ut("#ffc44d"),st=(H,Y,lt,ft,K,j)=>{let gt=H+ft*j,Rt=lt+K*j;j&&o.h(gt,Rt)+3>Y&&(gt=H,Rt=lt);let G=o.h(gt,Rt)+3;G<Y+12&&D.push({x:gt,y:Math.max(Y,G),z:Rt})},pt=H=>{let Y=H[Math.min(r.i||0,H.length-1)].s+60,lt=H[H.length-1].s-30,ft=lt-Y;if(ft<60)return;let K=oh(Math.floor(ft/90),1,8),j=0;for(let gt=0;gt<K;gt++)for(let Rt=0;Rt<5;Rt++){let G=Y+ft*gt/K+Rt*9;for(;j<H.length-2&&H[j+1].s<G;)j++;let nt=H[j],ut=H[j+1],_t=oh((G-nt.s)/(ut.s-nt.s||1),0,1),wt=Math.hypot(ut.x-nt.x,ut.z-nt.z)||1;st(nt.x+(ut.x-nt.x)*_t,nt.y+(ut.y-nt.y)*_t,nt.z+(ut.z-nt.z)*_t,-(ut.z-nt.z)/wt,(ut.x-nt.x)/wt,[0,6,0,-6][gt%4]*Math.sin((Rt+.5)/5*sr))}},mt=(H,Y)=>{if(!n.igra){N.visible=!1;return}let lt=r.P&&!r.kon?r.P:null;if(lt!==k&&(k=lt,D=[],O=3,lt&&pt(lt)),!lt&&(D.length&&D.every(K=>{let j=K.x-s.x,gt=K.z-s.z,Rt=Math.hypot(j,gt);return Rt>200||Rt>12&&-Math.sin(s.yaw)*j-Math.cos(s.yaw)*gt<0})&&(D=[],O=12),!D.length&&(O-=H)<=0)){O=12;let K=-Math.sin(s.yaw),j=-Math.cos(s.yaw);for(let gt=0;gt<5;gt++){let Rt=s.x+K*(75+gt*9),G=s.z+j*(75+gt*9);o.h(Rt,G)+3<s.y+12&&st(Rt,Math.max(s.y,o.h(Rt,G)+6),G,-j,K,Math.sin(gt*.8)*4)}}let ft=0;for(let K=D.length-1;K>=0;K--){let j=D[K],gt=s.x-j.x,Rt=s.y+.8-j.y,G=s.z-j.z,nt=Math.hypot(gt,Rt,G);if(nt<3.2){if(D.splice(K,1),w(1),d.classList.remove("bum"),d.offsetWidth,d.classList.add("bum"),e.zvon([19],.4),!a)for(let ut=0;ut<7;ut++)l.add(j.x,j.y,j.z,(Math.random()-.5)*7,Math.random()*6,(Math.random()-.5)*7,W,1.5,.7);continue}if(nt<9){let ut=1-Math.exp(-7*H);j.x+=gt*ut,j.y+=Rt*ut,j.z+=G*ut}nt<420&&(V.setFromAxisAngle(J,Y*2.6+j.x*.05),dt.setScalar(1),it.set(j.x,j.y+Math.sin(Y*2+j.z)*.2,j.z),N.setMatrixAt(ft++,U.compose(it,V,dt)))}N.count=ft,N.visible=ft>0,ft&&(N.instanceMatrix.needsUpdate=!0)},at="glaza",ot={},Lt=0,Tt=0,kt=0,ee=0,ct=0,yt=null,Mt=0,Z=rr("#gas"),Ct=rr("#gak"),Gt=rr("#gat"),Nt=[...document.querySelectorAll("#gam button")],qt={glaza:-.35,golova:-.1,telo:-.2,sheya:-.4,spina:1.95},ge=()=>b({...u.n,...ot}),ve={};for(let H of no){let Y=document.createElement("button"),lt=document.createElement("i"),ft=document.createElement("b"),K=document.createElement("span"),j=no.indexOf(H);Y.className="ve",Y.dataset.id=H.id,lt.style.backgroundPosition=`${j%6*20}% ${(j/6|0)*50}%`,ft.textContent=H.n,Y.append(lt,ft,K),Y.onclick=()=>Xe(H),ve[H.id]={b:Y,c:K}}let X=()=>Object.values(ot).filter(H=>H&&!f(H)),$t=()=>X().reduce((H,Y)=>H+si[Y].c,0),le=()=>{A();let H=X(),Y=$t(),lt=Y-u.r;Nt.forEach(ft=>{let K=ft.dataset.m===at;ft.setAttribute("aria-selected",K),ft.tabIndex=K?0:-1});for(let ft of no){let K=ve[ft.id],j=p[ft.m]===ft.id;K.b.setAttribute("aria-pressed",j),K.b.classList.toggle("prim",j&&!f(ft.id)),K.c.className=f(ft.id)?"":"mon",K.c.textContent=f(ft.id)?j?"\u041D\u0430\u0434\u0435\u0442\u043E":"\u0415\u0441\u0442\u044C":ft.c}Ct.disabled=H.length>0&&lt>0,Ct.textContent=H.length?lt>0?`\u041D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 ${lt}`:H.length>1?`\u0412\u0437\u044F\u0442\u044C ${H.length} ${zp(H.length,"\u0432\u0435\u0449\u044C","\u0432\u0435\u0449\u0438","\u0432\u0435\u0449\u0435\u0439")} \u0437\u0430 ${Y}`:`\u0412\u0437\u044F\u0442\u044C \u0437\u0430 ${Y}`:"\u0413\u043E\u0442\u043E\u0432\u043E",Gt.textContent=H.length&&lt>0?"\u0412 \u043F\u043E\u043B\u0451\u0442\u0435 \u043D\u043E\u0432\u043E\u0435 \u043C\u0435\u0441\u0442\u043E \u0434\u0430\u0451\u0442 10, \u0442\u0440\u044E\u043A 5, \u043C\u043E\u043D\u0435\u0442\u0430 1.":H.length>1?"\u041F\u0440\u0438\u043C\u0435\u0440\u043A\u0430: "+H.map(ft=>si[ft].n.toLowerCase()).join(", "):H.length?"\u041F\u0440\u0438\u043C\u0435\u0440\u043A\u0430: "+si[H[0]].n.toLowerCase():"\u0418\u0433\u0440\u043E\u0432\u044B\u0435 \u0440\u0443\u0431\u043B\u0438 \u043A\u043E\u043F\u044F\u0442\u0441\u044F \u0432 \u043F\u043E\u043B\u0451\u0442\u0435."},we=(H,Y)=>{at=H,Z.replaceChildren(...no.filter(lt=>lt.m===H).map(lt=>ve[lt.id].b)),Z.scrollTop=Z.scrollLeft=0,Z.setAttribute("aria-labelledby","ga-"+H),kt=qt[H],le(),Y&&Nt.find(lt=>lt.dataset.m===H).focus()},bt=(H,Y)=>{ee=1,c(H?H.f:"\u041C\u0443\u0440!",Y?2:1),Y&&!a&&(ct=1)},Xe=H=>{let Y=p[H.m]===H.id;f(H.id)?(delete ot[H.m],u.n[H.m]=Y?null:H.id,x()):Y?delete ot[H.m]:ot[H.m]=H.id,ge(),kt=qt[H.m],Y||(bt(H),e.zvon([14],.35)),le()},Ot=()=>{let H=X();if(!H.length){h.close();return}let Y=$t();if(!(Y>u.r)){u.r-=Y;for(let lt of H)u.k.push(lt),u.n[si[lt].m]=lt;ot={},x(),ge(),le(),e.zvon([7,14],.7),bt(si[H[H.length-1]],1)}},re=()=>{h.open||(ot={},we(at),Tt=0,h.showModal(),document.body.classList.add("gard"),Nt.find(H=>H.dataset.m===at).focus({preventScroll:!0}))};h.addEventListener("close",()=>{ot={},ge(),kt=0,yt=null,document.body.classList.remove("gard"),d.focus({preventScroll:!0}),d.blur()}),d.onclick=re,Ct.onclick=Ot,rr("#gaz").onclick=()=>h.close(),Nt.forEach((H,Y)=>{H.onclick=()=>we(H.dataset.m),H.onkeydown=lt=>{let ft={ArrowRight:1,ArrowLeft:-1}[lt.key];ft&&(lt.preventDefault(),we(Nt[(Y+ft+5)%5].dataset.m,1))}}),h.addEventListener("pointerdown",H=>{if(H.target===h){yt=H.pointerId,Mt=H.clientX,h._p=0;try{h.setPointerCapture(H.pointerId)}catch{}}}),h.addEventListener("pointermove",H=>{if(H.pointerId!==yt)return;let Y=H.clientX-Mt;Mt=H.clientX,h._p+=Math.abs(Y),kt+=Y*.011,Tt+=Y*.011});let F=H=>{H.pointerId===yt&&(yt=null,H.type==="pointerup"&&h._p<6&&bt(p.golova&&si[p.golova]))};h.addEventListener("pointerup",F),h.addEventListener("pointercancel",F),A();let P={D:u,na:p,odet:b,mesto:C,tryuk:E,dat:w,otkr:re,vkladka:we,tron:Xe,vzyat:Ot,get L(){return D},get w(){return Lt},get open(){return h.open},get zar(){return v},nachat(){v=0},ugol:H=>rh(Lt)*(Tt+$()-(sr-.62)*rh(H)),shag(H,Y){T+=H,Lt=oh(Lt+(h.open?1:-1)*H/(a?.01:.7),0,1),Tt+=(kt-Tt)*(1-Math.exp(-6*H)),ct>0&&(ct=Math.max(0,ct-H/.9)),ee>0&&(ee=Math.max(0,ee-H/.55),i.G.position.y=.1+(a?0:Math.sin((1-ee)*sr)*.42));for(let lt of m.values())lt(a?Y*.3:Y);y>0&&(y-=H)<=0&&_.classList.remove("vid"),h.open||mt(H,Y)},kray(H){if(!h.open)return H;let Y=h.getBoundingClientRect();return Y.width>H*.8?H:Y.left},kadr(H,Y,lt){let ft=rh(Lt);if(ft<=0){H.view&&H.view.enabled&&H.clearViewOffset();return}let K=h.open?h.getBoundingClientRect():P._r;if(!K)return;P._r=K;let j=K.width>Y*.8;H.setViewOffset(Y,lt,j?0:(Y-K.left)/2*ft,j?(lt-K.top)/2*ft:0,Y,lt)}},$=()=>ct>0?rh(1-ct)*sr*2:0;return P}var Op,sr,oh,rh,rr,Bp,Gp,K_,ty,zp,Hp=Be(()=>{en();Kr();ni();kp();Op="kover-garderob",sr=Math.PI,oh=(i,t,e)=>Math.min(e,Math.max(t,i)),rh=i=>i*i*(3-2*i),rr=i=>document.querySelector(i),Bp=["glaza","golova","telo","sheya","spina"],Gp=["zh","sharf"],K_=()=>({r:100,k:[],n:{glaza:"zh",golova:null,telo:null,sheya:"sharf",spina:null},m:[]}),ty=()=>{let i=K_();try{let t=JSON.parse(localStorage.getItem(Op));if(t&&typeof t=="object"&&(Number.isFinite(t.r)&&(i.r=oh(Math.floor(t.r),0,999999)),Array.isArray(t.k)&&(i.k=[...new Set(t.k)].filter(e=>si[e]&&si[e].c)),Array.isArray(t.m)&&(i.m=[...new Set(t.m)].filter(e=>typeof e=="string").slice(0,200)),t.n&&typeof t.n=="object"))for(let e of Bp){let n=t.n[e];n===null?i.n[e]=null:si[n]&&si[n].m===e&&(Gp.includes(n)||i.k.includes(n))&&(i.n[e]=n)}}catch{}return i},zp=(i,t,e,n)=>{let s=i%100,r=i%10;return s>10&&s<15?n:r===1?t:r>1&&r<5?e:n}});var io,nf=Be(()=>{io={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});var ri,ey,sf,ny,Ns,so=Be(()=>{en();ri=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},ey=new $s(-1,1,1,-1,0,1),sf=class extends pe{constructor(){super(),this.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new zt([0,2,0,0,2,0],2))}},ny=new sf,Ns=class{constructor(t){this._mesh=new Xt(ny,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,ey)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}});var ah,Wp=Be(()=>{en();so();ah=class extends ri{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Fe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ci.clone(t.uniforms),this.material=new Fe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ns(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var wa,lh,Xp=Be(()=>{so();wa=class extends ri{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,l;this.inverse?(o=0,l=1):(o=1,l=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(l),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},lh=class extends ri{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}});var ch,qp=Be(()=>{en();nf();Wp();Xp();ch=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new ht);this._width=n.width,this._height=n.height,e=new an(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:fn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ah(io),this.copyPass.material.blending=cs,this.timer=new na}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let l=this.renderer.getContext(),a=this.renderer.state.buffers.stencil;a.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),a.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}wa!==void 0&&(o instanceof wa?n=!0:o instanceof lh&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ht);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var hh,Yp=Be(()=>{en();so();hh=class extends ri{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ut}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}});var Zp,Jp=Be(()=>{en();Zp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ut(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}});var ro,$p=Be(()=>{en();so();nf();Jp();ro=class i extends ri{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new ht(t.x,t.y):new ht(256,256),this.clearColor=new Ut(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new an(r,o,{type:fn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let h=new an(r,o,{type:fn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let d=new an(r,o,{type:fn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let l=Zp;this.highPassUniforms=Ci.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Fe({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];let a=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(a[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ht(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ci.clone(io.uniforms),this.blendMaterial=new Fe({uniforms:this.copyUniforms,vertexShader:io.vertexShader,fragmentShader:io.fragmentShader,premultipliedAlpha:!0,blending:ti,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ut,this._oldClearAlpha=1,this._basic=new $n,this._fsQuad=new Ns(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ht(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let l=this.renderTargetBright;for(let a=0;a<this.nMips;a++)this._fsQuad.material=this.separableBlurMaterials[a],this.separableBlurMaterials[a].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[a].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[a]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[a].uniforms.colorTexture.value=this.renderTargetsHorizontal[a].texture,this.separableBlurMaterials[a].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[a]),t.clear(),this._fsQuad.render(t),l=this.renderTargetsVertical[a];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let l=e[o],a=o+1<t?e[o+1]:0,c=l+a;s.push((o*l+(o+1)*a)/c),r.push(c)}return new Fe({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ht(.5,.5)},direction:{value:new ht(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Fe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};ro.BlurDirectionX=new ht(1,0);ro.BlurDirectionY=new ht(0,1)});var Aa,jp=Be(()=>{Aa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`}});var uh,Qp=Be(()=>{en();so();jp();uh=class extends ri{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ci.clone(Aa.uniforms),this.material=new Vr({name:Aa.name,uniforms:this.uniforms,vertexShader:Aa.vertexShader,fragmentShader:Aa.fragmentShader}),this._fsQuad=new Ns(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ae.getTransfer(this._outputColorSpace)===ke&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ia?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===sa?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ra?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===tr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===aa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===la?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===oa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});function af(i,t,e,n,s,r,o,l){for(let a=0;a<t.length;a++){let c=t[a],u=t[(a+1)%t.length],h=Math.hypot(u[0]-c[0],u[1]-c[1]);if(h<.05)continue;let d=(u[1]-c[1])/h,f=-(u[0]-c[0])/h,x=n-e,S=l&&h>2.4&&x>4,p=S?Math.max(1,Math.round(h/l[0])):0,m=S?Math.max(1,Math.round(x/l[1])):0,M=S?Math.min(m,38)*.005:.4,b=i.v(c[0],e,c[1],d,0,f,s,0,0,M,r,o);i.v(u[0],e,u[1],d,0,f,s,p,0,M,r,o),i.v(u[0],n,u[1],d,0,f,s,p,m,M,r,o),i.v(c[0],n,c[1],d,0,f,s,0,m,M,r,o),i.i.push(b,b+2,b+1,b,b+3,b+2)}}function Ea(i,t,e,n,s,r,o,l,a,c,u=.5){let h=t.length,d=t.map(r),f=(S,p)=>{let m=s[p],M=t[S],b=d[S];return[b[0]+(M[0]-b[0])*m[0],e+n*m[1],b[1]+(M[1]-b[1])*m[0]]},x=(S,p,m)=>{let M=[p[0]-S[0],p[1]-S[1],p[2]-S[2]],b=[m[0]-S[0],m[1]-S[1],m[2]-S[2]],_=M[2]*b[1]-M[1]*b[2],y=M[0]*b[2]-M[2]*b[0],v=M[1]*b[0]-M[0]*b[1];y=-y;let g=Math.hypot(_,y,v)||1;return[_/g,y/g,v/g]};if(c){let S=i.p.length/3,p=s.length;for(let m=0;m<p;m++)for(let M=0;M<h;M++){let b=f(M,m),_=f((M+1)%h,m),y=f((M+h-1)%h,m),v=Math.min(m,p-2),g=f(M,v),T=f(M,v+1),A=_[0]-y[0],w=_[2]-y[2],R=T[0]-g[0],C=T[1]-g[1],E=T[2]-g[2],I=w*C,N=A*E-w*R,D=-A*C,k=Math.hypot(I,N,D)||1;i.v(...b,I/k,N/k,D/k,o,0,0,u,l,a)}for(let m=0;m<p-1;m++)for(let M=0;M<h;M++){let b=(M+1)%h,_=S+m*h+M,y=S+m*h+b,v=_+h,g=y+h;i.i.push(_,g,y,_,v,g)}}else for(let S=0;S<s.length-1;S++)for(let p=0;p<h;p++){let m=(p+1)%h,M=f(p,S),b=f(m,S),_=f(m,S+1),y=f(p,S+1),v=x(M,b,_);v[1]<0&&(v=v.map(T=>-T));let g=i.v(...M,...v,o,0,0,u,l,a);i.v(...b,...v,o,2,0,u,l,a),i.v(..._,...v,o,2,2,u,l,a),i.v(...y,...v,o,0,2,u,l,a),i.i.push(g,g+2,g+1,g,g+3,g+2)}}function om(i,t,e,n){let s=new Map,r=(c,u)=>{let h=Math.floor(c/700)+"_"+Math.floor(u/700),d=s.get(h);return d||s.set(h,d=new Zi),d},o=.3,l=new Map;for(let c of i.parts){let[u,h,d,f,x,S,p,m]=c,M=je(m);if(M.length<3)continue;let[b,_]=sy(M),y=r(b,_),v=Math.round(b/60)+"_"+Math.round(_/60);l.has(v)||l.set(v,We()),o=l.get(v);let g=u?3+u/10:2.9,T=3+h/10,A=d?Math.max(f/10,d<3?1:.6):0,w=Math.max(g,T-A),R=0;for(let D of M)R=Math.max(R,Math.hypot(D[0]-b,D[1]-_));let C=x?Kp(x):(p?im:tm[Math.floor(o*tm.length)]).clone();x&&C.lerp(Ds("#fff"),.08);let E=d===1||d===2,I=S?Kp(S):E?(p?o<.55?rf:o<.8?nm:of:of).clone():d===3&&p?rf.clone():em[Math.floor(o*em.length)].clone(),N=p?.75:.4;if(w-g>.2&&af(y,M,g,w,C,o,N,p?R>5?[4.6,6.5]:null:[3.4,4.2]),!d||R<.15)Ca(y,[M],w,I.multiplyScalar(.9),o,1,N*.5);else{let D=p&&d<4?.5:1;if(d===1)Ea(y,M,w,T-w,iy,()=>[b,_],I,o,.9,!0,D);else if(d===2)Ea(y,M,w,T-w,sm,()=>[b,_],I,o,.9,!0,D);else if(d===3)Ea(y,M,w,T-w,rm,()=>[b,_],I,o,.8,!1,D);else{let k=ry(M),O=1e9,U=-1e9,V=1e9,J=-1e9;for(let mt of M){let at=mt[0]*k[0]+mt[1]*k[1],ot=-mt[0]*k[1]+mt[1]*k[0];O=Math.min(O,at),U=Math.max(U,at),V=Math.min(V,ot),J=Math.max(J,ot)}let it=(V+J)/2,dt=(J-V)/2,W=d===4?dt:0,st=Math.min(O+W,(O+U)/2),pt=Math.max(U-W,(O+U)/2);Ea(y,M,w,T-w,rm,mt=>{let at=Math.max(st,Math.min(pt,mt[0]*k[0]+mt[1]*k[1]));return[at*k[0]-it*k[1],at*k[1]+it*k[0]]},I,o,.4,!1,1)}}(T>70||T>28&&R<9)&&n.push({x:b,z:_,r:Math.max(1,R*(d?.8:1)),h:T})}let a=i.b.map(c=>{let u=c[4][0],h=1e9,d=1e9,f=-1e9,x=-1e9;for(let S=0;S<u.length;S+=2)h=Math.min(h,u[S]),f=Math.max(f,u[S]),d=Math.min(d,u[S+1]),x=Math.max(x,u[S+1]);return[h/10,d/10,f/10,x/10,c.top]});i.cer.forEach(([c,u,h,d,f],x)=>{let S=a.find(v=>c>v[0]&&c<v[2]&&u>v[1]&&u<v[3]),p=(S?S[4]:3+Math.min(18,d*.7))-1,m=r(c,u),M=We(),b=Math.max(2,Math.min(7,Math.min(h,d)*.2)),_=x%5<3?rf:x%5===3?nm:of,y=(v,g,T,A)=>{let w=lf(v,g,A);af(m,w,T-2,T+A*1.7,im,M,.8,null),Ea(m,lf(v,g,A*1.08),T+A*1.7,A*1.5,sm.map(C=>[C[0]*.88,C[1]]),()=>[v,g],_,M,1,!0,.5);let R=lf(v,g,A*.05+.08,5);af(m,R,T+A*3.1,T+A*3.9,_,M,1,null)};if(y(c,u,p,b),n.push({x:c,z:u,r:b,h:p+b*3.4}),Math.min(h,d)>19)for(let[v,g]of[[1,1],[1,-1],[-1,1],[-1,-1]]){let T=v*h*.27,A=g*d*.27;y(c+Math.cos(f)*T-Math.sin(f)*A,u+Math.sin(f)*T+Math.cos(f)*A,p,b*.45)}});for(let[c,u]of s){let h=new Xt(u.geo(),e),[d,f]=c.split("_").map(Number);h.castShadow=Math.abs(d+.5)<3&&Math.abs(f+.5)<3,h.receiveShadow=!0,t.add(h)}}function am(i,t,e){let n=new Int16Array(i),s=n.length/6,r=M=>{let b=new pe;{let _=[],y=[],v=[],g=[],T=[],A=[],w=(E,I,N,D,k,O,U)=>{let V=_.length/3;E.forEach((J,it)=>{_.push(...J),y.push(I,N,D);let dt=O?.42:1;v.push(dt,dt*.97,dt),g.push(...k[it]),T.push(O,0,U[it])}),A.push(V,V+1,V+2,V,V+2,V+3)},R=[[0,0],[1,0],[1,1],[0,1]];for(let[E,I,N,D]of[[[-.5,.5],[.5,.5],0,1],[[.5,.5],[.5,-.5],1,0],[[.5,-.5],[-.5,-.5],0,-1],[[-.5,-.5],[-.5,.5],-1,0]])w([[E[0],0,E[1]],[I[0],0,I[1]],[I[0],1,I[1]],[E[0],1,E[1]]],N,0,D,R,0,[0,0,0,0]),M&&w([[E[0],1,E[1]],[I[0],1,I[1]],[I[0],1,I[1]],[E[0],1,E[1]]],N*.53,.85,D*.53,R,1,[0,0,1,1]);w([[-.5,1,.5],[.5,1,.5],[.5,1,-.5],[-.5,1,-.5]],0,1,0,R,1,M?[1,1,1,1]:[0,0,0,0]);let C=(E,I,N)=>b.setAttribute(E,new zt(I,N));C("position",_,3),C("normal",y,3),C("color",v,3),C("aU",g,2),C("aO",T,3),b.setIndex(A)}return b},o=r(1),l=r(0),a=["#d9bd84","#c9b79c","#b9a791","#e0cfa8","#a9a39c","#cf9a7c","#8f9aa3","#cfc9bd","#b9806a","#a8b49a","#d9b0a0","#9fb0ba"].map(Ds),c=new Te,u=[],h=0,d=new de,f=new qe,x=new cn,S=new B,p=new B,m=M=>[Math.floor(n[M*6]/2/1500),Math.floor(n[M*6+1]/2/1500)];for(;h<s;){let[M,b]=m(h),_=h+1;for(;_<s;){let[v,g]=m(_);if(v!==M||g!==b)break;_++}let y=new jn(o,e,_-h);for(let v=h;v<_;v++){let g=v*6;f.setFromEuler(x.set(0,-n[g+5]/1e4,0)),d.compose(S.set(n[g]/2,3,n[g+1]/2),f,p.set(Math.max(3,n[g+2]/10),Math.max(3,n[g+4]/10),Math.max(3,n[g+3]/10))),y.setMatrixAt(v-h,d),y.setColorAt(v-h,a[(v*7+(v>>3))%a.length])}y.computeBoundingSphere(),c.add(y),u.push({m:y,x:(M+.5)*1500,z:(b+.5)*1500}),h=_}return t.add(c),{pl:u,A:n,n:s,g:o,g0:l}}function lm(i,t){let e=(n,s,r,o)=>Ca(i,[[[n,s],[r,s],[r,o],[n,o]]],2.9,t,0);e(-6500,-26e3,26e3,-13350),e(13350,-13400,26e3,13400),e(-5e3,13350,26e3,26e3)}function cm(i){let n=.0764179104477612,s=document.createElement("canvas");s.width=s.height=2048;let r=s.getContext("2d",{alpha:!1}),o=u=>(u+13400)*n,l=u=>{for(let h=0;h<u.length;h+=2)h?r.lineTo(o(u[h]),o(u[h+1])):r.moveTo(o(u[h]),o(u[h+1]))};r.fillStyle="#000",r.fillRect(0,0,2048,2048),r.fillStyle="#0f0";for(let u of i.parks)r.beginPath(),l(u),r.closePath(),r.fill();r.globalCompositeOperation="lighter",r.lineCap=r.lineJoin="round";for(let[u,h,d]of i.dor)r.beginPath(),l(d),r.strokeStyle="rgb(46,0,0)",r.lineWidth=Math.max(3,u*2.6*n),r.stroke(),r.strokeStyle="rgb(60,0,170)",r.lineWidth=Math.max(1,u*n),r.stroke();let a=new os(s);a.flipY=!1,a.anisotropy=4,a.colorSpace=ei,se.uKarta2.value=a;let c=[];for(let[u,h,d]of i.dor){let f=0;for(let x=2;x<d.length;x+=2){let S=d[x-2],p=d[x-1],m=d[x]-S,M=d[x+1]-p,b=Math.hypot(m,M);if(!(b<1)){for(;f<b;f+=u>14?62:88){let _=S+m*f/b,y=p+M*f/b;Math.max(Math.abs(_),Math.abs(y))>3600&&c.push(_,y)}f-=b}}}return c}var Ds,Kp,tm,em,rf,nm,of,im,sm,iy,rm,sy,ry,lf,cf=Be(()=>{en();ni();Us();Ds=i=>new Ut(i),Kp=i=>new Ut(i),tm=["#ecdcbc","#e6b765","#dfa88c","#c9d6d8","#e9d3a4","#c98b78","#d7d0c2"].map(Ds),em=["#4f7d6e","#5d6b7d","#48636b","#7b4a42"].map(Ds),rf=Ds("#f2b338"),nm=Ds("#3f6fae"),of=Ds("#4d8f7c"),im=Ds("#efe4cd"),sm=[[1,0],[1.16,.1],[1.24,.22],[1.16,.36],[.9,.52],[.55,.67],[.26,.8],[.1,.9],[.03,1]],iy=[0,.17,.34,.5,.64,.77,.88,.96,1].map(i=>[Math.cos(i*Math.PI/2)*.985+.015,Math.sin(i*Math.PI/2)]),rm=[[1,0],[.01,1]],sy=i=>{let t=0,e=0,n=0;for(let s=0;s<i.length;s++){let r=i[s],o=i[(s+1)%i.length],l=r[0]*o[1]-o[0]*r[1];n+=l,t+=(r[0]+o[0])*l,e+=(r[1]+o[1])*l}return Math.abs(n)<.01?[i[0][0],i[0][1]]:[t/3/n,e/3/n]};ry=i=>{let t=0,e=[1,0];for(let n=0;n<i.length;n++){let s=i[n],r=i[(n+1)%i.length],o=Math.hypot(r[0]-s[0],r[1]-s[1]);o>t&&(t=o,e=[(r[0]-s[0])/o,(r[1]-s[1])/o])}return e},lf=(i,t,e,n=16)=>Array.from({length:n},(s,r)=>{let o=-r/n*Math.PI*2;return[i+Math.cos(o)*e,t+Math.sin(o)*e]})});var fh,hm=Be(()=>{en();ni();fh=()=>xe(new In({vertexColors:!0}),{key:"dom",vp:"attribute vec2 aU;attribute vec3 aO;varying vec2 vU;varying vec3 vO,vNw;varying float vS;",v:`vU=aU;vO=aO;vNw=normal;vS=0.;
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
 svet+=diffuseColor.rgb*vec3(1.,.66,.34)*vO.z*uFlud*(vO.x<.6?1.:.12)*(.5+.9*exp(-max(vW.y-3.,0.)/9.));}`,em:"totalEmissiveRadiance+=svet;"})});function Ca(i,t,e,n,s,r=1,o=0){let l=t.map(h=>h.map(d=>new ht(d[0],d[1]))),a=ui.triangulateShape(l[0],l.slice(1)),c=l.flat(),u=i.p.length/3;for(let h of c)i.v(h.x,e,h.y,0,1,0,n,0,0,r,s,o);for(let[h,d,f]of a){let x=c[h],S=c[d],p=c[f];(S.x-x.x)*(p.y-x.y)-(S.y-x.y)*(p.x-x.x)>0?i.i.push(u+h,u+f,u+d):i.i.push(u+h,u+d,u+f)}}function ph(i,t,e,n,s,r,o,l,a,c,u){let h=Math.floor(l*2048+.5)/2048*41.3%1,d=Math.max(1,Math.round((n-1)/3.9)),f=e+n;for(let p of t)for(let m=0;m<p.length;m++){let M=p[m],b=p[(m+1)%p.length],_=Math.hypot(b[0]-M[0],b[1]-M[1]);if(_<.2)continue;let y=(b[1]-M[1])/_,v=-(b[0]-M[0])/_,g=_<2.2?0:Math.max(1,Math.round(_/3.2)),T=g?Math.min(d,38)*.005:.4,A=i.v(M[0],e,M[1],y,0,v,r,0,0,T,l,a);i.v(b[0],e,b[1],y,0,v,r,g,0,T,l,a),i.v(b[0],f,b[1],y,0,v,r,g,d,T,l,a),i.v(M[0],f,M[1],y,0,v,r,0,d,T,l,a),i.i.push(A,A+2,A+1,A,A+3,A+2)}let x=t,S=f;return s>0&&(x=t.map(p=>ay(p,s)),S=f+s*.62,t.forEach((p,m)=>{let M=x[m];for(let b=0;b<p.length;b++){let _=(b+1)%p.length,y=p[b],v=p[_],g=M[b],T=M[_],A=Math.hypot(v[0]-y[0],v[1]-y[1]);if(A<.2)continue;let w=(v[1]-y[1])/A*.53,R=-(v[0]-y[0])/A*.53,C=.85,E=i.v(y[0],f,y[1],w,C,R,o,0,0,1,l,a);if(i.v(v[0],f,v[1],w,C,R,o,A,0,1,l,a),i.v(T[0],S,T[1],w,C,R,o,A,s,1,l,a),i.v(g[0],S,g[1],w,C,R,o,0,s,1,l,a),i.i.push(E,E+2,E+1,E,E+3,E+2),u&&s>=2.9&&h>=.45&&h<.85)for(let I=4.4;I<A-1.2;I+=8.8)I>3&&u.push([y[0]+(v[0]-y[0])*I/A-w/.53*1.75,f+1.75*.62,y[1]+(v[1]-y[1])*I/A-R/.53*1.75,Math.atan2(w,R)]);if(c)for(let I=7;I<A-5;I+=9+We()*14)We()<.75&&c.push([g[0]+(T[0]-g[0])*I/A,S,g[1]+(T[1]-g[1])*I/A,Math.atan2(-(v[1]-y[1]),v[0]-y[0])])}})),Ca(i,x,S,o,l,1,a),S}function dm(i,t,e){for(let D of i.b){let k=D[4][0];(k[0]===4509&&k[1]===1700||k[0]===5858&&k[1]===855)&&(D[3]=2)}let n=fh(),s=new Map,r=[],o=[],l=[];for(let D of i.b){let k=D[4].map(je),O=k[0][0],U=D[0],V=U?500:1500,J=(U?"c":"o")+Math.floor(O[0]/V)+"_"+Math.floor(O[1]/V),it=s.get(J);it||s.set(J,it=new Zi);let dt=We(),W=(oy[D[3]]||um[Math.floor(We()*um.length)]).clone();U||W.lerp(Fs("#a99c96"),.35),D.top=ph(it,k,3,D[1]/10,D[2]/10,W,fm[Math.floor(We()*fm.length)],dt,D[3]===1?1:D[3]===4?.62:D[3]?.8:0,U?r:null,U?o:null)}for(let[D,k]of s){let O=new Xt(k.geo(),n);D[0]==="c"&&(O.castShadow=!0),O.receiveShadow=D[0]==="c",t.add(O)}let a=xe(new In({color:"#a8644c"}),{key:"trub",vp:"varying vec3 vNw;",v:"vNw=normal;",fp:"varying vec3 vNw;",col:"diffuseColor.rgb*=1.-.25*max(step(.86,fract(vW.y*3.)),step(.95,fract((vW.x+vW.z)*1.6+.5*step(.5,fract(vW.y*1.5)))))*smoothstep(150.,50.,distance(vW,cameraPosition));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95),uSneg*step(.5,vNw.y));"}),c=new jn(ly(),a,r.length),u=new de,h=new qe,d=new cn;r.forEach((D,k)=>{h.setFromEuler(d.set(0,D[3],0));let O=.8+We()*.6;D[4]=O,u.compose(new B(D[0],D[1]+.6,D[2]),h,new B(O,O,1)),c.setMatrixAt(k,u)}),c.castShadow=!0,t.add(c);let f=new Zi,x=new Zi,S=Fs("#6d6a72"),p=Fs("#b08a84");for(let D of i.land){let k=D.map(je);Ca(f,k,3,S,0);for(let O of k)for(let U=0;U<O.length;U++){let V=O[U],J=O[(U+1)%O.length],it=Math.hypot(J[0]-V[0],J[1]-V[1]);if(it<.05||Math.abs(V[0])>5e3||Math.abs(V[1])>5e3)continue;let dt=(J[1]-V[1])/it,W=-(J[0]-V[0])/it,st=x.v(V[0],-1,V[1],dt,0,W,p,0,0,.4,0,0);if(x.v(J[0],-1,J[1],dt,0,W,p,it,0,.4,0,0),x.v(J[0],4,J[1],dt,0,W,p,it,5,.4,0,0),x.v(V[0],4,V[1],dt,0,W,p,0,5,.4,0,0),x.i.push(st,st+2,st+1,st,st+3,st+2),Math.abs(V[0])<1900&&Math.abs(V[1])<1900){let mt=[V[0]-dt*.7,V[1]-W*.7],at=[J[0]-dt*.7,J[1]-W*.7],ot=x.v(V[0],4,V[1],0,1,0,p,0,0,1,0,0);x.v(J[0],4,J[1],0,1,0,p,it,0,1,0,0),x.v(at[0],4,at[1],0,1,0,p,it,1,1,0,0),x.v(mt[0],4,mt[1],0,1,0,p,0,1,1,0,0),x.i.push(ot,ot+2,ot+1,ot,ot+3,ot+2);let Lt=x.v(mt[0],3,mt[1],-dt,0,-W,p,0,0,.4,0,0);x.v(at[0],3,at[1],-dt,0,-W,p,it,0,.4,0,0),x.v(at[0],4,at[1],-dt,0,-W,p,it,1,.4,0,0),x.v(mt[0],4,mt[1],-dt,0,-W,p,0,1,.4,0,0),x.i.push(Lt,Lt+1,Lt+2,Lt,Lt+2,Lt+3)}}}let m=xe(new In({vertexColors:!0}),{key:"zem",col:`vec4 K=karta(vW.xz);float d_=smoothstep(900.,60.,distance(vW,cameraPosition)),n_=ns(vW.xz*.5)*.5+ns(vW.xz*.06)*.5;
 vec2 b_=abs(fract(vW.xz*.45+vec2(0.,.5*step(.5,fract(vW.x*.225))))-.5);diffuseColor.rgb*=.8+.35*n_-.12*smoothstep(.44,.5,max(b_.x,b_.y))*d_*d_;
 float dv_=smoothstep(.12,.0,max(K.b,K.r*.7))*smoothstep(.34,.72,fbm(vW.xz*.017)*.75+fbm(vW.xz*.12+4.)*.35)*smoothstep(1500.,2300.,length(vW.xz-vec2(500.,-300.)));diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.09,.17,.08),vec3(.2,.27,.1),n_)*(.8+.4*smoothstep(.25,.75,fbm(vW.xz*.16))),dv_*.9);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.105,.11,.14)*(.8+.4*n_),smoothstep(.2,.7,K.b));
 float gz_=smoothstep(.42,.62,K.g),tr_=ns(vW.xz*3.1)*.55+ns(vW.xz*vec2(9.,7.))*.45,ps_=step(.5,fract((vW.x+vW.z)*.11)),al_=1.-smoothstep(.02,.032,abs(ns(vW.xz*.013+7.)-.5));
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.35,.26)*(.8+.3*tr_),smoothstep(.12,.3,K.g)*(1.-smoothstep(.7,.95,K.b)));
 vec3 tv_=mix(vec3(.08,.2,.06),vec3(.24,.38,.10),n_)*mix(1.,(.55+.9*tr_)*(.93+.14*ps_),d_);vec2 cq_=vW.xz*2.8,ci_=floor(cq_);float ch_=h21(ci_),cv_=step(.72,ch_)*smoothstep(.3,.18,length(fract(cq_)-.5-.36*(vec2(fract(ch_*57.),fract(ch_*131.))-.5)))*d_*d_*smoothstep(.66,.74,ns(vW.xz*.11+3.));tv_=mix(tv_,mix(vec3(.75,.2,.2),vec3(.8,.7,.3),step(.5,ns(vW.xz*.07+9.))),cv_*.75);
 diffuseColor.rgb=mix(diffuseColor.rgb,mix(tv_,vec3(.42,.35,.26)*(.8+.3*tr_),al_*.85),gz_);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.88,.93,1.)*(.86+.16*n_),uSneg*(1.-.62*smoothstep(.3,.8,K.b)*(.6+.5*n_)));
 vec3 svet=(diffuseColor.rgb+.035)*(vec3(1.,.56,.24)*pow(K.r,1.1)*3.1+vec3(.15,.11,.17))*uNoch;`,em:"totalEmissiveRadiance+=svet;"});lm(f,S);let M=new Xt(f.geo(),m);M.receiveShadow=!0,t.add(M);let b=new Xt(x.geo(),n);t.add(b);let _=e.karta,y=document.createElement("canvas");y.width=y.height=_;let v=y.getContext("2d",{alpha:!1}),g=_/7200,T=D=>(D+3600)*g;v.fillStyle="#000",v.fillRect(0,0,_,_),v.globalCompositeOperation="lighter",v.fillStyle="#0f0";for(let D of i.parks){v.beginPath();for(let k of D.map(je))k.forEach((O,U)=>U?v.lineTo(T(O[0]),T(O[1])):v.moveTo(T(O[0]),T(O[1]))),v.closePath();v.fill("evenodd")}v.beginPath(),oo.forEach((D,k)=>k?v.lineTo(T(D[0]),T(D[1])):v.moveTo(T(D[0]),T(D[1]))),v.closePath(),v.fill(),v.globalCompositeOperation="source-over",v.strokeStyle="#00f",v.lineCap=v.lineJoin="round";let A=[],w=[];for(let D of i.roads){let k=je(D[2]);v.lineWidth=Math.max(1.2,D[0]*g),v.beginPath(),k.forEach((O,U)=>U?v.lineTo(T(O[0]),T(O[1])):v.moveTo(T(O[0]),T(O[1]))),v.stroke();for(let O=1;O<k.length;O++){let U=k[O-1],V=k[O],J=Math.hypot(V[0]-U[0],V[1]-U[1]);if(J<8)continue;let it=(V[0]-U[0])/J,dt=(V[1]-U[1])/J,W=(U[0]+V[0])/2,st=(U[1]+V[1])/2,pt=Math.abs(W)<1800&&Math.abs(st)<1800;if(!D[1]){let mt=pt?27:46,at=1;for(let ot=mt*.4;ot<J;ot+=mt)if(at=-at,A.push(U[0]+it*ot-dt*at*(D[0]/2+1),U[1]+dt*ot+it*at*(D[0]/2+1)),pt){let Lt=D[0]/2+2.2;l.push(U[0]+it*(ot+9)+dt*at*Lt,U[1]+dt*(ot+9)-it*at*Lt,Math.atan2(it,dt))}}if(D[0]>=10&&J>45){for(let mt=0;mt<J;mt+=pt?34:60)if(We()<.7){let at=We()<.5?1:-1;w.push([at>0?U:V,at>0?V:U,We(),D[0]*.22])}}}}v.globalCompositeOperation="lighter";let R=document.createElement("canvas"),C=Math.ceil(27*g);R.width=R.height=C*2;let E=R.getContext("2d"),I=E.createRadialGradient(C,C,0,C,C,C);I.addColorStop(0,"rgba(255,0,0,.72)"),I.addColorStop(.3,"rgba(255,0,0,.36)"),I.addColorStop(.62,"rgba(255,0,0,.1)"),I.addColorStop(1,"rgba(255,0,0,0)"),E.fillStyle=I,E.fillRect(0,0,C*2,C*2);for(let D=0;D<A.length;D+=2)v.drawImage(R,T(A[D])-C,T(A[D+1])-C);let N=new os(y);return N.flipY=!1,N.anisotropy=8,N.colorSpace=ei,se.uKarta.value=N,{fon:A,mash:w,MD:n,sluh:o,trot:l,trub:r,tm:a,OGOL:cy,dorogi:i.roads}}function pm(i,t){let e=t.length,n=[],s=[],r=[];for(let[a,c,u,h]of t)for(let d of[-.75,.75])n.push(a[0],a[1],c[0],c[1]),s.push(u,h,d);let o=new pe;o.setAttribute("position",new zt(new Float32Array(e*6),3)),o.setAttribute("aA",new zt(n,4)),o.setAttribute("aB",new zt(s,3));let l=new Ti(o,new Fe({uniforms:se,transparent:!0,depthWrite:!1,blending:ti,vertexShader:dh+"attribute vec4 aA;attribute vec3 aB;uniform float uT,uNoch;varying vec3 vW;void main(){vec2 d=aA.zw-aA.xy;float l=length(d);d/=l;float t=fract(aB.x+uT*(8.+4.*aB.x)/l);vec2 q=aA.xy+d*t*l+vec2(-d.y,d.x)*(aB.y+aB.z);vec3 P=vec3(q.x,3.9,q.y);vW=P;vec3 c=normalize(cameraPosition-P);float f=dot(c.xz,d);vC=mix(vec3(1.,.08,.04),vec3(1.,.9,.7),smoothstep(-.1,.1,f));vec4 v=viewMatrix*vec4(P,1.);gl_Position=projectionMatrix*v;float s=2.2*uPx/-v.z;gl_PointSize=clamp(s,1.4,40.);vA=min(1.,s/1.4)*uNoch*smoothstep(0.,.08,t)*smoothstep(1.,.92,t);}",fragmentShader:dh+"varying vec3 vW;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vC*(exp(-d*d*14.)*2.2+exp(-d*d*4.)*.3)*vA*exp(-distance(vW,cameraPosition)*.0009),1.);}"}));l.frustumCulled=!1,i.add(l)}var Fs,um,fm,oy,oo,Zi,ay,je,ly,cy,dh,Ra,Us=Be(()=>{en();Kr();ni();cf();hm();Fs=i=>new Ut(i),um=["#e6b04c","#f0cd7e","#ecd9a0","#dd9478","#cf6d57","#a4bf98","#8fb2c4","#efe3cb","#dfa15e","#c4bbad","#e8b8a4","#86a89c","#d9c08c","#b9a58e","#e2c6b4","#a9b4b8"].map(Fs),fm=["#3f7a68","#96483a","#5d6b7d","#7b3f3a","#48636b","#4c4f58","#6f7f86","#5b6f5a"].map(Fs),oy={1:Fs("#5fae9a"),2:Fs("#f0c65c"),3:Fs("#efd9a6")},oo=[[246,112],[284,150],[280,182],[160,268],[66,340],[-84,456],[-128,404],[-60,330],[40,250],[150,165]],Zi=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[],this.o=[],this.i=[]}v(t,e,n,s,r,o,l,a,c,u,h,d){return this.p.push(t,e,n),this.n.push(s,r,o),this.c.push(l.r,l.g,l.b),this.u.push(a,c),this.o.push(u,h,d),this.p.length/3-1}geo(){let t=new pe,e=(n,s,r)=>t.setAttribute(n,new zt(s,r));return e("position",this.p,3),e("normal",this.n,3),e("color",this.c,3),e("aU",this.u,2),e("aO",this.o,3),t.setIndex(this.i),t.computeBoundingSphere(),t}},ay=(i,t)=>i.map((e,n)=>{let s=i[(n+i.length-1)%i.length],r=i[(n+1)%i.length],o=e[0]-s[0],l=e[1]-s[1],a=r[0]-e[0],c=r[1]-e[1],u=Math.hypot(o,l)||1,h=Math.hypot(a,c)||1;o/=u,l/=u,a/=h,c/=h;let d=1+l*c+o*a;return[e[0]+(-l-c)/d*t,e[1]+(o+a)/d*t]}),je=i=>{let t=[];for(let e=0;e<i.length;e+=2)t.push([i[e]/10,i[e+1]/10]);return t};ly=()=>new Pn(1.7,2.7,.9).translate(0,-.15,0),cy=()=>{let i=[[2,.28,1.2,0,1.3,0]].map(([t,e,n,s,r,o])=>new Pn(t,e,n).translate(s,r,o));for(let t of[-.45,.45])i.push(new ue(.16,.22,.6,5,1,!0).translate(t,1.72,0));return di(i)};dh="uniform float uPx;varying vec3 vC;varying float vA;",Ra=(i,t,e,n,s=0)=>{let r=new pe;r.setAttribute("position",new zt(t,3)),r.setAttribute("color",new zt(e,3));let o=new Fe({uniforms:{...se,uR:{value:n},uM:{value:s}},transparent:!0,depthWrite:!1,blending:ti,vertexShader:dh+"attribute vec3 color;uniform float uR,uM,uT,uNoch,uMuz;varying vec3 vW;void main(){vC=color;vec4 v=viewMatrix*modelMatrix*vec4(position,1.);vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*v;float s=uR*uPx/-v.z;gl_PointSize=clamp(s,1.6*step(.01,uNoch),90.);vA=min(1.,s/1.6)*uNoch*(1.+.32*uMuz);if(uM>0.)vA*=.35+.65*sin(uT*2.+dot(position,vec3(3.1,7.7,5.3)))*.5+.5;}",fragmentShader:dh+Is+Ls.replace("uniform float uT,uNoch","uniform float uT,uNoch")+"varying vec3 vW;void main(){float d=length(gl_PointCoord-.5)*2.;float a=exp(-d*d*22.)*2.6+exp(-d*d*4.)*.35;a*=smoothstep(1.,.7,d);float l=distance(vW,cameraPosition);gl_FragColor=vec4(vC*a*vA*exp(-l*(uTum.x*.8)),1.);}"}),l=new Ti(r,o);return i.add(l),l}});var mm,hy,Gn,gn,Vn,hf,Ji,or,uf,mh,uy,Pa,gh=Be(()=>{en();mm=(i,t,e)=>new B(i,t,e),hy=mm(0,1,0),Gn=(i,t,e,n,s,r,o=r,l=5)=>{let a=mm(s[0]-n[0],s[1]-n[1],s[2]-n[2]),c=a.length();if(c<.01)return;let u=new ue(o,r,c,l,1,!0);u.translate(0,c/2,0),u.applyQuaternion(new qe().setFromUnitVectors(hy,a.normalize())),i.add(t,u,e,...n)},gn=(i,t,e,n,s,r,o=1,l=0,a={})=>{let c=(d,f,x)=>[n+(d*Math.cos(l)+x*Math.sin(l))*o,s+f*o,r+(-d*Math.sin(l)+x*Math.cos(l))*o];a.post&&(i.box(t,a.pc||e,n,s,r,1.1*o,a.post,1.1*o,l),s+=a.post);let u=new ls([[.46,0],[.36,.8],[.27,1.35],[.43,1.95],[.36,2.12],[.1,2.24]].map(d=>new ht(...d)),7);i.add(t,u,e,n,s,r,l,0,0,[o,o,o*.72]),i.add(t,new fi(.24,0),e,...c(0,2.46,.03),l,0,0,o);let h=a.ruka??1;if(Gn(i,t,e,c(.38,2,0),c(.72,h?2.5:1.5,.25),.12*o,.09*o,4),Gn(i,t,e,c(-.38,2,0),c(-.5,1.3,.22),.12*o,.09*o,4),a.zhezl&&Gn(i,t,a.zc||e,c(.74,0,.27),c(.74,3.2,.27),.05*o,.05*o,3),a.kryl)for(let d of[-1,1]){let f=new ze([[0,0],[d*.5,.9],[d*1.15,1.5],[d*1.2,.6],[d*.8,-.4],[d*.25,-.8]].map(S=>new ht(...S))),x=new tn(f,{depth:.1,bevelEnabled:!1});i.add(t,x,e,...c(0,1.7,-.32),l,0,0,o)}},Vn=(i,t,e,n,s,r,o=0,l={})=>{let a=l.c||"#f3e7cf",c=(h,d)=>[t+h*Math.cos(o)+d*Math.sin(o),n-h*Math.sin(o)+d*Math.cos(o)],u=(h,d,f,x,S,p,m,M)=>{let b=c(f,S);i.box(h,d,b[0],x,b[1],p,m,M,o)};u("kamen",a,0,e-.35,.1,s+.9,r+.7,.35),u(l.tm?"kamen":"svet",l.tm?"#3d4658":l.st||"#d98a45",0,e,.2,s,r,.3),u("kamen",a,0,e,.3,.14,r,.2);for(let h of l.per||[.36,.68])u("kamen",a,0,e+r*h,.3,s,.13,.2);if(u("kamen",a,0,e-.6,.3,s+1.2,.35,.8),l.arka){let h=new ue(s/2,s/2,.3,12,1,!1,-Math.PI/2,Math.PI),d=c(0,.2);i.add(l.tm?"kamen":"svet",h,l.tm?"#3d4658":l.st||"#d98a45",d[0],e+r,d[1],o,-Math.PI/2);let f=c(0,.25);i.add("kamen",new Pe(s/2+.22,.24,5,12,Math.PI),a,f[0],e+r,f[1],o)}else if(l.front!==0){let h=c(0,.3);i.front("kamen",a,h[0],e+r+.45,h[1],s+1.5,.95,.7,o)}},hf=(i,t,e,n,s,r,o,l,a=0,c=11)=>{for(let u=0;u<c;u++){let h=(u-(c-1)/2)/(c/2),d=(l*(1-Math.abs(h))-.5)/2.9;if(d<.25)continue;let f=h*o/2;gn(i,t,e,n+f*Math.cos(a),s+.15,r-f*Math.sin(a),d,a+(u*37%5-2)*.18,{ruka:u%2})}},Ji=(i,t,e,n,s,r=1.1,o=2,l=.07)=>{let a=Math.hypot(s[0]-n[0],s[1]-n[1],s[2]-n[2]),c=Math.max(1,Math.round(a/o));for(let u of[.5,1])Gn(i,t,e,[n[0],n[1]+r*u,n[2]],[s[0],s[1]+r*u,s[2]],l,l,3);for(let u=0;u<=c;u++){let h=u/c,d=[0,1,2].map(f=>n[f]+(s[f]-n[f])*h);Gn(i,t,e,d,[d[0],d[1]+r,d[2]],l,l,3)}},or=(i,t,e,n,s,r,o,l=0)=>{let a=(h,d)=>[t+h*Math.cos(r)+d*Math.sin(r),n-h*Math.sin(r)+d*Math.cos(r)],c=new ze;c.absarc(0,0,s,0,Math.PI,!1),i.add("kamen",new tn(c,{depth:.5,bevelEnabled:!1,curveSegments:10}),o,t,e,n,r);let u=a(0,.55);if(i.add("kamen",new Pe(s,s*.1+.08,5,14,Math.PI),"#fbe9cf",u[0],e,u[1],r),l){let h=a(0,.5);mh(i,h[0],e+.1,h[1],s*1.1,s*.8,r,0)}},uf=(i,t,e,n,s,r)=>{let o=(u,h)=>[t+u*Math.cos(r)+h*Math.sin(r),n-u*Math.sin(r)+h*Math.cos(r)],l=o(0,.15);i.add("svet",new ue(s,s,.3,20),"#fff0d0",l[0],e,l[1],r,Math.PI/2),i.add("zoloto",new Pe(s,s*.1,5,20),"#ffd27a",...(u=>[u[0],e,u[1]])(o(0,.3)),r);let a=o(0,.36);i.add("kamen",new Pn(s*.12,s*.8,.08),"#2a211c",a[0],e+s*.32,a[1],r);let c=o(s*.24,.36);i.add("kamen",new Pn(s*.55,s*.13,.08),"#2a211c",c[0],e,c[1],r)},mh=(i,t,e,n,s,r,o,l=1)=>{let a=(h,d)=>[t+h*Math.cos(o)+d*Math.sin(o),n-h*Math.sin(o)+d*Math.cos(o)],c=(h,d,f,x,S,p,m,M)=>{let b=a(f,S);i.box(h,d,b[0],x,b[1],p,m,M,o)};l&&c("kamen","#fbe9cf",0,e-.35,0,s+.8,r+.7,.3),c("kamen","#e2ab45",0,e,.1,s,r,.35),c("kamen","#4f9bb0",0,e,.14,s,r*.22,.35);let u=["#2d62b8","#b8323a","#2f8a6a","#7a3f94"];for(let h=-1;h<=1;h++){let d=h?.72:.9,f=h*s*.3,x=r*d;c("kamen",u[(h+1+(s*7|0))%4],f,e+r*.04,.24,s*.2,x*.66,.35),c("kamen","#f2d9b8",f,e+r*.04+x*.68,.28,s*.09,x*.16,.35);let S=a(f,.3);i.add("zoloto",new ue(s*.095,s*.095,.2,10),"#ffd27a",S[0],e+r*.04+x*.78,S[1],o,Math.PI/2)}},uy={\u041F:"111101101101101",\u0415:"111100110100111",\u0422:"111010010010010",\u0420:"110101110100100",\u0423:"101101011001110",\u0412:"110101110101110",\u041E:"111101101101111",\u041C:"101111111101101",\u041A:"101110100110101",\u0410:"010101111101101",\u0418:"101101111111101",\u041D:"101101111101101",\u042F:"011101011101101",P:"110101110100100",E:"111100110100111",T:"111010010010010",R:"110101110110101",O:"111101101101111",I:"111010010010111",M:"101111111101101",C:"111100100100111",A:"010101111101101",H:"101101111101101",N:"111101101101101",S:"111100111001111",U:"101101101101111",D:"110101101101110"},Pa=(i,t,e,n,s,r,o,l="#e7c877")=>{let a=(t.length*4-1)*r;[...t].forEach((c,u)=>{let h=uy[c];if(h)for(let d=0;d<5;d++){let f=0;for(;f<3;){if(h[d*3+f]!=="1"){f++;continue}let x=f;for(;x<3&&h[d*3+x]==="1";)x++;let S=(u*4+(f+x)/2)*r-a/2;i.box("zoloto",l,e+S*Math.cos(o),n+(4-d)*r,s-S*Math.sin(o),(x-f)*r,r,.12,o),f=x}}})}});function gm(i,t,e,n,s){let r=(p,m)=>i.b.find(M=>M[4][0][0]===p&&M[4][0][1]===m),o="#d8ccb0",l="#ffc24d",a="#c9b189",c=(p,m,M,b,_,y=1)=>gn(p,"kamen",_,m,M,b,y*.95,m*7+b,{ruka:Math.abs(m+b|0)%2}),u=(p,m,M)=>{for(let b=0;b<m.length;b++){let _=m[b],y=m[(b+1)%m.length],v=Math.hypot(y[0]-_[0],y[1]-_[1]);if(v<3)continue;let g=(y[0]-_[0])/v,T=(y[1]-_[1])/v,A=T,w=-g,R=Math.atan2(-T,g);M(v,(C,E)=>[_[0]+g*C+A*E,_[1]+T*C+w*E],R,A,w)}},h="#e3dabf",d=r(4492,-2626);if(d){let p=je(d[4][0]);t(0,0,0,m=>{let M=d[1]/10;u(m,p,(A,w,R)=>{for(let[E,I,N,D]of[[8.6,.7,1.2,h],[M-.9,1.2,2.2,h],[M+.3,1.1,1,h]]){let k=w(A/2,N/2-.2);m.box("kamen",D,k[0],E,k[1],A+(N>1.4?1:.2),I,N,R)}let C=Math.max(1,Math.round(A/5.4));for(let E=0;E<=C;E++){let I=.7+(A-1.4)*E/C,N=w(I,.75);if(m.cyl("kamen",h,N[0],0,N[1],.58,.5,8.6,8),m.cyl("kamen",h,N[0],9.4,N[1],.62,.5,M-11.4,8),m.box("kamen",l,N[0],M-2,N[1],1.5,1.1,1.5,R),(E%2===0||C<3)&&c(m,N[0],M+1.4,N[1],"#94805c",1.15),A>14&&E%3===1){let D=w(I,-4.5);m.box("kamen","#c9b189",D[0],M,D[1],1.5,3.6,1.1,R),m.box("kamen","#7d4a3a",D[0],M+3.6,D[1],1.8,.5,1.4,R)}}});let b=431.9,_=-86.6,y=.63,v=(A,w)=>[b+A*Math.cos(y)+w*Math.sin(y),_-A*Math.sin(y)+w*Math.cos(y)],g=(A,w,R,C,E,I,N,D)=>{let k=v(R,E);m.box(A,w,k[0],C,k[1],I,N,D,y)};g("kamen","#5fae9a",0,0,1.2,30,M+2,3.4);for(let A of[-11.4,-7,-3.4,3.4,7,11.4]){let w=v(A,3.6);m.cyl("kamen",h,w[0],0,w[1],.8,.7,9,10),m.cyl("kamen",h,w[0],9.8,w[1],.8,.66,M-10,10),c(m,w[0],M+5.6,w[1],a,1.3)}g("kamen",h,0,9,2.4,31,.9,4.6),g("kamen",h,0,M-.6,2.4,31.6,1.4,4.8),g("kamen",h,0,M+.8,1.4,30,4.4,3);for(let A of[-9.2,0,9.2]){g("svet","#ff9a3c",A,0,2.95,3.6,5.2,.2);let w=v(A,2.95);m.add("svet",new ue(1.8,1.8,.2,16),"#ff9a3c",w[0],5.2,w[1],y,Math.PI/2),g("svet","#ffc06a",A,11.2,2.95,2.2,5.6,.2)}let T=v(0,3);m.add("svet",new ue(1.5,1.5,.3,20),"#fff0cc",T[0],M+2.9,T[1],y,Math.PI/2)}),e(431.9,-86.6,.63,0,1.6,32,5,34)}let f=r(4509,1700),x=r(5858,855);t(0,0,0,p=>{for(let m of[f,x])if(m){let M=m[1]/10,b=je(m[4][0]);u(p,b,(_,y,v,g,T)=>{let A=y(_/2,0);if(_<4||Math.hypot(A[0]-492,A[1]+5)>142||(A[0]-492)*g+(A[1]+5)*T>0)return;for(let[R,C,E]of[[5.4,.6,1],[M-.6,1.2,1.7],[M+.6,.9,.9]]){let I=y(_/2,E/2-.2);p.box("kamen",o,I[0],R,I[1],_+.3,C,E,v)}let w=Math.max(1,Math.round(_/4.2));for(let R=0;R<=w;R++){let C=y(.8+(_-1.6)*R/w,.6);p.cyl("kamen",o,C[0],6,C[1],.62,.54,M-6.6,8)}})}});{let M=Math.atan2(-.583,-.812);t(571,102.6,M,b=>{let _="#f0c65c",A=new ze([[-14,0],[-7.2,0],[-7.2,9.5]].map(N=>new ht(...N)));A.absarc(0,9.5,7.2,Math.PI,0,!0);for(let N of[[7.2,0],[28/2,0],[28/2,25],[-28/2,25]])A.lineTo(...N);let w=new tn(A,{depth:12,bevelEnabled:!1,curveSegments:14});b.add("kamen",w,_,0,0,-6);let R=new ze;R.absarc(0,0,7.2+1.3,0,Math.PI,!1),R.absarc(0,0,7.2,Math.PI,0,!0);let C=new tn(R,{depth:.7,bevelEnabled:!1,curveSegments:16});for(let N of[6,-6.7])b.add("kamen",C,o,0,9.5,N);for(let N of[6.5,-6.5]){for(let D of[-12.8,-9.4,9.4,12.8])b.kol("kamen",o,D,4,N,.8,14.5,10);for(let D of[-11.1,11.1])b.box("kamen",o,D,0,N,6,4,1.8),b.box("kamen","#8b6b45",D,8.6,N*.95,1.4,5,.5);b.box("kamen",o,0,18.4,N,29,1.1,2)}b.box("kamen",o,0,25-.2,0,28+1.4,1.2,14),b.box("kamen",_,0,26,0,17,3.4,9),b.box("kamen",o,0,25+4.4,0,18,.7,10);for(let N of[-3.5,0,3.5])for(let D of[-1,1])b.box("svet","#ffb45e",D*(7.2-.15),5.6,N,.3,2.2,1.1);b.add("svet",new Ue(.9,10,8),"#ffd08a",0,9.5+4.4,0);let E=25+5.1,I="#c08a3e";for(let N=0;N<6;N++){let D=(N-2.5)*2.15,k=Math.abs(N-2.5)*.22;b.box("zoloto",I,D,E+1.7,1.5-k,.95,1.25,2.9,0,-.12),b.box("zoloto",I,D,E+2.7,3.1-k,.6,1.9,.85,0,.5),b.box("zoloto",I,D,E+4.1,3.9-k,.5,.65,1.3,0,.35);for(let[O,U]of[[-.3,.4],[.3,.4],[-.3,2.5],[.3,2.5]])b.box("zoloto",I,D+O,E,U-k,.24,1.9,.26)}b.box("zoloto",I,0,E+1.1,-2.2,3.2,2,2.2);for(let N of[-1,1])b.add("zoloto",new Pe(1.15,.2,6,16),I,N*1.8,E+1.2,-2.2,Math.PI/2);b.lat("zoloto",I,0,E+3,-2.2,[[1.05,0],[.62,1.9],[.72,3],[.25,3.7],[.01,3.8]],10),b.add("zoloto",new Ue(.52,10,8),I,0,E+7.2,-2.2);for(let N of[-1,1])b.box("zoloto",I,N*1.7,E+4.8,-2.6,2.9,1.5,.22,0,0,N*.75),b.box("zoloto",I,N*2.5,E+6.1,-2.7,1.7,1.1,.2,0,0,N*1.05);b.box("zoloto",I,1.15,E+6.2,-1.7,.28,3.2,.28,0,0,-.35),b.add("zoloto",new Pe(.7,.16,6,14),I,1.8,E+9.8,-1.7);for(let N of[-1,1])b.box("zoloto",I,N*6.7,E,1.4,.8,3,.8),b.add("zoloto",new Ue(.45,8,6),I,N*6.7,E+3.4,1.4)}),e(571,102.6,M,0,0,29,14,29),e(571,102.6,M,0,0,18,10,41)}let S=[[357,-14],[438,-73],[511,-126],[533,-94],[586,-60],[597,-30],[595,44],[585,66],[565,90],[543,104],[519,108],[466,93],[455,80],[400,38]];t(0,0,0,p=>{let m=new Hi(new ze(S.map(g=>new ht(g[0],-g[1]))));m.rotateX(-Math.PI/2),p.add("most",m,"#5d4a50",0,.22,0);let M=(g,T)=>{let A=!1;for(let w=0,R=S.length-1;w<S.length;R=w++){let C=S[w],E=S[R];C[1]>T!=E[1]>T&&g<(E[0]-C[0])*(T-C[1])/(E[1]-C[1])+C[0]&&(A=!A)}return A},b=(g,T,A,w)=>{let R=null;for(let C=-170;C<=171;C+=2){let E=M(g+A*C,T+w*C);if(E&&R===null&&(R=C),(!E||C>=170)&&R!==null){let I=C-R;I>8&&p.box("most","#a88f86",g+A*(R+I/2),.24,T+w*(R+I/2),I,.06,.9,Math.atan2(-w,A)),R=null}}},_=.809,y=-.588;for(let g=-7;g<=7;g++)b(492-y*g*18,-5+_*g*18,_,y),b(492+_*g*18,-5+y*g*18,-y,_);for(let[g,T]of[[16,17.4],[27,28]]){let A=new Jo(g,T,48);A.rotateX(-Math.PI/2),p.add("most",A,"#d8bfa8",492,.34,-5)}let v=(g,T,A=5.4)=>{p.cyl("kamen","#3b3a44",g,0,T,.24,.13,A,6),p.box("kamen","#3b3a44",g,0,T,.9,.6,.9);for(let R of[-.75,0,.75])p.add("svet",new Ue(R?.34:.42,8,6),"#ffd694",g+R*_,A+(R?0:.5),T+R*y);let w=new Ys(4.6,20);w.rotateX(-Math.PI/2),p.add("most",w,"#e0b48a",g,.29,T)};for(let[g,T]of[[-9,-9],[9,-9],[9,9],[-9,9]])v(492+g*_-T*y,-5+g*y+T*_,6.2);for(let g=0;g<S.length;g++){let T=S[g],A=S[(g+1)%S.length],w=Math.hypot(A[0]-T[0],A[1]-T[1]),R=Math.max(1,Math.round(w/17));for(let C=0;C<R;C++){let E=C/R,I=T[0]+(A[0]-T[0])*E,N=T[1]+(A[1]-T[1])*E,D=Math.hypot(500-I,-N);v(I+(500-I)/D*4,N-N/D*4)}}})}var xm=Be(()=>{en();Us();gh()});function fy(){let i=(e,n,s,r="")=>xe(new Le({vertexColors:!0,...n}),{key:e,vp:vm,v:"vNw=normalize(mat3(modelMatrix)*normal);",fp:vm,col:`diffuseColor.rgb*=.9+.18*ns(vW.xz*.5+vW.y*.7);${r}diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.94,.97,1.),uSneg*smoothstep(.45,.8,vNw.y)*.85);`,em:s}),t="float vv_=.55+.45*dot(vNw,normalize(vec3(.5,-.35,.75)));";return{kamen:i("kamen",{roughness:.85,metalness:0},t+"totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.70,.40)*uFlud*(.42+1.35*vv_*vv_)*(.75+.5*exp(-max(vW.y-6.,0.)/22.));"),zoloto:i("zoloto",{roughness:.27,metalness:1},t+"totalEmissiveRadiance+=vec3(1.,.60,.14)*uFlud*(.10+.75*pow(vv_,3.));"),most:i("most",{roughness:.7,metalness:.1},"totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.62,.3)*uFlud*(vNw.y>.6?.55:.38);"),svet:xe(new $n({vertexColors:!0}),{key:"svet",col:"diffuseColor.rgb*=.25+2.2*uNoch;"})}}function dy(i){let t=p=>p.map(m=>[m[0]/10,m[1]/10]),e="#cdbb98",n="#e6d8ba",s="#2c2430",r="#5d8576",o=[[9464,4687],[9467,4747],[9504,4866],[9523,4909],[9576,4984],[9610,5024],[9654,5067],[9713,5105]],l=[[9579,4679],[9586,4719],[9614,4796],[9660,4870],[9689,4909],[9759,4974]],a=[[10029,5066],[10106,5058],[10179,5035],[10249,4997],[10301,4956],[10367,4892],[10384,4867],[10412,4807],[10445,4692]],c=[[10046,5184],[10136,5173],[10229,5139],[10281,5113],[10333,5077],[10380,5035],[10423,4984],[10524,5015],[10550,4860],[10578,4739]].filter((p,m)=>m!==7&&m!==8),u=[[9464,4687],[9369,4651],[9466,4402],[9619,4450],[9599,4503],[9582,4570],[9579,4679]],h=[[10423,4984],[10524,5015],[10578,4739],[10445,4692],[10412,4807]],d=[[9759,4974],[9786,4906],[10050,4989],[10029,5066],[10046,5184],[9998,5182],[9985,5228],[10084,5257],[10061,5339],[10095,5387],[10091,5441],[10061,5485],[10010,5489],[9989,5556],[9905,5531],[9877,5630],[9831,5617],[9805,5704],[9570,5632],[9599,5540],[9556,5525],[9587,5435],[9356,5365],[9344,5402],[9285,5384],[9295,5348],[9243,5332],[9330,5040],[9391,5057],[9406,5016],[9454,5031],[9444,5069],[9699,5146],[9713,5105]],f=(p,m)=>{let M=[0];for(let _=1;_<p.length;_++)M.push(M[_-1]+Math.hypot(p[_][0]-p[_-1][0],p[_][1]-p[_-1][1]));let b=[];for(let _=0;_<m;_++){let y=M[M.length-1]*_/(m-1),v=1;for(;v<p.length-1&&M[v]<y;)v++;let g=(y-M[v-1])/(M[v]-M[v-1]);b.push([p[v-1][0]+(p[v][0]-p[v-1][0])*g,p[v-1][1]+(p[v][1]-p[v-1][1])*g])}return b},x=p=>p.reduce((m,M,b)=>b?m+Math.hypot(M[0]-p[b-1][0],M[1]-p[b-1][1]):0,0),S=(p,m,M)=>p.map((b,_)=>[b[0]+(m[_][0]-b[0])*M,b[1]+(m[_][1]-b[1])*M]);i(0,0,0,p=>{let m=(E,I,N,D)=>{let k=new tn(new ze(E.map(O=>new ht(O[0],-O[1]))),{depth:D,bevelEnabled:!1});k.rotateX(-Math.PI/2),p.add("kamen",k,I,0,N,0)},M=(E,I)=>{E=t(E),I=t(I);let N=30,D=f(E,N),k=f(I,N),O=(U,V)=>[...S(D,k,U),...S(D,k,V).reverse()];m(O(-.03,1.03),"#a99a80",0,1.6),m(O(.42,.58),"#8a7a5e",1.6,13),m(O(0,1),n,14.4,1.3),m(O(.03,.97),e,15.7,2.2),m(O(-.05,1.05),n,17.9,.8),m(O(.05,.95),r,18.7,.5);for(let[U,V]of[[D,.08],[k,.08]]){let J=U===D?k:D,it=S(U,J,V),dt=Math.round(x(it)/3.7);f(it,dt).forEach(W=>p.kol("kamen","#f1e4c8",W[0],1.6,W[1],.72,12.8,8))}for(let U of[.41,.59])f(S(D,k,U),Math.round(x(D)/7.4)).forEach(V=>p.box("svet","#a8622c",V[0],3,V[1],.5,5,.5))};M(o,l),M(a,c);let b=(E,I,N)=>{E=t(E),m(E,"#a99a80",0,1.6),m(E,e,1.6,I-1.6),m(E,n,I-4.6,.9),m(E,n,I,1),m(E,r,I+1,.4);let D=E.reduce((k,O,U)=>{let V=E[(U+1)%E.length];return k+O[0]*V[1]-V[0]*O[1]},0)>0?1:-1;E.forEach((k,O)=>{let U=E[(O+1)%E.length],V=Math.hypot(U[0]-k[0],U[1]-k[1]);if(V<4)return;let J=(U[0]-k[0])/V,it=(U[1]-k[1])/V,dt=it*D,W=-J*D,st=-Math.atan2(it,J),pt=Math.max(1,Math.round(V/5));for(let mt=0;mt<=pt;mt++){let at=.7+(V-1.4)*mt/pt;p.box("kamen",n,k[0]+J*at+dt*.3,1.6,k[1]+it*at+W*.3,1.3,I-6,.8,st)}if(N)for(let mt=0;mt<pt;mt++){let at=.7+(V-1.4)*(mt+.5)/pt,ot=k[0]+J*at+dt*.12,Lt=k[1]+it*at+W*.12;Vn(p,ot,5,Lt,1.7,7,st+(D>0?Math.PI:0),{c:n,tm:(O*3+mt)%3===0,st:"#c47a38"})}})};b(d,19.5,!0),b(u,19.5,!1),b(h,19.5,!1);let _=[978.6,490.6],y=[1005,498.9],v=Math.hypot(y[0]-_[0],y[1]-_[1]),g=(y[0]-_[0])/v,T=(y[1]-_[1])/v,A=T,w=-g,R=-Math.atan2(T,g);for(let E=0;E<2;E++)for(let I=0;I<6;I++){let N=1.6+(v-3.2)*I/5,D=1.8+E*4;p.kol("kamen","#f1e4c8",_[0]+g*N+A*D,1.6,_[1]+T*N+w*D,.95,14,10)}let C=[(_[0]+y[0])/2+A*3.6,(_[1]+y[1])/2+w*3.6];p.box("kamen","#a99a80",C[0],0,C[1],v+2,1.6,9,R),p.box("kamen",n,C[0],15.4,C[1],v+1,3.4,8,R),p.front("kamen",n,C[0],18.8,C[1],v+2,5.6,8.6,R)})}function _m(i,t,e){i.parts=i.parts.filter(a=>{let c=a[7][0]/10-1716,u=a[7][1]/10+1836,h=a[7][0]/10-921.6,d=a[7][1]/10+1814.7,f=a[7][0]/10-946,x=a[7][1]/10+1797;return Math.hypot(c,u)>62&&Math.hypot(h,d)>1&&!(a[1]>380&&Math.hypot(f,x)<12)});let n=fy(),s=fh(),r=(a,c,u,h,d=3)=>{let f=new Te,x=new yn;return f.position.set(a,d,c),f.rotation.y=u,h(x,f),x.mesh(n,f),t.add(f),f},o=(a,c,u,h,d,f,x,S)=>{let p=Math.cos(u),m=Math.sin(u);e.push({x:a+h*p+d*m,z:c-h*m+d*p,w:f,d:x,ry:u,h:S})},l=(a,c,u,h)=>e.push({x:a,z:c,r:u,h});{r(-48,547,.635,h=>{let d="#cfc4b4",f="#bdb0a2",x="#a25a49",S="#5d7a6a";h.box("kamen",f,0,0,0,96,2,60),h.box("kamen",f,0,0,0,50,2,84),h.box("kamen",d,0,2,0,68,24,46),h.box("kamen",d,0,2,0,38,24,56),h.box("kamen","#ded3c2",0,24.5,0,70,2.2,48),h.box("kamen","#ded3c2",0,24.5,0,40,2.2,58),h.box("kamen",d,0,26.7,0,64,5,42),h.box("kamen","#ded3c2",0,31,0,65,1,43);for(let p of[-1,1])for(let m=-30;m<=30;m+=6)Math.abs(m)>19&&h.box("kamen","#e2d8c8",m,2,p*23.2,1.6,22,.8);for(let p of[-1,1]){for(let m of[-27,-21.5,21.5,27])Vn(h,m,7,p*23,2.4,9,p>0?0:Math.PI,{c:"#e2d8c8",tm:m===27||m===-21.5});h.box("kamen","#8a7560",0,2,p*28.2,6.4,13.4,.8),h.box("kamen","#4a3324",0,2,p*28.4,4.8,12,.9);for(let m of[-1.2,1.2])for(let M=0;M<3;M++)h.box("zoloto","#a9793c",m,3+M*3.6,p*28.7,1.8,2.8,.6);for(let m of[-33,33])gn(h,"kamen","#6b5a48",m,31.2,p*22,1.7,p>0?0:Math.PI,{kryl:1})}for(let p of[-1,1]){for(let m=0;m<8;m++)h.kol("kamen",x,-17.5+m*5,2,p*38.5,1.05,18);for(let m of[0,1.5,5.5,7])h.kol("kamen",x,-17.5+m*5,2,p*33,1.05,18);h.box("kamen","#ded3c2",0,20,p*34.5,40,4,12),h.front("kamen","#cbbfae",0,24,p*34.5,41,8.5,12.6),hf(h,"kamen","#7c6448",0,24.1,p*41,37,7.6,p>0?0:Math.PI,13);for(let m of[-19.5,0,19.5])gn(h,"kamen","#6d5b49",m,24+(m?0:8.3),p*39.6,1.5,p>0?0:Math.PI,{kryl:!m,zhezl:!m})}for(let p of[-1,1]){for(let m=0;m<8;m++)h.kol("kamen",x,p*44,2,-17.5+m*5,1.05,18);h.box("kamen","#ded3c2",p*40,20,0,12,4,40),h.front("kamen","#cbbfae",p*40,24,0,41,8.5,12.6,Math.PI/2),hf(h,"kamen","#7c6448",p*46.5,24.1,0,37,7.6,p*Math.PI/2,13),h.box("kamen","#4a3324",p*34.3,2,0,.9,12,4.8);for(let m of[-19.5,0,19.5])gn(h,"kamen","#6d5b49",p*45,24+(m?0:8.3),m,1.5,p*Math.PI/2,{kryl:!m})}h.box("kamen",d,0,31,0,31,5,31),h.cyl("kamen",f,0,36,0,15.6,15.6,3,48),h.cyl("kamen",d,0,39,0,10.6,10.6,14,48);for(let p=0;p<24;p++){let m=p/24*Math.PI*2;h.kol("kamen",x,Math.cos(m)*13.7,39,Math.sin(m)*13.7,.72,12.4,9),p%2&&h.box("svet","#ffb45e",Math.cos(m)*10.7,41.5,Math.sin(m)*10.7,.5,7,2,-m)}h.cyl("kamen","#e6dccb",0,51.4,0,15,15.3,2.4,48),h.cyl("kamen","#e6dccb",0,53.8,0,15,15,.5,48);for(let p=0;p<24;p++){let m=(p+.5)/24*Math.PI*2;gn(h,"kamen","#6b5a48",Math.cos(m)*14.4,54.1,Math.sin(m)*14.4,1.15,Math.PI/2-m,{ruka:p%2})}h.cyl("kamen",d,0,53,0,11.4,11.4,11,48);for(let p=0;p<12;p++){let m=p/12*Math.PI*2;h.box("svet","#ff9f4a",Math.cos(m)*11.2,56,Math.sin(m)*11.2,.8,5.5,2.2,-m),h.box("kamen","#e6dccb",Math.cos(m+.26)*11.5,54,Math.sin(m+.26)*11.5,.8,9.5,1.4,-m-.26)}h.cyl("kamen","#e6dccb",0,63.4,0,12.6,12.9,1.6,48),h.lat("zoloto","#ffc24d",0,65,0,ar(12.6,16.6,16),48);for(let p=0;p<24;p++){let m=p/24*Math.PI*2;for(let M=0;M<7;M++){let b=M/8*Math.PI/2,_=(M+1)/8*Math.PI/2,y=ks(Math.cos(m)*12.7*Math.cos(b),65+16.7*Math.sin(b),Math.sin(m)*12.7*Math.cos(b)),v=ks(Math.cos(m)*12.7*Math.cos(_),65+16.7*Math.sin(_),Math.sin(m)*12.7*Math.cos(_)),g=new ue(.2,.2,y.distanceTo(v),4);g.applyQuaternion(new qe().setFromUnitVectors(ks(0,1,0),v.clone().sub(y).normalize()));let T=y.add(v).multiplyScalar(.5);h.add("zoloto",g,"#ffe09a",T.x,T.y,T.z)}}h.cyl("zoloto","#ffd27a",0,81,0,3.6,3.6,1.2,16),h.cyl("kamen","#efe4d0",0,82,0,2.2,2.2,7,12);for(let p=0;p<8;p++){let m=p/8*Math.PI*2;h.kol("kamen","#efe4d0",Math.cos(m)*3,82,Math.sin(m)*3,.32,7,6)}h.cyl("zoloto","#ffd27a",0,89,0,3.6,3.4,.8,16),h.lat("zoloto","#ffc24d",0,89.8,0,ar(3,4,6),16),h.add("zoloto",new Ue(.9,10,8),"#ffd27a",0,94.4,0),fs(h,0,95,0,1.1);for(let p of[-1,1])for(let m of[-1,1]){let M=p*25.5,b=m*15.5;h.box("kamen",d,M,31,b,9.6,3,9.6),h.cyl("kamen",d,M,34,b,2.6,2.6,9,12);for(let _=0;_<8;_++){let y=(_+.5)/8*Math.PI*2;h.kol("kamen",x,M+Math.cos(y)*4,34,b+Math.sin(y)*4,.45,8.4,7)}h.cyl("kamen","#ded3c2",M,42.4,b,4.9,5,1.4,20),h.lat("zoloto","#ffc24d",M,43.8,b,ar(4.3,5.4,8),20),h.cyl("zoloto","#ffd27a",M,49,b,.8,.5,1.8,8),fs(h,M,50.5,b,.6),h.box("svet","#ffb45e",M,36,b,3.8,4.5,3.8)}}),o(-48,547,.635,0,0,98,48,38),o(-48,547,.635,0,0,44,88,38),o(-48,547,.635,0,0,34,34,42),l(-48,547,17,60),l(-48,547,13.5,84),l(-48,547,5,105);for(let h of[-1,1])for(let d of[-1,1])o(-48,547,.635,h*25.5,d*15.5,11,11,55)}{let a=new Zi;for(let f of i.spec.\u0410\u0434\u043C\u0438\u0440\u0430\u043B\u0442\u0435\u0439\u0441\u0442\u0432\u043E||[])ph(a,f.map(je),3,15,4,Ia("#f2bf4a"),Ia("#54786c"),.3,.95);let c=new Xt(a.geo(),s);c.castShadow=c.receiveShadow=!0,t.add(c);let u=93,h=172,d=.652;r(u,h,d,f=>{let x="#c8923a",S="#d6c8ac";f.box("kamen",x,0,0,0,27,25,25),f.box("kamen",S,0,24,0,28.5,1.8,26.5),f.box("kamen",S,0,17.5,0,28,1,26);for(let p of[-1,1]){let m=p>0?0:Math.PI;f.box("svet","#7a3f1c",0,0,p*12.4,7,8,.8),f.add("svet",new ue(3.5,3.5,.8,24),"#7a3f1c",0,8,p*12.4,0,Math.PI/2),f.add("kamen",new Pe(3.9,.42,6,18,Math.PI),S,0,8,p*12.9);for(let M of[-1,1])f.box("kamen",S,M*3.9,0,p*12.9,.8,8,.7),gn(f,"kamen","#e9dfca",M*2.6,12.4,p*12.9,1.2,m+M*.5,{kryl:1}),gn(f,"kamen","#e9dfca",M*8.8,0,p*15,2,m,{post:3.2,pc:"#b9a98c"}),f.add("kamen",new Ue(1.7,12,9),"#e9dfca",M*8.8,10.2,p*15);for(let M=0;M<11;M++)gn(f,"kamen","#e9dfca",-10+M*2,18.7,p*12.8,1.35+.2*(M%2),m+(M%3-1)*.4,{ruka:M%2,zhezl:M===5});f.box("kamen",S,0,18.4,p*13,26,.3,1.2);for(let M of[-9.5,9.5])f.box("kamen",S,M,3,p*12.7,4.4,7,1.2)}f.box("kamen",x,0,25.8,0,12,12,12);for(let p=0;p<7;p++){let m=-8+p*16/6;for(let M of[-1,1])f.kol("kamen",S,m,25.8,M*8,.62,10.6,8),p&&p<6&&f.kol("kamen",S,M*8,25.8,m,.62,10.6,8)}f.box("kamen",S,0,36.4,0,18.4,1.8,18.4);for(let p=0;p<7;p++){let m=-8+p*16/6;for(let M of[-1,1])gn(f,"kamen","#d8ccb2",m,38.2,M*8.2,1.1,M>0?0:Math.PI,{ruka:p%2}),p&&p<6&&gn(f,"kamen","#d8ccb2",M*8.2,38.2,m,1.1,M*Math.PI/2,{ruka:p%2})}f.box("kamen",x,0,38,0,10,4.6,10),f.lat("zoloto","#ffc24d",0,42.4,0,[[6.2,0],[6,1.4],[5,3],[3.6,4.2],[3.1,4.8]],8),f.cyl("kamen",S,0,47,0,2.9,2.9,3.4,8),f.cyl("zoloto","#ffc24d",0,50.2,0,2.7,.16,19.5,8),f.add("zoloto",new Ue(.7,10,8),"#ffd27a",0,68,0);for(let p=0;p<4;p++){let m=p*Math.PI/2;uf(f,Math.sin(m)*5.3,44.6,Math.cos(m)*5.3,1.25,m)}{let p=new ze([[-1.9,.5],[-1.3,0],[1.3,0],[2.1,.7]].map(m=>new ht(...m)));f.add("zoloto",new tn(p,{depth:.4,bevelEnabled:!1}),"#ffd27a",0,69.1,-.2);for(let[m,M]of[[-.9,1.9],[0,2.6],[.9,2]])f.box("zoloto","#ffd27a",m,69.6,0,.1,M,.1),f.box("zoloto","#ffe2a0",m,70.1,0,.75,M*.6,.12)}});for(let f of i.spec.\u0410\u0434\u043C\u0438\u0440\u0430\u043B\u0442\u0435\u0439\u0441\u0442\u0432\u043E||[])e.push({p:f.map(je),h:22});o(u,h,d,0,0,29,27,31),o(u,h,d,0,0,20,20,45),l(u,h,7,52),l(u,h,3,73)}{let a=new Zi;for(let f of i.spec["\u041F\u0435\u0442\u0440\u043E\u043F\u0430\u0432\u043B\u043E\u0432\u0441\u043A\u0430\u044F \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u044C"]||[]){let x=f.map(je);ph(a,x,2,10,0,Ia("#b5654e"),Ia("#8f7a72"),.02,.55),e.push({p:x,h:13})}a.o.forEach((f,x)=>{x%3===0&&a.o[x]===0&&(a.o[x]=.4)});let c=new Xt(a.geo(),s);c.castShadow=!0,t.add(c);let u=528,h=-1246,d=.447;r(u,h,d,f=>{let x="#efb85a",S="#fff0d6",p="#c98d76";f.box("kamen",x,4,0,0,56,18,27),f.box("kamen",S,4,17.5,0,57.5,1.4,28.5),f.front("kamen","#5c7a73",4,18.9,0,29,6,56,Math.PI/2);for(let M of[-1,1])for(let b=-20;b<=28;b+=6)Vn(f,b,5,M*13.35,2.2,7,M>0?0:Math.PI,{c:S,st:"#ffae56"}),f.box("kamen",S,b+3,0,M*13.6,1,17.5,.7);f.cyl("kamen",p,20,22,0,4.6,4.6,10,16),f.cyl("kamen",S,20,32,0,5.4,5.4,1,16),f.lat("kamen","#51756b",20,33,0,ar(5,5.6,8),16),f.cyl("kamen",S,20,38,0,1.5,1.5,3.4,8),f.lat("zoloto","#ffc24d",20,41.4,0,ff(1.8,4),12),fs(f,20,45,0,.6);let m=-27;f.box("kamen",x,m,0,0,12,24,24),f.box("kamen",S,m,23,0,13.4,1.4,25),f.box("kamen",p,m,24,0,11.6,11,14);for(let M of[-11.4,-4.2,4.2,11.4])f.box("kamen",S,m-6.2,0,M,.7,23,1.1);f.box("kamen",S,m-6.2,12.6,0,.8,.9,24.6);for(let M of[-7.8,7.8])Vn(f,m-6.05,3.4,M,2.1,6.6,-Math.PI/2,{c:S,arka:1,st:"#ffae56"}),Vn(f,m-6.05,15,M,1.9,4.6,-Math.PI/2,{c:S,st:"#ffae56"});Vn(f,m-6.05,14.8,0,2.6,5.4,-Math.PI/2,{c:S,arka:1,st:"#ffae56"}),f.box("kamen","#5a3a2a",m-6.3,.6,0,.5,7,3.6),f.box("kamen",S,m-7.4,0,0,3,.6,9);for(let M of[-3.2,3.2])f.cyl("kamen",S,m-7.6,.6,M,.5,.42,7.4,8);f.box("kamen",S,m-7.3,8,0,2.4,.9,8.2),f.front("kamen",S,m-7.3,8.9,0,8.2,2.2,2.4,Math.PI/2),f.box("kamen",S,m,35,0,13,1.4,15.4),f.box("kamen",x,m,36.4,0,10,11,10),f.box("kamen",S,m,47,0,11.6,1.5,11.6),f.box("kamen",p,m,48.5,0,8,8,8),f.box("kamen",S,m,56.5,0,9.2,1.2,9.2);for(let[M,b]of[[28,5.9],[39,5.1],[50,4.1]])for(let[_,y]of[[1,0],[-1,0],[0,1],[0,-1]])f.box("svet","#ffb45e",m+_*b,M,y*(M<30?7.1:b),_?.4:2.6,5,_?2.6:.4);f.lat("zoloto","#ffc24d",m,57.7,0,[[4.6,0],[4.4,2],[3.4,4.4],[2.6,6]],8),f.cyl("kamen",S,m,63.5,0,2.4,2.4,6,8),f.lat("zoloto","#ffc24d",m,69.5,0,[[2.9,0],[2.7,1.8],[1.9,4],[1.7,6]],8),f.cyl("zoloto","#ffc24d",m,75,0,1.75,.16,39,8),f.add("zoloto",new Ue(.9,10,8),"#ffd27a",m,114.4,0),fs(f,m,115,0,1.3),gn(f,"zoloto","#ffd27a",m,115.2,.9,1.1,Math.PI/2,{kryl:1});for(let M=0;M<4;M++){let b=M*Math.PI/2;uf(f,m+Math.sin(b)*4.15,52.6,Math.cos(b)*4.15,1.75,b)}for(let M of[-1,1])for(let b of[-5.4,4.4]){let _=new ze([[0,0],[5,0],[4.6,1.6],[2.2,3],[.6,6],[0,9]].map(y=>new ht(...y)));f.add("kamen",new tn(_,{depth:1,bevelEnabled:!1}),S,m+b+(M>0?1:0),24.4,M*7,M>0?-Math.PI/2:Math.PI/2)}}),o(u,h,d,4,0,60,31,29),o(u,h,d,20,0,11,11,50),o(u,h,d,-27,0,15,26,40),o(u,h,d,-27,0,12,12,65),o(u,h,d,-27,0,6,6,120)}for(let[a,c]of[[-6,-457],[-110,-632]])r(a,c,.55,u=>{let h="#c4543a";u.cyl("kamen","#b7aca2",0,0,0,8,7.6,2,24),u.box("kamen","#c3b8ae",0,2,0,8,3.6,8),u.cyl("kamen",h,0,5.6,0,2.15,1.8,21,20),u.cyl("kamen","#e2c9b4",0,26.4,0,2.9,2.9,1,20),u.cyl("kamen",h,0,27.4,0,1.5,1.7,2.2,16),u.lat("kamen","#5b4a42",0,29.6,0,[[1,0],[2.5,1.3],[2.7,1.8]],16);for(let d=0;d<4;d++)for(let f of[-1,1]){let x=d%2?Math.PI/2:0,S=new Vi(.95,3.6,4);u.add("kamen",S,"#4f7a66",d%2?0:f*3.2,9.5+d*4.4,d%2?f*3.2:0,-x,0,-f*1.25),gn(u,"kamen","#6fa08a",d%2?0:f*4.3,9.2+d*4.4,d%2?f*4.3:0,.55,d%2?f>0?0:Math.PI:f*Math.PI/2)}for(let d of[-1,1])gn(u,"kamen","#c9bfae",0,2,d*5.4,2.1,d>0?0:Math.PI,{post:1.2,pc:"#a99d90",zhezl:1,zc:"#5b4a42"}),u.box("kamen","#3d2f28",d*4.1,2,0,.3,3,1.5);for(let d=0;d<8;d++){let f=d*Math.PI/4,x=f+Math.PI/4;Ji(u,"kamen","#3b3a44",[Math.cos(f)*2.7,27.4,Math.sin(f)*2.7],[Math.cos(x)*2.7,27.4,Math.sin(x)*2.7],1.1,1.1,.06)}u.lat("svet","#ff9a3c",0,31.2,0,[[1.6,0],[1.9,.8],[1.2,2.2],[.5,3.3],[.05,4.2]],9)}),l(a,c,9,10),l(a,c,4.5,37);{let u=.539+Math.PI/2,h=.539;r(-134,-500,h,d=>{let f="#ddd3c2";d.box("kamen","#b5a897",0,0,0,104,3.5,80),d.box("kamen","#a39786",0,0,0,110,1.2,86),d.box("kamen","#ab9f8e",0,0,0,107,2.4,83);for(let x of[-1,1]){for(let S=-35;S<=35;S+=7)Vn(d,S,5.5,x*26,2.2,7,x>0?0:Math.PI,{c:"#efe7d8",tm:(S/7+x)%3===0});gn(d,"kamen","#cfc3ae",x*44.4,18.8,0,2.3,x*Math.PI/2,{zhezl:1});for(let S of[-1,1])for(let p of[1,2])gn(d,"kamen","#cfc3ae",x*44.4,18.8,S*p*3.4,1.7-p*.25,x*Math.PI/2,{ruka:p%2})}d.box("kamen",f,0,3.5,0,78,17,52);for(let x=0;x<14;x++)for(let S of[-1,1])d.kol("kamen","#e9e0cf",-45.5+x*7,3.5,S*33,1.05,12.5);for(let x=1;x<10;x++)for(let S of[-1,1])d.kol("kamen","#e9e0cf",S*45.5,3.5,-33+x*6.6,1.05,12.5);d.box("kamen","#e9e0cf",0,16,0,95,2.8,70),d.box("kamen",f,0,18.8,0,80,7,54),d.front("kamen","#5e6f72",0,25.8,0,56,6,82,Math.PI/2);for(let x of[-1,1])d.add("svet",new ue(7,7,.6,28,1,!1,-Math.PI/2,Math.PI),"#ffb45e",x*40.2,17.8,0,Math.PI/2*x,Math.PI/2)}),o(-134,-500,h,0,0,106,82,24),o(-134,-500,h,0,0,84,58,36)}r(492,-5,.4,a=>{a.box("kamen","#b9afa6",0,0,0,12,1.6,12),a.box("kamen","#8b5a4c",0,1.6,0,6.4,7.5,6.4),a.cyl("kamen","#a34d42",0,9.1,0,1.85,1.6,27,24),a.box("kamen","#5f4c3c",0,36,0,4,1.4,4),a.cyl("kamen","#5f4c3c",0,37.4,0,1.4,1.4,2.4,12),a.lat("zoloto","#b98a45",0,39.8,0,[[1,0],[.7,1.6],[.6,3],[.3,3.6],[.01,4]],10),a.box("zoloto","#b98a45",.9,41.4,0,1.7,2,.3,0,0,-.4),a.box("zoloto","#b98a45",-.9,41.4,0,1.7,2,.3,0,0,.4),fs(a,.9,42,0,.55)}),l(492,-5,6,16),l(492,-5,4,50),gm(i,r,o,l,e);{let a=i.spec["\u041A\u0430\u0437\u0430\u043D\u0441\u043A\u0438\u0439 \u0441\u043E\u0431\u043E\u0440"]||[];for(let h of a)e.push({p:h.map(je),h:26});dy(r);let c=985,u=520;r(c,u,-.29,h=>{h.box("kamen","#d8c7a6",0,18,0,24,6,24),h.cyl("kamen","#d8c7a6",0,24,0,9,9,16,32);for(let d=0;d<16;d++){let f=d/16*Math.PI*2;h.box("kamen","#f1e4ca",Math.cos(f)*9.1,25,Math.sin(f)*9.1,.7,14,1.2,-f);let x=f+.196;h.box("svet","#ffad55",Math.cos(x)*8.9,28,Math.sin(x)*8.9,.4,8,1.6,-x)}h.cyl("kamen","#f1e4ca",0,40,0,10,10,1.3,32),h.lat("kamen","#6fa394",0,41.3,0,ar(9.4,12,12),32),h.cyl("kamen","#f1e4ca",0,53,0,2,2,4,10),h.lat("zoloto","#ffc24d",0,57,0,ar(2.2,2.6,6),12),fs(h,0,59.4,0,.9)}),l(c,u,11,60),l(c,u,3,68)}{let u=-.21+Math.PI/2;r(1219,-118,-.209,h=>{let d="#8e402c",f="#fbe9cf",x="#2f7f86";h.box("kamen",d,2,0,0,34,20,25),h.box("kamen",f,2,19.6,0,35,1,26),h.box("kamen",d,2,20,0,20,7,20),h.front("kamen",x,2,27,0,20,6,20);for(let _ of[-1,1]){for(let[y,v,g,T]of[[0,1.6,.9,"#d9cbb8"],[3.6,.7,.6,f],[15.2,.6,.6,f],[16.2,1.5,.35,x]])h.box("kamen",T,2,y,_*12.6,35,v,g);for(let y=0;y<5;y++){let v=-11+y*6.5;h.box("svet","#c97a34",v,5,_*12.75,1.7,7,.4),h.add("svet",new ue(.85,.85,.4,12),"#c97a34",v,12,_*12.75,0,Math.PI/2);for(let T of[-1.35,1.35])h.cyl("kamen",f,v+T,4.4,_*12.95,.3,.26,7.6,6);let g=new Pe(1.35,.3,6,12,Math.PI);if(h.add("kamen",g,f,v,12,_*12.95),y<4){h.box("kamen","#a65238",v+3.25,4,_*12.8,1.5,11.4,.7);for(let T of[6,8.6,11.2])h.box("kamen",["#3d7bd6","#ffd23f","#2a9d8f"][(y+(T*5|0))%3],v+3.25,T,_*13.1,.9,.9,.3)}}for(let y=0;y<8;y++){let v=-12.6+y*4.15,g=new ue(2,2,1,14,1,!1,-Math.PI/2,Math.PI);h.add("kamen",g,y%2?d:"#a65238",v,20.4,_*12.4,0,-Math.PI/2),h.add("kamen",new Pe(2,.26,6,14,Math.PI),f,v,20.4,_*12.95),h.add("zoloto",new ue(.75,.75,.3,12),y%2?"#ffc24d":"#6fd0c4",v,21.2,_*13,0,Math.PI/2)}}for(let[_,y,v]of[[0,4.6,15.5],[-8.4,3.3,12.5],[8.4,3.3,12.5]]){h.cyl("kamen",d,18.6,0,_,y,y,v,14);for(let g of[0,v-3.4,v-.7])h.cyl("kamen",f,18.6,g,_,y+.3,y+.3,.8,14);h.lat("zoloto","#e0a83a",18.6,v,_,[[y+.4,0],[y*.8,1.6],[y*.35,2.9],[.01,3.4]],14);for(let g of[-.8,0,.8])h.box("svet","#c97a34",18.6+Math.cos(g)*y,3.4,_+Math.sin(g)*y,1.1,5.4,.35,Math.PI/2-g)}for(let _ of[6,13,20,26.5])h.cyl("kamen",f,-19,_,0,6.75-_*.012,6.72-_*.012,.7,8);for(let _=0;_<3;_++)for(let y=0;y<8;y++){let v=(y+.5)/8*Math.PI*2;h.box("svet","#c97a34",-19+Math.sin(v)*5.95,7.6+_*7,Math.cos(v)*5.95,1.2,4,.4,v)}h.add("kamen",new ue(5.6,6.4,10,8),d,2,34,0),h.add("kamen",new ue(1.7,6.2,20,8),"#a65238",2,49,0);for(let _=0;_<8;_++){let y=_/8*Math.PI*2+.39;h.box("svet","#d08a42",2+Math.cos(y)*5.7,31,Math.sin(y)*5.7,.5,5,1.3,-y)}let S=[["#2a9d8f","#f4d35e"],["#3d7bd6","#ffffff"],["#3fae5a","#ffd23f"],["#d8443a","#fff1d0"],["#e39a2e","#2a7fb8"]],p=(_,y,v,g,T,A)=>{h.cyl("kamen",f,_,y-6,v,g*.72,g*.72,6.2,12);let w=ff(g,T);for(let R=0;R<12;R++){let C=new ls(w.map(E=>new ht(E[0],E[1])),2,R/12*Math.PI*2,Math.PI/6);h.add("kamen",C,A[R%2],_,y,v)}for(let R=0;R<6;R++){let C=R/6*Math.PI*2;h.add("kamen",new Ue(g*.2,6,5),A[1],_+Math.cos(C)*g,y+T*.28,v+Math.sin(C)*g)}fs(h,_,y+T,v,.6)};p(2,60,0,3,7.5,S[0]),p(-6,34,-7.5,3.5,9,S[1]),p(-6,34,7.5,3.5,9,S[2]),p(10,34,-7.5,3.5,9,S[3]),p(10,34,7.5,3.5,9,S[4]),h.cyl("kamen",d,-19,0,0,6.4,6,34,8),h.cyl("kamen",f,-19,33.6,0,6.8,6.8,1.2,16),h.cyl("kamen",d,-19,34.8,0,5,5,8,8);for(let _=0;_<8;_++){let y=_/8*Math.PI*2;h.box("svet","#d08a42",-19+Math.cos(y)*4.9,36,Math.sin(y)*4.9,.4,4.6,1.7,-y)}h.lat("zoloto","#ffc24d",-19,42.8,0,ff(6,13),24),fs(h,-19,55.6,0,.9);for(let _ of[-1,1])p(18,24,_*7,2.4,6,S[_>0?1:2]);let m=Math.PI,M=["#2f7f86","#3d7bd6","#3fae5a","#a65238"];for(let _ of[-1,1]){let y=_>0?0:m;mh(h,-15.05,13.2,_*9.6,4.4,4.8,-m/2);for(let v of[-1.2,1.2])Vn(h,-15.05,5,_*9.6+v,1.1,5.2,-m/2,{c:f,arka:1,st:"#c97a34",per:[.5]});or(h,-15,20.6,_*9.6,2.4,-m/2,"#a65238",1),mh(h,2,21,_*10.05,7,5.2,y),or(h,2,27,_*10.2,4.6,y,"#2f7f86",1);for(let v of[-5,9])Vn(h,v,21,_*10,1.3,4,y,{c:f,arka:1,st:"#c97a34",per:[.5]}),or(h,v,27,_*10.1,1.9,y,M[v>0?1:3]);h.box("kamen",d,-19,0,_*10.6,6,7,6),h.box("svet","#e08a3c",-19,.6,_*13.65,2.6,4.4,.2),h.box("kamen",f,-19,6.6,_*10.6,6.8,.8,6.8),h.add("kamen",new ue(.3,4.6,6,4),"#2f7f86",-19,10.4,_*10.6,m/4);for(let v=1;v<4;v++)h.add("kamen",new ue(4.6-v*1.1+.12,4.6-v*1.1+.42,.4,4),"#f4d35e",-19,7.4+v*1.5,_*10.6,m/4);fs(h,-19,13.4,_*10.6,.45),or(h,-19,4.8,_*13.6,1.9,y,d)}for(let[_,y]of[[12.1,m/2],[-8.1,-m/2]])for(let v of[-6,0,6])or(h,_,24,v,2.5,y,M[v/6+1],0),Vn(h,_,20.8,v,1.2,2.8,y,{c:f,st:"#c97a34",front:0,per:[.5]});let b=(_,y,v=1)=>{let g=(6.2-(y-39)/20*4.5)*v;return[2+Math.sin(_)*g,y,Math.cos(_)*g]};for(let _=0;_<8;_++){let y=_*m/4,v=y+m/8,g=Math.cos(m/8);Gn(h,"kamen",f,b(y,39,1.01),b(y,59,1.03),.24,.16,4);for(let[R,C]of[[44.5,"#2f7f86"],[48,"#f4d35e"],[51.5,"#3fae5a"],[55,"#f4d35e"]]){let E=b(v,R,g);h.box("kamen",C,E[0],R,E[2],(6.2-(R-39)/20*4.5)*.42,1.1,.5,v)}let T=b(v,39.6,g*1.02);Vn(h,T[0],39.4,T[2],1,2.4,v,{c:f,arka:1,st:"#d08a42",per:[.5]});let A=-19+Math.sin(v)*6.1,w=Math.cos(v)*6.1;or(h,-19+Math.sin(v)*5.7,34.8,Math.cos(v)*5.7,1.9,v,d);for(let R of[15.5,17.6,22.2,24.3])for(let C of[-1.15,1.15])h.box("kamen",M[(_+(R|0)+(C>0))%4],A+Math.cos(v)*C*1.15,R,w-Math.sin(v)*C*1.15,1.1,1.3,.5,v);Gn(h,"kamen",f,[-19+Math.sin(y)*6.35,1,Math.cos(y)*6.35],[-19+Math.sin(y)*6.05,33,Math.cos(y)*6.05],.35,.35,5)}});for(let h of[-1,1])o(1219,-118,-.209,-19,h*10.6,7,7,16);o(1219,-118,-.209,2,0,36,27,36),o(1219,-118,-.209,2,0,22,22,50),o(1219,-118,-.209,2,0,8,8,76),o(1219,-118,-.209,-19,0,14,14,64)}r(-153,-282,-0,a=>{let c="#4fa3a5",u="#fff3e0";a.cyl("kamen",c,0,14,0,8,8,12,8),a.cyl("kamen",u,0,26,0,8.8,8.8,1.2,8),a.cyl("kamen",c,0,27,0,6,6,9,8);for(let h=0;h<8;h++){let d=h/8*Math.PI*2;a.box("svet","#ffb45e",Math.cos(d)*5.8,29,Math.sin(d)*5.8,.5,4.6,1.5,-d),a.kol("kamen",u,Math.cos(d+.39)*6.1,27,Math.sin(d+.39)*6.1,.4,9,6)}a.cyl("kamen",u,0,36,0,6.8,6.8,1,16),a.lat("kamen","#5b6d70",0,37,0,ar(5,3.4,8),16),a.cyl("kamen",u,0,40,0,1.8,1.8,3,8),a.add("zoloto",new fi(1.7,1),"#ffc24d",0,44.6,0)}),l(-153,-282,10,30),l(-153,-282,7.5,50),r(946,-1797,.2966,a=>{let c=Math.PI,u="#8d8f96",h="#a3a5aa",d="#2f9fb0",f="#2b6fb5",x="#d9b36a";a.box("kamen",u,-.8,0,-6.5,34.6,16,45),a.box("kamen",h,-.8,0,-6.5,35.6,1.6,46),a.box("kamen",h,-.8,15.4,-6.5,35.4,1.2,45.8),a.box("kamen",u,0,16,0,22,4,22),a.cyl("kamen",h,0,20,0,9.6,9.4,3.2,32);for(let M=0;M<24;M++){let b=M/24*c*2;a.box(M%2?"svet":"kamen",M%2?"#ffb45e":f,Math.sin(b)*9.5,20.5,Math.cos(b)*9.5,1.2,2.1,.4,b)}let S=new ls([[9.3,0],[9.9,2.4],[10,5],[9.2,8.4],[7.6,11.4],[5.2,14],[2.4,15.8],[.05,16.8]].map(M=>new ht(...M)),96),p=S.attributes.position;for(let M=0;M<p.count;M++){let b=Math.atan2(p.getZ(M),p.getX(M)),_=1-.055*(.5+.5*Math.cos(b*48));p.setX(M,p.getX(M)*_),p.setZ(M,p.getZ(M)*_)}S.computeVertexNormals(),a.add("kamen",S,"#37a9b6",0,23.2,0),a.cyl("kamen",f,0,22.9,0,9.7,9.7,.7,32),a.cyl("zoloto","#ffd27a",0,39.8,0,.35,.08,3.6,6),a.add("zoloto",new Pe(.7,.14,5,12,c*1.5),"#ffd27a",0,44,0,0,0,-c/4);let m=(M,b,_,y,v)=>{let g=(C,E)=>[M+C*Math.cos(_)+E*Math.sin(_),b-C*Math.sin(_)+E*Math.cos(_)],T=(C,E,I,N,D,k,O,U)=>{let V=g(I,D);a.box(C,E,V[0],N,V[1],k,O,U,_)};T("kamen",h,0,0,0,y,v,3),T("kamen",f,0,1.6,1.4,y-1.2,v-2.6,.4),T("kamen",d,0,1.6,1.55,y-2.2,v-3.8,.4);let A=new ze,w=y*.27,R=v*.5;A.moveTo(-w,0),A.lineTo(-w,R),A.quadraticCurveTo(-w*.8,R+w*.9,0,R+w*1.5),A.quadraticCurveTo(w*.8,R+w*.9,w,R),A.lineTo(w,0);for(let[C,E,I,N]of[["kamen",x,1.14,1.7],["kamen","#1f4f86",1,1.82],["svet","#c9803a",.62,1.95]]){let D=g(0,N);a.add(C,new tn(A,{depth:.15,bevelEnabled:!1,curveSegments:8}),E,D[0],1.2,D[1],_,0,0,[I,I,1])}for(let C=0;C<Math.floor((v-4)/1.7);C++)for(let E of[-1,1])T("kamen",C%2?x:"#e8f0ee",E*(y/2-1.45),2.4+C*1.7,1.75,.8,.8,.25);for(let C=-3;C<=3;C++)T("kamen",C%2?"#e8f0ee":x,C*y*.1,v-3,1.75,y*.055,.8,.25)};m(0,-29.6,c,13,18),m(-18.6,-20,-c/2,12,19);for(let M of[-1,1])for(let b=-8;b<=13;b+=5.2)Vn(a,-.8+M*17.3,5,b,1.6,6,M*c/2,{c:h,arka:1,st:"#ffb05a",per:[.5]});for(let M of[-10.5,-5,6,11.5])Vn(a,M,5,16,1.6,6,0,{c:h,arka:1,st:"#ffb05a",per:[.5]});for(let M of[-1,1]){let b=-.8+M*15.8,_=-27.4;a.box("kamen",u,b,0,_,6.4,18,6.4),a.box("kamen",h,b,17.6,_,7,1,7),a.cyl("kamen",h,b,18.4,_,2.5,2.2,17,14);for(let y=0;y<7;y++)for(let v of[-1,1]){let g=[...Array(4)].map((T,A)=>{let w=y/7*c*2+v*A*.42;return[b+Math.cos(w)*2.42,19.4+A*5,_+Math.sin(w)*2.42]});for(let T=0;T<3;T++)Gn(a,"kamen","#777a82",g[T],g[T+1],.12,.12,3)}for(let y=0;y<3;y++)a.cyl("kamen",y%2?u:h,b,35.2+y*.7,_,2.3+y*.35,2.6+y*.35,.7,14);a.cyl("kamen",h,b,37.2,_,2.2,2.1,5.6,12);for(let y=0;y<6;y++){let v=y/6*c*2;a.box("svet","#ffb45e",b+Math.sin(v)*2.05,38.3,_+Math.cos(v)*2.05,.8,2.8,.4,v)}for(let y=0;y<10;y++){let v=y/10*c*2,g=v+c/5;Ji(a,"kamen",u,[b+Math.cos(v)*3.1,37.3,_+Math.sin(v)*3.1],[b+Math.cos(g)*3.1,37.3,_+Math.sin(g)*3.1],1,2,.07)}a.cyl("kamen",u,b,42.8,_,2.4,2.4,.6,12),a.cyl("kamen",d,b,43.4,_,1.3,1.3,3.4,12);for(let y=0;y<6;y++)a.box("kamen",y%2?x:f,b+Math.cos(y*1.047)*1.25,44,_+Math.sin(y*1.047)*1.25,.5,2,.5,-y*1.047);a.lat("kamen","#37a9b6",b,46.8,_,[[1.4,0],[1.75,.7],[1.6,1.6],[.8,2.6],[.05,3.2]],12),a.cyl("zoloto","#ffd27a",b,49.8,_,.14,.05,1.6,5)}});{o(946,-1797,.2966,-.8,-6.5,38,49,16.6),o(946,-1797,.2966,0,0,20,20,24),o(946,-1797,.2966,0,0,15,15,38);for(let c of[-1,1]){let u=-.8+c*15.8,h=-27.4;l(946+u*Math.cos(.2966)+h*Math.sin(.2966),-1797-u*Math.sin(.2966)+h*Math.cos(.2966),3.6,50)}}return r(1716,-1836,-1.125,h=>{let d="#6d7d8b",f="#93a1ab",x="#a3794c",S="#2c3036",p=(y,v,g,T)=>{let A=new ze,w=14;for(let R=0;R<=w;R++){let C=R/w;A[R?"lineTo":"moveTo"](y+(v-y)*C,m(y+(v-y)*C)*g)}for(let R=w;R>=0;R--){let C=R/w;A.lineTo(y+(v-y)*C,-m(y+(v-y)*C)*g)}return A},m=y=>y>10?Math.max(.02,1-Math.pow((y-10)/52,1.9)):y<-25?Math.max(.12,1-Math.pow((-25-y)/38,2.4)*.88):1,M=(y,v,g,T,A,w,R)=>{let C=new tn(p(g,T,A),{depth:R,bevelEnabled:!1});C.rotateX(-Math.PI/2),h.add(y,C,v,0,w,0)};M("kamen",d,-62,62,8.4,-1,6.4),M("most","#3f9a5a",-62,62,8.52,-.2,.9),M("most",x,-62,62,8.1,5.4,.16),M("kamen",d,-8,62,8.4,5.4,2.5),M("most",x,-8,62,8.1,7.9,.16),h.box("kamen",f,-12,5.5,0,62,2.7,8.4),h.box("kamen",f,26,8,0,16,3,9),h.box("kamen",f,30,11,0,8,2.8,11),h.box("kamen","#b9c3c9",30,13.8,0,9,.4,13),h.cyl("kamen",f,34,11,0,2.6,2.6,4.6,14),h.box("kamen",f,-40,5.5,0,12,3.2,7),h.box("kamen","#b9c3c9",-40,8.7,0,8,.4,11);for(let y of[16,2,-12]){h.cyl("kamen",f,y,8,0,2.5,2.3,17,20),h.cyl("kamen","#b9c3c9",y,21.4,0,2.6,2.6,.5,20),h.cyl("most",S,y,25,0,2.4,2.4,2.2,20),h.cyl("kamen",d,y,8,0,3.2,3,2.6,20);for(let v of[-1,1])h.cyl("kamen",f,y+7,8,v*3.2,.55,.55,4,10),h.add("kamen",new Ue(1.1,10,8),f,y+7.3,12.3,v*3.2)}for(let[y,v]of[[24,43],[-31,40]])h.cyl("kamen",f,y,8,0,.6,.28,v-8,10),h.box("kamen",f,y,v*.62,0,.35,.35,14),h.box("kamen",f,y,v*.8,0,.3,.3,9),h.cyl("kamen",f,y,v*.55,0,1.5,1.7,1.6,12);let b=(y,v,g,T)=>{h.cyl("kamen",d,y,v,g,1.7,1.5,1.4,14),h.box("kamen",d,y,v+1,g,2.4,2.2,3,T);let A=new ue(.2,.34,8.4,10);A.rotateZ(-Math.PI/2),A.translate(4.6,0,0),h.add("kamen",A,"#7f8a93",y,v+2.2,g,T,0,.12)};b(45,8,0,0),b(-52,5.5,0,Math.PI);for(let y of[-1,1]){for(let[v,g]of[[36,8],[20,8],[4,8],[-20,5.5],[-34,5.5]])b(v,g,y*6.4,y>0?-.75:.75);for(let v of[10,-2,-16]){h.add("kamen",new Ue(1,12,8),"#f2f2ee",v,11.6,y*6.2,0,0,0,[4.1,.95,1.15]);for(let g of[-2.6,2.6])h.box("kamen",d,v+g,8,y*7,.25,5.4,.25)}for(let v=-50;v<46;v+=5.5){let g=m(v)*8.4;h.box("svet","#ffc777",v,3.4,y*(g+.02),.75,.75,.25)}for(let v=22;v<32;v+=2.5)h.box("svet","#ffc777",v,12,y*5.5,1.3,1.1,.25)}let _=(y,v,g,T,A)=>{let w=Math.hypot(g-y,T-v);h.box("kamen","#69737b",(y+g)/2,(v+T)/2,0,w,.1,.1,0,0,Math.atan2(T-v,g-y));for(let R=1;R<A;R++){let C=R/A,E=y+(g-y)*C,I=v+(T-v)*C;R%3===0?h.add("svet",new Js(.42),"#ffd590",E,I,0):h.box("most",["#d8443a","#f4d35e","#2f62b8","#f4f4ee","#2f9a5a"][R%5],E,I-1,0,1.1,.9,.08)}};for(let y of[-1,1]){for(let g=-47;g<48;g+=5.5)h.add("svet",new ue(.26,.26,.3,8),"#e8a04c",g,1.7,y*(m(g)*8.4+.02),0,Math.PI/2);for(let g=-54;g<50;g+=6){if(g>-14&&g<-2)continue;let T=g<-8?5.5:7.9;Ji(h,"kamen","#aab4bc",[g,T,y*m(g)*8],[g+6,T,y*m(g+6)*8],1.1,3,.05)}let v=y*(m(50)*8.4+.35);h.box("kamen","#23262c",50,3.4,v,.35,3,.3),h.add("kamen",new Pe(1.2,.2,5,10,Math.PI),"#23262c",50,4.6,v,0,0,Math.PI)}_(61,9,24,42.5,16),_(24,42.5,-31,39.5,18),_(-31,39.5,-61,7,14),h.cyl("kamen",f,-61,6,0,.15,.12,7,8),h.box("kamen","#ffffff",-63.6,10,0,5,3,.12);for(let y of[-.54,.54])h.box("kamen","#1d57b8",-63.6,11.3,0,5.6,.5,.2,0,0,y);h.box("zoloto","#ffcf6a",54,5.7,3.2,3,.8,.3,.3)},.2),o(1716,-1836,-1.125,0,0,120,17,10),o(1716,-1836,-1.125,2,0,40,8,27),l(1716+24*.431,-1836+24*.902,1.5,43),l(1716-31*.431,-1836-31*.902,1.5,40),r(-268,290,2.6,c=>{let u="#3f4a40",h="#56614f",d=(p,m,M,b,_,y,v=0,g=0,T=u)=>c.add("kamen",new Ue(1,14,10),T,p,m,M,g,0,v,[b,_,y]),f=(p,m,M,b,_,y,v,g,T=u)=>{let A=ks(b-p,_-m,y-M),w=A.length(),R=new ue(g,v,w,8);R.translate(0,w/2,0),R.applyQuaternion(new qe().setFromUnitVectors(ks(0,1,0),A.normalize())),c.add("kamen",R,T,p,m,M)},x=new ze;x.moveTo(-8.4,0),x.lineTo(-7.2,1.1),x.lineTo(-4.4,2.1),x.lineTo(-1.4,3.3),x.lineTo(1.6,4.5),x.lineTo(4.1,5.1),x.lineTo(5.2,4.7),x.lineTo(4.7,3.4),x.lineTo(4.9,1.6),x.lineTo(5.7,0),x.closePath();let S=new tn(x,{depth:3,bevelEnabled:!0,bevelSize:.55,bevelThickness:.9,bevelSegments:2});S.translate(0,0,-1.5),c.add("kamen",S,"#a89c92"),d(.5,8.1,0,2.25,1.12,1,.62),d(-1,7.1,0,1.25,1.25,1.05,.3),d(2.1,9.2,0,1.1,1.25,.92,.3),f(2.3,9.5,0,3.7,12,0,.85,.5),d(4.25,12.15,0,1.15,.45,.4,-.55),d(3.55,12.75,.2,.12,.4,.12),d(3.55,12.75,-.2,.12,.4,.12);for(let p=0;p<5;p++)d(1.9+p*.38,10.5+p*.52,0,.42,.5,.2,.9,0,"#333d35");for(let p of[-.62,.62])f(-1.3,7,p,-.5,5.4,p*1.1,.62,.36),f(-.5,5.4,p*1.1,-1.7,4.1,p*1.1,.34,.2),f(-1.7,4.1,p*1.1,-1.3,3.1,p*1.1,.22,.26);f(2.6,8.7,.6,4.5,8.9,.75,.45,.28),f(4.5,8.9,.75,4.3,7.2,.75,.25,.2),f(2.6,8.7,-.6,4.7,9.8,-.75,.45,.28),f(4.7,9.8,-.75,5.1,8.2,-.75,.25,.2),f(-2,7.6,0,-3.2,6.9,0,.4,.5,"#333d35"),f(-3.2,6.9,0,-3.5,3.2,0,.5,.22,"#333d35"),f(.6,9.2,0,.35,11.7,0,.78,.72,h),d(.35,11.7,0,.75,.6,.95,0,0,h),d(.45,13,0,.5,.62,.5,0,0,h);for(let p=0;p<7;p++)d(.45+Math.cos(p/7*6.28)*.46,13.45,Math.sin(p/7*6.28)*.46,.2,.22,.2,0,0,h);f(.4,11.8,-.8,3.1,12.4,-1.9,.32,.2,h),d(3.35,12.45,-2,.35,.15,.25,0,0,h),f(.4,11.7,.8,1.9,10.6,.55,.3,.2,h);for(let p of[-1,1])f(.6,9.3,p*.7,1.7,8,p*1.2,.42,.3,h),f(1.7,8,p*1.2,1.1,6.5,p*1.25,.28,.22,h);c.add("kamen",new Vi(1.35,4,10),"#333d35",-.95,9.9,0,0,0,-.62,[1,1,.95]),Pa(c,"\u041F\u0415\u0422\u0420\u0423 \u041F\u0415\u0420\u0412\u041E\u041C\u0423",.6,1.75,2.42,.1,0),Pa(c,"\u0415\u041A\u0410\u0422\u0415\u0420\u0418\u041D\u0410 \u0412\u0422\u041E\u0420\u0410\u042F",.6,1,2.42,.09,0),Pa(c,"PETRO PRIMO",.6,1.75,-2.42,.1,Math.PI),Pa(c,"CATHARINA SECUNDA",.6,1,-2.42,.09,Math.PI),[[-3.4,2.5,.6],[-2.9,3,-.1],[-2.2,3.3,.4],[-1.5,3.5,-.2],[-.9,3.9,.2]].forEach((p,m,M)=>{m&&Gn(c,"kamen","#333d35",M[m-1],p,.2-m*.02,.2-m*.03,6)})}).scale.setScalar(1.9),r(-268,290,2.6,c=>{c.cyl("kamen","#8d8478",0,0,0,17,17,.5,40);for(let u=0;u<28;u++){let h=u/28*6.2832;c.cyl("kamen","#3b3a44",Math.cos(h)*15.6,.5,Math.sin(h)*15.6,.22,.16,1.7,6)}c.add("kamen",new Pe(15.6,.12,5,56),"#3b3a44",0,1.9,0,0,Math.PI/2);for(let u=0;u<4;u++){let h=u*1.5708+.785,d=Math.cos(h)*15.6,f=Math.sin(h)*15.6;c.cyl("kamen","#3b3a44",d,.5,f,.3,.2,6,8),c.add("svet",new Ue(.75,10,8),"#ffcf8a",d,7,f)}}),l(-268,290,13,14),l(-268,290,7,33),n}function ym(i,t,e,n){let r=[],o=(b,_,y,v,g)=>(T,A)=>[y+T*Math.cos(g)+A*Math.sin(g),v-T*Math.sin(g)+A*Math.cos(g)];function l(b,_,y,v,g={}){let T=_[0]-b[0],A=_[1]-b[1],w=Math.hypot(T,A),R=Math.atan2(-A,T),C=new Te,E=new yn,I=(b[0]+_[0])/2,N=(b[1]+_[1])/2,D=g.h||8,k=g.c||"#7d8a96",O=o(0,0,I,N,R);C.position.set(I,0,N),C.rotation.y=R;let U=W=>3.2+(D-3.2)*Math.pow(Math.max(0,1-Math.pow(2*W/w,2)),.8),V=g.raz||0,J=v,it=[];if(V){let W=(w-V)/2/J;for(let st=0;st<J;st++)it.push([-w/2+st*W,-w/2+(st+1)*W]),it.push([V/2+st*W,V/2+(st+1)*W])}else for(let W=0;W<J;W++)it.push([-w/2+W*w/J,-w/2+(W+1)*w/J]);for(let[W,st]of it){let pt=new ze,mt=8;pt.moveTo(W,U(W));for(let ot=1;ot<=mt;ot++){let Lt=W+(st-W)*ot/mt;pt.lineTo(Lt,U(Lt))}for(let ot=mt;ot>=0;ot--){let Lt=ot/mt,Tt=W+(st-W)*Lt,kt=Math.sin(Lt*Math.PI),ee=Math.min(U(W),U(st))-3.4;pt.lineTo(Tt,ee+(U(Tt)-1.3-ee)*Math.pow(kt,.6))}for(let ot of[-y/2,y/2-1.4,-.7]){let Lt=new tn(pt,{depth:1.4,bevelEnabled:!1});E.add("most",Lt,k,0,0,ot)}let at=6;for(let ot=0;ot<at;ot++){let Lt=W+(st-W)*(ot+.5)/at,Tt=W+(st-W)*ot/at,kt=W+(st-W)*(ot+1)/at,ee=Math.atan2(U(kt)-U(Tt),kt-Tt);E.box("most","#43464f",Lt,(U(Tt)+U(kt))/2-.9,0,(kt-Tt)/Math.cos(ee)+.1,1,y,0,0,ee);for(let ct of[-1,1]){let yt=ct*(y/2-.3);E.box("most","#8a8a90",Lt,(U(Tt)+U(kt))/2,yt,kt-Tt+.1,.35,.5,0,0,ee),Ji(E,"most","#3c5a57",[Tt,U(Tt)+.2,yt],[kt,U(kt)+.2,yt],1.15,(kt-Tt)/3,.09)}}for(let ot of[W,st])Math.abs(ot)<w/2-3&&!(V&&Math.abs(Math.abs(ot)-V/2)<1)&&(E.box("most","#a98f86",ot,-2,0,5,Math.min(U(ot)-1.2,8)+1.4,y+4),E.cyl("most","#a98f86",ot,-2,y/2+2,2.5,2.5,6,10),E.cyl("most","#a98f86",ot,-2,-y/2-2,2.5,2.5,6,10));for(let ot=W+6;ot<st;ot+=13)for(let Lt of[-1,1]){let[Tt,kt]=O(ot,Lt*(y/2-.8));E.box("most","#2f3a40",ot,U(ot),Lt*(y/2-.8),.22,6,.22),r.push(Tt,U(ot)+6.3,kt)}if(g.girl)for(let ot=0;ot<=1;ot+=.045)for(let Lt of[-1,1]){let Tt=W+(st-W)*ot,kt=Math.min(U(W),U(st))-3.4,[ee,ct]=O(Tt,Lt*(y/2+.2));C.userData.gir=C.userData.gir||[],C.userData.gir.push(ee,kt+(U(Tt)-1.3-kt)*Math.pow(Math.sin(ot*Math.PI),.6),ct)}}let dt=V?[[-w/2,-V/2],[V/2,w/2]]:[[-w/2,w/2]];for(let[W,st]of dt){let pt=Math.ceil((st-W)/25);for(let mt=0;mt<pt;mt++){let at=W+(st-W)*mt/pt,ot=W+(st-W)*(mt+1)/pt,Lt=(at+ot)/2,[Tt,kt]=O(Lt,0);e.push({x:Tt,z:kt,ry:R,w:(ot-at)/2+.5,d:y/2+.5,y0:U(Lt)-2.6,y1:U(Lt)+1.4})}}if(V)for(let W of[-1,1]){let st=W*(V/2+5),pt=U(st);E.box("most","#b59c92",st,-2,0,12,pt+.6,y+7);for(let ot of[-1,1])E.box("most","#d9c3b0",st,pt-1.4,ot*(y/2+1.5),8,5,5),E.box("most","#56726c",st,pt+3.6,ot*(y/2+1.5),9,1,6),E.box("svet","#ffb45e",st,pt+.4,ot*(y/2+4.05),3,1.8,.2);let[mt,at]=O(st,0);e.push({x:mt,z:at,ry:R,w:7,d:y/2+5,y0:-5,y1:pt+1.4});for(let ot of[-1,1]){let[Lt,Tt]=O(st,ot*(y/2+1.5));e.push({x:Lt,z:Tt,ry:R,w:5,d:3.5,y0:0,y1:pt+5})}}else for(let[W]of it)if(W>-w/2+3){let[st,pt]=O(W,0);e.push({x:st,z:pt,ry:R,w:3,d:y/2+4,y0:-5,y1:U(W)-1})}return E.mesh(t,C),i.add(C),{g:C,P:O,yt:U,Ln:w,ry:R,cx:I,cz:N}}let a=l([-19,-338],[136,-143],28,2,{h:9.5,raz:62,c:"#6f8794",girl:1}),c=[],u=(b,_,y)=>{let v=y/2-1;for(let g of[-1,1]){let T=new Te,A=new yn;T.position.set(g*y/2,b.yt(y/2)-.6,0);let w=R=>-g*R;for(let R=0;R<10;R++){let C=(R+.5)*v/10,E=3.4-2.2*(C/v);A.box("most","#3f434d",w(C),-.4,0,v/10+.02,.8,_),A.box("most","#7d95a2",w(C),-E-.2,0,.6,E,_-1);for(let I of[-_/2+.7,-_/6,_/6,_/2-.7])A.box("most","#7d95a2",w(C),-E-.2,I,v/10+.02,E,1);for(let I of[-1,1]){let N=w(C-v/20),D=w(C+v/20),k=I*(_/2-.3),O=I*(_/2+.05),U=3.4-2.2*((C+v/20)/v),V=3.4-2.2*((C-v/20)/v);Ji(A,"most","#3c5a57",[N,.4,k],[D,.4,k],1.15,v/30,.09),Gn(A,"most","#9fb4c0",[N,-V-.1,O],[D,-.3,O],.13,.13,4),Gn(A,"most","#9fb4c0",[N,-.3,O],[D,-U-.1,O],.13,.13,4)}}for(let R=1;R<v;R+=1.5)for(let C of[-_/2-.1,_/2+.1])A.box("svet","#ffc266",w(R),-3.4+2.2*(R/v)-.3,C,.5,.35,.35);for(let R=0;R<5;R++)for(let C of[-1,1])A.box("most","#2f3a40",w(4+R*6),.4,C*(_/2-.8),.22,5.6,.22),A.box("svet","#ffd08a",w(4+R*6),6,C*(_/2-.8),.9,.7,.9);for(let R=-_/2+1;R<_/2;R+=1.6)A.box("svet","#ff5a4a",w(v-.1),-.6,R,.25,.3,.5);A.mesh(t,T),T.traverse(R=>{R.castShadow=!1}),b.g.add(T),c.push({dv:b,L:v,rz:y,piv:T,s:g,box:[0,1,2,3,4].map(R=>{let C={x:0,z:0,ry:b.ry,w:4,d:_/2+1,y0:0,y1:0};return e.push(C),C})})}};u(a,28,62),a.ugol=-1,a.set=b=>{if(!(Math.abs(b-a.ugol)<1e-4)){a.ugol=b;for(let _ of c)_.piv.rotation.z=-_.s*b,_.box.forEach((y,v)=>{let g=3+v*_.L/5,T=_.rz/2-Math.cos(b)*g,A=_.dv.yt(_.rz/2)+Math.sin(b)*g,[w,R]=_.dv.P(_.s*T,0);y.x=w,y.z=R,y.w=3.2*Math.cos(b)+1.6,y.y0=A-3*Math.sin(b)-2.6,y.y1=A+3*Math.sin(b)+1.4})}};let h=55775,d=111400,f=(b,_)=>[(_-30.307)*h,-(b-59.939)*d];u(l(f(59.9335,30.2908),f(59.9361,30.2884),30,3,{h:9,c:"#7c8b98",girl:1,raz:50}),30,50),u(l(f(59.9465,30.3295),f(59.951,30.3256),24,4,{h:10,c:"#5d6f86",girl:1,raz:54}),24,54),l(f(59.9473,30.3034),f(59.9452,30.3031),26,5,{h:7.5,c:"#8a4a40"}),l(f(59.9481,30.2845),f(59.9497,30.2868),28,6,{h:8,c:"#7c8b98"}),u(l(f(59.9501,30.3491),f(59.9535,30.35),30,3,{h:9,c:"#7c8b98",raz:50}),30,50),a.ugol=-1;let x=[[f(59.9421,30.3066),f(59.9403,30.3095)],[f(59.9335,30.2908),f(59.9361,30.2884)],[f(59.9465,30.3295),f(59.951,30.3256)],[f(59.9473,30.3034),f(59.9452,30.3031)],[f(59.9481,30.2845),f(59.9497,30.2868)],[f(59.9501,30.3491),f(59.9535,30.35)]],S=(b,[_,y])=>{let v=y[0]-_[0],g=y[1]-_[1],T=Math.max(0,Math.min(1,((b[0]-_[0])*v+(b[1]-_[1])*g)/(v*v+g*g)));return Math.hypot(b[0]-_[0]-v*T,b[1]-_[1]-g*T)},p=new yn,m=new Te;for(let b of n.roads){if(!b[1])continue;let _=je(b[2]);for(let y=1;y<_.length;y++){let v=_[y-1],g=_[y],T=Math.hypot(g[0]-v[0],g[1]-v[1]),A=[(v[0]+g[0])/2,(v[1]+g[1])/2];if(T<4||x.some(I=>S(A,I)<42))continue;let w=Math.atan2(v[1]-g[1],g[0]-v[0]),R=b[0]+3,C=Math.hypot(...A)<2e3;p.box("most","#4a4c55",A[0],2.7,A[1],T+2,.6,R,w);let E=[-(g[1]-v[1])/T*R/2,(g[0]-v[0])/T*R/2];for(let I of[-1,1])if(p.box("most","#b59c92",A[0]+E[0]*I,2.2,A[1]+E[1]*I,T+2,2.1,.5,w),C&&T<90)for(let N of[-.42,.42]){let D=A[0]+E[0]*I+(g[0]-v[0])*N,k=A[1]+E[1]*I+(g[1]-v[1])*N;p.box("most","#2f3a40",D,4,k,.3,3.4,.3),r.push(D,7.6,k)}e.push({x:A[0],z:A[1],ry:w,w:T/2+1,d:R/2+.5,y0:1.6,y1:4.6})}}p.mesh(t,m),i.add(m);let M=[];return i.traverse(b=>b.userData.gir&&M.push(...b.userData.gir)),{dv:a,lamp:r,gir:M}}var Ia,ks,yn,vm,fs,ar,ff,xh=Be(()=>{en();Kr();ni();Us();xm();gh();Ia=i=>new Ut(i),ks=(i,t,e)=>new B(i,t,e),yn=class{constructor(){this.k={}}add(t,e,n,s=0,r=0,o=0,l=0,a=0,c=0,u=1){if(e=e.clone(),!e.index){let S=e.attributes.position.count;e.setIndex([...Array(S).keys()])}e.deleteAttribute("uv");let h=new de().compose(ks(s,r,o),new qe().setFromEuler(new cn(a,l,c,"YXZ")),Array.isArray(u)?ks(...u):ks(u,u,u));e.applyMatrix4(h);let d=e.attributes.position.count,f=new Float32Array(d*3),x=Ia(n);for(let S=0;S<d;S++)f.set([x.r,x.g,x.b],S*3);return e.setAttribute("color",new mn(f,3)),(this.k[t]=this.k[t]||[]).push(e),this}box(t,e,n,s,r,o,l,a,c=0,u=0,h=0){return this.add(t,new Pn(o,l,a),e,n,s+l/2,r,c,u,h)}cyl(t,e,n,s,r,o,l,a,c=24){return this.add(t,new ue(l,o,a,c),e,n,s+a/2,r)}lat(t,e,n,s,r,o,l=32){return this.add(t,new ls(o.map(a=>new ht(a[0],a[1])),l),e,n,s,r)}kol(t,e,n,s,r,o,l,a=10){return this.cyl(t,e,n,s,r,o,o*.86,l,a),this.box(t,e,n,s+l-.5,r,o*2.5,.7,o*2.5),this.box(t,e,n,s,r,o*2.5,.5,o*2.5)}front(t,e,n,s,r,o,l,a,c=0){let u=new ze([new ht(-o/2,0),new ht(o/2,0),new ht(0,l)]),h=new tn(u,{depth:a,bevelEnabled:!1});return h.translate(0,0,-a/2),this.add(t,h,e,n,s,r,c)}mesh(t,e){for(let n in this.k){let s=new Xt(di(this.k[n]),t[n]);s.castShadow=s.receiveShadow=!0,e.add(s)}return this.k={},e}},vm="varying vec3 vNw;";fs=(i,t,e,n,s=1)=>{i.box("zoloto","#ffd070",t,e,n,.45*s,5*s,.45*s),i.box("zoloto","#ffd070",t,e+3*s,n,2.6*s,.45*s,.45*s)},ar=(i,t,e=12)=>[...Array(e+1)].map((n,s)=>{let r=s/e*Math.PI/2;return[Math.max(.01,i*Math.cos(r)),t*Math.sin(r)]}),ff=(i,t)=>[[.82,0],[1,.14],[1.06,.28],[.98,.42],[.74,.56],[.44,.68],[.2,.8],[.07,.92],[.01,1]].map(e=>[e[0]*i,e[1]*t])});function bm(i,t,e,n,s,r,o){let l=o.slab,a=[],c=new de,u=new qe,h=new cn,d=new B,f=new B,x=(b,_)=>{let y=e.h(b,_);return y>=2.9&&y<4.7},S=(b,_,y,v,g,T)=>{let A=new jn(b,_,y);A.frustumCulled=!1,A.count=0,A.instanceMatrix.setUsage(va),i.add(A);let w={im:A,set:(R,C)=>{A.count=g.okolo(R,C,v,y,(E,I)=>{T(E),A.setMatrixAt(I,c)}),A.instanceMatrix.needsUpdate=!0}};return a.push(w),w},p=(b,_,y,v,g=1,T=g,A=g)=>c.compose(d.set(b,_,y),u.setFromEuler(h.set(0,v,0)),f.set(g,T,A)),m=xe(new In({vertexColors:!0}),{key:"mel",vp:ao,v:"vN_=normal;",fp:ao,col:Mm,em:py});{let b=new yn,_="#1d2422";b.cyl("a",_,0,0,0,.34,.2,1.1,6),b.cyl("a",_,0,1.1,0,.12,.08,6.5,5),b.box("a",_,0,6.7,0,1.5,.09,.09),b.cyl("s","#ffc27a",0,7.7,0,.22,.42,1.05,6),b.cyl("a",_,0,8.75,0,.5,.06,.5,6);let y=new lr;for(let v=0;v<n.fon.length;v+=2)x(n.fon[v],n.fon[v+1])&&y.add(n.fon[v],n.fon[v+1]);S(La(b),m,l?420:900,l?300:460,y,v=>p(v[0],3,v[1],v[0]))}{let b=new yn;b.box("a","#d8cdb8",0,-.7,0,2,2.1,.12),b.box("s","#9c6a34",0,-.35,.05,1.15,1.25,.08),b.box("a","#d8cdb8",0,-.35,.09,.09,1.25,.06),b.box("a","#d8cdb8",0,.35,.09,1.15,.08,.06);let _=new ze([new ht(-1.25,0),new ht(1.25,0),new ht(0,.85)]),y=new tn(_,{depth:2.7,bevelEnabled:!1});b.add("a",y,"#4e5a5c",0,1.35,-2.5),b.box("a","#b9ad9a",-.96,-.7,-1.3,.1,2.1,2.5),b.box("a","#b9ad9a",.96,-.7,-1.3,.1,2.1,2.5);let v=new lr;for(let g of n.sluh)v.add(g[0],g[2],g[1],g[3]);S(La(b),m,l?420:1e3,l?330:560,v,g=>p(g[0],g[2],g[1],g[3]))}{let b=new lr;for(let _ of n.trub)b.add(_[0],_[2],_[1]+.6,_[3],_[4]);S(n.OGOL(),n.tm,l?500:1200,l?300:520,b,_=>p(_[0],_[2],_[1],_[3],_[4],_[4],1))}{let b=new yn;b.cyl("a","#ffffff",0,.62,0,.34,.2,.92,6),b.cyl("a","#20232c",-.1,0,0,.09,.09,.7,4),b.cyl("a","#20232c",.1,0,0,.09,.09,.7,4),b.add("a",new fi(.17,0),"#d9a98a",0,1.72,0),b.cyl("a","#40404a",0,1.76,0,.19,.1,.2,6);let y=xe(new In({vertexColors:!0}),{key:"lyud",vp:ao+"varying float vH_;",fp:ao+"varying float vH_;",v:"vN_=normal;{vec3 o=instanceMatrix[3].xyz;vH_=fract(dot(o.xz,vec2(.371,.713)));float t=uT*(.028+.03*vH_)+vH_*9.,f=fract(t),z=(1.-abs(f*2.-1.))*instanceMatrix[1].y*15.-7.5;float id=step(.3,fract(vH_*13.));if(f>.5)transformed.xz=-transformed.xz;transformed.y+=abs(sin(uT*6.+vH_*20.))*.05*id;if(position.y<.65)transformed.z+=sign(position.x)*sin(uT*6.+vH_*20.)*.2*id;transformed.z+=z*id;}",col:"if(min(vColor.r,min(vColor.g,vColor.b))>.97){float h=fract(vH_*37.);diffuseColor.rgb=h<.2?vec3(.42,.06,.07):h<.38?vec3(.05,.11,.26):h<.55?vec3(.35,.22,.1):h<.7?vec3(.06,.2,.15):h<.85?vec3(.55,.5,.44):vec3(.07,.07,.09);}",em:"totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.62,.32)*karta(vW.xz).r*uNoch*1.4;"}),v=new lr,g=[[560,40,110,170],[420,-60,60,60],[-60,440,60,70],[-60,640,45,60],[930,470,60,50],[1230,-60,25,40],[-265,260,45,45],[-20,-455,55,40],[-110,-560,50,60],[90,250,90,60],[520,-1180,45,50],[1660,-1800,40,70],[1190,560,60,30],[640,620,60,30]];for(let[T,A,w,R]of g)for(let C=0;C<w*3;C++){let E=We()*6.283,I=Math.sqrt(We())*R*1.25,N=T+Math.cos(E)*I,D=A+Math.sin(E)*I;x(N,D)&&v.add(N,D,E,.9+We()*.25)}for(let T=0;T<n.trot.length;T+=3)We()<.55&&x(n.trot[T],n.trot[T+1])&&v.add(n.trot[T],n.trot[T+1],n.trot[T+2],.9+We()*.25);S(La(b),y,l?320:800,l?230:380,v,T=>p(T[0],3.02,T[1],T[2],T[3]))}{let b=new yn;b.box("a","#ffffff",0,.35,0,1.8,.62,4.3),b.box("a","#10151f",0,.97,-.15,1.6,.52,2.3),b.box("a","#ffffff",0,1.47,-.15,1.5,.08,2),b.box("a","#0b0b0d",0,.1,0,1.86,.42,3),b.box("s","#ffe6b8",-.6,.6,2.13,.36,.2,.08),b.box("s","#ffe6b8",.6,.6,2.13,.36,.2,.08),b.box("s","#ff1808",-.6,.65,-2.13,.36,.16,.08),b.box("s","#ff1808",.6,.65,-2.13,.36,.16,.08);let _=La(b),y=new js;y.index=_.index;for(let C in _.attributes)y.setAttribute(C,_.attributes[C]);let v=l?130:320,g=new rs(new Float32Array(v*4),4),T=new rs(new Float32Array(v*2),2);y.setAttribute("aA",g),y.setAttribute("aB",T);let A=xe(new In({vertexColors:!0}),{key:"mash",vp:ao+"attribute vec4 aA;attribute vec2 aB;varying float vH_;",fp:ao+"varying float vH_;",v:"{vN_=normal;vec2 d=aA.zw-aA.xy;float l=length(d);d/=l;float t=fract(aB.x+uT*(8.+4.*aB.x)/l),k=smoothstep(0.,.04,t)*smoothstep(1.,.96,t);vH_=aB.x;vec2 n=vec2(-d.y,d.x);vec3 p=position*k;transformed.xz=aA.xy+d*t*l+n*aB.y-n*p.x+d*p.z;transformed.y=3.03+p.y;vec3 N=normal;N.xz=-n*normal.x+d*normal.z;vNormal=normalize(normalMatrix*N);}",col:"if(min(vColor.r,min(vColor.g,vColor.b))>.97&&vColor.r<1.1){float h=fract(vH_*91.7);diffuseColor.rgb=h<.25?vec3(.7):h<.45?vec3(.03):h<.6?vec3(.25,.27,.3):h<.74?vec3(.4,.03,.03):h<.87?vec3(.03,.1,.3):vec3(.85,.55,.05);}"+Mm.replace(".9)",".35)"),em:"if(vColor.r>1.15)totalEmissiveRadiance+=vColor.rgb*(.15+.5*uNoch);else totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.62,.32)*karta(vW.xz).r*uNoch*1.3;"}),w=new Xt(y,A);w.frustumCulled=!1,i.add(w);let R=new lr(200);for(let[C,E,I,N]of n.mash){let D=Math.hypot(E[0]-C[0],E[1]-C[1]);R.add((C[0]+E[0])/2,(C[1]+E[1])/2,C,E,I,N)}a.push({im:w,set:(C,E)=>{y.instanceCount=R.okolo(C,E,l?420:800,v,(I,N)=>{g.setXYZW(N,I[2][0],I[2][1],I[3][0],I[3][1]),T.setXY(N,I[4],I[5])}),g.needsUpdate=T.needsUpdate=!0}})}{let b=[],_=[],y=[],v=[];for(let C of[...n.dorogi].sort((E,I)=>E[0]-I[0])){if(C[1])continue;let E=je(C[2]),I=C[0]/2;if(!E.some(U=>Math.abs(U[0])<1900&&Math.abs(U[1])<1900))continue;let N=0,D=E.length,k=[0];for(let U=1;U<D;U++)k.push(N+=Math.hypot(E[U][0]-E[U-1][0],E[U][1]-E[U-1][1]));if(N<6)continue;let O=b.length/3;for(let U=0;U<D;U++){let V=E[Math.max(0,U-1)],J=E[Math.min(D-1,U+1)],it=Math.hypot(J[0]-V[0],J[1]-V[1])||1,dt=-(J[1]-V[1])/it,W=(J[0]-V[0])/it;for(let st of[-1,1])b.push(E[U][0]+dt*I*st,3.04+I*.002,E[U][1]+W*I*st),_.push(I*st,k[U]),y.push(I,N);U&&v.push(O+U*2-2,O+U*2-1,O+U*2,O+U*2,O+U*2-1,O+U*2+1)}}let T=new pe,A=(C,E,I)=>T.setAttribute(C,new zt(E,I));A("position",b,3),A("aU",_,2),A("aW",y,2),A("normal",b.map((C,E)=>E%3===1?1:0),3),T.setIndex(v);let w=xe(new In({color:"#2b2c33",transparent:!0,depthWrite:!1,side:Ne,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),{key:"dor",vp:"attribute vec2 aU,aW;varying vec2 vU,vR;",v:"vU=aU;vR=aW;",fp:"varying vec2 vU,vR;",col:`float d=distance(vW,cameraPosition),vid=smoothstep(850.,420.,d);if(vid<.01)discard;float x=abs(vU.x),a=fwidth(vU.x)+.01,ay=fwidth(vU.y)+.01,kr=vR.x-x,kon=min(vU.y,vR.y-vU.y),n=ns(vW.xz*.7)*.5+ns(vW.xz*.09)*.5;diffuseColor.rgb=vec3(.075,.077,.092)*(.75+.55*n);
 float os=step(40.,vR.y)*step(4.6,vR.x)*smoothstep(.09+a,.09,abs(x-.0))*step(9.,kon),pol=step(40.,vR.y)*step(6.,vR.x)*smoothstep(.07+a,.07,abs(x-vR.x*.5))*step(.45,fract(vU.y/7.))*step(12.,kon),ze=step(30.,vR.y)*step(3.4,vR.x)*step(4.,kon)*step(kon,7.6)*step(.5,fract(vU.x*.8))*step(.5,kr);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62,.62,.6),max(ze*.85,max(os,pol)*.7)*smoothstep(500.,120.,d)*(1.-uSneg*.75)*(.7+.3*n));
 float bo=smoothstep(.34+a,.34,kr);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.2,.19,.2),bo*step(5.,kon));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8,.85,.93),uSneg*(.25+.6*smoothstep(1.6,.4,kr))*(.6+.5*n));diffuseColor.a=vid*(vR.x<3.?.75:.95)*smoothstep(0.,.05,kr);
 vec3 svet=(diffuseColor.rgb+.03)*(vec3(1.,.56,.24)*pow(karta(vW.xz).r,1.1)*3.1+vec3(.15,.11,.17))*uNoch;`,em:"totalEmissiveRadiance+=svet;"}),R=new Xt(T,w);R.receiveShadow=!0,R.renderOrder=1,R.frustumCulled=!1,i.add(R),a.push({im:R})}{let b=[],_=[],y=[],v=[],T=[];for(let O of t.land)for(let U of O.map(je))for(let V=0;V<U.length;V++){let J=U[V],it=U[(V+1)%U.length],dt=Math.hypot(it[0]-J[0],it[1]-J[1]);if(dt<.6||Math.abs(J[0])>2300||Math.abs(J[1])>2300)continue;let W=(it[1]-J[1])/dt,st=-(it[0]-J[0])/dt,pt=(J[0]+it[0])/2,mt=(J[1]+it[1])/2;if(!(e.h(pt+W*60,mt+st*60)>2.5||e.h(pt+W*35,mt+st*35)>2.5)){T.push([J,it,dt,W,st]);continue}let ot=-W*.35,Lt=-st*.35,Tt=b.length/3;for(let[kt,ee]of[[J,0],[it,dt]])for(let ct of[0,1])b.push(kt[0]+ot,3.96+ct*1.05,kt[1]+Lt),_.push(ee,ct),y.push(W,0,st);v.push(Tt,Tt+1,Tt+2,Tt+2,Tt+1,Tt+3)}let A=new pe,w=(O,U,V)=>A.setAttribute(O,new zt(U,V));w("position",b,3),w("normal",y,3),w("aU",_,2),A.setIndex(v);let R=xe(new In({color:"#15191b",side:Ne}),{key:"resh",vp:"attribute vec2 aU;varying vec2 vU;",v:"vU=aU;",fp:"varying vec2 vU;",col:`float d=distance(vW,cameraPosition);vec2 a=fwidth(vU)*.6;float s=fract(vU.x/3.2)*3.2,st=abs(s-1.6),r=0.;
 r=max(r,step(1.42,st));r=max(r,step(abs(vU.y-.93),.05+a.y));r=max(r,step(abs(vU.y-.1),.04+a.y));r=max(r,step(abs(vU.y-.7),.022+a.y));vec2 q=vec2(fract(vU.x/.4)*.4-.2,vU.y-.4);r=max(r,step(abs(length(q*vec2(1.,.62))-.17),.022+a.x*.5));r=max(r,step(abs(q.x),.016+a.x*.5));q=vec2(fract(vU.x/.2)*.2-.1,vU.y-.815);r=max(r,step(abs(length(q)-.08),.016+a.x*.4));
 if(d>420.||r<.5||h21(floor(gl_FragCoord.xy))<smoothstep(240.,420.,d))discard;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.75,.55,.2),step(1.42,st)*step(.86,vU.y)*.8);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95),uSneg*step(.9,vU.y));`,em:"totalEmissiveRadiance+=(diffuseColor.rgb+.02)*vec3(1.,.6,.3)*karta(vW.xz).r*uNoch;"}),C=new Xt(A,R);C.frustumCulled=!1,i.add(C),a.push({im:C});let E=new yn,I="#a98a84",N=new Te,D=0,k=[];for(let[O,U,V,J,it]of T){if(D+=V,V<26||D<170)continue;let dt=(O[0]+U[0])/2,W=(O[1]+U[1])/2;if(Math.abs(dt)>1900||Math.abs(W)>1900||k.some(ot=>Math.hypot(ot[0]-dt,ot[1]-W)<190)||e.most(dt,5,W,6)||!x(dt-J*3,W-it*3))continue;D=0,k.push([dt,W]);let st=Math.atan2(J,it),pt=Math.cos(st),mt=Math.sin(st),at=(ot,Lt,Tt,kt,ee,ct)=>E.box("kamen",I,dt+ot*pt+Tt*mt,Lt,W-ot*mt+Tt*pt,kt,ee,ct,st);at(0,-.6,2.6,9,1.1,5.2);for(let ot of[-1,1]){for(let Lt=0;Lt<7;Lt++)at(ot*(5.1+Lt*1.1),-.6,1.5,1.15,1.55+Lt*.45,3);at(ot*4.2,.5,4.8,.8,1,.8),E.add("kamen",new fi(.55,1),I,dt+ot*4.2*pt+4.8*mt,2,W-ot*4.2*mt+4.8*pt)}at(0,.5,.25,8.5,3.6,.5);for(let ot of[-1,1])at(ot*13,-.6,1.5,.5,5.2,3)}E.mesh(r,N),i.add(N),a.push({im:N})}{let b=[[1539,526],[1561,532],[1612,320],[1655,24],[1649,-34],[1584,-266],[1578,-319],[1427,-753],[1399,-770],[1299,-754],[1255,-834],[1036,-1351],[941,-1580]],_=[0];for(let C=1;C<b.length;C++)_.push(_[C-1]+Math.hypot(b[C][0]-b[C-1][0],b[C][1]-b[C-1][1]));let y=_[_.length-1],v=(C,E,I)=>{C=Math.min(y-.1,Math.max(.1,C));let N=1;for(;_[N]<C;)N++;let D=b[N-1],k=b[N],O=(C-_[N-1])/(_[N]-_[N-1]),U=(k[0]-D[0])/(_[N]-_[N-1]),V=(k[1]-D[1])/(_[N]-_[N-1]);I[0]=D[0]+U*O*(_[N]-_[N-1])-V*1.9*E,I[2]=D[1]+V*O*(_[N]-_[N-1])+U*1.9*E;let J=3;for(let it=22;it>3;it-=.25){let dt=e.most(I[0],it,I[2],0);if(dt&&dt.y1<20){J=dt.y1;break}}return I[1]=J,I},g=C=>{let E=new yn,I="#d8403a",N="#efe2c4";E.box("a","#23262c",0,.2,0,2.2,.5,12.6),E.box("a",I,0,.65,0,2.6,1.05,13.6),E.box("a",N,0,1.7,0,2.6,.18,13.6),E.box("s","#c08a48",0,1.88,0,2.52,.95,13.3);for(let D=0;D<8;D++)E.box("a",N,0,1.88,-6.7+D*1.914,2.64,.95,.26);E.box("a",N,0,2.83,0,2.66,.3,13.6),E.box("a","#7f8a8c",0,3.13,0,2.2,.24,12.8);for(let D of[-1,1])E.box("s",D>0?"#ffe2b0":"#ff2010",-.8,.95,D*6.82,.32,.26,.08),E.box("s",D>0?"#ffe2b0":"#ff2010",.8,.95,D*6.82,.32,.26,.08);return C&&(E.box("a","#33383d",0,3.4,-1,.1,1.5,.1,0,.6),E.box("a","#33383d",0,3.4,-1.9,.1,1.5,.1,0,-.6),E.box("a","#33383d",0,4.65,-1.4,1.9,.08,.2)),La(E)},T=[g(!0),g(!1)],A=[];for(let C of[1,-1])for(let E=0;E<2;E++){let I=new Xt(T[E],m);I.castShadow=!1,i.add(I),A.push({m:I,s:C,j:E})}let w=[0,0,0],R=[0,0,0];a.push({im:null,hod:(C,E,I)=>{for(let N of A){let D=(C*9.5+(N.s>0?y*.42:y*.75))%(y+260),O=(N.s>0?D-60:y-D+60)-N.s*N.j*14.4;v(O+5*N.s,N.s,w),v(O-5*N.s,N.s,R),N.m.visible=O>8&&O<y-8&&Math.hypot(w[0]-E,w[2]-I)<1500,N.m.position.set((w[0]+R[0])/2,(w[1]+R[1])/2+.05,(w[2]+R[2])/2),N.m.rotation.set(Math.atan2(R[1]-w[1],Math.hypot(w[0]-R[0],w[2]-R[2])),Math.atan2(w[0]-R[0],w[2]-R[2]),0,"YXZ")}}}),a.tram=v,a.DL=y}let M=!0;return{obj:a.map(b=>b.im).filter(Boolean),set(b,_){if(M)for(let y of a)y.set&&y.set(b,_)},hod(b,_,y){for(let v of a)v.hod&&v.hod(b,_,y)},pryat(){M=!1;for(let b of a)b.set&&(b.im.visible=!1)}}}var La,py,Mm,ao,lr,Sm=Be(()=>{en();Kr();ni();xh();Us();La=i=>{let t=[];for(let e in i.k){let n=di(i.k[e]);if(e==="s"){let s=n.attributes.color;for(let r=0;r<s.count*3;r++)s.array[r]*=4}t.push(n)}return i.k={},di(t)},py="totalEmissiveRadiance+=step(1.15,vColor.r)*vColor.rgb*(.12+.5*uNoch);",Mm="diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.96,1.),uSneg*smoothstep(.5,.8,vN_.y)*.9);",ao="varying vec3 vN_;",lr=class{constructor(t=100){this.sh=t,this.m=new Map}add(t,e,...n){let s=Math.floor(t/this.sh)+"_"+Math.floor(e/this.sh),r=this.m.get(s);r||this.m.set(s,r=[]),r.push([t,e,...n])}okolo(t,e,n,s,r){let o=Math.ceil(n/this.sh),l=Math.floor(t/this.sh),a=Math.floor(e/this.sh),c=[];for(let h=-o;h<=o;h++)for(let d=-o;d<=o;d++){let f=this.m.get(l+h+"_"+(a+d));if(f){let x=Math.hypot((l+h+.5)*this.sh-t,(a+d+.5)*this.sh-e);x<n+this.sh*.5&&c.push([x,f])}}c.sort((h,d)=>h[0]-d[0]);let u=0;for(let[,h]of c)for(let d of h){if(u>=s)return u;r(d,u++)}return u}}});var Na,Tm=Be(()=>{en();Na=class i extends Xt{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=e.color!==void 0?new Ut(e.color):new Ut(8355711),r=e.textureWidth||512,o=e.textureHeight||512,l=e.clipBias||0,a=e.shader||i.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,u=new Jn,h=new B,d=new B,f=new B,x=new de,S=new B(0,0,-1),p=new Ve,m=new B,M=new B,b=new Ve,_=new de,y=new an(r,o,{samples:c,type:fn}),v=new Fe({name:a.name!==void 0?a.name:"unspecified",uniforms:Ci.clone(a.uniforms),fragmentShader:a.fragmentShader,vertexShader:a.vertexShader});v.uniforms.tDiffuse.value=y.texture,v.uniforms.color.value=s,v.uniforms.textureMatrix.value=_,this.material=v,this.onBeforeRender=function(g,T,A){let w=this.getReflectionCamera(A);if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(A.matrixWorld),x.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(x),m.subVectors(d,f),m.dot(h)>0===!0&&this.forceUpdate===!1)return;m.reflect(h).negate(),m.add(d),x.extractRotation(A.matrixWorld),S.set(0,0,-1),S.applyMatrix4(x),S.add(f),M.subVectors(d,S),M.reflect(h).negate(),M.add(d),w.position.copy(m),w.up.set(0,1,0),w.up.applyMatrix4(x),w.up.reflect(h),w.lookAt(M),w.far=A.far,w.updateMatrixWorld(),w.projectionMatrix.copy(A.projectionMatrix),w.projectionMatrix.elements[8]*=-1,w.projectionMatrix.elements[12]*=-1,_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(w.projectionMatrix),_.multiply(w.matrixWorldInverse),_.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,d),u.applyMatrix4(w.matrixWorldInverse),p.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let C=w.projectionMatrix;w.isOrthographicCamera?(b.x=(Math.sign(p.x)+C.elements[8])/C.elements[0],b.y=(Math.sign(p.y)+C.elements[9])/C.elements[5],b.z=-A.far,b.w=1):(b.x=(Math.sign(p.x)+C.elements[8])/C.elements[0],b.y=(Math.sign(p.y)+C.elements[9])/C.elements[5],b.z=-1,b.w=(1+C.elements[10])/C.elements[14]),p.multiplyScalar(2/p.dot(b)),C.elements[2]=p.x,C.elements[6]=p.y,w.isOrthographicCamera?(C.elements[10]=p.z-l,C.elements[14]=p.w-1):(C.elements[10]=p.z+1-l,C.elements[14]=p.w),n.visible=!1;let E=g.getRenderTarget(),I=g.xr.enabled,N=g.shadowMap.autoUpdate;g.xr.enabled=!1,g.shadowMap.autoUpdate=!1,g.setRenderTarget(y),g.state.buffers.depth.setMask(!0),g.autoClear===!1&&g.clear(),g.render(T,w),g.xr.enabled=I,g.shadowMap.autoUpdate=N,g.setRenderTarget(E);let D=A.viewport;D!==void 0&&g.state.viewport(D),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return y},this.dispose=()=>{super.dispose(),y.dispose(),n.material.dispose()},this.getReflectionCamera=function(g){let T=this._reflectionCameras.get(g);return T===void 0&&(T=g.clone(),this._reflectionCameras.set(g,T)),T}}};Na.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`}});function Am(){let i=new Xt(new Ue(6e3,48,32),new Fe({uniforms:se,side:wn,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}",fragmentShader:my}));return i.frustumCulled=!1,i.renderOrder=-10,i}function Em(i,t){let e={name:"Voda",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:"uniform mat4 textureMatrix;varying vec4 vU;varying vec3 vW;void main(){vU=textureMatrix*vec4(position,1.);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:Is+Ls+`uniform sampler2D tDiffuse;uniform vec3 uSolC,uVodC,uNebo;uniform float uLed;varying vec4 vU;varying vec3 vW;
 float vl(vec2 p){float t=uT;return ns(p*.09+vec2(t*.16,t*.09))*1.6+ns(p*.31+vec2(-t*.34,t*.25))*.62+ns(p*.95+vec2(t*.7,-t*.55))*.24;}
 vec2 vor(vec2 p){vec2 i=floor(p),f=fract(p);float a=9.,b=9.,id=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y);vec2 o=vec2(h21(i+g),h21(i+g+41.));float d=length(g+o-f);if(d<a){b=a;a=d;id=h21(i+g+7.);}else if(d<b)b=d;}return vec2(b-a,id);}
 void main(){vec3 e=cameraPosition-vW;float L=length(e);e/=L;float far=1./(1.+L*L/90000.);vec2 p=vW.xz;float E=.25+L*.004;float h=vl(p);vec2 g=vec2(vl(p+vec2(E,0.))-h,vl(p+vec2(0.,E))-h)/E;g*=(1.-uLed*.9)*mix(.35,1.,far);
 vec3 n=normalize(vec3(-g.x*.42,1.,-g.y*.42));vec2 uv=vU.xy/vU.w;vec2 b=vec2(n.x,n.z)*.05*(.4+.6*far);
 float jj=h21(gl_FragCoord.xy)-.5;float st=(.010+.030*(1.-e.y))*(1.-uLed*.6);vec3 r=vec3(0.);float ws=0.;for(int i=0;i<TAPS;i++){float k=(float(i)+.5+jj*.9)/float(TAPS)*2.-1.;float w=1.-.55*abs(k);vec2 o=uv+b+vec2(sin(k*5.+h*6.)*.0025,k*st);r+=texture2D(tDiffuse,clamp(o,.002,.998)).rgb*w;ws+=w;}r/=ws;
 float cs=max(dot(e,n),0.);float F=.07+.93*pow(1.-cs,4.);F=clamp(F+.16*uNoch,0.,1.);vec3 c=mix(uVodC*(.8+.5*h*.4),r*mix(vec3(1.),vec3(.86,.93,1.1),.6),F);
 vec3 H=normalize(e+uSol);c+=uSolC*pow(max(dot(n,H),0.),220.)*1.6*(1.-uLed);c+=uNebo*.10*(h-1.2)*far*(1.-uLed);
 if(uLed>.01){vec2 q=p*.028+vec2(ns(p*.05),ns(p*.05+9.))*.7;vec2 v=vor(q);float aa=fwidth(v.x)+.006;float cr=smoothstep(.05+aa,.02,v.x);vec2 v2=vor(q*3.7+3.);float cr2=smoothstep(.03+aa*3.,.0,v2.x)*far;float sn=smoothstep(.30,.62,fbm(p*.035)+v.y*.35-.12);
  vec3 ice=mix(vec3(.30,.55,.68),vec3(.52,.74,.84),fbm(p*.2));ice=mix(ice,r,.18+.5*F);vec3 snow=vec3(.86,.92,1.)*(.86+.2*ns(p*.35));vec3 i=mix(ice,snow,sn);i=mix(i,vec3(.75,.88,.95),cr2*.45*(1.-sn));float pol=smoothstep(.60,.66,fbm(p*.006+4.));vec3 w=mix(vec3(.03,.13,.22),r,.25+.6*F);i=mix(i,w,max(cr*.85,pol*smoothstep(.12,.3,v.x*0.+v.y)));c=mix(c,i,uLed);}
 gl_FragColor=vec4(tuman(c,vW),1.);}`.replaceAll("TAPS",i.tap)},n=new Na(new Fn(52e3,52e3),{textureWidth:i.otr,textureHeight:i.otr,clipBias:.02,multisample:i.ms,shader:e});n.rotation.x=-Math.PI/2;let s=n.material.uniforms;for(let l in se)s[l]=se[l];let r=n.onBeforeRender,o=0;return n.onBeforeRender=function(l,a,c){if(i.cherez&&o++%2)return;let u=t.map(h=>h.visible);t.forEach(h=>h.visible=!1),r.call(n,l,a,c),t.forEach((h,d)=>h.visible=u[d])},n}var Oe,df,ds,wm,my,Cm=Be(()=>{en();Tm();ni();Oe=i=>new Ut(i),df=(i,t,e)=>new B(i,t,e).normalize();Object.assign(se,{uSiy:{value:0},uRad:{value:0},uZv:{value:1},uObl:{value:Oe("#fff")},uDisk:{value:1},uLed:{value:0},uVodC:{value:Oe("#000")}});ds={noch:{noch:1,okna:.42,sneg:0,flud:1,tum:[16e-5,.0011,26],tumC:Oe("#20255c"),tumS:Oe("#4a4c96"),sol:df(.62,.36,-.7),solC:Oe("#8fa6ff"),li:.75,nebo:Oe("#060a2c"),gor:Oe("#2b2a72"),obl:Oe("#39408c"),zem:Oe("#1a1730"),hs:Oe("#4a58c0"),hz:Oe("#2a1c3c"),hi:.75,zv:1,disk:1,led:0,vod:Oe("#050a22"),eks:1.12,bl:.55,env:.7,most:1.08,sneg_:0},belaya:{noch:.42,okna:.2,sneg:0,flud:.42,tum:[2e-4,.0014,24],tumC:Oe("#c79fb4"),tumS:Oe("#ffb27a"),sol:df(.55,.13,-.82),solC:Oe("#ffb27c"),li:2.1,nebo:Oe("#4b6fbe"),gor:Oe("#efa99a"),obl:Oe("#ffc3a8"),zem:Oe("#6d5a78"),hs:Oe("#93a4e6"),hz:Oe("#7a5a70"),hi:1.25,zv:.05,disk:.9,led:0,vod:Oe("#2b3f74"),eks:.92,bl:.28,env:.9,most:1.08,sneg_:0},zima:{noch:0,okna:.06,sneg:1,flud:0,tum:[13e-5,6e-4,30],tumC:Oe("#b9d3ee"),tumS:Oe("#fff0d2"),sol:df(.66,.3,.52),solC:Oe("#ffd49a"),li:4.1,nebo:Oe("#2f7fd6"),gor:Oe("#a9d0f2"),obl:Oe("#ffffff"),zem:Oe("#8d9cb8"),hs:Oe("#a9cdfa"),hz:Oe("#a6a9c0"),hi:.8,zv:0,disk:1.4,led:1,vod:Oe("#1c4468"),eks:.84,bl:.16,env:.55,most:0,sneg_:1}},wm=(i,t,e)=>{let n={};for(let s in i){let r=i[s],o=t[s];n[s]=typeof r=="number"?r+(o-r)*e:Array.isArray(r)?r.map((l,a)=>l+(o[a]-l)*e):r.isColor?r.clone().lerp(o,e):r.clone().lerp(o,e).normalize()}return n},my=Is+Ls+`uniform vec3 uSolC,uNebo,uGor,uObl;uniform float uSiy,uRad,uZv,uDisk;varying vec3 vD;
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
gl_FragColor=vec4(c,1.);}`});function Rm(i,t,e,n){let s=document.createElement("canvas");s.width=s.height=oi;let r=s.getContext("2d",{alpha:!1,willReadFrequently:!0}),o=A=>(A+cr)*oi/(2*cr);r.fillStyle="#000",r.fillRect(0,0,oi,oi),r.lineJoin="round";let l=(A,w,R)=>{let C=Math.min(255,Math.round(w*2));r.fillStyle=r.strokeStyle=`rgb(${C},${C},${C})`,r.beginPath();for(let E of A)E.forEach((I,N)=>N?r.lineTo(o(I[0]),o(I[1])):r.moveTo(o(I[0]),o(I[1]))),r.closePath();r.fill("evenodd"),R&&(r.lineWidth=R,r.stroke())};for(let A of i.land)l(A.map(je),4,0);let a=[];for(let A of i.b){let w=A[4].map(je);Math.abs(w[0][0])<cr+100&&Math.abs(w[0][1])<cr+100&&a.push([w,3+A[1]/10+A[2]/10*.62])}for(let A of t)A.p&&a.push([A.p,A.h+3]);for(let A of i.parts){let w=je(A[7]);Math.abs(w[0][0])<cr+100&&Math.abs(w[0][1])<cr+100&&a.push([[w],3+A[1]/10-(A[2]?A[3]/20:0)])}a.sort((A,w)=>A[1]-w[1]);for(let[A,w]of a)l(A,w,3.2);let c=r.getImageData(0,0,oi,oi).data,u=new Uint8Array(oi*oi);for(let A=0;A<oi*oi;A++)u[A]=c[A*4];s.width=1;let h=t.filter(A=>!A.p),d=2240,f=13440,x=A=>(A+f)*d/(2*f);s.width=s.height=d,r.fillStyle="#000",r.fillRect(0,0,d,d);let S=(A,w)=>{let R=Math.min(255,Math.ceil(w));r.fillStyle=`rgb(${R},${R},${R})`,r.beginPath(),A.forEach((C,E)=>E?r.lineTo(x(C[0]),x(C[1])):r.moveTo(x(C[0]),x(C[1]))),r.closePath(),r.fill()};for(let A of i.land)S(je(A[0]),4);for(let A of i.b){let w=je(A[4][0]);Math.max(Math.abs(w[0][0]),Math.abs(w[0][1]))>cr-100&&S(w,(A.top||20)+1)}for(let A=0;A<n.n;A++){let w=n.A,R=A*6,C=w[R]/2,E=w[R+1]/2,I=w[R+2]/20+4,N=w[R+3]/20+4,D=w[R+5]/1e4,k=Math.cos(D),O=Math.sin(D);S([[I,N],[I,-N],[-I,-N],[-I,N]].map(([U,V])=>[C+k*U-O*V,E+O*U+k*V]),3+w[R+4]/10+1)}let p=r.getImageData(0,0,d,d).data,m=new Uint8Array(d*d);for(let A=0;A<d*d;A++)m[A]=p[A*4];s.width=1;let M=new Map;for(let A of h){let w=(A.r||Math.hypot(A.w,A.d)/2)+3;for(let R=Math.floor((A.x-w)/64);R<=Math.floor((A.x+w)/64);R++)for(let C=Math.floor((A.z-w)/64);C<=Math.floor((A.z+w)/64);C++){let E=R*1e3+C;M.has(E)||M.set(E,[]),M.get(E).push(A)}}let b=(A,w)=>{let R=x(A)|0,C=x(w)|0;return R<0||C<0||R>=d||C>=d?4:m[C*d+R]},_=(A,w)=>{let R=o(A)|0,C=o(w)|0,E=R<0||C<0||R>=oi||C>=oi?b(A,w):u[C*oi+R]/2;for(let I of M.get(Math.floor(A/64)*1e3+Math.floor(w/64))||[]){let N=A-I.x,D=w-I.z;if(I.r)I.h>E&&N*N+D*D<(I.r+1.6)**2&&(E=I.h);else if(I.h+3>E){let k=Math.cos(I.ry),O=Math.sin(I.ry);Math.abs(N*k-D*O)<I.w/2+1.6&&Math.abs(N*O+D*k)<I.d/2+1.6&&(E=I.h+3)}}return E},y=(A,w,R,C=1.7)=>{for(let E of e){if(w>E.y1+C||w<E.y0-C)continue;let I=A-E.x,N=R-E.z;if(Math.abs(I)+Math.abs(N)>90)continue;let D=Math.cos(E.ry),k=Math.sin(E.ry);if(Math.abs(I*D-N*k)<E.w+C&&Math.abs(I*k+N*D)<E.d+C)return E}return null},T={h:_,most:y,ryad:(A,w,R)=>e.filter(C=>Math.abs(C.x-A)<R+C.w&&Math.abs(C.z-w)<R+C.w).map(C=>({b:C,c:Math.cos(C.ry),s:Math.sin(C.ry)})),verh:(A,w,R,C=3)=>{let E=0;for(let{b:I,c:N,s:D}of R){let k=A-I.x,O=w-I.z;I.y1>E&&Math.abs(k*N-O*D)<I.w+C&&Math.abs(k*D+O*N)<I.d+C&&(E=I.y1)}return E},bit:(A,w,R)=>w<T.h(A,R)+1.7||!!y(A,w,R)};return T}var oi,cr,hr,Da,pf,vh,Pm=Be(()=>{Us();oi=1800,cr=1800;hr=(i,t,e)=>Math.max(t,Math.min(e,i)),Da=i=>(i%=Math.PI*2,i>Math.PI?i-Math.PI*2:i<-Math.PI?i+Math.PI*2:i),pf=[[56,24,-240],[200,38,-560],[400,60,-1010],[430,80,-1230],[560,85,-1360],[720,60,-1180],[760,34,-760],[600,26,-520],[430,48,-230],[440,60,-60],[330,58,110],[140,62,60],[10,58,130],[-60,62,300],[-150,74,480],[-110,84,640],[40,80,640],[90,66,500],[-20,60,380],[-230,34,330],[-300,24,160],[-190,22,70]],vh=class{constructor(t){this.tv=t,this.reset()}reset(){this.dom=[-60,34,-60,-3.42],Object.assign(this,{x:this.dom[0],y:this.dom[1],z:this.dom[2],yaw:this.dom[3],pit:0,kr:0,v:20,k:0,put:0,udar:0,zast:0,pol:void 0,ps:0,pv:0,ust:0,stor:0,vp:0})}opora(t,e,n){let s=this.tv,r=Math.max(80,this.v*1.6),o=50,l=Math.max(7,this.v*.45),a=s.ryad(this.x,this.z,r+8),c=0;for(let h=0;h<=o;h++){let d=r*h/o,f=.5*Math.max(0,d-l);for(let x of[-3,0,3]){let S=this.x+e*d-n*x,p=this.z+n*d+e*x,m=Math.max(s.h(S,p),s.verh(S,p,a)),M=m+3-f;if(M<=c)continue;let b=M-this.y,_=b>0?hr((40-(m-this.y))/14,0,1):1;c=Math.max(c,b>0?this.y+b*_:M)}}this.pol===void 0&&(this.pol=this.ps=c,this.pv=0),this.pol=Math.max(c,this.pol-this.v*.15*t);let u=this.ps;this.ps+=(this.pol-this.ps)*(1-Math.exp(-6*t)),this.pv+=((this.ps-u)/t/Math.max(12,this.v)-this.pv)*(1-Math.exp(-8*t))}avto(){let t=pf[this.k],e=t[0]-this.x,n=t[2]-this.z,s=Math.hypot(e,n);return(s<32||s<75&&Math.abs(Da(Math.atan2(-e,-n)-this.yaw))>1.5)&&(this.k=(this.k+1)%pf.length),[hr(-Da(Math.atan2(-e,-n)-this.yaw)*1.6,-1,1),hr((t[1]-this.y)/Math.max(s,25)*2.6,-1,1)]}blizh(){let t=1e9;pf.forEach((e,n)=>{let s=e[0]-this.x,r=e[2]-this.z,o=Math.hypot(s,r),l=Math.abs(Da(Math.atan2(-s,-r)-this.yaw)),a=o+l*260;a<t&&o>50&&(t=a,this.k=n)})}visit(t,e){let[n,s,r,o]=this.dom;this.x=n,this.z=r,this.y=s+Math.sin(t*.5)*.6*e,this.yaw=o+Math.sin(t*.16)*.07*e,this.kr=Math.sin(t*.35)*.12*e,this.pit=0,this.v=20}shag(t,e,n,s){let r=Math.ceil(t/.03);for(let o=0;o<r;o++)this.sh(t/r,e,n,s)}sh(t,e,n,s){let r=this.tv,o=g=>1-Math.exp(-g*t);this.kr+=(e-this.kr)*o(3.2);let l=n*.72,a=Math.max(0,Math.abs(this.x)-10200)*Math.sign(this.x),c=Math.max(0,Math.abs(this.z)-10200)*Math.sign(this.z),u=Math.hypot(a,c);if(u>0){let g=Da(Math.atan2(a,c)-this.yaw);this.yaw+=g*o(.02*Math.min(60,u))}l=Math.min(l,(530-this.y)/60);let h=-Math.sin(this.yaw),d=-Math.cos(this.yaw);this.opora(t,h,d);let f=Math.min(.95,(this.ps-this.y)/(.8*hr(this.v,18,42))+hr(this.pv,-.15,.6)),x=hr((f-l)/.2,0,1);l=Math.max(l,f),this.pit+=(l-this.pit)*o(2.8+2.2*x),this.yaw=Da(this.yaw-this.kr*.95*t);let S=hr((this.y-50)/250,0,1),p=(this.tempo||(s?62+S*70:26+S*16))*(1-Math.abs(this.kr)*.12);this.v+=(p-this.v)*o(s?1.6:1.1);let m=Math.cos(this.pit)*this.v,M=h*m*t,b=d*m*t,_=Math.sin(this.pit)*this.v*t,y=0;if(!r.bit(this.x+M,this.y+_,this.z+b))this.x+=M,this.y+=_,this.z+=b;else{y=1,r.bit(this.x+M,this.y,this.z)?y=2:this.x+=M,r.bit(this.x,this.y,this.z+b)?y=y===2?3:2:this.z+=b,r.bit(this.x,this.y+_,this.z)||(this.y+=_);let g=T=>{let A=0;for(let w of[6,14,26])A+=r.bit(this.x-Math.sin(this.yaw+T)*w,this.y,this.z-Math.cos(this.yaw+T)*w)?1:0;return A};this.stor||(this.stor=g(.7)<=g(-.7)?1:-1),this.v+=(12-this.v)*o(3)}y?(this.udar+=(1-this.udar)*o(4),this.zast+=t):(this.udar*=Math.exp(-3*t),this.zast=Math.max(0,this.zast-t*2),this.udar<.05&&(this.stor=0)),this.ust+=((y?this.stor*1.5:0)-this.ust)*o(6),this.yaw+=this.ust*t,this.vp+=((this.zast>.35?16:0)-this.vp)*o(5),this.vp>.05&&!r.most(this.x,this.y+this.vp*t,this.z)&&(this.y+=this.vp*t);let v=r.h(this.x,this.z)+1.75;this.y<v&&v-this.y<8&&(this.y+=(v-this.y)*o(9)),this.y<2.3&&(this.y=2.3),this.put+=Math.hypot(M,b)}}});function Im(i,t){let e=[];for(let o=0;o<t*3;o++)e.push(Math.random());let n=new pe;n.setAttribute("position",new zt(e,3));let s={...se,uSn:{value:0}},r=new Ti(n,new Fe({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:"uniform float uT,uPx,uSn;varying float vA;void main(){vec3 B=vec3(90.,60.,90.);vec3 q=position*B+vec3(sin(uT*.7+position.z*40.)*2.+uT*2.2,-uT*(3.5+3.*position.x),cos(uT*.6+position.x*40.)*2.);vec3 w=cameraPosition+mod(q-cameraPosition,B)-B*.5;vec4 v=viewMatrix*vec4(w,1.);gl_Position=projectionMatrix*v;float d=-v.z;gl_PointSize=clamp(.11*uPx/d,1.2,14.);vA=uSn*smoothstep(46.,20.,d)*smoothstep(1.,4.,d)*.85;}",fragmentShader:"varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(1.,1.,1.05),vA*smoothstep(1.,.2,d));}"}));return r.frustumCulled=!1,i.add(r),{m:r,u:s}}function Lm(i,t,e){let n=[];for(let h=0;h<t.trees.length;h+=2)n.push([t.trees[h]/10,t.trees[h+1]/10]);{let h=(f,x)=>{let S=!1;for(let p=0,m=oo.length-1;p<oo.length;m=p++){let[M,b]=oo[p],[_,y]=oo[m];b>x!=y>x&&f<(_-M)*(x-b)/(y-b)+M&&(S=!S)}return S},d=[];for(let f=0;f<1600&&d.length<230;f++){let x=-130+We()*420,S=110+We()*350;h(x,S)&&e.h(x,S)<4.6&&d.every(p=>Math.hypot(p[0]-x,p[1]-S)>7.5)&&d.push([x,S])}n.push(...d)}let s=h=>{let d=h?[[0,6.1,0,2.5,"#517c37"],[1.5,4.9,.6,1.75,"#64903d"],[-1.4,5.1,-.5,1.8,"#466e33"],[.2,4.5,-1.6,1.6,"#4c7834"],[-.5,4.6,1.6,1.6,"#5a873a"],[.3,8,.1,1.55,"#6d9a45"]]:[[0,5.9,0,2.9,"#517c37"],[.9,4.7,.9,2,"#5d8a3b"],[-1.1,4.8,-.7,2,"#466e33"]],f=new yn,x="#4a3a2c";if(f.cyl("a",x,0,0,0,.3,.17,4,h?6:4),h)for(let[S,p]of[[.6,.6],[2.7,.7],[4.8,.6]])f.add("a",new ue(.06,.12,2.6,4),x,Math.sin(S)*.8,4,Math.cos(S)*.8,S,p);return d.forEach(([S,p,m,M,b],_)=>{let y=new fi(1,h&&!_?2:h?1:0),v=y.attributes.position;for(let w=0;w<v.count;w++){let R=v.getX(w),C=v.getY(w),E=v.getZ(w),I=.88+.2*Math.sin(R*5.1+C*3.3+_)*Math.cos(E*4.7+C*2+_*2);v.setXYZ(w,R*I,C*I*.92,E*I)}f.add("a",y,b,S,p,m,_,0,0,M);let g=f.k.a[f.k.a.length-1],T=g.attributes.position,A=g.attributes.normal;for(let w=0;w<T.count;w++){let R=new B(T.getX(w)*.8+(T.getX(w)-S)*.8,T.getY(w)-4.6,T.getZ(w)*.8+(T.getZ(w)-m)*.8).normalize();A.setXYZ(w,R.x,R.y,R.z)}}),f},r=xe(new In({vertexColors:!0}),{key:"der",vp:"varying float vY_;varying vec3 vL;",v:"vY_=position.y;vL=position;",fp:"varying float vY_;varying vec3 vL;",col:"float kr_=smoothstep(2.6,3.4,vY_);diffuseColor.rgb*=1.-kr_*.15*(1.-smoothstep(3.,8.,vY_));float lh=smoothstep(.2,.8,ns(vL.xz*4.6+vL.y*2.9)*.5+ns(vL.yx*8.3+vL.z*5.1)*.5),dl_=distance(vW,cameraPosition);if(vY_>3.3&&kr_>.5){float pr=ns(vL.xz*5.3+vL.y*3.1)*.55+ns(vL.xy*9.7+vL.z*4.3)*.45,kn_=abs(dot(normalize(vNormal),normalize(vViewPosition)));if(pr<(.52*smoothstep(.4,.05,kn_)+uSneg*.3)*smoothstep(420.,140.,dl_))discard;lh=mix(lh,smoothstep(.3,.7,ns(vL.xz*15.+vL.y*11.)),.55*smoothstep(70.,25.,dl_));}diffuseColor.rgb*=mix(1.,.62+.76*lh,kr_*smoothstep(260.,60.,dl_))*(.72+.5*smoothstep(3.5,8.,vY_));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.88,.94,1.),uSneg*kr_*(.6+.4*ns(vL.xz*3.+vL.y*2.)));",em:"totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.55,.22)*karta(vW.xz).r*uNoch*2.6*smoothstep(9.,2.,vY_)+diffuseColor.rgb*vec3(.3,.38,.6)*uNoch*.35*kr_;{vec3 q=vL*2.1,i=floor(q),f=fract(q)-.5;float h=h31(i);if(kr_>.5&&h>.8)totalEmissiveRadiance+=vec3(1.,.62,.25)*uNoch*smoothstep(.22,.05,length(f))*2.6;}"}),o=[2,0].map(h=>{let d=new Te;return s(h).mesh({a:r},d),d.children[0].geometry}),l=new Map,a=new de,c=new qe,u=new cn;return n.forEach(h=>{let d=.85+We()*.7;a.compose(new B(h[0],3,h[1]),c.setFromEuler(u.set(0,We()*6,0)),new B(d,d*(.9+We()*.3),d));let f=Math.floor(h[0]/400)+"_"+Math.floor(h[1]/400);l.has(f)||l.set(f,[]),l.get(f).push(a.clone())}),[...l].map(([h,d])=>{let[f,x]=h.split("_").map(Number),S=o.map(p=>{let m=new jn(p,r,d.length);return d.forEach((M,b)=>m.setMatrixAt(b,M)),m.castShadow=!0,i.add(m),m});return{x:(f+.5)*400,z:(x+.5)*400,m:S}})}function mf(i,t){let e=new Te,n=new yn,s=new ze;s.moveTo(-11,0),s.quadraticCurveTo(-3,-3.2,9,-1.2),s.quadraticCurveTo(13,.6,15,3.4),s.lineTo(8,2),s.lineTo(-8,2),s.lineTo(-12.5,4.2),s.closePath();for(let[c,u]of[[1,5],[0,3]]){let h=new tn(s,{depth:u,bevelEnabled:!0,bevelSize:.5,bevelThickness:1.2,bevelSegments:3});h.translate(0,1.6,-u/2),n.add("most",h,"#6a3c26")}n.box("zoloto","#ffc24d",0,3.5,0,21,.35,7.6);for(let[c,u]of[[-6,20],[1,24],[7.5,19]])n.cyl("most","#5b3a26",c,2,0,.3,.16,u,8);let r=new ue(.18,.08,9,6);n.add("most",r,"#5b3a26",17,6.6,0,0,0,-1.15);for(let c=0;c<9;c++)for(let u of[-1,1])n.box("svet","#ffc066",-9+c*2.2,2.6,u*3.75,.7,.7,.2);n.mesh(i,e);let o=xe(new Le({color:t,roughness:.75,side:Ne}),{key:"parus",v:"transformed.z+=sin(uT*1.6+position.x*.4+position.y*.3)*.18;",em:"totalEmissiveRadiance+=diffuseColor.rgb*(.10+.5*uNoch);"}),l=new Te;for(let[c,u,h]of[[-6,20,9],[1,24,11],[7.5,19,9]])for(let d=0;d<3;d++){let f=u*.27,x=h*(1-d*.2),S=new Fn(x,f,8,6),p=S.attributes.position;for(let M=0;M<p.count;M++){let b=p.getX(M)/x*2,_=p.getY(M)/f*2;p.setZ(M,2.1*(1-b*b*.8)*(1-_*_*.7)),p.setX(M,p.getX(M)*(1-.08*_))}S.computeVertexNormals();let m=new Xt(S,o);m.rotation.y=Math.PI/2,m.position.set(c,4.8+f/2+d*(f+.35),0),l.add(m)}let a=new pe;return a.setAttribute("position",new zt([9,19,0,9,6,0,20,9.5,0],3)),a.computeVertexNormals(),l.add(new Xt(a,o)),e.add(l),e.userData.par=l,e}function Nm(i,t){let e={...t,kamen:xe(new Le({vertexColors:!0,roughness:.7}),{key:"kater",em:"totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.72,.45)*uNoch*.10;"})};return[[[-560,330],[-330,210],[-160,90],[-60,-60],[20,-210]],[[120,-330],[330,-520],[560,-640],[820,-690],[1050,-660]],[[-60,-600],[90,-560],[240,-430],[430,-450],[700,-600]],[[-240,120],[-420,250],[-640,350],[-820,430]],[[250,-800],[120,-720],[-20,-760],[-160,-860]]].map((s,r)=>{let o=new Te,l=new yn,a=new ze;a.moveTo(-8,0),a.lineTo(6,0),a.lineTo(9.5,2.2),a.lineTo(-8.6,2.2);let c=new tn(a,{depth:4.4,bevelEnabled:!1});c.translate(0,0,-2.2),l.add("kamen",c,r%2?"#e9edf4":"#27406e"),l.box("kamen","#fff6e6",-1,2.2,0,11,.4,4),l.box("svet","#8f5a28",-1,2.7,0,10.4,1.3,3.5),l.box("kamen",r%2?"#c43b4c":"#f0f2f6",-1,4,0,11.6,.35,4.2);for(let u=0;u<5;u++)l.box("svet","#ff9a4a",-6+u*2.6,4.5,0,.3,.3,.3);for(let u of[-1,1]){for(let h=0;h<8;h++)l.box("kamen","#fff6e6",-6.2+h*1.5,2.6,u*1.78,.16,1.5,.1);l.box("kamen",r%2?"#c43b4c":"#e9edf4",-.6,1.5,u*2.22,15,.28,.08),Ji(l,"kamen","#d9dee6",[-8.4,2.2,u*2.05],[-6.6,2.2,u*2.05],.9,.9,.04),Ji(l,"kamen","#d9dee6",[4.8,2.2,u*2.05],[8.2,2.2,u*1.95],.9,1.1,.04);for(let h of[-7.4,3.2])l.add("kamen",new Pe(.38,.13,5,10),"#e8553a",h,1.2,u*2.3);l.add("svet",new Js(.22),u>0?"#4dff8a":"#ff4a3d",7.6,2.9,u*1.7),Ji(l,"kamen","#d9dee6",[-6.4,4.35,u*1.95],[3,4.35,u*1.95],.8,2.2,.04)}l.box("kamen","#fff6e6",5.6,2.2,0,2.2,1.9,2.6),l.box("svet","#4a6478",6.72,3,0,.08,.8,2.1),l.box("kamen",r%2?"#c43b4c":"#27406e",5.6,4.1,0,2.8,.2,3);for(let u=0;u<9;u++)gn(l,"kamen",["#d8443a","#3d7bd6","#f4d35e","#e9edf4","#7a4fa0"][(u*3+r)%5],-6+u,4.35,(u*7%5-2)*.55,.58,u%2?0:Math.PI,{ruka:u%3===0});return Gn(l,"kamen","#d9dee6",[-8.2,2.2,0],[-8.8,5.6,0],.07,.05,4),["#ffffff","#1d57b8","#d8443a"].forEach((u,h)=>l.box("kamen",u,-9.6,5.2-h*.32,0,1.5,.32,.05)),l.mesh(e,o),i.add(o),{g:o,c:new wi(s.map(u=>new B(u[0],.1,u[1]))),f:We(),v:5+r}})}var _h,Dm=Be(()=>{Us();en();ni();xh();gh();_h=class{constructor(t,e,n){this.n=e,this.j=0;let s=new pe;this.P=new Float32Array(e*3),this.V=new Float32Array(e*3),this.C=new Float32Array(e*3),this.B=new Float32Array(e*2).fill(-1e4),this.a=[["position",this.P,3],["aV",this.V,3],["color",this.C,3],["aB",this.B,2]].map(([r,o,l])=>{let a=new mn(o,l);return a.usage=va,s.setAttribute(r,a),a}),this.m=new Ti(s,new Fe({uniforms:{...se,uR:{value:n}},transparent:!0,depthWrite:!1,blending:ti,vertexShader:"attribute vec3 aV,color;attribute vec2 aB;uniform float uT,uR,uPx;varying vec3 vC;varying float vA;void main(){float t=uT-aB.x,k=t/aB.y;vC=color;vA=(k<0.||k>1.)?0.:pow(1.-k,1.4)*(.7+.3*sin(uT*21.+aB.x*77.+position.x*9.));float e=(1.-exp(-t*1.5))/1.5;vec3 p=position+aV*e;p.y-=1.6*t*t*step(3.,length(aV));vec4 v=viewMatrix*vec4(p,1.);gl_Position=vA<=0.?vec4(9.,9.,9.,1.):projectionMatrix*v;gl_PointSize=clamp(uR*uPx/-v.z*(length(aV)>8.?2.6:1.),1.5,60.);}",fragmentShader:"varying vec3 vC;varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vC*(exp(-d*d*16.)*3.+exp(-d*d*4.)*.35)*vA*smoothstep(1.,.7,d),1.);}"})),this.m.frustumCulled=!1,t.add(this.m)}add(t,e,n,s,r,o,l,a,c){let u=this.j++%this.n,h=u*3;this.P.set([t,e,n],h),this.V.set([s,r,o],h),this.C.set([l.r,l.g,l.b],h),this.B.set([a,c],u*2),this.gr=1}upd(){this.gr&&(this.a.forEach(t=>t.needsUpdate=!0),this.gr=0)}}});var ps,gf,gy,yh,Um=Be(()=>{ps="Kevin MacLeod",gf={db:["\u0414\u0440\u0430\u043C-\u043D-\u0431\u0435\u0439\u0441",[["db1","Eternal Fire","1000 Handz"],["db2","Liquid Motion","Joseph Sacco"],["db3","Incursion","1000 Handz"],["db4","Cloud 11","1000 Handz"],["db5","Devotion","1000 Handz"],["db6","Highland Clouds","Joseph Sacco"],["db7","Master Key","1000 Handz"],["db8","Legendary","1000 Handz"],["db9","Floating Sugar High","Joseph Sacco"],["db10","Superwave","1000 Handz"]]],fh:["\u0424\u0440\u0430\u043D\u0446\u0443\u0437\u0441\u043A\u0438\u0439 \u0445\u0430\u0443\u0441",[["fh1","Motherboard Encore","Lenny Pixels"],["fh2","Space Age Boogie Machine","John Bartmann"],["fh3","Funky n Blinky","Lenny Pixels"],["fh4","Disco High","UltraCat"],["fh5","The Beat of Nuts n Bolts","Lenny Pixels"],["fh6","Disco 2","Magenta Six"],["fh7","I Gonna Blow Your Circuits","Lenny Pixels"]]],sw:["\u0421\u0438\u043D\u0442\u0432\u0435\u0439\u0432",[["sw1","Outrun","JMHBM"],["sw2","Night Drive","1000 Handz"],["sw3","Neon","JMHBM"],["sw4","Midnight Circuit","1000 Handz"],["sw5","Rearview","1000 Handz"],["sw6","Nightfall","JMHBM"]]],fo:["\u0424\u043E\u043D\u043A",[["fo1","Only Human","HoliznaCC0"],["fo2","Pantheon","HoliznaCC0"],["fo3","Phonk Remix","HoliznaCC0"],["fo4","Re Adusjtment","HoliznaCC0"],["fo5","Phonk ish","HoliznaCC0"]]],lo:["\u041B\u043E\u0443-\u0444\u0430\u0439",[["lo1","summer sunset","AvapXia"],["lo2","resetting my sleep schedule","AvapXia"],["lo3","Streetlight Star","Joseph Sacco"],["lo4","Night Song","Joseph Sacco"],["lo5","Looking Sharp","Joseph Sacco"]]],dj:["\u0414\u0438\u0434\u0436\u0435\u0439\u0441\u043A\u0438\u0439 \u0441\u0435\u0442",[["dj1","Night City","ENDRUDARK"],["dj2","Dreams","ENDRUDARK"],["dj3","Dimension","Creo"],["dj4","Vanishing Horizon","Jason Shaw"],["dj5","Time Passing By","Jason Shaw"],["dj6","Voltaic",ps]]],ha:["\u0425\u0430\u0443\u0441",[["ha1","jazz 54","Ratio"],["ha2","house in charge","Ratio"],["ha3","inside the desk","Ratio"],["ha4","Invisible","Camilla North x Jens East"],["ha5","Pulse Of Sunset","BFCMUSIC"]]],ja:["\u0414\u0436\u0430\u0437",[["ja1","Ahmad","William Ross Chernoff\u2019s Nomads"],["ja2","Aim to Stay","William Ross Chernoff\u2019s Nomads"],["ja3","Dances and Dames",ps],["ja4","I Knew a Guy",ps],["ja5","Garden Blossoms","Ignacio Tapia Carmagnani"],["ja6","Off to Osaka",ps]]],kl:["\u041A\u043B\u0430\u0441\u0441\u0438\u043A\u0430",[["kl1","\u0413\u0438\u043C\u043D\u043E\u043F\u0435\u0434\u0438\u044F \u2116 1, \u0421\u0430\u0442\u0438",ps],["kl2","\u0422\u0430\u043D\u0435\u0446 \u0444\u0435\u0438 \u0414\u0440\u0430\u0436\u0435, \u0427\u0430\u0439\u043A\u043E\u0432\u0441\u043A\u0438\u0439",ps],["kl3","\u0412 \u043F\u0435\u0449\u0435\u0440\u0435 \u0433\u043E\u0440\u043D\u043E\u0433\u043E \u043A\u043E\u0440\u043E\u043B\u044F, \u0413\u0440\u0438\u0433",ps],["kl4","\u041A\u0430\u043D\u043E\u043D, \u041F\u0430\u0445\u0435\u043B\u044C\u0431\u0435\u043B\u044C",ps],["kl5","\u0413\u0438\u043C\u043D\u043E\u043F\u0435\u0434\u0438\u044F \u2116 3, \u0421\u0430\u0442\u0438",ps]]],sl:["\u0421\u043B\u0443\u0447\u0430\u0439\u043D\u043E",null]};gf.sl[1]=Object.values(gf).flatMap(i=>i[1]||[]);gy=i=>{i=[...i];for(let t=i.length-1;t>0;t--){let e=Math.random()*(t+1)|0;[i[t],i[e]]=[i[e],i[t]]}return i},yh=class{constructor(){this.on=!0,this.n="db",this.oh=[],this.A=[],this.en=0,this.naTrek=()=>{}}start(){let t=this.x||(this.x=new(window.AudioContext||window.webkitAudioContext));if(t.resume(),this.g)return;this.g=t.createGain(),this.g.gain.value=this.on?1:0,this.g.connect(t.destination);let e=t.sampleRate*3,n=t.createBuffer(1,e,t.sampleRate),s=n.getChannelData(0),r=0;for(let l=0;l<e;l++)r=r*.97+(Math.random()*2-1)*.03,s[l]=r*6;for(let l=0;l<4e3;l++)s[l]=s[l]*l/4e3+s[e-4e3+l]*(1-l/4e3);let o=t.createBufferSource();o.buffer=n,o.loop=!0,o.loopEnd=(e-4e3)/t.sampleRate,this.f=t.createBiquadFilter(),this.f.type="bandpass",this.f.Q.value=.6,this.w=t.createGain(),this.w.gain.value=0,o.connect(this.f).connect(this.w).connect(this.g),o.start(),this.an=t.createAnalyser(),this.an.fftSize=1024,this.an.smoothingTimeConstant=.8,this.sp=new Uint8Array(96),this.mu=t.createGain(),this.an.connect(this.mu).connect(this.g);for(let l=0;l<4;l++){let a=new Audio;a.load(),a.preload="auto",a.crossOrigin="anonymous";let c=t.createGain();c.gain.value=0,t.createMediaElementSource(a).connect(c).connect(this.an),a.addEventListener("ended",()=>{this.A[this.k]?.a===a&&this.dalshe()}),a.addEventListener("timeupdate",()=>{this.A[this.k]?.a===a&&a.duration&&a.duration-a.currentTime<4.5&&!a.konec&&(a.konec=1,this.dalshe())}),a.addEventListener("error",()=>{this.A[this.k]?.a===a&&(this.sboj=(this.sboj||0)+1)<4&&setTimeout(()=>this.dalshe(),800)}),a.addEventListener("playing",()=>this.sboj=0),this.A.push({a,g:c})}this.k=0,this.dalshe(1.2)}nastr(t){this.n=t,this.oh=[],this.g&&this.dalshe()}dalshe(t=3.5){if(!this.g)return;this.oh.length||(this.oh=gy(gf[this.n][1]),this.t&&this.oh[0][0]===this.t[0]&&this.oh.push(this.oh.shift()));let e=this.t=this.oh.shift(),n=this.A[this.k],s=this.A.filter(l=>l!==n).sort((l,a)=>l.g.gain.value-a.g.gain.value)[0],r=s.g.gain.value>.004?.09:0;this.k=this.A.indexOf(s),clearTimeout(s.st);for(let l of this.A)if(l!==s&&l.g.gain.value>0){let a=l===n?t:Math.min(t,.6);this.ramp(l.g,0,a),clearTimeout(l.st),l.st=setTimeout(()=>{this.A[this.k]!==l&&l.a.pause()},a*1e3+80)}let o=()=>{let l=this.x.currentTime;s.a.konec=0,s.a.src="muz/"+e[0]+".mp3",s.g.gain.cancelScheduledValues(l),s.g.gain.setValueAtTime(0,l),this.ramp(s.g,.5,t),this.on&&!this.tih&&s.a.play().catch(()=>{})};r?(this.ramp(s.g,0,.07),s.st=setTimeout(o,r*1e3)):o(),this.vt=0,this.naTrek(e)}energia(t){let e=0;if(this.an&&this.on&&!this.tih&&(e=.5,this.vt=(this.vt||0)+t,this.vt>3.6)){this.an.getByteFrequencyData(this.sp);let n=0,s=0;for(let l=1;l<5;l++)n+=this.sp[l];for(let l=5;l<96;l++)s+=this.sp[l];let r=this.vv=(this.vv??0)+((n/4*.6+s/91*.4)/255-(this.vv??0))*(this.vt-t<=3.6?1:1-Math.exp(-t/.35)),o=t/Math.min(14,this.vt-3.5);this.vt-t<=3.6&&(this.sr=r,this.ot=.03),this.sr+=(r-this.sr)*Math.min(1,o),this.ot+=(Math.abs(r-this.sr)-this.ot)*t/14,e=Math.min(1,Math.max(0,.5+(r-this.sr)/(4*this.ot+.05)))}return this.en+=(e-this.en)*(1-Math.exp(-t/.5))}ramp(t,e,n){let s=this.x.currentTime,r=t.gain.value;t.gain.cancelScheduledValues(s),t.gain.setValueAtTime(r,s),t.gain.linearRampToValueAtTime(e,s+n)}veter(t,e){if(!this.w)return;let n=this.x.currentTime;this.w.gain.setTargetAtTime(.03+t*.16,n,.3),this.f.frequency.setTargetAtTime(260+t*900+e*120,n,.3)}zvon(t=[0,4,7,11,14,19],e=1){if(!this.g||!this.on)return;let n=this.x;t.forEach((s,r)=>{for(let[o,l]of[[1,.13],[2.76,.035]]){let a=n.createOscillator(),c=n.createGain(),u=n.currentTime+r*.095;a.frequency.value=587.3*2**(s/12)*o,c.gain.setValueAtTime(0,u),c.gain.linearRampToValueAtTime(l*e,u+.012),c.gain.exponentialRampToValueAtTime(4e-4,u+2.2),a.connect(c).connect(this.g),a.start(u),a.stop(u+2.3)}})}buh(){if(!this.g||!this.on)return;let t=this.x,e=t.createOscillator(),n=t.createGain(),s=t.currentTime;e.frequency.setValueAtTime(110,s),e.frequency.exponentialRampToValueAtTime(34,s+.35),n.gain.setValueAtTime(.22,s),n.gain.exponentialRampToValueAtTime(.001,s+.6),e.connect(n).connect(this.g),e.start(),e.stop(s+.7)}myau(t=0){if(!this.g||!this.on)return;let e=this.x,n=[[.72,430,640,360,0,0],[.42,560,820,610,0,0],[1.15,380,600,290,14,.05],[.34,620,760,480,0,0],[.95,470,900,420,22,.08],[.6,360,470,520,9,.03]][t%6],[s,r,o,l,a,c]=n,u=e.currentTime+.02,h=e.createOscillator(),d=e.createOscillator(),f=e.createGain(),x=e.createGain(),S=(m,M)=>{m.setValueAtTime(r*M,u),m.linearRampToValueAtTime(o*M,u+s*.34),m.linearRampToValueAtTime(o*.93*M,u+s*.55),m.exponentialRampToValueAtTime(l*M,u+s)};h.type="sawtooth",d.type="triangle",S(h.frequency,1),S(d.frequency,1.004);let p=e.createGain();if(p.gain.value=.5,h.connect(f),d.connect(p).connect(f),a){let m=e.createOscillator(),M=e.createGain();m.frequency.value=6.5,M.gain.value=a,m.connect(M),M.connect(h.frequency),M.connect(d.frequency),m.start(u),m.stop(u+s)}if(c){let m=e.createBuffer(1,e.sampleRate*s|0,e.sampleRate),M=m.getChannelData(0);for(let y=0;y<M.length;y++)M[y]=Math.random()*2-1;let b=e.createBufferSource(),_=e.createGain();_.gain.value=c,b.buffer=m,b.connect(_).connect(f),b.start(u)}for(let[m,M,b]of[[5,1,[320,980,1050,420]],[7,.75,[1900,2300,1750,900]],[9,.32,[3100,3500,3200,2700]]]){let _=e.createBiquadFilter(),y=e.createGain();_.type="bandpass",_.Q.value=m,y.gain.value=M,_.frequency.setValueAtTime(b[0],u),_.frequency.linearRampToValueAtTime(b[1],u+s*.3),_.frequency.linearRampToValueAtTime(b[2],u+s*.6),_.frequency.linearRampToValueAtTime(b[3],u+s),f.connect(_).connect(y).connect(x)}x.gain.setValueAtTime(0,u),x.gain.linearRampToValueAtTime(.18,u+.06),x.gain.linearRampToValueAtTime(.62,u+s*.32),x.gain.linearRampToValueAtTime(.5,u+s*.62),x.gain.exponentialRampToValueAtTime(.002,u+s),x.connect(this.g);for(let m of[h,d])m.start(u),m.stop(u+s+.05);this.ramp(this.mu,.45,.08),clearTimeout(this.mt),this.mt=setTimeout(()=>this.ramp(this.mu,1,.7),s*1e3)}tish(t){if(this.tih=t,!this.g)return;let e=this.A[this.k].a;t?(this.x.suspend(),this.A.forEach(n=>n.a.pause())):(this.x.resume(),this.on&&e.play().catch(()=>{}))}vkl(t){if(this.on=t,!this.g)return;this.g.gain.setTargetAtTime(t?1:0,this.x.currentTime,.1);let e=this.A[this.k].a;t?(this.x.resume(),e.play().catch(()=>{})):setTimeout(()=>{this.on||this.A.forEach(n=>n.a.pause())},500)}}});function vy(i,t,e,n){let s=e.x-i.x,r=e.z-i.z,o=Math.hypot(s,r),l=(t*i.r-n*e.r)/o;if(Math.abs(l)>=1||o<1)return null;let a=Math.atan2(r,s)+Math.asin(l)*1,c=Math.cos(a),u=Math.sin(a),h=-u,d=c;return{ux:c,uz:u,p:[i.x-t*i.r*h,i.z-t*i.r*d],q:[e.x-n*e.r*h,e.z-n*e.r*d],L:0}}function yy(i,t,e){let n=-Math.sin(i.yaw),s=-Math.cos(i.yaw),r=t.length,o=null,l=[1,-1].map(f=>({c:{x:i.x-f*-1*0+-s*f*60,z:i.z+n*f*60,r:60},s:f,cost:0,pr:null,p:[i.x,i.z]}));for(let f=0;f<r;f++){let x=[];for(let S of[1,-1]){let p=null;for(let m of l){let M=vy(m.c,m.s,t[f],S);if(!M)continue;let[b,_]=_y(m.c,m.s,m.p,M.p),y=Math.hypot(M.q[0]-M.p[0],M.q[1]-M.p[1]),v=m.cost+_*m.c.r+y;f>0&&(_<1.7&&(v+=(1.7-_)*900),_>5.2&&(v+=(_-5.2)*200)),(!p||v<p.cost)&&(p={c:t[f],s:S,cost:v,pr:m,p:M.q,k:M,A:b,d:_,i:f})}p&&x.push(p)}if(!x.length){let S=l[0];x.push({c:t[f],s:1,cost:S.cost+1e4,pr:S,p:[t[f].x+t[f].r,t[f].z],k:null,A:0,d:0,i:f})}l=x}o=l.reduce((f,x)=>x.cost<f.cost?x:f);let a=[];for(let f=o;f.pr;f=f.pr)a.unshift(f);let c=[],u=8,h=(f,x,S,p)=>c.push({x:f,z:x,k:S,d:p});for(let f of a){let x=f.pr;if(f.k){let S=Math.max(1,Math.ceil(f.d*x.c.r/u));for(let M=0;M<S;M++){let b=f.A+x.s*f.d*M/S;h(x.c.x+Math.cos(b)*x.c.r,x.c.z+Math.sin(b)*x.c.r,f.i-1,1)}let p=Math.hypot(f.k.q[0]-f.k.p[0],f.k.q[1]-f.k.p[1]),m=Math.max(1,Math.round(p/u));for(let M=0;M<m;M++)h(f.k.p[0]+(f.k.q[0]-f.k.p[0])*M/m,f.k.p[1]+(f.k.q[1]-f.k.p[1])*M/m,f.i,0)}else{let S=Math.hypot(f.p[0]-x.p[0],f.p[1]-x.p[1]),p=Math.max(1,Math.round(S/u));for(let m=0;m<p;m++)h(x.p[0]+(f.p[0]-x.p[0])*m/p,x.p[1]+(f.p[1]-x.p[1])*m/p,f.i,0)}}{let f=Math.atan2(o.p[1]-o.c.z,o.p[0]-o.c.x),x=Math.ceil(4.4*o.c.r/u);for(let S=0;S<=x;S++){let p=f+o.s*4.4*S/x;h(o.c.x+Math.cos(p)*o.c.r,o.c.z+Math.sin(p)*o.c.r,r-1,1)}}let d=0;c.forEach((f,x)=>{x&&(d+=Math.hypot(f.x-c[x-1].x,f.z-c[x-1].z)),f.s=d});for(let f=0;f<c.length;){let x=f;for(;x<c.length&&c[x].d===c[f].d&&c[x].k===c[f].k;)x++;let S=c[x-1].s-c[f].s;for(let p=f;p<x;p++){let m=c[p];if(m.d)m.y=m.k<0?i.y:t[m.k].y,m.v=m.k<0?34:27;else{let M=m.k>0?t[m.k-1].y:i.y,b=t[m.k].y,_=(p-f)/Math.max(1,x-f);m.y=Math.max(M+(b-M)*_,Math.min(210,50+S*.045,b+Math.max(0,c[x-1].s-m.s-40)*.27)),m.v=lo(30+S*.055,32,150)}}f=x}for(let f of c)f.y=Math.max(f.y,e(f.x,f.z)+13);c[0].y=Math.min(c[0].y,Math.max(i.y,e(i.x,i.z)+3));for(let f=1;f<c.length;f++)c[f].y=Math.max(c[f].y,c[f-1].y-(c[f].s-c[f-1].s)*.32);for(let f=c.length-2;f>0;f--)c[f].y=Math.max(c[f].y,c[f+1].y-(c[f+1].s-c[f].s)*.36);for(let f=0;f<2;f++){let x=c.map(S=>S.y);for(let S=3;S<c.length-3;S++){let p=0;for(let m=-3;m<=3;m++)p+=x[S+m];c[S].y=Math.max(p/7,e(c[S].x,c[S].z)+7)}}for(let f=1;f<c.length;f++)c[f].v=Math.min(c[f].v,Math.sqrt(c[f-1].v**2+44*(c[f].s-c[f-1].s)));for(let f=c.length-2;f>=0;f--)c[f].v=Math.min(c[f].v,Math.sqrt(c[f+1].v**2+34*(c[f+1].s-c[f].s)));return c}var lo,Fm,Mh,Mn,xy,co,_y,bh,xf=Be(()=>{en();ni();lo=(i,t,e)=>Math.max(t,Math.min(e,i)),Fm=i=>Math.atan2(Math.sin(i),Math.cos(i)),Mh=Math.PI*2,Mn={isaak:["\u0418\u0441\u0430\u0430\u043A\u0438\u0435\u0432\u0441\u043A\u0438\u0439 \u0441\u043E\u0431\u043E\u0440",-48,547,108,72,"\u041F\u043E\u0441\u0442\u0440\u043E\u0435\u043D \u043F\u043E \u043F\u0440\u043E\u0435\u043A\u0442\u0443 \u041E\u0433\u044E\u0441\u0442\u0430 \u041C\u043E\u043D\u0444\u0435\u0440\u0440\u0430\u043D\u0430. \u042D\u0442\u043E \u0443\u0436\u0435 \u0447\u0435\u0442\u0432\u0451\u0440\u0442\u044B\u0439 \u0445\u0440\u0430\u043C \u0432 \u0447\u0435\u0441\u0442\u044C \u0418\u0441\u0430\u0430\u043A\u0438\u044F \u0414\u0430\u043B\u043C\u0430\u0442\u0441\u043A\u043E\u0433\u043E \u0432 \u0433\u043E\u0440\u043E\u0434\u0435."],vsad:["\u041C\u0435\u0434\u043D\u044B\u0439 \u0432\u0441\u0430\u0434\u043D\u0438\u043A",-268,290,50,24,"\u041F\u0430\u043C\u044F\u0442\u043D\u0438\u043A \u043E\u0442\u043B\u0438\u0442 \u0438\u0437 \u0431\u0440\u043E\u043D\u0437\u044B. \u041C\u0435\u0434\u043D\u044B\u043C \u0435\u0433\u043E \u0441\u0434\u0435\u043B\u0430\u043B\u0430 \u043F\u043E\u044D\u043C\u0430 \u041F\u0443\u0448\u043A\u0438\u043D\u0430."],admir:["\u0410\u0434\u043C\u0438\u0440\u0430\u043B\u0442\u0435\u0439\u0441\u0442\u0432\u043E",93,172,88,60,"\u041D\u0430\u0447\u0438\u043D\u0430\u043B\u043E\u0441\u044C \u043A\u0430\u043A \u043A\u043E\u0440\u0430\u0431\u0435\u043B\u044C\u043D\u0430\u044F \u0432\u0435\u0440\u0444\u044C. \u041A\u043E\u0440\u0430\u0431\u043B\u0438\u043A \u043D\u0430 \u0448\u043F\u0438\u043B\u0435 \u0441\u0442\u0430\u043B \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u043C \u0433\u043E\u0440\u043E\u0434\u0430."],dvor:["\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u044C",492,-5,118,44,"\u0410\u043B\u0435\u043A\u0441\u0430\u043D\u0434\u0440\u043E\u0432\u0441\u043A\u0443\u044E \u043A\u043E\u043B\u043E\u043D\u043D\u0443 \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u043B\u0438 \u0432 1834 \u0433\u043E\u0434\u0443 \u0432 \u043F\u0430\u043C\u044F\u0442\u044C \u043E \u043F\u043E\u0431\u0435\u0434\u0435 \u043D\u0430\u0434 \u041D\u0430\u043F\u043E\u043B\u0435\u043E\u043D\u043E\u043C."],dvmost:["\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0439 \u043C\u043E\u0441\u0442",58,-240,92,40,"\u041F\u044F\u0442\u044C \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u0432, \u043E\u043A\u043E\u043B\u043E 260 \u043C\u0435\u0442\u0440\u043E\u0432. \u0421\u0440\u0435\u0434\u043D\u0438\u0439 \u043F\u0440\u043E\u043B\u0451\u0442 \u043D\u043E\u0447\u044C\u044E \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u0435\u0442\u0441\u044F \u0434\u0432\u0443\u043C\u044F \u043A\u0440\u044B\u043B\u044C\u044F\u043C\u0438."],strelka:["\u0421\u0442\u0440\u0435\u043B\u043A\u0430 \u0412\u0430\u0441\u0438\u043B\u044C\u0435\u0432\u0441\u043A\u043E\u0433\u043E \u043E\u0441\u0442\u0440\u043E\u0432\u0430",-6,-457,96,42,"\u0414\u043E 1885 \u0433\u043E\u0434\u0430 \u0437\u0434\u0435\u0441\u044C \u0431\u044B\u043B \u043C\u043E\u0440\u0441\u043A\u043E\u0439 \u043F\u043E\u0440\u0442, \u0430 \u0420\u043E\u0441\u0442\u0440\u0430\u043B\u044C\u043D\u044B\u0435 \u043A\u043E\u043B\u043E\u043D\u043D\u044B \u0441\u043B\u0443\u0436\u0438\u043B\u0438 \u0435\u043C\u0443 \u0444\u043E\u043D\u0430\u0440\u044F\u043C\u0438."],petro:["\u041F\u0435\u0442\u0440\u043E\u043F\u0430\u0432\u043B\u043E\u0432\u0441\u043A\u0430\u044F \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u044C",504,-1234,112,74,"\u0417\u0430\u043B\u043E\u0436\u0435\u043D\u0430 27 \u043C\u0430\u044F 1703 \u0433\u043E\u0434\u0430 \u043F\u043E \u043D\u043E\u0432\u043E\u043C\u0443 \u0441\u0442\u0438\u043B\u044E. \u042D\u0442\u043E\u0442 \u0434\u0435\u043D\u044C \u0441\u0447\u0438\u0442\u0430\u044E\u0442 \u0434\u043D\u0451\u043C \u0440\u043E\u0436\u0434\u0435\u043D\u0438\u044F \u041F\u0435\u0442\u0435\u0440\u0431\u0443\u0440\u0433\u0430."],avrora:["\u041A\u0440\u0435\u0439\u0441\u0435\u0440 \xAB\u0410\u0432\u0440\u043E\u0440\u0430\xBB",1718,-1829,82,30,"\u0425\u043E\u043B\u043E\u0441\u0442\u043E\u0439 \u0432\u044B\u0441\u0442\u0440\u0435\u043B \u0435\u0433\u043E \u043F\u0443\u0448\u043A\u0438 \u043E\u0441\u0435\u043D\u044C\u044E 1917 \u0433\u043E\u0434\u0430 \u0441\u0442\u0430\u043B \u0441\u0438\u0433\u043D\u0430\u043B\u043E\u043C \u043A \u0448\u0442\u0443\u0440\u043C\u0443 \u0417\u0438\u043C\u043D\u0435\u0433\u043E."],spas:["\u0421\u043F\u0430\u0441 \u043D\u0430 \u041A\u0440\u043E\u0432\u0438",1219,-118,76,56,"\u0421\u0442\u043E\u0438\u0442 \u043D\u0430 \u0442\u043E\u043C \u043C\u0435\u0441\u0442\u0435, \u0433\u0434\u0435 \u0432 \u043C\u0430\u0440\u0442\u0435 1881 \u0433\u043E\u0434\u0430 \u0441\u043C\u0435\u0440\u0442\u0435\u043B\u044C\u043D\u043E \u0440\u0430\u043D\u0438\u043B\u0438 \u0410\u043B\u0435\u043A\u0441\u0430\u043D\u0434\u0440\u0430 II. \u0412\u044B\u0441\u043E\u0442\u0430 81 \u043C\u0435\u0442\u0440."],kazan:["\u041A\u0430\u0437\u0430\u043D\u0441\u043A\u0438\u0439 \u0441\u043E\u0431\u043E\u0440",985,520,92,60,"\u0415\u0433\u043E \u043F\u043E\u0441\u0442\u0440\u043E\u0438\u043B \u0410\u043D\u0434\u0440\u0435\u0439 \u0412\u043E\u0440\u043E\u043D\u0438\u0445\u0438\u043D. \u0412 1813 \u0433\u043E\u0434\u0443 \u0437\u0434\u0435\u0441\u044C \u043F\u043E\u0445\u043E\u0440\u043E\u043D\u0438\u043B\u0438 \u041A\u0443\u0442\u0443\u0437\u043E\u0432\u0430."],marind:["\u041C\u0430\u0440\u0438\u0438\u043D\u0441\u043A\u0438\u0439 \u0434\u0432\u043E\u0440\u0435\u0446",155,919,90,44,"\u0421\u0432\u0430\u0434\u0435\u0431\u043D\u044B\u0439 \u043F\u043E\u0434\u0430\u0440\u043E\u043A \u041D\u0438\u043A\u043E\u043B\u0430\u044F I \u0434\u043E\u0447\u0435\u0440\u0438 \u041C\u0430\u0440\u0438\u0438, \u0432 \u0435\u0451 \u0447\u0435\u0441\u0442\u044C \u0438 \u043D\u0430\u0437\u0432\u0430\u043D."],nikol:["\u041D\u0438\u043A\u043E\u043B\u044C\u0441\u043A\u0438\u0439 \u043C\u043E\u0440\u0441\u043A\u043E\u0439 \u0441\u043E\u0431\u043E\u0440",-385,1837,85,56,"\u0421\u043E\u0431\u043E\u0440 \u043C\u043E\u0440\u044F\u043A\u043E\u0432 \u0438 \u043E\u0434\u0438\u043D \u0438\u0437 \u0441\u0430\u043C\u044B\u0445 \u044F\u0440\u043A\u0438\u0445 \u043F\u0430\u043C\u044F\u0442\u043D\u0438\u043A\u043E\u0432 \u0435\u043B\u0438\u0437\u0430\u0432\u0435\u0442\u0438\u043D\u0441\u043A\u043E\u0433\u043E \u0431\u0430\u0440\u043E\u043A\u043A\u043E."],troic:["\u0422\u0440\u043E\u0438\u0446\u0435-\u0418\u0437\u043C\u0430\u0439\u043B\u043E\u0432\u0441\u043A\u0438\u0439 \u0441\u043E\u0431\u043E\u0440",-64,2510,90,64,"\u041F\u043E\u043B\u043A\u043E\u0432\u043E\u0439 \u0441\u043E\u0431\u043E\u0440 \u043B\u0435\u0439\u0431-\u0433\u0432\u0430\u0440\u0434\u0438\u0438 \u0418\u0437\u043C\u0430\u0439\u043B\u043E\u0432\u0441\u043A\u043E\u0433\u043E \u043F\u043E\u043B\u043A\u0430, \u043E\u0442\u0441\u044E\u0434\u0430 \u0438 \u0438\u043C\u044F."],lavra:["\u0410\u043B\u0435\u043A\u0441\u0430\u043D\u0434\u0440\u043E-\u041D\u0435\u0432\u0441\u043A\u0430\u044F \u043B\u0430\u0432\u0440\u0430",4553,1993,105,60,"\u041F\u0435\u0440\u0432\u044B\u0439 \u0438 \u0441\u0430\u043C\u044B\u0439 \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u043C\u043E\u043D\u0430\u0441\u0442\u044B\u0440\u044C \u0433\u043E\u0440\u043E\u0434\u0430. \u041B\u0430\u0432\u0440\u043E\u0439 \u043E\u043D \u0441\u0442\u0430\u043B \u0432 1797 \u0433\u043E\u0434\u0443."],tavr:["\u0422\u0430\u0432\u0440\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0434\u0432\u043E\u0440\u0435\u0446",3847,-1001,100,46,"\u041F\u043E\u0441\u0442\u0440\u043E\u0435\u043D \u0418\u0432\u0430\u043D\u043E\u043C \u0421\u0442\u0430\u0440\u043E\u0432\u044B\u043C \u0434\u043B\u044F \u043A\u043D\u044F\u0437\u044F \u041F\u043E\u0442\u0451\u043C\u043A\u0438\u043D\u0430. \u0421 1906 \u0433\u043E\u0434\u0430 \u0437\u0434\u0435\u0441\u044C \u0437\u0430\u0441\u0435\u0434\u0430\u043B\u0430 \u0413\u043E\u0441\u0443\u0434\u0430\u0440\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F \u0434\u0443\u043C\u0430."],smol:["\u0421\u043C\u043E\u043B\u044C\u043D\u044B\u0439 \u0441\u043E\u0431\u043E\u0440",4932,-1102,100,72,"\u0420\u0430\u0441\u0442\u0440\u0435\u043B\u043B\u0438 \u0437\u0430\u0434\u0443\u043C\u0430\u043B \u0440\u044F\u0434\u043E\u043C \u043E\u0433\u0440\u043E\u043C\u043D\u0443\u044E \u043A\u043E\u043B\u043E\u043A\u043E\u043B\u044C\u043D\u044E, \u043D\u043E \u0435\u0451 \u0442\u0430\u043A \u0438 \u043D\u0435 \u043F\u043E\u0441\u0442\u0440\u043E\u0438\u043B\u0438."],mram:["\u041C\u0440\u0430\u043C\u043E\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440\u0435\u0446",1097,-686,85,44,"\u0421 1992 \u0433\u043E\u0434\u0430 \u044D\u0442\u043E \u0444\u0438\u043B\u0438\u0430\u043B \u0420\u0443\u0441\u0441\u043A\u043E\u0433\u043E \u043C\u0443\u0437\u0435\u044F."],mihz:["\u041C\u0438\u0445\u0430\u0439\u043B\u043E\u0432\u0441\u043A\u0438\u0439 \u0437\u0430\u043C\u043E\u043A",1712,-155,88,48,"\u041F\u0430\u0432\u0435\u043B I \u043F\u043E\u0441\u0442\u0440\u043E\u0438\u043B \u0435\u0433\u043E \u043A\u0430\u043A \u0437\u0430\u043C\u043E\u043A \u043D\u0430 \u0432\u043E\u0434\u0435 \u0438 \u0431\u044B\u043B \u0443\u0431\u0438\u0442 \u0437\u0434\u0435\u0441\u044C \u0432 \u043C\u0430\u0440\u0442\u0435 1801 \u0433\u043E\u0434\u0430."],blag:["\u0411\u043B\u0430\u0433\u043E\u0432\u0435\u0449\u0435\u043D\u0441\u043A\u0438\u0439 \u043C\u043E\u0441\u0442",-965,481,105,42,"\u041F\u0435\u0440\u0432\u044B\u0439 \u043F\u043E\u0441\u0442\u043E\u044F\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0447\u0435\u0440\u0435\u0437 \u041D\u0435\u0432\u0443. \u0415\u0433\u043E \u043E\u0442\u043A\u0440\u044B\u043B\u0438 \u0432 1850 \u0433\u043E\u0434\u0443."],birzh:["\u0411\u0438\u0440\u0436\u0435\u0432\u043E\u0439 \u043C\u043E\u0441\u0442",-205,-792,95,40,"\u0414\u043E 1989 \u0433\u043E\u0434\u0430 \u043D\u0430\u0437\u044B\u0432\u0430\u043B\u0441\u044F \u043C\u043E\u0441\u0442\u043E\u043C \u0421\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u0435\u0439."],tuch:["\u0422\u0443\u0447\u043A\u043E\u0432 \u043C\u043E\u0441\u0442",-1200,-1130,95,40,"\u041F\u0435\u0440\u0435\u043A\u0438\u043D\u0443\u0442 \u0447\u0435\u0440\u0435\u0437 \u041C\u0430\u043B\u0443\u044E \u041D\u0435\u0432\u0443 \u0441 \u0412\u0430\u0441\u0438\u043B\u044C\u0435\u0432\u0441\u043A\u043E\u0433\u043E \u043E\u0441\u0442\u0440\u043E\u0432\u0430 \u043D\u0430 \u041F\u0435\u0442\u0440\u043E\u0433\u0440\u0430\u0434\u0441\u043A\u0443\u044E \u0441\u0442\u043E\u0440\u043E\u043D\u0443."],troim:["\u0422\u0440\u043E\u0438\u0446\u043A\u0438\u0439 \u043C\u043E\u0441\u0442",1138,-1088,120,44,"\u0414\u043E 1965 \u0433\u043E\u0434\u0430 \u0431\u044B\u043B \u0441\u0430\u043C\u044B\u043C \u0434\u043B\u0438\u043D\u043D\u044B\u043C \u0432 \u0433\u043E\u0440\u043E\u0434\u0435: 582 \u043C\u0435\u0442\u0440\u0430."],liter:["\u041B\u0438\u0442\u0435\u0439\u043D\u044B\u0439 \u043C\u043E\u0441\u0442",2364,-1398,115,44,"\u0421\u0442\u043E\u0438\u0442 \u043D\u0430\u0434 \u0441\u0430\u043C\u044B\u043C \u0433\u043B\u0443\u0431\u043E\u043A\u0438\u043C \u043C\u0435\u0441\u0442\u043E\u043C \u041D\u0435\u0432\u044B: \u0442\u0430\u043C \u0434\u043E 24 \u043C\u0435\u0442\u0440\u043E\u0432."],ohta:["\u0411\u043E\u043B\u044C\u0448\u0435\u043E\u0445\u0442\u0438\u043D\u0441\u043A\u0438\u0439 \u043C\u043E\u0441\u0442",5257,-412,115,48,"\u041A\u043E\u0433\u0434\u0430-\u0442\u043E \u043D\u043E\u0441\u0438\u043B \u0438\u043C\u044F \u041F\u0435\u0442\u0440\u0430 \u0412\u0435\u043B\u0438\u043A\u043E\u0433\u043E. \u041C\u0430\u0448\u0438\u043D\u044B \u0435\u0434\u0443\u0442 \u043F\u043E \u043D\u0438\u0437\u0443, \u043C\u0435\u0436\u0434\u0443 \u0441\u0442\u0430\u043B\u044C\u043D\u044B\u043C\u0438 \u0430\u0440\u043A\u0430\u043C\u0438."],kunst:["\u041A\u0443\u043D\u0441\u0442\u043A\u0430\u043C\u0435\u0440\u0430",-153,-282,70,44,"\u041F\u0435\u0440\u0432\u044B\u0439 \u0432 \u0420\u043E\u0441\u0441\u0438\u0438 \u043F\u0443\u0431\u043B\u0438\u0447\u043D\u044B\u0439 \u043C\u0443\u0437\u0435\u0439. \u0415\u0433\u043E \u043E\u0441\u043D\u043E\u0432\u0430\u043B \u041F\u0451\u0442\u0440 I \u0432 1714 \u0433\u043E\u0434\u0443."],zinger:["\u0414\u043E\u043C \u0417\u0438\u043D\u0433\u0435\u0440\u0430",1054,350,60,48,"\u041F\u043E\u0441\u0442\u0440\u043E\u0435\u043D \u043A 1904 \u0433\u043E\u0434\u0443 \u0434\u043B\u044F \u043A\u043E\u043C\u043F\u0430\u043D\u0438\u0438 \u0448\u0432\u0435\u0439\u043D\u044B\u0445 \u043C\u0430\u0448\u0438\u043D. \u0421 1938 \u0433\u043E\u0434\u0430 \u0437\u0434\u0435\u0441\u044C \xAB\u0414\u043E\u043C \u043A\u043D\u0438\u0433\u0438\xBB."],lahta:["\u041B\u0430\u0445\u0442\u0430-\u0446\u0435\u043D\u0442\u0440",-7206,-5358,170,190,"\u0411\u0430\u0448\u043D\u044F \u0432 462 \u043C\u0435\u0442\u0440\u0430, \u0441\u0430\u043C\u043E\u0435 \u0432\u044B\u0441\u043E\u043A\u043E\u0435 \u0437\u0434\u0430\u043D\u0438\u0435 \u0415\u0432\u0440\u043E\u043F\u044B."],arena:["\u0413\u0430\u0437\u043F\u0440\u043E\u043C \u0410\u0440\u0435\u043D\u0430",-4810,-3757,210,95,"\u0421\u0442\u0430\u0434\u0438\u043E\u043D \u043D\u0430 \u041A\u0440\u0435\u0441\u0442\u043E\u0432\u0441\u043A\u043E\u043C \u043E\u0441\u0442\u0440\u043E\u0432\u0435 \u043F\u0440\u0438\u0434\u0443\u043C\u0430\u043B \u044F\u043F\u043E\u043D\u0441\u043A\u0438\u0439 \u0430\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u043E\u0440 \u041A\u0438\u0441\u0451 \u041A\u0443\u0440\u043E\u043A\u0430\u0432\u0430."]};for(let i in Mn)Mn[i]={k:i,im:Mn[i][0],x:Mn[i][1],z:Mn[i][2],r:Mn[i][3],y:Mn[i][4],f:Mn[i][5]};xy={isaak:101,vsad:30,admir:72,dvor:47,strelka:32,petro:122,avrora:26,spas:81,kazan:71,nikol:62,troic:80,smol:94,zinger:62,lahta:462,arena:79,ohta:40};for(let i in Mn)Mn[i].vv=xy[i]||20;co={top:["\u0422\u043E\u043F-10 \u043C\u0435\u0441\u0442",["isaak","vsad","admir","dvor","dvmost","strelka","petro","avrora","spas","kazan"]],dvorcy:["\u0414\u0432\u043E\u0440\u0446\u044B \u0438 \u0441\u043E\u0431\u043E\u0440\u044B",["marind","nikol","troic","lavra","tavr","smol","mram","mihz"]],mosty:["\u041C\u043E\u0441\u0442\u044B \u0438 \u0432\u043E\u0434\u0430",["blag","dvmost","birzh","tuch","troim","liter","ohta"]],svoboda:["\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043F\u043E\u043B\u0451\u0442",null]};_y=(i,t,e,n)=>{let s=Math.atan2(e[1]-i.z,e[0]-i.x),o=(Math.atan2(n[1]-i.z,n[0]-i.x)-s)*t;return o=(o%Mh+Mh)%Mh,o>Mh-.02&&(o=0),[s,o]};bh=class{constructor(t,e,n){this.h=(a,c)=>Math.max(t.h(a,c),t.h(a+9,c),t.h(a-9,c),t.h(a,c+9),t.h(a,c-9)),this.P=null,this.M=[],this.n=0,this.i=0;let s=this.N=n?70:110,r=new pe;this.a=new Float32Array(s*3);let o=new Float32Array(s);for(let a=0;a<s;a++)o[a]=a/s;r.setAttribute("position",new mn(this.a,3)),r.setAttribute("f",new mn(o,1)),this.u={uT:se.uT,uPx:se.uPx,uA:{value:0},uS:{value:0}},this.t=new Ti(r,new Fe({uniforms:this.u,transparent:!0,depthWrite:!1,blending:ti,vertexShader:"attribute float f;uniform float uT,uPx,uS;varying float a;void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;float v=.5+.5*sin(f*38.-uT*6.);a=(.35+.65*v)*smoothstep(0.,.12,f)*(1.-smoothstep(.7,1.,f));gl_PointSize=clamp(uPx*(620.+520.*v)/max(4.,-m.z),2.5*uPx,34.*uPx);}",fragmentShader:"uniform float uA;varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;float g=exp(-d*d*5.)+.9*smoothstep(.42,.2,d);gl_FragColor=vec4(vec3(1.7,1.12,.28)*g*a*uA*(1.-smoothstep(.85,1.,d)),1.);}"})),this.t.frustumCulled=!1,this.t.visible=!1,e.add(this.t);let l=new ue(1,1,1,20,1,!0);l.translate(0,.5,0),this.g={value:0},this.st=new Xt(l,new Fe({uniforms:{...this.u,uG:this.g},transparent:!0,depthWrite:!1,side:Ne,blending:ti,vertexShader:"varying vec2 q;varying float k;void main(){q=uv;vec3 n=normalize(normalMatrix*normal);vec4 m=modelViewMatrix*vec4(position,1.);k=abs(dot(n,normalize(m.xyz)));gl_Position=projectionMatrix*m;}",fragmentShader:"uniform float uA,uT,uG;varying vec2 q;varying float k;void main(){float a=uG*smoothstep(0.,.05,q.y)*pow(1.-q.y,1.6)*k*k*(.8+.2*sin(q.y*40.-uT*3.));gl_FragColor=vec4(vec3(1.,.68,.16)*a*.75*uA,1.);}"})),this.st.frustumCulled=!1,this.st.visible=!1,e.add(this.st)}start(t,e){let n=innerWidth<innerHeight?1.3:1.12;t=t.map(s=>s.ish?s:{...s,r:s.r*n,ish:s}),this.M=t,this.n=0,this.ob=0,this.geroj=null,this.gt=0,this.vsego=t.length,this.kon=!1,this.stroj(e)}stop(){this.P=null,this.t.visible=this.st.visible=!1}stroj(t){let e=this.M.slice(this.n);e.length&&(this.b=this.n,this.P=yy(t,e,this.h),this.i=0)}najti(t){let e=this.P,n=1e9,s=this.i;for(let r=this.i;r<Math.min(e.length,this.i+30);r++){let o=Math.hypot(e[r].x-t.x,e[r].z-t.z);o<n&&(n=o,s=r)}this.i=s,this.otkl=n}tochka(t){let e=this.P,n=this.i;for(;n<e.length-1&&e[n].s<t;)n++;return e[n]}sled(){return this.M[this.n]}shag(t,e){if(!this.P)return-1;this.najti(e);let n=this.P,s=-1;if(this.n<this.M.length){let u=this.M[this.n],h=Math.hypot(u.x-e.x,u.z-e.z),d=n[this.i];(d.d&&d.k===this.n-this.b&&this.otkl<60||h<u.r+35)&&(s=this.n++)}if(this.otkl>90&&(this.tp=(this.tp||0)+t)>1.2&&this.n<this.M.length?(this.tp=0,this.stroj(e)):this.otkl<=90&&(this.tp=0),this.n>=this.M.length&&!this.kon){let u=this.M[this.M.length-1];(this.i>=n.length-6||Math.hypot(u.x-e.x,u.z-e.z)>u.r+260)&&(this.kon=!0)}let r=this.a,o=this.N,l=n[this.i].s+24,a=this.i;for(let u=0;u<o;u++){let h=l+u*5.5;for(;a<n.length-1&&n[a+1].s<h;)a++;let d=n[a],f=n[Math.min(n.length-1,a+1)],x=f.s>d.s?lo((h-d.s)/(f.s-d.s),0,1):0;r[u*3]=d.x+(f.x-d.x)*x,r[u*3+1]=d.y+(f.y-d.y)*x-1.3,r[u*3+2]=d.z+(f.z-d.z)*x,a>=n.length-1&&(r[u*3+1]=-50)}this.t.geometry.attributes.position.needsUpdate=!0,this.t.visible=!0,this.u.uA.value+=(1-this.u.uA.value)*Math.min(1,t*2);let c=this.sled();if(this.st.visible=!!c,c){let u=Math.hypot(c.x-e.x,c.z-e.z),h=Math.max(3.5,u*.006);this.g.value+=((c===this.geroj?0:lo((u-c.r-190)/170,0,1))-this.g.value)*Math.min(1,t*3),this.st.position.set(c.x,c.vv+8,c.z),this.st.scale.set(h,Math.max(320,u*.28),h)}return s}avto(t,e){let n=this.P,s=n[this.i].s,r=Math.max(24,t.v*.95),o=this.tochka(s+r),l=this.tochka(s+Math.max(16,t.v*.8)),a=o.x-t.x,c=o.z-t.z,u=Math.max(8,Math.hypot(a,c));return t.tempo=l.v*(e?1.45:1),[lo(-Fm(Math.atan2(-a,-c)-t.yaw)*1.9,-1,1),lo(Math.atan2(o.y-t.y,u)*1.9,-1,1)]}vid(t){let e=this.geroj;if(!e)return null;let n=Math.hypot(e.x-t.x,e.z-t.z),s=1-lo((n-e.r-200)/170,0,1);return s>0?{m:e,w:s}:null}podlet(t,e){this.gt+=t;let n=this.M[this.ob];if(!n)return null;let s=Math.hypot(n.x-e.x,n.z-e.z);return(!this.ob||this.gt>4.5)&&(this.n>this.ob||s<n.r+190&&(this.gt>6.5||!this.ob)&&Math.abs(Fm(Math.atan2(-(n.x-e.x),-(n.z-e.z))-e.yaw))<.6)?(this.ob++,this.gt=0,this.geroj=n,n):null}}});var Ua,Sh,ho,Th,On,vf,ur,wh,km=Be(()=>{xf();Ua=13400,Sh=9900,ho=(i,t,e)=>Math.max(t,Math.min(e,i)),Th="#ffc400",On=i=>document.querySelector(i),vf=(i,t)=>{for(let e=0;e<t.length;e+=2)e?i.lineTo(t[e],t[e+1]):i.moveTo(t[e],t[e+1]);i.closePath()},ur=(i,t,e,n)=>i+" "+(i%10===1&&i%100!==11?t:i%10>1&&i%10<5&&(i%100<10||i%100>20)?e:n),wh=class{constructor(t,e){this.PL=t,this.tel=e;let n=()=>new Path2D;this.zem=n();for(let s of t.land)for(let r of s)vf(this.zem,r);this.park=n();for(let s of t.parks)vf(this.park,s);this.dor=[n(),n(),n()];for(let s of t.dor){let r=this.dor[s[0]>=16?0:s[0]>=11?1:2],o=s[2];for(let l=0;l<o.length;l+=2)l?r.lineTo(o[l],o[l+1]):r.moveTo(o[l],o[l+1])}this.raj=t.raj.map(([s,r,o,l])=>{let a=n(),c=1e9,u=1e9,h=-1e9,d=-1e9;for(let f of l){vf(a,f);for(let x=0;x<f.length;x+=2)c=Math.min(c,f[x]),h=Math.max(h,f[x]),u=Math.min(u,f[x+1]),d=Math.max(d,f[x+1])}return{im:s,x:r,z:o,kk:l,p:a,a:c,b:u,c:h,d}}),this.mc=On("#mk"),this.mt=1,this.ryb=-1,this.im="",this.T=[],this.vybor=null,this.put=null,this.kart=On("#karta"),this.kc=On("#kcv"),this.otkryta=!1,this.S={x:0,z:-600,k:.05},this.vvod()}rajon(t,e){let n=null,s=1e9;for(let r of this.raj){if(t>r.a&&t<r.c&&e>r.b&&e<r.d){let l=!1;for(let a of r.kk)for(let c=0,u=a.length-2;c<a.length;u=c,c+=2)a[c+1]>e!=a[u+1]>e&&t<(a[u]-a[c])*(e-a[c+1])/(a[u+1]-a[c+1])+a[c]&&(l=!l);if(l)return r.im}let o=Math.hypot(r.x-t,r.z-e);o<s&&(s=o,n=r.im)}return n}fon(t,e,n){t.fillStyle="#4a45a8",t.fill(this.zem,"evenodd"),t.fillStyle="#2f7a78",t.fill(this.park),t.lineJoin=t.lineCap="round";let s=[1.7,1.15,.7],r=n?["#9d97ee","#7770cf",""]:["#c4bfff","#9a93ec","#756ecb"];for(let o=2;o>=0;o--)!r[o]||o===2&&e<.055||(t.strokeStyle=r[o],t.lineWidth=Math.max(s[o]*(n?.55:1)/e,[22,14,9][o]),t.stroke(this.dor[o]));t.strokeStyle="#ffffff70",t.lineWidth=(n?.8:1.6)/e,t.setLineDash([7/e,6/e]);for(let o of this.raj)t.stroke(o.p);t.setLineDash([])}mini(t,e,n){if(this.mt+=t,this.mt<.12)return;this.mt=0;let s=this.mc,r=Math.min(devicePixelRatio||1,2),o=Math.round(s.clientWidth*r),l=Math.round(s.clientHeight*r);if(!o)return;let a=s.getContext("2d"),c=11200,u=o/2/c,h=l>o*1.3,d=o/3400,f=(m,M,b)=>{let _=document.createElement("canvas");_.width=_.height=m;let y=_.getContext("2d");return y.fillStyle="#12105a",y.fillRect(0,0,m,m),y.translate(m/2,m/2),y.scale(M,M),this.fon(y,M,b),_};this.ryb!==o+l*1e4&&(this.ryb=o+l*1e4,s.width=o,s.height=l,this.base=f(o,u,!0),this.bl=h?f(Math.round(2*c*d/1.5),d/1.5,!0):null);let x=this.rajon(e.x,e.z);x!==this.im&&(this.im=x,On("#rajon").textContent=x+" \u0440\u0430\u0439\u043E\u043D"),a.setTransform(1,0,0,1,0,0),a.drawImage(this.base,0,0);let S=this.raj.find(m=>m.im===x);S&&(a.save(),a.beginPath(),a.rect(0,0,o,o),a.clip(),a.translate(o/2,o/2),a.scale(u,u),a.fillStyle="#ffffff3d",a.fill(S.p),a.strokeStyle="#fff",a.lineWidth=1.4*r/u,a.stroke(S.p),a.restore());let p=(m,M,b,_)=>{if(n.P){a.lineJoin="round",a.beginPath();for(let y=n.i;y<n.P.length;y+=_?2:5){let v=n.P[y];y===n.i?a.moveTo(m(v.x),M(v.z)):a.lineTo(m(v.x),M(v.z))}a.strokeStyle="#0b0838",a.lineWidth=(_?6:4)*r,a.stroke(),a.strokeStyle=Th,a.lineWidth=(_?3.2:2.2)*r,a.stroke(),n.M.forEach((y,v)=>{let g=m(y.x),T=M(y.z);a.fillStyle=v<n.n?"#bdb9f5":"#fff",a.strokeStyle="#0b0838",a.lineWidth=1.5*r,a.beginPath(),a.arc(g,T,(_?v===n.n?8:6:v===n.n?3.6:2.2)*r,0,7),_&&a.stroke(),a.fill()})}this.strelka(a,m(e.x),M(e.z),e.yaw,b*r)};if(p(m=>o/2+m*u,m=>o/2+m*u,7.5,!1),h){let m=o+3*r,M=l-m,b=o/2,_=m+M/2,y=this.bl.width,v=1.5;a.save(),a.beginPath(),a.rect(0,o,o,l-o),a.clip(),a.fillStyle="#12105a",a.fillRect(0,o,o,l-o),a.drawImage(this.bl,b-(y/2+e.x*d/v)*v,_-(y/2+e.z*d/v)*v,y*v,y*v),p(g=>b+(g-e.x)*d,g=>_+(g-e.z)*d,10,!0),a.fillStyle="#fff",a.fillRect(0,o,o,3*r),a.restore()}}strelka(t,e,n,s,r){t.save(),t.translate(e,n),t.rotate(-s),t.fillStyle="#ffc40040",t.beginPath(),t.moveTo(0,0),t.arc(0,0,r*3.4,-Math.PI/2-.45,-Math.PI/2+.45),t.fill(),t.fillStyle=Th,t.strokeStyle="#0b0838",t.lineWidth=r*.3,t.beginPath(),t.moveTo(0,-r*1.35),t.lineTo(r*.95,r*.9),t.lineTo(0,r*.4),t.lineTo(-r*.95,r*.9),t.closePath(),t.stroke(),t.fill(),t.restore()}otkr(t,e){this.po=t,this.otkryta=!0,this.kart.hidden=!1,document.body.classList.add("naKarte"),this.T0=null,e.P&&!e.kon?(this.T0=this.T=e.M.slice(e.n).map(n=>n.ish||n),this.vybor=null):e.P?this.T.length||this.vzyat("top"):(this.T=[],this.vybor="svoboda"),this.razm(),this.vmestit(),this.spisok(),On("#kzak").focus({preventScroll:!0})}zakr(){this.otkryta=!1,this.kart.hidden=!0,document.body.classList.remove("naKarte"),this.zakryli?.()}razm(){let t=this.kc,e=this.D=Math.min(devicePixelRatio||1,2);this.w=t.clientWidth,this.h=t.clientHeight,t.width=this.w*e,t.height=this.h*e;let n=On("#kverh").getBoundingClientRect(),s=On("#kniz").getBoundingClientRect();this.pol=innerWidth>820||innerHeight<=560&&innerWidth>=560?{l:s.right+20,v:30,p:90,n:30}:{l:30,v:n.bottom+30,p:78,n:innerHeight-s.top+30},this.min=Math.min(this.w,this.h)/2/Ua*.8,this.ris()}vmestit(){let t=[...this.T,this.po],e=1e9,n=1e9,s=-1e9,r=-1e9;for(let u of t)e=Math.min(e,u.x),s=Math.max(s,u.x),n=Math.min(n,u.z),r=Math.max(r,u.z);let o=this.pol,l=this.w-o.l-o.p,a=this.h-o.v-o.n,c=ho(Math.min(l/Math.max(s-e,this.T.length?1500:3600),a/Math.max(r-n,this.T.length?1500:3600))*.86,this.min,.22);this.S={k:c,x:(e+s)/2-(o.l+l/2-this.w/2)/c,z:(n+r)/2-(o.v+a/2-this.h/2)/c},this.ris()}vzyat(t){this.vybor=t;let e=co[t][1];this.T=e?e.map(n=>Mn[n]):[]}ris(){this.ramka||(this.ramka=requestAnimationFrame(()=>{this.ramka=0,this.ris_()}))}e(t,e){let n=this.S;return[(t-n.x)*n.k+this.w/2,(e-n.z)*n.k+this.h/2]}ris_(){let t=this.kc,e=t.getContext("2d"),n=this.D,s=this.S,r=s.k;e.setTransform(n,0,0,n,0,0),e.fillStyle="#12105a",e.fillRect(0,0,this.w,this.h),e.translate(this.w/2,this.h/2),e.scale(r,r),e.translate(-s.x,-s.z),this.fon(e,r),e.setTransform(n,0,0,n,0,0);let o=["#kmas","#kzak","#kverh","#kniz","#kosm"].map(y=>{let v=On(y).getBoundingClientRect();return[v.left-4,v.top-4,v.width+8,v.height+8]}),l="Geologica,sans-serif",a=(y,v,g,T)=>{for(let A of o)if(y<A[0]+A[2]&&y+g>A[0]&&v<A[1]+A[3]&&v+T>A[1])return!1;return!0},c=(y,v,g,T)=>a(y,v,g,T)&&!!o.push([y,v,g,T]),u=y=>[[21,-12],[-21-y,-12],[-y/2,18],[-y/2,-42],[17,-34],[-17-y,-34],[17,10],[-17-y,10]],h=(y,v,g,T,A)=>{e.font=T,e.lineWidth=5,e.lineJoin="round",e.strokeStyle="#1a1660",e.strokeText(y,v,g),e.fillStyle=A,e.fillText(y,v,g)},d=this.T.map(y=>this.e(y.x,y.z)),f=this.e(this.po.x,this.po.z);d.length&&(e.strokeStyle="#0b0838",e.lineWidth=8,e.lineJoin="round",e.beginPath(),e.moveTo(...f),d.forEach(y=>e.lineTo(...y)),e.stroke(),e.strokeStyle=Th,e.lineWidth=4,e.stroke()),e.textBaseline="middle",o.push([f[0]-16,f[1]-16,32,32]),d.forEach(y=>o.push([y[0]-16,y[1]-16,32,32]));let x=(y,[v,g],T)=>{e.font=(T?"650 ":"500 ")+"17px "+l;let A=e.measureText(y.im).width;for(let[w,R]of u(A))if(v+w>4&&v+w+A<this.w-4&&c(v+w-2,g+R,A+4,24))return e.textAlign="left",h(y.im,v+w,g+R+12,e.font,T?"#ffe28a":"#fff"),!0;return!1},S=Object.values(Mn).filter(y=>!this.T.includes(y)).map(y=>{let v=this.e(y.x,y.z);return[v[0]-8,v[1]-8,16,16,y]}),p=o.length;o.push(...S);let m=this.T.filter((y,v)=>!x(y,d[v],!0));o.splice(p,S.length);let M=o.length;m.forEach(y=>x(y,this.e(y.x,y.z),!0));let b=new Set(S.filter(y=>o.slice(M).some(v=>v[0]<y[0]+y[2]&&v[0]+v[2]>y[0]&&v[1]<y[1]+y[3]&&v[1]+v[3]>y[1])).map(y=>y[4]));S.forEach(y=>b.has(y[4])||o.push(y));let _=[];this.zn=[];for(let y of Object.values(Mn)){if(b.has(y))continue;let v=this.e(y.x,y.z);this.zn.push([y,v]),!this.T.includes(y)&&(e.fillStyle="#fff",e.strokeStyle="#0b0838",e.lineWidth=2.5,e.beginPath(),e.arc(v[0],v[1],r>.04?6.5:4.5,0,7),e.stroke(),e.fill(),r>.05&&_.push([y,v]))}e.font="500 17px "+l;for(let y of _)y[2]=u(e.measureText(y[0].im).width).map(([v,g])=>[y[1][0]+v,y[1][1]+g,e.measureText(y[0].im).width]).filter(([v,g,T])=>v>4&&v+T<this.w-4);for(;_.length;){for(let A of _)A[2]=A[2].filter(([w,R,C])=>a(w-2,R,C+4,24));_.sort((A,w)=>A[2].length-w[2].length);let[y,,v]=_.shift();if(!v.length)continue;let g=v[0],T=1e9;for(let A of v){let w=0;for(let R of _){let C=R[2].filter(([E,I,N])=>!(E-2<A[0]+A[2]+2&&E+N+2>A[0]-2&&I<A[1]+24&&I+24>A[1])).length;C<R[2].length&&(w+=C?1/C:20)}w<T-.01&&(T=w,g=A)}o.push([g[0]-2,g[1],g[2]+4,24]),e.textAlign="left",h(y.im,g[0],g[1]+12,"500 17px "+l,"#fff")}e.textAlign="center";for(let y of this.raj){let v=this.e(y.x,y.z);e.font="600 18px "+l;let g=e.measureText(y.im).width;r<.2&&v[0]>g/2&&v[0]<this.w-g/2&&c(v[0]-g/2,v[1]-12,g,24)&&h(y.im,v[0],v[1],e.font,"#cfcbff")}this.strelka(e,f[0],f[1],this.po.yaw,13),d.forEach((y,v)=>{e.fillStyle=Th,e.strokeStyle="#0b0838",e.lineWidth=3,e.beginPath(),e.arc(y[0],y[1],15,0,7),e.stroke(),e.fill(),e.fillStyle="#0b0838",e.font="750 17px "+l,e.textAlign="center",e.fillText(v+1,y[0],y[1]+1)})}spisok(){document.querySelectorAll("#kniz [data-m]").forEach(t=>t.setAttribute("aria-pressed",this.vybor===t.dataset.m)),On("#kub").disabled=!this.T.length,On("#kpod").textContent=this.vybor==="svoboda"||!this.T.length?"\u041F\u043E\u0441\u0442\u0430\u0432\u044C \u0442\u043E\u0447\u043A\u0438 \u043D\u0430 \u043A\u0430\u0440\u0442\u0435, \u0438 \u043F\u043E \u043D\u0438\u043C \u043B\u044F\u0436\u0435\u0442 \u043C\u0430\u0440\u0448\u0440\u0443\u0442.":this.vybor?`${ur(this.T.length,"\u043C\u0435\u0441\u0442\u043E","\u043C\u0435\u0441\u0442\u0430","\u043C\u0435\u0441\u0442")} \u043F\u043E \u043F\u043E\u0440\u044F\u0434\u043A\u0443. \u0421\u0432\u043E\u0451 \u043C\u0435\u0441\u0442\u043E \u0434\u043E\u0431\u0430\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u043F\u0440\u044F\u043C\u043E \u043D\u0430 \u043A\u0430\u0440\u0442\u0435.`:`\u0412 \u043C\u0430\u0440\u0448\u0440\u0443\u0442\u0435 ${ur(this.T.length,"\u0442\u043E\u0447\u043A\u0430","\u0442\u043E\u0447\u043A\u0438","\u0442\u043E\u0447\u0435\u043A")}. \u041B\u0438\u0448\u043D\u044F\u044F \u0443\u0431\u0438\u0440\u0430\u0435\u0442\u0441\u044F \u043A\u0430\u0441\u0430\u043D\u0438\u0435\u043C.`}shelk(t,e){let n=-1,s=24;if(this.T.forEach((r,o)=>{let l=this.e(r.x,r.z),a=Math.hypot(l[0]-t,l[1]-e);a<s&&(s=a,n=o)}),n>=0)this.T=this.T.filter((r,o)=>o!==n);else{let r=null;s=22;for(let[c,u]of this.zn){let h=Math.hypot(u[0]-t,u[1]-e);h<s&&(s=h,r=c)}let o=this.S,l=ho((t-this.w/2)/o.k+o.x,-Sh,Sh),a=ho((e-this.h/2)/o.k+o.z,-Sh,Sh);if(this.T.length>=30)return;this.T=[...this.T,r||{im:"\u0422\u0432\u043E\u044F \u0442\u043E\u0447\u043A\u0430",x:l,z:a,r:70,y:55,f:this.rajon(l,a)+" \u0440\u0430\u0439\u043E\u043D"}]}this.vybor=this.T.length?null:"svoboda",this.spisok(),this.ris()}mas(t,e=this.w/2,n=this.h/2){let s=this.S,r=(e-this.w/2)/s.k+s.x,o=(n-this.h/2)/s.k+s.z;s.k=ho(s.k*t,this.min,.6),s.x=r-(e-this.w/2)/s.k,s.z=o-(n-this.h/2)/s.k,this.kraj()}kraj(){let t=this.S;t.x=ho(t.x,-Ua,Ua),t.z=ho(t.z,-Ua,Ua),this.ris()}vvod(){let t=this.kc,e=new Map,n=0,s=0,r=0,o=!1,l=c=>{let u=t.getBoundingClientRect();return[c.clientX-u.left,c.clientY-u.top]};t.addEventListener("pointerdown",c=>{t.setPointerCapture(c.pointerId);let u=l(c);e.set(c.pointerId,u),e.size===1?(n=0,o=!1,[s,r]=u):o=!0}),t.addEventListener("pointermove",c=>{let u=e.get(c.pointerId);if(!u)return;let h=l(c);if(e.size===1)n=Math.max(n,Math.hypot(h[0]-s,h[1]-r)),n>8&&(this.S.x-=(h[0]-u[0])/this.S.k,this.S.z-=(h[1]-u[1])/this.S.k,this.kraj());else{let d=[...e].find(([S])=>S!==c.pointerId)[1],f=Math.hypot(u[0]-d[0],u[1]-d[1]),x=Math.hypot(h[0]-d[0],h[1]-d[1]);this.S.x-=(h[0]-u[0])/2/this.S.k,this.S.z-=(h[1]-u[1])/2/this.S.k,f>10&&this.mas(x/f,(h[0]+d[0])/2,(h[1]+d[1])/2)}e.set(c.pointerId,h)});let a=c=>{e.has(c.pointerId)&&(e.delete(c.pointerId),!e.size&&!o&&n<=8&&c.type==="pointerup"&&this.shelk(s,r))};t.addEventListener("pointerup",a),t.addEventListener("pointercancel",a),t.addEventListener("wheel",c=>{c.preventDefault(),this.mas(Math.exp(-c.deltaY*(c.deltaMode?.05:.0016)),...l(c))},{passive:!1}),On("#kpl").onclick=()=>this.mas(1.5),On("#kmi").onclick=()=>this.mas(1/1.5),On("#kzak").onclick=()=>this.zakr(),On("#kub").onclick=()=>{this.T=[],this.vybor="svoboda",this.spisok(),this.ris()},document.querySelectorAll("#kniz [data-m]").forEach(c=>c.onclick=()=>{this.vzyat(c.dataset.m),this.spisok(),this.vmestit()}),On("#klet").onclick=()=>{let c=this.T,u=this.vybor,h=c===this.T0;this.zakr(),h||this.lety?.(c,u)},addEventListener("keydown",c=>{if(this.otkryta){if(c.key==="Escape"){this.zakr();return}if(c.key==="Tab"){let u=[...this.kart.querySelectorAll("button:not(:disabled)")],h=u[0],d=u[u.length-1];c.shiftKey&&document.activeElement===h?(c.preventDefault(),d.focus()):!c.shiftKey&&document.activeElement===d&&(c.preventDefault(),h.focus())}}}),addEventListener("resize",()=>{this.otkryta&&this.razm()})}}});var by=Om(()=>{en();Hp();qp();Yp();$p();Qp();ni();Sm();Us();xh();ju();Cm();Pm();Dm();Um();xf();km();cf();var Ee=i=>document.querySelector(i),Fa=i=>new Ut(i),zs=(i,t,e)=>new B(i,t,e),bn=(i,t,e)=>Math.max(t,Math.min(e,i)),$i=i=>i*i*(3-2*i),za=new URLSearchParams(location.search),Ri=matchMedia("(pointer:coarse)").matches,mi=matchMedia("(prefers-reduced-motion:reduce)").matches,ai=za.get("q")==="low",zm=za.get("q")==="foto",ji=zm?{karta:4096,tap:4,otr:512,ms:0,cherez:!1,px:1,sloi:20,ten:2048,aa:0,isk:2500,sn:7e3}:ai?{karta:2048,tap:3,otr:256,ms:0,cherez:!0,px:1,sloi:8,ten:1024,aa:0,isk:1500,sn:2500}:Ri?{karta:2048,tap:5,otr:512,ms:0,cherez:!0,px:Math.min(devicePixelRatio,1.5),sloi:14,ten:2048,aa:2,isk:2500,sn:4e3}:{karta:4096,tap:7,otr:1024,ms:4,cherez:!1,px:Math.min(devicePixelRatio,1.6),sloi:24,ten:4096,aa:4,isk:4e3,sn:9e3},Qt={rezh:ds[za.get("rezhim")]?za.get("rezhim"):"noch",igra:!1,siurp:0,gotovo:!1},ka=i=>new Promise(t=>setTimeout(t,i||0)),uo=i=>{Ee("#polosa i").style.transform=`scaleX(${i})`};async function My(){let i=async(z,tt)=>{let St=await fetch(z);if(!St.ok)throw Error(z);return St[tt]()},t=0,e=z=>z.then(tt=>(uo(++t/5*.6),tt)),[n,s,r,o,l]=await Promise.all([e(i("dannye/karta.json","json")),e(i("dannye/plan.json","json")),e(i("dannye/dal.bin","arrayBuffer")),e(i("dannye/kot.json","json")),e(new jo().loadAsync("kartinki/kover.webp"))]);l.colorSpace=xn,l.anisotropy=8;let a=new Kc({canvas:Ee("#mir"),antialias:!1,powerPreference:"high-performance"});a.toneMapping=tr,a.shadowMap.enabled=!0,a.shadowMap.type=Qs,a.shadowMap.autoUpdate=!1,a.info.autoReset=!1;let c=new Ur,u=new Dn(60,1,.8,17e3);await ka();let h=dm(n,c,ji);uo(.72),await ka();let d=[],f=[],x=_m(n,c,d),S=ym(c,x,f,n);S.dv.set(ds[Qt.rezh].most),om(n,c,h.MD,d);let p=am(r,c,h.MD),m=cm(s);uo(.78),await ka();let M=Rm(n,d,f,p);uo(.84),await ka();let b=Lm(c,n,M),_=bm(c,n,M,h,S,x,{slab:ai||Ri});{let z=[],tt=[];for(let Jt=0;Jt<h.fon.length;Jt+=2){z.push(h.fon[Jt],8.6,h.fon[Jt+1]);let ye=.75+We()*.5;tt.push(1.5*ye,.82*ye,.34*ye)}for(let Jt=0;Jt<S.lamp.length;Jt+=3)z.push(S.lamp[Jt],S.lamp[Jt+1],S.lamp[Jt+2]),tt.push(1.9,1.15,.55);Ra(c,z,tt,900);let St=[],vt=[];for(let Jt=0;Jt<m.length;Jt+=2){St.push(m[Jt],9,m[Jt+1]);let ye=.7+We()*.6;vt.push(1.5*ye,.8*ye,.33*ye)}Ra(c,St,vt,1100);let Wt=[],Kt=[];for(let Jt=0;Jt<S.gir.length;Jt+=3)Wt.push(S.gir[Jt],S.gir[Jt+1],S.gir[Jt+2]),Kt.push(1.7,.95,.35);Wt.length&&Ra(c,Wt,Kt,420)}pm(c,h.mash);let y=Nm(c,x),v=Am();c.add(v);let g=new Te,T=new Te;g.rotation.order="YXZ";let A=Ip(l);A.rotation.y=Math.PI/2;let w=$u(o,ji.sloi);w.G.position.set(0,.1,-.1);let R=new Te;R.add(A),T.add(R,w.G),g.add(T),c.add(g);let C=[g];c.add(Em(ji,C));let E=9,I=zs(1e9,0,0),N=z=>{if(E+=z,E<.4&&I.distanceTo(u.position)<300)return;E=0,I.copy(u.position),C.length=1,C.push(..._.obj),_.set(u.position.x,u.position.z);let tt=ai?4500:Ri?4800:7600,St=Ri||ai?1e3:2200,vt=Ri||ai?1800:3400;for(let Kt of p.pl){let Jt=Math.hypot(Kt.x-u.position.x,Kt.z-u.position.z);Kt.m.visible=Jt<tt,Kt.m.geometry=Jt<vt?p.g:p.g0,Kt.m.visible&&Jt>St&&C.push(Kt.m)}let Wt=Ri||ai?330:560;for(let Kt of b){let Jt=Math.hypot(Kt.x-u.position.x,Kt.z-u.position.z),ye=Jt<Wt;Kt.m[0].visible=ye,Kt.m[1].visible=!ye&&Jt<4200,ye?C.push(Kt.m[0]):Jt>St&&C.push(Kt.m[1])}},D=new ea("#fff",1);D.castShadow=!0,D.shadow.mapSize.set(ji.ten,ji.ten),Object.assign(D.shadow.camera,{left:-1e3,right:1e3,top:1e3,bottom:-1e3,near:100,far:4200}),D.shadow.bias=-6e-4,D.shadow.normalBias=1.2,D.target.position.set(150,0,0),c.add(D,D.target);let k=new Ko("#fff","#fff",1);c.add(k);let O=Im(c,ji.sn),U=new _h(c,ji.isk,ai?260:330),V=ds[Qt.rezh],J=null,it=null,dt=0,W=0,st={},pt=z=>{V=z,se.uNoch.value=z.noch,se.uOkna.value=z.okna,se.uSneg.value=z.sneg,se.uFlud.value=z.flud,se.uTum.value.fromArray(z.tum);for(let[tt,St]of[["uTumC","tumC"],["uTumS","tumS"],["uSolC","solC"],["uNebo","nebo"],["uGor","gor"],["uObl","obl"],["uZem","zem"],["uVodC","vod"],["uSol","sol"]])se[tt].value.copy(z[St]);se.uZv.value=z.zv,se.uDisk.value=z.disk,se.uLed.value=z.led,D.color.copy(z.solC),D.intensity=z.li,D.position.copy(z.sol).multiplyScalar(2200).add(D.target.position),k.color.copy(z.hs),k.groundColor.copy(z.hz),k.intensity=z.hi,a.toneMappingExposure=z.eks,at.strength=z.bl,c.environmentIntensity=z.env,O.u.uSn.value=z.sneg_,O.m.visible=z.sneg_>.02,S.dv.set(z.most),y.forEach(tt=>tt.g.visible=z.led<.3)},mt=new ch(a,new an(4,4,{type:fn,samples:ji.aa}));mt.addPass(new hh(c,u));let at=new ro(new ht(256,256),.5,.62,1);mt.addPass(at),mt.addPass(new uh);let ot=new $r(a),Lt=new Ur,Tt=z=>{if(!st[z]){let tt=V;pt(ds[z]);let St=se.uDisk.value;se.uDisk.value=0,Lt.add(v),st[z]=ot.fromScene(Lt,.02,.1,8e3).texture,c.add(v),se.uDisk.value=St,pt(tt)}return st[z]};c.environment=Tt(Qt.rezh),pt(ds[Qt.rezh]),a.shadowMap.needsUpdate=!0,uo(.93),await ka();let kt=()=>document.querySelectorAll("[data-r]").forEach(z=>{let tt=z.dataset.r===Qt.rezh;z.setAttribute("aria-checked",tt),tt&&(Ee("#vypv>.kn b").textContent=z.textContent.trim(),Ee("#vypv>.kn path").setAttribute("d",{belaya:"M13 8.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zM13 2v2.5M13 21.5V24M2 13h2.5M21.5 13H24M5.2 5.2l1.8 1.8M19 19l1.8 1.8M20.8 5.2L19 7M7 19l-1.8 1.8",zima:"M13 2.5v21M3.9 7.750l18.2 10.5M22.1 7.750L3.9 18.250M10 4.5l3 3 3-3M10 21.5l3-3 3 3"}[Qt.rezh]||"M21 15.5A9 9 0 0 1 10.5 5 9 9 0 1 0 21 15.5z"))}),ee=z=>{z!==Qt.rezh&&(J=V,Qt.rezh=z,it=ds[z],dt=0,W=0,Tt(z),kt(),document.body.dataset.r=z)},ct=ji.px,yt=!ai,Mt=()=>{let z=innerWidth,tt=innerHeight;a.setPixelRatio(ct),a.setSize(z,tt,!1),mt.setPixelRatio(ct),mt.setSize(z,tt),at.setSize(z*ct/2,tt*ct/2),u.aspect=z/tt,u.fov=z<tt?74:60,u.updateProjectionMatrix(),se.uPx.value=tt*ct/900};addEventListener("resize",Mt),Mt(),at.enabled=yt;let Z=new vh(M),Ct=()=>{Z.dom[3]=innerWidth<innerHeight?-3.1:-3.42},Gt=new yh,Nt={},qt=null,ge=!1,ve=99,X=!1;Ct(),Z.yaw=Z.dom[3],addEventListener("resize",Ct);let $t=new bh(M,c,Ri),le=new wh(s,Ri),we=Ee("#itog"),bt=Ee("#iz"),Xe=[["perevorot",1.7],["bochka",1.5],["petlya",2],["potyag",1.9]],Ot=null,re=-1,F=-1;Qt.tryukov=0;let P=zs(0,0,0),$=(z,tt,St)=>(P.set(z,tt,St).project(u),{x:(P.x+1)/2*innerWidth,y:(1-P.y)/2*innerHeight,szadi:P.z>1}),H=()=>{let z=$(Z.x,Z.y+1.75,Z.z),tt=$(Z.x,Z.y+.1,Z.z);return{x:z.x,y:z.y,r:Math.max(46,Math.hypot(z.x-tt.x,z.y-tt.y)*.8),cy:(z.y+tt.y)/2}},Y=z=>{let tt=H();return Math.hypot(z.clientX-tt.x,z.clientY-tt.cy)<tt.r},lt=0,ft=()=>{let z;do z=Math.random()*6|0;while(z===F);F=z,Qt.myau=z,Gt.myau(z),Ee("#myau").textContent=["\u041C\u044F\u0443!","\u041C\u044F?","\u041C\u044F\u044F\u044F\u0443!","\u041C\u044F\u0432!","\u041C\u0440\u0440\u043C\u044F\u0443!","\u0423\u0440\u0440\u043C\u044F!"][z],Ee("#myau").classList.add("vid"),lt=1.5},K=z=>{if(!Ot){if(z===void 0){do z=Math.random()*4|0;while(z===re);mi&&(z=3)}re=z,Ot={n:z,t:0,d:Xe[z][1]},Qt.tryukov++,Qt.tryuk=Xe[z][0],ft()}},j=()=>{R.rotation.z=0,T.rotation.x=0,T.position.z=0,w.G.scale.set(1,1,1),w.G.position.y=.1},gt=z=>{if(!Ot)return;Ot.t+=z;let tt=bn(Ot.t/Ot.d,0,1);if(tt>=1){j(),Ot=null,jt.tryuk();return}let St=$i(tt),vt=Math.sin(tt*Math.PI);if(Ot.n===0)w.G.position.y=.1+vt*2.1,R.rotation.z=$i(bn((tt-.14)/.68,0,1))*6.2832;else if(Ot.n===1)T.rotation.z+=St*6.2832,T.position.y+=vt*.7;else if(Ot.n===2){let Wt=St*6.2832,Kt=2.1;T.rotation.x=Wt,T.position.y+=Kt*(1-Math.cos(Wt)),T.position.z=-Kt*Math.sin(Wt)}else{let Wt=Math.min(1,Math.sin(tt*Math.PI)*1.5);w.G.scale.set(1-.06*Wt,1-.26*Wt,1+.34*Wt)}},Rt=()=>{ve=0,Z.sam=!1,Z.tempo=0},G={ArrowLeft:"l",KeyA:"l",ArrowRight:"p",KeyD:"p",ArrowUp:"v",KeyW:"v",ArrowDown:"n",KeyS:"n",ShiftLeft:"b",ShiftRight:"b",Space:"b"};addEventListener("keydown",z=>{if(!Qt.igra||le.otkryta||z.target.closest?.("dialog,.menu"))return;if(z.code==="KeyT"&&!z.repeat){K();return}let tt=G[z.code];tt&&(z.code==="Space"&&z.target.closest?.("button")||(z.preventDefault(),Nt[tt]=1,tt!=="b"&&Rt()))}),addEventListener("keyup",z=>{let tt=G[z.code];tt&&(Nt[tt]=0)}),addEventListener("blur",()=>{for(let z in Nt)Nt[z]=0});let nt=Ee("#mir"),ut=Ee("#dj");nt.addEventListener("pointermove",z=>{if(qt&&qt.id===z.pointerId){let tt=z.clientX-qt.x,St=z.clientY-qt.y,vt=Math.hypot(tt,St),Wt=64;if(!qt.d&&vt<12)return;qt.d=1,vt>Wt&&(tt*=Wt/vt,St*=Wt/vt),qt.tx=tt/Wt,qt.ty=-St/Wt,ut.hidden=!1,ut.lastElementChild.style.transform=`translate(${tt}px,${St}px)`,Rt()}else z.pointerType==="mouse"&&nt.classList.toggle("kot",Y(z))}),nt.addEventListener("pointerdown",z=>{if(z.button)return;let tt=Y(z);if(!Qt.igra){tt&&Qt.gotovo&&K();return}if(nt.setPointerCapture(z.pointerId),qt){ge=z.pointerId;return}qt={id:z.pointerId,x:z.clientX,y:z.clientY,tx:0,ty:0,kot:tt},ut.style.left=z.clientX+"px",ut.style.top=z.clientY+"px",ut.lastElementChild.style.transform="",ut.hidden=tt,nt.classList.add("ved")});let _t=z=>{qt&&qt.id===z.pointerId&&(qt.kot&&!qt.d&&z.type==="pointerup"&&K(),qt=null,ut.hidden=!0,nt.classList.remove("ved")),ge===z.pointerId&&(ge=!1)};addEventListener("pointerup",_t),addEventListener("pointercancel",_t);let wt=Ee("#bystro");wt.addEventListener("pointerdown",z=>{X=!0});for(let z of["pointerup","pointercancel","pointerleave","lostpointercapture"])wt.addEventListener(z,()=>X=!1);wt.addEventListener("keydown",z=>{(z.code==="Space"||z.code==="Enter")&&(z.preventDefault(),X=!0)});for(let z of["keyup","blur"])wt.addEventListener(z,()=>X=!1);wt.addEventListener("contextmenu",z=>z.preventDefault()),document.querySelectorAll("[data-r]").forEach(z=>z.onclick=()=>{ee(z.dataset.r)}),kt(),document.body.dataset.r=Qt.rezh,document.addEventListener("visibilitychange",()=>Gt.tish(document.hidden)),Ee("#zvuk").onclick=z=>{let tt=!Gt.on;Gt.vkl(tt),z.currentTarget.setAttribute("aria-pressed",tt)};{let z=[...document.querySelectorAll(".vyp")],tt=vt=>z.forEach(Wt=>{let Kt=Wt.lastElementChild;Kt.hidden||(Kt.hidden=!0,Wt.firstElementChild.setAttribute("aria-expanded",!1),vt&&Wt.firstElementChild.focus())});for(let vt of z){let Wt=vt.firstElementChild,Kt=vt.lastElementChild;Wt.onclick=()=>{let Jt=Kt.hidden;tt(),Kt.hidden=!Jt,Wt.setAttribute("aria-expanded",Jt),Jt&&(Kt.querySelector("[aria-checked=true]")||Kt.querySelector("button")).focus({preventScroll:!0})},Kt.addEventListener("click",Jt=>{Jt.target.closest("[role=menuitemradio]")&&(tt(),Qt.igra&&nt.focus())}),Kt.addEventListener("keydown",Jt=>{let ye=Jt.code==="ArrowDown"?1:Jt.code==="ArrowUp"?-1:0;if(!ye)return;Jt.preventDefault();let Je=[...Kt.querySelectorAll("button")].filter(oe=>!oe.hidden);Je[(Je.indexOf(document.activeElement)+ye+Je.length)%Je.length].focus()})}addEventListener("pointerdown",vt=>{vt.target.closest?.(".vyp")||tt()},!0),addEventListener("keydown",vt=>{vt.key==="Escape"&&tt(1)});let St=()=>document.querySelectorAll("[data-n]").forEach(vt=>{let Wt=vt.dataset.n===Gt.n;vt.setAttribute("aria-checked",Wt),Wt&&(Ee("#vypm>.kn b").textContent=vt.textContent.trim())});St(),document.querySelectorAll("[data-n]").forEach(vt=>vt.onclick=()=>{Gt.nastr(vt.dataset.n),St()}),Gt.naTrek=vt=>{Ee("#trek").textContent=`${vt[1]}, ${vt[2]}`,Ee("#trek").hidden=Ee("#sled").hidden=!1},Ee("#sled").onclick=()=>Gt.dalshe(1.2)}addEventListener("click",()=>{Gt.g||(Gt.start(),Qt.igra||(Ot?Gt.myau(F):ft()))},{capture:!0,once:!0}),Ee("#izk").onclick=()=>bt.showModal(),Ee("#izz").onclick=()=>bt.close(),bt.onclick=z=>{z.target===bt&&bt.close()};let Pt=Ee("#nadpis"),te=0,xt=(z,tt=5)=>{Pt.textContent=z,Pt.classList.add("vid"),te=tt},jt=Vp({kt:w,sc:c,zv:Gt,S:Qt,po:Z,vd:$t,tv:M,is:U,tiho:mi,fraza:(z,tt)=>{Gt.myau(tt),Ee("#myau").textContent=z,Ee("#myau").classList.add("vid"),lt=2.6}}),Vt=0,It="top",fe=0,Qe=7,Nn=3.2,fo=[];document.querySelectorAll("#marsh [data-m]").forEach(z=>z.onclick=()=>{It=z.dataset.m,document.querySelectorAll("#marsh [data-m]").forEach(tt=>tt.setAttribute("aria-pressed",tt===z))});let Pi=Ee("#mesto"),Hn=0,po=z=>{Pi.firstElementChild.textContent=z.im,Pi.lastElementChild.textContent=z.f,Pi.lastElementChild.hidden=!z.f,Pi.classList.add("vid"),Hn=9.5,jt.mesto(z.im),(z.ish||z).kogda=se.uT.value},Qi=()=>{Ee("#hod").textContent=$t.P&&!$t.kon?`${Math.min(Hn>0&&$t.ob?$t.ob:$t.ob+1,$t.vsego)} \u0438\u0437 ${$t.vsego}`:""},Ii=(z,tt)=>{Qt.vybor=tt,fe={put:Z.put,t:se.uT.value,tr:Qt.tryukov,si:Qt.siurp},jt.nachat(),Z.sam=!0,ve=99,Z.tempo=0,z&&z.length?$t.start(z,Z):($t.stop(),Z.blizh()),Qi(),Z.zast=0},mo=()=>{jt.dat(20,"\u0437\u0430 \u043C\u0430\u0440\u0448\u0440\u0443\u0442");let z=(Z.put-fe.put)/1e3,tt=Math.max(1,Math.round((se.uT.value-fe.t)/60)),St=[[z.toFixed(1).replace(".",","),"\u043A\u0438\u043B\u043E\u043C\u0435\u0442\u0440\u0430"],[tt,ur(tt,"\u043C\u0438\u043D\u0443\u0442\u0430","\u043C\u0438\u043D\u0443\u0442\u044B","\u043C\u0438\u043D\u0443\u0442").replace(/^\d+\s*/,"")],[$t.vsego,ur($t.vsego,"\u043C\u0435\u0441\u0442\u043E","\u043C\u0435\u0441\u0442\u0430","\u043C\u0435\u0441\u0442").replace(/^\d+\s*/,"")],[Qt.tryukov-fe.tr,ur(Qt.tryukov-fe.tr,"\u0442\u0440\u044E\u043A","\u0442\u0440\u044E\u043A\u0430","\u0442\u0440\u044E\u043A\u043E\u0432").replace(/^\d+\s*/,"")]];Ee("#itt").textContent=(Qt.vybor?`\u041C\u0430\u0440\u0448\u0440\u0443\u0442 \xAB${co[Qt.vybor][0]}\xBB \u043F\u0440\u043E\u0439\u0434\u0435\u043D.`:"\u0422\u0432\u043E\u0439 \u043C\u0430\u0440\u0448\u0440\u0443\u0442 \u043F\u0440\u043E\u0439\u0434\u0435\u043D.")+(Qt.siurp?Qt.siurp<5?` \u0421\u044E\u0440\u043F\u0440\u0438\u0437\u043E\u0432 \u043D\u0430\u0439\u0434\u0435\u043D\u043E: ${Qt.siurp} \u0438\u0437 5.`:" \u0412\u0441\u0435 \u043F\u044F\u0442\u044C \u0441\u044E\u0440\u043F\u0440\u0438\u0437\u043E\u0432 \u043D\u0430\u0439\u0434\u0435\u043D\u044B.":" \u0412 \u0433\u043E\u0440\u043E\u0434\u0435 \u0441\u043F\u0440\u044F\u0442\u0430\u043D\u043E \u043F\u044F\u0442\u044C \u0441\u044E\u0440\u043F\u0440\u0438\u0437\u043E\u0432: \u0437\u0430\u0433\u043B\u044F\u0434\u044B\u0432\u0430\u0439 \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u0443 \u043E\u0442 \u043C\u0430\u0440\u0448\u0440\u0443\u0442\u0430.")+` \u0417\u0430\u0440\u0430\u0431\u043E\u0442\u0430\u043D\u043E ${jt.zar} ${ur(jt.zar,"\u0438\u0433\u0440\u043E\u0432\u043E\u0439 \u0440\u0443\u0431\u043B\u044C","\u0438\u0433\u0440\u043E\u0432\u044B\u0445 \u0440\u0443\u0431\u043B\u044F","\u0438\u0433\u0440\u043E\u0432\u044B\u0445 \u0440\u0443\u0431\u043B\u0435\u0439").replace(/^\d+\s*/,"")}.`,Ee("#ciferki").replaceChildren(...St.map(([vt,Wt])=>{let Kt=document.createElement("div"),Jt=document.createElement("dt"),ye=document.createElement("dd");return Jt.textContent=Wt,ye.textContent=vt,Kt.append(Jt,ye),Kt})),$t.stop(),Qi(),Z.tempo=0,Z.blizh(),Pi.classList.remove("vid"),Hn=0,ft(),we.showModal()};Ee("#itz").onclick=()=>we.close(),Ee("#itm").onclick=()=>{we.close(),le.otkr(Z,$t)},we.addEventListener("close",()=>nt.focus()),Ee("#mini").onclick=Ee("#mar").onclick=()=>le.otkr(Z,$t),le.zakryli=()=>nt.focus(),le.lety=(z,tt)=>Ii(z,tt),Ee("#poletel").onclick=()=>{if(!Qt.gotovo||Qt.igra)return;Qt.igra=!0,Qe=5,document.body.classList.add("igra"),Gt.start(),nt.focus();let z=co[It][1];Ii(z&&z.map(tt=>Mn[tt]),It)};let Oa=()=>xt(Ri?"\u0422\u044F\u043D\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C, \u043A\u043E\u0432\u0451\u0440 \u043F\u043E\u043B\u0435\u0442\u0438\u0442 \u0441\u043B\u0435\u0434\u043E\u043C. \u041F\u043E\u0433\u043B\u0430\u0434\u0438\u0448\u044C \u0411\u0430\u0440\u0441\u0438\u043A\u0430, \u043F\u043E\u043A\u0430\u0436\u0435\u0442 \u0442\u0440\u044E\u043A":"\u0422\u044F\u043D\u0438 \u043C\u044B\u0448\u044C\u044E \u0438\u043B\u0438 \u043B\u0435\u0442\u0438 \u0441\u0442\u0440\u0435\u043B\u043A\u0430\u043C\u0438. \u041F\u043E\u0433\u043B\u0430\u0434\u0438\u0448\u044C \u0411\u0430\u0440\u0441\u0438\u043A\u0430, \u043F\u043E\u043A\u0430\u0436\u0435\u0442 \u0442\u0440\u044E\u043A",8),go=Ee("#znak"),Os=Ee("#znak span"),fr=Ee("#myau"),Bs=Ee("#metka"),ms=0,Ah=z=>{let tt=innerWidth,St=innerHeight,vt=H(),Wt=tt<St;if(Qt.igra&&Qe>0&&(Qe-=z)<=0&&Oa(),Nn>-1){Nn-=Math.min(z,.05),go.classList.toggle("vid",Nn>0);let ye=vt.x+vt.r*.6,Je=vt.y-vt.r*.26;go.style.transform=`translate(${ye.toFixed(1)}px,${Je.toFixed(1)}px)`,Os.style.left=Math.min(4,tt-(Qt.igra&&St<560&&!Wt?228:16)-Os.offsetWidth-ye).toFixed(0)+"px"}lt>0&&(lt-=z)<=0&&fr.classList.remove("vid"),lt>0&&(fr.style.transform=`translate(${Math.max(8,Math.min(jt.kray(tt)-fr.offsetWidth-10,vt.x+vt.r*.95)).toFixed(1)}px,${(document.body.classList.contains("gard")?Math.max(12,Math.min(vt.y-84,vt.y-vt.r*1.75-54)):Math.max(Wt&&te>0?342:St<560&&!Wt&&(te>0||Hn>0)?150:90,vt.y-84)).toFixed(1)}px)`),Hn>0&&(Hn-=z)<=0&&(Pi.classList.remove("vid"),Qi());let Kt=Qt.igra&&!document.querySelector("#myau.vid")&&!document.querySelector(".menu:not([hidden])")&&Qe<=0&&Hn<=0&&$t.P&&!$t.kon&&$t.sled(),Jt=!1;if(Kt){let ye=Math.hypot(Kt.x-Z.x,Kt.z-Z.z);if(ye>Kt.r+130){Jt=!0;let Je=$(Kt.x,Kt.y+18,Kt.z),oe=Je.x,ie=Je.y;Je.szadi&&(oe=oe<tt/2?tt:0,ie=St*.55);let ne=Bs.offsetWidth/2+12,nn=Wt?330:Hn>0||te>0?170:96;ie=bn(ie,nn,St-(Wt?190:120)),oe=bn(oe,ie<360&&!Wt?250+ne:ne,tt-ne),Bs.style.transform=`translate(${oe.toFixed(1)}px,${ie.toFixed(1)}px) translate(-50%,-100%)`,(ms-=z)<0&&(ms=.25,Bs.textContent=`${Kt.im}, ${ye<950?Math.round(ye/50)*50+" \u043C":(ye/1e3).toFixed(1).replace(".",",")+" \u043A\u043C"}`)}}Bs.classList.toggle("vid",Jt),Qt.igra&&le.mini(z,Z,$t)},gs=Fa("#ffc44d"),Li=[],Eh=()=>{Qt.siurp++,jt.dat(15,"\u0441\u044E\u0440\u043F\u0440\u0438\u0437"),Gt.zvon(),xt(`\u0421\u044E\u0440\u043F\u0440\u0438\u0437 ${Qt.siurp} \u0438\u0437 5`,4.5)},Ba=(z,tt,St,vt,Wt,Kt,Jt,ye=0)=>{for(let Je=0;Je<Wt;Je++){let oe=Math.random()*6.283,ie=Math.acos(2*Math.random()-1),ne=Kt*(.55+.45*Math.random());U.add(z,tt,St,Math.sin(ie)*Math.cos(oe)*ne,Math.cos(ie)*ne+ye,Math.sin(ie)*Math.sin(oe)*ne,vt,se.uT.value,Jt*(.6+.4*Math.random()))}},gi=mf(x,Fa("#ffca55"));{let z=xe(new Le({color:"#ffb52e",metalness:.35,roughness:.32,side:Ne}),{key:"flyuger",em:"totalEmissiveRadiance+=diffuseColor.rgb*(.22+.35*uNoch);"});gi.traverse(tt=>{tt.isMesh&&(tt.material=z)})}gi.scale.setScalar(.17),gi.position.set(93,72.75,172),c.add(gi),Li.push({x:93,y:75,z:172,r:36,shag(z,tt){if(z<0){gi.rotation.y=Math.sin(se.uT.value*.4)*.6;return}let St=$i(bn(z/2.5,0,1)),vt=z*1.1,Wt=9+2*Math.sin(z*.7),Kt=zs(Z.x+Math.cos(vt)*Wt,Z.y+2.2+Math.sin(z*1.7)*1.6,Z.z+Math.sin(vt)*Wt);if(z>46){let Je=$i(bn((z-46)/4,0,1));Kt.lerp(zs(93,75.5,172),Je)}let Jt=gi.position.clone();gi.position.lerp(Kt,z<2.5?St*.12:.25);let ye=gi.position.clone().sub(Jt);ye.lengthSq()>1e-5&&(gi.rotation.y=Math.atan2(-ye.z,ye.x)),z<50&&Math.random()<.8&&U.add(Jt.x,Jt.y,Jt.z,Math.random()-.5,-.6,Math.random()-.5,gs,se.uT.value,1.8)}});let Wn=mf(x,Fa("#d3122c"));Wn.position.set(190,-14,-520),Wn.scale.setScalar(1.7),Wn.visible=!1,c.add(Wn),Li.push({x:56,y:22,z:-240,r:38,shag(z){if(z<0)return;Wn.visible=!0;let tt=$i(bn(z/6,0,1)),St=z*.035;Wn.position.set(190+Math.cos(St)*90-90,(se.uLed.value*8-1)*tt-14*(1-tt)+Math.sin(z*.8)*.35,-520+Math.sin(St)*-90),Wn.rotation.set(Math.sin(z*.7)*.02,St+Math.PI/2,Math.sin(z*.9)*.025);let vt=$i(bn((z-3)/5,0,1));Wn.userData.par.scale.set(1,.06+.94*vt,1),z<14&&Math.random()<.7&&U.add(Wn.position.x+(Math.random()-.5)*50,4+Math.random()*46*tt,Wn.position.z+(Math.random()-.5)*20,0,1.5,0,gs,se.uT.value,3)}});{let z=null;for(let ie of n.b){if(!ie[0])continue;let ne=je(ie[4][0]),nn=0,sn=0;for(let xs of ne)nn+=xs[0],sn+=xs[1];nn/=ne.length,sn/=ne.length;let Xn=Math.hypot(nn-250,sn-75);if(Xn>150)continue;let qn=3+ie[1]/10+ie[2]/10,Tn=0;if(ne.forEach((xs,Va)=>{let xo=ne[(Va+1)%ne.length];Tn+=xs[0]*xo[1]-xo[0]*xs[1]}),Tn=Math.abs(Tn)/2,qn<20||qn>34||Tn<300||M.h(nn,sn)<12)continue;let Ga=qn-Xn*.06;(!z||Ga>z.o)&&(z={x:nn,z:sn,h:qn,o:Ga})}z=z||{x:250,z:75,h:30};let tt=new Te,St=new yn,vt=z.h+.6;tt.position.set(z.x,vt,z.z),St.box("most","#7a4a35",0,-.5,0,15,.6,9);for(let ie of[-7,7])for(let ne of[-4,4])St.box("most","#5b3a2a",ie,-4,ne,.4,8,.4),St.box("most","#5b3a2a",ie,1.9,ne,.16,4.6,.16);St.mesh(x,tt),c.add(tt);let Wt=[],Kt=[],Jt=[[2.4,.5,.4],[2.2,1.5,.3],[.5,1.7,1.9],[1.9,.6,1.8],[.7,2,.7]],ye=(ie,ne)=>{for(let nn=0;nn<=12;nn++){let sn=nn/12;Wt.push(z.x+ie[0]+(ne[0]-ie[0])*sn,vt+4.1-Math.sin(sn*Math.PI)*.8,z.z+ie[1]+(ne[1]-ie[1])*sn),Kt.push(...Jt[nn%5])}};ye([-7,-4],[7,-4]),ye([7,-4],[7,4]),ye([7,4],[-7,4]),ye([-7,4],[-7,-4]),Ra(c,Wt,Kt,330);let Je=[0,1,2,3,4].map(ie=>{let ne=$u(o,ai?3:6);return ne.G.position.set((ie-2)*2.7,-.15,ie%2?1.1:-1),ne.G.rotation.y=Math.PI,ne.G.scale.setScalar(1.15),tt.add(ne.G),ne});tt.userData.k=Je,Qt.krysha=[z.x,vt,z.z],M.scena=[z.x,z.z,vt];let oe=M.h;M.h=(ie,ne)=>Math.abs(ie-z.x)<8.5&&Math.abs(ne-z.z)<5.5?Math.max(oe(ie,ne),vt+3.4):oe(ie,ne),Li.push({x:z.x,y:vt+2,z:z.z,r:48,shag(ie){let ne=se.uT.value,nn=Math.hypot(Z.x-z.x,Z.z-z.z)<420;tt.visible=nn||!0,Je.forEach((sn,Xn)=>{if(sn.G.visible=nn,!nn)return;let qn=ie<0?.12:1,Tn=ne*(ie<0?1.4:7.4)+Xn*(ie<0?1:0);sn.G.position.y=-.15+Math.abs(Math.sin(Tn/2))*.75*qn,sn.G.rotation.z=Math.sin(Tn/2)*.24*qn,sn.G.rotation.y=Math.PI+(ie>0?Math.floor(ne*.59)%4===3?ne*7.4:Math.sin(Tn/4+Xn)*.5:0),sn.gol.rotation.z=Math.sin(Tn/2+1)*.3*qn}),ie>0&&ie<25&&Math.random()<.4&&U.add(z.x+(Math.random()-.5)*14,vt+4,z.z+(Math.random()-.5)*8,(Math.random()-.5)*3,3,(Math.random()-.5)*3,Fa().setHSL(Math.random(),.9,.6),ne,2)}})}Li.push({x:-48,y:92,z:547,r:62,shag(z){if(z<0)return;let tt=$i(bn(z/5,0,1))*(z>80?$i(bn((95-z)/15,0,1)):1),St=bn((V.noch-.2)/.6,0,1);se.uSiy.value=tt*St,se.uRad.value=tt*(1-St),z<6&&Math.random()<.9&&Ba(-48,104,547,gs,3,14,2.4)}});let L=0;Li.push({x:504,y:104,z:-1234,r:62,shag(z,tt){if(!(z<0||z>26)&&(L-=tt,L<0)){L=.38+Math.random()*.5;let St=Math.random()*6.283,vt=70+Math.random()*110,Wt=Fa().setHSL(Math.random(),.95,.58);Ba(504+Math.cos(St)*vt,120+Math.random()*75,-1234+Math.sin(St)*vt,Wt.multiplyScalar(V.noch>.5?1.6:2.2),ai?60:Ri?130:210,30,2.6,2),Gt.buh()}}}),Li.forEach(z=>z.t=-1);let q=0,rt=zs(0,0,0),Q=zs(0,0,0),et=Z.yaw,At=9,Bt=9,Et=0,Dt=!0,Yt=za.get("kadr");Yt&&(window.__kadr=Yt.split(",").map(Number));let ae=0,Me=0,Zt=z=>{Vt=Qt.igra?Math.min(1,Vt+z/(mi?.01:2.6)):0;let tt=$i(Vt),St=innerWidth<innerHeight,vt=Re=>1-Math.exp(-Re*z),Wt=et-Z.yaw;Wt=Math.atan2(Math.sin(Wt),Math.cos(Wt)),et=Z.yaw+Wt*Math.exp(-3.1*z);let Kt=0,Jt=0;if(Qt.igra&&$t.P&&!qt){let Re=$t.vid(Z);if(Re){let vi=Math.atan2(-(Re.m.x-Z.x),-(Re.m.z-Z.z))-et,vs=Math.atan2(Math.sin(vi),Math.cos(vi));Kt=Math.sign(vs)*bn(Math.abs(vs)-(St?.17:.3),0,1.75)*Re.w,Jt=bn(Math.atan2(Z.y-(Re.m.vv||20)*.5,Math.max(30,Math.hypot(Re.m.x-Z.x,Re.m.z-Z.z)))-.1,0,.34)*Re.w}}q+=(Kt-q)*vt(1.7),ae+=(Jt-ae)*vt(1.7),Me+=((Ot&&Ot.n<3?1:0)-Me)*vt(4);let ye=(St?10.5:8.6)+Me*3.4+(Z.v-25)*.05,Je=et+q+(1-tt)*(Math.PI-.62),oe=tt*(1-jt.w*jt.w*(3-2*jt.w)),ie=ye*oe+(St?8.4:6.2)*(1-oe),ne=(3+Z.pit*-1.6)*oe+(St?1.9:1.3)*(1-oe),nn=0,sn=ie,Xn=Math.sin(Je),qn=Math.cos(Je),Tn=(Re,vi)=>M.bit(Z.x+Xn*Re,Z.y+(ne+vi)*Re/ie-1.2*Math.min(1,Re/6),Z.z+qn*Re),Ga=M.ryad(Z.x,Z.z,16);for(let Re=3;Re<=ie+3;Re+=.6){let vi=Z.x+Xn*Re,vs=Z.z+qn*Re,Ha=Math.max(M.h(vi,vs),M.verh(vi,vs,Ga,1.7))+3.1-Z.y;nn=Math.max(nn,Ha*Math.min(1,ie/Re)*bn((ie+3-Re)/2.4,0,1)-ne*bn(Re/ie,0,1))}Et+=(bn(nn,0,5)-Et)*vt(nn>Et?5:1.6);for(let Re=1.5;Re<=ie+.8;Re+=.8)if(Tn(Re,Et)){let vi=Re-.8,vs=Re;for(let Ha=0;Ha<5;Ha++){let Ch=(vi+vs)/2;Tn(Ch,Et)?vs=Ch:vi=Ch}sn=Math.max(2.4,vi-.9);break}Bt+=(Math.min(sn,ie)-Bt)*vt(sn<Bt?16:3),At+=(Bt-At)*vt(sn<At?16:4);let xs=At/ie;u.position.set(Z.x+Xn*At,Math.max(1.4,Z.y+(ne+Et)*(.35+.65*xs)+(1-xs)*1.2),Z.z+qn*At);let Va=St?0:-1.72*(1-tt)*(1-jt.w),xo=zs(-Math.sin(Z.yaw+q)*4.2*oe+Math.cos(Je)*Va,-Math.tan(ae)*(ye+7)*oe+(1.5+Z.pit*5)*oe+(St?1.05:1)*(1-oe),-Math.cos(Z.yaw+q)*4.2*oe-Math.sin(Je)*Va);Dt&&(Q.copy(xo),Dt=!1),Q.lerp(xo,Qt.igra?vt(9):1),u.up.set(0,1,0),u.lookAt(Q.x+Z.x,Q.y+Z.y,Q.z+Z.z),u.rotateZ(mi?0:-Z.kr*.07*tt);let _f=(St?74:60)+(mi?0:bn((Z.v-28)/30,0,1)*11);if(Math.abs(u.fov-_f)>.05&&(u.fov+=(_f-u.fov)*vt(3),u.updateProjectionMatrix()),Yt){let Re=window.__kadr||[0,60,0,1,60,0];u.position.set(Re[0],Re[1],Re[2]),u.lookAt(Re[3],Re[4],Re[5])}},_e=0,Ze=0,He=0,Ge=0,hn=zs(0,0,0),Ht=z=>{se.uT.value+=z;let tt=se.uT.value,St=mi?.3:1;fe&&(fe.t+=z),g.rotation.x*=.93,g.rotation.z*=.93,T.position.y=Math.sin(tt*1.5)*.09*St,T.rotation.z=Math.sin(tt*1.1)*.025*St,gt(z),w.gol.rotation.y*=.9,w.gol.rotation.x*=.9,w.gol.rotation.z=Math.sin(tt*.9)*.05;let vt=Gt.energia(z);se.uMuz.value=mi?0:vt,U.upd()},Sn=z=>{se.uT.value+=z;let tt=se.uT.value;ve+=z;let St=0,vt=0,Wt=!1;Qt.igra&&(qt&&qt.d?(St=qt.tx,vt=qt.ty,ve=0):(Nt.l||Nt.p||Nt.v||Nt.n)&&(St=(Nt.p?1:0)-(Nt.l?1:0),vt=(Nt.v?1:0)-(Nt.n?1:0),ve=0),Wt=!!(Nt.b||X||ge!==!1));let Kt=$t.P&&!$t.kon;if(Qt.igra&&!Z.sam&&ve>(Kt?2.5:11)&&(Kt||Z.blizh(),Z.sam=!0),Z.sam&&Qt.igra&&(Kt?[St,vt]=$t.avto(Z,Wt):(Z.tempo=0,[St,vt]=Z.avto())),Qt.igra){let oe=$t.shag(z,Z);oe>=0&&(fo.push($t.M[oe].im),oe===$t.vsego-1&&(Qi.k=1),Qi());let ie=$t.P&&$t.podlet(z,Z);if(ie&&(po(ie),Qi()),$t.P&&$t.kon&&$t.ob>=$t.vsego&&Hn<4&&mo(),!$t.P&&Hn<=0&&(Ge+=z)>.4){Ge=0;for(let ne of Object.values(Mn))if(Math.hypot(ne.x-Z.x,ne.z-Z.z)<ne.r+70&&!(tt-ne.kogda<60)){po(ne);break}}Math.hypot(Z.x-D.target.position.x,Z.z-D.target.position.z)>(Ri||ai?600:480)&&!it&&(D.target.position.set(Z.x-Math.sin(Z.yaw)*250,0,Z.z-Math.cos(Z.yaw)*250),D.position.copy(V.sol).multiplyScalar(2200).add(D.target.position),a.shadowMap.needsUpdate=!0)}Qt.sam=Z.sam,Qt.igra?Z.shag(z,St,vt,Wt):Z.visit(tt,mi?0:1),g.position.set(Z.x,Z.y,Z.z),g.rotation.set(Z.pit*.75,Z.yaw,-Z.kr*.5);let Jt=mi?.3:1;T.position.y=Math.sin(tt*1.5)*.09*Jt,T.rotation.z=Math.sin(tt*1.1)*.025*Jt+Math.sin(tt*17)*.022*Z.udar*Jt,gt(z),He=Qt.igra?(tt%13>10.2?Math.sin((tt%13-10.2)/2.8*Math.PI)*1.15:0)-Z.kr*.35:Math.sin(tt*.5)*.18-.55,w.gol.rotation.y+=(He-w.gol.rotation.y)*(1-Math.exp(-5*z)),w.gol.rotation.z=Math.sin(tt*.9)*.05,w.gol.rotation.x=-Z.pit*.3+Math.sin(tt*.7)*.03;let ye=Gt.energia(z);for(se.uMuz.value=mi?0:ye,_e+=z*(mi?8:(26+Z.v*.9)*(1+.5*ye));_e>1;)_e--,hn.set((Math.random()-.5)*3.2,-.05,2.5+Math.random()*.6).applyEuler(g.rotation).add(g.position),U.add(hn.x,hn.y,hn.z,(Math.random()-.5)*.8,(-.35-Math.random()*.5)*(1+.7*se.uMuz.value),(Math.random()-.5)*.8,gs,tt,1.2+Math.random()*1.8);Ze+=z;let Je=Ze>.16;Je&&(Ze=0);for(let oe of Li){if(oe.t<0&&Qt.igra){let ie=Math.hypot(Z.x-oe.x,Z.y-oe.y,Z.z-oe.z);if(ie<oe.r&&Vt>.9)oe.t=0,Eh();else if(Je&&ie<900){let ne=Math.random()*6.28;U.add(oe.x+Math.cos(ne)*7,oe.y+Math.random()*9-2,oe.z+Math.sin(ne)*7,-Math.cos(ne),2.5,-Math.sin(ne),gs,tt,2.6)}}oe.t>=0&&(oe.t+=z),oe.shag(oe.t,z)}_.hod(tt,u.position.x,u.position.z);for(let oe of y){let ie=oe.L||(oe.L=oe.c.getLength()),ne=(oe.f+tt*oe.v/ie)%2,nn=ne>1?2-ne:ne,sn=oe.c.getPointAt(nn),Xn=oe.c.getTangentAt(nn);ne>1&&Xn.negate(),oe.g.position.set(sn.x,.1+Math.sin(tt*1.3+oe.f*9)*.08,sn.z);let Tn=Math.atan2(-Xn.z,Xn.x)-oe.g.rotation.y;Tn=Math.atan2(Math.sin(Tn),Math.cos(Tn)),oe.g.rotation.y+=Tn*Math.min(1,z*1.2)}it&&(dt=Math.min(1,dt+z/(mi?.05:2.6)),dt>.5&&!W&&(W=1,c.environment=st[Qt.rezh],a.shadowMap.needsUpdate=!0),pt(wm(J,it,$i(dt))),dt>=1&&(pt(ds[Qt.rezh]),it=null,a.shadowMap.needsUpdate=!0)),U.upd(),Gt.veter(bn((Z.v-10)/50,0,1),0),te>0&&!(Hn>0&&innerHeight<560&&innerWidth>innerHeight)&&(te-=z)<=0&&Pt.classList.remove("vid")},Ie=0,xi=0,dn=performance.now(),Gs=0,li=0,Ni=0,Ce=!1,un=z=>{if(requestAnimationFrame(un),document.hidden){dn=performance.now();return}let tt=z||performance.now(),St=Math.max(0,(tt-dn)/1e3);if(dn=tt,Ce&&(Ce=!1,Mt()),(le.otkryta||we.open||bt.open)&&!Yt)return;let vt=Math.min(St,ai?1:.12);if(jt.open&&Qt.igra?Ht(vt):Sn(vt),jt.shag(vt,se.uT.value),g.rotation.y=Z.yaw+jt.ugol(Vt),Zt(vt),jt.kadr(u,innerWidth,innerHeight),N(vt),u.updateMatrixWorld(),Ah(vt),!(Yt&&Ie===window.__kadr&&++xi>2)&&(Yt&&Ie!==window.__kadr&&(Ie=window.__kadr,xi=0),!(window.__redko&&!window.__risui)&&(window.__risui=0,a.info.reset(),mt.render(),Ni++,Yt&&xi===2&&(window.__snimok=[window.__kadr,a.domElement.toDataURL("image/jpeg",.88)]),!zm&&!ai&&St<.5&&(li+=St,++Gs===50)))){let Wt=li/50;li=Gs=0,Wt>.027&&ct>.75?(ct=Math.max(.75,ct*.84),Ce=!0):Wt>.03&&at.enabled?at.enabled=!1:Wt>.033&&_.pryat()}};ji.aa===0&&(at.enabled=!0),pt(ds[Qt.rezh]),window.__igra={gd:jt,sc:c,R:a,po:Z,kat:y,tv:M,zv:Gt,vd:$t,ka:le,tryuk:K,cam:u,pokaz:fo,MAR:co,MESTA:Mn,get tk(){return Ot},get s(){return{bk:X,x:Z.x,y:Z.y,z:Z.z,yaw:Z.yaw,v:Z.v,sam:Z.sam,udar:Z.udar,put:Z.put,h:M.h(Z.x,Z.z),bit:Z.y<M.h(Z.x,Z.z)||!!M.most(Z.x,Z.y,Z.z,0),siurp:Qt.siurp,rezh:Qt.rezh,igra:Qt.igra,kadrov:Ni,t:se.uT.value,krysha:Qt.krysha,tri:a.info.render.triangles,vyz:a.info.render.calls}}},uo(1),un(),Qt.gotovo=!0,document.body.classList.add("gotovo"),Ee("#poletel").disabled=!1}My().catch(i=>{console.error(i),Ee("#oshibka").hidden=!1,Ee("#polosa").hidden=!0})});export default by();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
