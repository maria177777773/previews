var ze=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var wp=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function Ap(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Cp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function kf(){let i=qs("canvas");return i.style.display="block",i}function Uh(...i){let t="THREE."+i.shift();Ys?Ys("log",t,...i):console.log(t,...i)}function Gf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ne(...i){i=Gf(i);let t="THREE."+i.shift();if(Ys)Ys("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ie(...i){i=Gf(i);let t="THREE."+i.shift();if(Ys)Ys("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ci(...i){let t=i.join(" ");t in _u||(_u[t]=!0,ne(...i))}function Vf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function dr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function ye(i,t,e){return Math.max(t,Math.min(e,i))}function Rp(i,t){return(i%t+t)%t}function Lc(i,t,e){return(1-e)*i+e*t}function oc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Fh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Fh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ip(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Fh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function Lp(){let i={enabled:!0,workingColorSpace:Wr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ce&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ce&&(s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===On?Xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Wr]:{primaries:t,whitePoint:n,transfer:Xr,toXYZ:Mu,fromXYZ:bu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:t,whitePoint:n,transfer:Ce,toXYZ:Mu,fromXYZ:bu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),i}function Ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Uc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Za.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ne("Texture: Unable to serialize Texture."),{})}function kc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function Zc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){us.fromArray(i,r);let l=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),a=t.dot(us),c=e.dot(us),h=n.dot(us);if(Math.max(-Math.max(a,c,h),Math.min(a,c,h))>l)return!1}return!0}function Jp(i,t,e,n,s,r,o,l){let a;if(t.side===pn?a=n.intersectTriangle(o,r,s,!0,l):a=n.intersectTriangle(s,r,o,t.side===Zi,l),a===null)return null;ya.copy(l),ya.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ya);return c<e.near||c>e.far?null:{distance:c,point:ya.clone(),object:i}}function Ma(i,t,e,n,s,r,o,l,a,c){i.getVertexAttribute("position",l,da),i.getVertexAttribute("position",a,pa),i.getVertexAttribute("position",c,ma);let h=Jp(i,t,e,n,da,pa,ma,Fu);if(h){let u=new z;Zr.getBarycoord(Fu,da,pa,ma,u),s&&(i.getVertexAttribute("uv",l,ga),i.getVertexAttribute("uv",a,xa),i.getVertexAttribute("uv",c,va),h.uv=new it().addScaledVector(ga,u.x).addScaledVector(xa,u.y).addScaledVector(va,u.z)),r&&(i.getVertexAttribute("uv1",l,ga),i.getVertexAttribute("uv1",a,xa),i.getVertexAttribute("uv1",c,va),h.uv1=new it().addScaledVector(ga,u.x).addScaledVector(xa,u.y).addScaledVector(va,u.z)),o&&(i.getVertexAttribute("normal",l,Du),i.getVertexAttribute("normal",a,Nu),i.getVertexAttribute("normal",c,Uu),h.normal=new z().addScaledVector(Du,u.x).addScaledVector(Nu,u.y).addScaledVector(Uu,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:l,b:a,c,normal:new z,materialIndex:0};Zr.getNormal(da,pa,ma,d.normal),h.face=d,h.barycoord=u}return h}function wa(i,t,e,n,s,r,o){let l=i.geometry.attributes.position;if(Qa.fromBufferAttribute(l,s),Ka.fromBufferAttribute(l,r),e.distanceSqToSegment(Qa,Ka,th,Gu)>n)return;th.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(th);if(!(c<t.near||c>t.far))return{distance:c,point:Gu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}function Xu(i,t,e,n,s,r,o){let l=ch.distanceSqToPoint(i);if(l<e){let a=new z;ch.closestPointToPoint(i,a),a.applyMatrix4(n);let c=s.ray.origin.distanceTo(a);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:a,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}function Oh(){let i=0,t=0,e=0,n=0;function s(r,o,l,a){i=r,t=l,e=-3*r+3*o-2*l-a,n=2*r-2*o+l+a}return{initCatmullRom:function(r,o,l,a,c){s(o,l,c*(l-r),c*(a-o))},initNonuniformCatmullRom:function(r,o,l,a,c,h,u){let d=(o-r)/c-(l-r)/(c+h)+(l-o)/h,f=(l-o)/h-(a-o)/(h+u)+(a-l)/u;d*=h,f*=h,s(o,l,d,f)},calc:function(r){let o=r*r,l=o*r;return i+t*r+e*o+n*l}}}function Zu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,l=i*i,a=i*l;return(2*e-2*n+r+o)*a+(-3*e+3*n-2*r-o)*l+r*i+e}function Qp(i,t){let e=1-i;return e*e*t}function Kp(i,t){return 2*(1-i)*i*t}function tm(i,t){return i*i*t}function Gr(i,t,e,n){return Qp(i,t)+Kp(i,e)+tm(i,n)}function em(i,t){let e=1-i;return e*e*e*t}function nm(i,t){let e=1-i;return 3*e*e*i*t}function im(i,t){return 3*(1-i)*i*i*t}function sm(i,t){return i*i*i*t}function Vr(i,t,e,n,s){return em(i,t)+nm(i,e)+im(i,n)+sm(i,s)}function rm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Xf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let l,a,c;if(n&&(r=hm(i,t,r,e)),i.length>80*e){l=i[0],a=i[1];let h=l,u=a;for(let d=e;d<s;d+=e){let f=i[d],x=i[d+1];f<l&&(l=f),x<a&&(a=x),f>h&&(h=f),x>u&&(u=x)}c=Math.max(h-l,u-a),c=c!==0?32767/c:0}return oo(r,o,e,l,a,c,0),o}function Xf(i,t,e,n,s){let r;if(s===Mm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Ju(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Ju(o/n|0,i[o],i[o+1],r);return r&&rr(r,r.next)&&(lo(r),r=r.next),r}function gs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(rr(e,e.next)||We(e.prev,e,e.next)===0)){if(lo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function oo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&mm(i,n,s,r);let l=i;for(;i.prev!==i.next;){let a=i.prev,c=i.next;if(r?am(i,n,s,r):om(i)){t.push(a.i,i.i,c.i),lo(i),i=c.next,l=c.next;continue}if(i=c,i===l){o?o===1?(i=lm(gs(i),t),oo(i,t,e,n,s,r,2)):o===2&&cm(i,t,e,n,s,r):oo(gs(i),t,e,n,s,r,1);break}}}function om(i){let t=i.prev,e=i,n=i.next;if(We(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,l=t.y,a=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(l,a,c),d=Math.max(s,r,o),f=Math.max(l,a,c),x=n.next;for(;x!==t;){if(x.x>=h&&x.x<=d&&x.y>=u&&x.y<=f&&kr(s,l,r,a,o,c,x.x,x.y)&&We(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function am(i,t,e,n){let s=i.prev,r=i,o=i.next;if(We(s,r,o)>=0)return!1;let l=s.x,a=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(l,a,c),x=Math.min(h,u,d),S=Math.max(l,a,c),g=Math.max(h,u,d),p=uh(f,x,t,e,n),v=uh(S,g,t,e,n),b=i.prevZ,M=i.nextZ;for(;b&&b.z>=p&&M&&M.z<=v;){if(b.x>=f&&b.x<=S&&b.y>=x&&b.y<=g&&b!==s&&b!==o&&kr(l,h,a,u,c,d,b.x,b.y)&&We(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=f&&M.x<=S&&M.y>=x&&M.y<=g&&M!==s&&M!==o&&kr(l,h,a,u,c,d,M.x,M.y)&&We(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=p;){if(b.x>=f&&b.x<=S&&b.y>=x&&b.y<=g&&b!==s&&b!==o&&kr(l,h,a,u,c,d,b.x,b.y)&&We(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=v;){if(M.x>=f&&M.x<=S&&M.y>=x&&M.y<=g&&M!==s&&M!==o&&kr(l,h,a,u,c,d,M.x,M.y)&&We(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function lm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!rr(n,s)&&Yf(n,e,e.next,s)&&ao(n,s)&&ao(s,n)&&(t.push(n.i,e.i,s.i),lo(e),lo(e.next),e=i=s),e=e.next}while(e!==i);return gs(e)}function cm(i,t,e,n,s,r){let o=i;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&vm(o,l)){let a=Zf(o,l);o=gs(o,o.next),a=gs(a,a.next),oo(o,t,e,n,s,r,0),oo(a,t,e,n,s,r,0);return}l=l.next}o=o.next}while(o!==i)}function hm(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let l=t[r]*n,a=r<o-1?t[r+1]*n:i.length,c=Xf(i,l,a,n,!1);c===c.next&&(c.steiner=!0),s.push(xm(c))}s.sort(um);for(let r=0;r<s.length;r++)e=fm(s[r],e);return e}function um(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function fm(i,t){let e=dm(i,t);if(!e)return t;let n=Zf(e,i);return gs(n,n.next),gs(e,e.next)}function dm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(rr(i,e))return e;do{if(rr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let l=o,a=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=a&&n!==e.x&&qf(s<c?n:r,s,a,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);ao(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&pm(o,e)))&&(o=e,h=u)}e=e.next}while(e!==l);return o}function pm(i,t){return We(i.prev,i,t.prev)<0&&We(t.next,i,i.next)<0}function mm(i,t,e,n){let s=i;do s.z===0&&(s.z=uh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,gm(s)}function gm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,l=0;for(let c=0;c<e&&(l++,o=o.nextZ,!!o);c++);let a=e;for(;l>0||a>0&&o;)l!==0&&(a===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,l--):(s=o,o=o.nextZ,a--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function uh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function xm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function qf(i,t,e,n,s,r,o,l){return(s-o)*(t-l)>=(i-o)*(r-l)&&(i-o)*(n-l)>=(e-o)*(t-l)&&(e-o)*(r-l)>=(s-o)*(n-l)}function kr(i,t,e,n,s,r,o,l){return!(i===o&&t===l)&&qf(i,t,e,n,s,r,o,l)}function vm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!_m(i,t)&&(ao(i,t)&&ao(t,i)&&ym(i,t)&&(We(i.prev,i,t.prev)||We(i,t.prev,t))||rr(i,t)&&We(i.prev,i,i.next)>0&&We(t.prev,t,t.next)>0)}function We(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function rr(i,t){return i.x===t.x&&i.y===t.y}function Yf(i,t,e,n){let s=Ra(We(i,t,e)),r=Ra(We(i,t,n)),o=Ra(We(e,n,i)),l=Ra(We(e,n,t));return!!(s!==r&&o!==l||s===0&&Ca(i,e,t)||r===0&&Ca(i,n,t)||o===0&&Ca(e,i,n)||l===0&&Ca(e,t,n))}function Ca(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ra(i){return i>0?1:i<0?-1:0}function _m(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Yf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ao(i,t){return We(i.prev,i,i.next)<0?We(i,t,i.next)>=0&&We(i,i.prev,t)>=0:We(i,t,i.prev)<0||We(i,i.next,t)<0}function ym(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Zf(i,t){let e=fh(i.i,i.x,i.y),n=fh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ju(i,t,e,n){let s=fh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function lo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function fh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Mm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}function $u(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ju(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function Sm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function Tm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}function Ss(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Qu(s))s.isRenderTargetTexture?(ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Qu(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function yn(i){let t={};for(let e=0;e<i.length;e++){let n=Ss(i[e]);for(let s in n)t[s]=n[s]}return t}function Qu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function wm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Bh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}function zs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Pa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Jf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Cm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Rm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let l=Jf(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let a=Cm(r,t,e,n,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}function Ku(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function tf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function ef(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}function Pm(){this._document.hidden===!1&&this.reset()}function Gh(i,t,e,n){let s=zm(n);switch(e){case Ch:return i*t;case Al:return i*t/s.components*s.byteLength;case El:return i*t/s.components*s.byteLength;case $i:return i*t*2/s.components*s.byteLength;case Cl:return i*t*2/s.components*s.byteLength;case Rh:return i*t*3/s.components*s.byteLength;case ei:return i*t*4/s.components*s.byteLength;case Rl:return i*t*4/s.components*s.byteLength;case Ro:case Po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Io:case Lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Il:case Dl:return Math.max(i,16)*Math.max(t,8)/4;case Pl:case Ll:return Math.max(i,8)*Math.max(t,8)/2;case Nl:case Ul:case Ol:case Bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fl:case Do:case zl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ql:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case $l:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case jl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ql:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Kl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case tc:case ec:case nc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ic:case sc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case No:case rc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zm(i){switch(i){case Rn:case Th:return{byteLength:1,components:1};case fr:case wh:case Qe:return{byteLength:2,components:1};case Tl:case wl:return{byteLength:2,components:4};case ti:case Sl:case Tn:return{byteLength:4,components:1};case Ah:case Eh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var af,xh,lf,vs,cf,hr,Zi,pn,Je,Di,ur,Fn,vh,_h,hf,_s,uf,ff,df,pf,mf,gf,xf,vf,yh,Mh,_f,yf,Mf,bf,Sf,Tf,wf,Af,Ef,Oa,Ba,za,Ws,ka,Ga,Va,Ha,Ml,Cf,Rf,pi,Mo,bo,So,ys,To,wo,Ao,bh,Ni,Ji,Eo,Co,Wa,li,Xa,Xe,bl,Sh,bn,Pf,Ms,Rn,Th,wh,fr,Sl,ti,Tn,Qe,Tl,wl,bs,Ah,Eh,Ch,Rh,ei,hi,mi,Al,El,$i,Cl,Rl,Ro,Po,Io,Lo,Pl,Il,Ll,Dl,Nl,Ul,Fl,Ol,Bl,Do,zl,kl,Gl,Vl,Hl,Wl,Xl,ql,Yl,Zl,Jl,$l,jl,Ql,Kl,tc,ec,nc,ic,sc,No,rc,Hr,qa,Na,rh,oh,ah,lh,If,Uo,Lf,On,un,Wr,Xr,Ce,Ua,Df,Nf,Uf,Ff,Ph,Of,Bf,Ih,Lh,zf,Dh,Nh,Hn,Xs,Ep,_u,Ys,Hf,ui,gn,Ic,Ya,it,en,z,Dc,yu,le,Nc,Mu,bu,be,Cs,Za,Dp,Zs,Np,Fc,vn,De,Ja,qe,qr,$a,me,Rs,Yn,Up,Fp,ki,na,In,Su,Tu,cn,Yr,Op,wu,Ps,Si,ia,Dr,Bp,zp,Au,Eu,Cu,Ru,kp,Is,Oc,Bc,zc,_n,Ue,Gp,Js,Wf,Zn,cs,Ft,xn,$s,Jn,Ti,Gc,wi,Ls,Ds,Pu,Vc,Hc,Wc,Xc,qc,Yc,Zr,fi,Ai,$n,sa,Ns,Us,Fs,Gi,Vi,hs,Nr,ra,oa,us,Vp,tn,aa,Hp,He,js,Qs,Xt,Wp,Ur,Jc,di,Xp,Vn,$c,Os,Ln,Fr,oi,la,ca,Se,jc,qp,Yp,Dn,Zp,jn,Ei,Qc,ha,ua,Ks,Qn,Iu,fs,fa,Lu,da,pa,ma,Du,Nu,Uu,ga,xa,va,Kc,_a,Fu,ya,oe,Jr,tr,Bs,Ou,ba,Bu,$p,Or,Br,Ri,ds,jp,Sa,Wi,zu,ja,er,Qa,Ka,ku,zr,Ta,th,Gu,tl,Vu,Hu,$r,el,Wu,ch,Aa,Ea,Kn,jr,ps,Pi,Qr,Kr,Sn,to,Oe,nr,eo,Nn,ir,nl,qu,Yu,eh,nh,ih,sr,no,il,io,sl,so,rl,ro,hh,ol,ms,nn,dh,Wn,fn,bm,Ii,or,co,Cn,ho,uo,je,Xn,ni,Am,Em,Ee,ar,dn,Li,al,ll,Xi,cl,hl,ul,fl,Un,qi,dl,pl,ml,fo,Yi,gl,Fa,xl,$f,lr,ks,vl,po,mo,go,sh,nf,sf,_l,Ia,La,ai,xo,Hi,rf,of,Mn,xs,ph,vo,_o,Gs,Vs,cr,yl,yo,zh,Im,kh,Lm,Dm,Nm,Um,Fm,Om,Bm,Da,mh,ke,ny,gh,Vh=ze(()=>{af=0,xh=1,lf=2,vs=1,cf=2,hr=3,Zi=0,pn=1,Je=2,Di=0,ur=1,Fn=2,vh=3,_h=4,hf=5,_s=100,uf=101,ff=102,df=103,pf=104,mf=200,gf=201,xf=202,vf=203,yh=204,Mh=205,_f=206,yf=207,Mf=208,bf=209,Sf=210,Tf=211,wf=212,Af=213,Ef=214,Oa=0,Ba=1,za=2,Ws=3,ka=4,Ga=5,Va=6,Ha=7,Ml=0,Cf=1,Rf=2,pi=0,Mo=1,bo=2,So=3,ys=4,To=5,wo=6,Ao=7,bh=300,Ni=301,Ji=302,Eo=303,Co=304,Wa=1e3,li=1001,Xa=1002,Xe=1003,bl=1004,Sh=1005,bn=1006,Pf=1007,Ms=1008,Rn=1009,Th=1010,wh=1011,fr=1012,Sl=1013,ti=1014,Tn=1015,Qe=1016,Tl=1017,wl=1018,bs=1020,Ah=35902,Eh=35899,Ch=1021,Rh=1022,ei=1023,hi=1026,mi=1027,Al=1028,El=1029,$i=1030,Cl=1031,Rl=1033,Ro=33776,Po=33777,Io=33778,Lo=33779,Pl=35840,Il=35841,Ll=35842,Dl=35843,Nl=36196,Ul=37492,Fl=37496,Ol=37488,Bl=37489,Do=37490,zl=37491,kl=37808,Gl=37809,Vl=37810,Hl=37811,Wl=37812,Xl=37813,ql=37814,Yl=37815,Zl=37816,Jl=37817,$l=37818,jl=37819,Ql=37820,Kl=37821,tc=36492,ec=36494,nc=36495,ic=36283,sc=36284,No=36285,rc=36286,Hr=2300,qa=2301,Na=2302,rh=2303,oh=2400,ah=2401,lh=2402,If=3200,Uo=0,Lf=1,On="",un="srgb",Wr="srgb-linear",Xr="linear",Ce="srgb",Ua=7680,Df=519,Nf=512,Uf=513,Ff=514,Ph=515,Of=516,Bf=517,Ih=518,Lh=519,zf=35044,Dh=35048,Nh="300 es",Hn=2e3,Xs=2001;Ep={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ep.Float16Array=Float16Array);_u={},Ys=null;Hf={[Oa]:Oa,[za]:Va,[ka]:ka,[Ws]:Ga,[Ba]:Ba,[Va]:za,[Ha]:Ha,[Ga]:Ws},ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ic=Math.PI/180,Ya=180/Math.PI;it=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},en=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,l){let a=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],x=r[o+2],S=r[o+3];if(u!==S||a!==d||c!==f||h!==x){let g=a*d+c*f+h*x+u*S;g<0&&(d=-d,f=-f,x=-x,S=-S,g=-g);let p=1-l;if(g<.9995){let v=Math.acos(g),b=Math.sin(v);p=Math.sin(p*v)/b,l=Math.sin(l*v)/b,a=a*p+d*l,c=c*p+f*l,h=h*p+x*l,u=u*p+S*l}else{a=a*p+d*l,c=c*p+f*l,h=h*p+x*l,u=u*p+S*l;let v=1/Math.sqrt(a*a+c*c+h*h+u*u);a*=v,c*=v,h*=v,u*=v}}t[e]=a,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let l=n[s],a=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],x=r[o+3];return t[e]=l*x+h*u+a*f-c*d,t[e+1]=a*x+h*d+c*u-l*f,t[e+2]=c*x+h*f+l*d-a*u,t[e+3]=h*x-l*u-a*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,l=Math.cos,a=Math.sin,c=l(n/2),h=l(s/2),u=l(r/2),d=a(n/2),f=a(s/2),x=a(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"YZX":this._x=d*h*u+c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u-d*f*x;break;case"XZY":this._x=d*h*u-c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u+d*f*x;break;default:ne("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],l=e[5],a=e[9],c=e[2],h=e[6],u=e[10],d=n+l+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-a)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>l&&n>u){let f=2*Math.sqrt(1+n-l-u);this._w=(h-a)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(l>u){let f=2*Math.sqrt(1+l-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(a+h)/f}else{let f=2*Math.sqrt(1+u-n-l);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(a+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=e._x,a=e._y,c=e._z,h=e._w;return this._x=n*h+o*l+s*c-r*a,this._y=s*h+o*a+r*l-n*c,this._z=r*h+o*c+n*a-s*l,this._w=o*h-n*l-s*a-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let a=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);a=Math.sin(a*c)/h,e=Math.sin(e*c)/h,this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this._onChangeCallback()}else this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,l=t.z,a=t.w,c=2*(o*s-l*n),h=2*(l*e-r*s),u=2*(r*n-o*e);return this.x=e+a*c+o*u-l*h,this.y=n+a*h+l*c-r*u,this.z=s+a*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,l=e.y,a=e.z;return this.x=s*a-r*l,this.y=r*o-n*a,this.z=n*l-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Dc.copy(this).projectOnVector(t),this.sub(Dc)}reflect(t){return this.sub(Dc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dc=new z,yu=new en,le=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,l,a,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c)}set(t,e,n,s,r,o,l,a,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=a,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[3],a=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],x=n[8],S=s[0],g=s[3],p=s[6],v=s[1],b=s[4],M=s[7],y=s[2],_=s[5],m=s[8];return r[0]=o*S+l*v+a*y,r[3]=o*g+l*b+a*_,r[6]=o*p+l*M+a*m,r[1]=c*S+h*v+u*y,r[4]=c*g+h*b+u*_,r[7]=c*p+h*M+u*m,r[2]=d*S+f*v+x*y,r[5]=d*g+f*b+x*_,r[8]=d*p+f*M+x*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8];return e*o*h-e*l*c-n*r*h+n*l*a+s*r*c-s*o*a}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],u=h*o-l*c,d=l*a-h*r,f=c*r-o*a,x=e*u+n*d+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/x;return t[0]=u*S,t[1]=(s*c-h*n)*S,t[2]=(l*n-s*o)*S,t[3]=d*S,t[4]=(h*e-s*a)*S,t[5]=(s*r-l*e)*S,t[6]=f*S,t[7]=(n*a-c*e)*S,t[8]=(o*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(n*a,n*c,-n*(a*o+c*l)+o+t,-s*c,s*a,-s*(-c*o+a*l)+l+e,0,0,1),this}scale(t,e){return ci("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nc.makeScale(t,e)),this}rotate(t){return ci("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nc.makeRotation(-t)),this}translate(t,e){return ci("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Nc=new le,Mu=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bu=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);be=Lp();Za=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Cs===void 0&&(Cs=qs("canvas")),Cs.width=t.width,Cs.height=t.height;let s=Cs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Cs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ci(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ci(e[n]/255)*255):e[n]=Ci(e[n]);return{data:e,width:t.width,height:t.height}}else return ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Dp=0,Zs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=dr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(Uc(s[o].image)):r.push(Uc(s[o]))}else r=Uc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};Np=0,Fc=new z,vn=class i extends ui{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=li,s=li,r=bn,o=Ms,l=ei,a=Rn,c=i.DEFAULT_ANISOTROPY,h=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=dr(),this.name="",this.source=new Zs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fc).x}get height(){return this.source.getSize(Fc).y}get depth(){return this.source.getSize(Fc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ne(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wa:t.x=t.x-Math.floor(t.x);break;case li:t.x=t.x<0?0:1;break;case Xa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wa:t.y=t.y-Math.floor(t.y);break;case li:t.y=t.y<0?0:1;break;case Xa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=bh;vn.DEFAULT_ANISOTROPY=1;De=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ye(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,a=t.elements,c=a[0],h=a[4],u=a[8],d=a[1],f=a[5],x=a[9],S=a[2],g=a[6],p=a[10];if(Math.abs(h-d)<.01&&Math.abs(u-S)<.01&&Math.abs(x-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+S)<.1&&Math.abs(x+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,M=(f+1)/2,y=(p+1)/2,_=(h+d)/4,m=(u+S)/4,T=(x+g)/4;return b>M&&b>y?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=_/n,r=m/n):M>y?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=_/s,r=T/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=m/r,s=T/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-x)*(g-x)+(u-S)*(u-S)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-x)/v,this.y=(u-S)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this.w=ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this.w=ye(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ja=class extends ui{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new vn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],a=l.images?l.images[0]:l.image;a.width=t,a.height=e,a.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=a.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Zs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qe=class extends Ja{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},qr=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},$a=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},me=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,l,a,c,h,u,d,f,x,S,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c,h,u,d,f,x,S,g)}set(t,e,n,s,r,o,l,a,c,h,u,d,f,x,S,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=l,p[13]=a,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=x,p[11]=S,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Rs.setFromMatrixColumn(t,0).length(),r=1/Rs.setFromMatrixColumn(t,1).length(),o=1/Rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,x=l*h,S=l*u;e[0]=a*h,e[4]=-a*u,e[8]=c,e[1]=f+x*c,e[5]=d-S*c,e[9]=-l*a,e[2]=S-d*c,e[6]=x+f*c,e[10]=o*a}else if(t.order==="YXZ"){let d=a*h,f=a*u,x=c*h,S=c*u;e[0]=d+S*l,e[4]=x*l-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-l,e[2]=f*l-x,e[6]=S+d*l,e[10]=o*a}else if(t.order==="ZXY"){let d=a*h,f=a*u,x=c*h,S=c*u;e[0]=d-S*l,e[4]=-o*u,e[8]=x+f*l,e[1]=f+x*l,e[5]=o*h,e[9]=S-d*l,e[2]=-o*c,e[6]=l,e[10]=o*a}else if(t.order==="ZYX"){let d=o*h,f=o*u,x=l*h,S=l*u;e[0]=a*h,e[4]=x*c-f,e[8]=d*c+S,e[1]=a*u,e[5]=S*c+d,e[9]=f*c-x,e[2]=-c,e[6]=l*a,e[10]=o*a}else if(t.order==="YZX"){let d=o*a,f=o*c,x=l*a,S=l*c;e[0]=a*h,e[4]=S-d*u,e[8]=x*u+f,e[1]=u,e[5]=o*h,e[9]=-l*h,e[2]=-c*h,e[6]=f*u+x,e[10]=d-S*u}else if(t.order==="XZY"){let d=o*a,f=o*c,x=l*a,S=l*c;e[0]=a*h,e[4]=-u,e[8]=c*h,e[1]=d*u+S,e[5]=o*h,e[9]=f*u-x,e[2]=x*u-f,e[6]=l*h,e[10]=S*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Up,t,Fp)}lookAt(t,e,n){let s=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),ki.crossVectors(n,In),ki.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),ki.crossVectors(n,In)),ki.normalize(),na.crossVectors(In,ki),s[0]=ki.x,s[4]=na.x,s[8]=In.x,s[1]=ki.y,s[5]=na.y,s[9]=In.y,s[2]=ki.z,s[6]=na.z,s[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[4],a=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],x=n[2],S=n[6],g=n[10],p=n[14],v=n[3],b=n[7],M=n[11],y=n[15],_=s[0],m=s[4],T=s[8],A=s[12],w=s[1],R=s[5],P=s[9],I=s[13],L=s[2],N=s[6],k=s[10],B=s[14],X=s[3],G=s[7],q=s[11],st=s[15];return r[0]=o*_+l*w+a*L+c*X,r[4]=o*m+l*R+a*N+c*G,r[8]=o*T+l*P+a*k+c*q,r[12]=o*A+l*I+a*B+c*st,r[1]=h*_+u*w+d*L+f*X,r[5]=h*m+u*R+d*N+f*G,r[9]=h*T+u*P+d*k+f*q,r[13]=h*A+u*I+d*B+f*st,r[2]=x*_+S*w+g*L+p*X,r[6]=x*m+S*R+g*N+p*G,r[10]=x*T+S*P+g*k+p*q,r[14]=x*A+S*I+g*B+p*st,r[3]=v*_+b*w+M*L+y*X,r[7]=v*m+b*R+M*N+y*G,r[11]=v*T+b*P+M*k+y*q,r[15]=v*A+b*I+M*B+y*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],l=t[5],a=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],x=t[3],S=t[7],g=t[11],p=t[15],v=a*f-c*d,b=l*f-c*u,M=l*d-a*u,y=o*f-c*h,_=o*d-a*h,m=o*u-l*h;return e*(S*v-g*b+p*M)-n*(x*v-g*y+p*_)+s*(x*b-S*y+p*m)-r*(x*M-S*_+g*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],l=t[9],a=t[2],c=t[6],h=t[10];return e*(o*h-l*c)-n*(r*h-l*a)+s*(r*c-o*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],x=t[12],S=t[13],g=t[14],p=t[15],v=e*l-n*o,b=e*a-s*o,M=e*c-r*o,y=n*a-s*l,_=n*c-r*l,m=s*c-r*a,T=h*S-u*x,A=h*g-d*x,w=h*p-f*x,R=u*g-d*S,P=u*p-f*S,I=d*p-f*g,L=v*I-b*P+M*R+y*w-_*A+m*T;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/L;return t[0]=(l*I-a*P+c*R)*N,t[1]=(s*P-n*I-r*R)*N,t[2]=(S*m-g*_+p*y)*N,t[3]=(d*_-u*m-f*y)*N,t[4]=(a*w-o*I-c*A)*N,t[5]=(e*I-s*w+r*A)*N,t[6]=(g*M-x*m-p*b)*N,t[7]=(h*m-d*M+f*b)*N,t[8]=(o*P-l*w+c*T)*N,t[9]=(n*w-e*P-r*T)*N,t[10]=(x*_-S*M+p*v)*N,t[11]=(u*M-h*_-f*v)*N,t[12]=(l*A-o*R-a*T)*N,t[13]=(e*R-n*A+s*T)*N,t[14]=(S*b-x*y-g*v)*N,t[15]=(h*y-u*b+d*v)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,l=t.y,a=t.z,c=r*o,h=r*l;return this.set(c*o+n,c*l-s*a,c*a+s*l,0,c*l+s*a,h*l+n,h*a-s*o,0,c*a-s*l,h*a+s*o,r*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,l=e._z,a=e._w,c=r+r,h=o+o,u=l+l,d=r*c,f=r*h,x=r*u,S=o*h,g=o*u,p=l*u,v=a*c,b=a*h,M=a*u,y=n.x,_=n.y,m=n.z;return s[0]=(1-(S+p))*y,s[1]=(f+M)*y,s[2]=(x-b)*y,s[3]=0,s[4]=(f-M)*_,s[5]=(1-(d+p))*_,s[6]=(g+v)*_,s[7]=0,s[8]=(x+b)*m,s[9]=(g-v)*m,s[10]=(1-(d+S))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Rs.set(s[0],s[1],s[2]).length(),l=Rs.set(s[4],s[5],s[6]).length(),a=Rs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Yn.copy(this);let c=1/o,h=1/l,u=1/a;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=u,Yn.elements[9]*=u,Yn.elements[10]*=u,e.setFromRotationMatrix(Yn),n.x=o,n.y=l,n.z=a,this}makePerspective(t,e,n,s,r,o,l=Hn,a=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),x,S;if(a)x=r/(o-r),S=o*r/(o-r);else if(l===Hn)x=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(l===Xs)x=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,l=Hn,a=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),x,S;if(a)x=1/(o-r),S=o/(o-r);else if(l===Hn)x=-2/(o-r),S=-(o+r)/(o-r);else if(l===Xs)x=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Rs=new z,Yn=new me,Up=new z(0,0,0),Fp=new z(1,1,1),ki=new z,na=new z,In=new z,Su=new me,Tu=new en,cn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],l=s[8],a=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Su.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Su,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Tu.setFromEuler(this),this.setFromQuaternion(Tu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";Yr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Op=0,wu=new z,Ps=new en,Si=new me,ia=new z,Dr=new z,Bp=new z,zp=new en,Au=new z(1,0,0),Eu=new z(0,1,0),Cu=new z(0,0,1),Ru={type:"added"},kp={type:"removed"},Is={type:"childadded",child:null},Oc={type:"childremoved",child:null},Bc=!0,zc=!0,_n=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new cn,n=new en,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new le}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=Bc,this.matrixWorldAutoUpdate=zc,this.matrixWorldNeedsUpdate=!1,this.layers=new Yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.premultiply(Ps),this}rotateX(t){return this.rotateOnAxis(Au,t)}rotateY(t){return this.rotateOnAxis(Eu,t)}rotateZ(t){return this.rotateOnAxis(Cu,t)}translateOnAxis(t,e){return wu.copy(t).applyQuaternion(this.quaternion),this.position.add(wu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Au,t)}translateY(t){return this.translateOnAxis(Eu,t)}translateZ(t){return this.translateOnAxis(Cu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ia.copy(t):ia.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Dr,ia,this.up):Si.lookAt(ia,Dr,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),Ps.setFromRotationMatrix(Si),this.quaternion.premultiply(Ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ie("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ru),Is.child=t,this.dispatchEvent(Is),Is.child=null):ie("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(kp),Oc.child=t,this.dispatchEvent(Oc),Oc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ru),Is.child=t,this.dispatchEvent(Is),Is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,t,Bp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,zp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,h=a.length;c<h;c++){let u=a[c];r(t.shapes,u)}else r(t.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(t.materials,this.material[a]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(t.animations,a))}}if(e){let l=o(t.geometries),a=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),x=o(t.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(l){let a=[];for(let c in l){let h=l[c];delete h.metadata,a.push(h)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zc=t}};_n.DEFAULT_UP=new z(0,1,0);Ue=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gp={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let S of t.hand.values()){let g=e.getJointPose(S,n),p=this._getHandJoint(c,S);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;c.inputState.pinching&&d>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Gp)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ue;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},cs={h:0,s:0,l:0};Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=n,be.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=be.workingColorSpace){if(t=Rp(t,1),e=ye(e,0,1),n=ye(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=kc(o,r,t+1/3),this.g=kc(o,r,t),this.b=kc(o,r,t-1/3)}return be.colorSpaceToWorking(this,s),this}setStyle(t,e=un){function n(r){r!==void 0&&parseFloat(r)<1&&ne("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ne("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ne("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=un){let n=Wf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ne("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}copyLinearToSRGB(t){return this.r=Hs(t.r),this.g=Hs(t.g),this.b=Hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=un){return be.workingToColorSpace(xn.copy(this),t),Math.round(ye(xn.r*255,0,255))*65536+Math.round(ye(xn.g*255,0,255))*256+Math.round(ye(xn.b*255,0,255))}getHexString(t=un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(xn.copy(this),e);let n=xn.r,s=xn.g,r=xn.b,o=Math.max(n,s,r),l=Math.min(n,s,r),a,c,h=(l+o)/2;if(l===o)a=0,c=0;else{let u=o-l;switch(c=h<=.5?u/(o+l):u/(2-o-l),o){case n:a=(s-r)/u+(s<r?6:0);break;case s:a=(r-n)/u+2;break;case r:a=(n-s)/u+4;break}a/=6}return t.h=a,t.s=c,t.l=h,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=un){be.workingToColorSpace(xn.copy(this),t);let e=xn.r,n=xn.g,s=xn.b;return t!==un?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Zn),this.setHSL(Zn.h+t,Zn.s+e,Zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zn),t.getHSL(cs),Zn.s===0&&(Zn.h=cs.h),cs.s===0&&(cs.h=Zn.h);let n=Lc(Zn.h,cs.h,e),s=Lc(Zn.s,cs.s,e),r=Lc(Zn.l,cs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new Ft;Ft.NAMES=Wf;$s=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Jn=new z,Ti=new z,Gc=new z,wi=new z,Ls=new z,Ds=new z,Pu=new z,Vc=new z,Hc=new z,Wc=new z,Xc=new De,qc=new De,Yc=new De,Zr=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Jn.subVectors(t,e),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Jn.subVectors(s,e),Ti.subVectors(n,e),Gc.subVectors(t,e);let o=Jn.dot(Jn),l=Jn.dot(Ti),a=Jn.dot(Gc),c=Ti.dot(Ti),h=Ti.dot(Gc),u=o*c-l*l;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*a-l*h)*d,x=(o*h-l*a)*d;return r.set(1-f-x,x,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,n,s,r,o,l,a){return this.getBarycoord(t,e,n,s,wi)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,wi.x),a.addScaledVector(o,wi.y),a.addScaledVector(l,wi.z),a)}static getInterpolatedAttribute(t,e,n,s,r,o){return Xc.setScalar(0),qc.setScalar(0),Yc.setScalar(0),Xc.fromBufferAttribute(t,e),qc.fromBufferAttribute(t,n),Yc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Xc,r.x),o.addScaledVector(qc,r.y),o.addScaledVector(Yc,r.z),o}static isFrontFacing(t,e,n,s){return Jn.subVectors(n,e),Ti.subVectors(t,e),Jn.cross(Ti).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),Jn.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,l;Ls.subVectors(s,n),Ds.subVectors(r,n),Vc.subVectors(t,n);let a=Ls.dot(Vc),c=Ds.dot(Vc);if(a<=0&&c<=0)return e.copy(n);Hc.subVectors(t,s);let h=Ls.dot(Hc),u=Ds.dot(Hc);if(h>=0&&u<=h)return e.copy(s);let d=a*u-h*c;if(d<=0&&a>=0&&h<=0&&a-h>0)return o=a/(a-h),e.copy(n).addScaledVector(Ls,o);Wc.subVectors(t,r);let f=Ls.dot(Wc),x=Ds.dot(Wc);if(x>=0&&f<=x)return e.copy(r);let S=f*c-a*x;if(S<=0&&c>=0&&x<=0)return l=c/(c-x),e.copy(n).addScaledVector(Ds,l);let g=h*x-f*u;if(g<=0&&u-h>=0&&f-x>=0)return Pu.subVectors(r,s),l=(u-h)/(u-h+(f-x)),e.copy(s).addScaledVector(Pu,l);let p=1/(g+S+d);return o=S*p,l=d*p,e.copy(n).addScaledVector(Ls,o).addScaledVector(Ds,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},fi=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=$n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,$n):$n.fromBufferAttribute(r,o),$n.applyMatrix4(t.matrixWorld),this.expandByPoint($n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sa.copy(n.boundingBox)),sa.applyMatrix4(t.matrixWorld),this.union(sa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,$n),$n.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Nr),ra.subVectors(this.max,Nr),Ns.subVectors(t.a,Nr),Us.subVectors(t.b,Nr),Fs.subVectors(t.c,Nr),!Zc(Vp,Ns,Us,Fs,ra)))return!1;Gi.subVectors(Us,Ns),Vi.subVectors(Fs,Us),hs.subVectors(Ns,Fs);let e=[0,-Gi.z,Gi.y,0,-Vi.z,Vi.y,0,-hs.z,hs.y,Gi.z,0,-Gi.x,Vi.z,0,-Vi.x,hs.z,0,-hs.x,-Gi.y,Gi.x,0,-Vi.y,Vi.x,0,-hs.y,hs.x,0];return Zc(e,Ns,Us,Fs,ra)?(oa.crossVectors(Gi,Vi),e=[oa.x,oa.y,oa.z],Zc(e,Ns,Us,Fs,ra)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ai=[new z,new z,new z,new z,new z,new z,new z,new z],$n=new z,sa=new fi,Ns=new z,Us=new z,Fs=new z,Gi=new z,Vi=new z,hs=new z,Nr=new z,ra=new z,oa=new z,us=new z,Vp=[1,0,0,0,1,0,0,0,1];tn=new z,aa=new it,Hp=0,He=class extends ui{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=zf,this.updateRanges=[],this.gpuType=Tn,this.version=0,this._normalizationScale=t!==void 0?Fh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)aa.fromBufferAttribute(this,e),aa.applyMatrix3(t),this.setXY(e,aa.x,aa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Pp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ip(t,this.array)}},js=class extends He{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Qs=class extends He{constructor(t,e,n){super(new Uint32Array(t),e,n)}},Xt=class extends He{constructor(t,e,n){super(new Float32Array(t),e,n)}},Wp=new fi,Ur=new z,Jc=new z,di=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Wp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ur.subVectors(t,this.center);let e=Ur.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ur,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ur.copy(t.center).add(Jc)),this.expandByPoint(Ur.copy(t.center).sub(Jc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Xp=0,Vn=new me,$c=new _n,Os=new z,Ln=new fi,Fr=new fi,oi=new z,la=new z,ca=new z,Se=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ap(t)?Qs:js)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,n){return Vn.makeTranslation(t,e,n),this.applyMatrix4(Vn),this}scale(t,e,n){return Vn.makeScale(t,e,n),this.applyMatrix4(Vn),this}lookAt(t){return $c.lookAt(t),$c.updateMatrix(),this.applyMatrix4($c.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(la.addVectors(this.boundingBox.min,Ln.min),ca.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(la),this.boundingBox.expandByPoint(ca)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let l=e[r];Fr.setFromBufferAttribute(l),this.morphTargetsRelative?(la.addVectors(Ln.min,Fr.min),ca.addVectors(Ln.max,Fr.max),Ln.expandByPoint(la),Ln.expandByPoint(ca)):(Ln.expandByPoint(Fr.min),Ln.expandByPoint(Fr.max))}Ln.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)oi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(oi));if(e)for(let r=0,o=e.length;r<o;r++){let l=e[r],a=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)oi.fromBufferAttribute(l,c),a&&(Os.fromBufferAttribute(t,c),oi.add(Os)),s=Math.max(s,n.distanceToSquared(oi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new He(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],a=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)l[A]=new z,a[A]=new z;let h=new z,u=new z,d=new z,f=new it,x=new it,S=new it,g=new z,p=new z;function v(A,w,R){c[A]=c[w]=c[R]=1,h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,w),d.fromBufferAttribute(n,R),f.fromBufferAttribute(r,A),x.fromBufferAttribute(r,w),S.fromBufferAttribute(r,R),u.sub(h),d.sub(h),x.sub(f),S.sub(f);let P=1/(x.x*S.y-S.x*x.y);isFinite(P)&&(g.copy(u).multiplyScalar(S.y).addScaledVector(d,-x.y).multiplyScalar(P),p.copy(d).multiplyScalar(x.x).addScaledVector(u,-S.x).multiplyScalar(P),l[A].add(g),l[w].add(g),l[R].add(g),a[A].add(p),a[w].add(p),a[R].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let A=0,w=b.length;A<w;++A){let R=b[A],P=R.start,I=R.count;for(let L=P,N=Math.min(t.count,P+I);L<N;L+=3)v(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let M=new z,y=new z,_=new z,m=new z;function T(A){_.fromBufferAttribute(s,A),m.copy(_);let w=l[A];M.copy(w),M.sub(_.multiplyScalar(_.dot(w))).normalize(),M.lengthSq()===0&&(Math.abs(m.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(m,M).normalize()),y.crossVectors(m,w);let P=y.dot(a[A])<0?-1:1;o.setXYZW(A,M.x,M.y,M.z,P)}for(let A=0,w=n.count;A<w;++A)c[A]&&T(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new z,r=new z,o=new z,l=new z,a=new z,c=new z,h=new z,u=new z;if(t)for(let d=0,f=t.count;d<f;d+=3){let x=t.getX(d+0),S=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,S),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),l.fromBufferAttribute(n,x),a.fromBufferAttribute(n,S),c.fromBufferAttribute(n,g),l.add(h),a.add(h),c.add(h),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(S,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)oi.fromBufferAttribute(t,e),oi.normalize(),t.setXYZ(e,oi.x,oi.y,oi.z)}toNonIndexed(){function t(l,a){let c=l.array,h=l.itemSize,u=l.normalized,d=new c.constructor(a.length*h),f=0,x=0;for(let S=0,g=a.length;S<g;S++){l.isInterleavedBufferAttribute?f=a[S]*l.data.stride+l.offset:f=a[S]*h;for(let p=0;p<h;p++)d[x++]=c[f++]}return new He(d,h,u)}if(this.index===null)return ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let a=s[l],c=t(a,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);a.push(f)}e.morphAttributes[l]=a}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(t[c]=a[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let a in n){let c=n[a];t.data.attributes[a]=c.toJSON(t.data)}let s={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[a]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},jc=new z,qp=new z,Yp=new le,Dn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=jc.subVectors(n,e).cross(qp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(jc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Yp.getNormalMatrix(t),s=this.coplanarPoint(jc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Zp=0,jn=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=dr(),this.name="",this.type="Material",this.blending=ur,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yh,this.blendDst=Mh,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Df,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ua,this.stencilZFail=Ua,this.stencilZPass=Ua,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ne(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Dn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new it().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new it().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ei=new z,Qc=new z,ha=new z,ua=new z,Ks=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ei.copy(this.origin).addScaledVector(this.direction,e),Ei.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Qc.copy(t).add(e).multiplyScalar(.5),ha.copy(e).sub(t).normalize(),ua.copy(this.origin).sub(Qc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ha),l=ua.dot(this.direction),a=-ua.dot(ha),c=ua.lengthSq(),h=Math.abs(1-o*o),u,d,f,x;if(h>0)if(u=o*a-l,d=o*l-a,x=r*h,u>=0)if(d>=-x)if(d<=x){let S=1/h;u*=S,d*=S,f=u*(u+o*d+2*l)+d*(o*u+d+2*a)+c}else d=r,u=Math.max(0,-(o*d+l)),f=-u*u+d*(d+2*a)+c;else d=-r,u=Math.max(0,-(o*d+l)),f=-u*u+d*(d+2*a)+c;else d<=-x?(u=Math.max(0,-(-o*r+l)),d=u>0?-r:Math.min(Math.max(-r,-a),r),f=-u*u+d*(d+2*a)+c):d<=x?(u=0,d=Math.min(Math.max(-r,-a),r),f=d*(d+2*a)+c):(u=Math.max(0,-(o*r+l)),d=u>0?r:Math.min(Math.max(-r,-a),r),f=-u*u+d*(d+2*a)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+l)),f=-u*u+d*(d+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Qc).addScaledVector(ha,d),f}intersectSphere(t,e){if(t.radius<0)return null;Ei.subVectors(t.center,this.origin);let n=Ei.dot(this.direction),s=Ei.dot(Ei)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,l,a,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(l=(t.min.z-d.z)*u,a=(t.max.z-d.z)*u):(l=(t.max.z-d.z)*u,a=(t.min.z-d.z)*u),n>a||l>s)||((l>n||n!==n)&&(n=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ei)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,l=this.direction,a=l.x,c=l.y,h=l.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,x=e.x-o.x,S=e.y-o.y,g=e.z-o.z,p=n.x-o.x,v=n.y-o.y,b=n.z-o.z,M=Math.abs(a),y=Math.abs(c),_=Math.abs(h),m,T,A,w,R,P,I,L,N,k,B,X;if(M>=y&&M>=_?(A=a,P=u,N=x,X=p,a>=0?(m=c,T=h,w=d,R=f,I=S,L=g,k=v,B=b):(m=h,T=c,w=f,R=d,I=g,L=S,k=b,B=v)):y>=_?(A=c,P=d,N=S,X=v,c>=0?(m=h,T=a,w=f,R=u,I=g,L=x,k=b,B=p):(m=a,T=h,w=u,R=f,I=x,L=g,k=p,B=b)):(A=h,P=f,N=g,X=b,h>=0?(m=a,T=c,w=u,R=d,I=x,L=S,k=p,B=v):(m=c,T=a,w=d,R=u,I=S,L=x,k=v,B=p)),A===0)return null;let G=m/A,q=T/A,st=1/A,at=w-G*P,Bt=R-q*P,W=I-G*N,K=L-q*N,ot=k-G*X,dt=B-q*X,lt=ot*K-dt*W,ht=at*dt-Bt*ot,jt=W*Bt-K*at;if(s){if(lt<0||ht<0||jt<0)return null}else if((lt<0||ht<0||jt<0)&&(lt>0||ht>0||jt>0))return null;let Ut=lt+ht+jt;if(Ut===0)return null;let Jt=st*(lt*P+ht*N+jt*X);return(Ut>0?Jt<0:Jt>0)?null:this.at(Jt/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qn=class extends jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Iu=new me,fs=new Ks,fa=new di,Lu=new z,da=new z,pa=new z,ma=new z,Du=new z,Nu=new z,Uu=new z,ga=new it,xa=new it,va=new it,Kc=new De,_a=new De,Fu=new z,ya=new z,oe=class extends _n{constructor(t=new Se,e=new Qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(o&&a){_a.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=a[c];u!==0&&(Kc.fromBufferAttribute(o[c],e),l?_a.addScaledVector(Kc,u):_a.addScaledVector(Kc.sub(n),u))}n.add(_a)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(r),fs.copy(t.ray).recast(t.near),!(fa.containsPoint(fs.origin)===!1&&(fs.intersectSphere(fa,Lu)===null||fs.origin.distanceToSquared(Lu)>(t.far-t.near)**2))&&(Iu.copy(r).invert(),fs.copy(t.ray).applyMatrix4(Iu),!(n.boundingBox!==null&&fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(l!==null)if(Array.isArray(o))for(let x=0,S=d.length;x<S;x++){let g=d[x],p=o[g.materialIndex],v=Math.max(g.start,f.start),b=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let M=v,y=b;M<y;M+=3){let _=l.getX(M),m=l.getX(M+1),T=l.getX(M+2);s=Ma(this,p,t,n,c,h,u,_,m,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let g=x,p=S;g<p;g+=3){let v=l.getX(g),b=l.getX(g+1),M=l.getX(g+2);s=Ma(this,o,t,n,c,h,u,v,b,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let x=0,S=d.length;x<S;x++){let g=d[x],p=o[g.materialIndex],v=Math.max(g.start,f.start),b=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let M=v,y=b;M<y;M+=3){let _=M,m=M+1,T=M+2;s=Ma(this,p,t,n,c,h,u,_,m,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),S=Math.min(a.count,f.start+f.count);for(let g=x,p=S;g<p;g+=3){let v=g,b=g+1,M=g+2;s=Ma(this,o,t,n,c,h,u,v,b,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};Jr=class extends vn{constructor(t=null,e=1,n=1,s,r,o,l,a,c=Xe,h=Xe,u,d){super(null,o,l,a,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},tr=class extends He{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Bs=new me,Ou=new me,ba=[],Bu=new fi,$p=new me,Or=new oe,Br=new di,Ri=class extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new tr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$p)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bs),Bu.copy(t.boundingBox).applyMatrix4(Bs),this.boundingBox.union(Bu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new di),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bs),Br.copy(t.boundingSphere).applyMatrix4(Bs),this.boundingSphere.union(Br)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Or.geometry=this.geometry,Or.material=this.material,Or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Br.copy(this.boundingSphere),Br.applyMatrix4(n),t.ray.intersectsSphere(Br)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Bs),Ou.multiplyMatrices(n,Bs),Or.matrixWorld=Ou,Or.raycast(t,ba);for(let o=0,l=ba.length;o<l;o++){let a=ba[o];a.instanceId=r,a.object=this,e.push(a)}ba.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new tr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Jr(new Float32Array(s*this.count),s,this.count,Al,Tn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*t;return r[a]=l,r.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ds=new di,jp=new it(.5,.5),Sa=new z,Wi=class{constructor(t=new Dn,e=new Dn,n=new Dn,s=new Dn,r=new Dn,o=new Dn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hn,n=!1){let s=this.planes,r=t.elements,o=r[0],l=r[1],a=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],x=r[8],S=r[9],g=r[10],p=r[11],v=r[12],b=r[13],M=r[14],y=r[15];if(s[0].setComponents(c-o,f-h,p-x,y-v).normalize(),s[1].setComponents(c+o,f+h,p+x,y+v).normalize(),s[2].setComponents(c+l,f+u,p+S,y+b).normalize(),s[3].setComponents(c-l,f-u,p-S,y-b).normalize(),n)s[4].setComponents(a,d,g,M).normalize(),s[5].setComponents(c-a,f-d,p-g,y-M).normalize();else if(s[4].setComponents(c-a,f-d,p-g,y-M).normalize(),e===Hn)s[5].setComponents(c+a,f+d,p+g,y+M).normalize();else if(e===Xs)s[5].setComponents(a,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(t){ds.center.set(0,0,0);let e=jp.distanceTo(t.center);return ds.radius=.7071067811865476+e,ds.applyMatrix4(t.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Sa.x=s.normal.x>0?t.max.x:t.min.x,Sa.y=s.normal.y>0?t.max.y:t.min.y,Sa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Sa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zu=new me,ja=class i{constructor(){this.coordinateSystem=Hn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];zu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Wi),n[s].setFromProjectionMatrix(zu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Wi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}},er=class extends jn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Qa=new z,Ka=new z,ku=new me,zr=new Ks,Ta=new di,th=new z,Gu=new z,tl=class extends _n{constructor(t=new Se,e=new er){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Qa.fromBufferAttribute(e,s-1),Ka.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Qa.distanceTo(Ka);t.setAttribute("lineDistance",new Xt(n,1))}else ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(s),Ta.radius+=r,t.ray.intersectsSphere(Ta)===!1)return;ku.copy(s).invert(),zr.copy(t.ray).applyMatrix4(ku);let l=r/s.getMaxScaleOnAxis(),a=l*l,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let S=f,g=x-1;S<g;S+=c){let p=h.getX(S),v=h.getX(S+1),b=wa(this,t,zr,a,p,v,S);b&&e.push(b)}if(this.isLineLoop){let S=h.getX(x-1),g=h.getX(f),p=wa(this,t,zr,a,S,g,x-1);p&&e.push(p)}}else{let f=Math.max(0,o.start),x=Math.min(d.count,o.start+o.count);for(let S=f,g=x-1;S<g;S+=c){let p=wa(this,t,zr,a,S,S+1,S);p&&e.push(p)}if(this.isLineLoop){let S=wa(this,t,zr,a,x-1,f,x-1);S&&e.push(S)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};Vu=new z,Hu=new z,$r=class extends tl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Vu.fromBufferAttribute(e,s),Hu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Vu.distanceTo(Hu);t.setAttribute("lineDistance",new Xt(n,1))}else ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},el=class extends jn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Wu=new me,ch=new Ks,Aa=new di,Ea=new z,Kn=class extends _n{constructor(t=new Se,e=new el){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(s),Aa.radius+=r,t.ray.intersectsSphere(Aa)===!1)return;Wu.copy(s).invert(),ch.copy(t.ray).applyMatrix4(Wu);let l=r/s.getMaxScaleOnAxis(),a=l*l,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let x=d,S=f;x<S;x++){let g=c.getX(x);Ea.fromBufferAttribute(u,g),Xu(Ea,g,a,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let x=d,S=f;x<S;x++)Ea.fromBufferAttribute(u,x),Xu(Ea,x,a,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};jr=class extends vn{constructor(t=[],e=Ni,n,s,r,o,l,a,c,h){super(t,e,n,s,r,o,l,a,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ps=class extends vn{constructor(t,e,n,s,r,o,l,a,c){super(t,e,n,s,r,o,l,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Pi=class extends vn{constructor(t,e,n=ti,s,r,o,l=Xe,a=Xe,c,h=hi,u=1){if(h!==hi&&h!==mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,l,a,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Qr=class extends Pi{constructor(t,e=ti,n=Ni,s,r,o=Xe,l=Xe,a,c=hi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,l,a,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Kr=class extends vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Sn=class i extends Se{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],h=[],u=[],d=0,f=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(a),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2));function x(S,g,p,v,b,M,y,_,m,T,A){let w=M/m,R=y/T,P=M/2,I=y/2,L=_/2,N=m+1,k=T+1,B=0,X=0,G=new z;for(let q=0;q<k;q++){let st=q*R-I;for(let at=0;at<N;at++){let Bt=at*w-P;G[S]=Bt*v,G[g]=st*b,G[p]=L,c.push(G.x,G.y,G.z),G[S]=0,G[g]=0,G[p]=_>0?1:-1,h.push(G.x,G.y,G.z),u.push(at/m),u.push(1-q/T),B+=1}}for(let q=0;q<T;q++)for(let st=0;st<m;st++){let at=d+st+N*q,Bt=d+st+N*(q+1),W=d+(st+1)+N*(q+1),K=d+(st+1)+N*q;a.push(at,Bt,K),a.push(Bt,W,K),X+=6}l.addGroup(f,X,A),f+=X,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},to=class i extends Se{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],l=[],a=[],c=new z,h=new it;o.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),l.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,a.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(l,3)),this.setAttribute("uv",new Xt(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Oe=class i extends Se{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:a};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],x=0,S=[],g=n/2,p=0;v(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(f,2));function v(){let M=new z,y=new z,_=0,m=(e-t)/n;for(let T=0;T<=r;T++){let A=[],w=T/r,R=w*(e-t)+t;for(let P=0;P<=s;P++){let I=P/s,L=I*a+l,N=Math.sin(L),k=Math.cos(L);y.x=R*N,y.y=-w*n+g,y.z=R*k,u.push(y.x,y.y,y.z),M.set(N,m,k).normalize(),d.push(M.x,M.y,M.z),f.push(I,1-w),A.push(x++)}S.push(A)}for(let T=0;T<s;T++)for(let A=0;A<r;A++){let w=S[A][T],R=S[A+1][T],P=S[A+1][T+1],I=S[A][T+1];(t>0||A!==0)&&(h.push(w,R,I),_+=3),(e>0||A!==r-1)&&(h.push(R,P,I),_+=3)}c.addGroup(p,_,0),p+=_}function b(M){let y=x,_=new it,m=new z,T=0,A=M===!0?t:e,w=M===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,g*w,0),d.push(0,w,0),f.push(.5,.5),x++;let R=x;for(let P=0;P<=s;P++){let L=P/s*a+l,N=Math.cos(L),k=Math.sin(L);m.x=A*k,m.y=g*w,m.z=A*N,u.push(m.x,m.y,m.z),d.push(0,w,0),_.x=N*.5+.5,_.y=k*.5*w+.5,f.push(_.x,_.y),x++}for(let P=0;P<s;P++){let I=y+P,L=R+P;M===!0?h.push(L,L+1,I):h.push(L+1,L,I),T+=3}c.addGroup(p,T,M===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},nr=class i extends Oe{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,l=Math.PI*2){super(0,t,e,n,s,r,o,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},eo=class i extends Se{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];l(s),c(n),h(),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(r.slice(),3)),this.setAttribute("uv",new Xt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(v){let b=new z,M=new z,y=new z;for(let _=0;_<e.length;_+=3)f(e[_+0],b),f(e[_+1],M),f(e[_+2],y),a(b,M,y,v)}function a(v,b,M,y){let _=y+1,m=[];for(let T=0;T<=_;T++){m[T]=[];let A=v.clone().lerp(M,T/_),w=b.clone().lerp(M,T/_),R=_-T;for(let P=0;P<=R;P++)P===0&&T===_?m[T][P]=A:m[T][P]=A.clone().lerp(w,P/R)}for(let T=0;T<_;T++)for(let A=0;A<2*(_-T)-1;A++){let w=Math.floor(A/2);A%2===0?(d(m[T][w+1]),d(m[T+1][w]),d(m[T][w])):(d(m[T][w+1]),d(m[T+1][w+1]),d(m[T+1][w]))}}function c(v){let b=new z;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(v),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function h(){let v=new z;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let M=g(v)/2/Math.PI+.5,y=p(v)/Math.PI+.5;o.push(M,1-y)}x(),u()}function u(){for(let v=0;v<o.length;v+=6){let b=o[v+0],M=o[v+2],y=o[v+4],_=Math.max(b,M,y),m=Math.min(b,M,y);_>.9&&m<.1&&(b<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),y<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,b){let M=v*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function x(){let v=new z,b=new z,M=new z,y=new z,_=new it,m=new it,T=new it;for(let A=0,w=0;A<r.length;A+=9,w+=6){v.set(r[A+0],r[A+1],r[A+2]),b.set(r[A+3],r[A+4],r[A+5]),M.set(r[A+6],r[A+7],r[A+8]),_.set(o[w+0],o[w+1]),m.set(o[w+2],o[w+3]),T.set(o[w+4],o[w+5]),y.copy(v).add(b).add(M).divideScalar(3);let R=g(y);S(_,w+0,v,R),S(m,w+2,b,R),S(T,w+4,M,R)}}function S(v,b,M,y){y<0&&v.x===1&&(o[b]=v.x-1),M.x===0&&M.z===0&&(o[b]=y/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},Nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ne("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let l=0,a=r-1,c;for(;l<=a;)if(s=Math.floor(l+(a-l)/2),c=n[s]-o,c<0)l=s+1;else if(c>0)a=s-1;else{a=s;break}if(s=a,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),l=this.getPoint(r),a=e||(o.isVector2?new it:new z);return a.copy(l).sub(o).normalize(),a}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new z,s=[],r=[],o=[],l=new z,a=new me;for(let f=0;f<=t;f++){let x=f/t;s[f]=this.getTangentAt(x,new z)}r[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),l.crossVectors(s[f-1],s[f]),l.length()>Number.EPSILON){l.normalize();let x=Math.acos(ye(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(a.makeRotationAxis(l,x))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ye(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(f=-f);for(let x=1;x<=t;x++)r[x].applyMatrix4(a.makeRotationAxis(s[x],f*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ir=class extends Nn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,l=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=l,this.aRotation=a}getPoint(t,e=new it){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,a=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=a-this.aX,f=c-this.aY;a=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(a,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},nl=class extends ir{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};qu=new z,Yu=new z,eh=new Oh,nh=new Oh,ih=new Oh,sr=class extends Nn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new z){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,l=Math.floor(o),a=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:a===0&&l===r-1&&(l=r-2,a=1);let c,h;this.closed||l>0?c=s[(l-1)%r]:(Yu.subVectors(s[0],s[1]).add(s[0]),c=Yu);let u=s[l%r],d=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(qu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=qu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),f),S=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);S<1e-4&&(S=1),x<1e-4&&(x=S),g<1e-4&&(g=S),eh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,x,S,g),nh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,x,S,g),ih.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,x,S,g)}else this.curveType==="catmullrom"&&(eh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),nh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),ih.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(eh.calc(a),nh.calc(a),ih.calc(a)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};no=class extends Nn{constructor(t=new it,e=new it,n=new it,s=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new it){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(Vr(t,s.x,r.x,o.x,l.x),Vr(t,s.y,r.y,o.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},il=class extends Nn{constructor(t=new z,e=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(Vr(t,s.x,r.x,o.x,l.x),Vr(t,s.y,r.y,o.y,l.y),Vr(t,s.z,r.z,o.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},io=class extends Nn{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sl=class extends Nn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},so=class extends Nn{constructor(t=new it,e=new it,n=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new it){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Gr(t,s.x,r.x,o.x),Gr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rl=class extends Nn{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Gr(t,s.x,r.x,o.x),Gr(t,s.y,r.y,o.y),Gr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ro=class extends Nn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),l=r-o,a=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Zu(l,a.x,c.x,h.x,u.x),Zu(l,a.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new it().fromArray(s))}return this}},hh=Object.freeze({__proto__:null,ArcCurve:nl,CatmullRomCurve3:sr,CubicBezierCurve:no,CubicBezierCurve3:il,EllipseCurve:ir,LineCurve:io,LineCurve3:sl,QuadraticBezierCurve:so,QuadraticBezierCurve3:rl,SplineCurve:ro}),ol=class extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,l=this.curves[r],a=l.getLength(),c=a===0?0:1-o/a;return l.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],l=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,a=o.getPoints(l);for(let c=0;c<a.length;c++){let h=a[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new hh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ms=class extends ol{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new io(this.currentPoint.clone(),new it(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new so(this.currentPoint.clone(),new it(t,e),new it(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let l=new no(this.currentPoint.clone(),new it(t,e),new it(n,s),new it(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ro(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let l=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(t+l,e+a,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,l,a){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,l,a),this}absellipse(t,e,n,s,r,o,l,a){let c=new ir(t,e,n,s,r,o,l,a);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},nn=class extends ms{constructor(t){super(t),this.uuid=dr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ms().fromJSON(s))}return this}};dh=class{static triangulate(t,e,n=2){return rm(t,e,n)}},Wn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];$u(t),ju(n,t);let o=t.length;e.forEach($u);for(let a=0;a<e.length;a++)s.push(o),o+=e[a].length,ju(n,e[a]);let l=dh.triangulate(n,s);for(let a=0;a<l.length;a+=3)r.push(l.slice(a,a+3));return r}};fn=class i extends Se{constructor(t=new nn([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let l=0,a=t.length;l<a;l++){let c=t[l];o(c)}this.setAttribute("position",new Xt(s,3)),this.setAttribute("uv",new Xt(r,2)),this.computeVertexNormals();function o(l){let a=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:f-.1,S=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:bm,b,M=!1,y,_,m,T;if(p){b=p.getSpacedPoints(h),M=!0,d=!1;let rt=p.isCatmullRomCurve3?p.closed:!1;y=p.computeFrenetFrames(h,rt),_=new z,m=new z,T=new z}d||(g=0,f=0,x=0,S=0);let A=l.extractPoints(c),w=A.shape,R=A.holes;!Wn.isClockWise(w)&&(w=w.reverse());for(let rt=0,xt=R.length;rt<xt;rt++){let H=R[rt];Wn.isClockWise(H)&&(R[rt]=H.reverse())}function I(rt){let H=10000000000000001e-36,Ot=rt[0];for(let pt=1;pt<=rt.length;pt++){let Yt=pt%rt.length,Rt=rt[Yt],fe=Rt.x-Ot.x,de=Rt.y-Ot.y,ve=fe*fe+de*de,O=Math.max(Math.abs(Rt.x),Math.abs(Rt.y),Math.abs(Ot.x),Math.abs(Ot.y)),Ne=H*O*O;if(ve<=Ne){rt.splice(Yt,1),pt--;continue}Ot=Rt}}I(w),R.forEach(I);let L=R.length,N=w;for(let rt=0;rt<L;rt++){let xt=R[rt];w=w.concat(xt)}function k(rt,xt,H){return xt||ie("ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(xt,H)}let B=w.length;function X(rt,xt,H){let Ot,pt,Yt,Rt=rt.x-xt.x,fe=rt.y-xt.y,de=H.x-rt.x,ve=H.y-rt.y,O=Rt*Rt+fe*fe,Ne=Rt*ve-fe*de;if(Math.abs(Ne)>Number.EPSILON){let ue=Math.sqrt(O),we=Math.sqrt(de*de+ve*ve),vt=xt.x-fe/ue,Me=xt.y+Rt/ue,$t=H.x-ve/we,te=H.y+de/we,D=(($t-vt)*ve-(te-Me)*de)/(Rt*ve-fe*de);Ot=vt+Rt*D-rt.x,pt=Me+fe*D-rt.y;let E=Ot*Ot+pt*pt;if(E<=2)return new it(Ot,pt);Yt=Math.sqrt(E/2)}else{let ue=!1;Rt>Number.EPSILON?de>Number.EPSILON&&(ue=!0):Rt<-Number.EPSILON?de<-Number.EPSILON&&(ue=!0):Math.sign(fe)===Math.sign(ve)&&(ue=!0),ue?(Ot=-fe,pt=Rt,Yt=Math.sqrt(O)):(Ot=Rt,pt=fe,Yt=Math.sqrt(O/2))}return new it(Ot/Yt,pt/Yt)}let G=[];for(let rt=0,xt=N.length,H=xt-1,Ot=rt+1;rt<xt;rt++,H++,Ot++)H===xt&&(H=0),Ot===xt&&(Ot=0),G[rt]=X(N[rt],N[H],N[Ot]);let q=[],st,at=G.concat();for(let rt=0,xt=L;rt<xt;rt++){let H=R[rt];st=[];for(let Ot=0,pt=H.length,Yt=pt-1,Rt=Ot+1;Ot<pt;Ot++,Yt++,Rt++)Yt===pt&&(Yt=0),Rt===pt&&(Rt=0),st[Ot]=X(H[Ot],H[Yt],H[Rt]);q.push(st),at=at.concat(st)}let Bt;if(g===0)Bt=Wn.triangulateShape(N,R);else{let rt=[],xt=[];for(let H=0;H<g;H++){let Ot=H/g,pt=f*Math.cos(Ot*Math.PI/2),Yt=x*Math.sin(Ot*Math.PI/2)+S;for(let Rt=0,fe=N.length;Rt<fe;Rt++){let de=k(N[Rt],G[Rt],Yt);ht(de.x,de.y,-pt),Ot===0&&rt.push(de)}for(let Rt=0,fe=L;Rt<fe;Rt++){let de=R[Rt];st=q[Rt];let ve=[];for(let O=0,Ne=de.length;O<Ne;O++){let ue=k(de[O],st[O],Yt);ht(ue.x,ue.y,-pt),Ot===0&&ve.push(ue)}Ot===0&&xt.push(ve)}}Bt=Wn.triangulateShape(rt,xt)}let W=Bt.length,K=x+S;for(let rt=0;rt<B;rt++){let xt=d?k(w[rt],at[rt],K):w[rt];M?(m.copy(y.normals[0]).multiplyScalar(xt.x),_.copy(y.binormals[0]).multiplyScalar(xt.y),T.copy(b[0]).add(m).add(_),ht(T.x,T.y,T.z)):ht(xt.x,xt.y,0)}for(let rt=1;rt<=h;rt++)for(let xt=0;xt<B;xt++){let H=d?k(w[xt],at[xt],K):w[xt];M?(m.copy(y.normals[rt]).multiplyScalar(H.x),_.copy(y.binormals[rt]).multiplyScalar(H.y),T.copy(b[rt]).add(m).add(_),ht(T.x,T.y,T.z)):ht(H.x,H.y,u/h*rt)}for(let rt=g-1;rt>=0;rt--){let xt=rt/g,H=f*Math.cos(xt*Math.PI/2),Ot=x*Math.sin(xt*Math.PI/2)+S;for(let pt=0,Yt=N.length;pt<Yt;pt++){let Rt=k(N[pt],G[pt],Ot);ht(Rt.x,Rt.y,u+H)}for(let pt=0,Yt=R.length;pt<Yt;pt++){let Rt=R[pt];st=q[pt];for(let fe=0,de=Rt.length;fe<de;fe++){let ve=k(Rt[fe],st[fe],Ot);M?ht(ve.x,ve.y+b[h-1].y,b[h-1].x+H):ht(ve.x,ve.y,u+H)}}}ot(),dt();function ot(){let rt=s.length/3;if(d){let xt=0,H=B*xt;for(let Ot=0;Ot<W;Ot++){let pt=Bt[Ot];jt(pt[2]+H,pt[1]+H,pt[0]+H)}xt=h+g*2,H=B*xt;for(let Ot=0;Ot<W;Ot++){let pt=Bt[Ot];jt(pt[0]+H,pt[1]+H,pt[2]+H)}}else{for(let xt=0;xt<W;xt++){let H=Bt[xt];jt(H[2],H[1],H[0])}for(let xt=0;xt<W;xt++){let H=Bt[xt];jt(H[0]+B*h,H[1]+B*h,H[2]+B*h)}}n.addGroup(rt,s.length/3-rt,0)}function dt(){let rt=s.length/3,xt=0;lt(N,xt),xt+=N.length;for(let H=0,Ot=R.length;H<Ot;H++){let pt=R[H];lt(pt,xt),xt+=pt.length}n.addGroup(rt,s.length/3-rt,1)}function lt(rt,xt){let H=rt.length;for(;--H>=0;){let Ot=H,pt=H-1;pt<0&&(pt=rt.length-1);for(let Yt=0,Rt=h+g*2;Yt<Rt;Yt++){let fe=B*Yt,de=B*(Yt+1),ve=xt+Ot+fe,O=xt+pt+fe,Ne=xt+pt+de,ue=xt+Ot+de;Ut(ve,O,Ne,ue)}}}function ht(rt,xt,H){a.push(rt),a.push(xt),a.push(H)}function jt(rt,xt,H){Jt(rt),Jt(xt),Jt(H);let Ot=s.length/3,pt=v.generateTopUV(n,s,Ot-3,Ot-2,Ot-1);Qt(pt[0]),Qt(pt[1]),Qt(pt[2])}function Ut(rt,xt,H,Ot){Jt(rt),Jt(xt),Jt(Ot),Jt(xt),Jt(H),Jt(Ot);let pt=s.length/3,Yt=v.generateSideWallUV(n,s,pt-6,pt-3,pt-2,pt-1);Qt(Yt[0]),Qt(Yt[1]),Qt(Yt[3]),Qt(Yt[1]),Qt(Yt[2]),Qt(Yt[3])}function Jt(rt){s.push(a[rt*3+0]),s.push(a[rt*3+1]),s.push(a[rt*3+2])}function Qt(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Sm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let l=e[t.shapes[r]];n.push(l)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new hh[s.type]().fromJSON(s)),new i(n,t.options)}},bm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],l=t[n*3],a=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new it(r,o),new it(l,a),new it(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],l=t[e*3+1],a=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],x=t[s*3+2],S=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(l-h)<Math.abs(o-c)?[new it(o,1-a),new it(c,1-u),new it(d,1-x),new it(S,1-p)]:[new it(l,1-a),new it(h,1-u),new it(f,1-x),new it(g,1-p)]}};Ii=class i extends eo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},or=class i extends Se{constructor(t=[new it(0,-.5),new it(.5,0),new it(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ye(s,0,Math.PI*2);let r=[],o=[],l=[],a=[],c=[],h=1/e,u=new z,d=new it,f=new z,x=new z,S=new z,g=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-g,f.z=p*0,S.copy(f),f.normalize(),a.push(f.x,f.y,f.z);break;case t.length-1:S.normalize(),a.push(S.x,S.y,S.z);break;default:g=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.x+=S.x,f.y+=S.y,f.z+=S.z,f.normalize(),a.push(f.x,f.y,f.z),S.copy(x)}for(let v=0;v<=e;v++){let b=n+v*h*s,M=Math.sin(b),y=Math.cos(b);for(let _=0;_<=t.length-1;_++){u.x=t[_].x*M,u.y=t[_].y,u.z=t[_].x*y,o.push(u.x,u.y,u.z),d.x=v/e,d.y=_/(t.length-1),l.push(d.x,d.y);let m=a[3*_+0]*M,T=a[3*_+1],A=a[3*_+0]*y;c.push(m,T,A)}}for(let v=0;v<e;v++)for(let b=0;b<t.length-1;b++){let M=b+v*t.length,y=M,_=M+t.length,m=M+t.length+1,T=M+1;r.push(y,_,T),r.push(m,T,_)}this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("uv",new Xt(l,2)),this.setAttribute("normal",new Xt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},co=class i extends eo{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Cn=class i extends Se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,l=Math.floor(n),a=Math.floor(s),c=l+1,h=a+1,u=t/l,d=e/a,f=[],x=[],S=[],g=[];for(let p=0;p<h;p++){let v=p*d-o;for(let b=0;b<c;b++){let M=b*u-r;x.push(M,-v,0),S.push(0,0,1),g.push(b/l),g.push(1-p/a)}}for(let p=0;p<a;p++)for(let v=0;v<l;v++){let b=v+c*p,M=v+c*(p+1),y=v+1+c*(p+1),_=v+1+c*p;f.push(b,M,_),f.push(M,y,_)}this.setIndex(f),this.setAttribute("position",new Xt(x,3)),this.setAttribute("normal",new Xt(S,3)),this.setAttribute("uv",new Xt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ho=class i extends Se{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let l=[],a=[],c=[],h=[],u=t,d=(e-t)/s,f=new z,x=new it;for(let S=0;S<=s;S++){for(let g=0;g<=n;g++){let p=r+g/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),a.push(f.x,f.y,f.z),c.push(0,0,1),x.x=(f.x/e+1)/2,x.y=(f.y/e+1)/2,h.push(x.x,x.y)}u+=d}for(let S=0;S<s;S++){let g=S*(n+1);for(let p=0;p<n;p++){let v=p+g,b=v,M=v+n+1,y=v+n+2,_=v+1;l.push(b,M,_),l.push(M,y,_)}}this.setIndex(l),this.setAttribute("position",new Xt(a,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},uo=class i extends Se{constructor(t=new nn([new it(0,.5),new it(-.5,-.5),new it(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],l=0,a=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(l,a,h),l+=a,a=0;this.setIndex(n),this.setAttribute("position",new Xt(s,3)),this.setAttribute("normal",new Xt(r,3)),this.setAttribute("uv",new Xt(o,2));function c(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,x=d.holes;Wn.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=x.length;g<p;g++){let v=x[g];Wn.isClockWise(v)===!0&&(x[g]=v.reverse())}let S=Wn.triangulateShape(f,x);for(let g=0,p=x.length;g<p;g++){let v=x[g];f=f.concat(v)}for(let g=0,p=f.length;g<p;g++){let v=f[g];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let g=0,p=S.length;g<p;g++){let v=S[g],b=v[0]+u,M=v[1]+u,y=v[2]+u;n.push(b,M,y),a+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Tm(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};je=class i extends Se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let a=Math.min(o+l,Math.PI),c=0,h=[],u=new z,d=new z,f=[],x=[],S=[],g=[];for(let p=0;p<=n;p++){let v=[],b=p/n,M=o+b*l,y=t*Math.cos(M),_=Math.sqrt(t*t-y*y),m=0;p===0&&o===0?m=.5/e:p===n&&a===Math.PI&&(m=-.5/e);for(let T=0;T<=e;T++){let A=T/e,w=s+A*r;u.x=-_*Math.cos(w),u.y=y,u.z=_*Math.sin(w),x.push(u.x,u.y,u.z),d.copy(u).normalize(),S.push(d.x,d.y,d.z),g.push(A+m,1-b),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let b=h[p][v+1],M=h[p][v],y=h[p+1][v],_=h[p+1][v+1];(p!==0||o>0)&&f.push(b,M,_),(p!==n-1||a<Math.PI)&&f.push(M,y,_)}this.setIndex(f),this.setAttribute("position",new Xt(x,3)),this.setAttribute("normal",new Xt(S,3)),this.setAttribute("uv",new Xt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Xn=class i extends Se{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let a=[],c=[],h=[],u=[],d=new z,f=new z,x=new z;for(let S=0;S<=n;S++){let g=o+S/n*l;for(let p=0;p<=s;p++){let v=p/s*r;f.x=(t+e*Math.cos(g))*Math.cos(v),f.y=(t+e*Math.cos(g))*Math.sin(v),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),x.subVectors(f,d).normalize(),h.push(x.x,x.y,x.z),u.push(p/s),u.push(S/n)}}for(let S=1;S<=n;S++)for(let g=1;g<=s;g++){let p=(s+1)*S+g-1,v=(s+1)*(S-1)+g-1,b=(s+1)*(S-1)+g,M=(s+1)*S+g;a.push(p,v,M),a.push(v,b,M)}this.setIndex(a),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};ni={clone:Ss,merge:yn},Am=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Em=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ee=class extends jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Am,this.fragmentShader=Em,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ss(t.uniforms),this.uniformsGroups=wm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ft().setHex(s.value);break;case"v2":this.uniforms[n].value=new it().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new De().fromArray(s.value);break;case"m3":this.uniforms[n].value=new le().fromArray(s.value);break;case"m4":this.uniforms[n].value=new me().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ar=class extends Ee{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},dn=class extends jn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uo,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Li=class extends jn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uo,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Ml,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},al=class extends jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=If,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ll=class extends jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Xi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},cl=class extends Xi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oh,endingEnd:oh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case ah:r=t,l=2*e-n;break;case lh:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case ah:o=t,a=2*n-e;break;case lh:o=1,a=n+s[1]-s[0];break;default:o=t-1,a=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(a-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(n-e)/(s-e),S=x*x,g=S*x,p=-d*g+2*d*S-d*x,v=(1+d)*g+(-1.5-2*d)*S+(-.5+d)*x+1,b=(-1-f)*g+(1.5+f)*S+.5*x,M=f*g-f*S;for(let y=0;y!==l;++y)r[y]=p*o[h+y]+v*o[c+y]+b*o[a+y]+M*o[u+y];return r}},hl=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==l;++d)r[d]=o[c+d]*u+o[a+d]*h;return r}},ul=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},fl=class extends Xi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=this.inTangents,u=this.outTangents;if(!h||!u){let x=(n-e)/(s-e),S=1-x;for(let g=0;g!==l;++g)r[g]=o[c+g]*S+o[a+g]*x;return r}let d=l*2,f=t-1;for(let x=0;x!==l;++x){let S=o[c+x],g=o[a+x],p=f*d+x*2,v=u[p],b=u[p+1],M=t*d+x*2,y=h[M],_=h[M+1],m=Rm(n,e,v,y,s);r[x]=Jf(m,S,b,_,g)}return r}};Un=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=zs(e,this.TimeBufferType),this.values=zs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:zs(t.times,Array),values:zs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Pa(t.settings)&&(n.settings={inTangents:zs(t.settings.inTangents,Array),outTangents:zs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new fl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Hr:e=this.InterpolantFactoryMethodDiscrete;break;case qa:e=this.InterpolantFactoryMethodLinear;break;case Na:e=this.InterpolantFactoryMethodSmooth;break;case rh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ne("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hr;case this.InterpolantFactoryMethodLinear:return qa;case this.InterpolantFactoryMethodSmooth:return Na;case this.InterpolantFactoryMethodBezier:return rh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Pa(this.settings)&&(Ku(this.settings.inTangents,t),Ku(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Pa(this.settings)&&(tf(this.settings.inTangents,t),tf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ie("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ie("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==r;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){ie("KeyframeTrack: Time is not a valid number.",this,l,a),t=!1;break}if(o!==null&&o>a){ie("KeyframeTrack: Out of order keys.",this,l,a,o),t=!1;break}o=a}if(s!==void 0&&Cp(s))for(let l=0,a=s.length;l!==a;++l){let c=s[l];if(isNaN(c)){ie("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Na,r=t.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(s)a=!0;else{let u=l*n,d=u-n,f=u+n;for(let x=0;x!==n;++x){let S=e[u+x];if(S!==e[d+x]||S!==e[f+x]){a=!0;break}}}if(a){if(l!==o){t[o]=t[l];let u=l*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let l=r*n,a=o*n,c=0;c!==n;++c)e[a+c]=e[l+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Pa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=qa;qi=class extends Un{constructor(t,e,n){super(t,e,n)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Hr;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;dl=class extends Un{constructor(t,e,n,s){super(t,e,n,s)}};dl.prototype.ValueTypeName="color";pl=class extends Un{constructor(t,e,n,s){super(t,e,n,s)}};pl.prototype.ValueTypeName="number";ml=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-e)/(s-e),c=t*l;for(let h=c+l;c!==h;c+=4)en.slerpFlat(r,0,o,c-l,o,c,a);return r}},fo=class extends Un{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ml(this.times,this.values,this.getValueSize(),t)}};fo.prototype.ValueTypeName="quaternion";fo.prototype.InterpolantFactoryMethodSmooth=void 0;Yi=class extends Un{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Hr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;gl=class extends Un{constructor(t,e,n,s){super(t,e,n,s)}};gl.prototype.ValueTypeName="vector";Fa={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(ef(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!ef(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};xl=class{constructor(t,e,n){let s=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,l),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],x=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$f=new xl,lr=class{constructor(t){this.manager=t!==void 0?t:$f,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};lr.DEFAULT_MATERIAL_NAME="__DEFAULT";ks=new WeakMap,vl=class extends lr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Fa.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=ks.get(o);u===void 0&&(u=[],ks.set(o,u)),u.push({onLoad:e,onError:s})}return o}let l=qs("img");function a(){h(),e&&e(this);let u=ks.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}ks.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Fa.remove(`image:${t}`);let d=ks.get(this)||[];for(let f=0;f<d.length;f++){let x=d[f];x.onError&&x.onError(u)}ks.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){l.removeEventListener("load",a,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Fa.add(`image:${t}`,l),r.manager.itemStart(t),l.fetchPriority=this.priority,l.src=t,l}},po=class extends lr{constructor(t){super(t)}load(t,e,n,s){let r=new vn,o=new vl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(l){r.image=l,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},mo=class extends _n{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},go=class extends mo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},sh=new me,nf=new z,sf=new z,_l=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wi,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;nf.setFromMatrixPosition(t.matrixWorld),e.position.copy(nf),sf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(sf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){sh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(sh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,l=s?s.w/r.y:1,a=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Xs||t.reversedDepth?e.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),e.multiply(sh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ia=new z,La=new en,ai=new z,xo=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ia,La,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ia,La,ai.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ia,La,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ia,La,ai.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Hi=new z,rf=new it,of=new it,Mn=class extends xo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ya*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ic*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ya*2*Math.atan(Math.tan(Ic*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z)}getViewSize(t,e){return this.getViewBounds(t,rf,of),e.subVectors(of,rf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ic*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/a,e-=o.offsetY*n/c,s*=o.width/a,n*=o.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},xs=class extends xo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,l=s+e,a=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=h*this.view.offsetY,a=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ph=class extends _l{constructor(){super(new xs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vo=class extends mo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new ph}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},_o=class extends Se{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Gs=-90,Vs=1,cr=class extends _n{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(Gs,Vs,t,e);s.layers=this.layers,this.add(s);let r=new Mn(Gs,Vs,t,e);r.layers=this.layers,this.add(r);let o=new Mn(Gs,Vs,t,e);o.layers=this.layers,this.add(o);let l=new Mn(Gs,Vs,t,e);l.layers=this.layers,this.add(l);let a=new Mn(Gs,Vs,t,e);a.layers=this.layers,this.add(a);let c=new Mn(Gs,Vs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,l,a]=e;for(let c of e)this.remove(c);if(t===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===Xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},yl=class extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},yo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Pm.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};zh="\\[\\]\\.:\\/",Im=new RegExp("["+zh+"]","g"),kh="[^"+zh+"]",Lm="[^"+zh.replace("\\.","")+"]",Dm=/((?:WC+[\/:])*)/.source.replace("WC",kh),Nm=/(WCOD+)?/.source.replace("WCOD",Lm),Um=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kh),Fm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kh),Om=new RegExp("^"+Dm+Nm+Um+Fm+"$"),Bm=["material","materials","bones","map"],Da=["__proto__","constructor","prototype"],mh=class{constructor(t,e,n){let s=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Im,"")}static parseTrackName(t){let e=Om.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===e||l.uuid===e)return l;let a=n(l.children);if(a)return a}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(Da.includes(n)||Da.includes(e.objectIndex)||Da.includes(s)||Da.includes(r)){ie("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ie("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ie("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=mh;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];ny=new Float32Array(1),gh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function vd(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ym(i){let t=new WeakMap;function e(a,c){let h=a.array,u=a.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),a.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,a),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let x=1;x<d.length;x++){let S=d[f],g=d[x];g.start<=S.start+S.count+1?S.count=Math.max(S.count,g.start+g.count-S.start):(++f,d[f]=g)}d.length=f+1;for(let x=0,S=d.length;x<S;x++){let g=d[x];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a,c){return a.start-c.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function l(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,c),h.version=a.version}}return{get:r,remove:o,update:l}}function hc(i,t,e){return new Bo(i,{minFilter:Ms,generateMipmaps:t,type:Qe,colorSpace:Wr,depthBuffer:e})}function gr(i,t,e){return new Ee({name:i,uniforms:t,vertexShader:xe.cube_vert,fragmentShader:e,side:pn,blending:Di,depthTest:!1,depthWrite:!1})}function jf(i){return gr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Qf(i){return gr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function Rx(){return gr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function Ix(i,t,e,n,s,r){let o=new Ft(0),l=s===!0?0:1,a,c,h=null,u=0,d=null,f=new WeakMap,x=null;function S(y){let _=y.isScene===!0?y.background:null;if(_&&_.isTexture){let m=_.mapping;(m===Ni||m===Ji||m===Eo||m===Co)&&y.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=g(y):_=t.get(_)}return _}function g(y){let _=y.background,m=f.get(y);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(y,m));let T=y.backgroundBlurriness;if(m.texture!==_||m.version!==_.pmremVersion||m.blurriness!==T){let A=_.image;if(!(A&&(_.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;x===null&&(x=new Xh(i)),m.renderTarget=x.fromTexture(_,T,m.renderTarget),m.texture!==_&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),_.addEventListener("dispose",m.onTextureDispose),m.texture=_),m.version=_.pmremVersion,m.blurriness=T}return m.renderTarget.texture}function p(y){let _=!1,m=S(y);m===null?b(o,l):m&&m.isColor&&(b(m,1),_=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(y,_){let m=S(_);m&&m.isCubeTexture?(c===void 0&&(c=new oe(new Sn(1,1,1),new Ee({name:"BackgroundCubeMaterial",uniforms:Ss(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Px.makeRotationFromEuler(_.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(_d),c.material.toneMapped=be.getTransfer(m.colorSpace)!==Ce,(h!==m||u!==m.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=m,u=m.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(a===void 0&&(a=new oe(new Cn(2,2),new Ee({name:"BackgroundMaterial",uniforms:Ss(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=m,a.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,a.material.toneMapped=be.getTransfer(m.colorSpace)!==Ce,m.matrixAutoUpdate===!0&&m.updateMatrix(),a.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||u!==m.version||d!==i.toneMapping)&&(a.material.needsUpdate=!0,h=m,u=m.version,d=i.toneMapping),a.layers.enableAll(),y.unshift(a,a.geometry,a.material,0,0,null))}function b(y,_){y.getRGB(ac,Bh(i)),e.buffers.color.setClear(ac.r,ac.g,ac.b,_,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),f=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),l=_,b(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,b(o,l)},render:p,addToRenderList:v,dispose:M}}function Lx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function l(R,P,I,L,N){let k=!1,B=u(R,L,I,P);r!==B&&(r=B,c(r.object)),k=f(R,L,I,N),k&&x(R,L,I,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,M(R,P,I,L),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function a(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function u(R,P,I,L){let N=L.wireframe===!0,k=n[P.id];k===void 0&&(k={},n[P.id]=k);let B=R.isInstancedMesh===!0?R.id:0,X=k[B];X===void 0&&(X={},k[B]=X);let G=X[I.id];G===void 0&&(G={},X[I.id]=G);let q=G[N];return q===void 0&&(q=d(a()),G[N]=q),q}function d(R){let P=[],I=[],L=[];for(let N=0;N<e;N++)P[N]=0,I[N]=0,L[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:L,object:R,attributes:{},index:null}}function f(R,P,I,L){let N=r.attributes,k=P.attributes,B=0,X=I.getAttributes();for(let G in X)if(X[G].location>=0){let st=N[G],at=k[G];if(at===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(at=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(at=R.instanceColor)),st===void 0||st.attribute!==at||at&&st.data!==at.data)return!0;B++}return r.attributesNum!==B||r.index!==L}function x(R,P,I,L){let N={},k=P.attributes,B=0,X=I.getAttributes();for(let G in X)if(X[G].location>=0){let st=k[G];st===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(st=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(st=R.instanceColor));let at={};at.attribute=st,st&&st.data&&(at.data=st.data),N[G]=at,B++}r.attributes=N,r.attributesNum=B,r.index=L}function S(){let R=r.newAttributes;for(let P=0,I=R.length;P<I;P++)R[P]=0}function g(R){p(R,0)}function p(R,P){let I=r.newAttributes,L=r.enabledAttributes,N=r.attributeDivisors;I[R]=1,L[R]===0&&(i.enableVertexAttribArray(R),L[R]=1),N[R]!==P&&(i.vertexAttribDivisor(R,P),N[R]=P)}function v(){let R=r.newAttributes,P=r.enabledAttributes;for(let I=0,L=P.length;I<L;I++)P[I]!==R[I]&&(i.disableVertexAttribArray(I),P[I]=0)}function b(R,P,I,L,N,k,B){B===!0?i.vertexAttribIPointer(R,P,I,N,k):i.vertexAttribPointer(R,P,I,L,N,k)}function M(R,P,I,L){S();let N=L.attributes,k=I.getAttributes(),B=P.defaultAttributeValues;for(let X in k){let G=k[X];if(G.location>=0){let q=N[X];if(q===void 0&&(X==="instanceMatrix"&&R.instanceMatrix&&(q=R.instanceMatrix),X==="instanceColor"&&R.instanceColor&&(q=R.instanceColor)),q!==void 0){let st=q.normalized,at=q.itemSize,Bt=t.get(q);if(Bt===void 0)continue;let W=Bt.buffer,K=Bt.type,ot=Bt.bytesPerElement,dt=K===i.INT||K===i.UNSIGNED_INT||q.gpuType===Sl;if(q.isInterleavedBufferAttribute){let lt=q.data,ht=lt.isInterleavedBuffer===!0?lt.stride:lt.itemSize,jt=q.offset;if(lt.isInstancedInterleavedBuffer||lt.isInstancedBufferAttribute){for(let Ut=0;Ut<G.locationSize;Ut++)p(G.location+Ut,lt.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Ut=0;Ut<G.locationSize;Ut++)g(G.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Ut=0;Ut<G.locationSize;Ut++)b(G.location+Ut,at/G.locationSize,K,st,ht*ot,(jt+at/G.locationSize*Ut)*ot,dt)}else{if(q.isInstancedBufferAttribute){for(let lt=0;lt<G.locationSize;lt++)p(G.location+lt,q.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let lt=0;lt<G.locationSize;lt++)g(G.location+lt);i.bindBuffer(i.ARRAY_BUFFER,W);for(let lt=0;lt<G.locationSize;lt++)b(G.location+lt,at/G.locationSize,K,st,at*ot,at/G.locationSize*lt*ot,dt)}}else if(B!==void 0){let st=B[X];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(G.location,st);break;case 3:i.vertexAttrib3fv(G.location,st);break;case 4:i.vertexAttrib4fv(G.location,st);break;default:i.vertexAttrib1fv(G.location,st)}}}}v()}function y(){A();for(let R in n){let P=n[R];for(let I in P){let L=P[I];for(let N in L){let k=L[N];for(let B in k)h(k[B].object),delete k[B];delete L[N]}}delete n[R]}}function _(R){if(n[R.id]===void 0)return;let P=n[R.id];for(let I in P){let L=P[I];for(let N in L){let k=L[N];for(let B in k)h(k[B].object),delete k[B];delete L[N]}}delete n[R.id]}function m(R){for(let P in n){let I=n[P];for(let L in I){let N=I[L];if(N[R.id]===void 0)continue;let k=N[R.id];for(let B in k)h(k[B].object),delete k[B];delete N[R.id]}}}function T(R){for(let P in n){let I=n[P],L=R.isInstancedMesh===!0?R.id:0,N=I[L];if(N!==void 0){for(let k in N){let B=N[k];for(let X in B)h(B[X].object),delete B[X];delete N[k]}delete I[L],Object.keys(I).length===0&&delete n[P]}}}function A(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:A,resetDefaultState:w,dispose:y,releaseStatesOfGeometry:_,releaseStatesOfObject:T,releaseStatesOfProgram:m,initAttributes:S,enableAttribute:g,disableUnusedAttributes:v}}function Dx(i,t,e){let n;function s(a){n=a}function r(a,c){i.drawArrays(n,a,c),e.update(c,n,1)}function o(a,c,h){h!==0&&(i.drawArraysInstanced(n,a,c,h),e.update(c,n,h))}function l(a,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function Nx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==ei&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(m){let T=m===Qe&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Rn&&m!==Tn&&!T&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=a(c);h!==c&&(ne("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:M,maxSamples:y,samples:_}}function Ux(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Dn,l=new le,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,S=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||x===null||x.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,b=v*4,M=p.clippingState||null;a.value=M,M=h(x,d,b,f);for(let y=0;y!==b;++y)M[y]=e[y];p.clippingState=M,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=v}};function c(){a.value!==e&&(a.value=e,a.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,x){let S=u!==null?u.length:0,g=null;if(S!==0){if(g=a.value,x!==!0||g===null){let p=f+S*4,v=d.matrixWorldInverse;l.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,M=f;b!==S;++b,M+=4)o.copy(u[b]).applyMatrix4(v,l),o.normal.toArray(g,M),g[M+3]=o.constant}a.value=g,a.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,g}}function Gx(){return gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yd}u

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
	`)}function Vx(){return gr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Md}},`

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
	`)}function Hx(){return gr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ox}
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
	`)}function Wx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Eo||f===Co)if(t.has(d)){let x=t.get(d).texture;return l(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let S=new Bo(x.height);return S.fromEquirectangularTexture(i,d),t.set(d,S),d.addEventListener("dispose",c),l(S.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,x=f===Eo||f===Co,S=f===Ni||f===Ji;if(x||S){let g=e.get(d),p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new mr(i)),g=x?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return x&&v&&v.height>0||S&&v&&a(v)?(n===null&&(n=new mr(i)),g=x?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function l(d,f){return f===Eo?d.mapping=Ni:f===Co&&(d.mapping=Ji),d}function a(d){let f=0,x=6;for(let S=0;S<x;S++)d[S]!==void 0&&f++;return f===x}function c(d){let f=d.target;f.removeEventListener("dispose",c);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Xx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ci("WebGLRenderer: "+n+" extension not supported."),s}}}function qx(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function l(x){a(x.target)}function a(x){x.index!==null&&t.remove(x.index);for(let g in x.attributes)t.remove(x.attributes[g]);x.removeEventListener("dispose",l),delete s[x.id],o.unregister(x);let S=r.get(x);S&&(t.remove(S),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,S){return s[S.id]!==void 0||(S.addEventListener("dispose",l),s[S.id]=new WeakRef(S),o.register(S,S.id,S),e.memory.geometries++),S}function h(x){let S=x.attributes;for(let g in S)t.update(S[g],i.ARRAY_BUFFER)}function u(x){let S=x.index,g=x.attributes.position,p=0;if(g===void 0)return;let v=S!==null?S.count:g.count-1,b=g.count>=65535?Qs:js,M=new b(Math.ceil(v/3)*6,1),y=M.array;if(S!==null){let m=S.array;p=S.version;for(let T=0,A=0;T<v;T+=3){let w=m[T+0],R=m[T+1],P=m[T+2];y[A++]=w,y[A++]=R,y[A++]=R,y[A++]=P,y[A++]=P,y[A++]=w}}else{p=g.version;for(let m=0,T=0;m<v;m+=3){let A=m+0,w=m+1,R=m+2;y[T++]=A,y[T++]=w,y[T++]=w,y[T++]=R,y[T++]=R,y[T++]=A}}M.version=p;let _=r.get(x);_&&t.remove(_),r.set(x,M)}function d(x){let S=r.get(x);if(S){let g=x.index;g!==null&&S.version<g.version&&u(x)}else u(x);return r.get(x)}function f(){for(let x in s){let S=s[x].deref();S!==void 0&&a(S)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Yx(i,t,e){let n;function s(u){n=u}let r,o;function l(u){r=u.type,o=u.bytesPerElement}function a(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let S=0;for(let g=0;g<f;g++)S+=d[g];e.update(S,n,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=h}function Zx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:ie("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Jx(i,t,e){let n=new WeakMap,s=new De;function r(o,l,a){let c=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(l);if(d===void 0||d.count!==u){let A=function(){m.dispose(),n.delete(l),l.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let f=l.morphAttributes.position!==void 0,x=l.morphAttributes.normal!==void 0,S=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],p=l.morphAttributes.normal||[],v=l.morphAttributes.color||[],b=0;f===!0&&(b=1),x===!0&&(b=2),S===!0&&(b=3);let M=l.attributes.position.count*b,y=1;M>t.maxTextureSize&&(y=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let _=new Float32Array(M*y*4*u),m=new qr(_,M,y,u);m.type=Tn,m.needsUpdate=!0;let T=b*4;for(let w=0;w<u;w++){let R=g[w],P=p[w],I=v[w],L=M*y*4*w;for(let N=0;N<R.count;N++){let k=N*T;f===!0&&(s.fromBufferAttribute(R,N),_[L+k+0]=s.x,_[L+k+1]=s.y,_[L+k+2]=s.z,_[L+k+3]=0),x===!0&&(s.fromBufferAttribute(P,N),_[L+k+4]=s.x,_[L+k+5]=s.y,_[L+k+6]=s.z,_[L+k+7]=0),S===!0&&(s.fromBufferAttribute(I,N),_[L+k+8]=s.x,_[L+k+9]=s.y,_[L+k+10]=s.z,_[L+k+11]=I.itemSize===4?s.w:1)}}d={count:u,texture:m,size:new it(M,y)},n.set(l,d),l.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let S=0;S<c.length;S++)f+=c[S];let x=l.morphTargetsRelative?1:1-f;a.getUniforms().setValue(i,"morphTargetBaseInfluence",x),a.getUniforms().setValue(i,"morphTargetInfluences",c)}a.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),a.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function $x(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function l(){r=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:l}}function Qx(i,t,e,n,s,r){let o=new qe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,c=null,h=new Se;h.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Xt([0,2,0,0,2,0],2));let u=new ar({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new oe(h,u),f=new xs(-1,1,1,-1,0,1),x=null,S=null,g=!1,p,v=null,b=[],M=!1,y=performance.now();this.setSize=function(_,m){o.setSize(_,m),l!==null&&l.setSize(_,m),a!==null&&a.setSize(_,m);for(let T=0;T<b.length;T++){let A=b[T];A.setSize&&A.setSize(_,m)}},this.setEffects=function(_){b=_,M=b.length>0&&b[0].isRenderPass===!0;let m=o.width,T=o.height;b.length>0&&l===null&&(l=new qe(m,T,{type:Qe,depthBuffer:!1,stencilBuffer:!1}),a=new qe(m,T,{type:Qe,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&b.some(w=>w.needsDepthTexture===!0);A!==(o.depthTexture!==null)&&(A===!0&&c===null&&(c=new Pi(m,T),r===!0&&(c.format=mi,c.type=bs)),o.dispose(),o.depthTexture=A?c:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A);for(let w=0;w<b.length;w++){let R=b[w];R.setSize&&R.setSize(m,T),A&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(_,m){if(g||_.toneMapping===pi&&b.length===0)return!1;if(v=m,m!==null){let T=m.width,A=m.height;(o.width!==T||o.height!==A)&&this.setSize(T,A)}return M===!1&&_.setRenderTarget(o),p=_.toneMapping,_.toneMapping=pi,!0},this.hasRenderPass=function(){return M},this.end=function(_){_.toneMapping=p,g=!0;let m=performance.now(),T=(m-y)/1e3;y=m;let A=o,w=l;for(let R=0;R<b.length;R++){let P=b[R];P.enabled!==!1&&(P.render(_,w,A,T),P.needsSwap!==!1&&(A=w,w=w===l?a:l))}if(x!==_.outputColorSpace||S!==_.toneMapping){x=_.outputColorSpace,S=_.toneMapping,u.defines={},be.getTransfer(x)===Ce&&(u.defines.SRGB_TRANSFER="");let R=jx[S];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=A.texture,_.setRenderTarget(v),_.render(d,f),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}function xr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ed[s];if(r===void 0&&(r=new Float32Array(s),ed[s]=r),t!==0){n.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(r,l)}return r}function on(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function an(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function fc(i,t){let e=nd[t];e===void 0&&(e=new Int32Array(t),nd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Kx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2fv(this.addr,t),an(e,t)}}function ev(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;i.uniform3fv(this.addr,t),an(e,t)}}function nv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4fv(this.addr,t),an(e,t)}}function iv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;rd.set(n),i.uniformMatrix2fv(this.addr,!1,rd),an(e,n)}}function sv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;sd.set(n),i.uniformMatrix3fv(this.addr,!1,sd),an(e,n)}}function rv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;id.set(n),i.uniformMatrix4fv(this.addr,!1,id),an(e,n)}}function ov(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2iv(this.addr,t),an(e,t)}}function lv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3iv(this.addr,t),an(e,t)}}function cv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4iv(this.addr,t),an(e,t)}}function hv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2uiv(this.addr,t),an(e,t)}}function fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3uiv(this.addr,t),an(e,t)}}function dv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4uiv(this.addr,t),an(e,t)}}function dc(i){return i.version===0&&(i.compareFunction=Lh,i.needsUpdate=!0),i}function pv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=dc(Sd):r=bd,e.setTexture2D(t||r,s)}function mv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ad,s)}function gv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=dc(Td):r=Ed,e.setTextureCube(t||r,s)}function xv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||wd,s)}function vv(i){switch(i){case 5126:return Kx;case 35664:return tv;case 35665:return ev;case 35666:return nv;case 35674:return iv;case 35675:return sv;case 35676:return rv;case 5124:case 35670:return ov;case 35667:case 35671:return av;case 35668:case 35672:return lv;case 35669:case 35673:return cv;case 5125:return hv;case 36294:return uv;case 36295:return fv;case 36296:return dv;case 35678:case 36198:case 36298:case 36306:case 35682:return pv;case 35679:case 36299:case 36307:return mv;case 35680:case 36300:case 36308:case 36293:return gv;case 36289:case 36303:case 36311:case 36292:return xv}}function _v(i,t){i.uniform1fv(this.addr,t)}function yv(i,t){let e=xr(t,this.size,2);i.uniform2fv(this.addr,e)}function Mv(i,t){let e=xr(t,this.size,3);i.uniform3fv(this.addr,e)}function bv(i,t){let e=xr(t,this.size,4);i.uniform4fv(this.addr,e)}function Sv(i,t){let e=xr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Tv(i,t){let e=xr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function wv(i,t){let e=xr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Av(i,t){i.uniform1iv(this.addr,t)}function Ev(i,t){i.uniform2iv(this.addr,t)}function Cv(i,t){i.uniform3iv(this.addr,t)}function Rv(i,t){i.uniform4iv(this.addr,t)}function Pv(i,t){i.uniform1uiv(this.addr,t)}function Iv(i,t){i.uniform2uiv(this.addr,t)}function Lv(i,t){i.uniform3uiv(this.addr,t)}function Dv(i,t){i.uniform4uiv(this.addr,t)}function Nv(i,t,e){let n=this.cache,s=t.length,r=fc(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=dc(Sd):o=bd;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||o,r[l])}function Uv(i,t,e){let n=this.cache,s=t.length,r=fc(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ad,r[o])}function Fv(i,t,e){let n=this.cache,s=t.length,r=fc(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=dc(Td):o=Ed;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||o,r[l])}function Ov(i,t,e){let n=this.cache,s=t.length,r=fc(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||wd,r[o])}function Bv(i){switch(i){case 5126:return _v;case 35664:return yv;case 35665:return Mv;case 35666:return bv;case 35674:return Sv;case 35675:return Tv;case 35676:return wv;case 5124:case 35670:return Av;case 35667:case 35671:return Ev;case 35668:case 35672:return Cv;case 35669:case 35673:return Rv;case 5125:return Pv;case 36294:return Iv;case 36295:return Lv;case 36296:return Dv;case 35678:case 36198:case 36298:case 36306:case 35682:return Nv;case 35679:case 36299:case 36307:return Uv;case 35680:case 36300:case 36308:case 36293:return Fv;case 36289:case 36303:case 36311:case 36292:return Ov}}function od(i,t){i.seq.push(t),i.map[t.id]=t}function zv(i,t,e){let n=i.name,s=n.length;for(Hh.lastIndex=0;;){let r=Hh.exec(n),o=Hh.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===s){od(e,c===void 0?new qh(l,i,t):new Yh(l,i,t));break}else{let u=e.map[l];u===void 0&&(u=new Zh(l),od(e,u)),e=u}}}function ad(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function Vv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}function Hv(i){be._getMatrix(ld,be.workingColorSpace,i);let t=`mat3( ${ld.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(i)){case Xr:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return ne("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function cd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Vv(i.getShaderSource(t),l)}else return r}function Wv(i,t){let e=Hv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function qv(i,t){let e=Xv[t];return e===void 0?(ne("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Yv(){be.getLuminanceCoefficients(lc);let i=lc.x.toFixed(4),t=lc.y.toFixed(4),e=lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oo).join(`
`)}function Jv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $v(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function Oo(i){return i!==""}function hd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ud(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Jh(i){return i.replace(jv,Qv)}function Qv(i,t){let e=xe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Jh(e)}function fd(i){return i.replace(Kv,t_)}function t_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function n_(i){return e_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function s_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":i_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function o_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":r_[i.combine]||"ENVMAP_BLENDING_NONE"}function a_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,l=e.fragmentShader,a=n_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=s_(e),u=o_(e),d=Zv(e),f=Jv(r),x=s.createProgram(),S,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Oo).join(`
`),S.length>0&&(S+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Oo).join(`
`),g.length>0&&(g+=`
`)):(S=[dd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oo).join(`
`),g=[dd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?xe.tonemapping_pars_fragment:"",e.toneMapping!==pi?qv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,Wv("linearToOutputTexel",e.outputColorSpace),Yv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Oo).join(`
`)),o=Jh(o),o=hd(o,e),o=ud(o,e),l=Jh(l),l=hd(l,e),l=ud(l,e),o=fd(o),l=fd(l),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,S=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,g=["#define varying in",e.glslVersion===Nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=p+S+o,b=p+g+l,M=ad(s,s.VERTEX_SHADER,v),y=ad(s,s.FRAGMENT_SHADER,b);s.attachShader(x,M),s.attachShader(x,y),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function _(w){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(x)||"",P=s.getShaderInfoLog(M)||"",I=s.getShaderInfoLog(y)||"",L=R.trim(),N=P.trim(),k=I.trim(),B=!0,X=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,M,y);else{let G=cd(s,M,"vertex"),q=cd(s,y,"fragment");ie("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+L+`
`+G+`
`+q)}else L!==""?ne("WebGLProgram: Program Info Log:",L):(N===""||k==="")&&(X=!1);X&&(w.diagnostics={runnable:B,programLog:L,vertexShader:{log:N,prefix:S},fragmentShader:{log:k,prefix:g}})}s.deleteShader(M),s.deleteShader(y),m=new pr(s,x),T=$v(s,x)}let m;this.getUniforms=function(){return m===void 0&&_(this),m};let T;this.getAttributes=function(){return T===void 0&&_(this),T};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(x,kv)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=y,this}function c_(i){return i===$i||i===Do||i===No}function h_(i,t,e,n,s,r){let o=new Yr,l=new $h,a=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return a.add(m),m===0?"uv":`uv${m}`}function x(m,T,A,w,R,P){let I=w.fog,L=R.geometry,N=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?w.environment:null,k=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,B=t.get(m.envMap||N,k),X=d[m.type],G=n.precision;m.precision!==null&&(G=n.getMaxPrecision(m.precision),G!==m.precision&&ne("WebGLProgram.getParameters:",m.precision,"not supported, using",G,"instead."));let q=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,st=q!==void 0?q.length:0,at=0;L.morphAttributes.position!==void 0&&(at=1),L.morphAttributes.normal!==void 0&&(at=2),L.morphAttributes.color!==void 0&&(at=3);let Bt,W,K,ot;if(X){let At=xi[X];Bt=At.vertexShader,W=At.fragmentShader}else{Bt=m.vertexShader,W=m.fragmentShader;let At=l.getVertexShaderStage(m),pe=l.getFragmentShaderStage(m);l.update(m,At,pe),K=At.id,ot=pe.id}let dt=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),ht=R.isInstancedMesh===!0,jt=R.isBatchedMesh===!0,Ut=!!m.map,Jt=!!m.matcap,Qt=!!B,rt=Qt&&B.isPMREMTexture===!0,xt=!!m.aoMap,H=!!m.lightMap,Ot=!!m.bumpMap&&m.wireframe===!1,pt=!!m.normalMap,Yt=!!m.displacementMap,Rt=!!m.emissiveMap,fe=!!m.metalnessMap,de=!!m.roughnessMap,ve=m.anisotropy>0,O=m.clearcoat>0,Ne=m.diffuseRoughness>0,ue=m.dispersion>0,we=m.retroreflectivity>0,vt=m.iridescence>0,Me=m.sheen>0,$t=m.transmission>0,te=ve&&!!m.anisotropyMap,D=O&&!!m.clearcoatMap,E=O&&!!m.clearcoatNormalMap,Y=O&&!!m.clearcoatRoughnessMap,ut=Ne&&!!m.diffuseRoughnessMap,nt=vt&&!!m.iridescenceMap,gt=vt&&!!m.iridescenceThicknessMap,_t=Me&&!!m.sheenColorMap,tt=Me&&!!m.sheenRoughnessMap,et=!!m.specularMap,yt=!!m.specularColorMap,zt=!!m.specularIntensityMap,F=$t&&!!m.transmissionMap,Q=$t&&!!m.thicknessMap,ft=!!m.gradientMap,mt=!!m.alphaMap,St=m.alphaTest>0,wt=!!m.alphaHash,Kt=!!m.extensions,ct=pi;m.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(ct=i.toneMapping);let ce=rt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ht={shaderID:X,shaderType:m.type,shaderName:m.name,vertexShader:Bt,fragmentShader:W,defines:m.defines,customVertexShaderID:K,customFragmentShaderID:ot,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:G,batching:jt,batchingColor:jt&&R._colorsTexture!==null,instancing:ht,instancingColor:ht&&R.instanceColor!==null,instancingMorph:ht&&R.morphTexture!==null,outputColorSpace:dt===null?i.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:be.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Ut,matcap:Jt,envMap:Qt,envMapMode:Qt&&B.mapping,envMapPMREM:rt,envMapMaxLod:rt?ce.length-1:null,envMapSize:rt?ce[0].width:null,aoMap:xt,lightMap:H,bumpMap:Ot,normalMap:pt,displacementMap:Yt,emissiveMap:Rt,normalMapObjectSpace:pt&&m.normalMapType===Lf,normalMapTangentSpace:pt&&m.normalMapType===Uo,packedNormalMap:pt&&m.normalMapType===Uo&&c_(m.normalMap.format),metalnessMap:fe,roughnessMap:de,anisotropy:ve,anisotropyMap:te,clearcoat:O,clearcoatMap:D,clearcoatNormalMap:E,clearcoatRoughnessMap:Y,diffuseRoughness:Ne,diffuseRoughnessMap:ut,dispersion:ue,retroreflection:we,iridescence:vt,iridescenceMap:nt,iridescenceThicknessMap:gt,sheen:Me,sheenColorMap:_t,sheenRoughnessMap:tt,specularMap:et,specularColorMap:yt,specularIntensityMap:zt,transmission:$t,transmissionMap:F,thicknessMap:Q,gradientMap:ft,opaque:m.transparent===!1&&m.blending===ur&&m.alphaToCoverage===!1,alphaMap:mt,alphaTest:St,alphaHash:wt,combine:m.combine,mapUv:Ut&&f(m.map.channel),aoMapUv:xt&&f(m.aoMap.channel),lightMapUv:H&&f(m.lightMap.channel),bumpMapUv:Ot&&f(m.bumpMap.channel),normalMapUv:pt&&f(m.normalMap.channel),displacementMapUv:Yt&&f(m.displacementMap.channel),emissiveMapUv:Rt&&f(m.emissiveMap.channel),metalnessMapUv:fe&&f(m.metalnessMap.channel),roughnessMapUv:de&&f(m.roughnessMap.channel),anisotropyMapUv:te&&f(m.anisotropyMap.channel),clearcoatMapUv:D&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:tt&&f(m.sheenRoughnessMap.channel),specularMapUv:et&&f(m.specularMap.channel),specularColorMapUv:yt&&f(m.specularColorMap.channel),specularIntensityMapUv:zt&&f(m.specularIntensityMap.channel),transmissionMapUv:F&&f(m.transmissionMap.channel),thicknessMapUv:Q&&f(m.thicknessMap.channel),alphaMapUv:mt&&f(m.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(pt||ve),vertexNormals:!!L.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!L.attributes.uv&&(Ut||mt),fog:!!I,useFog:m.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||L.attributes.normal===void 0&&pt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:lt,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:at,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:ct,decodeVideoTexture:Ut&&m.map.isVideoTexture===!0&&be.getTransfer(m.map.colorSpace)===Ce,decodeVideoTextureEmissive:Rt&&m.emissiveMap.isVideoTexture===!0&&be.getTransfer(m.emissiveMap.colorSpace)===Ce,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Je,flipSided:m.side===pn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Kt&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&m.extensions.multiDraw===!0||jt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ht.vertexUv1s=a.has(1),Ht.vertexUv2s=a.has(2),Ht.vertexUv3s=a.has(3),a.clear(),Ht}function S(m){let T=[];if(m.shaderID?T.push(m.shaderID):(T.push(m.customVertexShaderID),T.push(m.customFragmentShaderID)),m.defines!==void 0)for(let A in m.defines)T.push(A),T.push(m.defines[A]);return m.isRawShaderMaterial===!1&&(g(T,m),p(T,m)),T.push(m.customProgramCacheKey),T.join()}function g(m,T){m.push(T.precision),m.push(T.outputColorSpace),m.push(T.envMapMode),m.push(T.envMapPMREM),m.push(T.envMapMaxLod),m.push(T.envMapSize),m.push(T.mapUv),m.push(T.alphaMapUv),m.push(T.lightMapUv),m.push(T.aoMapUv),m.push(T.bumpMapUv),m.push(T.normalMapUv),m.push(T.displacementMapUv),m.push(T.emissiveMapUv),m.push(T.metalnessMapUv),m.push(T.roughnessMapUv),m.push(T.anisotropyMapUv),m.push(T.clearcoatMapUv),m.push(T.clearcoatNormalMapUv),m.push(T.clearcoatRoughnessMapUv),m.push(T.diffuseRoughnessMapUv),m.push(T.iridescenceMapUv),m.push(T.iridescenceThicknessMapUv),m.push(T.sheenColorMapUv),m.push(T.sheenRoughnessMapUv),m.push(T.specularMapUv),m.push(T.specularColorMapUv),m.push(T.specularIntensityMapUv),m.push(T.transmissionMapUv),m.push(T.thicknessMapUv),m.push(T.combine),m.push(T.fogExp2),m.push(T.sizeAttenuation),m.push(T.morphTargetsCount),m.push(T.numSunLights),m.push(T.numDirLights),m.push(T.numPointLights),m.push(T.numSpotLights),m.push(T.numSpotLightMaps),m.push(T.numHemiLights),m.push(T.numRectAreaLights),m.push(T.numSunLightShadows),m.push(T.numDirLightShadows),m.push(T.numPointLightShadows),m.push(T.numSpotLightShadows),m.push(T.numSpotLightShadowsWithMaps),m.push(T.numLightProbeGrids),m.push(T.shadowMapType),m.push(T.toneMapping),m.push(T.numClippingPlanes),m.push(T.numClipIntersection),m.push(T.depthPacking)}function p(m,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function v(m){let T=d[m.type],A;if(T){let w=xi[T];A=ni.clone(w.uniforms)}else A=m.uniforms;return A}function b(m,T){let A=h.get(T);return A!==void 0?++A.usedTimes:(A=new a_(i,T,m,s),c.push(A),h.set(T,A)),A}function M(m){if(--m.usedTimes===0){let T=c.indexOf(m);c[T]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function y(m){l.remove(m)}function _(){l.dispose()}return{getParameters:x,getProgramCacheKey:S,getUniforms:v,acquireProgram:b,releaseProgram:M,releaseShaderCache:y,programs:c,dispose:_}}function u_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,a){i.get(o)[l]=a}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function f_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function pd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function md(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function l(d,f,x,S,g,p){let v=i[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:x,materialVariant:o(d),groupOrder:S,renderOrder:d.renderOrder,z:g,group:p},i[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=x,v.materialVariant=o(d),v.groupOrder=S,v.renderOrder=d.renderOrder,v.z=g,v.group=p),t++,v}function a(d,f,x,S,g,p,v){v.reversedDepth===!0&&(g=-g);let b=l(d,f,x,S,g,p);x.transmission>0?n.push(b):x.transparent===!0?s.push(b):e.push(b)}function c(d,f,x,S,g,p){let v=l(d,f,x,S,g,p);x.transmission>0?n.unshift(v):x.transparent===!0?s.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||f_),n.length>1&&n.sort(f||pd),s.length>1&&s.sort(f||pd)}function u(){for(let d=t,f=i.length;d<f;d++){let x=i[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:h}}function d_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new md,i.set(n,[o])):s>=r.length?(o=new md,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function p_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new Ft};break;case"SpotLight":e={position:new z,direction:new z,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function m_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function x_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function v_(i){let t=new p_,e=m_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new me,o=new me;function l(c){let h=0,u=0,d=0,f=0,x=0,S=0,g=0,p=0,v=0,b=0,M=0,y=0,_=0,m=0,T=0,A=0;c.sort(x_);for(let R=0,P=c.length;R<P;R++){let I=c[R],L=I.color,N=I.intensity,k=I.distance,B=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===$i?B=I.shadow.map.texture:B=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=L.r*N,u+=L.g*N,d+=L.b*N;else if(I.isSunLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let G=I.shadow,q=e.get(I);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[x]=q,n.sunShadowMap[x]=B;let st=G.getViewportCount();for(let at=0;at<st;at++)n.sunShadowMatrix[S+at]=G.getMatrix(at),n.sunShadowCascade[S+at]=G._cascadeData[at];S+=st,x++}n.sun[f]=X,f++}else if(I.isDirectionalLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let G=I.shadow,q=e.get(I);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,n.directionalShadow[g]=q,n.directionalShadowMap[g]=B,n.directionalShadowMatrix[g]=I.shadow.matrix,y++}n.directional[g]=X,g++}else if(I.isSpotLight){let X=t.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(L).multiplyScalar(N),X.distance=k,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,n.spot[v]=X;let G=I.shadow;if(I.map&&(n.spotLightMap[T]=I.map,T++,G.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[v]=G.matrix,I.castShadow){let q=e.get(I);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,n.spotShadow[v]=q,n.spotShadowMap[v]=B,m++}v++}else if(I.isRectAreaLight){let X=t.get(I);X.color.copy(L).multiplyScalar(N),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),n.rectArea[b]=X,b++}else if(I.isPointLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let G=I.shadow,q=e.get(I);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,q.shadowCameraNear=G.camera.near,q.shadowCameraFar=G.camera.far,n.pointShadow[p]=q,n.pointShadowMap[p]=B,n.pointShadowMatrix[p]=I.shadow.matrix,_++}n.point[p]=X,p++}else if(I.isHemisphereLight){let X=t.get(I);X.skyColor.copy(I.color).multiplyScalar(N),X.groundColor.copy(I.groundColor).multiplyScalar(N),n.hemi[M]=X,M++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let w=n.hash;(w.sunLength!==f||w.directionalLength!==g||w.pointLength!==p||w.spotLength!==v||w.rectAreaLength!==b||w.hemiLength!==M||w.numSunShadows!==x||w.numDirectionalShadows!==y||w.numPointShadows!==_||w.numSpotShadows!==m||w.numSpotMaps!==T)&&(n.sun.length=f,n.directional.length=g,n.spot.length=v,n.rectArea.length=b,n.point.length=p,n.hemi.length=M,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,w.sunLength=f,w.directionalLength=g,w.pointLength=p,w.spotLength=v,w.rectAreaLength=b,w.hemiLength=M,w.numSunShadows=x,w.numDirectionalShadows=y,w.numPointShadows=_,w.numSpotShadows=m,w.numSpotMaps=T,n.version=g_++)}function a(c,h){let u=0,d=0,f=0,x=0,S=0,g=0,p=h.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let M=c[v];if(M.isSunLight){let y=n.sun[u];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(p),u++}else if(M.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),d++}else if(M.isSpotLight){let y=n.spot[x];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),x++}else if(M.isRectAreaLight){let y=n.rectArea[S];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),S++}else if(M.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let y=n.hemi[g];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(p),g++}}}return{setup:l,setupView:a,state:n}}function gd(i){let t=new v_(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function l(u){n.push(u)}function a(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:l}}function __(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),l;return o===void 0?(l=new gd(i),t.set(s,[l])):r>=o.length?(l=new gd(i),o.push(l)):l=o[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}function T_(i,t,e){let n=new Wi,s=new it,r=new it,o=new De,l=new al,a=new ll,c={},h=e.maxTextureSize,u={[Zi]:pn,[pn]:Zi,[Je]:Je},d=new Ee({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:y_,fragmentShader:M_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new Se;x.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new oe(x,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vs;let p=this.type;this.render=function(_,m,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||_.length===0)return;this.type===cf&&(ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vs);let A=i.getRenderTarget(),w=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Di),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let I=p!==this.type;I&&m.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(N=>N.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,N=_.length;L<N;L++){let k=_[L],B=k.shadow;if(B===void 0){ne("WebGLShadowMap:",k,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let X=B.getFrameExtents();s.multiply(X),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,B.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=G,B.map===null||I===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===hr){if(k.isPointLight){ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new qe(s.x,s.y,{format:$i,type:Qe,minFilter:bn,magFilter:bn,generateMipmaps:!1}),B.map.texture.name=k.name+".shadowMap",B.map.depthTexture=new Pi(s.x,s.y,Tn),B.map.depthTexture.name=k.name+".shadowMapDepth",B.map.depthTexture.format=hi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Xe,B.map.depthTexture.magFilter=Xe}else k.isPointLight?(B.map=new Bo(s.x),B.map.depthTexture=new Qr(s.x,ti)):(B.map=new qe(s.x,s.y),B.map.depthTexture=new Pi(s.x,s.y,ti)),B.map.depthTexture.name=k.name+".shadowMap",B.map.depthTexture.format=hi,this.type===vs?(B.map.depthTexture.compareFunction=G?Ih:Ph,B.map.depthTexture.minFilter=bn,B.map.depthTexture.magFilter=bn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Xe,B.map.depthTexture.magFilter=Xe);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let q=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();k.isPointLight!==!0&&B.updateMatrices(k,T);let st=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:T.layers;for(let at=0;at<q;at++){let Bt=B.getCamera(at);if(k.isPointLight){let W=B.camera,K=B.matrix,ot=k.distance||W.far;ot!==W.far&&(W.far=ot,W.updateProjectionMatrix()),Fo.setFromMatrixPosition(k.matrixWorld),W.position.copy(Fo),Wh.copy(W.position),Wh.add(b_[at]),W.up.copy(S_[at]),W.lookAt(Wh),W.updateMatrixWorld(),K.makeTranslation(-Fo.x,-Fo.y,-Fo.z),xd.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),B._frustum.setFromProjectionMatrix(xd,W.coordinateSystem,W.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,at),i.clear();else{at===0&&(i.setRenderTarget(B.map),i.clear());let W=B.getViewport(at);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),P.viewport(o)}n=B.getFrustum(at),M(m,T,Bt,k,st,this.type)}B.isPointLightShadow!==!0&&this.type===hr&&v(B,T),B.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(A,w,R)};function v(_,m){let T=t.update(S);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,f.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),_.mapPass===null?_.mapPass=new qe(s.x,s.y,{format:$i,type:Qe}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),d.uniforms.shadow_pass.value=_.map.depthTexture,d.uniforms.resolution.value.set(_.map.width,_.map.height),d.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(m,null,T,d,S,null),f.uniforms.shadow_pass.value=_.mapPass.texture,f.uniforms.resolution.value.set(_.map.width,_.map.height),f.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(m,null,T,f,S,null)}function b(_,m,T,A){let w=null,R=T.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(R!==void 0)w=R;else if(w=T.isPointLight===!0?a:l,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let P=w.uuid,I=m.uuid,L=c[P];L===void 0&&(L={},c[P]=L);let N=L[I];N===void 0&&(N=w.clone(),L[I]=N,m.addEventListener("dispose",y)),w=N}if(w.visible=m.visible,w.wireframe=m.wireframe,A===hr?w.side=m.shadowSide!==null?m.shadowSide:m.side:w.side=m.shadowSide!==null?m.shadowSide:u[m.side],w.alphaMap=m.alphaMap,w.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,w.map=m.map,w.clipShadows=m.clipShadows,w.clippingPlanes=m.clippingPlanes,w.clipIntersection=m.clipIntersection,w.displacementMap=m.displacementMap,w.displacementScale=m.displacementScale,w.displacementBias=m.displacementBias,w.wireframeLinewidth=m.wireframeLinewidth,w.linewidth=m.linewidth,T.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let P=i.properties.get(w);P.light=T}return w}function M(_,m,T,A,w,R){if(_.visible===!1)return;if(_.layers.test(w)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&R===hr)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,_.matrixWorld);let L=t.update(_),N=_.material;if(Array.isArray(N)){let k=L.groups;for(let B=0,X=k.length;B<X;B++){let G=k[B],q=N[G.materialIndex];if(q&&q.visible){let st=b(_,q,A,R);_.onBeforeShadow(i,_,m,T,L,st,G),i.renderBufferDirect(T,null,L,st,_,G),_.onAfterShadow(i,_,m,T,L,st,G)}}}else if(N.visible){let k=b(_,N,A,R);_.onBeforeShadow(i,_,m,T,L,k,null),i.renderBufferDirect(T,null,L,k,_,null),_.onAfterShadow(i,_,m,T,L,k,null)}}let I=_.children;for(let L=0,N=I.length;L<N;L++)M(I[L],m,T,A,w,R)}function y(_){_.target.removeEventListener("dispose",y);for(let T in c){let A=c[T],w=_.target.uuid;w in A&&(A[w].dispose(),delete A[w])}}}function w_(i,t){function e(){let F=!1,Q=new De,ft=null,mt=new De(0,0,0,0);return{setMask:function(St){ft!==St&&!F&&(i.colorMask(St,St,St,St),ft=St)},setLocked:function(St){F=St},setClear:function(St,wt,Kt,ct,ce){ce===!0&&(St*=ct,wt*=ct,Kt*=ct),Q.set(St,wt,Kt,ct),mt.equals(Q)===!1&&(i.clearColor(St,wt,Kt,ct),mt.copy(Q))},reset:function(){F=!1,ft=null,mt.set(-1,0,0,0)}}}function n(){let F=!1,Q=!1,ft=null,mt=null,St=null;return{setReversed:function(wt){if(Q!==wt){let Kt=t.get("EXT_clip_control");wt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),Q=wt;let ct=St;St=null,this.setClear(ct)}},getReversed:function(){return Q},setTest:function(wt){wt?lt(i.DEPTH_TEST):ht(i.DEPTH_TEST)},setMask:function(wt){ft!==wt&&!F&&(i.depthMask(wt),ft=wt)},setFunc:function(wt){if(Q&&(wt=Hf[wt]),mt!==wt){switch(wt){case Oa:i.depthFunc(i.NEVER);break;case Ba:i.depthFunc(i.ALWAYS);break;case za:i.depthFunc(i.LESS);break;case Ws:i.depthFunc(i.LEQUAL);break;case ka:i.depthFunc(i.EQUAL);break;case Ga:i.depthFunc(i.GEQUAL);break;case Va:i.depthFunc(i.GREATER);break;case Ha:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=wt}},setLocked:function(wt){F=wt},setClear:function(wt){St!==wt&&(St=wt,Q&&(wt=1-wt),i.clearDepth(wt))},reset:function(){F=!1,ft=null,mt=null,St=null,Q=!1}}}function s(){let F=!1,Q=null,ft=null,mt=null,St=null,wt=null,Kt=null,ct=null,ce=null;return{setTest:function(Ht){F||(Ht?lt(i.STENCIL_TEST):ht(i.STENCIL_TEST))},setMask:function(Ht){Q!==Ht&&!F&&(i.stencilMask(Ht),Q=Ht)},setFunc:function(Ht,At,pe){(ft!==Ht||mt!==At||St!==pe)&&(i.stencilFunc(Ht,At,pe),ft=Ht,mt=At,St=pe)},setOp:function(Ht,At,pe){(wt!==Ht||Kt!==At||ct!==pe)&&(i.stencilOp(Ht,At,pe),wt=Ht,Kt=At,ct=pe)},setLocked:function(Ht){F=Ht},setClear:function(Ht){ce!==Ht&&(i.clearStencil(Ht),ce=Ht)},reset:function(){F=!1,Q=null,ft=null,mt=null,St=null,wt=null,Kt=null,ct=null,ce=null}}}let r=new e,o=new n,l=new s,a={},c=new WeakMap,h={},u={},d={},f=new WeakMap,x=[],S=null,g=!1,p=null,v=null,b=null,M=null,y=null,_=null,m=null,T=new Ft(0,0,0),A=0,w=!1,R=null,P=null,I=null,L=null,N=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,X=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(G)[1]),B=X>=1):G.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),B=X>=2);let q=null,st={},at=i.getParameter(i.SCISSOR_BOX),Bt=i.getParameter(i.VIEWPORT),W=new De().fromArray(at),K=new De().fromArray(Bt);function ot(F,Q,ft,mt){let St=new Uint8Array(4),wt=i.createTexture();i.bindTexture(F,wt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Kt=0;Kt<ft;Kt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(Q+Kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return wt}let dt={};dt[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),dt[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),dt[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),lt(i.DEPTH_TEST),o.setFunc(Ws),pt(!1),Yt(xh),lt(i.CULL_FACE),H(Di);function lt(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function ht(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function jt(F,Q){return F===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===Q&&d[i.READ_FRAMEBUFFER]===Q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Q),d[i.DRAW_FRAMEBUFFER]=Q,d[i.READ_FRAMEBUFFER]=Q,!0):d[F]===Q?!1:(i.bindFramebuffer(F,Q),d[F]=Q,!0)}function Ut(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),d[F]||null}function Jt(F,Q){let ft=x,mt=!1;if(F){ft=f.get(Q),ft===void 0&&(ft=[],f.set(Q,ft));let St=F.textures;if(ft.length!==St.length||ft[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,Kt=St.length;wt<Kt;wt++)ft[wt]=i.COLOR_ATTACHMENT0+wt;ft.length=St.length,mt=!0}}else ft[0]!==i.BACK&&(ft[0]=i.BACK,mt=!0);mt&&i.drawBuffers(ft)}function Qt(F){return S!==F?(i.useProgram(F),S=F,!0):!1}let rt={[_s]:i.FUNC_ADD,[uf]:i.FUNC_SUBTRACT,[ff]:i.FUNC_REVERSE_SUBTRACT};rt[df]=i.MIN,rt[pf]=i.MAX;let xt={[mf]:i.ZERO,[gf]:i.ONE,[xf]:i.SRC_COLOR,[yh]:i.SRC_ALPHA,[Sf]:i.SRC_ALPHA_SATURATE,[Mf]:i.DST_COLOR,[_f]:i.DST_ALPHA,[vf]:i.ONE_MINUS_SRC_COLOR,[Mh]:i.ONE_MINUS_SRC_ALPHA,[bf]:i.ONE_MINUS_DST_COLOR,[yf]:i.ONE_MINUS_DST_ALPHA,[Tf]:i.CONSTANT_COLOR,[wf]:i.ONE_MINUS_CONSTANT_COLOR,[Af]:i.CONSTANT_ALPHA,[Ef]:i.ONE_MINUS_CONSTANT_ALPHA};function H(F,Q,ft,mt,St,wt,Kt,ct,ce,Ht){if(F===Di){g===!0&&(ht(i.BLEND),g=!1);return}if(g===!1&&(lt(i.BLEND),g=!0),F!==hf){if(F!==p||Ht!==w){if((v!==_s||y!==_s)&&(i.blendEquation(i.FUNC_ADD),v=_s,y=_s),Ht)switch(F){case ur:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fn:i.blendFunc(i.ONE,i.ONE);break;case vh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _h:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ie("WebGLState: Invalid blending: ",F);break}else switch(F){case ur:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vh:ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _h:ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ie("WebGLState: Invalid blending: ",F);break}b=null,M=null,_=null,m=null,T.set(0,0,0),A=0,p=F,w=Ht}return}St=St||Q,wt=wt||ft,Kt=Kt||mt,(Q!==v||St!==y)&&(i.blendEquationSeparate(rt[Q],rt[St]),v=Q,y=St),(ft!==b||mt!==M||wt!==_||Kt!==m)&&(i.blendFuncSeparate(xt[ft],xt[mt],xt[wt],xt[Kt]),b=ft,M=mt,_=wt,m=Kt),(ct.equals(T)===!1||ce!==A)&&(i.blendColor(ct.r,ct.g,ct.b,ce),T.copy(ct),A=ce),p=F,w=!1}function Ot(F,Q){F.side===Je?ht(i.CULL_FACE):lt(i.CULL_FACE);let ft=F.side===pn;Q&&(ft=!ft),pt(ft),F.blending===ur&&F.transparent===!1?H(Di):H(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let mt=F.stencilWrite;l.setTest(mt),mt&&(l.setMask(F.stencilWriteMask),l.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),l.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),fe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(F){R!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),R=F)}function Yt(F){F!==af?(lt(i.CULL_FACE),F!==P&&(F===xh?i.cullFace(i.BACK):F===lf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ht(i.CULL_FACE),P=F}function Rt(F){F!==I&&(B&&i.lineWidth(F),I=F)}function fe(F,Q,ft){F?(lt(i.POLYGON_OFFSET_FILL),(L!==Q||N!==ft)&&(L=Q,N=ft,o.getReversed()&&(Q=-Q,ft=-ft),i.polygonOffset(Q,ft))):ht(i.POLYGON_OFFSET_FILL)}function de(F){F?lt(i.SCISSOR_TEST):ht(i.SCISSOR_TEST)}function ve(F){F===void 0&&(F=i.TEXTURE0+k-1),q!==F&&(i.activeTexture(F),q=F)}function O(F,Q,ft){ft===void 0&&(q===null?ft=i.TEXTURE0+k-1:ft=q);let mt=st[ft];mt===void 0&&(mt={type:void 0,texture:void 0},st[ft]=mt),(mt.type!==F||mt.texture!==Q)&&(q!==ft&&(i.activeTexture(ft),q=ft),i.bindTexture(F,Q||dt[F]),mt.type=F,mt.texture=Q)}function Ne(){let F=st[q];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ue(){try{i.compressedTexImage2D(...arguments)}catch(F){ie("WebGLState:",F)}}function we(){try{i.compressedTexImage3D(...arguments)}catch(F){ie("WebGLState:",F)}}function vt(){try{i.texSubImage2D(...arguments)}catch(F){ie("WebGLState:",F)}}function Me(){try{i.texSubImage3D(...arguments)}catch(F){ie("WebGLState:",F)}}function $t(){try{i.compressedTexSubImage2D(...arguments)}catch(F){ie("WebGLState:",F)}}function te(){try{i.compressedTexSubImage3D(...arguments)}catch(F){ie("WebGLState:",F)}}function D(){try{i.texStorage2D(...arguments)}catch(F){ie("WebGLState:",F)}}function E(){try{i.texStorage3D(...arguments)}catch(F){ie("WebGLState:",F)}}function Y(){try{i.texImage2D(...arguments)}catch(F){ie("WebGLState:",F)}}function ut(){try{i.texImage3D(...arguments)}catch(F){ie("WebGLState:",F)}}function nt(F){return u[F]!==void 0?u[F]:i.getParameter(F)}function gt(F,Q){u[F]!==Q&&(i.pixelStorei(F,Q),u[F]=Q)}function _t(F){W.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),W.copy(F))}function tt(F){K.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),K.copy(F))}function et(F,Q){let ft=c.get(Q);ft===void 0&&(ft=new WeakMap,c.set(Q,ft));let mt=ft.get(F);mt===void 0&&(mt=i.getUniformBlockIndex(Q,F.name),i.uniformBlockBinding(Q,mt,mt),ft.set(F,mt))}function yt(F,Q,ft){let St=c.get(Q).get(F);a[St]!==ft&&(i.bindBufferBase(i.UNIFORM_BUFFER,St,ft),a[St]=ft)}function zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},q=null,st={},d={},a={},f=new WeakMap,x=[],S=null,g=!1,p=null,v=null,b=null,M=null,y=null,_=null,m=null,T=new Ft(0,0,0),A=0,w=!1,R=null,P=null,I=null,L=null,N=null,W.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:lt,disable:ht,bindFramebuffer:jt,getBoundFramebuffer:Ut,drawBuffers:Jt,useProgram:Qt,setBlending:H,setMaterial:Ot,setFlipSided:pt,setCullFace:Yt,setLineWidth:Rt,setPolygonOffset:fe,setScissorTest:de,activeTexture:ve,bindTexture:O,unbindTexture:Ne,compressedTexImage2D:ue,compressedTexImage3D:we,texImage2D:Y,texImage3D:ut,pixelStorei:gt,getParameter:nt,updateUBOMapping:et,uniformBlockBinding:yt,texStorage2D:D,texStorage3D:E,texSubImage2D:vt,texSubImage3D:Me,compressedTexSubImage2D:$t,compressedTexSubImage3D:te,scissor:_t,viewport:tt,reset:zt}}function A_(i,t,e,n,s,r,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,h=new WeakMap,u=new Set,d,f=new WeakMap,x=new Set,S=new FinalizationRegistry(D=>x.delete(D)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,E){return g?new OffscreenCanvas(D,E):qs("canvas")}function v(D,E,Y){let ut=1,nt=te(D);if((nt.width>Y||nt.height>Y)&&(ut=Y/Math.max(nt.width,nt.height)),ut<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let gt=Math.floor(ut*nt.width),_t=Math.floor(ut*nt.height);d===void 0&&(d=p(gt,_t));let tt=E?p(gt,_t):d;return tt.width=gt,tt.height=_t,tt.getContext("2d").drawImage(D,0,0,gt,_t),ne("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+gt+"x"+_t+")."),tt}else return"data"in D&&ne("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),D;return D}function b(D){return D.type===Tn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function M(D){i.generateMipmap(D)}function y(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(D,E,Y,ut,nt,gt=!1){if(D!==null){if(i[D]!==void 0)return i[D];ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let _t;ut&&(_t=t.get("EXT_texture_norm16"),_t||ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=E;if(E===i.RED&&(Y===i.FLOAT&&(tt=i.R32F),Y===i.HALF_FLOAT&&(tt=i.R16F),Y===i.UNSIGNED_BYTE&&(tt=i.R8),Y===i.UNSIGNED_SHORT&&_t&&(tt=_t.R16_EXT),Y===i.SHORT&&_t&&(tt=_t.R16_SNORM_EXT)),E===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(tt=i.R8UI),Y===i.UNSIGNED_SHORT&&(tt=i.R16UI),Y===i.UNSIGNED_INT&&(tt=i.R32UI),Y===i.BYTE&&(tt=i.R8I),Y===i.SHORT&&(tt=i.R16I),Y===i.INT&&(tt=i.R32I)),E===i.RG&&(Y===i.FLOAT&&(tt=i.RG32F),Y===i.HALF_FLOAT&&(tt=i.RG16F),Y===i.UNSIGNED_BYTE&&(tt=i.RG8),Y===i.UNSIGNED_SHORT&&_t&&(tt=_t.RG16_EXT),Y===i.SHORT&&_t&&(tt=_t.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(tt=i.RG8UI),Y===i.UNSIGNED_SHORT&&(tt=i.RG16UI),Y===i.UNSIGNED_INT&&(tt=i.RG32UI),Y===i.BYTE&&(tt=i.RG8I),Y===i.SHORT&&(tt=i.RG16I),Y===i.INT&&(tt=i.RG32I)),E===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),Y===i.UNSIGNED_INT&&(tt=i.RGB32UI),Y===i.BYTE&&(tt=i.RGB8I),Y===i.SHORT&&(tt=i.RGB16I),Y===i.INT&&(tt=i.RGB32I)),E===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),Y===i.UNSIGNED_INT&&(tt=i.RGBA32UI),Y===i.BYTE&&(tt=i.RGBA8I),Y===i.SHORT&&(tt=i.RGBA16I),Y===i.INT&&(tt=i.RGBA32I)),E===i.RGB&&(Y===i.UNSIGNED_SHORT&&_t&&(tt=_t.RGB16_EXT),Y===i.SHORT&&_t&&(tt=_t.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),E===i.RGBA){let et=gt?Xr:be.getTransfer(nt);Y===i.FLOAT&&(tt=i.RGBA32F),Y===i.HALF_FLOAT&&(tt=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(tt=et===Ce?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&_t&&(tt=_t.RGBA16_EXT),Y===i.SHORT&&_t&&(tt=_t.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function m(D,E){let Y;return D?E===null||E===ti||E===bs?Y=i.DEPTH24_STENCIL8:E===Tn?Y=i.DEPTH32F_STENCIL8:E===fr&&(Y=i.DEPTH24_STENCIL8,ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ti||E===bs?Y=i.DEPTH_COMPONENT24:E===Tn?Y=i.DEPTH_COMPONENT32F:E===fr&&(Y=i.DEPTH_COMPONENT16),Y}function T(D,E){return b(D)===!0||D.isFramebufferTexture&&D.minFilter!==Xe&&D.minFilter!==bn?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function A(D){let E=new WeakRef(D);n.get(D).__ref=E,x.add(E),S.register(D,E,E)}function w(D){let E=n.get(D).__ref;E!==void 0&&(x.delete(E),S.unregister(E))}function R(D){I(D.target)}function P(D){L(D.target)}function I(D){D.removeEventListener("dispose",R),w(D),k(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function L(D){D.removeEventListener("dispose",P),w(D),X(D)}function N(){for(let D of x){let E=D.deref();E!==void 0&&(E.isRenderTarget===!0?L(E):I(E))}x.clear(),u.clear()}function k(D){let E=n.get(D);if(E.__webglInit===void 0)return;let Y=D.source,ut=f.get(Y);if(ut){let nt=ut[E.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&B(D),Object.keys(ut).length===0&&f.delete(Y)}n.remove(D)}function B(D){let E=n.get(D);i.deleteTexture(E.__webglTexture);let Y=D.source,ut=f.get(Y);delete ut[E.__cacheKey],o.memory.textures--}function X(D){let E=n.get(D);E.__depthDisposeCallback&&E.__depthDisposeCallback();let Y=D.depthTexture;if(Y&&Y.renderTarget===D&&I(Y),D.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(E.__webglFramebuffer[nt]))for(let gt=0;gt<E.__webglFramebuffer[nt].length;gt++)i.deleteFramebuffer(E.__webglFramebuffer[nt][gt]);else i.deleteFramebuffer(E.__webglFramebuffer[nt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[nt])}else{if(Array.isArray(E.__webglFramebuffer))for(let nt=0;nt<E.__webglFramebuffer.length;nt++)i.deleteFramebuffer(E.__webglFramebuffer[nt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let nt=0;nt<E.__webglColorRenderbuffer.length;nt++)E.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[nt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ut=D.textures;for(let nt=0,gt=ut.length;nt<gt;nt++){let _t=n.get(ut[nt]);_t.__webglTexture&&(i.deleteTexture(_t.__webglTexture),o.memory.textures--),n.remove(ut[nt])}n.remove(D)}let G=0;function q(){G=0}function st(){return G}function at(D){G=D}function Bt(){let D=G;return D>=s.maxTextures&&ne("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,D}function W(D){let E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.mipmapsAutoUpdate),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function K(D,E){let Y=n.get(D);if(D.isVideoTexture&&Me(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Y.__version!==D.version){let ut=D.image;if(ut===null)ne("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)ne("WebGLRenderer: Texture marked for update but image is incomplete");else{H(Y,D,E);return}}else D.isExternalTexture&&(Y.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+E)}function ot(D,E){let Y=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){H(Y,D,E);return}else D.isExternalTexture&&(Y.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+E)}function dt(D,E){let Y=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){H(Y,D,E);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+E)}function lt(D,E){let Y=n.get(D);if(D.version>0&&Y.__version!==D.version){Ot(Y,D,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+E)}let ht={[Wa]:i.REPEAT,[li]:i.CLAMP_TO_EDGE,[Xa]:i.MIRRORED_REPEAT},jt={[Xe]:i.NEAREST,[bl]:i.NEAREST_MIPMAP_NEAREST,[Sh]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[Pf]:i.LINEAR_MIPMAP_NEAREST,[Ms]:i.LINEAR_MIPMAP_LINEAR},Ut={[Nf]:i.NEVER,[Lh]:i.ALWAYS,[Uf]:i.LESS,[Ph]:i.LEQUAL,[Ff]:i.EQUAL,[Ih]:i.GEQUAL,[Of]:i.GREATER,[Bf]:i.NOTEQUAL};function Jt(D,E){let Y=E.magFilter,ut=E.minFilter;if(E.type===Tn&&E.format!==hi&&E.format!==mi&&t.has("OES_texture_float_linear")===!1&&((Y!==Xe||ut!==Xe&&ut!==bl)&&ci("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=Xe,ut=ut!==Xe&&ut!==bn&&E.mipmaps.length>0?bl:Xe),i.texParameteri(D,i.TEXTURE_WRAP_S,ht[E.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,ht[E.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,ht[E.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,jt[Y]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,jt[ut]),E.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Ut[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Xe||E.minFilter!==Sh&&E.minFilter!==Ms||E.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Qt(D,E){let Y=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",R),A(E));let ut=E.source,nt=f.get(ut);nt===void 0&&(nt={},f.set(ut,nt));let gt=W(E);if(gt!==D.__cacheKey){nt[gt]===void 0&&(nt[gt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),nt[gt].usedTimes++;let _t=nt[D.__cacheKey];_t!==void 0&&(nt[D.__cacheKey].usedTimes--,_t.usedTimes===0&&B(E)),D.__cacheKey=gt,D.__webglTexture=nt[gt].texture}return Y}function rt(D,E,Y){return Math.floor(Math.floor(D/Y)/E)}function xt(D,E,Y,ut){let gt=D.updateRanges;if(gt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,Y,ut,E.data);else{gt.sort((zt,F)=>zt.start-F.start);let _t=0;for(let zt=1;zt<gt.length;zt++){let F=gt[_t],Q=gt[zt],ft=F.start+F.count,mt=rt(Q.start,E.width,4),St=rt(F.start,E.width,4);Q.start<=ft+1&&mt===St&&rt(Q.start+Q.count-1,E.width,4)===mt?F.count=Math.max(F.count,Q.start+Q.count-F.start):(++_t,gt[_t]=Q)}gt.length=_t+1;let tt=e.getParameter(i.UNPACK_ROW_LENGTH),et=e.getParameter(i.UNPACK_SKIP_PIXELS),yt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let zt=0,F=gt.length;zt<F;zt++){let Q=gt[zt],ft=Math.floor(Q.start/4),mt=Math.ceil(Q.count/4),St=ft%E.width,wt=Math.floor(ft/E.width),Kt=mt,ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,St),e.pixelStorei(i.UNPACK_SKIP_ROWS,wt),e.texSubImage2D(i.TEXTURE_2D,0,St,wt,Kt,ct,Y,ut,E.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,et),e.pixelStorei(i.UNPACK_SKIP_ROWS,yt)}}function H(D,E,Y){let ut=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ut=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ut=i.TEXTURE_3D);let nt=Qt(D,E),gt=E.source;e.bindTexture(ut,D.__webglTexture,i.TEXTURE0+Y);let _t=n.get(gt);if(gt.version!==_t.__version||nt===!0){if(e.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ct=be.getPrimaries(be.workingColorSpace),ce=E.colorSpace===On?null:be.getPrimaries(E.colorSpace),Ht=E.colorSpace===On||ct===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let et=v(E.image,!1,s.maxTextureSize);et=$t(E,et);let yt=r.convert(E.format,E.colorSpace),zt=r.convert(E.type),F=_(E.internalFormat,yt,zt,E.normalized,E.colorSpace,E.isVideoTexture);Jt(ut,E);let Q,ft=E.mipmaps,mt=E.isVideoTexture!==!0,St=_t.__version===void 0||nt===!0,wt=gt.dataReady,Kt=T(E,et);if(E.isDepthTexture)F=m(E.format===mi,E.type),St&&(mt?e.texStorage2D(i.TEXTURE_2D,1,F,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,F,et.width,et.height,0,yt,zt,null));else if(E.isDataTexture)if(ft.length>0){mt&&St&&e.texStorage2D(i.TEXTURE_2D,Kt,F,ft[0].width,ft[0].height);for(let ct=0,ce=ft.length;ct<ce;ct++)Q=ft[ct],mt?wt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,Q.width,Q.height,yt,zt,Q.data):e.texImage2D(i.TEXTURE_2D,ct,F,Q.width,Q.height,0,yt,zt,Q.data);E.generateMipmaps=!1}else mt?(St&&e.texStorage2D(i.TEXTURE_2D,Kt,F,et.width,et.height),wt&&xt(E,et,yt,zt)):e.texImage2D(i.TEXTURE_2D,0,F,et.width,et.height,0,yt,zt,et.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){mt&&St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,F,ft[0].width,ft[0].height,et.depth);for(let ct=0,ce=ft.length;ct<ce;ct++)if(Q=ft[ct],E.format!==ei)if(yt!==null)if(mt){if(wt)if(E.layerUpdates.size>0){let Ht=Gh(Q.width,Q.height,E.format,E.type);for(let At of E.layerUpdates){let pe=Q.data.subarray(At*Ht/Q.data.BYTES_PER_ELEMENT,(At+1)*Ht/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,At,Q.width,Q.height,1,yt,pe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,Q.width,Q.height,et.depth,yt,Q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,F,Q.width,Q.height,et.depth,0,Q.data,0,0);else ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mt?wt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,Q.width,Q.height,et.depth,yt,zt,Q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,F,Q.width,Q.height,et.depth,0,yt,zt,Q.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{mt&&St&&e.texStorage2D(i.TEXTURE_2D,Kt,F,ft[0].width,ft[0].height);for(let ct=0,ce=ft.length;ct<ce;ct++)Q=ft[ct],E.format!==ei?yt!==null?mt?wt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,Q.width,Q.height,yt,Q.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,F,Q.width,Q.height,0,Q.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?wt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,Q.width,Q.height,yt,zt,Q.data):e.texImage2D(i.TEXTURE_2D,ct,F,Q.width,Q.height,0,yt,zt,Q.data)}else if(E.isDataArrayTexture)if(mt){if(St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,F,et.width,et.height,et.depth),wt)if(E.layerUpdates.size>0){let ct=Gh(et.width,et.height,E.format,E.type);for(let ce of E.layerUpdates){let Ht=et.data.subarray(ce*ct/et.data.BYTES_PER_ELEMENT,(ce+1)*ct/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ce,et.width,et.height,1,yt,zt,Ht)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,yt,zt,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,F,et.width,et.height,et.depth,0,yt,zt,et.data);else if(E.isData3DTexture)mt?(St&&e.texStorage3D(i.TEXTURE_3D,Kt,F,et.width,et.height,et.depth),wt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,yt,zt,et.data)):e.texImage3D(i.TEXTURE_3D,0,F,et.width,et.height,et.depth,0,yt,zt,et.data);else if(E.isFramebufferTexture){if(St)if(mt)e.texStorage2D(i.TEXTURE_2D,Kt,F,et.width,et.height);else{let ct=et.width,ce=et.height;for(let Ht=0;Ht<Kt;Ht++)e.texImage2D(i.TEXTURE_2D,Ht,F,ct,ce,0,yt,zt,null),ct>>=1,ce>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ct=i.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==ct){ct.appendChild(et),u.add(E),ct.onpaint=pe=>{let Fe=pe.changedElements;for(let $e of u)Fe.includes($e.image)&&($e.needsUpdate=!0)},ct.requestPaint();return}let ce;try{ce=ct.getElementImageDefaultSize(et)}catch(pe){if(pe.name!=="InvalidStateError")throw pe;ct.requestPaint();return}let Ht=Math.ceil(ce.width),At=Math.ceil(ce.height);if(Ht===0||At===0)return;(St||D.__width!==Ht||D.__height!==At)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ht,At,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Ht,D.__height=At),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,et,{width:Ht,height:At}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ft.length>0){if(mt&&St){let ct=te(ft[0]);e.texStorage2D(i.TEXTURE_2D,Kt,F,ct.width,ct.height)}for(let ct=0,ce=ft.length;ct<ce;ct++)Q=ft[ct],mt?wt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,yt,zt,Q):e.texImage2D(i.TEXTURE_2D,ct,F,yt,zt,Q);E.generateMipmaps=!1}else if(mt){if(St){let ct=te(et);e.texStorage2D(i.TEXTURE_2D,Kt,F,ct.width,ct.height)}wt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt,zt,et)}else e.texImage2D(i.TEXTURE_2D,0,F,yt,zt,et);b(E)&&E.mipmapsAutoUpdate===!0&&M(ut),_t.__version=gt.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function Ot(D,E,Y){if(E.image.length!==6)return;let ut=Qt(D,E),nt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+Y);let gt=n.get(nt);if(nt.version!==gt.__version||ut===!0){e.activeTexture(i.TEXTURE0+Y);let _t=be.getPrimaries(be.workingColorSpace),tt=E.colorSpace===On?null:be.getPrimaries(E.colorSpace),et=E.colorSpace===On||_t===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let yt=E.isCompressedTexture||E.image[0].isCompressedTexture,zt=E.image[0]&&E.image[0].isDataTexture,F=[];for(let At=0;At<6;At++)!yt&&!zt?F[At]=v(E.image[At],!0,s.maxCubemapSize):F[At]=zt?E.image[At].image:E.image[At],F[At]=$t(E,F[At]);let Q=F[0],ft=r.convert(E.format,E.colorSpace),mt=r.convert(E.type),St=_(E.internalFormat,ft,mt,E.normalized,E.colorSpace),wt=E.isVideoTexture!==!0,Kt=gt.__version===void 0||ut===!0,ct=nt.dataReady,ce=T(E,Q);Jt(i.TEXTURE_CUBE_MAP,E);let Ht;if(E.isDepthTexture){if(St=m(E.format===mi,E.type),Kt)if(wt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,St,Q.width,Q.height);else for(let At=0;At<6;At++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,St,Q.width,Q.height,0,ft,mt,null)}else if(yt){wt&&Kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ce,St,Q.width,Q.height);for(let At=0;At<6;At++){Ht=F[At].mipmaps;for(let pe=0;pe<Ht.length;pe++){let Fe=Ht[pe];E.format!==ei?ft!==null?wt?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,pe,0,0,Fe.width,Fe.height,ft,Fe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,pe,St,Fe.width,Fe.height,0,Fe.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):wt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,pe,0,0,Fe.width,Fe.height,ft,mt,Fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,pe,St,Fe.width,Fe.height,0,ft,mt,Fe.data)}}}else{if(Ht=E.mipmaps,wt&&Kt){Ht.length>0&&ce++;let At=te(F[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ce,St,At.width,At.height)}for(let At=0;At<6;At++)if(zt){wt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,F[At].width,F[At].height,ft,mt,F[At].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,St,F[At].width,F[At].height,0,ft,mt,F[At].data);for(let pe=0;pe<Ht.length;pe++){let $e=Ht[pe].image[At].image;wt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,pe+1,0,0,$e.width,$e.height,ft,mt,$e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,pe+1,St,$e.width,$e.height,0,ft,mt,$e.data)}}else{wt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,ft,mt,F[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,St,ft,mt,F[At]);for(let pe=0;pe<Ht.length;pe++){let Fe=Ht[pe];wt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,pe+1,0,0,ft,mt,Fe.image[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,pe+1,St,ft,mt,Fe.image[At])}}}b(E)&&E.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),gt.__version=nt.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function pt(D,E,Y,ut,nt,gt){let _t=r.convert(Y.format,Y.colorSpace),tt=r.convert(Y.type),et=_(Y.internalFormat,_t,tt,Y.normalized,Y.colorSpace),yt=n.get(E),zt=n.get(Y);if(zt.__renderTarget=E,!yt.__hasExternalTextures){let F=Math.max(1,E.width>>gt),Q=Math.max(1,E.height>>gt);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,gt,et,F,Q,E.depth,0,_t,tt,null):e.texImage2D(nt,gt,et,F,Q,0,_t,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),vt(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,nt,zt.__webglTexture,0,we(E)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ut,nt,zt.__webglTexture,gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(D,E,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,D),E.depthBuffer){let ut=E.depthTexture,nt=ut&&ut.isDepthTexture?ut.type:null,gt=m(E.stencilBuffer,nt),_t=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;vt(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(E),gt,E.width,E.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(E),gt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,gt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,D)}else{let ut=E.textures;for(let nt=0;nt<ut.length;nt++){let gt=ut[nt],_t=r.convert(gt.format,gt.colorSpace),tt=r.convert(gt.type),et=_(gt.internalFormat,_t,tt,gt.normalized,gt.colorSpace);vt(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(E),et,E.width,E.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(E),et,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,et,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rt(D,E,Y){let ut=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=n.get(E.depthTexture);nt.__renderTarget=E;let gt=ut?E.depthTexture.image[0]:E.depthTexture.image;(!nt.__webglTexture||gt.width!==E.width||gt.height!==E.height)&&(gt.width=E.width,gt.height=E.height,E.depthTexture.needsUpdate=!0),ut?lt(E.depthTexture,0):K(E.depthTexture,0);let _t=nt.__webglTexture,tt=we(E),et=ut?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,yt=E.depthTexture.format===mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===hi)vt(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,et,_t,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,yt,et,_t,0);else if(E.depthTexture.format===mi)vt(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,et,_t,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,yt,et,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fe(D){let E=n.get(D),Y=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){let ut=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ut){let nt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ut.removeEventListener("dispose",nt)};ut.addEventListener("dispose",nt),E.__depthDisposeCallback=nt}E.__boundDepthTexture=ut}if(D.depthTexture&&!E.__autoAllocateDepthBuffer)if(Y)for(let ut=0;ut<6;ut++)Rt(E.__webglFramebuffer[ut],D,ut);else D.texture.mipmaps.length>0?Rt(E.__webglFramebuffer[0],D,0):Rt(E.__webglFramebuffer,D,0);else if(Y){E.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ut]),E.__webglDepthbuffer[ut]===void 0)E.__webglDepthbuffer[ut]=i.createRenderbuffer(),Yt(E.__webglDepthbuffer[ut],D,!1);else{let nt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=E.__webglDepthbuffer[ut];i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,gt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Yt(E.__webglDepthbuffer,D,!1);else{let nt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function de(D,E,Y){let ut=n.get(D);E!==void 0&&pt(ut.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&fe(D)}function ve(D){let E=D.texture,Y=n.get(D),ut=n.get(E);D.addEventListener("dispose",P),A(D);let nt=D.textures,gt=D.isWebGLCubeRenderTarget===!0,_t=nt.length>1;if(_t||(ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture()),ut.__version=E.version,o.memory.textures++),gt){Y.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(E.mipmaps.length>0){Y.__webglFramebuffer[tt]=[];for(let et=0;et<E.mipmaps.length;et++)Y.__webglFramebuffer[tt][et]=i.createFramebuffer()}else Y.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(E.mipmaps.length>0){Y.__webglFramebuffer=[];for(let tt=0;tt<E.mipmaps.length;tt++)Y.__webglFramebuffer[tt]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(_t)for(let tt=0,et=nt.length;tt<et;tt++){let yt=n.get(nt[tt]);yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&vt(D)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let tt=0;tt<nt.length;tt++){let et=nt[tt];Y.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[tt]);let yt=r.convert(et.format,et.colorSpace),zt=r.convert(et.type),F=_(et.internalFormat,yt,zt,et.normalized,et.colorSpace,D.isXRRenderTarget===!0),Q=we(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,F,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),Yt(Y.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(gt){e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture),Jt(i.TEXTURE_CUBE_MAP,E);for(let tt=0;tt<6;tt++)if(E.mipmaps.length>0)for(let et=0;et<E.mipmaps.length;et++)pt(Y.__webglFramebuffer[tt][et],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else pt(Y.__webglFramebuffer[tt],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);b(E)?M(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let tt=0,et=nt.length;tt<et;tt++){let yt=nt[tt],zt=n.get(yt),F=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(F=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,zt.__webglTexture),Jt(F,yt),pt(Y.__webglFramebuffer,D,yt,i.COLOR_ATTACHMENT0+tt,F,0),b(yt)&&M(F)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(tt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,ut.__webglTexture),Jt(tt,E),E.mipmaps.length>0)for(let et=0;et<E.mipmaps.length;et++)pt(Y.__webglFramebuffer[et],D,E,i.COLOR_ATTACHMENT0,tt,et);else pt(Y.__webglFramebuffer,D,E,i.COLOR_ATTACHMENT0,tt,0);b(E)?M(tt):E.mipmaps.length>0&&i.texParameteri(tt,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&fe(D)}function O(D){let E=D.textures;for(let Y=0,ut=E.length;Y<ut;Y++){let nt=E[Y];if(b(nt)&&nt.mipmapsAutoUpdate===!0){let gt=y(D),_t=n.get(nt).__webglTexture;e.bindTexture(gt,_t),M(gt),e.unbindTexture()}}}let Ne=[];function ue(D){if(D.samples>0){if(vt(D)===!1){let E=D.textures,Y=D.width,ut=D.height,nt=i.COLOR_BUFFER_BIT,gt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(D),tt=E.length>1;if(tt)for(let yt=0;yt<E.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let yt=0;yt<E.length;yt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[yt]);let zt=n.get(E[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,zt,0)}i.blitFramebuffer(0,0,Y,ut,0,0,Y,ut,nt,i.NEAREST),a===!0&&(Ne.length=0,Ne.push(i.COLOR_ATTACHMENT0+yt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Ne.push(gt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ne))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let yt=0;yt<E.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,_t.__webglColorRenderbuffer[yt]);let zt=n.get(E[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&a){let E=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function we(D){return Math.min(s.maxSamples,D.samples)}function vt(D){let E=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Me(D){let E=o.render.frame;h.get(D)!==E&&(h.set(D,E),D.update())}function $t(D,E){let Y=D.colorSpace,ut=D.format,nt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Y!==Wr&&Y!==On&&(be.getTransfer(Y)===Ce?(ut!==ei||nt!==Rn)&&ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ie("WebGLTextures: Unsupported texture color space:",Y)),E}function te(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=Bt,this.resetTextureUnits=q,this.getTextureUnits=st,this.setTextureUnits=at,this.setTexture2D=K,this.setTexture2DArray=ot,this.setTexture3D=dt,this.setTextureCube=lt,this.rebindTextures=de,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=vt,this.dispose=N}function E_(i,t){function e(n,s=On){let r,o=be.getTransfer(s);if(n===Rn)return i.UNSIGNED_BYTE;if(n===Tl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ah)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Eh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Th)return i.BYTE;if(n===wh)return i.SHORT;if(n===fr)return i.UNSIGNED_SHORT;if(n===Sl)return i.INT;if(n===ti)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===Qe)return i.HALF_FLOAT;if(n===Ch)return i.ALPHA;if(n===Rh)return i.RGB;if(n===ei)return i.RGBA;if(n===hi)return i.DEPTH_COMPONENT;if(n===mi)return i.DEPTH_STENCIL;if(n===Al)return i.RED;if(n===El)return i.RED_INTEGER;if(n===$i)return i.RG;if(n===Cl)return i.RG_INTEGER;if(n===Rl)return i.RGBA_INTEGER;if(n===Ro||n===Po||n===Io||n===Lo)if(o===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pl||n===Il||n===Ll||n===Dl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===Do||n===zl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Nl||n===Ul)return o===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ol)return r.COMPRESSED_R11_EAC;if(n===Bl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Do)return r.COMPRESSED_RG11_EAC;if(n===zl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===kl||n===Gl||n===Vl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Jl||n===$l||n===jl||n===Ql||n===Kl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===kl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Gl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ql)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$l)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ql)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kl)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tc||n===ec||n===nc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===tc)return o===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ic||n===sc||n===No||n===rc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ic)return r.COMPRESSED_RED_RGTC1_EXT;if(n===sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===No)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function I_(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Bh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,b,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),x(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),S(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&l(g,p)):p.isPointsMaterial?a(g,p,v,b):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===pn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===pn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=t.get(p),b=v.envMap,M=v.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(P_.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Cd),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function l(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function a(g,p,v,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=b*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,v){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===pn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,p){p.matcap&&(g.matcap.value=p.matcap)}function S(g,p){let v=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function L_(i,t,e,n){let s={},r={};function o(v,b){let M=b.program;n.uniformBlockBinding(v,M,s[v.id])}function l(v,b){let M=s[v.id];M===void 0&&(x(v),M=a(v),s[v.id]=M,v.addEventListener("dispose",g));let y=b.program;n.updateUBOMapping(v,y);let _=t.render.frame;r[v.id]!==_&&(c(v),r[v.id]=_)}function a(v){let b=i.createBuffer(),M=v.__size,y=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,M,y),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(v){let b=s[v.id],M=v.uniforms,y=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let _=0,m=M.length;_<m;_++){let T=M[_];if(Array.isArray(T))for(let A=0,w=T.length;A<w;A++)h(T[A],_,A,y);else h(T,_,0,y)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,b,M,y){if(d(v,b,M,y)===!0){let _=v.__offset,m=v.value;if(Array.isArray(m)){let T=0;for(let A=0;A<m.length;A++){let w=m[A],R=S(w,!0);u(w,v.__data,T),T+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(m,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,v.__data)}}function u(v,b,M){typeof v=="number"||typeof v=="boolean"?b[M]=v:v.isMatrix3?(b[M]=v.elements[0],b[M+1]=v.elements[1],b[M+2]=v.elements[2],b[M+3]=0,b[M+4]=v.elements[3],b[M+5]=v.elements[4],b[M+6]=v.elements[5],b[M+7]=0,b[M+8]=v.elements[6],b[M+9]=v.elements[7],b[M+10]=v.elements[8],b[M+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-M),M):v.toArray(b,M)}function d(v,b,M,y){let _=v.value,m=b+"_"+M;if(Array.isArray(_)){y[m]===void 0&&(y[m]=[]);let T=y[m],A=!1;for(let w=0;w<_.length;w++)f(_[w],T,w)===!0&&(A=!0);return A}return f(_,y,m)}function f(v,b,M){if(b[M]===void 0)return typeof v=="number"||typeof v=="boolean"?b[M]=v:ArrayBuffer.isView(v)?b[M]=v.slice():b[M]=v.clone(),!0;{let y=b[M];if(typeof v=="number"||typeof v=="boolean"){if(y!==v)return b[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(y.equals(v)===!1)return y.copy(v),!0}}return!1}function x(v){let b=v.uniforms,M=0,y=16;for(let m=0,T=b.length;m<T;m++){let A=Array.isArray(b[m])?b[m]:[b[m]];for(let w=0,R=A.length;w<R;w++){let P=A[w],I=Array.isArray(P.value)?P.value:[P.value],L=Array.isArray(b[m])||Array.isArray(P.value),N=M;for(let B=0,X=I.length;B<X;B++){let G=I[B],q=S(G,L),st=M%y,at=st%q.boundary,Bt=st+at;M+=at,Bt!==0&&y-Bt<q.storage&&(M+=y-Bt),B===0&&(N=M),M+=q.storage}let k=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new k((M-N)/Float32Array.BYTES_PER_ELEMENT),P.__offset=N}}let _=M%y;return _>0&&(M+=y-_),v.__size=M,v.__cache={},this}function S(v,b){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):ne("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(v){let b=v.target;b.removeEventListener("dispose",g),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:l,dispose:p}}function N_(){return gi===null&&(gi=new Jr(D_,16,16,$i,Qe),gi.name="DFG_LUT",gi.minFilter=bn,gi.magFilter=bn,gi.wrapS=li,gi.wrapT=li,gi.generateMipmaps=!1,gi.needsUpdate=!0),gi}var Zm,Jm,$m,jm,Qm,Km,t0,e0,n0,i0,s0,r0,o0,a0,l0,c0,h0,u0,f0,d0,p0,m0,g0,x0,v0,_0,y0,M0,b0,S0,T0,w0,A0,E0,C0,R0,P0,I0,L0,D0,N0,U0,F0,O0,B0,z0,k0,G0,V0,H0,W0,X0,q0,Y0,Z0,J0,$0,j0,Q0,K0,tg,eg,ng,ig,sg,rg,og,ag,lg,cg,hg,ug,fg,dg,pg,mg,gg,xg,vg,_g,yg,Mg,bg,Sg,Tg,wg,Ag,Eg,Cg,Rg,Pg,Ig,Lg,Dg,Ng,Ug,Fg,Og,Bg,zg,kg,Gg,Vg,Hg,Wg,Xg,qg,Yg,Zg,Jg,$g,jg,Qg,Kg,tx,ex,nx,ix,sx,rx,ox,ax,lx,cx,hx,ux,fx,dx,px,mx,gx,xx,vx,_x,yx,Mx,bx,Sx,Tx,wx,Ax,xe,Bo,cc,Ex,Kf,Cx,Xh,Nt,xi,ac,Px,_d,td,Fx,Ox,yd,Md,Bx,zx,kx,mr,jx,bd,Sd,Td,wd,Ad,Ed,ed,nd,id,sd,rd,qh,Yh,Zh,Hh,pr,kv,Gv,ld,Xv,lc,jv,Kv,e_,i_,r_,l_,$h,jh,g_,y_,M_,b_,S_,xd,Fo,Wh,C_,R_,Qh,Kh,P_,Cd,D_,gi,uc,sn=ze(()=>{Vh();Vh();Zm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jm=`#ifdef USE_ALPHAHASH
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
#endif`,$m=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Km=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,t0=`#ifdef USE_AOMAP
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
#endif`,e0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,n0=`#ifdef USE_BATCHING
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
#endif`,i0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,s0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,r0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,o0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,a0=`#ifdef USE_IRIDESCENCE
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
#endif`,l0=`#ifdef USE_BUMPMAP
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
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,d0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,p0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,m0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,g0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,x0=`#define PI 3.141592653589793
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
} // validated`,v0=`vec3 transformedNormal = objectNormal;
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
#endif`,_0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,M0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,b0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,S0="gl_FragColor = linearToOutputTexel( gl_FragColor );",T0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,w0=`#ifdef USE_ENVMAP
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
#endif`,A0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,E0=`#ifdef USE_ENVMAP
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
#endif`,C0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,R0=`#ifdef USE_ENVMAP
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
#endif`,P0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,I0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,L0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,D0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,N0=`#ifdef USE_GRADIENTMAP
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
}`,U0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,F0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,O0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,B0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,z0=`#ifdef USE_ANISOTROPY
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
#endif`,k0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,G0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,V0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,H0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,W0=`PhysicalMaterial material;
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
#endif`,X0=`uniform sampler2D dfgLUT;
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
}`,q0=`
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
#endif`,Y0=`#if defined( RE_IndirectDiffuse )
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
#endif`,Z0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,J0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,j0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,eg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ng=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ig=`#if defined( USE_POINTS_UV )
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
#endif`,sg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ag=`#if defined( USE_MORPHCOLORS )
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
#endif`,lg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cg=`#ifdef USE_MORPHTARGETS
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
#endif`,hg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ug=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gg=`#ifdef USE_NORMALMAP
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
#endif`,xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_g=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ag=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Eg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ig=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lg=`float getShadowMask() {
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
}`,Dg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ng=`#ifdef USE_SKINNING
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
#endif`,Ug=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fg=`#ifdef USE_SKINNING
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
#endif`,Og=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gg=`#ifdef USE_TRANSMISSION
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
#endif`,Vg=`#ifdef USE_TRANSMISSION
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
#endif`,Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zg=`uniform sampler2D t2D;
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$g=`uniform float backgroundBlurriness;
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
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`#include <common>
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
}`,tx=`#if DEPTH_PACKING == 3200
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
}`,ex=`#define DISTANCE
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
}`,nx=`#define DISTANCE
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
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rx=`uniform float scale;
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
}`,ox=`uniform vec3 diffuse;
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
}`,ax=`#include <common>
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
}`,lx=`uniform vec3 diffuse;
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
}`,cx=`#define LAMBERT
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
}`,hx=`#define LAMBERT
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
}`,ux=`#define MATCAP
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
}`,fx=`#define MATCAP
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
}`,dx=`#define NORMAL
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
}`,px=`#define NORMAL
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
}`,mx=`#define PHONG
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
}`,gx=`#define PHONG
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
}`,xx=`#define STANDARD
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
}`,vx=`#define STANDARD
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
}`,_x=`#define TOON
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
}`,yx=`#define TOON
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
}`,Mx=`uniform float size;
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
}`,bx=`uniform vec3 diffuse;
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
}`,Sx=`#include <common>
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
}`,Tx=`uniform vec3 color;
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
}`,wx=`uniform float rotation;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:Zm,alphahash_pars_fragment:Jm,alphamap_fragment:$m,alphamap_pars_fragment:jm,alphatest_fragment:Qm,alphatest_pars_fragment:Km,aomap_fragment:t0,aomap_pars_fragment:e0,batching_pars_vertex:n0,batching_vertex:i0,begin_vertex:s0,beginnormal_vertex:r0,bsdfs:o0,iridescence_fragment:a0,bumpmap_pars_fragment:l0,clipping_planes_fragment:c0,clipping_planes_pars_fragment:h0,clipping_planes_pars_vertex:u0,clipping_planes_vertex:f0,color_fragment:d0,color_pars_fragment:p0,color_pars_vertex:m0,color_vertex:g0,common:x0,defaultnormal_vertex:v0,displacementmap_pars_vertex:_0,displacementmap_vertex:y0,emissivemap_fragment:M0,emissivemap_pars_fragment:b0,colorspace_fragment:S0,colorspace_pars_fragment:T0,envmap_fragment:w0,envmap_common_pars_fragment:A0,envmap_pars_fragment:E0,envmap_pars_vertex:C0,envmap_physical_pars_fragment:z0,envmap_vertex:R0,fog_vertex:P0,fog_pars_vertex:I0,fog_fragment:L0,fog_pars_fragment:D0,gradientmap_pars_fragment:N0,lightmap_pars_fragment:U0,lights_lambert_fragment:F0,lights_lambert_pars_fragment:O0,lights_pars_begin:B0,lights_toon_fragment:k0,lights_toon_pars_fragment:G0,lights_phong_fragment:V0,lights_phong_pars_fragment:H0,lights_physical_fragment:W0,lights_physical_pars_fragment:X0,lights_fragment_begin:q0,lights_fragment_maps:Y0,lights_fragment_end:Z0,lightprobes_pars_fragment:J0,logdepthbuf_fragment:$0,logdepthbuf_pars_fragment:j0,logdepthbuf_pars_vertex:Q0,logdepthbuf_vertex:K0,map_fragment:tg,map_pars_fragment:eg,map_particle_fragment:ng,map_particle_pars_fragment:ig,metalnessmap_fragment:sg,metalnessmap_pars_fragment:rg,morphinstance_vertex:og,morphcolor_vertex:ag,morphnormal_vertex:lg,morphtarget_pars_vertex:cg,morphtarget_vertex:hg,normal_fragment_begin:ug,normal_fragment_maps:fg,normal_pars_fragment:dg,normal_pars_vertex:pg,normal_vertex:mg,normalmap_pars_fragment:gg,clearcoat_normal_fragment_begin:xg,clearcoat_normal_fragment_maps:vg,clearcoat_pars_fragment:_g,iridescence_pars_fragment:yg,opaque_fragment:Mg,packing:bg,premultiplied_alpha_fragment:Sg,project_vertex:Tg,dithering_fragment:wg,dithering_pars_fragment:Ag,roughnessmap_fragment:Eg,roughnessmap_pars_fragment:Cg,shadowmap_pars_fragment:Rg,shadowmap_pars_vertex:Pg,shadowmap_vertex:Ig,shadowmask_pars_fragment:Lg,skinbase_vertex:Dg,skinning_pars_vertex:Ng,skinning_vertex:Ug,skinnormal_vertex:Fg,specularmap_fragment:Og,specularmap_pars_fragment:Bg,tonemapping_fragment:zg,tonemapping_pars_fragment:kg,transmission_fragment:Gg,transmission_pars_fragment:Vg,uv_pars_fragment:Hg,uv_pars_vertex:Wg,uv_vertex:Xg,worldpos_vertex:qg,background_vert:Yg,background_frag:Zg,backgroundCube_vert:Jg,backgroundCube_frag:$g,cube_vert:jg,cube_frag:Qg,depth_vert:Kg,depth_frag:tx,distance_vert:ex,distance_frag:nx,equirect_vert:ix,equirect_frag:sx,linedashed_vert:rx,linedashed_frag:ox,meshbasic_vert:ax,meshbasic_frag:lx,meshlambert_vert:cx,meshlambert_frag:hx,meshmatcap_vert:ux,meshmatcap_frag:fx,meshnormal_vert:dx,meshnormal_frag:px,meshphong_vert:mx,meshphong_frag:gx,meshphysical_vert:xx,meshphysical_frag:vx,meshtoon_vert:_x,meshtoon_frag:yx,points_vert:Mx,points_frag:bx,shadow_vert:Sx,shadow_frag:Tx,sprite_vert:wx,sprite_frag:Ax},Bo=class extends qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new jr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Sn(5,5,5),r=new Ee({name:"CubemapFromEquirect",uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:Di});r.uniforms.tEquirect.value=e;let o=new oe(s,r),l=e.minFilter;return e.minFilter===Ms&&(e.minFilter=bn),new cr(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},cc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new cr(1,10,null),this._boxMesh=new oe(new Sn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ni||t.mapping===Ji?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=jf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};Ex=256,Kf=256,Cx=512,Xh=class{constructor(t){this._cubeMapGenerator=new cc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(oc(6/r),16),Ex),l=Math.min(2*o,Kf),a=2/l,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-a*a/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=hc(o,!1,!1),n.texture.minFilter=bn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Rx());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/l),d.sourceSize.value=l,d.radius.value=o>16?Math.ceil(4*h/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ni||t.mapping===Ji?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(oc(s),Kf),Cx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=hc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};Nt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},xi={basic:{uniforms:yn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:yn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:yn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:yn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:yn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:yn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:yn([Nt.points,Nt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:yn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:yn([Nt.common,Nt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:yn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:yn([Nt.sprite,Nt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distance:{uniforms:yn([Nt.common,Nt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distance_vert,fragmentShader:xe.distance_frag},shadow:{uniforms:yn([Nt.lights,Nt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};xi.physical={uniforms:yn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};ac={r:0,b:0,g:0},Px=new me,_d=new le;_d.set(-1,0,0,0,1,0,0,0,1);td=256,Fx=3,Ox=20,yd=256,Md=16,Bx=3,zx=new z,kx=new Ft,mr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new cc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:l=zx}=r,a=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=a.autoClear,d=a.autoClearColor,f=a.autoClearDepth,x=a.autoClearStencil,S=t.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,S===null&&(t.background=a.getClearColor(kx));let g=new cr(n,s,h);return g.position.copy(l),g.update(a,t),a.autoClear=u,a.autoClearColor=d,a.autoClearDepth=f,a.autoClearStencil=x,t.background=S,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(td,oc(t))}_fromTexture(t,e){t.mapping===Ni||t.mapping===Ji?this._setSize(t.image.length===0?td:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=hc(t,!1,!1),n=Math.log2(t)-Fx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Gx(),this._integrationMaterial=Vx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Md);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-Bx)r.roughness.value=l,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let a=l>0?Math.log2(e)+.5*Math.log2(6/(yd*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=a,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Hx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};jx={[Mo]:"LINEAR_TONE_MAPPING",[bo]:"REINHARD_TONE_MAPPING",[So]:"CINEON_TONE_MAPPING",[ys]:"ACES_FILMIC_TONE_MAPPING",[wo]:"AGX_TONE_MAPPING",[Ao]:"NEUTRAL_TONE_MAPPING",[To]:"CUSTOM_TONE_MAPPING"};bd=new vn,Sd=new Pi(1,1),Td=new Qr(1),wd=new qr,Ad=new $a,Ed=new jr,ed=[],nd=[],id=new Float32Array(16),sd=new Float32Array(9),rd=new Float32Array(4);qh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=vv(e.type)}},Yh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Bv(e.type)}},Zh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Hh=/(\w+)(\])?(\[|\.)?/g;pr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=t.getActiveUniform(e,o),a=t.getUniformLocation(e,l.name);zv(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let l=e[r],a=n[l.id];a.needsUpdate!==!1&&l.setValue(t,a.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};kv=37297,Gv=0;ld=new le;Xv={[Mo]:"Linear",[bo]:"Reinhard",[So]:"Cineon",[ys]:"ACESFilmic",[wo]:"AgX",[Ao]:"Neutral",[To]:"Custom"};lc=new z;jv=/^[ \t]*#include +<([\w\d./]+)>/gm;Kv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;e_={[vs]:"SHADOWMAP_TYPE_PCF",[hr]:"SHADOWMAP_TYPE_VSM"};i_={[Ji]:"ENVMAP_MODE_REFRACTION"};r_={[Ml]:"ENVMAP_BLENDING_MULTIPLY",[Cf]:"ENVMAP_BLENDING_MIX",[Rf]:"ENVMAP_BLENDING_ADD"};l_=0,$h=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new jh(t),e.set(t,n)),n}},jh=class{constructor(t){this.id=l_++,this.code=t,this.usedTimes=0}};g_=0;y_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M_=`uniform sampler2D shadow_pass;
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
}`,b_=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],S_=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],xd=new me,Fo=new z,Wh=new z;C_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,R_=`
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

}`,Qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Kr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ee({vertexShader:C_,fragmentShader:R_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new Cn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kh=class extends ui{constructor(t,e){super();let n=this,s=null,r=1,o=null,l="local-floor",a=1,c=null,h=null,u=null,d=null,f=null,x=null,S=typeof XRWebGLBinding<"u",g=new Qh,p={},v=e.getContextAttributes(),b=null,M=null,y=[],_=[],m=new it,T=null,A=null,w=new Mn;w.viewport=new De;let R=new Mn;R.viewport=new De;let P=[w,R],I=new yl,L=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let K=y[W];return K===void 0&&(K=new Js,y[W]=K),K.getTargetRaySpace()},this.getControllerGrip=function(W){let K=y[W];return K===void 0&&(K=new Js,y[W]=K),K.getGripSpace()},this.getHand=function(W){let K=y[W];return K===void 0&&(K=new Js,y[W]=K),K.getHandSpace()};function k(W){let K=_.indexOf(W.inputSource);if(K===-1)return;let ot=y[K];ot!==void 0&&(ot.update(W.inputSource,W.frame,c||o),ot.dispatchEvent({type:W.type,data:W.inputSource}))}function B(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",X);for(let W=0;W<y.length;W++){let K=_[W];K!==null&&(_[W]=null,y[W].disconnect(K))}L=null,N=null,g.reset();for(let W in p)delete p[W];if(t.setRenderTarget(b),f=null,d=null,u=null,s=null,M=null,Bt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(m.width,m.height,!1),A!==null){let W=A.camera;W.fov=A.fov,W.zoom=A.zoom,W.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){l=W,n.isPresenting===!0&&ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&S&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",B),s.addEventListener("inputsourceschange",X),v.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(m),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,dt=null,lt=null;v.depth&&(lt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=v.stencil?mi:hi,dt=v.stencil?bs:ti);let ht={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ht),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new qe(d.textureWidth,d.textureHeight,{format:ei,type:Rn,depthTexture:new Pi(d.textureWidth,d.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ot={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new qe(f.framebufferWidth,f.framebufferHeight,{format:ei,type:Rn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await s.requestReferenceSpace(l),Bt.setContext(s),Bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(W){for(let K=0;K<W.removed.length;K++){let ot=W.removed[K],dt=_.indexOf(ot);dt>=0&&(_[dt]=null,y[dt].disconnect(ot))}for(let K=0;K<W.added.length;K++){let ot=W.added[K],dt=_.indexOf(ot);if(dt===-1){for(let ht=0;ht<y.length;ht++)if(ht>=_.length){_.push(ot),dt=ht;break}else if(_[ht]===null){_[ht]=ot,dt=ht;break}if(dt===-1)break}let lt=y[dt];lt&&lt.connect(ot)}}function G(W,K){K===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(K.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let K=W.near,ot=W.far;g.texture!==null&&(g.depthNear>0&&(K=g.depthNear),g.depthFar>0&&(ot=g.depthFar)),I.near=R.near=w.near=K,I.far=R.far=w.far=ot,(L!==I.near||N!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),L=I.near,N=I.far),I.layers.mask=W.layers.mask|6,w.layers.mask=I.layers.mask&-5,R.layers.mask=I.layers.mask&-3;let dt=W.parent,lt=I.cameras;G(I,dt);for(let ht=0;ht<lt.length;ht++)G(lt[ht],dt);I.projectionMatrix.copy(w.projectionMatrix),I.projectionMatrixInverse.copy(w.projectionMatrixInverse),A===null&&W.isPerspectiveCamera&&(A={camera:W,fov:W.fov,zoom:W.zoom}),q(W,I,dt)};function q(W,K,ot){ot===null?W.matrix.copy(K.matrixWorld):(W.matrix.copy(ot.matrixWorld),W.matrix.invert(),W.matrix.multiply(K.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(K.projectionMatrix),W.projectionMatrixInverse.copy(K.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ya*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return a},this.setFoveation=function(W){a=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(W){return p[W]};let st=null;function at(W,K){if(h=K.getViewerPose(c||o),x=K,h!==null){let ot=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let dt=!1;ot.length!==I.cameras.length&&(I.cameras.length=0,dt=!0);for(let Ut=0;Ut<ot.length;Ut++){let Jt=ot[Ut],Qt=null;if(f!==null)Qt=f.getViewport(Jt);else{let xt=u.getViewSubImage(d,Jt);Qt=xt.viewport,Ut===0&&(t.setRenderTargetTextures(M,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(M))}let rt=P[Ut];rt===void 0&&(rt=new Mn,rt.layers.enable(Ut),rt.viewport=new De,P[Ut]=rt),rt.matrix.fromArray(Jt.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(Jt.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),Ut===0&&(I.matrix.copy(rt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),dt===!0&&I.cameras.push(rt)}let lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){u=n.getBinding();let Ut=u.getDepthInformation(ot[0]);Ut&&Ut.isValid&&Ut.texture&&g.init(Ut,s.renderState)}if(lt&&lt.includes("camera-access")&&S){t.state.unbindTexture(),u=n.getBinding();for(let Ut=0;Ut<ot.length;Ut++){let Jt=ot[Ut].camera;if(Jt){let Qt=p[Jt];Qt||(Qt=new Kr,p[Jt]=Qt);let rt=u.getCameraImage(Jt);Qt.sourceTexture=rt}}}}for(let ot=0;ot<y.length;ot++){let dt=_[ot],lt=y[ot];dt!==null&&lt!==void 0&&lt.update(dt,K,c||o)}st&&st(W,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),x=null}let Bt=new vd;Bt.setAnimationLoop(at),this.setAnimationLoop=function(W){st=W},this.dispose=function(){}}},P_=new me,Cd=new le;Cd.set(-1,0,0,0,1,0,0,0,1);D_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gi=null;uc=class{constructor(t={}){let{canvas:e=kf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Rn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let S=f,g=new Set([Rl,Cl,El]),p=new Set([Rn,ti,fr,bs,Tl,wl]),v=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,_=null,m=[],T=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,R=!1,P=null,I=null,L=null,N=null;this._outputColorSpace=un;let k=0,B=0,X=null,G=-1,q=null,st=new De,at=new De,Bt=null,W=new Ft(0),K=0,ot=e.width,dt=e.height,lt=1,ht=null,jt=null,Ut=new De(0,0,ot,dt),Jt=new De(0,0,ot,dt),Qt=!1,rt=new Wi,xt=new ja,H=!1,Ot=!1,pt=new me,Yt=new z,Rt=new De,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function ve(){return X===null?lt:1}let O=n;function Ne(C,V){return e.getContext(C,V)}let ue,we,vt,Me,$t,te,D,E,Y,ut,nt,gt,_t,tt,et,yt,zt,F,Q,ft,mt,St,wt;try{let C={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ce,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",At,!1),O===null){let V="webgl2";if(O=Ne(V,C),O===null)throw Ne(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(C){throw e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",At,!1),ie("WebGLRenderer: "+C.message),C}function Kt(){ue=new Xx(O),ue.init(),mt=new E_(O,ue),we=new Nx(O,ue,t,mt),vt=new w_(O,ue),we.reversedDepthBuffer&&d&&vt.buffers.depth.setReversed(!0),I=O.createFramebuffer(),L=O.createFramebuffer(),N=O.createFramebuffer(),Me=new Zx(O),$t=new u_,te=new A_(O,ue,vt,$t,we,mt,Me),D=new Wx(w),E=new Ym(O),St=new Lx(O,E),Y=new qx(O,E,Me,St),ut=new $x(O,Y,E,St,Me),F=new Jx(O,we,te),et=new Ux($t),nt=new h_(w,D,ue,we,St,et),gt=new I_(w,$t),_t=new d_,tt=new __(ue),zt=new Ix(w,D,vt,ut,x,a),yt=new T_(w,ut,we),wt=new L_(O,Me,we,vt),Q=new Dx(O,ue,Me),ft=new Yx(O,ue,Me),Me.programs=nt.programs,w.capabilities=we,w.extensions=ue,w.properties=$t,w.renderLists=_t,w.shadowMap=yt,w.state=vt,w.info=Me}S!==Rn&&(A=new Qx(S,e.width,e.height,l,s,r));let ct=new Kh(w,O);this.xr=ct,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let C=ue.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ue.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(C){C===void 0||C===lt||(lt=C,this.setSize(ot,dt,!1))},this.getSize=function(C){return C.set(ot,dt)},this.setSize=function(C,V,j=!0){if(ct.isPresenting){ne("WebGLRenderer: Can't change size while VR device is presenting.");return}ot=C,dt=V,e.width=Math.floor(C*lt),e.height=Math.floor(V*lt),j===!0&&(e.style.width=C+"px",e.style.height=V+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,C,V)},this.getDrawingBufferSize=function(C){return C.set(ot*lt,dt*lt).floor()},this.setDrawingBufferSize=function(C,V,j){ot=C,dt=V,lt=j,e.width=Math.floor(C*j),e.height=Math.floor(V*j),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,C,V)},this.setEffects=function(C){if(S===Rn){ie("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let V=0;V<C.length;V++)if(C[V].isOutputPass===!0){ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(st)},this.getViewport=function(C){return C.copy(Ut)},this.setViewport=function(C,V,j,Z){C.isVector4?Ut.set(C.x,C.y,C.z,C.w):Ut.set(C,V,j,Z),vt.viewport(st.copy(Ut).multiplyScalar(ve()).round())},this.getScissor=function(C){return C.copy(Jt)},this.setScissor=function(C,V,j,Z){C.isVector4?Jt.set(C.x,C.y,C.z,C.w):Jt.set(C,V,j,Z),vt.scissor(at.copy(Jt).multiplyScalar(ve()).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(C){vt.setScissorTest(Qt=C)},this.setOpaqueSort=function(C){ht=C},this.setTransparentSort=function(C){jt=C},this.getClearColor=function(C){return C.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(C=!0,V=!0,j=!0){let Z=0;if(C){let J=!1;if(X!==null){let Mt=X.texture.format;J=g.has(Mt)}if(J){let Mt=X.texture.type,kt=p.has(Mt),Tt=zt.getClearColor(),It=zt.getClearAlpha(),Zt=Tt.r,ee=Tt.g,_e=Tt.b;kt?(v[0]=Zt,v[1]=ee,v[2]=_e,v[3]=It,O.clearBufferuiv(O.COLOR,0,v)):(b[0]=Zt,b[1]=ee,b[2]=_e,b[3]=It,O.clearBufferiv(O.COLOR,0,b))}else Z|=O.COLOR_BUFFER_BIT}V&&(Z|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(Z|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&O.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),P=C},this.dispose=function(){e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",At,!1),A!==null&&A.dispose(),zt.dispose(),_t.dispose(),tt.dispose(),te.dispose(),$t.dispose(),D.dispose(),ut.dispose(),Y.dispose(),St.dispose(),wt.dispose(),nt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Qo),ct.removeEventListener("sessionend",Ko),ri.stop()};function ce(C){C.preventDefault(),Uh("WebGLRenderer: Context Lost."),R=!0}function Ht(){Uh("WebGLRenderer: Context Restored."),R=!1;let C=Me.autoReset,V=yt.enabled,j=yt.autoUpdate,Z=yt.needsUpdate,J=yt.type;Kt(),Me.autoReset=C,yt.enabled=V,yt.autoUpdate=j,yt.needsUpdate=Z,yt.type=J}function At(C){ie("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function pe(C){let V=C.target;V.removeEventListener("dispose",pe),Fe(V)}function Fe(C){$e(C),$t.remove(C)}function $e(C){let V=$t.get(C).programs;V!==void 0&&(V.forEach(function(j){nt.releaseProgram(j)}),(C.isShaderMaterial||C.isNodeMaterial)&&nt.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,j,Z,J,Mt){V===null&&(V=fe);let kt=J.isMesh&&J.matrixWorld.determinantAffine()<0,Tt=Gn(C,V,j,Z,J);vt.setMaterial(Z,kt);let It=j.index,Zt=1;if(Z.wireframe===!0){if(It=Y.getWireframeAttribute(j),It===void 0)return;Zt=2}let ee=j.drawRange,_e=j.attributes.position,Wt=ee.start*Zt,ge=(ee.start+ee.count)*Zt;Mt!==null&&(Wt=Math.max(Wt,Mt.start*Zt),ge=Math.min(ge,(Mt.start+Mt.count)*Zt)),It!==null?(Wt=Math.max(Wt,0),ge=Math.min(ge,It.count)):_e!=null&&(Wt=Math.max(Wt,0),ge=Math.min(ge,_e.count));let Be=ge-Wt;if(Be<0||Be===1/0)return;St.setup(J,Z,Tt,j,It);let Ie,Pe=Q;if(It!==null&&(Ie=E.get(It),Pe=ft,Pe.setIndex(Ie)),J.isMesh)Z.wireframe===!0?(vt.setLineWidth(Z.wireframeLinewidth*ve()),Pe.setMode(O.LINES)):Pe.setMode(O.TRIANGLES);else if(J.isLine){let rn=Z.linewidth;rn===void 0&&(rn=1),vt.setLineWidth(rn*ve()),J.isLineSegments?Pe.setMode(O.LINES):J.isLineLoop?Pe.setMode(O.LINE_LOOP):Pe.setMode(O.LINE_STRIP)}else J.isPoints?Pe.setMode(O.POINTS):J.isSprite&&Pe.setMode(O.TRIANGLES);if(J.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))Pe.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let rn=J._multiDrawStarts,Gt=J._multiDrawCounts,ln=J._multiDrawCount,Ae=It?E.get(It).bytesPerElement:1,U=$t.get(Z).currentProgram.getUniforms();for(let $=0;$<ln;$++)U.setValue(O,"_gl_DrawID",$),Pe.render(rn[$]/Ae,Gt[$])}else if(J.isInstancedMesh)Pe.renderInstances(Wt,Be,J.count);else if(j.isInstancedBufferGeometry){let rn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Gt=Math.min(j.instanceCount,rn);Pe.renderInstances(Wt,Be,Gt)}else Pe.render(Wt,Be)};function Er(C,V,j,Z){P!==null&&C.isNodeMaterial&&P.setObject(Z,C),H===!0&&et.setState(C,j,!1),C.transparent===!0&&C.side===Je&&C.forceSinglePass===!1?(C.side=pn,C.needsUpdate=!0,Pn(C,V,Z),C.side=Zi,C.needsUpdate=!0,Pn(C,V,Z),C.side=Je):Pn(C,V,Z)}this.compile=function(C,V,j=null){j===null&&(j=C),P!==null&&P.renderStart(C,V,j),_=tt.get(j),_.init(V),T.push(_),j.traverseVisible(function(J){J.isLight&&J.layers.test(V.layers)&&(_.pushLight(J),J.castShadow&&_.pushShadow(J))}),C!==j&&C.traverseVisible(function(J){J.isLight&&J.layers.test(V.layers)&&(_.pushLight(J),J.castShadow&&_.pushShadow(J))}),_.setupLights(),P!==null&&P.updateLights(_.state.lightsArray),Ot=this.localClippingEnabled,H=et.init(this.clippingPlanes,Ot),H===!0&&et.setGlobalState(this.clippingPlanes,V),P!==null&&yt.render(_.state.shadowsArray,j,V);let Z=new Set;return C.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Mt=J.material;if(Mt)if(Array.isArray(Mt))for(let kt=0;kt<Mt.length;kt++){let Tt=Mt[kt];Er(Tt,j,V,J),Z.add(Tt)}else Er(Mt,j,V,J),Z.add(Mt)}),_=T.pop(),P!==null&&P.renderEnd(),Z},this.compileAsync=function(C,V,j=null){let Z=this.compile(C,V,j);return new Promise(J=>{function Mt(){if(Z.forEach(function(kt){let It=$t.get(kt).currentProgram;(It===void 0||It.isReady())&&Z.delete(kt)}),Z.size===0){J(C);return}setTimeout(Mt,10)}ue.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let si=null;function jo(C){si&&si(C)}function Qo(){ri.stop()}function Ko(){ri.start()}let ri=new vd;ri.setAnimationLoop(jo),typeof self<"u"&&ri.setContext(self),this.setAnimationLoop=function(C){si=C,ct.setAnimationLoop(C),C===null?ri.stop():ri.start()},ct.addEventListener("sessionstart",Qo),ct.addEventListener("sessionend",Ko),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;P!==null&&P.renderStart(C,V);let j=ct.enabled===!0&&ct.isPresenting===!0,Z=A!==null&&(X===null||j)&&A.begin(w,X);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(V),V=ct.getCamera()),C.isScene===!0&&C.onBeforeRender(w,C,V,X),_=tt.get(C,T.length),_.init(V),_.state.textureUnits=te.getTextureUnits(),T.push(_),pt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?xt.setFromArrayCamera(V):rt.setFromProjectionMatrix(pt,Hn,V.reversedDepth),Ot=this.localClippingEnabled,H=et.init(this.clippingPlanes,Ot),y=_t.get(C,m.length),y.init(),m.push(y),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let kt=w.xr.getDepthSensingMesh();kt!==null&&Es(kt,V,-1/0,w.sortObjects)}Es(C,V,0,w.sortObjects),y.finish(),P!==null&&P.updateLights(_.state.lightsArray),w.sortObjects===!0&&y.sort(ht,jt),de=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,de&&zt.addToRenderList(y,C),this.info.autoReset===!0&&this.info.reset(),H===!0&&et.beginShadows();let J=_.state.shadowsArray;if(yt.render(J,C,V),H===!0&&et.endShadows(),(Z&&A.hasRenderPass())===!1){let kt=y.opaque,Tt=y.transmissive;if(_.setupLights(),V.isArrayCamera){let It=V.cameras;if(Tt.length>0)for(let Zt=0,ee=It.length;Zt<ee;Zt++){let _e=It[Zt];os(kt,Tt,C,_e)}de&&zt.render(C);for(let Zt=0,ee=It.length;Zt<ee;Zt++){let _e=It[Zt];Cr(y,C,_e,_e.viewport)}}else Tt.length>0&&os(kt,Tt,C,V),de&&zt.render(C),Cr(y,C,V)}X!==null&&B===0&&(te.updateMultisampleRenderTarget(X),te.updateRenderTargetMipmap(X)),Z&&A.end(w),C.isScene===!0&&C.onAfterRender(w,C,V),St.resetDefaultState(),G=-1,q=null,T.pop(),T.length>0?(_=T[T.length-1],te.setTextureUnits(_.state.textureUnits),H===!0&&et.setGlobalState(w.clippingPlanes,_.state.camera)):_=null,m.pop(),m.length>0?y=m[m.length-1]:y=null,P!==null&&P.renderEnd()};function Es(C,V,j,Z){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)j=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLight)_.pushLight(C),C.castShadow&&_.pushShadow(C);else if(C.isSprite){let kt=V.isArrayCamera?xt:rt;if(!C.frustumCulled||C.intersectsFrustum(kt)){Z&&Rt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(pt);let Tt=ut.update(C),It=C.material;It.visible&&y.push(C,Tt,It,j,Rt.z,null,V)}}else if(C.isMesh||C.isLine||C.isPoints){let kt=V.isArrayCamera?xt:rt;if(!C.frustumCulled||C.intersectsFrustum(kt)){let Tt=ut.update(C),It=C.material;if(Z&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Rt.copy(C.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Rt.copy(Tt.boundingSphere.center)),Rt.applyMatrix4(C.matrixWorld).applyMatrix4(pt)),Array.isArray(It)){let Zt=Tt.groups;for(let ee=0,_e=Zt.length;ee<_e;ee++){let Wt=Zt[ee],ge=It[Wt.materialIndex];ge&&ge.visible&&y.push(C,Tt,ge,j,Rt.z,Wt,V)}}else It.visible&&y.push(C,Tt,It,j,Rt.z,null,V)}}}let Mt=C.children;for(let kt=0,Tt=Mt.length;kt<Tt;kt++)Es(Mt[kt],V,j,Z)}function Cr(C,V,j,Z){let{opaque:J,transmissive:Mt,transparent:kt}=C;_.setupLightsView(j),H===!0&&et.setGlobalState(w.clippingPlanes,j),Z&&vt.viewport(st.copy(Z)),J.length>0&&as(J,V,j),Mt.length>0&&as(Mt,V,j),kt.length>0&&as(kt,V,j),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function os(C,V,j,Z){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[Z.id]===void 0){let Wt=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[Z.id]=new qe(1,1,{generateMipmaps:!0,type:Wt?Qe:Rn,minFilter:Ms,samples:Math.max(4,we.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:be.workingColorSpace})}let Mt=_.state.transmissionRenderTarget[Z.id],kt=Z.viewport||st;Mt.setSize(kt.z*w.transmissionResolutionScale,kt.w*w.transmissionResolutionScale);let Tt=w.getRenderTarget(),It=w.getActiveCubeFace(),Zt=w.getActiveMipmapLevel();w.setRenderTarget(Mt),w.getClearColor(W),K=w.getClearAlpha(),K<1&&w.setClearColor(16777215,.5),w.clear(),de&&zt.render(j);let ee=w.toneMapping;w.toneMapping=pi;let _e=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),_.setupLightsView(Z),H===!0&&et.setGlobalState(w.clippingPlanes,Z),as(C,j,Z),te.updateMultisampleRenderTarget(Mt),te.updateRenderTargetMipmap(Mt),ue.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let ge=0,Be=V.length;ge<Be;ge++){let Ie=V[ge],{object:Pe,geometry:rn,material:Gt,group:ln}=Ie;if(Gt.side===Je&&Pe.layers.test(Z.layers)){let Ae=Gt.side;Gt.side=pn,Gt.needsUpdate=!0,ta(Pe,j,Z,rn,Gt,ln),Gt.side=Ae,Gt.needsUpdate=!0,Wt=!0}}Wt===!0&&(te.updateMultisampleRenderTarget(Mt),te.updateRenderTargetMipmap(Mt))}w.setRenderTarget(Tt,It,Zt),w.setClearColor(W,K),_e!==void 0&&(Z.viewport=_e),w.toneMapping=ee}function as(C,V,j){let Z=V.isScene===!0?V.overrideMaterial:null;for(let J=0,Mt=C.length;J<Mt;J++){let kt=C[J],{object:Tt,geometry:It,group:Zt}=kt,ee=kt.material;ee.allowOverride===!0&&Z!==null&&(ee=Z),Tt.layers.test(j.layers)&&ta(Tt,V,j,It,ee,Zt)}}function ta(C,V,j,Z,J,Mt){P!==null&&J.isNodeMaterial&&P.setObject(C,J),C.onBeforeRender(w,V,j,Z,J,Mt),C.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),J.onBeforeRender(w,V,j,Z,C,Mt),J.transparent===!0&&J.side===Je&&J.forceSinglePass===!1?(J.side=pn,J.needsUpdate=!0,w.renderBufferDirect(j,V,Z,J,C,Mt),J.side=Zi,J.needsUpdate=!0,w.renderBufferDirect(j,V,Z,J,C,Mt),J.side=Je):w.renderBufferDirect(j,V,Z,J,C,Mt),C.onAfterRender(w,V,j,Z,J,Mt)}function zi(C){let V=0;for(let j of C)j.texture!==null&&V++;return V}function Pn(C,V,j){V.isScene!==!0&&(V=fe);let Z=$t.get(C),J=_.state.lights,Mt=_.state.shadowsArray,kt=J.state.version,Tt=nt.getParameters(C,J.state,Mt,V,j,_.state.lightProbeGridArray),It=nt.getProgramCacheKey(Tt),Zt=Z.programs;Z.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?V.environment:null,Z.fog=V.fog;let ee=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Z.envMap=D.get(C.envMap||Z.environment,ee),Z.envMapRotation=Z.environment!==null&&C.envMap===null?V.environmentRotation:C.envMapRotation,Zt===void 0&&(C.addEventListener("dispose",pe),Zt=new Map,Z.programs=Zt,Z.programVariants=new Map);let _e=Zt.get(It);if(_e!==void 0){if(Z.currentProgram===_e&&Z.lightsStateVersion===kt)return kn(C,Tt),_e}else Tt.uniforms=nt.getUniforms(C),P!==null&&C.isNodeMaterial&&P.build(C,j,Tt),C.onBeforeCompile(Tt,w),_e=nt.acquireProgram(Tt,It),Zt.set(It,_e),Z.uniforms=Tt.uniforms;let Wt=Z.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Wt.clippingPlanes=et.uniform),kn(C,Tt),Z.needsLights=ls(C),Z.lightsStateVersion=kt,Z.needsLights&&(Wt.ambientLightColor.value=J.state.ambient,Wt.sunLights.value=J.state.sun,Wt.sunLightShadows.value=J.state.sunShadow,Wt.directionalLights.value=J.state.directional,Wt.directionalLightShadows.value=J.state.directionalShadow,Wt.spotLights.value=J.state.spot,Wt.spotLightShadows.value=J.state.spotShadow,Wt.rectAreaLights.value=J.state.rectArea,Wt.ltc_1.value=J.state.rectAreaLTC1,Wt.ltc_2.value=J.state.rectAreaLTC2,Wt.pointLights.value=J.state.point,Wt.pointLightShadows.value=J.state.pointShadow,Wt.hemisphereLights.value=J.state.hemi,Wt.sunShadowMatrix.value=J.state.sunShadowMatrix,Wt.sunShadowCascade.value=J.state.sunShadowCascade,Wt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Wt.spotLightMatrix.value=J.state.spotLightMatrix,Wt.spotLightMap.value=J.state.spotLightMap,Wt.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.numLightProbeGrids=zi(_.state.lightProbeGridArray),Z.currentProgram=_e,Z.uniformsList=null,_e}function Rc(C,V,j,Z,J){let Mt=$t.get(C),kt=Mt.currentProgram.id+","+Z+","+J,Tt=Mt.programVariants.get(kt);return Tt===void 0?(Tt=Pn(C,V,j),Mt.programVariants.set(kt,Tt)):(Mt.currentProgram=Tt,Mt.uniformsList=null,Mt.outputColorSpace=Z,Mt.toneMapping=J),Tt}function Rr(C){if(C.uniformsList===null){let V=C.currentProgram.getUniforms();C.uniformsList=pr.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function kn(C,V){let j=$t.get(C);j.outputColorSpace=V.outputColorSpace,j.batching=V.batching,j.batchingColor=V.batchingColor,j.instancing=V.instancing,j.instancingColor=V.instancingColor,j.instancingMorph=V.instancingMorph,j.skinning=V.skinning,j.morphTargets=V.morphTargets,j.morphNormals=V.morphNormals,j.morphColors=V.morphColors,j.morphTargetsCount=V.morphTargetsCount,j.numClippingPlanes=V.numClippingPlanes,j.numIntersection=V.numClipIntersection,j.vertexAlphas=V.vertexAlphas,j.vertexTangents=V.vertexTangents,j.toneMapping=V.toneMapping}function Gn(C,V,j,Z,J){V.isScene!==!0&&(V=fe),te.resetTextureUnits();let Mt=V.fog,kt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?V.environment:null,Tt=X===null?w.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:be.workingColorSpace,It=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Zt=D.get(Z.envMap||kt,It),ee=Z.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,_e=!!j.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Wt=!!j.morphAttributes.position,ge=!!j.morphAttributes.normal,Be=!!j.morphAttributes.color,Ie=pi;Z.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Ie=w.toneMapping);let Pe=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,rn=Pe!==void 0?Pe.length:0,Gt=$t.get(Z),ln=_.state.lights;if(H===!0&&(Ot===!0||C!==q)){let Ct=C===q&&Z.id===G;et.setState(Z,C,Ct)}let Ae=!1,U=!1;Z.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==ln.state.version||J.isBatchedMesh&&Gt.batching===!1||!J.isBatchedMesh&&Gt.batching===!0||J.isBatchedMesh&&Gt.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Gt.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Gt.instancing===!1||!J.isInstancedMesh&&Gt.instancing===!0||J.isSkinnedMesh&&Gt.skinning===!1||!J.isSkinnedMesh&&Gt.skinning===!0||J.isInstancedMesh&&Gt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Gt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Gt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Gt.instancingMorph===!1&&J.morphTexture!==null||Gt.envMap!==Zt||Z.fog===!0&&Gt.fog!==Mt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==et.numPlanes||Gt.numIntersection!==et.numIntersection)||Gt.vertexAlphas!==ee||Gt.vertexTangents!==_e||Gt.morphTargets!==Wt||Gt.morphNormals!==ge||Gt.morphColors!==Be||Gt.morphTargetsCount!==rn||Gt.numLightProbeGrids!==zi(_.state.lightProbeGridArray)?Ae=!0:(Gt.outputColorSpace!==Tt||Gt.toneMapping!==Ie)&&(U=!0):(Ae=!0,Gt.__version=Z.version);let $=Gt.currentProgram;(Ae===!0||U===!0)&&($=U===!0?Rc(Z,V,J,Tt,Ie):Pn(Z,V,J),P&&Z.isNodeMaterial&&P.onUpdateProgram(Z,$,Gt));let Lt=!1,bt=!1,Dt=!1,Pt=$.getUniforms(),Et=Gt.uniforms;if(vt.useProgram($.program)&&(Lt=!0,bt=!0,Dt=!0),Z.id!==G&&(G=Z.id,bt=!0),Lt||q!==C){vt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Pt.setValue(O,"projectionMatrix",C.projectionMatrix),Pt.setValue(O,"viewMatrix",C.matrixWorldInverse);let ae=Pt.map.cameraPosition;ae!==void 0&&ae.setValue(O,Yt.setFromMatrixPosition(C.matrixWorld)),we.logarithmicDepthBuffer&&Pt.setValue(O,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Pt.setValue(O,"isOrthographic",C.isOrthographicCamera===!0),q!==C&&(q=C,bt=!0,Dt=!0)}if(Gt.needsLights&&(ln.state.sunShadowMap.length>0&&Pt.setValue(O,"sunShadowMap",ln.state.sunShadowMap,te),ln.state.directionalShadowMap.length>0&&Pt.setValue(O,"directionalShadowMap",ln.state.directionalShadowMap,te),ln.state.spotShadowMap.length>0&&Pt.setValue(O,"spotShadowMap",ln.state.spotShadowMap,te),ln.state.pointShadowMap.length>0&&Pt.setValue(O,"pointShadowMap",ln.state.pointShadowMap,te)),J.isSkinnedMesh){Pt.setOptional(O,J,"bindMatrix"),Pt.setOptional(O,J,"bindMatrixInverse");let Ct=J.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),Pt.setValue(O,"boneTexture",Ct.boneTexture,te))}J.isBatchedMesh&&(Pt.setOptional(O,J,"batchingTexture"),Pt.setValue(O,"batchingTexture",J._matricesTexture,te),Pt.setOptional(O,J,"batchingIdTexture"),Pt.setValue(O,"batchingIdTexture",J._indirectTexture,te),Pt.setOptional(O,J,"batchingColorTexture"),J._colorsTexture!==null&&Pt.setValue(O,"batchingColorTexture",J._colorsTexture,te));let he=j.morphAttributes;if((he.position!==void 0||he.normal!==void 0||he.color!==void 0)&&F.update(J,j,$),(bt||Gt.receiveShadow!==J.receiveShadow)&&(Gt.receiveShadow=J.receiveShadow,Pt.setValue(O,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&V.environment!==null&&(Et.envMapIntensity.value=V.environmentIntensity),Et.dfgLUT!==void 0&&(Et.dfgLUT.value=N_()),bt){if(Pt.setValue(O,"toneMappingExposure",w.toneMappingExposure),Gt.needsLights&&Pr(Et,Dt),Mt&&Z.fog===!0&&gt.refreshFogUniforms(Et,Mt),gt.refreshMaterialUniforms(Et,Z,lt,dt,_.state.transmissionRenderTarget[C.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){let Ct=M,ae=0;for(let Vt of _.state.lightProbeGridArray)Vt.texture!==null&&(Ct.textures[ae]=Vt.texture,Ct.min[ae]=Vt.boundingBox.min,Ct.max[ae]=Vt.boundingBox.max,Ct.resolution[ae]=Vt.resolution,Ct.intensity[ae]=Vt.intensity,ae++);for(let Vt in Ct)Ct[Vt].length=ae;Et.probesSH.value=Ct.textures,Et.probesMin.value=Ct.min,Et.probesMax.value=Ct.max,Et.probesResolution.value=Ct.resolution,Et.probesIntensity.value=Ct.intensity}pr.upload(O,Rr(Gt),Et,te)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(pr.upload(O,Rr(Gt),Et,te),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Pt.setValue(O,"center",J.center),Pt.setValue(O,"modelViewMatrix",J.modelViewMatrix),Pt.setValue(O,"normalMatrix",J.normalMatrix),Pt.setValue(O,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){let Ct=Z.uniformsGroups;for(let ae=0,Vt=Ct.length;ae<Vt;ae++){let re=Ct[ae];wt.update(re,$),wt.bind(re,$)}}return $}function Pr(C,V){C.ambientLightColor.needsUpdate=V,C.sunLights.needsUpdate=V,C.sunLightShadows.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function ls(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(C,V,j){let Z=$t.get(C);Z.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),$t.get(C.texture).__webglTexture=V,$t.get(C.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:j,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,V){let j=$t.get(C);j.__webglFramebuffer=V,j.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(C,V=0,j=0){X=C,k=V,B=j;let Z=null,J=!1,Mt=!1;if(C){let Tt=$t.get(C);if(Tt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(O.FRAMEBUFFER,Tt.__webglFramebuffer),st.copy(C.viewport),at.copy(C.scissor),Bt=C.scissorTest,vt.viewport(st),vt.scissor(at),vt.setScissorTest(Bt),G=-1;return}else if(Tt.__webglFramebuffer===void 0)te.setupRenderTarget(C);else if(Tt.__hasExternalTextures)te.rebindTextures(C,$t.get(C.texture).__webglTexture,$t.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ee=C.depthTexture;if(Tt.__boundDepthTexture!==ee){if(ee!==null&&$t.has(ee)&&(C.width!==ee.image.width||C.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(C)}}let It=C.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(Mt=!0);let Zt=$t.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Zt[V])?Z=Zt[V][j]:Z=Zt[V],J=!0):C.samples>0&&te.useMultisampledRTT(C)===!1?Z=$t.get(C).__webglMultisampledFramebuffer:Array.isArray(Zt)?Z=Zt[j]:Z=Zt,st.copy(C.viewport),at.copy(C.scissor),Bt=C.scissorTest}else st.copy(Ut).multiplyScalar(lt).round(),at.copy(Jt).multiplyScalar(lt).round(),Bt=Qt;if(j!==0&&(Z=I),vt.bindFramebuffer(O.FRAMEBUFFER,Z)&&vt.drawBuffers(C,Z),vt.viewport(st),vt.scissor(at),vt.setScissorTest(Bt),J){let Tt=$t.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+V,Tt.__webglTexture,j)}else if(Mt){let Tt=V;for(let It=0;It<C.textures.length;It++){let Zt=$t.get(C.textures[It]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+It,Zt.__webglTexture,j,Tt)}}else if(C!==null&&j!==0){let Tt=$t.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Tt.__webglTexture,j)}G=-1};function Pc(C){let V=$t.get(C);return(V.__readFormat!==C.format||V.__readType!==C.type)&&(V.__readFormat=C.format,V.__readType=C.type,V.__formatReadable=we.textureFormatReadable(C.format),V.__typeReadable=we.textureTypeReadable(C.type)),V}this.readRenderTargetPixels=function(C,V,j,Z,J,Mt,kt,Tt=0){if(!(C&&C.isWebGLRenderTarget)){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=$t.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&kt!==void 0&&(It=It[kt]),Array.isArray(It)&&(It=It[0]),It){let Zt=vt.getBoundFramebuffer(O.READ_FRAMEBUFFER);vt.bindFramebuffer(O.READ_FRAMEBUFFER,It);try{let ee=C.textures[Tt],_e=ee.format,Wt=ee.type;C.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Tt);let ge=Pc(ee);if(ge.__formatReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ge.__typeReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-Z&&j>=0&&j<=C.height-J&&O.readPixels(V,j,Z,J,mt.convert(_e),mt.convert(Wt),Mt)}finally{vt.bindFramebuffer(O.READ_FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(C,V,j,Z,J,Mt,kt,Tt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=$t.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&kt!==void 0&&(It=It[kt]),Array.isArray(It)&&(It=It[0]),It)if(V>=0&&V<=C.width-Z&&j>=0&&j<=C.height-J){let Zt=vt.getBoundFramebuffer(O.READ_FRAMEBUFFER);vt.bindFramebuffer(O.READ_FRAMEBUFFER,It);let ee=C.textures[Tt],_e=ee.format,Wt=ee.type;C.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Tt);let ge=Pc(ee);if(ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Be=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Be),O.bufferData(O.PIXEL_PACK_BUFFER,Mt.byteLength,O.STREAM_READ),O.readPixels(V,j,Z,J,mt.convert(_e),mt.convert(Wt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),vt.bindFramebuffer(O.READ_FRAMEBUFFER,Zt);let Ie=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Vf(O,Ie,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Be),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Mt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Be),O.deleteSync(Ie),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,V=null,j=0){let Z=Math.pow(2,-j),J=Math.floor(C.image.width*Z),Mt=Math.floor(C.image.height*Z),kt=V!==null?V.x:0,Tt=V!==null?V.y:0;te.setTexture2D(C,0),vt.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,j,0,0,kt,Tt,J,Mt),vt.unbindTexture()},this.copyTextureToTexture=function(C,V,j=null,Z=null,J=0,Mt=0){let kt,Tt,It,Zt,ee,_e,Wt,ge,Be,Ie=C.isCompressedTexture?C.mipmaps[Mt]:C.image;if(j!==null)kt=j.max.x-j.min.x,Tt=j.max.y-j.min.y,It=j.isBox3?j.max.z-j.min.z:1,Zt=j.min.x,ee=j.min.y,_e=j.isBox3?j.min.z:0;else{let Pt=Math.pow(2,-J);kt=Math.floor(C.width*Pt),Tt=Math.floor(C.height*Pt),C.isDataArrayTexture?It=Ie.depth:C.isData3DTexture?It=Math.floor(Ie.depth*Pt):It=1,Zt=0,ee=0,_e=0}Z!==null?(Wt=Z.x,ge=Z.y,Be=Z.z):(Wt=0,ge=0,Be=0);let Pe=mt.convert(V.format),rn=mt.convert(V.type),Gt;V.isData3DTexture?(te.setTexture3D(V,0),Gt=O.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(te.setTexture2DArray(V,0),Gt=O.TEXTURE_2D_ARRAY):(te.setTexture2D(V,0),Gt=O.TEXTURE_2D),vt.activeTexture(O.TEXTURE0),vt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,V.flipY),vt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),vt.pixelStorei(O.UNPACK_ALIGNMENT,V.unpackAlignment);let ln=vt.getParameter(O.UNPACK_ROW_LENGTH),Ae=vt.getParameter(O.UNPACK_IMAGE_HEIGHT),U=vt.getParameter(O.UNPACK_SKIP_PIXELS),$=vt.getParameter(O.UNPACK_SKIP_ROWS),Lt=vt.getParameter(O.UNPACK_SKIP_IMAGES);vt.pixelStorei(O.UNPACK_ROW_LENGTH,Ie.width),vt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ie.height),vt.pixelStorei(O.UNPACK_SKIP_PIXELS,Zt),vt.pixelStorei(O.UNPACK_SKIP_ROWS,ee),vt.pixelStorei(O.UNPACK_SKIP_IMAGES,_e);let bt=C.isDataArrayTexture||C.isData3DTexture,Dt=V.isDataArrayTexture||V.isData3DTexture;if(C.isDepthTexture){let Pt=$t.get(C),Et=$t.get(V),he=$t.get(Pt.__renderTarget),Ct=$t.get(Et.__renderTarget);vt.bindFramebuffer(O.READ_FRAMEBUFFER,he.__webglFramebuffer),vt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let ae=0;ae<It;ae++)bt&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,$t.get(C).__webglTexture,J,_e+ae),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,$t.get(V).__webglTexture,Mt,Be+ae)),O.blitFramebuffer(Zt,ee,Zt+kt,ee+Tt,Wt,ge,Wt+kt,ge+Tt,O.DEPTH_BUFFER_BIT,O.NEAREST);vt.bindFramebuffer(O.READ_FRAMEBUFFER,null),vt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(J!==0||C.isRenderTargetTexture||$t.has(C)){let Pt=$t.get(C),Et=$t.get(V);vt.bindFramebuffer(O.READ_FRAMEBUFFER,L),vt.bindFramebuffer(O.DRAW_FRAMEBUFFER,N);for(let he=0;he<It;he++)bt?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Pt.__webglTexture,J,_e+he):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Pt.__webglTexture,J),Dt?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Et.__webglTexture,Mt,Be+he):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Et.__webglTexture,Mt),J!==0?O.blitFramebuffer(Zt,ee,Zt+kt,ee+Tt,Wt,ge,Wt+kt,ge+Tt,O.COLOR_BUFFER_BIT,O.NEAREST):Dt?O.copyTexSubImage3D(Gt,Mt,Wt,ge,Be+he,Zt,ee,kt,Tt):O.copyTexSubImage2D(Gt,Mt,Wt,ge,Zt,ee,kt,Tt);vt.bindFramebuffer(O.READ_FRAMEBUFFER,null),vt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Dt?C.isDataTexture||C.isData3DTexture?O.texSubImage3D(Gt,Mt,Wt,ge,Be,kt,Tt,It,Pe,rn,Ie.data):V.isCompressedArrayTexture?O.compressedTexSubImage3D(Gt,Mt,Wt,ge,Be,Ie.width,Ie.height,It,Pe,Ie.data):O.texSubImage3D(Gt,Mt,Wt,ge,Be,kt,Tt,It,Pe,rn,Ie):C.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Mt,Wt,ge,kt,Tt,Pe,rn,Ie.data):C.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Mt,Wt,ge,Ie.width,Ie.height,Pe,Ie.data):O.texSubImage2D(O.TEXTURE_2D,Mt,Wt,ge,kt,Tt,Pe,rn,Ie);vt.pixelStorei(O.UNPACK_ROW_LENGTH,ln),vt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ae),vt.pixelStorei(O.UNPACK_SKIP_PIXELS,U),vt.pixelStorei(O.UNPACK_SKIP_ROWS,$),vt.pixelStorei(O.UNPACK_SKIP_IMAGES,Lt),Mt===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&O.generateMipmap(Gt),vt.unbindTexture()},this.initRenderTarget=function(C){$t.get(C).__webglFramebuffer===void 0&&te.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?te.setTextureCube(C,0):C.isData3DTexture?te.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?te.setTexture2DArray(C,0):te.setTexture2D(C,0),vt.unbindTexture()},this.resetState=function(){k=0,B=0,X=null,vt.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}}});var vr,tu=ze(()=>{vr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});var Bn,U_,eu,F_,ji,_r=ze(()=>{sn();Bn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},U_=new xs(-1,1,1,-1,0,1),eu=class extends Se{constructor(){super(),this.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xt([0,2,0,0,2,0],2))}},F_=new eu,ji=class{constructor(t){this._mesh=new oe(F_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,U_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}});var pc,Rd=ze(()=>{sn();_r();pc=class extends Bn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ee?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ni.clone(t.uniforms),this.material=new Ee({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new ji(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var zo,mc,Pd=ze(()=>{_r();zo=class extends Bn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,l;this.inverse?(o=0,l=1):(o=1,l=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(l),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},mc=class extends Bn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}});var gc,Id=ze(()=>{sn();tu();Rd();Pd();gc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new it);this._width=n.width,this._height=n.height,e=new qe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Qe}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new pc(vr),this.copyPass.material.blending=Di,this.timer=new yo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let l=this.renderer.getContext(),a=this.renderer.state.buffers.stencil;a.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),a.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}zo!==void 0&&(o instanceof zo?n=!0:o instanceof mc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new it);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var xc,Ld=ze(()=>{sn();_r();xc=class extends Bn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ft}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}});var Dd,Nd=ze(()=>{sn();Dd={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ft(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}});var yr,Ud=ze(()=>{sn();_r();tu();Nd();yr=class i extends Bn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new it(t.x,t.y):new it(256,256),this.clearColor=new Ft(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new qe(r,o,{type:Qe,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new qe(r,o,{type:Qe,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new qe(r,o,{type:Qe,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let l=Dd;this.highPassUniforms=ni.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ee({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];let a=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(a[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new it(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ni.clone(vr.uniforms),this.blendMaterial=new Ee({uniforms:this.copyUniforms,vertexShader:vr.vertexShader,fragmentShader:vr.fragmentShader,premultipliedAlpha:!0,blending:Fn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ft,this._oldClearAlpha=1,this._basic=new Qn,this._fsQuad=new ji(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new it(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let l=this.renderTargetBright;for(let a=0;a<this.nMips;a++)this._fsQuad.material=this.separableBlurMaterials[a],this.separableBlurMaterials[a].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[a].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[a]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[a].uniforms.colorTexture.value=this.renderTargetsHorizontal[a].texture,this.separableBlurMaterials[a].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[a]),t.clear(),this._fsQuad.render(t),l=this.renderTargetsVertical[a];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let l=e[o],a=o+1<t?e[o+1]:0,c=l+a;s.push((o*l+(o+1)*a)/c),r.push(c)}return new Ee({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new it(.5,.5)},direction:{value:new it(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Ee({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};yr.BlurDirectionX=new it(1,0);yr.BlurDirectionY=new it(0,1)});var ko,Fd=ze(()=>{ko={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`}});var vc,Od=ze(()=>{sn();_r();Fd();vc=class extends Bn{constructor(){super(),this.isOutputPass=!0,this.uniforms=ni.clone(ko.uniforms),this.material=new ar({name:ko.name,uniforms:this.uniforms,vertexShader:ko.vertexShader,fragmentShader:ko.fragmentShader}),this._fsQuad=new ji(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},be.getTransfer(this._outputColorSpace)===Ce&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Mo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===bo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===So?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ys?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===wo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ao?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===To&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});function Ke(i,{vp:t="",v:e="",fp:n="",col:s="",em:r="",key:o=""}={}){return i.onBeforeCompile=l=>{Object.assign(l.uniforms,se),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;uniform float uT,uSneg;
`+t).replace("#include <begin_vertex>",`#include <begin_vertex>
`+e+`
{vec4 q=vec4(transformed,1.);
#ifdef USE_INSTANCING
q=instanceMatrix*q;
#endif
vW=(modelMatrix*q).xyz;}`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;
`+Qi+Ki+n).replace("#include <color_fragment>",`#include <color_fragment>
`+s).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+r).replace("#include <opaque_fragment>",`#include <opaque_fragment>
gl_FragColor.rgb=tuman(gl_FragColor.rgb,vW);`)},i.customProgramCacheKey=()=>o+i.type,i}var se,Qi,Ki,Ye,Ui=ze(()=>{sn();se={uT:{value:0},uNoch:{value:1},uOkna:{value:.4},uSneg:{value:0},uKarta:{value:null},uKarta2:{value:null},uFlud:{value:1},uTum:{value:new z},uTumC:{value:new Ft},uTumS:{value:new Ft},uSol:{value:new z(0,1,0)},uSolC:{value:new Ft},uNebo:{value:new Ft},uGor:{value:new Ft},uZem:{value:new Ft},uPx:{value:1}},Qi=`float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*ns(p);p=p*2.03+7.1;a*=.5;}return s;}
`,Ki=`uniform vec3 uTum,uTumC,uTumS,uSol;uniform float uT,uNoch,uOkna,uSneg,uFlud;uniform sampler2D uKarta,uKarta2;
vec3 tuman(vec3 c,vec3 w){vec3 d=w-cameraPosition;float l=length(d);d/=l;float k=1./uTum.z,cy=abs(cameraPosition.y),e=(abs(w.y)-cy)*k;
float g=uTum.y*exp(-cy*k)*(abs(e)<.001?1.:(1.-exp(-e))/e);float f=1.-exp(-l*(uTum.x+g));
return mix(c,mix(uTumC,uTumS,pow(max(dot(d,uSol),0.),6.)),clamp(f,0.,1.));}
vec4 karta(vec2 p){vec2 a=abs(p);return mix(texture2D(uKarta,(p+3600.)/7200.),texture2D(uKarta2,(p+13400.)/26800.),smoothstep(3450.,3590.,max(a.x,a.y)));}
`;Ye=(i=>()=>(i=i*16807%2147483647,i/2147483647))(4242)});function su(i,t,e,n,s,r,o,l){for(let a=0;a<t.length;a++){let c=t[a],h=t[(a+1)%t.length],u=Math.hypot(h[0]-c[0],h[1]-c[1]);if(u<.05)continue;let d=(h[1]-c[1])/u,f=-(h[0]-c[0])/u,x=n-e,S=l&&u>2.4&&x>4,g=S?Math.max(1,Math.round(u/l[0])):0,p=S?Math.max(1,Math.round(x/l[1])):0,v=S?0:.4,b=i.v(c[0],e,c[1],d,0,f,s,0,0,v,r,o);i.v(h[0],e,h[1],d,0,f,s,g,0,v,r,o),i.v(h[0],n,h[1],d,0,f,s,g,p,v,r,o),i.v(c[0],n,c[1],d,0,f,s,0,p,v,r,o),i.i.push(b,b+2,b+1,b,b+3,b+2)}}function Go(i,t,e,n,s,r,o,l,a,c,h=.5){let u=t.length,d=t.map(r),f=(S,g)=>{let p=s[g],v=t[S],b=d[S];return[b[0]+(v[0]-b[0])*p[0],e+n*p[1],b[1]+(v[1]-b[1])*p[0]]},x=(S,g,p)=>{let v=[g[0]-S[0],g[1]-S[1],g[2]-S[2]],b=[p[0]-S[0],p[1]-S[1],p[2]-S[2]],M=v[2]*b[1]-v[1]*b[2],y=v[0]*b[2]-v[2]*b[0],_=v[1]*b[0]-v[0]*b[1];y=-y;let m=Math.hypot(M,y,_)||1;return[M/m,y/m,_/m]};if(c){let S=i.p.length/3,g=s.length;for(let p=0;p<g;p++)for(let v=0;v<u;v++){let b=f(v,p),M=f((v+1)%u,p),y=f((v+u-1)%u,p),_=Math.min(p,g-2),m=f(v,_),T=f(v,_+1),A=M[0]-y[0],w=M[2]-y[2],R=T[0]-m[0],P=T[1]-m[1],I=T[2]-m[2],L=w*P,N=A*I-w*R,k=-A*P,B=Math.hypot(L,N,k)||1;i.v(...b,L/B,N/B,k/B,o,0,0,h,l,a)}for(let p=0;p<g-1;p++)for(let v=0;v<u;v++){let b=(v+1)%u,M=S+p*u+v,y=S+p*u+b,_=M+u,m=y+u;i.i.push(M,m,y,M,_,m)}}else for(let S=0;S<s.length-1;S++)for(let g=0;g<u;g++){let p=(g+1)%u,v=f(g,S),b=f(p,S),M=f(p,S+1),y=f(g,S+1),_=x(v,b,M);_[1]<0&&(_=_.map(T=>-T));let m=i.v(...v,..._,o,0,0,h,l,a);i.v(...b,..._,o,2,0,h,l,a),i.v(...M,..._,o,2,2,h,l,a),i.v(...y,..._,o,0,2,h,l,a),i.i.push(m,m+2,m+1,m,m+3,m+2)}}function Xd(i,t,e,n){let s=new Map,r=(c,h)=>{let u=Math.floor(c/700)+"_"+Math.floor(h/700),d=s.get(u);return d||s.set(u,d=new _i),d},o=.3,l=new Map;for(let c of i.parts){let[h,u,d,f,x,S,g,p]=c,v=Ze(p);if(v.length<3)continue;let[b,M]=B_(v),y=r(b,M),_=Math.round(b/60)+"_"+Math.round(M/60);l.has(_)||l.set(_,Ye()),o=l.get(_);let m=h?3+h/10:2.9,T=3+u/10,A=d?Math.max(f/10,d<3?1:.6):0,w=Math.max(m,T-A),R=0;for(let k of v)R=Math.max(R,Math.hypot(k[0]-b,k[1]-M));let P=x?Bd(x):(g?Vd:zd[Math.floor(o*zd.length)]).clone();x&&P.lerp(ts("#fff"),.08);let I=d===1||d===2,L=S?Bd(S):I?(g?o<.55?nu:o<.8?Gd:iu:iu).clone():d===3&&g?nu.clone():kd[Math.floor(o*kd.length)].clone(),N=g?.75:.4;if(w-m>.2&&su(y,v,m,w,P,o,N,g?R>5?[4.6,6.5]:null:[3.4,4.2]),!d||R<.15)Vo(y,[v],w,L.multiplyScalar(.9),o,1,N*.5);else{let k=g&&d<4?.5:1;if(d===1)Go(y,v,w,T-w,O_,()=>[b,M],L,o,.9,!0,k);else if(d===2)Go(y,v,w,T-w,Hd,()=>[b,M],L,o,.9,!0,k);else if(d===3)Go(y,v,w,T-w,Wd,()=>[b,M],L,o,.8,!1,k);else{let B=z_(v),X=1e9,G=-1e9,q=1e9,st=-1e9;for(let dt of v){let lt=dt[0]*B[0]+dt[1]*B[1],ht=-dt[0]*B[1]+dt[1]*B[0];X=Math.min(X,lt),G=Math.max(G,lt),q=Math.min(q,ht),st=Math.max(st,ht)}let at=(q+st)/2,Bt=(st-q)/2,W=d===4?Bt:0,K=Math.min(X+W,(X+G)/2),ot=Math.max(G-W,(X+G)/2);Go(y,v,w,T-w,Wd,dt=>{let lt=Math.max(K,Math.min(ot,dt[0]*B[0]+dt[1]*B[1]));return[lt*B[0]-at*B[1],lt*B[1]+at*B[0]]},L,o,.4,!1,1)}}(T>70||T>28&&R<9)&&n.push({x:b,z:M,r:Math.max(1,R*(d?.8:1)),h:T})}let a=i.b.map(c=>{let h=c[4][0],u=1e9,d=1e9,f=-1e9,x=-1e9;for(let S=0;S<h.length;S+=2)u=Math.min(u,h[S]),f=Math.max(f,h[S]),d=Math.min(d,h[S+1]),x=Math.max(x,h[S+1]);return[u/10,d/10,f/10,x/10,c.top]});i.cer.forEach(([c,h,u,d,f],x)=>{let S=a.find(_=>c>_[0]&&c<_[2]&&h>_[1]&&h<_[3]),g=(S?S[4]:3+Math.min(18,d*.7))-1,p=r(c,h),v=Ye(),b=Math.max(2,Math.min(7,Math.min(u,d)*.2)),M=x%5<3?nu:x%5===3?Gd:iu,y=(_,m,T,A)=>{let w=ru(_,m,A);su(p,w,T-2,T+A*1.7,Vd,v,.8,null),Go(p,ru(_,m,A*1.08),T+A*1.7,A*1.5,Hd.map(P=>[P[0]*.88,P[1]]),()=>[_,m],M,v,1,!0,.5);let R=ru(_,m,A*.05+.08,5);su(p,R,T+A*3.1,T+A*3.9,M,v,1,null)};if(y(c,h,g,b),n.push({x:c,z:h,r:b,h:g+b*3.4}),Math.min(u,d)>19)for(let[_,m]of[[1,1],[1,-1],[-1,1],[-1,-1]]){let T=_*u*.27,A=m*d*.27;y(c+Math.cos(f)*T-Math.sin(f)*A,h+Math.sin(f)*T+Math.cos(f)*A,g,b*.45)}});for(let[c,h]of s){let u=new oe(h.geo(),e),[d,f]=c.split("_").map(Number);u.castShadow=Math.abs(d+.5)<3&&Math.abs(f+.5)<3,u.receiveShadow=!0,t.add(u)}}function qd(i,t,e){let n=new Int16Array(i),s=n.length/6,r=new Sn(1,1,1);r.translate(0,.5,0);let o=r.attributes.normal,l=o.count,a=new Float32Array(l*3),c=new Float32Array(l*2),h=new Float32Array(l*3),u=r.attributes.uv;for(let _=0;_<l;_++){let m=o.getY(_)>.5,T=m?.42:1;a.set([T,T*.97,T],_*3),c.set([u.getX(_),u.getY(_)],_*2),h.set([m?1:0,0,0],_*3)}r.setAttribute("color",new He(a,3)),r.setAttribute("aU",new He(c,2)),r.setAttribute("aO",new He(h,3)),r.deleteAttribute("uv");{let _=[...r.index.array],m=[];for(let T=0;T<_.length;T+=3)o.getY(_[T])>-.5&&m.push(_[T],_[T+1],_[T+2]);r.setIndex(m)}let d=["#c9b79c","#b9a791","#d6c6a8","#a9a39c","#c49a80","#8f9aa3","#cfc9bd","#b98f78"].map(ts),f=new Ue,x=[],S=0,g=new me,p=new en,v=new cn,b=new z,M=new z,y=_=>[Math.floor(n[_*6]/2/1500),Math.floor(n[_*6+1]/2/1500)];for(;S<s;){let[_,m]=y(S),T=S+1;for(;T<s;){let[w,R]=y(T);if(w!==_||R!==m)break;T++}let A=new Ri(r,e,T-S);for(let w=S;w<T;w++){let R=w*6;p.setFromEuler(v.set(0,-n[R+5]/1e4,0)),g.compose(b.set(n[R]/2,3,n[R+1]/2),p,M.set(Math.max(3,n[R+2]/10),Math.max(3,n[R+4]/10),Math.max(3,n[R+3]/10))),A.setMatrixAt(w-S,g),A.setColorAt(w-S,d[(w*7+(w>>3))%d.length])}A.computeBoundingSphere(),f.add(A),x.push({m:A,x:(_+.5)*1500,z:(m+.5)*1500}),S=T}return t.add(f),{pl:x,A:n,n:s}}function Yd(i,t){let e=(n,s,r,o)=>Vo(i,[[[n,s],[r,s],[r,o],[n,o]]],2.9,t,0);e(-6500,-26e3,26e3,-13350),e(13350,-13400,26e3,13400),e(-5e3,13350,26e3,26e3)}function Zd(i){let n=.0764179104477612,s=document.createElement("canvas");s.width=s.height=2048;let r=s.getContext("2d",{alpha:!1}),o=h=>(h+13400)*n,l=h=>{for(let u=0;u<h.length;u+=2)u?r.lineTo(o(h[u]),o(h[u+1])):r.moveTo(o(h[u]),o(h[u+1]))};r.fillStyle="#000",r.fillRect(0,0,2048,2048),r.fillStyle="#0f0";for(let h of i.parks)r.beginPath(),l(h),r.closePath(),r.fill();r.globalCompositeOperation="lighter",r.lineCap=r.lineJoin="round";for(let[h,u,d]of i.dor)r.beginPath(),l(d),r.strokeStyle="rgb(46,0,0)",r.lineWidth=Math.max(3,h*2.6*n),r.stroke(),r.strokeStyle="rgb(60,0,170)",r.lineWidth=Math.max(1,h*n),r.stroke();let a=new ps(s);a.flipY=!1,a.anisotropy=4,a.colorSpace=On,se.uKarta2.value=a;let c=[];for(let[h,u,d]of i.dor){let f=0;for(let x=2;x<d.length;x+=2){let S=d[x-2],g=d[x-1],p=d[x]-S,v=d[x+1]-g,b=Math.hypot(p,v);if(!(b<1)){for(;f<b;f+=h>14?62:88){let M=S+p*f/b,y=g+v*f/b;Math.max(Math.abs(M),Math.abs(y))>3600&&c.push(M,y)}f-=b}}}return c}var ts,Bd,zd,kd,nu,Gd,iu,Vd,Hd,O_,Wd,B_,z_,ru,ou=ze(()=>{sn();Ui();Ts();ts=i=>new Ft(i),Bd=i=>new Ft(i),zd=["#ecdcbc","#e6b765","#dfa88c","#c9d6d8","#e9d3a4","#c98b78","#d7d0c2"].map(ts),kd=["#4f7d6e","#5d6b7d","#48636b","#7b4a42"].map(ts),nu=ts("#f2b338"),Gd=ts("#3f6fae"),iu=ts("#4d8f7c"),Vd=ts("#efe4cd"),Hd=[[1,0],[1.16,.1],[1.24,.22],[1.16,.36],[.9,.52],[.55,.67],[.26,.8],[.1,.9],[.03,1]],O_=[0,.17,.34,.5,.64,.77,.88,.96,1].map(i=>[Math.cos(i*Math.PI/2)*.985+.015,Math.sin(i*Math.PI/2)]),Wd=[[1,0],[.01,1]],B_=i=>{let t=0,e=0,n=0;for(let s=0;s<i.length;s++){let r=i[s],o=i[(s+1)%i.length],l=r[0]*o[1]-o[0]*r[1];n+=l,t+=(r[0]+o[0])*l,e+=(r[1]+o[1])*l}return Math.abs(n)<.01?[i[0][0],i[0][1]]:[t/3/n,e/3/n]};z_=i=>{let t=0,e=[1,0];for(let n=0;n<i.length;n++){let s=i[n],r=i[(n+1)%i.length],o=Math.hypot(r[0]-s[0],r[1]-s[1]);o>t&&(t=o,e=[(r[0]-s[0])/o,(r[1]-s[1])/o])}return e},ru=(i,t,e,n=16)=>Array.from({length:n},(s,r)=>{let o=-r/n*Math.PI*2;return[i+Math.cos(o)*e,t+Math.sin(o)*e]})});function Vo(i,t,e,n,s,r=1,o=0){let l=t.map(u=>u.map(d=>new it(d[0],d[1]))),a=Wn.triangulateShape(l[0],l.slice(1)),c=l.flat(),h=i.p.length/3;for(let u of c)i.v(u.x,e,u.y,0,1,0,n,0,0,r,s,o);for(let[u,d,f]of a){let x=c[u],S=c[d],g=c[f];(S.x-x.x)*(g.y-x.y)-(S.y-x.y)*(g.x-x.x)>0?i.i.push(h+u,h+f,h+d):i.i.push(h+u,h+d,h+f)}}function yc(i,t,e,n,s,r,o,l,a,c){let h=Math.max(1,Math.round((n-1)/3.9)),u=e+n;for(let x of t)for(let S=0;S<x.length;S++){let g=x[S],p=x[(S+1)%x.length],v=Math.hypot(p[0]-g[0],p[1]-g[1]);if(v<.2)continue;let b=(p[1]-g[1])/v,M=-(p[0]-g[0])/v,y=v<2.2?0:Math.max(1,Math.round(v/3.2)),_=i.v(g[0],e,g[1],b,0,M,r,0,0,y?0:.4,l,a);i.v(p[0],e,p[1],b,0,M,r,y,0,y?0:.4,l,a),i.v(p[0],u,p[1],b,0,M,r,y,h,y?0:.4,l,a),i.v(g[0],u,g[1],b,0,M,r,0,h,y?0:.4,l,a),i.i.push(_,_+2,_+1,_,_+3,_+2)}let d=t,f=u;return s>0&&(d=t.map(x=>G_(x,s)),f=u+s*.62,t.forEach((x,S)=>{let g=d[S];for(let p=0;p<x.length;p++){let v=(p+1)%x.length,b=x[p],M=x[v],y=g[p],_=g[v],m=Math.hypot(M[0]-b[0],M[1]-b[1]);if(m<.2)continue;let T=(M[1]-b[1])/m*.53,A=-(M[0]-b[0])/m*.53,w=.85,R=i.v(b[0],u,b[1],T,w,A,o,0,0,1,l,a);if(i.v(M[0],u,M[1],T,w,A,o,m,0,1,l,a),i.v(_[0],f,_[1],T,w,A,o,m,s,1,l,a),i.v(y[0],f,y[1],T,w,A,o,0,s,1,l,a),i.i.push(R,R+2,R+1,R,R+3,R+2),c)for(let P=7;P<m-5;P+=9+Ye()*14)Ye()<.75&&c.push([y[0]+(_[0]-y[0])*P/m,f,y[1]+(_[1]-y[1])*P/m,Math.atan2(-(M[1]-b[1]),M[0]-b[0])])}})),Vo(i,d,f,o,l,1,a),f}function jd(i,t,e){for(let L of i.b){let N=L[4][0];(N[0]===4509&&N[1]===1700||N[0]===5858&&N[1]===855)&&(L[3]=2)}let n=au(),s=new Map,r=[];for(let L of i.b){let N=L[4].map(Ze),k=N[0][0],B=L[0],X=B?500:1500,G=(B?"c":"o")+Math.floor(k[0]/X)+"_"+Math.floor(k[1]/X),q=s.get(G);q||s.set(G,q=new _i);let st=Ye(),at=(k_[L[3]]||Jd[Math.floor(Ye()*Jd.length)]).clone();B||at.lerp(es("#a99c96"),.35),L.top=yc(q,N,3,L[1]/10,L[2]/10,at,$d[Math.floor(Ye()*$d.length)],st,L[3]===1?1:L[3]===4?.62:L[3]?.8:0,B?r:null)}for(let[L,N]of s){let k=new oe(N.geo(),n);L[0]==="c"&&(k.castShadow=!0),k.receiveShadow=L[0]==="c",t.add(k)}let o=Ke(new Li({color:"#a8644c"}),{key:"trub",vp:"varying vec3 vNw;",v:"vNw=normal;",fp:"varying vec3 vNw;",col:"diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95),uSneg*step(.5,vNw.y));"}),l=new Ri(new Sn(1.7,3,.9),o,r.length),a=new me,c=new en,h=new cn;r.forEach((L,N)=>{c.setFromEuler(h.set(0,L[3],0));let k=.8+Ye()*.6;a.compose(new z(L[0],L[1]+.6,L[2]),c,new z(k,k,1)),l.setMatrixAt(N,a)}),l.castShadow=!0,t.add(l);let u=new _i,d=new _i,f=es("#6d6a72"),x=es("#b08a84");for(let L of i.land){let N=L.map(Ze);Vo(u,N,3,f,0);for(let k of N)for(let B=0;B<k.length;B++){let X=k[B],G=k[(B+1)%k.length],q=Math.hypot(G[0]-X[0],G[1]-X[1]);if(q<.05||Math.abs(X[0])>5e3||Math.abs(X[1])>5e3)continue;let st=(G[1]-X[1])/q,at=-(G[0]-X[0])/q,Bt=d.v(X[0],-1,X[1],st,0,at,x,0,0,.4,0,0);if(d.v(G[0],-1,G[1],st,0,at,x,q,0,.4,0,0),d.v(G[0],4,G[1],st,0,at,x,q,5,.4,0,0),d.v(X[0],4,X[1],st,0,at,x,0,5,.4,0,0),d.i.push(Bt,Bt+2,Bt+1,Bt,Bt+3,Bt+2),Math.abs(X[0])<1900&&Math.abs(X[1])<1900){let K=[X[0]-st*.7,X[1]-at*.7],ot=[G[0]-st*.7,G[1]-at*.7],dt=d.v(X[0],4,X[1],0,1,0,x,0,0,1,0,0);d.v(G[0],4,G[1],0,1,0,x,q,0,1,0,0),d.v(ot[0],4,ot[1],0,1,0,x,q,1,1,0,0),d.v(K[0],4,K[1],0,1,0,x,0,1,1,0,0),d.i.push(dt,dt+2,dt+1,dt,dt+3,dt+2);let lt=d.v(K[0],3,K[1],-st,0,-at,x,0,0,.4,0,0);d.v(ot[0],3,ot[1],-st,0,-at,x,q,0,.4,0,0),d.v(ot[0],4,ot[1],-st,0,-at,x,q,1,.4,0,0),d.v(K[0],4,K[1],-st,0,-at,x,0,1,.4,0,0),d.i.push(lt,lt+1,lt+2,lt,lt+2,lt+3)}}}let S=Ke(new Li({vertexColors:!0}),{key:"zem",col:`vec4 K=karta(vW.xz);float d_=smoothstep(900.,60.,distance(vW,cameraPosition)),n_=ns(vW.xz*.5)*.5+ns(vW.xz*.06)*.5;
 vec2 b_=abs(fract(vW.xz*.45+vec2(0.,.5*step(.5,fract(vW.x*.225))))-.5);diffuseColor.rgb*=.8+.35*n_-.12*smoothstep(.44,.5,max(b_.x,b_.y))*d_*d_;
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.105,.11,.14)*(.8+.4*n_),smoothstep(.2,.7,K.b));
 diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.10,.23,.08),vec3(.22,.36,.10),n_),smoothstep(.3,.7,K.g));
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.88,.93,1.)*(.86+.16*n_),uSneg*(1.-.62*smoothstep(.3,.8,K.b)*(.6+.5*n_)));
 vec3 svet=(diffuseColor.rgb+.035)*(vec3(1.,.56,.24)*pow(K.r,1.1)*3.1+vec3(.15,.11,.17))*uNoch;`,em:"totalEmissiveRadiance+=svet;"});Yd(u,f);let g=new oe(u.geo(),S);g.receiveShadow=!0,t.add(g);let p=new oe(d.geo(),n);t.add(p);let v=e.karta,b=document.createElement("canvas");b.width=b.height=v;let M=b.getContext("2d",{alpha:!1}),y=v/7200,_=L=>(L+3600)*y;M.fillStyle="#000",M.fillRect(0,0,v,v),M.globalCompositeOperation="lighter",M.fillStyle="#0f0";for(let L of i.parks){M.beginPath();for(let N of L.map(Ze))N.forEach((k,B)=>B?M.lineTo(_(k[0]),_(k[1])):M.moveTo(_(k[0]),_(k[1]))),M.closePath();M.fill("evenodd")}M.beginPath(),Mr.forEach((L,N)=>N?M.lineTo(_(L[0]),_(L[1])):M.moveTo(_(L[0]),_(L[1]))),M.closePath(),M.fill(),M.globalCompositeOperation="source-over",M.strokeStyle="#00f",M.lineCap=M.lineJoin="round";let m=[],T=[];for(let L of i.roads){let N=Ze(L[2]);M.lineWidth=Math.max(1.2,L[0]*y),M.beginPath(),N.forEach((k,B)=>B?M.lineTo(_(k[0]),_(k[1])):M.moveTo(_(k[0]),_(k[1]))),M.stroke();for(let k=1;k<N.length;k++){let B=N[k-1],X=N[k],G=Math.hypot(X[0]-B[0],X[1]-B[1]);if(G<8)continue;let q=(X[0]-B[0])/G,st=(X[1]-B[1])/G,at=(B[0]+X[0])/2,Bt=(B[1]+X[1])/2,W=Math.abs(at)<1800&&Math.abs(Bt)<1800;if(!L[1]){let K=W?27:46,ot=1;for(let dt=K*.4;dt<G;dt+=K)ot=-ot,m.push(B[0]+q*dt-st*ot*(L[0]/2+1),B[1]+st*dt+q*ot*(L[0]/2+1))}if(L[0]>=10&&G>45){for(let K=0;K<G;K+=W?34:60)if(Ye()<.7){let ot=Ye()<.5?1:-1;T.push([ot>0?B:X,ot>0?X:B,Ye(),L[0]*.22])}}}}M.globalCompositeOperation="lighter";let A=document.createElement("canvas"),w=Math.ceil(27*y);A.width=A.height=w*2;let R=A.getContext("2d"),P=R.createRadialGradient(w,w,0,w,w,w);P.addColorStop(0,"rgba(255,0,0,.72)"),P.addColorStop(.3,"rgba(255,0,0,.36)"),P.addColorStop(.62,"rgba(255,0,0,.1)"),P.addColorStop(1,"rgba(255,0,0,0)"),R.fillStyle=P,R.fillRect(0,0,w*2,w*2);for(let L=0;L<m.length;L+=2)M.drawImage(A,_(m[L])-w,_(m[L+1])-w);let I=new ps(b);return I.flipY=!1,I.anisotropy=8,I.colorSpace=On,se.uKarta.value=I,{fon:m,mash:T,MD:n,dorogi:i.roads}}function Qd(i,t){let e=t.length,n=[],s=[],r=[];for(let[a,c,h,u]of t)for(let d of[-.75,.75])n.push(a[0],a[1],c[0],c[1]),s.push(h,u,d);let o=new Se;o.setAttribute("position",new Xt(new Float32Array(e*6),3)),o.setAttribute("aA",new Xt(n,4)),o.setAttribute("aB",new Xt(s,3));let l=new Kn(o,new Ee({uniforms:se,transparent:!0,depthWrite:!1,blending:Fn,vertexShader:_c+"attribute vec4 aA;attribute vec3 aB;uniform float uT,uNoch;varying vec3 vW;void main(){vec2 d=aA.zw-aA.xy;float l=length(d);d/=l;float t=fract(aB.x+uT*(8.+4.*aB.x)/l);vec2 q=aA.xy+d*t*l+vec2(-d.y,d.x)*(aB.y+aB.z);vec3 P=vec3(q.x,3.9,q.y);vW=P;vec3 c=normalize(cameraPosition-P);float f=dot(c.xz,d);vC=mix(vec3(1.,.08,.04),vec3(1.,.9,.7),smoothstep(-.1,.1,f));vec4 v=viewMatrix*vec4(P,1.);gl_Position=projectionMatrix*v;float s=2.2*uPx/-v.z;gl_PointSize=clamp(s,1.4,40.);vA=min(1.,s/1.4)*uNoch*smoothstep(0.,.08,t)*smoothstep(1.,.92,t);}",fragmentShader:_c+"varying vec3 vW;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vC*(exp(-d*d*14.)*2.2+exp(-d*d*4.)*.3)*vA*exp(-distance(vW,cameraPosition)*.0009),1.);}"}));l.frustumCulled=!1,i.add(l)}var es,Jd,$d,k_,Mr,_i,G_,Ze,au,_c,Ho,Ts=ze(()=>{sn();Ui();ou();es=i=>new Ft(i),Jd=["#e8b04f","#f0cf83","#e08f78","#d8705a","#9fc09a","#86b3cc","#f1e6cf","#e3a25c","#c9bfae","#eab7a0","#7fa8a0"].map(es),$d=["#3f7a68","#96483a","#5d6b7d","#7b3f3a","#48636b"].map(es),k_={1:es("#5fae9a"),2:es("#f0c65c"),3:es("#efd9a6")},Mr=[[246,112],[284,150],[280,182],[160,268],[66,340],[-84,456],[-128,404],[-60,330],[40,250],[150,165]],_i=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[],this.o=[],this.i=[]}v(t,e,n,s,r,o,l,a,c,h,u,d){return this.p.push(t,e,n),this.n.push(s,r,o),this.c.push(l.r,l.g,l.b),this.u.push(a,c),this.o.push(h,u,d),this.p.length/3-1}geo(){let t=new Se,e=(n,s,r)=>t.setAttribute(n,new Xt(s,r));return e("position",this.p,3),e("normal",this.n,3),e("color",this.c,3),e("aU",this.u,2),e("aO",this.o,3),t.setIndex(this.i),t.computeBoundingSphere(),t}},G_=(i,t)=>i.map((e,n)=>{let s=i[(n+i.length-1)%i.length],r=i[(n+1)%i.length],o=e[0]-s[0],l=e[1]-s[1],a=r[0]-e[0],c=r[1]-e[1],h=Math.hypot(o,l)||1,u=Math.hypot(a,c)||1;o/=h,l/=h,a/=u,c/=u;let d=1+l*c+o*a;return[e[0]+(-l-c)/d*t,e[1]+(o+a)/d*t]}),Ze=i=>{let t=[];for(let e=0;e<i.length;e+=2)t.push([i[e]/10,i[e+1]/10]);return t};au=()=>Ke(new Li({vertexColors:!0}),{key:"dom",vp:"attribute vec2 aU;attribute vec3 aO;varying vec2 vU;varying vec3 vO,vNw;",v:`vU=aU;vO=aO;vNw=normal;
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
 svet+=diffuseColor.rgb*vec3(1.,.66,.34)*vO.z*uFlud*(vO.x<.6?1.:.12)*(.5+.9*exp(-max(vW.y-3.,0.)/9.));}`,em:"totalEmissiveRadiance+=svet;"});_c="uniform float uPx;varying vec3 vC;varying float vA;",Ho=(i,t,e,n,s=0)=>{let r=new Se;r.setAttribute("position",new Xt(t,3)),r.setAttribute("color",new Xt(e,3));let o=new Ee({uniforms:{...se,uR:{value:n},uM:{value:s}},transparent:!0,depthWrite:!1,blending:Fn,vertexShader:_c+"attribute vec3 color;uniform float uR,uM,uT,uNoch;varying vec3 vW;void main(){vC=color;vec4 v=viewMatrix*modelMatrix*vec4(position,1.);vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*v;float s=uR*uPx/-v.z;gl_PointSize=clamp(s,1.6*step(.01,uNoch),90.);vA=min(1.,s/1.6)*uNoch;if(uM>0.)vA*=.35+.65*sin(uT*2.+dot(position,vec3(3.1,7.7,5.3)))*.5+.5;}",fragmentShader:_c+Qi+Ki.replace("uniform float uT,uNoch","uniform float uT,uNoch")+"varying vec3 vW;void main(){float d=length(gl_PointCoord-.5)*2.;float a=exp(-d*d*22.)*2.6+exp(-d*d*4.)*.35;a*=smoothstep(1.,.7,d);float l=distance(vW,cameraPosition);gl_FragColor=vec4(vC*a*vA*exp(-l*(uTum.x*.8)),1.);}"}),l=new Kn(r,o);return i.add(l),l}});function tp(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},l=i[0].morphTargetsRelative,a=new Se;a.morphTargetsRelative=l;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in u.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(u.attributes[x]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in u.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[x].length!==i[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;o[x]===void 0&&(o[x]=[]),o[x].push(u.morphAttributes[x]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let x;if(e)x=u.index.count;else if(u.attributes.position!==void 0)x=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;a.addGroup(c,x,h),c+=x}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let x=0;x<f.count;++x)u.push(f.getX(x)+h);h+=i[d].attributes.position.count}a.setIndex(u)}for(let h in r){let u=Kd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;a.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){a.morphAttributes=a.morphAttributes||{},a.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let S=0;S<o[h].length;++S)f.push(o[h][S][d]);let x=Kd(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;a.morphAttributes[h].push(x)}}}return a}function Kd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Tn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),l=new He(o,e,n),a=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=a/e;for(let d=0,f=h.count;d<f;d++)for(let x=0;x<e;x++){let S=h.getComponent(d,x);l.setComponent(d+u,x,S)}}else o.set(h.array,a);a+=h.count*e}return s!==void 0&&(l.gpuType=s),l}var V_,Pb,ep=ze(()=>{sn();V_=new Float64Array(1),Pb=new Int32Array(V_.buffer)});function np(i,t,e,n,s){let r=(g,p)=>i.b.find(v=>v[4][0][0]===g&&v[4][0][1]===p),o="#d8ccb0",l="#ffc24d",a="#c9b189",c=(g,p,v,b,M,y=1)=>{g.cyl("kamen",M,p,v,b,.62*y,.4*y,2.1*y,6),g.add("kamen",new Ii(.36*y,0),M,p,v+2.45*y,b)},h=(g,p,v)=>{for(let b=0;b<p.length;b++){let M=p[b],y=p[(b+1)%p.length],_=Math.hypot(y[0]-M[0],y[1]-M[1]);if(_<3)continue;let m=(y[0]-M[0])/_,T=(y[1]-M[1])/_,A=T,w=-m,R=Math.atan2(-T,m);v(_,(P,I)=>[M[0]+m*P+A*I,M[1]+T*P+w*I],R,A,w)}},u="#b9ad8c",d=r(4492,-2626);if(d){let g=Ze(d[4][0]);t(0,0,0,p=>{let v=d[1]/10;h(p,g,(A,w,R)=>{for(let[I,L,N,k]of[[8.6,.7,1.2,u],[v-.9,1.2,2.2,u],[v+.3,1.1,1,u]]){let B=w(A/2,N/2-.2);p.box("kamen",k,B[0],I,B[1],A+(N>1.4?1:.2),L,N,R)}let P=Math.max(1,Math.round(A/5.4));for(let I=0;I<=P;I++){let L=.7+(A-1.4)*I/P,N=w(L,.75);p.cyl("kamen",u,N[0],0,N[1],.58,.5,8.6,8),p.cyl("kamen",u,N[0],9.4,N[1],.62,.5,v-11.4,8),p.box("kamen",l,N[0],v-2,N[1],1.5,1.1,1.5,R),(I%2===0||P<3)&&c(p,N[0],v+1.4,N[1],"#94805c",1.15)}});let b=431.9,M=-86.6,y=.63,_=(A,w)=>[b+A*Math.cos(y)+w*Math.sin(y),M-A*Math.sin(y)+w*Math.cos(y)],m=(A,w,R,P,I,L,N,k)=>{let B=_(R,I);p.box(A,w,B[0],P,B[1],L,N,k,y)};m("kamen","#5fae9a",0,0,1.2,30,v+2,3.4);for(let A of[-11.4,-7,-3.4,3.4,7,11.4]){let w=_(A,3.6);p.cyl("kamen",u,w[0],0,w[1],.8,.7,9,10),p.cyl("kamen",u,w[0],9.8,w[1],.8,.66,v-10,10),c(p,w[0],v+5.6,w[1],a,1.3)}m("kamen",u,0,9,2.4,31,.9,4.6),m("kamen",u,0,v-.6,2.4,31.6,1.4,4.8),m("kamen",u,0,v+.8,1.4,30,4.4,3);for(let A of[-9.2,0,9.2]){m("svet","#ff9a3c",A,0,2.95,3.6,5.2,.2);let w=_(A,2.95);p.add("svet",new Oe(1.8,1.8,.2,16),"#ff9a3c",w[0],5.2,w[1],y,Math.PI/2),m("svet","#ffc06a",A,11.2,2.95,2.2,5.6,.2)}let T=_(0,3);p.add("svet",new Oe(1.5,1.5,.3,20),"#fff0cc",T[0],v+2.9,T[1],y,Math.PI/2)}),e(431.9,-86.6,.63,0,1.6,32,5,34)}let f=r(4509,1700),x=r(5858,855);t(0,0,0,g=>{for(let p of[f,x])if(p){let v=p[1]/10,b=Ze(p[4][0]);h(g,b,(M,y,_,m,T)=>{let A=y(M/2,0);if(M<4||Math.hypot(A[0]-492,A[1]+5)>142||(A[0]-492)*m+(A[1]+5)*T>0)return;for(let[R,P,I]of[[5.4,.6,1],[v-.6,1.2,1.7],[v+.6,.9,.9]]){let L=y(M/2,I/2-.2);g.box("kamen",o,L[0],R,L[1],M+.3,P,I,_)}let w=Math.max(1,Math.round(M/4.2));for(let R=0;R<=w;R++){let P=y(.8+(M-1.6)*R/w,.6);g.cyl("kamen",o,P[0],6,P[1],.62,.54,v-6.6,8)}})}});{let v=Math.atan2(-.583,-.812);t(571,102.6,v,b=>{let M="#f0c65c",A=new nn([[-14,0],[-7.2,0],[-7.2,9.5]].map(N=>new it(...N)));A.absarc(0,9.5,7.2,Math.PI,0,!0);for(let N of[[7.2,0],[28/2,0],[28/2,25],[-28/2,25]])A.lineTo(...N);let w=new fn(A,{depth:12,bevelEnabled:!1,curveSegments:14});b.add("kamen",w,M,0,0,-6);let R=new nn;R.absarc(0,0,7.2+1.3,0,Math.PI,!1),R.absarc(0,0,7.2,Math.PI,0,!0);let P=new fn(R,{depth:.7,bevelEnabled:!1,curveSegments:16});for(let N of[6,-6.7])b.add("kamen",P,o,0,9.5,N);for(let N of[6.5,-6.5]){for(let k of[-12.8,-9.4,9.4,12.8])b.kol("kamen",o,k,4,N,.8,14.5,10);for(let k of[-11.1,11.1])b.box("kamen",o,k,0,N,6,4,1.8),b.box("kamen","#8b6b45",k,8.6,N*.95,1.4,5,.5);b.box("kamen",o,0,18.4,N,29,1.1,2)}b.box("kamen",o,0,25-.2,0,28+1.4,1.2,14),b.box("kamen",M,0,26,0,17,3.4,9),b.box("kamen",o,0,25+4.4,0,18,.7,10);for(let N of[-3.5,0,3.5])for(let k of[-1,1])b.box("svet","#ffb45e",k*(7.2-.15),5.6,N,.3,2.2,1.1);b.add("svet",new je(.9,10,8),"#ffd08a",0,9.5+4.4,0);let I=25+5.1,L="#c08a3e";for(let N=0;N<6;N++){let k=(N-2.5)*2.15,B=Math.abs(N-2.5)*.22;b.box("zoloto",L,k,I+1.7,1.5-B,.95,1.25,2.9,0,-.12),b.box("zoloto",L,k,I+2.7,3.1-B,.6,1.9,.85,0,.5),b.box("zoloto",L,k,I+4.1,3.9-B,.5,.65,1.3,0,.35);for(let[X,G]of[[-.3,.4],[.3,.4],[-.3,2.5],[.3,2.5]])b.box("zoloto",L,k+X,I,G-B,.24,1.9,.26)}b.box("zoloto",L,0,I+1.1,-2.2,3.2,2,2.2);for(let N of[-1,1])b.add("zoloto",new Xn(1.15,.2,6,16),L,N*1.8,I+1.2,-2.2,Math.PI/2);b.lat("zoloto",L,0,I+3,-2.2,[[1.05,0],[.62,1.9],[.72,3],[.25,3.7],[.01,3.8]],10),b.add("zoloto",new je(.52,10,8),L,0,I+7.2,-2.2);for(let N of[-1,1])b.box("zoloto",L,N*1.7,I+4.8,-2.6,2.9,1.5,.22,0,0,N*.75),b.box("zoloto",L,N*2.5,I+6.1,-2.7,1.7,1.1,.2,0,0,N*1.05);b.box("zoloto",L,1.15,I+6.2,-1.7,.28,3.2,.28,0,0,-.35),b.add("zoloto",new Xn(.7,.16,6,14),L,1.8,I+9.8,-1.7);for(let N of[-1,1])b.box("zoloto",L,N*6.7,I,1.4,.8,3,.8),b.add("zoloto",new je(.45,8,6),L,N*6.7,I+3.4,1.4)}),e(571,102.6,v,0,0,29,14,29),e(571,102.6,v,0,0,18,10,41)}let S=[[357,-14],[438,-73],[511,-126],[533,-94],[586,-60],[597,-30],[595,44],[585,66],[565,90],[543,104],[519,108],[466,93],[455,80],[400,38]];t(0,0,0,g=>{let p=new uo(new nn(S.map(m=>new it(m[0],-m[1]))));p.rotateX(-Math.PI/2),g.add("most",p,"#5d4a50",0,.22,0);let v=(m,T)=>{let A=!1;for(let w=0,R=S.length-1;w<S.length;R=w++){let P=S[w],I=S[R];P[1]>T!=I[1]>T&&m<(I[0]-P[0])*(T-P[1])/(I[1]-P[1])+P[0]&&(A=!A)}return A},b=(m,T,A,w)=>{let R=null;for(let P=-170;P<=171;P+=2){let I=v(m+A*P,T+w*P);if(I&&R===null&&(R=P),(!I||P>=170)&&R!==null){let L=P-R;L>8&&g.box("most","#a88f86",m+A*(R+L/2),.24,T+w*(R+L/2),L,.06,.9,Math.atan2(-w,A)),R=null}}},M=.809,y=-.588;for(let m=-7;m<=7;m++)b(492-y*m*18,-5+M*m*18,M,y),b(492+M*m*18,-5+y*m*18,-y,M);for(let[m,T]of[[16,17.4],[27,28]]){let A=new ho(m,T,48);A.rotateX(-Math.PI/2),g.add("most",A,"#d8bfa8",492,.34,-5)}let _=(m,T,A=5.4)=>{g.cyl("kamen","#3b3a44",m,0,T,.24,.13,A,6),g.box("kamen","#3b3a44",m,0,T,.9,.6,.9);for(let R of[-.75,0,.75])g.add("svet",new je(R?.34:.42,8,6),"#ffd694",m+R*M,A+(R?0:.5),T+R*y);let w=new to(4.6,20);w.rotateX(-Math.PI/2),g.add("most",w,"#e0b48a",m,.29,T)};for(let[m,T]of[[-9,-9],[9,-9],[9,9],[-9,9]])_(492+m*M-T*y,-5+m*y+T*M,6.2);for(let m=0;m<S.length;m++){let T=S[m],A=S[(m+1)%S.length],w=Math.hypot(A[0]-T[0],A[1]-T[1]),R=Math.max(1,Math.round(w/17));for(let P=0;P<R;P++){let I=P/R,L=T[0]+(A[0]-T[0])*I,N=T[1]+(A[1]-T[1])*I,k=Math.hypot(500-L,-N);_(L+(500-L)/k*4,N-N/k*4)}}})}var ip=ze(()=>{sn();Ts()});function H_(){let i=(e,n,s,r="")=>Ke(new dn({vertexColors:!0,...n}),{key:e,vp:sp,v:"vNw=normalize(mat3(modelMatrix)*normal);",fp:sp,col:`diffuseColor.rgb*=.9+.18*ns(vW.xz*.5+vW.y*.7);${r}diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.94,.97,1.),uSneg*smoothstep(.45,.8,vNw.y)*.85);`,em:s}),t="float vv_=.55+.45*dot(vNw,normalize(vec3(.5,-.35,.75)));";return{kamen:i("kamen",{roughness:.85,metalness:0},t+"totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.70,.40)*uFlud*(.42+1.35*vv_*vv_)*(.75+.5*exp(-max(vW.y-6.,0.)/22.));"),zoloto:i("zoloto",{roughness:.27,metalness:1},t+"totalEmissiveRadiance+=vec3(1.,.60,.14)*uFlud*(.10+.75*pow(vv_,3.));"),most:i("most",{roughness:.7,metalness:.1},"totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.62,.3)*uFlud*(vNw.y>.6?.55:.38);"),svet:Ke(new Qn({vertexColors:!0}),{key:"svet",col:"diffuseColor.rgb*=.25+2.2*uNoch;"})}}function W_(i){let t=g=>g.map(p=>[p[0]/10,p[1]/10]),e="#cdbb98",n="#e6d8ba",s="#2c2430",r="#5d8576",o=[[9464,4687],[9467,4747],[9504,4866],[9523,4909],[9576,4984],[9610,5024],[9654,5067],[9713,5105]],l=[[9579,4679],[9586,4719],[9614,4796],[9660,4870],[9689,4909],[9759,4974]],a=[[10029,5066],[10106,5058],[10179,5035],[10249,4997],[10301,4956],[10367,4892],[10384,4867],[10412,4807],[10445,4692]],c=[[10046,5184],[10136,5173],[10229,5139],[10281,5113],[10333,5077],[10380,5035],[10423,4984],[10524,5015],[10550,4860],[10578,4739]].filter((g,p)=>p!==7&&p!==8),h=[[9464,4687],[9369,4651],[9466,4402],[9619,4450],[9599,4503],[9582,4570],[9579,4679]],u=[[10423,4984],[10524,5015],[10578,4739],[10445,4692],[10412,4807]],d=[[9759,4974],[9786,4906],[10050,4989],[10029,5066],[10046,5184],[9998,5182],[9985,5228],[10084,5257],[10061,5339],[10095,5387],[10091,5441],[10061,5485],[10010,5489],[9989,5556],[9905,5531],[9877,5630],[9831,5617],[9805,5704],[9570,5632],[9599,5540],[9556,5525],[9587,5435],[9356,5365],[9344,5402],[9285,5384],[9295,5348],[9243,5332],[9330,5040],[9391,5057],[9406,5016],[9454,5031],[9444,5069],[9699,5146],[9713,5105]],f=(g,p)=>{let v=[0];for(let M=1;M<g.length;M++)v.push(v[M-1]+Math.hypot(g[M][0]-g[M-1][0],g[M][1]-g[M-1][1]));let b=[];for(let M=0;M<p;M++){let y=v[v.length-1]*M/(p-1),_=1;for(;_<g.length-1&&v[_]<y;)_++;let m=(y-v[_-1])/(v[_]-v[_-1]);b.push([g[_-1][0]+(g[_][0]-g[_-1][0])*m,g[_-1][1]+(g[_][1]-g[_-1][1])*m])}return b},x=g=>g.reduce((p,v,b)=>b?p+Math.hypot(v[0]-g[b-1][0],v[1]-g[b-1][1]):0,0),S=(g,p,v)=>g.map((b,M)=>[b[0]+(p[M][0]-b[0])*v,b[1]+(p[M][1]-b[1])*v]);i(0,0,0,g=>{let p=(I,L,N,k)=>{let B=new fn(new nn(I.map(X=>new it(X[0],-X[1]))),{depth:k,bevelEnabled:!1});B.rotateX(-Math.PI/2),g.add("kamen",B,L,0,N,0)},v=(I,L)=>{I=t(I),L=t(L);let N=30,k=f(I,N),B=f(L,N),X=(G,q)=>[...S(k,B,G),...S(k,B,q).reverse()];p(X(-.03,1.03),"#a99a80",0,1.6),p(X(.42,.58),s,1.6,13),p(X(0,1),n,14.4,1.3),p(X(.03,.97),e,15.7,2.2),p(X(-.05,1.05),n,17.9,.8),p(X(.05,.95),r,18.7,.5);for(let[G,q]of[[k,.08],[B,.08]]){let st=G===k?B:k,at=S(G,st,q),Bt=Math.round(x(at)/3.7);f(at,Bt).forEach(W=>g.kol("kamen","#f1e4c8",W[0],1.6,W[1],.72,12.8,8))}for(let G of[.41,.59])f(S(k,B,G),Math.round(x(k)/7.4)).forEach(q=>g.box("svet","#a8622c",q[0],3,q[1],.5,5,.5))};v(o,l),v(a,c);let b=(I,L,N)=>{I=t(I),p(I,"#a99a80",0,1.6),p(I,e,1.6,L-1.6),p(I,n,L-4.6,.9),p(I,n,L,1),p(I,r,L+1,.4);let k=I.reduce((B,X,G)=>{let q=I[(G+1)%I.length];return B+X[0]*q[1]-q[0]*X[1]},0)>0?1:-1;I.forEach((B,X)=>{let G=I[(X+1)%I.length],q=Math.hypot(G[0]-B[0],G[1]-B[1]);if(q<4)return;let st=(G[0]-B[0])/q,at=(G[1]-B[1])/q,Bt=at*k,W=-st*k,K=-Math.atan2(at,st),ot=Math.max(1,Math.round(q/5));for(let dt=0;dt<=ot;dt++){let lt=.7+(q-1.4)*dt/ot;g.box("kamen",n,B[0]+st*lt+Bt*.3,1.6,B[1]+at*lt+W*.3,1.3,L-6,.8,K)}if(N)for(let dt=0;dt<ot;dt++){let lt=.7+(q-1.4)*(dt+.5)/ot,ht=B[0]+st*lt+Bt*.12,jt=B[1]+at*lt+W*.12;g.box((X*3+dt)%4?"kamen":"svet",(X*3+dt)%4?s:"#b06a2e",ht,5,jt,1.7,7,.3,K)}})};b(d,19.5,!0),b(h,19.5,!1),b(u,19.5,!1);let M=[978.6,490.6],y=[1005,498.9],_=Math.hypot(y[0]-M[0],y[1]-M[1]),m=(y[0]-M[0])/_,T=(y[1]-M[1])/_,A=T,w=-m,R=-Math.atan2(T,m);for(let I=0;I<2;I++)for(let L=0;L<6;L++){let N=1.6+(_-3.2)*L/5,k=1.8+I*4;g.kol("kamen","#f1e4c8",M[0]+m*N+A*k,1.6,M[1]+T*N+w*k,.95,14,10)}let P=[(M[0]+y[0])/2+A*3.6,(M[1]+y[1])/2+w*3.6];g.box("kamen","#a99a80",P[0],0,P[1],_+2,1.6,9,R),g.box("kamen",n,P[0],15.4,P[1],_+1,3.4,8,R),g.front("kamen",n,P[0],18.8,P[1],_+2,5.6,8.6,R)})}function rp(i,t,e){i.parts=i.parts.filter(a=>{let c=a[7][0]/10-1716,h=a[7][1]/10+1836;return Math.hypot(c,h)>62});let n=H_(),s=au(),r=(a,c,h,u,d=3)=>{let f=new Ue,x=new qn;return f.position.set(a,d,c),f.rotation.y=h,u(x,f),x.mesh(n,f),t.add(f),f},o=(a,c,h,u,d,f,x,S)=>{let g=Math.cos(h),p=Math.sin(h);e.push({x:a+u*g+d*p,z:c-u*p+d*g,w:f,d:x,ry:h,h:S})},l=(a,c,h,u)=>e.push({x:a,z:c,r:h,h:u});{r(-48,547,.635,u=>{let d="#cfc4b4",f="#bdb0a2",x="#a25a49",S="#5d7a6a";u.box("kamen",f,0,0,0,96,2,60),u.box("kamen",f,0,0,0,50,2,84),u.box("kamen",d,0,2,0,68,24,46),u.box("kamen",d,0,2,0,38,24,56),u.box("kamen","#ded3c2",0,24.5,0,70,2.2,48),u.box("kamen","#ded3c2",0,24.5,0,40,2.2,58),u.box("kamen",d,0,26.7,0,64,5,42),u.box("kamen","#ded3c2",0,31,0,65,1,43);for(let g of[-1,1])for(let p=-30;p<=30;p+=6)Math.abs(p)>19&&(u.box("kamen","#e2d8c8",p,2,g*23.2,1.6,22,.8),Math.abs(p)<30&&u.box("kamen","#4b4038",p+3*Math.sign(p)-(Math.abs(p)>26?6*Math.sign(p):0),8,g*23.1,2.4,8,.5));for(let g of[-1,1]){for(let p=0;p<8;p++)u.kol("kamen",x,-17.5+p*5,2,g*38.5,1.05,18);for(let p of[0,1.5,5.5,7])u.kol("kamen",x,-17.5+p*5,2,g*33,1.05,18);u.box("kamen","#ded3c2",0,20,g*34.5,40,4,12),u.front("kamen","#cbbfae",0,24,g*34.5,41,8.5,12.6),u.box("zoloto","#c79a4e",0,25.6,g*40.9,16,2.2,.4);for(let p of[-19,0,19])u.box("kamen","#6d5b49",p,24+(p?0:8),g*40,1.1,4,1.1)}for(let g of[-1,1]){for(let p=0;p<8;p++)u.kol("kamen",x,g*44,2,-17.5+p*5,1.05,18);u.box("kamen","#ded3c2",g*40,20,0,12,4,40),u.front("kamen","#cbbfae",g*40,24,0,41,8.5,12.6,Math.PI/2)}u.box("kamen",d,0,31,0,31,5,31),u.cyl("kamen",f,0,36,0,15.6,15.6,3,48),u.cyl("kamen",d,0,39,0,10.6,10.6,14,48);for(let g=0;g<24;g++){let p=g/24*Math.PI*2;u.kol("kamen",x,Math.cos(p)*13.7,39,Math.sin(p)*13.7,.72,12.4,9),g%2&&u.box("svet","#ffb45e",Math.cos(p)*10.7,41.5,Math.sin(p)*10.7,.5,7,2,-p)}u.cyl("kamen","#e6dccb",0,51.4,0,15,15.3,2.4,48),u.cyl("kamen","#e6dccb",0,53.8,0,15,15,.5,48);for(let g=0;g<24;g++){let p=(g+.5)/24*Math.PI*2;u.box("kamen","#6b5a48",Math.cos(p)*14.4,54.2,Math.sin(p)*14.4,.8,2.7,.8)}u.cyl("kamen",d,0,53,0,11.4,11.4,11,48);for(let g=0;g<12;g++){let p=g/12*Math.PI*2;u.box("svet","#ff9f4a",Math.cos(p)*11.2,56,Math.sin(p)*11.2,.8,5.5,2.2,-p),u.box("kamen","#e6dccb",Math.cos(p+.26)*11.5,54,Math.sin(p+.26)*11.5,.8,9.5,1.4,-p-.26)}u.cyl("kamen","#e6dccb",0,63.4,0,12.6,12.9,1.6,48),u.lat("zoloto","#ffc24d",0,65,0,ws(12.6,16.6,16),48);for(let g=0;g<24;g++){let p=g/24*Math.PI*2;for(let v=0;v<7;v++){let b=v/8*Math.PI/2,M=(v+1)/8*Math.PI/2,y=is(Math.cos(p)*12.7*Math.cos(b),65+16.7*Math.sin(b),Math.sin(p)*12.7*Math.cos(b)),_=is(Math.cos(p)*12.7*Math.cos(M),65+16.7*Math.sin(M),Math.sin(p)*12.7*Math.cos(M)),m=new Oe(.2,.2,y.distanceTo(_),4);m.applyQuaternion(new en().setFromUnitVectors(is(0,1,0),_.clone().sub(y).normalize()));let T=y.add(_).multiplyScalar(.5);u.add("zoloto",m,"#ffe09a",T.x,T.y,T.z)}}u.cyl("zoloto","#ffd27a",0,81,0,3.6,3.6,1.2,16),u.cyl("kamen","#efe4d0",0,82,0,2.2,2.2,7,12);for(let g=0;g<8;g++){let p=g/8*Math.PI*2;u.kol("kamen","#efe4d0",Math.cos(p)*3,82,Math.sin(p)*3,.32,7,6)}u.cyl("zoloto","#ffd27a",0,89,0,3.6,3.4,.8,16),u.lat("zoloto","#ffc24d",0,89.8,0,ws(3,4,6),16),u.add("zoloto",new je(.9,10,8),"#ffd27a",0,94.4,0),ns(u,0,95,0,1.1);for(let g of[-1,1])for(let p of[-1,1]){let v=g*25.5,b=p*15.5;u.box("kamen",d,v,31,b,9.6,3,9.6),u.cyl("kamen",d,v,34,b,2.6,2.6,9,12);for(let M=0;M<8;M++){let y=(M+.5)/8*Math.PI*2;u.kol("kamen",x,v+Math.cos(y)*4,34,b+Math.sin(y)*4,.45,8.4,7)}u.cyl("kamen","#ded3c2",v,42.4,b,4.9,5,1.4,20),u.lat("zoloto","#ffc24d",v,43.8,b,ws(4.3,5.4,8),20),u.cyl("zoloto","#ffd27a",v,49,b,.8,.5,1.8,8),ns(u,v,50.5,b,.6),u.box("svet","#ffb45e",v,36,b,3.8,4.5,3.8)}}),o(-48,547,.635,0,0,98,48,38),o(-48,547,.635,0,0,44,88,38),o(-48,547,.635,0,0,34,34,42),l(-48,547,17,60),l(-48,547,13.5,84),l(-48,547,5,105);for(let u of[-1,1])for(let d of[-1,1])o(-48,547,.635,u*25.5,d*15.5,11,11,55)}{let a=new _i;for(let f of i.spec.\u0410\u0434\u043C\u0438\u0440\u0430\u043B\u0442\u0435\u0439\u0441\u0442\u0432\u043E||[])yc(a,f.map(Ze),3,15,4,Wo("#f2bf4a"),Wo("#54786c"),.3,.95);let c=new oe(a.geo(),s);c.castShadow=c.receiveShadow=!0,t.add(c);let h=93,u=172,d=.652;r(h,u,d,f=>{let x="#c8923a",S="#d6c8ac";f.box("kamen",x,0,0,0,27,25,25),f.box("kamen",S,0,24,0,28.5,1.8,26.5),f.box("kamen",S,0,17.5,0,28,1,26);for(let g of[-1,1]){f.box("kamen","#3a2a24",0,0,g*12.4,7,8,.8),f.add("kamen",new Oe(3.5,3.5,.8,24),"#3a2a24",0,8,g*12.4,0,Math.PI/2);for(let p of[-9.5,9.5])f.box("kamen",S,p,3,g*12.7,4.4,7,1.2)}f.box("kamen",x,0,25.8,0,12,12,12);for(let g=0;g<7;g++){let p=-8+g*16/6;for(let v of[-1,1])f.kol("kamen",S,p,25.8,v*8,.62,10.6,8),g&&g<6&&f.kol("kamen",S,v*8,25.8,p,.62,10.6,8)}f.box("kamen",S,0,36.4,0,18.4,1.8,18.4);for(let g=0;g<7;g++){let p=-8+g*16/6;for(let v of[-1,1])f.box("kamen","#c9bca0",p,38.2,v*8.2,.8,2.6,.8),f.box("kamen","#c9bca0",v*8.2,38.2,p,.8,2.6,.8)}f.box("kamen",x,0,38,0,10,4.6,10),f.lat("zoloto","#ffc24d",0,42.4,0,[[6.2,0],[6,1.4],[5,3],[3.6,4.2],[3.1,4.8]],8),f.cyl("kamen",S,0,47,0,2.9,2.9,3.4,8),f.cyl("zoloto","#ffc24d",0,50.2,0,2.7,.16,19.5,8),f.add("zoloto",new je(.7,10,8),"#ffd27a",0,68,0)});for(let f of i.spec.\u0410\u0434\u043C\u0438\u0440\u0430\u043B\u0442\u0435\u0439\u0441\u0442\u0432\u043E||[])e.push({p:f.map(Ze),h:22});o(h,u,d,0,0,29,27,31),o(h,u,d,0,0,20,20,45),l(h,u,7,52),l(h,u,3,73)}{let a=new _i;for(let f of i.spec["\u041F\u0435\u0442\u0440\u043E\u043F\u0430\u0432\u043B\u043E\u0432\u0441\u043A\u0430\u044F \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u044C"]||[]){let x=f.map(Ze);yc(a,x,2,10,0,Wo("#b5654e"),Wo("#8f7a72"),.02,.55),e.push({p:x,h:13})}a.o.forEach((f,x)=>{x%3===0&&a.o[x]===0&&(a.o[x]=.4)});let c=new oe(a.geo(),s);c.castShadow=!0,t.add(c);let h=528,u=-1246,d=.447;r(h,u,d,f=>{let x="#efb85a",S="#fff0d6",g="#c98d76";f.box("kamen",x,4,0,0,56,18,27),f.box("kamen",S,4,17.5,0,57.5,1.4,28.5),f.front("kamen","#5c7a73",4,18.9,0,29,6,56,Math.PI/2);for(let v of[-1,1])for(let b=-20;b<=28;b+=6)f.box("svet","#ffae56",b,5,v*13.4,2.2,7,.5),f.box("kamen",S,b+3,0,v*13.6,1,17.5,.7);f.cyl("kamen",g,20,22,0,4.6,4.6,10,16),f.cyl("kamen",S,20,32,0,5.4,5.4,1,16),f.lat("kamen","#51756b",20,33,0,ws(5,5.6,8),16),f.cyl("kamen",S,20,38,0,1.5,1.5,3.4,8),f.lat("zoloto","#ffc24d",20,41.4,0,lu(1.8,4),12),ns(f,20,45,0,.6);let p=-27;f.box("kamen",x,p,0,0,12,24,24),f.box("kamen",S,p,23,0,13.4,1.4,25),f.box("kamen",g,p,24,0,11.6,11,14),f.box("kamen",S,p,35,0,13,1.4,15.4),f.box("kamen",x,p,36.4,0,10,11,10),f.box("kamen",S,p,47,0,11.6,1.5,11.6),f.box("kamen",g,p,48.5,0,8,8,8),f.box("kamen",S,p,56.5,0,9.2,1.2,9.2);for(let[v,b]of[[28,5.9],[39,5.1],[50,4.1]])for(let[M,y]of[[1,0],[-1,0],[0,1],[0,-1]])f.box("svet","#ffb45e",p+M*b,v,y*(v<30?7.1:b),M?.4:2.6,5,M?2.6:.4);f.lat("zoloto","#ffc24d",p,57.7,0,[[4.6,0],[4.4,2],[3.4,4.4],[2.6,6]],8),f.cyl("kamen",S,p,63.5,0,2.4,2.4,6,8),f.lat("zoloto","#ffc24d",p,69.5,0,[[2.9,0],[2.7,1.8],[1.9,4],[1.7,6]],8),f.cyl("zoloto","#ffc24d",p,75,0,1.75,.16,39,8),f.add("zoloto",new je(.9,10,8),"#ffd27a",p,114.4,0),ns(f,p,115,0,1.3),f.box("zoloto","#ffd27a",p+1.3,115.4,0,3,1.3,.4,0,0,.5)}),o(h,u,d,4,0,60,31,29),o(h,u,d,20,0,11,11,50),o(h,u,d,-27,0,15,26,40),o(h,u,d,-27,0,12,12,65),o(h,u,d,-27,0,6,6,120)}for(let[a,c]of[[-6,-457],[-110,-632]])r(a,c,.55,h=>{let u="#c4543a";h.cyl("kamen","#b7aca2",0,0,0,8,7.6,2,24),h.box("kamen","#c3b8ae",0,2,0,8,3.6,8),h.cyl("kamen",u,0,5.6,0,2.15,1.8,21,20),h.cyl("kamen","#e2c9b4",0,26.4,0,2.9,2.9,1,20),h.cyl("kamen",u,0,27.4,0,1.5,1.7,2.2,16),h.lat("kamen","#5b4a42",0,29.6,0,[[1,0],[2.5,1.3],[2.7,1.8]],16);for(let d=0;d<4;d++)for(let f of[-1,1]){let x=d%2?Math.PI/2:0,S=new nr(.95,3.6,4);h.add("kamen",S,"#3f6f6a",d%2?0:f*3.2,9.5+d*4.4,d%2?f*3.2:0,x,0,-f*(d%2,1)*1.25)}}),l(a,c,9,10),l(a,c,4.5,37);{let h=.539+Math.PI/2,u=.539;r(-134,-500,u,d=>{let f="#a89b8c";d.box("kamen","#8f857c",0,0,0,104,3.5,80),d.box("kamen",f,0,3.5,0,78,17,52);for(let x=0;x<14;x++)for(let S of[-1,1])d.kol("kamen","#b9ab98",-45.5+x*7,3.5,S*33,1.05,12.5);for(let x=1;x<10;x++)for(let S of[-1,1])d.kol("kamen","#b9ab98",S*45.5,3.5,-33+x*6.6,1.05,12.5);d.box("kamen","#b9ab98",0,16,0,95,2.8,70),d.box("kamen",f,0,18.8,0,80,7,54),d.front("kamen","#5e6f72",0,25.8,0,56,6,82,Math.PI/2);for(let x of[-1,1])d.add("svet",new Oe(7,7,.6,28,1,!1,-Math.PI/2,Math.PI),"#ffb45e",x*40.2,17.8,0,Math.PI/2*x,Math.PI/2)}),o(-134,-500,u,0,0,106,82,24),o(-134,-500,u,0,0,84,58,36)}r(492,-5,.4,a=>{a.box("kamen","#b9afa6",0,0,0,12,1.6,12),a.box("kamen","#8b5a4c",0,1.6,0,6.4,7.5,6.4),a.cyl("kamen","#a34d42",0,9.1,0,1.85,1.6,27,24),a.box("kamen","#5f4c3c",0,36,0,4,1.4,4),a.cyl("kamen","#5f4c3c",0,37.4,0,1.4,1.4,2.4,12),a.lat("zoloto","#b98a45",0,39.8,0,[[1,0],[.7,1.6],[.6,3],[.3,3.6],[.01,4]],10),a.box("zoloto","#b98a45",.9,41.4,0,1.7,2,.3,0,0,-.4),a.box("zoloto","#b98a45",-.9,41.4,0,1.7,2,.3,0,0,.4),ns(a,.9,42,0,.55)}),l(492,-5,6,16),l(492,-5,4,50),np(i,r,o,l,e);{let a=i.spec["\u041A\u0430\u0437\u0430\u043D\u0441\u043A\u0438\u0439 \u0441\u043E\u0431\u043E\u0440"]||[];for(let u of a)e.push({p:u.map(Ze),h:26});W_(r);let c=985,h=520;r(c,h,-.29,u=>{u.box("kamen","#d8c7a6",0,18,0,24,6,24),u.cyl("kamen","#d8c7a6",0,24,0,9,9,16,32);for(let d=0;d<16;d++){let f=d/16*Math.PI*2;u.box("kamen","#f1e4ca",Math.cos(f)*9.1,25,Math.sin(f)*9.1,.7,14,1.2,-f);let x=f+.196;u.box("svet","#ffad55",Math.cos(x)*8.9,28,Math.sin(x)*8.9,.4,8,1.6,-x)}u.cyl("kamen","#f1e4ca",0,40,0,10,10,1.3,32),u.lat("kamen","#6fa394",0,41.3,0,ws(9.4,12,12),32),u.cyl("kamen","#f1e4ca",0,53,0,2,2,4,10),u.lat("zoloto","#ffc24d",0,57,0,ws(2.2,2.6,6),12),ns(u,0,59.4,0,.9)}),l(c,h,11,60),l(c,h,3,68)}{let h=-.21+Math.PI/2;r(1219,-118,-.209,u=>{let d="#b4583c",f="#fbe9cf",x="#2f7f86";u.box("kamen",d,2,0,0,34,20,25),u.box("kamen",f,2,19.6,0,35,1,26),u.box("kamen",d,2,20,0,20,7,20),u.front("kamen",x,2,27,0,20,6,20);for(let p of[-1,1]){for(let[v,b,M,y]of[[0,1.6,.9,"#d9cbb8"],[3.6,.7,.6,f],[15.2,.6,.6,f],[16.2,1.5,.35,x]])u.box("kamen",y,2,v,p*12.6,35,b,M);for(let v=0;v<5;v++){let b=-11+v*6.5;u.box("svet","#ffad55",b,5,p*12.75,1.7,7,.4),u.add("svet",new Oe(.85,.85,.4,12),"#ffad55",b,12,p*12.75,0,Math.PI/2);for(let y of[-1.35,1.35])u.cyl("kamen",f,b+y,4.4,p*12.95,.3,.26,7.6,6);let M=new Xn(1.35,.3,6,12,Math.PI);if(u.add("kamen",M,f,b,12,p*12.95),v<4){u.box("kamen","#c96a48",b+3.25,4,p*12.8,1.5,11.4,.7);for(let y of[6,8.6,11.2])u.box("kamen",["#3d7bd6","#ffd23f","#2a9d8f"][(v+(y*5|0))%3],b+3.25,y,p*13.1,.9,.9,.3)}}for(let v=0;v<8;v++){let b=-12.6+v*4.15,M=new Oe(2,2,1,14,1,!1,-Math.PI/2,Math.PI);u.add("kamen",M,v%2?d:"#c96a48",b,20.4,p*12.4,0,-Math.PI/2),u.add("kamen",new Xn(2,.26,6,14,Math.PI),f,b,20.4,p*12.95),u.add("zoloto",new Oe(.75,.75,.3,12),v%2?"#ffc24d":"#6fd0c4",b,21.2,p*13,0,Math.PI/2)}}for(let[p,v,b]of[[0,4.6,15.5],[-8.4,3.3,12.5],[8.4,3.3,12.5]]){u.cyl("kamen",d,18.6,0,p,v,v,b,14);for(let M of[0,b-3.4,b-.7])u.cyl("kamen",f,18.6,M,p,v+.3,v+.3,.8,14);u.lat("zoloto","#e0a83a",18.6,b,p,[[v+.4,0],[v*.8,1.6],[v*.35,2.9],[.01,3.4]],14);for(let M of[-.8,0,.8])u.box("svet","#ffad55",18.6+Math.cos(M)*v,3.4,p+Math.sin(M)*v,1.1,5.4,.35,Math.PI/2-M)}for(let p of[6,13,20,26.5])u.cyl("kamen",f,-19,p,0,6.75-p*.012,6.72-p*.012,.7,8);for(let p=0;p<3;p++)for(let v=0;v<8;v++){let b=(v+.5)/8*Math.PI*2;u.box("svet","#ffb45e",-19+Math.sin(b)*5.95,7.6+p*7,Math.cos(b)*5.95,1.2,4,.4,b)}u.add("kamen",new Oe(5.6,6.4,10,8),d,2,34,0),u.add("kamen",new Oe(1.7,6.2,20,8),"#c96a48",2,49,0);for(let p=0;p<8;p++){let v=p/8*Math.PI*2+.39;u.box("svet","#ffc06a",2+Math.cos(v)*5.7,31,Math.sin(v)*5.7,.5,5,1.3,-v)}let S=[["#2a9d8f","#f4d35e"],["#3d7bd6","#ffffff"],["#3fae5a","#ffd23f"],["#d8443a","#fff1d0"],["#e39a2e","#2a7fb8"]],g=(p,v,b,M,y,_)=>{u.cyl("kamen",f,p,v-6,b,M*.72,M*.72,6.2,12);let m=lu(M,y);for(let T=0;T<12;T++){let A=new or(m.map(w=>new it(w[0],w[1])),2,T/12*Math.PI*2,Math.PI/6);u.add("kamen",A,_[T%2],p,v,b)}for(let T=0;T<6;T++){let A=T/6*Math.PI*2;u.add("kamen",new je(M*.2,6,5),_[1],p+Math.cos(A)*M,v+y*.28,b+Math.sin(A)*M)}ns(u,p,v+y,b,.6)};g(2,60,0,3,7.5,S[0]),g(-6,34,-7.5,3.5,9,S[1]),g(-6,34,7.5,3.5,9,S[2]),g(10,34,-7.5,3.5,9,S[3]),g(10,34,7.5,3.5,9,S[4]),u.cyl("kamen",d,-19,0,0,6.4,6,34,8),u.cyl("kamen",f,-19,33.6,0,6.8,6.8,1.2,16),u.cyl("kamen",d,-19,34.8,0,5,5,8,8);for(let p=0;p<8;p++){let v=p/8*Math.PI*2;u.box("svet","#ffc06a",-19+Math.cos(v)*4.9,36,Math.sin(v)*4.9,.4,4.6,1.7,-v)}u.lat("zoloto","#ffc24d",-19,42.8,0,lu(6,13),24),ns(u,-19,55.6,0,.9);for(let p of[-1,1])g(18,24,p*7,2.4,6,S[p>0?1:2])}),o(1219,-118,-.209,2,0,36,27,36),o(1219,-118,-.209,2,0,22,22,50),o(1219,-118,-.209,2,0,8,8,76),o(1219,-118,-.209,-19,0,14,14,64)}return r(-153,-282,-0,a=>{let c="#4fa3a5",h="#fff3e0";a.cyl("kamen",c,0,14,0,8,8,12,8),a.cyl("kamen",h,0,26,0,8.8,8.8,1.2,8),a.cyl("kamen",c,0,27,0,6,6,9,8);for(let u=0;u<8;u++){let d=u/8*Math.PI*2;a.box("svet","#ffb45e",Math.cos(d)*5.8,29,Math.sin(d)*5.8,.5,4.6,1.5,-d),a.kol("kamen",h,Math.cos(d+.39)*6.1,27,Math.sin(d+.39)*6.1,.4,9,6)}a.cyl("kamen",h,0,36,0,6.8,6.8,1,16),a.lat("kamen","#5b6d70",0,37,0,ws(5,3.4,8),16),a.cyl("kamen",h,0,40,0,1.8,1.8,3,8),a.add("zoloto",new Ii(1.7,1),"#ffc24d",0,44.6,0)}),l(-153,-282,10,30),l(-153,-282,7.5,50),r(1716,-1836,-1.125,u=>{let d="#6d7d8b",f="#93a1ab",x="#a3794c",S="#2c3036",g=(y,_,m,T)=>{let A=new nn,w=14;for(let R=0;R<=w;R++){let P=R/w;A[R?"lineTo":"moveTo"](y+(_-y)*P,p(y+(_-y)*P)*m)}for(let R=w;R>=0;R--){let P=R/w;A.lineTo(y+(_-y)*P,-p(y+(_-y)*P)*m)}return A},p=y=>y>10?Math.max(.02,1-Math.pow((y-10)/52,1.9)):y<-25?Math.max(.12,1-Math.pow((-25-y)/38,2.4)*.88):1,v=(y,_,m,T,A,w,R)=>{let P=new fn(g(m,T,A),{depth:R,bevelEnabled:!1});P.rotateX(-Math.PI/2),u.add(y,P,_,0,w,0)};v("kamen",d,-62,62,8.4,-1,6.4),v("most","#b3372c",-62,62,8.52,-.2,.9),v("most",x,-62,62,8.1,5.4,.16),v("kamen",d,-8,62,8.4,5.4,2.5),v("most",x,-8,62,8.1,7.9,.16),u.box("kamen",f,-12,5.5,0,62,2.7,8.4),u.box("kamen",f,26,8,0,16,3,9),u.box("kamen",f,30,11,0,8,2.8,11),u.box("kamen","#b9c3c9",30,13.8,0,9,.4,13),u.cyl("kamen",f,34,11,0,2.6,2.6,4.6,14),u.box("kamen",f,-40,5.5,0,12,3.2,7),u.box("kamen","#b9c3c9",-40,8.7,0,8,.4,11);for(let y of[16,2,-12]){u.cyl("kamen",f,y,8,0,2.5,2.3,17,20),u.cyl("kamen","#b9c3c9",y,21.4,0,2.6,2.6,.5,20),u.cyl("most",S,y,25,0,2.4,2.4,2.2,20),u.cyl("kamen",d,y,8,0,3.2,3,2.6,20);for(let _ of[-1,1])u.cyl("kamen",f,y+7,8,_*3.2,.55,.55,4,10),u.add("kamen",new je(1.1,10,8),f,y+7.3,12.3,_*3.2)}for(let[y,_]of[[24,43],[-31,40]])u.cyl("kamen",f,y,8,0,.6,.28,_-8,10),u.box("kamen",f,y,_*.62,0,.35,.35,14),u.box("kamen",f,y,_*.8,0,.3,.3,9),u.cyl("kamen",f,y,_*.55,0,1.5,1.7,1.6,12);let b=(y,_,m,T)=>{u.cyl("kamen",d,y,_,m,1.7,1.5,1.4,14),u.box("kamen",d,y,_+1,m,2.4,2.2,3,T);let A=new Oe(.2,.34,8.4,10);A.rotateZ(-Math.PI/2),A.translate(4.6,0,0),u.add("kamen",A,"#7f8a93",y,_+2.2,m,T,0,.12)};b(45,8,0,0),b(-52,5.5,0,Math.PI);for(let y of[-1,1]){for(let[_,m]of[[36,8],[20,8],[4,8],[-20,5.5],[-34,5.5]])b(_,m,y*6.4,y>0?-.75:.75);for(let _ of[10,-2,-16]){u.add("kamen",new je(1,12,8),"#f2f2ee",_,11.6,y*6.2,0,0,0,[4.1,.95,1.15]);for(let m of[-2.6,2.6])u.box("kamen",d,_+m,8,y*7,.25,5.4,.25)}for(let _=-50;_<46;_+=5.5){let m=p(_)*8.4;u.box("svet","#ffc777",_,3.4,y*(m+.02),.75,.75,.25)}for(let _=22;_<32;_+=2.5)u.box("svet","#ffc777",_,12,y*5.5,1.3,1.1,.25)}let M=(y,_,m,T,A)=>{let w=Math.hypot(m-y,T-_);u.box("kamen","#69737b",(y+m)/2,(_+T)/2,0,w,.1,.1,0,0,Math.atan2(T-_,m-y));for(let R=1;R<A;R++){let P=R/A;u.add("svet",new co(.5),"#ffd590",y+(m-y)*P,_+(T-_)*P,0)}};M(61,9,24,42.5,16),M(24,42.5,-31,39.5,18),M(-31,39.5,-61,7,14),u.cyl("kamen",f,-61,6,0,.15,.12,7,8),u.box("kamen","#ffffff",-63.6,10,0,5,3,.12);for(let y of[-.54,.54])u.box("kamen","#1d57b8",-63.6,11.3,0,5.6,.5,.2,0,0,y);u.box("zoloto","#ffcf6a",54,5.7,3.2,3,.8,.3,.3)},.2),o(1716,-1836,-1.125,0,0,120,17,10),o(1716,-1836,-1.125,2,0,40,8,27),l(1716+24*.431,-1836+24*.902,1.5,43),l(1716-31*.431,-1836-31*.902,1.5,40),r(-268,290,2.6,c=>{let h="#5f9c82",u="#86bfa2",d=(g,p,v,b,M,y,_=0,m=0,T=h)=>c.add("kamen",new je(1,14,10),T,g,p,v,m,0,_,[b,M,y]),f=(g,p,v,b,M,y,_,m,T=h)=>{let A=is(b-g,M-p,y-v),w=A.length(),R=new Oe(m,_,w,8);R.translate(0,w/2,0),R.applyQuaternion(new en().setFromUnitVectors(is(0,1,0),A.normalize())),c.add("kamen",R,T,g,p,v)},x=new nn;x.moveTo(-8.4,0),x.lineTo(-7.2,1.1),x.lineTo(-4.4,2.1),x.lineTo(-1.4,3.3),x.lineTo(1.6,4.5),x.lineTo(4.1,5.1),x.lineTo(5.2,4.7),x.lineTo(4.7,3.4),x.lineTo(4.9,1.6),x.lineTo(5.7,0),x.closePath();let S=new fn(x,{depth:3,bevelEnabled:!0,bevelSize:.55,bevelThickness:.9,bevelSegments:2});S.translate(0,0,-1.5),c.add("kamen",S,"#7d7a78"),d(.5,8.1,0,2.25,1.12,1,.62),d(-1,7.1,0,1.25,1.25,1.05,.3),d(2.1,9.2,0,1.1,1.25,.92,.3),f(2.3,9.5,0,3.7,12,0,.85,.5),d(4.25,12.15,0,1.15,.45,.4,-.55),d(3.55,12.75,.2,.12,.4,.12),d(3.55,12.75,-.2,.12,.4,.12);for(let g=0;g<5;g++)d(1.9+g*.38,10.5+g*.52,0,.42,.5,.2,.9,0,"#477a64");for(let g of[-.62,.62])f(-1.3,7,g,-.5,5.4,g*1.1,.62,.36),f(-.5,5.4,g*1.1,-1.7,4.1,g*1.1,.34,.2),f(-1.7,4.1,g*1.1,-1.3,3.1,g*1.1,.22,.26);f(2.6,8.7,.6,4.5,8.9,.75,.45,.28),f(4.5,8.9,.75,4.3,7.2,.75,.25,.2),f(2.6,8.7,-.6,4.7,9.8,-.75,.45,.28),f(4.7,9.8,-.75,5.1,8.2,-.75,.25,.2),f(-2,7.6,0,-3.2,6.9,0,.4,.5,"#477a64"),f(-3.2,6.9,0,-3.5,3.2,0,.5,.22,"#477a64"),f(.6,9.2,0,.35,11.7,0,.78,.72,u),d(.35,11.7,0,.75,.6,.95,0,0,u),d(.45,13,0,.5,.62,.5,0,0,u);for(let g=0;g<7;g++)d(.45+Math.cos(g/7*6.28)*.46,13.45,Math.sin(g/7*6.28)*.46,.2,.22,.2,0,0,u);f(.4,11.8,-.8,3.1,12.4,-1.9,.32,.2,u),d(3.35,12.45,-2,.35,.15,.25,0,0,u),f(.4,11.7,.8,1.9,10.6,.55,.3,.2,u);for(let g of[-1,1])f(.6,9.3,g*.7,1.7,8,g*1.2,.42,.3,u),f(1.7,8,g*1.2,1.1,6.5,g*1.25,.28,.22,u);c.add("kamen",new nr(1.35,4,10),"#477a64",-.95,9.9,0,0,0,-.62,[1,1,.95])}).scale.setScalar(1.9),r(-268,290,2.6,c=>{c.cyl("kamen","#8d8478",0,0,0,17,17,.5,40);for(let h=0;h<28;h++){let u=h/28*6.2832;c.cyl("kamen","#3b3a44",Math.cos(u)*15.6,.5,Math.sin(u)*15.6,.22,.16,1.7,6)}c.add("kamen",new Xn(15.6,.12,5,56),"#3b3a44",0,1.9,0,0,Math.PI/2);for(let h=0;h<4;h++){let u=h*1.5708+.785,d=Math.cos(u)*15.6,f=Math.sin(u)*15.6;c.cyl("kamen","#3b3a44",d,.5,f,.3,.2,6,8),c.add("svet",new je(.75,10,8),"#ffcf8a",d,7,f)}}),l(-268,290,13,14),l(-268,290,7,33),n}function op(i,t,e,n){let r=[],o=(b,M,y,_,m)=>(T,A)=>[y+T*Math.cos(m)+A*Math.sin(m),_-T*Math.sin(m)+A*Math.cos(m)];function l(b,M,y,_,m={}){let T=M[0]-b[0],A=M[1]-b[1],w=Math.hypot(T,A),R=Math.atan2(-A,T),P=new Ue,I=new qn,L=(b[0]+M[0])/2,N=(b[1]+M[1])/2,k=m.h||8,B=m.c||"#7d8a96",X=o(0,0,L,N,R);P.position.set(L,0,N),P.rotation.y=R;let G=W=>3.2+(k-3.2)*Math.pow(Math.max(0,1-Math.pow(2*W/w,2)),.8),q=m.raz||0,st=_,at=[];if(q){let W=(w-q)/2/st;for(let K=0;K<st;K++)at.push([-w/2+K*W,-w/2+(K+1)*W]),at.push([q/2+K*W,q/2+(K+1)*W])}else for(let W=0;W<st;W++)at.push([-w/2+W*w/st,-w/2+(W+1)*w/st]);for(let[W,K]of at){let ot=new nn,dt=8;ot.moveTo(W,G(W));for(let ht=1;ht<=dt;ht++){let jt=W+(K-W)*ht/dt;ot.lineTo(jt,G(jt))}for(let ht=dt;ht>=0;ht--){let jt=ht/dt,Ut=W+(K-W)*jt,Jt=Math.sin(jt*Math.PI),Qt=Math.min(G(W),G(K))-3.4;ot.lineTo(Ut,Qt+(G(Ut)-1.3-Qt)*Math.pow(Jt,.6))}for(let ht of[-y/2,y/2-1.4,-.7]){let jt=new fn(ot,{depth:1.4,bevelEnabled:!1});I.add("most",jt,B,0,0,ht)}let lt=6;for(let ht=0;ht<lt;ht++){let jt=W+(K-W)*(ht+.5)/lt,Ut=W+(K-W)*ht/lt,Jt=W+(K-W)*(ht+1)/lt,Qt=Math.atan2(G(Jt)-G(Ut),Jt-Ut);I.box("most","#43464f",jt,(G(Ut)+G(Jt))/2-.9,0,(Jt-Ut)/Math.cos(Qt)+.1,1,y,0,0,Qt);for(let rt of[-1,1])I.box("most","#3c5a57",jt,(G(Ut)+G(Jt))/2+.1,rt*(y/2-.3),Jt-Ut+.1,1,.3,0,0,Qt)}for(let ht of[W,K])Math.abs(ht)<w/2-3&&!(q&&Math.abs(Math.abs(ht)-q/2)<1)&&(I.box("most","#a98f86",ht,-2,0,5,Math.min(G(ht)-1.2,8)+1.4,y+4),I.cyl("most","#a98f86",ht,-2,y/2+2,2.5,2.5,6,10),I.cyl("most","#a98f86",ht,-2,-y/2-2,2.5,2.5,6,10));for(let ht=W+6;ht<K;ht+=13)for(let jt of[-1,1]){let[Ut,Jt]=X(ht,jt*(y/2-.8));I.box("most","#2f3a40",ht,G(ht),jt*(y/2-.8),.22,6,.22),r.push(Ut,G(ht)+6.3,Jt)}if(m.girl)for(let ht=0;ht<=1;ht+=.045)for(let jt of[-1,1]){let Ut=W+(K-W)*ht,Jt=Math.min(G(W),G(K))-3.4,[Qt,rt]=X(Ut,jt*(y/2+.2));P.userData.gir=P.userData.gir||[],P.userData.gir.push(Qt,Jt+(G(Ut)-1.3-Jt)*Math.pow(Math.sin(ht*Math.PI),.6),rt)}}let Bt=q?[[-w/2,-q/2],[q/2,w/2]]:[[-w/2,w/2]];for(let[W,K]of Bt){let ot=Math.ceil((K-W)/25);for(let dt=0;dt<ot;dt++){let lt=W+(K-W)*dt/ot,ht=W+(K-W)*(dt+1)/ot,jt=(lt+ht)/2,[Ut,Jt]=X(jt,0);e.push({x:Ut,z:Jt,ry:R,w:(ht-lt)/2+.5,d:y/2+.5,y0:G(jt)-2.6,y1:G(jt)+1.4})}}if(q)for(let W of[-1,1]){let K=W*(q/2+5),ot=G(K);I.box("most","#b59c92",K,-2,0,12,ot+.6,y+7);for(let ht of[-1,1])I.box("most","#d9c3b0",K,ot-1.4,ht*(y/2+1.5),8,5,5),I.box("most","#56726c",K,ot+3.6,ht*(y/2+1.5),9,1,6),I.box("svet","#ffb45e",K,ot+.4,ht*(y/2+4.05),3,1.8,.2);let[dt,lt]=X(K,0);e.push({x:dt,z:lt,ry:R,w:7,d:y/2+5,y0:-5,y1:ot+1.4});for(let ht of[-1,1]){let[jt,Ut]=X(K,ht*(y/2+1.5));e.push({x:jt,z:Ut,ry:R,w:5,d:3.5,y0:0,y1:ot+5})}}else for(let[W]of at)if(W>-w/2+3){let[K,ot]=X(W,0);e.push({x:K,z:ot,ry:R,w:3,d:y/2+4,y0:-5,y1:G(W)-1})}return I.mesh(t,P),i.add(P),{g:P,P:X,yt:G,Ln:w,ry:R,cx:L,cz:N}}let a=l([-19,-338],[136,-143],28,2,{h:9.5,raz:62,c:"#6f8794",girl:1}),c=[],h=(b,M,y)=>{let _=y/2-1;for(let m of[-1,1]){let T=new Ue,A=new qn;T.position.set(m*y/2,b.yt(y/2)-.6,0);let w=R=>-m*R;for(let R=0;R<10;R++){let P=(R+.5)*_/10,I=3.4-2.2*(P/_);A.box("most","#3f434d",w(P),-.4,0,_/10+.02,.8,M),A.box("most","#7d95a2",w(P),-I-.2,0,.6,I,M-1);for(let L of[-M/2+.7,-M/6,M/6,M/2-.7])A.box("most","#7d95a2",w(P),-I-.2,L,_/10+.02,I,1);for(let L of[-1,1])A.box("most","#3c5a57",w(P),.4,L*(M/2-.3),_/10,1,.3)}for(let R=1;R<_;R+=1.5)for(let P of[-M/2-.1,M/2+.1])A.box("svet","#ffc266",w(R),-3.4+2.2*(R/_)-.3,P,.5,.35,.35);for(let R=0;R<5;R++)for(let P of[-1,1])A.box("most","#2f3a40",w(4+R*6),.4,P*(M/2-.8),.22,5.6,.22),A.box("svet","#ffd08a",w(4+R*6),6,P*(M/2-.8),.9,.7,.9);for(let R=-M/2+1;R<M/2;R+=1.6)A.box("svet","#ff5a4a",w(_-.1),-.6,R,.25,.3,.5);A.mesh(t,T),T.traverse(R=>{R.castShadow=!1}),b.g.add(T),c.push({dv:b,L:_,rz:y,piv:T,s:m,box:[0,1,2,3,4].map(R=>{let P={x:0,z:0,ry:b.ry,w:4,d:M/2+1,y0:0,y1:0};return e.push(P),P})})}};h(a,28,62),a.ugol=-1,a.set=b=>{if(!(Math.abs(b-a.ugol)<1e-4)){a.ugol=b;for(let M of c)M.piv.rotation.z=-M.s*b,M.box.forEach((y,_)=>{let m=3+_*M.L/5,T=M.rz/2-Math.cos(b)*m,A=M.dv.yt(M.rz/2)+Math.sin(b)*m,[w,R]=M.dv.P(M.s*T,0);y.x=w,y.z=R,y.w=3.2*Math.cos(b)+1.6,y.y0=A-3*Math.sin(b)-2.6,y.y1=A+3*Math.sin(b)+1.4})}};let u=55775,d=111400,f=(b,M)=>[(M-30.307)*u,-(b-59.939)*d];h(l(f(59.9335,30.2908),f(59.9361,30.2884),30,3,{h:9,c:"#7c8b98",girl:1,raz:50}),30,50),h(l(f(59.9465,30.3295),f(59.951,30.3256),24,4,{h:10,c:"#5d6f86",girl:1,raz:54}),24,54),l(f(59.9473,30.3034),f(59.9452,30.3031),26,5,{h:7.5,c:"#8a4a40"}),l(f(59.9481,30.2845),f(59.9497,30.2868),28,6,{h:8,c:"#7c8b98"}),h(l(f(59.9501,30.3491),f(59.9535,30.35),30,3,{h:9,c:"#7c8b98",raz:50}),30,50),a.ugol=-1;let x=[[f(59.9421,30.3066),f(59.9403,30.3095)],[f(59.9335,30.2908),f(59.9361,30.2884)],[f(59.9465,30.3295),f(59.951,30.3256)],[f(59.9473,30.3034),f(59.9452,30.3031)],[f(59.9481,30.2845),f(59.9497,30.2868)],[f(59.9501,30.3491),f(59.9535,30.35)]],S=(b,[M,y])=>{let _=y[0]-M[0],m=y[1]-M[1],T=Math.max(0,Math.min(1,((b[0]-M[0])*_+(b[1]-M[1])*m)/(_*_+m*m)));return Math.hypot(b[0]-M[0]-_*T,b[1]-M[1]-m*T)},g=new qn,p=new Ue;for(let b of n.roads){if(!b[1])continue;let M=Ze(b[2]);for(let y=1;y<M.length;y++){let _=M[y-1],m=M[y],T=Math.hypot(m[0]-_[0],m[1]-_[1]),A=[(_[0]+m[0])/2,(_[1]+m[1])/2];if(T<4||x.some(L=>S(A,L)<42))continue;let w=Math.atan2(_[1]-m[1],m[0]-_[0]),R=b[0]+3,P=Math.hypot(...A)<2e3;g.box("most","#4a4c55",A[0],2.7,A[1],T+2,.6,R,w);let I=[-(m[1]-_[1])/T*R/2,(m[0]-_[0])/T*R/2];for(let L of[-1,1])if(g.box("most","#b59c92",A[0]+I[0]*L,2.2,A[1]+I[1]*L,T+2,2.1,.5,w),P&&T<90)for(let N of[-.42,.42]){let k=A[0]+I[0]*L+(m[0]-_[0])*N,B=A[1]+I[1]*L+(m[1]-_[1])*N;g.box("most","#2f3a40",k,4,B,.3,3.4,.3),r.push(k,7.6,B)}e.push({x:A[0],z:A[1],ry:w,w:T/2+1,d:R/2+.5,y0:1.6,y1:4.6})}}g.mesh(t,p),i.add(p);let v=[];return i.traverse(b=>b.userData.gir&&v.push(...b.userData.gir)),{dv:a,lamp:r,gir:v}}var Wo,is,qn,sp,ns,ws,lu,cu=ze(()=>{sn();ep();Ui();Ts();ip();Wo=i=>new Ft(i),is=(i,t,e)=>new z(i,t,e),qn=class{constructor(){this.k={}}add(t,e,n,s=0,r=0,o=0,l=0,a=0,c=0,h=1){if(e=e.clone(),!e.index){let S=e.attributes.position.count;e.setIndex([...Array(S).keys()])}e.deleteAttribute("uv");let u=new me().compose(is(s,r,o),new en().setFromEuler(new cn(a,l,c,"YXZ")),Array.isArray(h)?is(...h):is(h,h,h));e.applyMatrix4(u);let d=e.attributes.position.count,f=new Float32Array(d*3),x=Wo(n);for(let S=0;S<d;S++)f.set([x.r,x.g,x.b],S*3);return e.setAttribute("color",new He(f,3)),(this.k[t]=this.k[t]||[]).push(e),this}box(t,e,n,s,r,o,l,a,c=0,h=0,u=0){return this.add(t,new Sn(o,l,a),e,n,s+l/2,r,c,h,u)}cyl(t,e,n,s,r,o,l,a,c=24){return this.add(t,new Oe(l,o,a,c),e,n,s+a/2,r)}lat(t,e,n,s,r,o,l=32){return this.add(t,new or(o.map(a=>new it(a[0],a[1])),l),e,n,s,r)}kol(t,e,n,s,r,o,l,a=10){return this.cyl(t,e,n,s,r,o,o*.86,l,a),this.box(t,e,n,s+l-.5,r,o*2.5,.7,o*2.5),this.box(t,e,n,s,r,o*2.5,.5,o*2.5)}front(t,e,n,s,r,o,l,a,c=0){let h=new nn([new it(-o/2,0),new it(o/2,0),new it(0,l)]),u=new fn(h,{depth:a,bevelEnabled:!1});return u.translate(0,0,-a/2),this.add(t,u,e,n,s,r,c)}mesh(t,e){for(let n in this.k){let s=new oe(tp(this.k[n]),t[n]);s.castShadow=s.receiveShadow=!0,e.add(s)}return this.k={},e}},sp="varying vec3 vNw;";ns=(i,t,e,n,s=1)=>{i.box("zoloto","#ffd070",t,e,n,.45*s,5*s,.45*s),i.box("zoloto","#ffd070",t,e+3*s,n,2.6*s,.45*s,.45*s)},ws=(i,t,e=12)=>[...Array(e+1)].map((n,s)=>{let r=s/e*Math.PI/2;return[Math.max(.01,i*Math.cos(r)),t*Math.sin(r)]}),lu=(i,t)=>[[.82,0],[1,.14],[1.06,.28],[.98,.42],[.74,.56],[.44,.68],[.2,.8],[.07,.92],[.01,1]].map(e=>[e[0]*i,e[1]*t])});function hu(i,t,e,n="",s=q_,r){let o=new _o;o.index=i.index;for(let c in i.attributes)o.setAttribute(c,i.attributes[c]);o.instanceCount=s;let l=new Ee({uniforms:{...se,uVid:{value:t},uDl:{value:e},uN:{value:s},uShA:{value:new Ft},uShB:{value:new Ft},uDv:{value:0}},vertexShader:`uniform float uT,uDl,uN,uDv;varying vec3 vP,vN,vW;varying float vH;${n}
 void main(){vH=float(gl_InstanceID)/(uN-1.);vP=position;vec3 p=position,n=normal;IZGIB
 vec3 c=n*vH*uDl;c.y-=vH*vH*uDl*.45;c.z+=vH*vH*uDl*(.35+.25*sin(uT*7.+position.y*5.+position.x*3.));vec4 w=modelMatrix*vec4(p+c,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*n);gl_Position=projectionMatrix*viewMatrix*w;}`.replace("IZGIB",n?"izgib(p,n);":""),fragmentShader:Qi+Ki+X_+`uniform float uDl;uniform vec3 uSolC,uNebo,uZem;varying vec3 vP,vN,vW;varying float vH;
 void main(){vec3 q=vP*74.;vec3 c=floor(q),f=fract(q)-.5;float h=h31(c+7.);if(vH>0.){if(h<vH*.92)discard;vec3 of=vec3(h31(c+1.3),h31(c+4.1),h31(c+9.7))-.5;if(length(f-of*.4)>.62*(1.-vH/h*.75))discard;}
 vec3 a=shkura(vP);vec3 n=normalize(vN),v=normalize(cameraPosition-vW);float ao=mix(.38,1.08,vH)*(.75+.4*h);
 float d=max(dot(n,uSol)*.75+.25,0.);vec3 L=mix(uZem,uNebo,n.y*.5+.5)+uSolC*d*.42;L+=vec3(1.,.52,.2)*uNoch*(.35+.55*max(0.,dot(n,normalize(vec3(.3,-.35,.2)))));
 float dn=1.-uNoch;L=mix(L,dot(L,vec3(.33))*vec3(1.28,.98,.72),dn*.75);L=L*(1.+.55*dn)+vec3(.62,.34,.13)*dn;vec3 r=a*L*ao;float rim=pow(1.-max(dot(n,v),0.),2.6);r+=rim*(.2+.8*vH)*mix(uSolC*.5+uNebo*.6,vec3(.55,.5,1.),uNoch*.6)*a*1.3;gl_FragColor=vec4(tuman(r,vW),1.);}`}),a=new oe(o,l);return a.frustumCulled=!1,a}function uu(i,t){let e=new Ue,n=ap(i.telo),s=ap(i.golova),r=hu(n,0,.085,"",t);e.add(r);let o=new Ue;o.position.set(0,1.24,-.16),o.add(hu(s,1,.062,"",t)),e.add(o);let l=(y,_={})=>Ke(new dn({color:y,roughness:.35,..._}),{key:"pr"+(_.metalness||0)}),a=Ke(new dn({color:"#ffc400",roughness:.38}),{key:"och",em:"totalEmissiveRadiance+=vec3(1.,.62,.0)*(.12+.28*uNoch);"}),c=y=>{let _=[[-.205,-.135],[.2,-.125],[.212,.128],[-.195,.142]],m=[[-.148,-.082],[.146,-.075],[.155,.078],[-.142,.09]],T=new nn(_.map(I=>new it(I[0]*y,I[1])));T.holes.push(new ms(m.map(I=>new it(I[0]*y,I[1]))));let A=new oe(new fn(T,{depth:.05,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2}),a);A.position.set(y*.222,.375,-.51),A.rotation.y=-y*.16,o.add(A);let w=new oe(new Cn(.33,.2),Ke(new dn({color:"#0a0d1e",roughness:.08,metalness:.3,side:Je}),{key:"linza"}));w.position.set(y*.222,.375,-.488),w.rotation.y=-y*.16,o.add(w);let R=new oe(new Cn(.045,.13),new Qn({color:"#cfe4ff",transparent:!0,opacity:.75,side:Je}));R.position.set(y*.222-.08,.39,-.502),R.rotation.set(0,-y*.16,.35),o.add(R);let P=new oe(new Sn(.035,.05,.5),a);P.position.set(y*.432,.4,-.24),P.rotation.y=y*.06,o.add(P)};c(1),c(-1);let h=new oe(new Sn(.1,.045,.05),a);h.position.set(0,.4,-.5),o.add(h);let u=new oe(new je(.05,12,8),l("#d9667a"));u.scale.set(1.15,.75,.8),u.position.set(0,.235,-.545),o.add(u);let d=[];for(let y of[-1,1])for(let _=0;_<3;_++)d.push(y*.12,.18-_*.02,-.5,y*.5,.25-_*.09,-.46);let f=new Se;f.setAttribute("position",new Xt(d,3)),o.add(new $r(f,new er({color:"#fff6e0",transparent:!0,opacity:.8})));let x=Ke(new dn({color:"#e23b5a",roughness:.9,side:Je}),{key:"sharf",col:"diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.85,.6),step(.5,fract(vW.x*0.+vSh*5.)));",vp:"varying float vSh;",v:"vSh=uv.x*3.;",fp:"varying float vSh;",em:"totalEmissiveRadiance+=diffuseColor.rgb*.18;"}),S=new oe(new Xn(.33,.085,10,28),x);S.rotation.x=Math.PI/2+.18,S.position.set(0,1.22,-.12),e.add(S);let g=Ke(new dn({color:"#e23b5a",roughness:.9,side:Je}),{key:"sharfv",col:"diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.85,.6),step(.5,fract(vSh*5.)));",vp:"varying float vSh;",v:"vSh=uv.x;{float a=uv.x;transformed.y+=sin(uT*8.-a*5.)*.13*a;transformed.z+=sin(uT*5.3-a*4.)*.16*a;}",fp:"varying float vSh;",em:"totalEmissiveRadiance+=diffuseColor.rgb*.18;"}),p=new Cn(1.15,.19,18,1);p.translate(.575,0,0);let v=new oe(p,g);v.position.set(.25,1.24,.12),v.rotation.set(0,-1.35,-.12),e.add(v);let b=new Oe(.075,.12,1.35,14,30,!1);b.translate(0,.675,0);let M=hu(b,2,.085,"void izgib(inout vec3 p,inout vec3 n){float s=p.y,a=1.9-s*1.55+sin(uT*2.2-s*2.5)*.28*s,b=sin(uT*1.7-s*1.8)*.55*s;vec3 c=vec3(0.);float ds=s/12.;vec3 t=vec3(0,1,0);for(int i=0;i<12;i++){float q=(float(i)+.5)*ds,A=1.9-q*1.55+sin(uT*2.2-q*2.5)*.28*q,B=sin(uT*1.7-q*1.8)*.55*q;t=vec3(sin(B)*sin(A+.3),cos(A),sin(A)*cos(B));c+=t*ds;}t=normalize(t);vec3 x=normalize(cross(vec3(0.,.3,1.),t)+vec3(.001,0,0)),z=cross(x,t);p=c+x*p.x+z*p.z;n=normalize(x*n.x+t*n.y+z*n.z);}",t);return M.position.set(.1,.2,.55),e.add(M),{G:e,gol:o,GT:n,GG:s}}function lp(i){let n="float vol(vec2 p){float e=.12+.88*smoothstep(.5,2.6,length(p*vec2(.8,1.1)));return e*(sin(p.y*2.1-uT*4.6)*.13+sin(p.x*1.7+p.y*.8-uT*3.1)*.085)+.05*e*p.x*p.x*.35;}",s="vKu=uv;{vec2 q=(modelK*vec4(position,1.)).xz;}",r=new Ue;i.colorSpace=un,i.anisotropy=8;let o=new Cn(5.4,3.6,54,36);o.rotateX(-Math.PI/2);let l="#include <beginnormal_vertex>",a=(p,v)=>{let b=Ke(new dn({roughness:.95,side:Je,...p}),{key:"kov"+v,vp:n,v:"transformed.y+=vol(position.xz);",em:"totalEmissiveRadiance+=diffuseColor.rgb*(.05+.30*uNoch);"}),M=b.onBeforeCompile;return b.onBeforeCompile=y=>{M(y),y.vertexShader=y.vertexShader.replace(l,l+`
{float e_=.05,h0=vol(position.xz);objectNormal=normalize(vec3(h0-vol(position.xz+vec2(e_,0.)),e_,h0-vol(position.xz+vec2(0.,e_))));}`)},b},c=new oe(o,a({map:i},0));r.add(c);let h=[],u=[];for(let p of[-1,1])for(let v=0;v<62;v++){let b=-1.77+v*3.54/61,M=.018,y=p*5.4/2,_=h.length/3,m=.24+.05*Math.sin(v*7.7);h.push(y,0,b-M,y,0,b+M,y+p*m,-.05,b+M*2.2+.02*Math.sin(v*5),y+p*m,-.05,b-M*1.2),u.push(_,_+1,_+2,_,_+2,_+3)}let d=new Se;d.setAttribute("position",new Xt(h,3)),d.setAttribute("normal",new Xt(h.map((p,v)=>v%3===1?1:0),3)),d.setIndex(u),r.add(new oe(d,a({color:"#ffc75a"},1)));let f=new Ue;f.position.set(2.05,.12,-1.15);let x=Ke(new dn({color:"#d9a441",metalness:.9,roughness:.35}),{key:"fon"}),S=(p,v,b,M)=>{let y=new oe(new Oe(p,v,b,6),x);y.position.y=M,f.add(y)};S(.17,.2,.07,.03),S(.05,.2,.16,.58),S(.2,.2,.04,.48);let g=new oe(new Oe(.13,.13,.38,6),Ke(new Qn({color:"#ffb04a"}),{key:"fonsv",col:"diffuseColor.rgb*=1.+1.7*uNoch;"}));return g.position.y=.26,f.add(g),r.add(f),r}var X_,q_,ap,cp=ze(()=>{sn();Ui();X_=`uniform float uVid;uniform vec3 uShA,uShB;
vec3 shkura(vec3 p){float n=fbm(p.xz*5.+p.y*3.);vec3 o=mix(vec3(.93,.36,.055),vec3(1.,.52,.12),n);float s;vec3 w=vec3(1.,.93,.82);float m=0.;
if(uVid<.5){s=sin(p.y*17.+n*3.2+abs(p.x)*4.);s*=smoothstep(-.45,.0,p.z)+.25;float sp=smoothstep(.13,.05,abs(p.x))*smoothstep(-.05,.2,p.z);o=mix(o,vec3(.42,.105,.015),max(smoothstep(.15,.6,s)*.85,sp*.8));m=smoothstep(.02,-.14,p.z+.55*abs(p.x)+.12*n+(p.y>1.2?.1:0.))*smoothstep(.2,.45,p.y);m=max(m,smoothstep(.27,.17,p.y+.05*n)*smoothstep(.0,-.2,p.z));}
else if(uVid<1.5){s=sin(p.z*20.+n*3.)*smoothstep(-.35,.1,p.z);float f=sin(p.x*26.)*smoothstep(.42,.6,p.y)*step(p.y,.78);float ck=sin(p.y*30.+abs(p.x)*9.)*smoothstep(.25,.4,abs(p.x))*smoothstep(.5,.4,p.y);o=mix(o,vec3(.42,.105,.015),smoothstep(.2,.7,max(s,max(f,ck)))*.8);m=smoothstep(.06,-.04,p.z+.30+.6*max(0.,p.y-.12)+.45*abs(abs(p.x)-.09))*step(p.y,.42);m=max(m,smoothstep(.12,.02,p.y)*smoothstep(-.1,-.25,p.z));
 float e=smoothstep(.17,.07,abs(abs(p.x)-.31+(p.y-.6)*-.1))*smoothstep(-.09,-.17,p.z+(p.y-.6)*.0)*step(.6,p.y);o=mix(o,vec3(.95,.55,.5),e);}
else{s=sin(p.y*15.+n*2.);o=mix(o,vec3(.42,.105,.015),smoothstep(.1,.5,s)*.85);m=smoothstep(1.22,1.32,p.y);}
o=mix(o,w,clamp(m,0.,1.));return o;}`,q_=18;ap=i=>{let t=new Se;return t.setAttribute("position",new Xt(i.p.map(e=>e/1e3),3)),t.setAttribute("normal",new Xt(i.n.map(e=>e/127),3)),t.setIndex(i.i),t}});var Xo,hp=ze(()=>{sn();Xo=class i extends oe{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=e.color!==void 0?new Ft(e.color):new Ft(8355711),r=e.textureWidth||512,o=e.textureHeight||512,l=e.clipBias||0,a=e.shader||i.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,h=new Dn,u=new z,d=new z,f=new z,x=new me,S=new z(0,0,-1),g=new De,p=new z,v=new z,b=new De,M=new me,y=new qe(r,o,{samples:c,type:Qe}),_=new Ee({name:a.name!==void 0?a.name:"unspecified",uniforms:ni.clone(a.uniforms),fragmentShader:a.fragmentShader,vertexShader:a.vertexShader});_.uniforms.tDiffuse.value=y.texture,_.uniforms.color.value=s,_.uniforms.textureMatrix.value=M,this.material=_,this.onBeforeRender=function(m,T,A){let w=this.getReflectionCamera(A);if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(A.matrixWorld),x.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(x),p.subVectors(d,f),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(d),x.extractRotation(A.matrixWorld),S.set(0,0,-1),S.applyMatrix4(x),S.add(f),v.subVectors(d,S),v.reflect(u).negate(),v.add(d),w.position.copy(p),w.up.set(0,1,0),w.up.applyMatrix4(x),w.up.reflect(u),w.lookAt(v),w.far=A.far,w.updateMatrixWorld(),w.projectionMatrix.copy(A.projectionMatrix),w.projectionMatrix.elements[8]*=-1,w.projectionMatrix.elements[12]*=-1,M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(w.projectionMatrix),M.multiply(w.matrixWorldInverse),M.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(w.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let P=w.projectionMatrix;w.isOrthographicCamera?(b.x=(Math.sign(g.x)+P.elements[8])/P.elements[0],b.y=(Math.sign(g.y)+P.elements[9])/P.elements[5],b.z=-A.far,b.w=1):(b.x=(Math.sign(g.x)+P.elements[8])/P.elements[0],b.y=(Math.sign(g.y)+P.elements[9])/P.elements[5],b.z=-1,b.w=(1+P.elements[10])/P.elements[14]),g.multiplyScalar(2/g.dot(b)),P.elements[2]=g.x,P.elements[6]=g.y,w.isOrthographicCamera?(P.elements[10]=g.z-l,P.elements[14]=g.w-1):(P.elements[10]=g.z+1-l,P.elements[14]=g.w),n.visible=!1;let I=m.getRenderTarget(),L=m.xr.enabled,N=m.shadowMap.autoUpdate;m.xr.enabled=!1,m.shadowMap.autoUpdate=!1,m.setRenderTarget(y),m.state.buffers.depth.setMask(!0),m.autoClear===!1&&m.clear(),m.render(T,w),m.xr.enabled=L,m.shadowMap.autoUpdate=N,m.setRenderTarget(I);let k=A.viewport;k!==void 0&&m.state.viewport(k),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return y},this.dispose=()=>{super.dispose(),y.dispose(),n.material.dispose()},this.getReflectionCamera=function(m){let T=this._reflectionCameras.get(m);return T===void 0&&(T=m.clone(),this._reflectionCameras.set(m,T)),T}}};Xo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`}});function fp(){let i=new oe(new je(6e3,48,32),new Ee({uniforms:se,side:pn,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}",fragmentShader:Y_}));return i.frustumCulled=!1,i.renderOrder=-10,i}function dp(i,t){let e={name:"Voda",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:"uniform mat4 textureMatrix;varying vec4 vU;varying vec3 vW;void main(){vU=textureMatrix*vec4(position,1.);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:Qi+Ki+`uniform sampler2D tDiffuse;uniform vec3 uSolC,uVodC,uNebo;uniform float uLed;varying vec4 vU;varying vec3 vW;
 float vl(vec2 p){float t=uT;return ns(p*.09+vec2(t*.16,t*.09))*1.6+ns(p*.31+vec2(-t*.34,t*.25))*.62+ns(p*.95+vec2(t*.7,-t*.55))*.24;}
 vec2 vor(vec2 p){vec2 i=floor(p),f=fract(p);float a=9.,b=9.,id=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y);vec2 o=vec2(h21(i+g),h21(i+g+41.));float d=length(g+o-f);if(d<a){b=a;a=d;id=h21(i+g+7.);}else if(d<b)b=d;}return vec2(b-a,id);}
 void main(){vec3 e=cameraPosition-vW;float L=length(e);e/=L;float far=1./(1.+L*L/90000.);vec2 p=vW.xz;float E=.25+L*.004;float h=vl(p);vec2 g=vec2(vl(p+vec2(E,0.))-h,vl(p+vec2(0.,E))-h)/E;g*=(1.-uLed*.9)*mix(.35,1.,far);
 vec3 n=normalize(vec3(-g.x*.42,1.,-g.y*.42));vec2 uv=vU.xy/vU.w;vec2 b=vec2(n.x,n.z)*.05*(.4+.6*far);
 float jj=h21(gl_FragCoord.xy)-.5;float st=(.010+.030*(1.-e.y))*(1.-uLed*.6);vec3 r=vec3(0.);float ws=0.;for(int i=0;i<TAPS;i++){float k=(float(i)+.5+jj*.9)/float(TAPS)*2.-1.;float w=1.-.55*abs(k);vec2 o=uv+b+vec2(sin(k*5.+h*6.)*.0025,k*st);r+=texture2D(tDiffuse,clamp(o,.002,.998)).rgb*w;ws+=w;}r/=ws;
 float cs=max(dot(e,n),0.);float F=.07+.93*pow(1.-cs,4.);F=clamp(F+.16*uNoch,0.,1.);vec3 c=mix(uVodC*(.8+.5*h*.4),r*mix(vec3(1.),vec3(.86,.93,1.1),.6),F);
 vec3 H=normalize(e+uSol);c+=uSolC*pow(max(dot(n,H),0.),220.)*1.6*(1.-uLed);c+=uNebo*.10*(h-1.2)*far*(1.-uLed);
 if(uLed>.01){vec2 q=p*.028+vec2(ns(p*.05),ns(p*.05+9.))*.7;vec2 v=vor(q);float aa=fwidth(v.x)+.006;float cr=smoothstep(.05+aa,.02,v.x);vec2 v2=vor(q*3.7+3.);float cr2=smoothstep(.03+aa*3.,.0,v2.x)*far;float sn=smoothstep(.30,.62,fbm(p*.035)+v.y*.35-.12);
  vec3 ice=mix(vec3(.30,.55,.68),vec3(.52,.74,.84),fbm(p*.2));ice=mix(ice,r,.18+.5*F);vec3 snow=vec3(.86,.92,1.)*(.86+.2*ns(p*.35));vec3 i=mix(ice,snow,sn);i=mix(i,vec3(.75,.88,.95),cr2*.45*(1.-sn));float pol=smoothstep(.60,.66,fbm(p*.006+4.));vec3 w=mix(vec3(.03,.13,.22),r,.25+.6*F);i=mix(i,w,max(cr*.85,pol*smoothstep(.12,.3,v.x*0.+v.y)));c=mix(c,i,uLed);}
 gl_FragColor=vec4(tuman(c,vW),1.);}`.replaceAll("TAPS",i.tap)},n=new Xo(new Cn(52e3,52e3),{textureWidth:i.otr,textureHeight:i.otr,clipBias:.02,multisample:i.ms,shader:e});n.rotation.x=-Math.PI/2;let s=n.material.uniforms;for(let l in se)s[l]=se[l];let r=n.onBeforeRender,o=0;return n.onBeforeRender=function(l,a,c){if(i.cherez&&o++%2)return;let h=t.map(u=>u.visible);t.forEach(u=>u.visible=!1),r.call(n,l,a,c),t.forEach((u,d)=>u.visible=h[d])},n}var Re,fu,Fi,up,Y_,pp=ze(()=>{sn();hp();Ui();Re=i=>new Ft(i),fu=(i,t,e)=>new z(i,t,e).normalize();Object.assign(se,{uSiy:{value:0},uRad:{value:0},uZv:{value:1},uObl:{value:Re("#fff")},uDisk:{value:1},uLed:{value:0},uVodC:{value:Re("#000")}});Fi={noch:{noch:1,okna:.42,sneg:0,flud:1,tum:[16e-5,.0011,26],tumC:Re("#20255c"),tumS:Re("#4a4c96"),sol:fu(.62,.36,-.7),solC:Re("#8fa6ff"),li:.75,nebo:Re("#060a2c"),gor:Re("#2b2a72"),obl:Re("#39408c"),zem:Re("#1a1730"),hs:Re("#4a58c0"),hz:Re("#2a1c3c"),hi:.75,zv:1,disk:1,led:0,vod:Re("#050a22"),eks:1.12,bl:.55,env:.7,most:1.08,sneg_:0},belaya:{noch:.42,okna:.2,sneg:0,flud:.42,tum:[2e-4,.0014,24],tumC:Re("#c79fb4"),tumS:Re("#ffb27a"),sol:fu(.55,.13,-.82),solC:Re("#ffb27c"),li:2.1,nebo:Re("#4b6fbe"),gor:Re("#efa99a"),obl:Re("#ffc3a8"),zem:Re("#6d5a78"),hs:Re("#93a4e6"),hz:Re("#7a5a70"),hi:1.25,zv:.05,disk:.9,led:0,vod:Re("#2b3f74"),eks:.92,bl:.28,env:.9,most:1.08,sneg_:0},zima:{noch:0,okna:.06,sneg:1,flud:0,tum:[13e-5,6e-4,30],tumC:Re("#b9d3ee"),tumS:Re("#fff0d2"),sol:fu(.66,.3,.52),solC:Re("#ffd49a"),li:4.1,nebo:Re("#2f7fd6"),gor:Re("#a9d0f2"),obl:Re("#ffffff"),zem:Re("#8d9cb8"),hs:Re("#a9cdfa"),hz:Re("#a6a9c0"),hi:.8,zv:0,disk:1.4,led:1,vod:Re("#1c4468"),eks:.84,bl:.16,env:.55,most:0,sneg_:1}},up=(i,t,e)=>{let n={};for(let s in i){let r=i[s],o=t[s];n[s]=typeof r=="number"?r+(o-r)*e:Array.isArray(r)?r.map((l,a)=>l+(o[a]-l)*e):r.isColor?r.clone().lerp(o,e):r.clone().lerp(o,e).normalize()}return n},Y_=Qi+Ki+`uniform vec3 uSolC,uNebo,uGor,uObl;uniform float uSiy,uRad,uZv,uDisk;varying vec3 vD;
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
gl_FragColor=vec4(c,1.);}`});function mp(i,t,e,n){let s=document.createElement("canvas");s.width=s.height=zn;let r=s.getContext("2d",{alpha:!1,willReadFrequently:!0}),o=m=>(m+As)*zn/(2*As);r.fillStyle="#000",r.fillRect(0,0,zn,zn),r.lineJoin="round";let l=(m,T,A)=>{let w=Math.min(255,Math.round(T*2));r.fillStyle=r.strokeStyle=`rgb(${w},${w},${w})`,r.beginPath();for(let R of m)R.forEach((P,I)=>I?r.lineTo(o(P[0]),o(P[1])):r.moveTo(o(P[0]),o(P[1]))),r.closePath();r.fill("evenodd"),A&&(r.lineWidth=A,r.stroke())};for(let m of i.land)l(m.map(Ze),4,0);let a=[];for(let m of i.b){let T=m[4].map(Ze);Math.abs(T[0][0])<As+100&&Math.abs(T[0][1])<As+100&&a.push([T,3+m[1]/10+m[2]/10*.62])}for(let m of t)m.p&&a.push([m.p,m.h+3]);for(let m of i.parts){let T=Ze(m[7]);Math.abs(T[0][0])<As+100&&Math.abs(T[0][1])<As+100&&a.push([[T],3+m[1]/10-(m[2]?m[3]/20:0)])}a.sort((m,T)=>m[1]-T[1]);for(let[m,T]of a)l(m,T,3.2);let c=r.getImageData(0,0,zn,zn).data,h=new Uint8Array(zn*zn);for(let m=0;m<zn*zn;m++)h[m]=c[m*4];s.width=1;let u=t.filter(m=>!m.p),d=2240,f=13440,x=m=>(m+f)*d/(2*f);s.width=s.height=d,r.fillStyle="#000",r.fillRect(0,0,d,d);let S=(m,T)=>{let A=Math.min(255,Math.ceil(T));r.fillStyle=`rgb(${A},${A},${A})`,r.beginPath(),m.forEach((w,R)=>R?r.lineTo(x(w[0]),x(w[1])):r.moveTo(x(w[0]),x(w[1]))),r.closePath(),r.fill()};for(let m of i.land)S(Ze(m[0]),4);for(let m of i.b){let T=Ze(m[4][0]);Math.max(Math.abs(T[0][0]),Math.abs(T[0][1]))>As-100&&S(T,(m.top||20)+1)}for(let m=0;m<n.n;m++){let T=n.A,A=m*6,w=T[A]/2,R=T[A+1]/2,P=T[A+2]/20+4,I=T[A+3]/20+4,L=T[A+5]/1e4,N=Math.cos(L),k=Math.sin(L);S([[P,I],[P,-I],[-P,-I],[-P,I]].map(([B,X])=>[w+N*B-k*X,R+k*B+N*X]),3+T[A+4]/10+1)}let g=r.getImageData(0,0,d,d).data,p=new Uint8Array(d*d);for(let m=0;m<d*d;m++)p[m]=g[m*4];s.width=1;let v=new Map;for(let m of u){let T=(m.r||Math.hypot(m.w,m.d)/2)+3;for(let A=Math.floor((m.x-T)/64);A<=Math.floor((m.x+T)/64);A++)for(let w=Math.floor((m.z-T)/64);w<=Math.floor((m.z+T)/64);w++){let R=A*1e3+w;v.has(R)||v.set(R,[]),v.get(R).push(m)}}let b=(m,T)=>{let A=x(m)|0,w=x(T)|0;return A<0||w<0||A>=d||w>=d?4:p[w*d+A]},M=(m,T)=>{let A=o(m)|0,w=o(T)|0,R=A<0||w<0||A>=zn||w>=zn?b(m,T):h[w*zn+A]/2;for(let P of v.get(Math.floor(m/64)*1e3+Math.floor(T/64))||[]){let I=m-P.x,L=T-P.z;if(P.r)P.h>R&&I*I+L*L<(P.r+1.6)**2&&(R=P.h);else if(P.h+3>R){let N=Math.cos(P.ry),k=Math.sin(P.ry);Math.abs(I*N-L*k)<P.w/2+1.6&&Math.abs(I*k+L*N)<P.d/2+1.6&&(R=P.h+3)}}return R},y=(m,T,A,w=1.7)=>{for(let R of e){if(T>R.y1+w||T<R.y0-w)continue;let P=m-R.x,I=A-R.z;if(Math.abs(P)+Math.abs(I)>90)continue;let L=Math.cos(R.ry),N=Math.sin(R.ry);if(Math.abs(P*L-I*N)<R.w+w&&Math.abs(P*N+I*L)<R.d+w)return R}return null},_={h:M,most:y,bit:(m,T,A)=>T<_.h(m,A)+1.7||!!y(m,T,A)};return _}var zn,As,du,qo,pu,Mc,gp=ze(()=>{Ts();zn=1800,As=1800;du=(i,t,e)=>Math.max(t,Math.min(e,i)),qo=i=>(i%=Math.PI*2,i>Math.PI?i-Math.PI*2:i<-Math.PI?i+Math.PI*2:i),pu=[[56,24,-240],[200,38,-560],[400,60,-1010],[430,80,-1230],[560,85,-1360],[720,60,-1180],[760,34,-760],[600,26,-520],[430,48,-230],[440,60,-60],[330,58,110],[140,62,60],[10,58,130],[-60,62,300],[-150,74,480],[-110,84,640],[40,80,640],[90,66,500],[-20,60,380],[-230,34,330],[-300,24,160],[-190,22,70]],Mc=class{constructor(t){this.tv=t,this.reset()}reset(){this.dom=[-60,34,-60,-3.42],Object.assign(this,{x:this.dom[0],y:this.dom[1],z:this.dom[2],yaw:this.dom[3],pit:0,kr:0,v:20,k:0,put:0,udar:0,zast:0}),this.vx=this.vy=this.vz=0}avto(){let t=pu[this.k],e=t[0]-this.x,n=t[2]-this.z,s=Math.hypot(e,n);return(s<32||s<75&&Math.abs(qo(Math.atan2(-e,-n)-this.yaw))>1.5)&&(this.k=(this.k+1)%pu.length),[du(-qo(Math.atan2(-e,-n)-this.yaw)*1.6,-1,1),du((t[1]-this.y)/Math.max(s,25)*2.6,-1,1)]}blizh(){let t=1e9;pu.forEach((e,n)=>{let s=e[0]-this.x,r=e[2]-this.z,o=Math.hypot(s,r),l=Math.abs(qo(Math.atan2(-s,-r)-this.yaw)),a=o+l*260;a<t&&o>50&&(t=a,this.k=n)})}visit(t,e){let[n,s,r,o]=this.dom;this.x=n,this.z=r,this.y=s+Math.sin(t*.5)*.6*e,this.yaw=o+Math.sin(t*.16)*.07*e,this.kr=Math.sin(t*.35)*.12*e,this.pit=0,this.v=20}shag(t,e,n,s){let r=Math.ceil(t/.03);for(let o=0;o<r;o++)this.sh(t/r,e,n,s)}sh(t,e,n,s){let r=this.tv,o=_=>1-Math.exp(-_*t);this.kr+=(e-this.kr)*o(3.2);let l=n*.72,a=Math.max(0,Math.abs(this.x)-10200)*Math.sign(this.x),c=Math.max(0,Math.abs(this.z)-10200)*Math.sign(this.z),h=Math.hypot(a,c);if(h>0){let _=qo(Math.atan2(a,c)-this.yaw);this.yaw+=_*o(.02*Math.min(60,h))}this.y>500&&(l=Math.min(l,(530-this.y)/60));let u=-Math.sin(this.yaw),d=-Math.cos(this.yaw),f=0;for(let _ of[8,16,26,38]){let m=r.h(this.x+u*_,this.z+d*_);m+3>this.y&&m-this.y<26&&(f=Math.max(f,(m+4-this.y)/_*1.25))}f&&(l=Math.max(l,Math.min(.95,f))),this.y<4.5&&l<0&&(l*=Math.max(0,(this.y-2.4)/2.1)),this.pit+=(l-this.pit)*o(2.8),this.yaw=qo(this.yaw-this.kr*.95*t);let x=du((this.y-50)/250,0,1),S=(this.tempo||(s?62+x*70:26+x*16))*(1-Math.abs(this.kr)*.12);this.v+=(S-this.v)*o(s?1.6:1.1);let g=Math.cos(this.pit)*this.v,p=u*g*t,v=d*g*t,b=Math.sin(this.pit)*this.v*t,M=0;if(!r.bit(this.x+p,this.y+b,this.z+v))this.x+=p,this.y+=b,this.z+=v;else{M=1,r.bit(this.x+p,this.y,this.z)?M=2:this.x+=p,r.bit(this.x,this.y,this.z+v)?M=M===2?3:2:this.z+=v,r.bit(this.x,this.y+b,this.z)||(this.y+=b);let _=m=>{let T=0;for(let A of[6,14,26])T+=r.bit(this.x-Math.sin(this.yaw+m)*A,this.y,this.z-Math.cos(this.yaw+m)*A)?1:0;return T};this.yaw+=(_(.7)<=_(-.7)?1:-1)*1.5*t,this.v+=(12-this.v)*o(3)}M?(this.udar=Math.min(1,this.udar+t*5),this.zast+=t):(this.udar*=Math.exp(-3*t),this.zast=Math.max(0,this.zast-t*2)),this.zast>.35&&!r.most(this.x,this.y+16*t,this.z)&&(this.y+=16*t);let y=r.h(this.x,this.z)+1.75;this.y<y&&y-this.y<8&&(this.y+=(y-this.y)*o(9)),this.y<2.3&&(this.y=2.3),this.put+=Math.hypot(p,v)}}});function xp(i,t){let e=[];for(let o=0;o<t*3;o++)e.push(Math.random());let n=new Se;n.setAttribute("position",new Xt(e,3));let s={...se,uSn:{value:0}},r=new Kn(n,new Ee({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:"uniform float uT,uPx,uSn;varying float vA;void main(){vec3 B=vec3(90.,60.,90.);vec3 q=position*B+vec3(sin(uT*.7+position.z*40.)*2.+uT*2.2,-uT*(3.5+3.*position.x),cos(uT*.6+position.x*40.)*2.);vec3 w=cameraPosition+mod(q-cameraPosition,B)-B*.5;vec4 v=viewMatrix*vec4(w,1.);gl_Position=projectionMatrix*v;float d=-v.z;gl_PointSize=clamp(.11*uPx/d,1.2,14.);vA=uSn*smoothstep(46.,20.,d)*smoothstep(1.,4.,d)*.85;}",fragmentShader:"varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(1.,1.,1.05),vA*smoothstep(1.,.2,d));}"}));return r.frustumCulled=!1,i.add(r),{m:r,u:s}}function vp(i,t,e){let n=[];for(let u=0;u<t.trees.length;u+=2)n.push([t.trees[u]/10,t.trees[u+1]/10]);{let u=(f,x)=>{let S=!1;for(let g=0,p=Mr.length-1;g<Mr.length;p=g++){let[v,b]=Mr[g],[M,y]=Mr[p];b>x!=y>x&&f<(M-v)*(x-b)/(y-b)+v&&(S=!S)}return S},d=[];for(let f=0;f<1600&&d.length<230;f++){let x=-130+Ye()*420,S=110+Ye()*350;u(x,S)&&e.h(x,S)<4.6&&d.every(g=>Math.hypot(g[0]-x,g[1]-S)>7.5)&&d.push([x,S])}n.push(...d)}let s=u=>{let d=new Ii(1,u),f=d.attributes.position;for(let S=0;S<f.count;S++){let g=f.getX(S),p=f.getY(S),v=f.getZ(S),b=.86+.2*Math.sin(g*5.1+p*3.3)*Math.cos(v*4.7+p*2);f.setXYZ(S,g*b,p*b,v*b)}d.computeVertexNormals();let x=new qn;return x.cyl("a","#4a3527",0,0,0,.28,.18,3.4,6),x.add("a",d,"#4f7a35",0,5.4,0,0,0,0,[2.5,2.7,2.5]),x.add("a",d,"#5f8a3a",1.2,4.5,.5,1,0,0,[1.6,1.6,1.6]),x.add("a",d,"#466e33",-1.1,4.9,-.6,2,0,0,[1.7,1.8,1.7]),x},r=Ke(new Li({vertexColors:!0}),{key:"der",vp:"varying float vY_;varying vec3 vL;",v:"vY_=position.y;vL=position;",fp:"varying float vY_;varying vec3 vL;",col:"float kr_=smoothstep(2.6,3.4,vY_);diffuseColor.rgb*=1.-kr_*.35*(1.-smoothstep(3.,8.,vY_));diffuseColor.rgb*=.8+.4*h31(floor(vL*4.));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.88,.94,1.),uSneg*kr_*(.6+.4*ns(vL.xz*3.+vL.y*2.)));",em:"totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.55,.22)*karta(vW.xz).r*uNoch*1.5*smoothstep(9.,2.,vY_);{vec3 q=vL*2.1,i=floor(q),f=fract(q)-.5;float h=h31(i);if(kr_>.5&&h>.8)totalEmissiveRadiance+=vec3(1.,.62,.25)*uNoch*smoothstep(.22,.05,length(f))*2.6;}"}),o=[2,0].map(u=>{let d=new Ue;return s(u).mesh({a:r},d),d.children[0].geometry}),l=new Map,a=new me,c=new en,h=new cn;return n.forEach(u=>{let d=.85+Ye()*.7;a.compose(new z(u[0],3,u[1]),c.setFromEuler(h.set(0,Ye()*6,0)),new z(d,d*(.9+Ye()*.3),d));let f=Math.floor(u[0]/400)+"_"+Math.floor(u[1]/400);l.has(f)||l.set(f,[]),l.get(f).push(a.clone())}),[...l].map(([u,d])=>{let[f,x]=u.split("_").map(Number),S=o.map(g=>{let p=new Ri(g,r,d.length);return d.forEach((v,b)=>p.setMatrixAt(b,v)),p.castShadow=!0,i.add(p),p});return{x:(f+.5)*400,z:(x+.5)*400,m:S}})}function mu(i,t){let e=new Ue,n=new qn,s=new nn;s.moveTo(-11,0),s.quadraticCurveTo(-3,-3.2,9,-1.2),s.quadraticCurveTo(13,.6,15,3.4),s.lineTo(8,2),s.lineTo(-8,2),s.lineTo(-12.5,4.2),s.closePath();for(let[c,h]of[[1,5],[0,3]]){let u=new fn(s,{depth:h,bevelEnabled:!0,bevelSize:.5,bevelThickness:1.2,bevelSegments:3});u.translate(0,1.6,-h/2),n.add("most",u,"#6a3c26")}n.box("zoloto","#ffc24d",0,3.5,0,21,.35,7.6);for(let[c,h]of[[-6,20],[1,24],[7.5,19]])n.cyl("most","#5b3a26",c,2,0,.3,.16,h,8);let r=new Oe(.18,.08,9,6);n.add("most",r,"#5b3a26",17,6.6,0,0,0,-1.15);for(let c=0;c<9;c++)for(let h of[-1,1])n.box("svet","#ffc066",-9+c*2.2,2.6,h*3.75,.7,.7,.2);n.mesh(i,e);let o=Ke(new dn({color:t,roughness:.75,side:Je}),{key:"parus",v:"transformed.z+=sin(uT*1.6+position.x*.4+position.y*.3)*.18;",em:"totalEmissiveRadiance+=diffuseColor.rgb*(.10+.5*uNoch);"}),l=new Ue;for(let[c,h,u]of[[-6,20,9],[1,24,11],[7.5,19,9]])for(let d=0;d<3;d++){let f=h*.27,x=u*(1-d*.2),S=new Cn(x,f,8,6),g=S.attributes.position;for(let v=0;v<g.count;v++){let b=g.getX(v)/x*2,M=g.getY(v)/f*2;g.setZ(v,2.1*(1-b*b*.8)*(1-M*M*.7)),g.setX(v,g.getX(v)*(1-.08*M))}S.computeVertexNormals();let p=new oe(S,o);p.rotation.y=Math.PI/2,p.position.set(c,4.8+f/2+d*(f+.35),0),l.add(p)}let a=new Se;return a.setAttribute("position",new Xt([9,19,0,9,6,0,20,9.5,0],3)),a.computeVertexNormals(),l.add(new oe(a,o)),e.add(l),e.userData.par=l,e}function _p(i,t){return[[[-560,330],[-330,210],[-160,90],[-60,-60],[20,-210]],[[120,-330],[330,-520],[560,-640],[820,-690],[1050,-660]],[[-60,-600],[90,-560],[240,-430],[430,-450],[700,-600]],[[-240,120],[-420,250],[-640,350],[-820,430]],[[250,-800],[120,-720],[-20,-760],[-160,-860]]].map((n,s)=>{let r=new Ue,o=new qn,l=new nn;l.moveTo(-8,0),l.lineTo(6,0),l.lineTo(9.5,2.2),l.lineTo(-8.6,2.2);let a=new fn(l,{depth:4.4,bevelEnabled:!1});a.translate(0,0,-2.2),o.add("kamen",a,s%2?"#e9edf4":"#27406e"),o.box("kamen","#fff6e6",-1,2.2,0,11,.4,4),o.box("svet","#ffbe6a",-1,2.7,0,10.4,1.3,3.5),o.box("kamen",s%2?"#c43b4c":"#f0f2f6",-1,4,0,11.6,.35,4.2);for(let c=0;c<5;c++)o.box("svet","#ff9a4a",-6+c*2.6,4.5,0,.3,.3,.3);return o.mesh(t,r),i.add(r),{g:r,c:new sr(n.map(c=>new z(c[0],.1,c[1]))),f:Ye(),v:5+s}})}var bc,yp=ze(()=>{Ts();sn();Ui();cu();bc=class{constructor(t,e,n){this.n=e,this.j=0;let s=new Se;this.P=new Float32Array(e*3),this.V=new Float32Array(e*3),this.C=new Float32Array(e*3),this.B=new Float32Array(e*2).fill(-1e4),this.a=[["position",this.P,3],["aV",this.V,3],["color",this.C,3],["aB",this.B,2]].map(([r,o,l])=>{let a=new He(o,l);return a.usage=Dh,s.setAttribute(r,a),a}),this.m=new Kn(s,new Ee({uniforms:{...se,uR:{value:n}},transparent:!0,depthWrite:!1,blending:Fn,vertexShader:"attribute vec3 aV,color;attribute vec2 aB;uniform float uT,uR,uPx;varying vec3 vC;varying float vA;void main(){float t=uT-aB.x,k=t/aB.y;vC=color;vA=(k<0.||k>1.)?0.:pow(1.-k,1.4)*(.7+.3*sin(uT*21.+aB.x*77.+position.x*9.));float e=(1.-exp(-t*1.5))/1.5;vec3 p=position+aV*e;p.y-=1.6*t*t*step(3.,length(aV));vec4 v=viewMatrix*vec4(p,1.);gl_Position=vA<=0.?vec4(9.,9.,9.,1.):projectionMatrix*v;gl_PointSize=clamp(uR*uPx/-v.z*(length(aV)>8.?2.6:1.),1.5,60.);}",fragmentShader:"varying vec3 vC;varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vC*(exp(-d*d*16.)*3.+exp(-d*d*4.)*.35)*vA*smoothstep(1.,.7,d),1.);}"})),this.m.frustumCulled=!1,t.add(this.m)}add(t,e,n,s,r,o,l,a,c){let h=this.j++%this.n,u=h*3;this.P.set([t,e,n],u),this.V.set([s,r,o],u),this.C.set([l.r,l.g,l.b],u),this.B.set([a,c],h*2),this.gr=1}upd(){this.gr&&(this.a.forEach(t=>t.needsUpdate=!0),this.gr=0)}}});var Oi,gu,Z_,Sc,Mp=ze(()=>{Oi="Kevin MacLeod",gu={lo:["\u041B\u043E\u0443-\u0444\u0430\u0439",[["lo1","summer sunset","AvapXia"],["lo2","resetting my sleep schedule","AvapXia"],["lo3","Streetlight Star","Joseph Sacco"],["lo4","Night Song","Joseph Sacco"],["lo5","Looking Sharp","Joseph Sacco"]]],dj:["\u0414\u0438\u0434\u0436\u0435\u0439\u0441\u043A\u0438\u0439 \u0441\u0435\u0442",[["dj1","Night City","ENDRUDARK"],["dj2","Dreams","ENDRUDARK"],["dj3","Dimension","Creo"],["dj4","Vanishing Horizon","Jason Shaw"],["dj5","Time Passing By","Jason Shaw"],["dj6","Voltaic",Oi]]],ha:["\u0425\u0430\u0443\u0441",[["ha1","jazz 54","Ratio"],["ha2","house in charge","Ratio"],["ha3","inside the desk","Ratio"],["ha4","Invisible","Camilla North x Jens East"],["ha5","Pulse Of Sunset","BFCMUSIC"]]],ja:["\u0414\u0436\u0430\u0437",[["ja1","Ahmad","William Ross Chernoff\u2019s Nomads"],["ja2","Aim to Stay","William Ross Chernoff\u2019s Nomads"],["ja3","Dances and Dames",Oi],["ja4","I Knew a Guy",Oi],["ja5","Garden Blossoms","Ignacio Tapia Carmagnani"],["ja6","Off to Osaka",Oi]]],kl:["\u041A\u043B\u0430\u0441\u0441\u0438\u043A\u0430",[["kl1","\u0413\u0438\u043C\u043D\u043E\u043F\u0435\u0434\u0438\u044F \u2116 1, \u0421\u0430\u0442\u0438",Oi],["kl2","\u0422\u0430\u043D\u0435\u0446 \u0444\u0435\u0438 \u0414\u0440\u0430\u0436\u0435, \u0427\u0430\u0439\u043A\u043E\u0432\u0441\u043A\u0438\u0439",Oi],["kl3","\u0412 \u043F\u0435\u0449\u0435\u0440\u0435 \u0433\u043E\u0440\u043D\u043E\u0433\u043E \u043A\u043E\u0440\u043E\u043B\u044F, \u0413\u0440\u0438\u0433",Oi],["kl4","\u041A\u0430\u043D\u043E\u043D, \u041F\u0430\u0445\u0435\u043B\u044C\u0431\u0435\u043B\u044C",Oi],["kl5","\u0413\u0438\u043C\u043D\u043E\u043F\u0435\u0434\u0438\u044F \u2116 3, \u0421\u0430\u0442\u0438",Oi]]],sl:["\u0421\u043B\u0443\u0447\u0430\u0439\u043D\u043E",null]};gu.sl[1]=Object.values(gu).flatMap(i=>i[1]||[]);Z_=i=>{i=[...i];for(let t=i.length-1;t>0;t--){let e=Math.random()*(t+1)|0;[i[t],i[e]]=[i[e],i[t]]}return i},Sc=class{constructor(){this.on=!0,this.n="lo",this.oh=[],this.A=[],this.naTrek=()=>{}}start(){let t=this.x||(this.x=new(window.AudioContext||window.webkitAudioContext));if(t.resume(),this.g)return;this.g=t.createGain(),this.g.gain.value=this.on?1:0,this.g.connect(t.destination);let e=t.sampleRate*3,n=t.createBuffer(1,e,t.sampleRate),s=n.getChannelData(0),r=0;for(let l=0;l<e;l++)r=r*.97+(Math.random()*2-1)*.03,s[l]=r*6;for(let l=0;l<4e3;l++)s[l]=s[l]*l/4e3+s[e-4e3+l]*(1-l/4e3);let o=t.createBufferSource();o.buffer=n,o.loop=!0,o.loopEnd=(e-4e3)/t.sampleRate,this.f=t.createBiquadFilter(),this.f.type="bandpass",this.f.Q.value=.6,this.w=t.createGain(),this.w.gain.value=0,o.connect(this.f).connect(this.w).connect(this.g),o.start();for(let l=0;l<2;l++){let a=new Audio;a.preload="auto",a.crossOrigin="anonymous";let c=t.createGain();c.gain.value=0,t.createMediaElementSource(a).connect(c).connect(this.g),a.addEventListener("ended",()=>{this.A[this.k]?.a===a&&this.dalshe()}),a.addEventListener("timeupdate",()=>{this.A[this.k]?.a===a&&a.duration&&a.duration-a.currentTime<4.5&&!a.konec&&(a.konec=1,this.dalshe())}),a.addEventListener("error",()=>{this.A[this.k]?.a===a&&(this.sboj=(this.sboj||0)+1)<4&&setTimeout(()=>this.dalshe(),800)}),a.addEventListener("playing",()=>this.sboj=0),this.A.push({a,g:c})}this.k=0,this.dalshe(1.2)}nastr(t){this.n=t,this.oh=[],this.g&&this.dalshe()}dalshe(t=3.5){if(!this.g)return;this.oh.length||(this.oh=Z_(gu[this.n][1]),this.t&&this.oh[0][0]===this.t[0]&&this.oh.push(this.oh.shift()));let e=this.t=this.oh.shift(),n=this.A[this.k],s=this.A[this.k=1-this.k],r=this.x.currentTime;this.ramp(n.g,0,t),clearTimeout(this.st),this.st=setTimeout(()=>{this.A[this.k]!==n&&n.a.pause()},t*1e3+80),s.a.konec=0,s.a.src="muz/"+e[0]+".mp3",s.g.gain.cancelScheduledValues(r),s.g.gain.setValueAtTime(0,r),this.ramp(s.g,.5,t),this.on&&!this.tih&&s.a.play().catch(()=>{}),this.naTrek(e)}ramp(t,e,n){let s=this.x.currentTime,r=t.gain.value;t.gain.cancelScheduledValues(s),t.gain.setValueAtTime(r,s),t.gain.linearRampToValueAtTime(e,s+n)}veter(t,e){if(!this.w)return;let n=this.x.currentTime;this.w.gain.setTargetAtTime(.03+t*.16,n,.3),this.f.frequency.setTargetAtTime(260+t*900+e*120,n,.3)}zvon(t=[0,4,7,11,14,19],e=1){if(!this.g||!this.on)return;let n=this.x;t.forEach((s,r)=>{for(let[o,l]of[[1,.13],[2.76,.035]]){let a=n.createOscillator(),c=n.createGain(),h=n.currentTime+r*.095;a.frequency.value=587.3*2**(s/12)*o,c.gain.setValueAtTime(0,h),c.gain.linearRampToValueAtTime(l*e,h+.012),c.gain.exponentialRampToValueAtTime(4e-4,h+2.2),a.connect(c).connect(this.g),a.start(h),a.stop(h+2.3)}})}buh(){if(!this.g||!this.on)return;let t=this.x,e=t.createOscillator(),n=t.createGain(),s=t.currentTime;e.frequency.setValueAtTime(110,s),e.frequency.exponentialRampToValueAtTime(34,s+.35),n.gain.setValueAtTime(.22,s),n.gain.exponentialRampToValueAtTime(.001,s+.6),e.connect(n).connect(this.g),e.start(),e.stop(s+.7)}myau(t=0){if(!this.g||!this.on)return;let e=this.x,n=[[.72,430,640,360,0,0],[.42,560,820,610,0,0],[1.15,380,600,290,14,.05],[.34,620,760,480,0,0],[.95,470,900,420,22,.08],[.6,360,470,520,9,.03]][t%6],[s,r,o,l,a,c]=n,h=e.currentTime+.02,u=e.createOscillator(),d=e.createOscillator(),f=e.createGain(),x=e.createGain(),S=(v,b)=>{v.setValueAtTime(r*b,h),v.linearRampToValueAtTime(o*b,h+s*.34),v.linearRampToValueAtTime(o*.93*b,h+s*.55),v.exponentialRampToValueAtTime(l*b,h+s)};u.type="sawtooth",d.type="triangle",S(u.frequency,1),S(d.frequency,1.004);let g=e.createGain();if(g.gain.value=.5,u.connect(f),d.connect(g).connect(f),a){let v=e.createOscillator(),b=e.createGain();v.frequency.value=6.5,b.gain.value=a,v.connect(b),b.connect(u.frequency),b.connect(d.frequency),v.start(h),v.stop(h+s)}if(c){let v=e.createBuffer(1,e.sampleRate*s|0,e.sampleRate),b=v.getChannelData(0);for(let _=0;_<b.length;_++)b[_]=Math.random()*2-1;let M=e.createBufferSource(),y=e.createGain();y.gain.value=c,M.buffer=v,M.connect(y).connect(f),M.start(h)}for(let[v,b,M]of[[5,1,[320,980,1050,420]],[7,.75,[1900,2300,1750,900]],[9,.32,[3100,3500,3200,2700]]]){let y=e.createBiquadFilter(),_=e.createGain();y.type="bandpass",y.Q.value=v,_.gain.value=b,y.frequency.setValueAtTime(M[0],h),y.frequency.linearRampToValueAtTime(M[1],h+s*.3),y.frequency.linearRampToValueAtTime(M[2],h+s*.6),y.frequency.linearRampToValueAtTime(M[3],h+s),f.connect(y).connect(_).connect(x)}x.gain.setValueAtTime(0,h),x.gain.linearRampToValueAtTime(.18,h+.06),x.gain.linearRampToValueAtTime(.62,h+s*.32),x.gain.linearRampToValueAtTime(.5,h+s*.62),x.gain.exponentialRampToValueAtTime(.002,h+s),x.connect(this.g);for(let v of[u,d])v.start(h),v.stop(h+s+.05);let p=this.A[this.k]?.g;p&&p.gain.value>.3&&(this.ramp(p,.22,.08),setTimeout(()=>{this.A[this.k]?.g===p&&this.ramp(p,.5,.7)},s*1e3))}tish(t){if(this.tih=t,!this.g)return;let e=this.A[this.k].a;t?(this.x.suspend(),this.A.forEach(n=>n.a.pause())):(this.x.resume(),this.on&&e.play().catch(()=>{}))}vkl(t){if(this.on=t,!this.g)return;this.g.gain.setTargetAtTime(t?1:0,this.x.currentTime,.1);let e=this.A[this.k].a;t?(this.x.resume(),e.play().catch(()=>{})):setTimeout(()=>{this.on||this.A.forEach(n=>n.a.pause())},500)}}});function $_(i,t,e,n){let s=e.x-i.x,r=e.z-i.z,o=Math.hypot(s,r),l=(t*i.r-n*e.r)/o;if(Math.abs(l)>=1||o<1)return null;let a=Math.atan2(r,s)+Math.asin(l)*1,c=Math.cos(a),h=Math.sin(a),u=-h,d=c;return{ux:c,uz:h,p:[i.x-t*i.r*u,i.z-t*i.r*d],q:[e.x-n*e.r*u,e.z-n*e.r*d],L:0}}function Q_(i,t,e){let n=-Math.sin(i.yaw),s=-Math.cos(i.yaw),r=t.length,o=null,l=[1,-1].map(f=>({c:{x:i.x-f*-1*0+-s*f*60,z:i.z+n*f*60,r:60},s:f,cost:0,pr:null,p:[i.x,i.z]}));for(let f=0;f<r;f++){let x=[];for(let S of[1,-1]){let g=null;for(let p of l){let v=$_(p.c,p.s,t[f],S);if(!v)continue;let[b,M]=j_(p.c,p.s,p.p,v.p),y=Math.hypot(v.q[0]-v.p[0],v.q[1]-v.p[1]),_=p.cost+M*p.c.r+y;f>0&&(M<1.7&&(_+=(1.7-M)*900),M>5.2&&(_+=(M-5.2)*200)),(!g||_<g.cost)&&(g={c:t[f],s:S,cost:_,pr:p,p:v.q,k:v,A:b,d:M,i:f})}g&&x.push(g)}if(!x.length){let S=l[0];x.push({c:t[f],s:1,cost:S.cost+1e4,pr:S,p:[t[f].x+t[f].r,t[f].z],k:null,A:0,d:0,i:f})}l=x}o=l.reduce((f,x)=>x.cost<f.cost?x:f);let a=[];for(let f=o;f.pr;f=f.pr)a.unshift(f);let c=[],h=8,u=(f,x,S,g)=>c.push({x:f,z:x,k:S,d:g});for(let f of a){let x=f.pr;if(f.k){let S=Math.max(1,Math.ceil(f.d*x.c.r/h));for(let v=0;v<S;v++){let b=f.A+x.s*f.d*v/S;u(x.c.x+Math.cos(b)*x.c.r,x.c.z+Math.sin(b)*x.c.r,f.i-1,1)}let g=Math.hypot(f.k.q[0]-f.k.p[0],f.k.q[1]-f.k.p[1]),p=Math.max(1,Math.round(g/h));for(let v=0;v<p;v++)u(f.k.p[0]+(f.k.q[0]-f.k.p[0])*v/p,f.k.p[1]+(f.k.q[1]-f.k.p[1])*v/p,f.i,0)}else{let S=Math.hypot(f.p[0]-x.p[0],f.p[1]-x.p[1]),g=Math.max(1,Math.round(S/h));for(let p=0;p<g;p++)u(x.p[0]+(f.p[0]-x.p[0])*p/g,x.p[1]+(f.p[1]-x.p[1])*p/g,f.i,0)}}{let f=Math.atan2(o.p[1]-o.c.z,o.p[0]-o.c.x),x=Math.ceil(4.4*o.c.r/h);for(let S=0;S<=x;S++){let g=f+o.s*4.4*S/x;u(o.c.x+Math.cos(g)*o.c.r,o.c.z+Math.sin(g)*o.c.r,r-1,1)}}let d=0;c.forEach((f,x)=>{x&&(d+=Math.hypot(f.x-c[x-1].x,f.z-c[x-1].z)),f.s=d});for(let f=0;f<c.length;){let x=f;for(;x<c.length&&c[x].d===c[f].d&&c[x].k===c[f].k;)x++;let S=c[x-1].s-c[f].s;for(let g=f;g<x;g++){let p=c[g];if(p.d)p.y=p.k<0?i.y:t[p.k].y,p.v=p.k<0?34:27;else{let v=p.k>0?t[p.k-1].y:i.y,b=t[p.k].y,M=(g-f)/Math.max(1,x-f);p.y=Math.max(v+(b-v)*M,Math.min(210,50+S*.045,b+Math.max(0,c[x-1].s-p.s-40)*.27)),p.v=br(30+S*.055,32,150)}}f=x}for(let f of c)f.y=Math.max(f.y,e(f.x,f.z)+13);c[0].y=Math.min(c[0].y,Math.max(i.y,e(i.x,i.z)+3));for(let f=1;f<c.length;f++)c[f].y=Math.max(c[f].y,c[f-1].y-(c[f].s-c[f-1].s)*.32);for(let f=c.length-2;f>0;f--)c[f].y=Math.max(c[f].y,c[f+1].y-(c[f+1].s-c[f].s)*.36);for(let f=0;f<2;f++){let x=c.map(S=>S.y);for(let S=3;S<c.length-3;S++){let g=0;for(let p=-3;p<=3;p++)g+=x[S+p];c[S].y=Math.max(g/7,e(c[S].x,c[S].z)+7)}}for(let f=1;f<c.length;f++)c[f].v=Math.min(c[f].v,Math.sqrt(c[f-1].v**2+44*(c[f].s-c[f-1].s)));for(let f=c.length-2;f>=0;f--)c[f].v=Math.min(c[f].v,Math.sqrt(c[f+1].v**2+34*(c[f+1].s-c[f].s)));return c}var br,bp,Tc,hn,J_,Sr,j_,wc,xu=ze(()=>{sn();Ui();br=(i,t,e)=>Math.max(t,Math.min(e,i)),bp=i=>Math.atan2(Math.sin(i),Math.cos(i)),Tc=Math.PI*2,hn={isaak:["\u0418\u0441\u0430\u0430\u043A\u0438\u0435\u0432\u0441\u043A\u0438\u0439 \u0441\u043E\u0431\u043E\u0440",-48,547,108,72,"\u041F\u043E\u0441\u0442\u0440\u043E\u0435\u043D \u043F\u043E \u043F\u0440\u043E\u0435\u043A\u0442\u0443 \u041E\u0433\u044E\u0441\u0442\u0430 \u041C\u043E\u043D\u0444\u0435\u0440\u0440\u0430\u043D\u0430. \u042D\u0442\u043E \u0443\u0436\u0435 \u0447\u0435\u0442\u0432\u0451\u0440\u0442\u044B\u0439 \u0445\u0440\u0430\u043C \u0432 \u0447\u0435\u0441\u0442\u044C \u0418\u0441\u0430\u0430\u043A\u0438\u044F \u0414\u0430\u043B\u043C\u0430\u0442\u0441\u043A\u043E\u0433\u043E \u0432 \u0433\u043E\u0440\u043E\u0434\u0435."],vsad:["\u041C\u0435\u0434\u043D\u044B\u0439 \u0432\u0441\u0430\u0434\u043D\u0438\u043A",-268,290,50,24,"\u041F\u0430\u043C\u044F\u0442\u043D\u0438\u043A \u043E\u0442\u043B\u0438\u0442 \u0438\u0437 \u0431\u0440\u043E\u043D\u0437\u044B. \u041C\u0435\u0434\u043D\u044B\u043C \u0435\u0433\u043E \u0441\u0434\u0435\u043B\u0430\u043B\u0430 \u043F\u043E\u044D\u043C\u0430 \u041F\u0443\u0448\u043A\u0438\u043D\u0430."],admir:["\u0410\u0434\u043C\u0438\u0440\u0430\u043B\u0442\u0435\u0439\u0441\u0442\u0432\u043E",93,172,88,60,"\u041D\u0430\u0447\u0438\u043D\u0430\u043B\u043E\u0441\u044C \u043A\u0430\u043A \u043A\u043E\u0440\u0430\u0431\u0435\u043B\u044C\u043D\u0430\u044F \u0432\u0435\u0440\u0444\u044C. \u041A\u043E\u0440\u0430\u0431\u043B\u0438\u043A \u043D\u0430 \u0448\u043F\u0438\u043B\u0435 \u0441\u0442\u0430\u043B \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u043C \u0433\u043E\u0440\u043E\u0434\u0430."],dvor:["\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u044C",492,-5,118,44,"\u0410\u043B\u0435\u043A\u0441\u0430\u043D\u0434\u0440\u043E\u0432\u0441\u043A\u0443\u044E \u043A\u043E\u043B\u043E\u043D\u043D\u0443 \u043F\u043E\u0441\u0442\u0430\u0432\u0438\u043B\u0438 \u0432 1834 \u0433\u043E\u0434\u0443 \u0432 \u043F\u0430\u043C\u044F\u0442\u044C \u043E \u043F\u043E\u0431\u0435\u0434\u0435 \u043D\u0430\u0434 \u041D\u0430\u043F\u043E\u043B\u0435\u043E\u043D\u043E\u043C."],dvmost:["\u0414\u0432\u043E\u0440\u0446\u043E\u0432\u044B\u0439 \u043C\u043E\u0441\u0442",58,-240,92,40,"\u041F\u044F\u0442\u044C \u043F\u0440\u043E\u043B\u0451\u0442\u043E\u0432, \u043E\u043A\u043E\u043B\u043E 260 \u043C\u0435\u0442\u0440\u043E\u0432. \u0421\u0440\u0435\u0434\u043D\u0438\u0439 \u043F\u0440\u043E\u043B\u0451\u0442 \u043D\u043E\u0447\u044C\u044E \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u0435\u0442\u0441\u044F \u0434\u0432\u0443\u043C\u044F \u043A\u0440\u044B\u043B\u044C\u044F\u043C\u0438."],strelka:["\u0421\u0442\u0440\u0435\u043B\u043A\u0430 \u0412\u0430\u0441\u0438\u043B\u044C\u0435\u0432\u0441\u043A\u043E\u0433\u043E \u043E\u0441\u0442\u0440\u043E\u0432\u0430",-6,-457,96,42,"\u0414\u043E 1885 \u0433\u043E\u0434\u0430 \u0437\u0434\u0435\u0441\u044C \u0431\u044B\u043B \u043C\u043E\u0440\u0441\u043A\u043E\u0439 \u043F\u043E\u0440\u0442, \u0430 \u0420\u043E\u0441\u0442\u0440\u0430\u043B\u044C\u043D\u044B\u0435 \u043A\u043E\u043B\u043E\u043D\u043D\u044B \u0441\u043B\u0443\u0436\u0438\u043B\u0438 \u0435\u043C\u0443 \u0444\u043E\u043D\u0430\u0440\u044F\u043C\u0438."],petro:["\u041F\u0435\u0442\u0440\u043E\u043F\u0430\u0432\u043B\u043E\u0432\u0441\u043A\u0430\u044F \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u044C",504,-1234,112,74,"\u0417\u0430\u043B\u043E\u0436\u0435\u043D\u0430 27 \u043C\u0430\u044F 1703 \u0433\u043E\u0434\u0430 \u043F\u043E \u043D\u043E\u0432\u043E\u043C\u0443 \u0441\u0442\u0438\u043B\u044E. \u042D\u0442\u043E\u0442 \u0434\u0435\u043D\u044C \u0441\u0447\u0438\u0442\u0430\u044E\u0442 \u0434\u043D\u0451\u043C \u0440\u043E\u0436\u0434\u0435\u043D\u0438\u044F \u041F\u0435\u0442\u0435\u0440\u0431\u0443\u0440\u0433\u0430."],avrora:["\u041A\u0440\u0435\u0439\u0441\u0435\u0440 \xAB\u0410\u0432\u0440\u043E\u0440\u0430\xBB",1718,-1829,82,30,"\u0425\u043E\u043B\u043E\u0441\u0442\u043E\u0439 \u0432\u044B\u0441\u0442\u0440\u0435\u043B \u0435\u0433\u043E \u043F\u0443\u0448\u043A\u0438 \u043E\u0441\u0435\u043D\u044C\u044E 1917 \u0433\u043E\u0434\u0430 \u0441\u0442\u0430\u043B \u0441\u0438\u0433\u043D\u0430\u043B\u043E\u043C \u043A \u0448\u0442\u0443\u0440\u043C\u0443 \u0417\u0438\u043C\u043D\u0435\u0433\u043E."],spas:["\u0421\u043F\u0430\u0441 \u043D\u0430 \u041A\u0440\u043E\u0432\u0438",1219,-118,76,56,"\u0421\u0442\u043E\u0438\u0442 \u043D\u0430 \u0442\u043E\u043C \u043C\u0435\u0441\u0442\u0435, \u0433\u0434\u0435 \u0432 \u043C\u0430\u0440\u0442\u0435 1881 \u0433\u043E\u0434\u0430 \u0441\u043C\u0435\u0440\u0442\u0435\u043B\u044C\u043D\u043E \u0440\u0430\u043D\u0438\u043B\u0438 \u0410\u043B\u0435\u043A\u0441\u0430\u043D\u0434\u0440\u0430 II. \u0412\u044B\u0441\u043E\u0442\u0430 81 \u043C\u0435\u0442\u0440."],kazan:["\u041A\u0430\u0437\u0430\u043D\u0441\u043A\u0438\u0439 \u0441\u043E\u0431\u043E\u0440",985,520,92,60,"\u0415\u0433\u043E \u043F\u043E\u0441\u0442\u0440\u043E\u0438\u043B \u0410\u043D\u0434\u0440\u0435\u0439 \u0412\u043E\u0440\u043E\u043D\u0438\u0445\u0438\u043D. \u0412 1813 \u0433\u043E\u0434\u0443 \u0437\u0434\u0435\u0441\u044C \u043F\u043E\u0445\u043E\u0440\u043E\u043D\u0438\u043B\u0438 \u041A\u0443\u0442\u0443\u0437\u043E\u0432\u0430."],marind:["\u041C\u0430\u0440\u0438\u0438\u043D\u0441\u043A\u0438\u0439 \u0434\u0432\u043E\u0440\u0435\u0446",155,919,90,44,"\u0421\u0432\u0430\u0434\u0435\u0431\u043D\u044B\u0439 \u043F\u043E\u0434\u0430\u0440\u043E\u043A \u041D\u0438\u043A\u043E\u043B\u0430\u044F I \u0434\u043E\u0447\u0435\u0440\u0438 \u041C\u0430\u0440\u0438\u0438, \u0432 \u0435\u0451 \u0447\u0435\u0441\u0442\u044C \u0438 \u043D\u0430\u0437\u0432\u0430\u043D."],nikol:["\u041D\u0438\u043A\u043E\u043B\u044C\u0441\u043A\u0438\u0439 \u043C\u043E\u0440\u0441\u043A\u043E\u0439 \u0441\u043E\u0431\u043E\u0440",-385,1837,85,56,"\u0421\u043E\u0431\u043E\u0440 \u043C\u043E\u0440\u044F\u043A\u043E\u0432 \u0438 \u043E\u0434\u0438\u043D \u0438\u0437 \u0441\u0430\u043C\u044B\u0445 \u044F\u0440\u043A\u0438\u0445 \u043F\u0430\u043C\u044F\u0442\u043D\u0438\u043A\u043E\u0432 \u0435\u043B\u0438\u0437\u0430\u0432\u0435\u0442\u0438\u043D\u0441\u043A\u043E\u0433\u043E \u0431\u0430\u0440\u043E\u043A\u043A\u043E."],troic:["\u0422\u0440\u043E\u0438\u0446\u0435-\u0418\u0437\u043C\u0430\u0439\u043B\u043E\u0432\u0441\u043A\u0438\u0439 \u0441\u043E\u0431\u043E\u0440",-64,2510,90,64,"\u041F\u043E\u043B\u043A\u043E\u0432\u043E\u0439 \u0441\u043E\u0431\u043E\u0440 \u043B\u0435\u0439\u0431-\u0433\u0432\u0430\u0440\u0434\u0438\u0438 \u0418\u0437\u043C\u0430\u0439\u043B\u043E\u0432\u0441\u043A\u043E\u0433\u043E \u043F\u043E\u043B\u043A\u0430, \u043E\u0442\u0441\u044E\u0434\u0430 \u0438 \u0438\u043C\u044F."],lavra:["\u0410\u043B\u0435\u043A\u0441\u0430\u043D\u0434\u0440\u043E-\u041D\u0435\u0432\u0441\u043A\u0430\u044F \u043B\u0430\u0432\u0440\u0430",4553,1993,105,60,"\u041F\u0435\u0440\u0432\u044B\u0439 \u0438 \u0441\u0430\u043C\u044B\u0439 \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u043C\u043E\u043D\u0430\u0441\u0442\u044B\u0440\u044C \u0433\u043E\u0440\u043E\u0434\u0430. \u041B\u0430\u0432\u0440\u043E\u0439 \u043E\u043D \u0441\u0442\u0430\u043B \u0432 1797 \u0433\u043E\u0434\u0443."],tavr:["\u0422\u0430\u0432\u0440\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0434\u0432\u043E\u0440\u0435\u0446",3847,-1001,100,46,"\u041F\u043E\u0441\u0442\u0440\u043E\u0435\u043D \u0418\u0432\u0430\u043D\u043E\u043C \u0421\u0442\u0430\u0440\u043E\u0432\u044B\u043C \u0434\u043B\u044F \u043A\u043D\u044F\u0437\u044F \u041F\u043E\u0442\u0451\u043C\u043A\u0438\u043D\u0430. \u0421 1906 \u0433\u043E\u0434\u0430 \u0437\u0434\u0435\u0441\u044C \u0437\u0430\u0441\u0435\u0434\u0430\u043B\u0430 \u0413\u043E\u0441\u0443\u0434\u0430\u0440\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F \u0434\u0443\u043C\u0430."],smol:["\u0421\u043C\u043E\u043B\u044C\u043D\u044B\u0439 \u0441\u043E\u0431\u043E\u0440",4932,-1102,100,72,"\u0420\u0430\u0441\u0442\u0440\u0435\u043B\u043B\u0438 \u0437\u0430\u0434\u0443\u043C\u0430\u043B \u0440\u044F\u0434\u043E\u043C \u043E\u0433\u0440\u043E\u043C\u043D\u0443\u044E \u043A\u043E\u043B\u043E\u043A\u043E\u043B\u044C\u043D\u044E, \u043D\u043E \u0435\u0451 \u0442\u0430\u043A \u0438 \u043D\u0435 \u043F\u043E\u0441\u0442\u0440\u043E\u0438\u043B\u0438."],mram:["\u041C\u0440\u0430\u043C\u043E\u0440\u043D\u044B\u0439 \u0434\u0432\u043E\u0440\u0435\u0446",1097,-686,85,44,"\u0421 1992 \u0433\u043E\u0434\u0430 \u044D\u0442\u043E \u0444\u0438\u043B\u0438\u0430\u043B \u0420\u0443\u0441\u0441\u043A\u043E\u0433\u043E \u043C\u0443\u0437\u0435\u044F."],mihz:["\u041C\u0438\u0445\u0430\u0439\u043B\u043E\u0432\u0441\u043A\u0438\u0439 \u0437\u0430\u043C\u043E\u043A",1712,-155,88,48,"\u041F\u0430\u0432\u0435\u043B I \u043F\u043E\u0441\u0442\u0440\u043E\u0438\u043B \u0435\u0433\u043E \u043A\u0430\u043A \u0437\u0430\u043C\u043E\u043A \u043D\u0430 \u0432\u043E\u0434\u0435 \u0438 \u0431\u044B\u043B \u0443\u0431\u0438\u0442 \u0437\u0434\u0435\u0441\u044C \u0432 \u043C\u0430\u0440\u0442\u0435 1801 \u0433\u043E\u0434\u0430."],blag:["\u0411\u043B\u0430\u0433\u043E\u0432\u0435\u0449\u0435\u043D\u0441\u043A\u0438\u0439 \u043C\u043E\u0441\u0442",-965,481,105,42,"\u041F\u0435\u0440\u0432\u044B\u0439 \u043F\u043E\u0441\u0442\u043E\u044F\u043D\u043D\u044B\u0439 \u043C\u043E\u0441\u0442 \u0447\u0435\u0440\u0435\u0437 \u041D\u0435\u0432\u0443. \u0415\u0433\u043E \u043E\u0442\u043A\u0440\u044B\u043B\u0438 \u0432 1850 \u0433\u043E\u0434\u0443."],birzh:["\u0411\u0438\u0440\u0436\u0435\u0432\u043E\u0439 \u043C\u043E\u0441\u0442",-205,-792,95,40,"\u0414\u043E 1989 \u0433\u043E\u0434\u0430 \u043D\u0430\u0437\u044B\u0432\u0430\u043B\u0441\u044F \u043C\u043E\u0441\u0442\u043E\u043C \u0421\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u0435\u0439."],tuch:["\u0422\u0443\u0447\u043A\u043E\u0432 \u043C\u043E\u0441\u0442",-1200,-1130,95,40,"\u041F\u0435\u0440\u0435\u043A\u0438\u043D\u0443\u0442 \u0447\u0435\u0440\u0435\u0437 \u041C\u0430\u043B\u0443\u044E \u041D\u0435\u0432\u0443 \u0441 \u0412\u0430\u0441\u0438\u043B\u044C\u0435\u0432\u0441\u043A\u043E\u0433\u043E \u043E\u0441\u0442\u0440\u043E\u0432\u0430 \u043D\u0430 \u041F\u0435\u0442\u0440\u043E\u0433\u0440\u0430\u0434\u0441\u043A\u0443\u044E \u0441\u0442\u043E\u0440\u043E\u043D\u0443."],troim:["\u0422\u0440\u043E\u0438\u0446\u043A\u0438\u0439 \u043C\u043E\u0441\u0442",1138,-1088,120,44,"\u0414\u043E 1965 \u0433\u043E\u0434\u0430 \u0431\u044B\u043B \u0441\u0430\u043C\u044B\u043C \u0434\u043B\u0438\u043D\u043D\u044B\u043C \u0432 \u0433\u043E\u0440\u043E\u0434\u0435: 582 \u043C\u0435\u0442\u0440\u0430."],liter:["\u041B\u0438\u0442\u0435\u0439\u043D\u044B\u0439 \u043C\u043E\u0441\u0442",2364,-1398,115,44,"\u0421\u0442\u043E\u0438\u0442 \u043D\u0430\u0434 \u0441\u0430\u043C\u044B\u043C \u0433\u043B\u0443\u0431\u043E\u043A\u0438\u043C \u043C\u0435\u0441\u0442\u043E\u043C \u041D\u0435\u0432\u044B: \u0442\u0430\u043C \u0434\u043E 24 \u043C\u0435\u0442\u0440\u043E\u0432."],ohta:["\u0411\u043E\u043B\u044C\u0448\u0435\u043E\u0445\u0442\u0438\u043D\u0441\u043A\u0438\u0439 \u043C\u043E\u0441\u0442",5257,-412,115,48,"\u041A\u043E\u0433\u0434\u0430-\u0442\u043E \u043D\u043E\u0441\u0438\u043B \u0438\u043C\u044F \u041F\u0435\u0442\u0440\u0430 \u0412\u0435\u043B\u0438\u043A\u043E\u0433\u043E. \u041C\u0430\u0448\u0438\u043D\u044B \u0435\u0434\u0443\u0442 \u043F\u043E \u043D\u0438\u0437\u0443, \u043C\u0435\u0436\u0434\u0443 \u0441\u0442\u0430\u043B\u044C\u043D\u044B\u043C\u0438 \u0430\u0440\u043A\u0430\u043C\u0438."],kunst:["\u041A\u0443\u043D\u0441\u0442\u043A\u0430\u043C\u0435\u0440\u0430",-153,-282,70,44,"\u041F\u0435\u0440\u0432\u044B\u0439 \u0432 \u0420\u043E\u0441\u0441\u0438\u0438 \u043F\u0443\u0431\u043B\u0438\u0447\u043D\u044B\u0439 \u043C\u0443\u0437\u0435\u0439. \u0415\u0433\u043E \u043E\u0441\u043D\u043E\u0432\u0430\u043B \u041F\u0451\u0442\u0440 I \u0432 1714 \u0433\u043E\u0434\u0443."],zinger:["\u0414\u043E\u043C \u0417\u0438\u043D\u0433\u0435\u0440\u0430",1054,350,60,48,"\u041F\u043E\u0441\u0442\u0440\u043E\u0435\u043D \u043A 1904 \u0433\u043E\u0434\u0443 \u0434\u043B\u044F \u043A\u043E\u043C\u043F\u0430\u043D\u0438\u0438 \u0448\u0432\u0435\u0439\u043D\u044B\u0445 \u043C\u0430\u0448\u0438\u043D. \u0421 1938 \u0433\u043E\u0434\u0430 \u0437\u0434\u0435\u0441\u044C \xAB\u0414\u043E\u043C \u043A\u043D\u0438\u0433\u0438\xBB."],lahta:["\u041B\u0430\u0445\u0442\u0430-\u0446\u0435\u043D\u0442\u0440",-7206,-5358,170,190,"\u0411\u0430\u0448\u043D\u044F \u0432 462 \u043C\u0435\u0442\u0440\u0430, \u0441\u0430\u043C\u043E\u0435 \u0432\u044B\u0441\u043E\u043A\u043E\u0435 \u0437\u0434\u0430\u043D\u0438\u0435 \u0415\u0432\u0440\u043E\u043F\u044B."],arena:["\u0413\u0430\u0437\u043F\u0440\u043E\u043C \u0410\u0440\u0435\u043D\u0430",-4810,-3757,210,95,"\u0421\u0442\u0430\u0434\u0438\u043E\u043D \u043D\u0430 \u041A\u0440\u0435\u0441\u0442\u043E\u0432\u0441\u043A\u043E\u043C \u043E\u0441\u0442\u0440\u043E\u0432\u0435 \u043F\u0440\u0438\u0434\u0443\u043C\u0430\u043B \u044F\u043F\u043E\u043D\u0441\u043A\u0438\u0439 \u0430\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u043E\u0440 \u041A\u0438\u0441\u0451 \u041A\u0443\u0440\u043E\u043A\u0430\u0432\u0430."]};for(let i in hn)hn[i]={k:i,im:hn[i][0],x:hn[i][1],z:hn[i][2],r:hn[i][3],y:hn[i][4],f:hn[i][5]};J_={isaak:101,vsad:30,admir:72,dvor:47,strelka:32,petro:122,avrora:26,spas:81,kazan:71,nikol:62,troic:80,smol:94,zinger:62,lahta:462,arena:79,ohta:40};for(let i in hn)hn[i].vv=J_[i]||20;Sr={top:["\u0422\u043E\u043F-10 \u043C\u0435\u0441\u0442",["isaak","vsad","admir","dvor","dvmost","strelka","petro","avrora","spas","kazan"]],dvorcy:["\u0414\u0432\u043E\u0440\u0446\u044B \u0438 \u0441\u043E\u0431\u043E\u0440\u044B",["marind","nikol","troic","lavra","tavr","smol","mram","mihz"]],mosty:["\u041C\u043E\u0441\u0442\u044B \u0438 \u0432\u043E\u0434\u0430",["blag","dvmost","birzh","tuch","troim","liter","ohta"]],svoboda:["\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u043F\u043E\u043B\u0451\u0442",null]};j_=(i,t,e,n)=>{let s=Math.atan2(e[1]-i.z,e[0]-i.x),o=(Math.atan2(n[1]-i.z,n[0]-i.x)-s)*t;return o=(o%Tc+Tc)%Tc,o>Tc-.02&&(o=0),[s,o]};wc=class{constructor(t,e,n){this.h=(a,c)=>Math.max(t.h(a,c),t.h(a+9,c),t.h(a-9,c),t.h(a,c+9),t.h(a,c-9)),this.P=null,this.M=[],this.n=0,this.i=0;let s=this.N=n?70:110,r=new Se;this.a=new Float32Array(s*3);let o=new Float32Array(s);for(let a=0;a<s;a++)o[a]=a/s;r.setAttribute("position",new He(this.a,3)),r.setAttribute("f",new He(o,1)),this.u={uT:se.uT,uPx:se.uPx,uA:{value:0},uS:{value:0}},this.t=new Kn(r,new Ee({uniforms:this.u,transparent:!0,depthWrite:!1,blending:Fn,vertexShader:"attribute float f;uniform float uT,uPx,uS;varying float a;void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;float v=.5+.5*sin(f*38.-uT*6.);a=(.35+.65*v)*smoothstep(0.,.12,f)*(1.-smoothstep(.7,1.,f));gl_PointSize=clamp(uPx*(620.+520.*v)/max(4.,-m.z),2.5*uPx,34.*uPx);}",fragmentShader:"uniform float uA;varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;float g=exp(-d*d*5.)+.9*smoothstep(.42,.2,d);gl_FragColor=vec4(vec3(1.7,1.12,.28)*g*a*uA*(1.-smoothstep(.85,1.,d)),1.);}"})),this.t.frustumCulled=!1,this.t.visible=!1,e.add(this.t);let l=new Oe(1,1,1,20,1,!0);l.translate(0,.5,0),this.g={value:0},this.st=new oe(l,new Ee({uniforms:{...this.u,uG:this.g},transparent:!0,depthWrite:!1,side:Je,blending:Fn,vertexShader:"varying vec2 q;varying float k;void main(){q=uv;vec3 n=normalize(normalMatrix*normal);vec4 m=modelViewMatrix*vec4(position,1.);k=abs(dot(n,normalize(m.xyz)));gl_Position=projectionMatrix*m;}",fragmentShader:"uniform float uA,uT,uG;varying vec2 q;varying float k;void main(){float a=uG*smoothstep(0.,.05,q.y)*pow(1.-q.y,1.6)*k*k*(.8+.2*sin(q.y*40.-uT*3.));gl_FragColor=vec4(vec3(1.,.68,.16)*a*.75*uA,1.);}"})),this.st.frustumCulled=!1,this.st.visible=!1,e.add(this.st)}start(t,e){let n=innerWidth<innerHeight?1.3:1.12;t=t.map(s=>s.ish?s:{...s,r:s.r*n,ish:s}),this.M=t,this.n=0,this.ob=0,this.geroj=null,this.gt=0,this.vsego=t.length,this.kon=!1,this.stroj(e)}stop(){this.P=null,this.t.visible=this.st.visible=!1}stroj(t){let e=this.M.slice(this.n);e.length&&(this.b=this.n,this.P=Q_(t,e,this.h),this.i=0)}najti(t){let e=this.P,n=1e9,s=this.i;for(let r=this.i;r<Math.min(e.length,this.i+30);r++){let o=Math.hypot(e[r].x-t.x,e[r].z-t.z);o<n&&(n=o,s=r)}this.i=s,this.otkl=n}tochka(t){let e=this.P,n=this.i;for(;n<e.length-1&&e[n].s<t;)n++;return e[n]}sled(){return this.M[this.n]}shag(t,e){if(!this.P)return-1;this.najti(e);let n=this.P,s=-1;if(this.n<this.M.length){let h=this.M[this.n],u=Math.hypot(h.x-e.x,h.z-e.z),d=n[this.i];(d.d&&d.k===this.n-this.b&&this.otkl<60||u<h.r+35)&&(s=this.n++)}if(this.otkl>90&&(this.tp=(this.tp||0)+t)>1.2&&this.n<this.M.length?(this.tp=0,this.stroj(e)):this.otkl<=90&&(this.tp=0),this.n>=this.M.length&&!this.kon){let h=this.M[this.M.length-1];(this.i>=n.length-6||Math.hypot(h.x-e.x,h.z-e.z)>h.r+260)&&(this.kon=!0)}let r=this.a,o=this.N,l=n[this.i].s+24,a=this.i;for(let h=0;h<o;h++){let u=l+h*5.5;for(;a<n.length-1&&n[a+1].s<u;)a++;let d=n[a],f=n[Math.min(n.length-1,a+1)],x=f.s>d.s?br((u-d.s)/(f.s-d.s),0,1):0;r[h*3]=d.x+(f.x-d.x)*x,r[h*3+1]=d.y+(f.y-d.y)*x-1.3,r[h*3+2]=d.z+(f.z-d.z)*x,a>=n.length-1&&(r[h*3+1]=-50)}this.t.geometry.attributes.position.needsUpdate=!0,this.t.visible=!0,this.u.uA.value+=(1-this.u.uA.value)*Math.min(1,t*2);let c=this.sled();if(this.st.visible=!!c,c){let h=Math.hypot(c.x-e.x,c.z-e.z),u=Math.max(3.5,h*.006);this.g.value+=((c===this.geroj?0:br((h-c.r-190)/170,0,1))-this.g.value)*Math.min(1,t*3),this.st.position.set(c.x,c.vv+8,c.z),this.st.scale.set(u,Math.max(320,h*.28),u)}return s}avto(t,e){let n=this.P,s=n[this.i].s,r=Math.max(24,t.v*.95),o=this.tochka(s+r),l=this.tochka(s+Math.max(16,t.v*.8)),a=o.x-t.x,c=o.z-t.z,h=Math.max(8,Math.hypot(a,c));return t.tempo=l.v*(e?1.45:1),[br(-bp(Math.atan2(-a,-c)-t.yaw)*1.9,-1,1),br(Math.atan2(o.y-t.y,h)*1.9,-1,1)]}vid(t){let e=this.geroj;if(!e)return null;let n=Math.hypot(e.x-t.x,e.z-t.z),s=1-br((n-e.r-200)/170,0,1);return s>0?{m:e,w:s}:null}podlet(t,e){this.gt+=t;let n=this.M[this.ob];if(!n)return null;let s=Math.hypot(n.x-e.x,n.z-e.z);return(!this.ob||this.gt>4.5)&&(this.n>this.ob||s<n.r+190&&(this.gt>6.5||!this.ob)&&Math.abs(bp(Math.atan2(-(n.x-e.x),-(n.z-e.z))-e.yaw))<.6)?(this.ob++,this.gt=0,this.geroj=n,n):null}}});var Yo,Ac,Tr,Ec,wn,vu,wr,Cc,Sp=ze(()=>{xu();Yo=13400,Ac=9900,Tr=(i,t,e)=>Math.max(t,Math.min(e,i)),Ec="#ffc400",wn=i=>document.querySelector(i),vu=(i,t)=>{for(let e=0;e<t.length;e+=2)e?i.lineTo(t[e],t[e+1]):i.moveTo(t[e],t[e+1]);i.closePath()},wr=(i,t,e,n)=>i+" "+(i%10===1&&i%100!==11?t:i%10>1&&i%10<5&&(i%100<10||i%100>20)?e:n),Cc=class{constructor(t,e){this.PL=t,this.tel=e;let n=()=>new Path2D;this.zem=n();for(let s of t.land)for(let r of s)vu(this.zem,r);this.park=n();for(let s of t.parks)vu(this.park,s);this.dor=[n(),n(),n()];for(let s of t.dor){let r=this.dor[s[0]>=16?0:s[0]>=11?1:2],o=s[2];for(let l=0;l<o.length;l+=2)l?r.lineTo(o[l],o[l+1]):r.moveTo(o[l],o[l+1])}this.raj=t.raj.map(([s,r,o,l])=>{let a=n(),c=1e9,h=1e9,u=-1e9,d=-1e9;for(let f of l){vu(a,f);for(let x=0;x<f.length;x+=2)c=Math.min(c,f[x]),u=Math.max(u,f[x]),h=Math.min(h,f[x+1]),d=Math.max(d,f[x+1])}return{im:s,x:r,z:o,kk:l,p:a,a:c,b:h,c:u,d}}),this.mc=wn("#mk"),this.mt=1,this.ryb=-1,this.im="",this.T=[],this.vybor=null,this.put=null,this.kart=wn("#karta"),this.kc=wn("#kcv"),this.otkryta=!1,this.S={x:0,z:-600,k:.05},this.vvod()}rajon(t,e){let n=null,s=1e9;for(let r of this.raj){if(t>r.a&&t<r.c&&e>r.b&&e<r.d){let l=!1;for(let a of r.kk)for(let c=0,h=a.length-2;c<a.length;h=c,c+=2)a[c+1]>e!=a[h+1]>e&&t<(a[h]-a[c])*(e-a[c+1])/(a[h+1]-a[c+1])+a[c]&&(l=!l);if(l)return r.im}let o=Math.hypot(r.x-t,r.z-e);o<s&&(s=o,n=r.im)}return n}fon(t,e,n){t.fillStyle="#4a45a8",t.fill(this.zem,"evenodd"),t.fillStyle="#2f7a78",t.fill(this.park),t.lineJoin=t.lineCap="round";let s=[1.7,1.15,.7],r=n?["#9d97ee","#7770cf",""]:["#c4bfff","#9a93ec","#756ecb"];for(let o=2;o>=0;o--)!r[o]||o===2&&e<.055||(t.strokeStyle=r[o],t.lineWidth=Math.max(s[o]*(n?.55:1)/e,[22,14,9][o]),t.stroke(this.dor[o]));t.strokeStyle="#ffffff70",t.lineWidth=(n?.8:1.6)/e,t.setLineDash([7/e,6/e]);for(let o of this.raj)t.stroke(o.p);t.setLineDash([])}mini(t,e,n){if(this.mt+=t,this.mt<.12)return;this.mt=0;let s=this.mc,r=Math.min(devicePixelRatio||1,2),o=Math.round(s.clientWidth*r),l=Math.round(s.clientHeight*r);if(!o)return;let a=s.getContext("2d"),c=11200,h=o/2/c,u=l>o*1.3,d=o/3400,f=(p,v,b)=>{let M=document.createElement("canvas");M.width=M.height=p;let y=M.getContext("2d");return y.fillStyle="#12105a",y.fillRect(0,0,p,p),y.translate(p/2,p/2),y.scale(v,v),this.fon(y,v,b),M};this.ryb!==o+l*1e4&&(this.ryb=o+l*1e4,s.width=o,s.height=l,this.base=f(o,h,!0),this.bl=u?f(Math.round(2*c*d/1.5),d/1.5,!0):null);let x=this.rajon(e.x,e.z);x!==this.im&&(this.im=x,wn("#rajon").textContent=x+" \u0440\u0430\u0439\u043E\u043D"),a.setTransform(1,0,0,1,0,0),a.drawImage(this.base,0,0);let S=this.raj.find(p=>p.im===x);S&&(a.save(),a.beginPath(),a.rect(0,0,o,o),a.clip(),a.translate(o/2,o/2),a.scale(h,h),a.fillStyle="#ffffff3d",a.fill(S.p),a.strokeStyle="#fff",a.lineWidth=1.4*r/h,a.stroke(S.p),a.restore());let g=(p,v,b,M)=>{if(n.P){a.lineJoin="round",a.beginPath();for(let y=n.i;y<n.P.length;y+=M?2:5){let _=n.P[y];y===n.i?a.moveTo(p(_.x),v(_.z)):a.lineTo(p(_.x),v(_.z))}a.strokeStyle="#0b0838",a.lineWidth=(M?6:4)*r,a.stroke(),a.strokeStyle=Ec,a.lineWidth=(M?3.2:2.2)*r,a.stroke(),n.M.forEach((y,_)=>{let m=p(y.x),T=v(y.z);a.fillStyle=_<n.n?"#bdb9f5":"#fff",a.strokeStyle="#0b0838",a.lineWidth=1.5*r,a.beginPath(),a.arc(m,T,(M?_===n.n?8:6:_===n.n?3.6:2.2)*r,0,7),M&&a.stroke(),a.fill()})}this.strelka(a,p(e.x),v(e.z),e.yaw,b*r)};if(g(p=>o/2+p*h,p=>o/2+p*h,7.5,!1),u){let p=o+3*r,v=l-p,b=o/2,M=p+v/2,y=this.bl.width,_=1.5;a.save(),a.beginPath(),a.rect(0,o,o,l-o),a.clip(),a.fillStyle="#12105a",a.fillRect(0,o,o,l-o),a.drawImage(this.bl,b-(y/2+e.x*d/_)*_,M-(y/2+e.z*d/_)*_,y*_,y*_),g(m=>b+(m-e.x)*d,m=>M+(m-e.z)*d,10,!0),a.fillStyle="#fff",a.fillRect(0,o,o,3*r),a.restore()}}strelka(t,e,n,s,r){t.save(),t.translate(e,n),t.rotate(-s),t.fillStyle="#ffc40040",t.beginPath(),t.moveTo(0,0),t.arc(0,0,r*3.4,-Math.PI/2-.45,-Math.PI/2+.45),t.fill(),t.fillStyle=Ec,t.strokeStyle="#0b0838",t.lineWidth=r*.3,t.beginPath(),t.moveTo(0,-r*1.35),t.lineTo(r*.95,r*.9),t.lineTo(0,r*.4),t.lineTo(-r*.95,r*.9),t.closePath(),t.stroke(),t.fill(),t.restore()}otkr(t,e){this.po=t,this.otkryta=!0,this.kart.hidden=!1,document.body.classList.add("naKarte"),this.T0=null,e.P&&!e.kon?(this.T0=this.T=e.M.slice(e.n).map(n=>n.ish||n),this.vybor=null):e.P?this.T.length||this.vzyat("top"):(this.T=[],this.vybor="svoboda"),this.razm(),this.vmestit(),this.spisok(),wn("#kzak").focus({preventScroll:!0})}zakr(){this.otkryta=!1,this.kart.hidden=!0,document.body.classList.remove("naKarte"),this.zakryli?.()}razm(){let t=this.kc,e=this.D=Math.min(devicePixelRatio||1,2);this.w=t.clientWidth,this.h=t.clientHeight,t.width=this.w*e,t.height=this.h*e;let n=wn("#kverh").getBoundingClientRect(),s=wn("#kniz").getBoundingClientRect();this.pol=innerWidth>820||innerHeight<=560&&innerWidth>=560?{l:s.right+20,v:30,p:90,n:30}:{l:30,v:n.bottom+30,p:78,n:innerHeight-s.top+30},this.min=Math.min(this.w,this.h)/2/Yo*.8,this.ris()}vmestit(){let t=[...this.T,this.po],e=1e9,n=1e9,s=-1e9,r=-1e9;for(let h of t)e=Math.min(e,h.x),s=Math.max(s,h.x),n=Math.min(n,h.z),r=Math.max(r,h.z);let o=this.pol,l=this.w-o.l-o.p,a=this.h-o.v-o.n,c=Tr(Math.min(l/Math.max(s-e,this.T.length?1500:3600),a/Math.max(r-n,this.T.length?1500:3600))*.86,this.min,.22);this.S={k:c,x:(e+s)/2-(o.l+l/2-this.w/2)/c,z:(n+r)/2-(o.v+a/2-this.h/2)/c},this.ris()}vzyat(t){this.vybor=t;let e=Sr[t][1];this.T=e?e.map(n=>hn[n]):[]}ris(){this.ramka||(this.ramka=requestAnimationFrame(()=>{this.ramka=0,this.ris_()}))}e(t,e){let n=this.S;return[(t-n.x)*n.k+this.w/2,(e-n.z)*n.k+this.h/2]}ris_(){let t=this.kc,e=t.getContext("2d"),n=this.D,s=this.S,r=s.k;e.setTransform(n,0,0,n,0,0),e.fillStyle="#12105a",e.fillRect(0,0,this.w,this.h),e.translate(this.w/2,this.h/2),e.scale(r,r),e.translate(-s.x,-s.z),this.fon(e,r),e.setTransform(n,0,0,n,0,0);let o=["#kmas","#kzak","#kverh","#kniz","#kosm"].map(y=>{let _=wn(y).getBoundingClientRect();return[_.left-4,_.top-4,_.width+8,_.height+8]}),l="Geologica,sans-serif",a=(y,_,m,T)=>{for(let A of o)if(y<A[0]+A[2]&&y+m>A[0]&&_<A[1]+A[3]&&_+T>A[1])return!1;return!0},c=(y,_,m,T)=>a(y,_,m,T)&&!!o.push([y,_,m,T]),h=y=>[[21,-12],[-21-y,-12],[-y/2,18],[-y/2,-42],[17,-34],[-17-y,-34],[17,10],[-17-y,10]],u=(y,_,m,T,A)=>{e.font=T,e.lineWidth=5,e.lineJoin="round",e.strokeStyle="#1a1660",e.strokeText(y,_,m),e.fillStyle=A,e.fillText(y,_,m)},d=this.T.map(y=>this.e(y.x,y.z)),f=this.e(this.po.x,this.po.z);d.length&&(e.strokeStyle="#0b0838",e.lineWidth=8,e.lineJoin="round",e.beginPath(),e.moveTo(...f),d.forEach(y=>e.lineTo(...y)),e.stroke(),e.strokeStyle=Ec,e.lineWidth=4,e.stroke()),e.textBaseline="middle",o.push([f[0]-16,f[1]-16,32,32]),d.forEach(y=>o.push([y[0]-16,y[1]-16,32,32]));let x=(y,[_,m],T)=>{e.font=(T?"650 ":"500 ")+"17px "+l;let A=e.measureText(y.im).width;for(let[w,R]of h(A))if(_+w>4&&_+w+A<this.w-4&&c(_+w-2,m+R,A+4,24))return e.textAlign="left",u(y.im,_+w,m+R+12,e.font,T?"#ffe28a":"#fff"),!0;return!1},S=Object.values(hn).filter(y=>!this.T.includes(y)).map(y=>{let _=this.e(y.x,y.z);return[_[0]-8,_[1]-8,16,16,y]}),g=o.length;o.push(...S);let p=this.T.filter((y,_)=>!x(y,d[_],!0));o.splice(g,S.length);let v=o.length;p.forEach(y=>x(y,this.e(y.x,y.z),!0));let b=new Set(S.filter(y=>o.slice(v).some(_=>_[0]<y[0]+y[2]&&_[0]+_[2]>y[0]&&_[1]<y[1]+y[3]&&_[1]+_[3]>y[1])).map(y=>y[4]));S.forEach(y=>b.has(y[4])||o.push(y));let M=[];this.zn=[];for(let y of Object.values(hn)){if(b.has(y))continue;let _=this.e(y.x,y.z);this.zn.push([y,_]),!this.T.includes(y)&&(e.fillStyle="#fff",e.strokeStyle="#0b0838",e.lineWidth=2.5,e.beginPath(),e.arc(_[0],_[1],r>.04?6.5:4.5,0,7),e.stroke(),e.fill(),r>.05&&M.push([y,_]))}e.font="500 17px "+l;for(let y of M)y[2]=h(e.measureText(y[0].im).width).map(([_,m])=>[y[1][0]+_,y[1][1]+m,e.measureText(y[0].im).width]).filter(([_,m,T])=>_>4&&_+T<this.w-4);for(;M.length;){for(let A of M)A[2]=A[2].filter(([w,R,P])=>a(w-2,R,P+4,24));M.sort((A,w)=>A[2].length-w[2].length);let[y,,_]=M.shift();if(!_.length)continue;let m=_[0],T=1e9;for(let A of _){let w=0;for(let R of M){let P=R[2].filter(([I,L,N])=>!(I-2<A[0]+A[2]+2&&I+N+2>A[0]-2&&L<A[1]+24&&L+24>A[1])).length;P<R[2].length&&(w+=P?1/P:20)}w<T-.01&&(T=w,m=A)}o.push([m[0]-2,m[1],m[2]+4,24]),e.textAlign="left",u(y.im,m[0],m[1]+12,"500 17px "+l,"#fff")}e.textAlign="center";for(let y of this.raj){let _=this.e(y.x,y.z);e.font="600 18px "+l;let m=e.measureText(y.im).width;r<.2&&_[0]>m/2&&_[0]<this.w-m/2&&c(_[0]-m/2,_[1]-12,m,24)&&u(y.im,_[0],_[1],e.font,"#cfcbff")}this.strelka(e,f[0],f[1],this.po.yaw,13),d.forEach((y,_)=>{e.fillStyle=Ec,e.strokeStyle="#0b0838",e.lineWidth=3,e.beginPath(),e.arc(y[0],y[1],15,0,7),e.stroke(),e.fill(),e.fillStyle="#0b0838",e.font="750 17px "+l,e.textAlign="center",e.fillText(_+1,y[0],y[1]+1)})}spisok(){document.querySelectorAll("#kniz [data-m]").forEach(t=>t.setAttribute("aria-pressed",this.vybor===t.dataset.m)),wn("#kub").disabled=!this.T.length,wn("#kpod").textContent=this.vybor==="svoboda"||!this.T.length?"\u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u043A\u0430\u0440\u0442\u0443, \u0438 \u0442\u0443\u0434\u0430 \u043B\u044F\u0436\u0435\u0442 \u043C\u0430\u0440\u0448\u0440\u0443\u0442. \u0422\u043E\u0447\u0435\u043A \u043C\u043E\u0436\u043D\u043E \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E.":this.vybor?`${wr(this.T.length,"\u043C\u0435\u0441\u0442\u043E","\u043C\u0435\u0441\u0442\u0430","\u043C\u0435\u0441\u0442")} \u043F\u043E \u043F\u043E\u0440\u044F\u0434\u043A\u0443. \u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u043A\u0430\u0440\u0442\u0443, \u0447\u0442\u043E\u0431\u044B \u0434\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0441\u0432\u043E\u0451.`:`\u0412 \u043C\u0430\u0440\u0448\u0440\u0443\u0442\u0435 ${wr(this.T.length,"\u0442\u043E\u0447\u043A\u0430","\u0442\u043E\u0447\u043A\u0438","\u0442\u043E\u0447\u0435\u043A")}. \u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u0442\u043E\u0447\u043A\u0443, \u0447\u0442\u043E\u0431\u044B \u0443\u0431\u0440\u0430\u0442\u044C \u0435\u0451.`}shelk(t,e){let n=-1,s=24;if(this.T.forEach((r,o)=>{let l=this.e(r.x,r.z),a=Math.hypot(l[0]-t,l[1]-e);a<s&&(s=a,n=o)}),n>=0)this.T=this.T.filter((r,o)=>o!==n);else{let r=null;s=22;for(let[c,h]of this.zn){let u=Math.hypot(h[0]-t,h[1]-e);u<s&&(s=u,r=c)}let o=this.S,l=Tr((t-this.w/2)/o.k+o.x,-Ac,Ac),a=Tr((e-this.h/2)/o.k+o.z,-Ac,Ac);if(this.T.length>=30)return;this.T=[...this.T,r||{im:"\u0422\u0432\u043E\u044F \u0442\u043E\u0447\u043A\u0430",x:l,z:a,r:70,y:55,f:this.rajon(l,a)+" \u0440\u0430\u0439\u043E\u043D"}]}this.vybor=this.T.length?null:"svoboda",this.spisok(),this.ris()}mas(t,e=this.w/2,n=this.h/2){let s=this.S,r=(e-this.w/2)/s.k+s.x,o=(n-this.h/2)/s.k+s.z;s.k=Tr(s.k*t,this.min,.6),s.x=r-(e-this.w/2)/s.k,s.z=o-(n-this.h/2)/s.k,this.kraj()}kraj(){let t=this.S;t.x=Tr(t.x,-Yo,Yo),t.z=Tr(t.z,-Yo,Yo),this.ris()}vvod(){let t=this.kc,e=new Map,n=0,s=0,r=0,o=!1,l=c=>{let h=t.getBoundingClientRect();return[c.clientX-h.left,c.clientY-h.top]};t.addEventListener("pointerdown",c=>{t.setPointerCapture(c.pointerId);let h=l(c);e.set(c.pointerId,h),e.size===1?(n=0,o=!1,[s,r]=h):o=!0}),t.addEventListener("pointermove",c=>{let h=e.get(c.pointerId);if(!h)return;let u=l(c);if(e.size===1)n=Math.max(n,Math.hypot(u[0]-s,u[1]-r)),n>8&&(this.S.x-=(u[0]-h[0])/this.S.k,this.S.z-=(u[1]-h[1])/this.S.k,this.kraj());else{let d=[...e].find(([S])=>S!==c.pointerId)[1],f=Math.hypot(h[0]-d[0],h[1]-d[1]),x=Math.hypot(u[0]-d[0],u[1]-d[1]);this.S.x-=(u[0]-h[0])/2/this.S.k,this.S.z-=(u[1]-h[1])/2/this.S.k,f>10&&this.mas(x/f,(u[0]+d[0])/2,(u[1]+d[1])/2)}e.set(c.pointerId,u)});let a=c=>{e.has(c.pointerId)&&(e.delete(c.pointerId),!e.size&&!o&&n<=8&&c.type==="pointerup"&&this.shelk(s,r))};t.addEventListener("pointerup",a),t.addEventListener("pointercancel",a),t.addEventListener("wheel",c=>{c.preventDefault(),this.mas(Math.exp(-c.deltaY*(c.deltaMode?.05:.0016)),...l(c))},{passive:!1}),wn("#kpl").onclick=()=>this.mas(1.5),wn("#kmi").onclick=()=>this.mas(1/1.5),wn("#kzak").onclick=()=>this.zakr(),wn("#kub").onclick=()=>{this.T=[],this.vybor="svoboda",this.spisok(),this.ris()},document.querySelectorAll("#kniz [data-m]").forEach(c=>c.onclick=()=>{this.vzyat(c.dataset.m),this.spisok(),this.vmestit()}),wn("#klet").onclick=()=>{let c=this.T,h=this.vybor,u=c===this.T0;this.zakr(),u||this.lety?.(c,h)},addEventListener("keydown",c=>{if(this.otkryta){if(c.key==="Escape"){this.zakr();return}if(c.key==="Tab"){let h=[...this.kart.querySelectorAll("button:not(:disabled)")],u=h[0],d=h[h.length-1];c.shiftKey&&document.activeElement===u?(c.preventDefault(),d.focus()):!c.shiftKey&&document.activeElement===d&&(c.preventDefault(),u.focus())}}}),addEventListener("resize",()=>{this.otkryta&&this.razm()})}}});var ty=wp(()=>{sn();Id();Ld();Ud();Od();Ui();Ts();cu();cp();pp();gp();yp();Mp();xu();Sp();ou();var Te=i=>document.querySelector(i),Zo=i=>new Ft(i),ss=(i,t,e)=>new z(i,t,e),An=(i,t,e)=>Math.max(t,Math.min(e,i)),yi=i=>i*i*(3-2*i),$o=new URLSearchParams(location.search),Bi=matchMedia("(pointer:coarse)").matches,rs=matchMedia("(prefers-reduced-motion:reduce)").matches,ii=$o.get("q")==="low",Tp=$o.get("q")==="foto",Mi=Tp?{karta:4096,tap:4,otr:512,ms:0,cherez:!1,px:1,sloi:20,ten:2048,aa:0,isk:2500,sn:7e3}:ii?{karta:2048,tap:3,otr:256,ms:0,cherez:!0,px:1,sloi:8,ten:1024,aa:0,isk:1500,sn:2500}:Bi?{karta:2048,tap:5,otr:512,ms:0,cherez:!0,px:Math.min(devicePixelRatio,1.5),sloi:14,ten:2048,aa:2,isk:2500,sn:4e3}:{karta:4096,tap:7,otr:1024,ms:4,cherez:!1,px:Math.min(devicePixelRatio,1.6),sloi:24,ten:4096,aa:4,isk:4e3,sn:9e3},qt={rezh:Fi[$o.get("rezhim")]?$o.get("rezhim"):"noch",igra:!1,siurp:0,gotovo:!1},Jo=i=>new Promise(t=>setTimeout(t,i||0)),Ar=i=>{Te("#polosa i").style.transform=`scaleX(${i})`};async function K_(){let i=async(U,$)=>{let Lt=await fetch(U);if(!Lt.ok)throw Error(U);return Lt[$]()},t=0,e=U=>U.then($=>(Ar(++t/5*.6),$)),[n,s,r,o,l]=await Promise.all([e(i("dannye/karta.json","json")),e(i("dannye/plan.json","json")),e(i("dannye/dal.bin","arrayBuffer")),e(i("dannye/kot.json","json")),e(new po().loadAsync("kartinki/kover.webp"))]);l.colorSpace=un,l.anisotropy=8;let a=new uc({canvas:Te("#mir"),antialias:!1,powerPreference:"high-performance"});a.toneMapping=ys,a.shadowMap.enabled=!0,a.shadowMap.type=vs,a.shadowMap.autoUpdate=!1,a.info.autoReset=!1;let c=new $s,h=new Mn(60,1,.8,17e3);await Jo();let u=jd(n,c,Mi);Ar(.72),await Jo();let d=[],f=[],x=rp(n,c,d),S=op(c,x,f,n);S.dv.set(Fi[qt.rezh].most),Xd(n,c,u.MD,d);let g=qd(r,c,u.MD),p=Zd(s);Ar(.78),await Jo();let v=mp(n,d,f,g);Ar(.84),await Jo();let b=vp(c,n,v);{let U=[],$=[];for(let Et=0;Et<u.fon.length;Et+=2){U.push(u.fon[Et],8.6,u.fon[Et+1]);let he=.75+Ye()*.5;$.push(1.5*he,.82*he,.34*he)}for(let Et=0;Et<S.lamp.length;Et+=3)U.push(S.lamp[Et],S.lamp[Et+1],S.lamp[Et+2]),$.push(1.9,1.15,.55);Ho(c,U,$,900);let Lt=[],bt=[];for(let Et=0;Et<p.length;Et+=2){Lt.push(p[Et],9,p[Et+1]);let he=.7+Ye()*.6;bt.push(1.5*he,.8*he,.33*he)}Ho(c,Lt,bt,1100);let Dt=[],Pt=[];for(let Et=0;Et<S.gir.length;Et+=3)Dt.push(S.gir[Et],S.gir[Et+1],S.gir[Et+2]),Pt.push(1.7,.95,.35);Dt.length&&Ho(c,Dt,Pt,420)}Qd(c,u.mash);let M=_p(c,x),y=fp();c.add(y);let _=new Ue,m=new Ue;_.rotation.order="YXZ";let T=lp(l);T.rotation.y=Math.PI/2;let A=uu(o,Mi.sloi);A.G.position.set(0,.1,-.1);let w=new Ue;w.add(T),m.add(w,A.G),_.add(m),c.add(_);let R=[_];c.add(dp(Mi,R));let P=9,I=ss(1e9,0,0),L=U=>{if(P+=U,P<.4&&I.distanceTo(h.position)<300)return;P=0,I.copy(h.position),R.length=1;let $=ii?4500:Bi?4800:7600,Lt=Bi||ii?1e3:2200;for(let Dt of g.pl){let Pt=Math.hypot(Dt.x-h.position.x,Dt.z-h.position.z);Dt.m.visible=Pt<$,Dt.m.visible&&Pt>Lt&&R.push(Dt.m)}let bt=Bi||ii?330:560;for(let Dt of b){let Pt=Math.hypot(Dt.x-h.position.x,Dt.z-h.position.z),Et=Pt<bt;Dt.m[0].visible=Et,Dt.m[1].visible=!Et&&Pt<4200,Et?R.push(Dt.m[0]):Pt>Lt&&R.push(Dt.m[1])}},N=new vo("#fff",1);N.castShadow=!0,N.shadow.mapSize.set(Mi.ten,Mi.ten),Object.assign(N.shadow.camera,{left:-1e3,right:1e3,top:1e3,bottom:-1e3,near:100,far:4200}),N.shadow.bias=-6e-4,N.shadow.normalBias=1.2,N.target.position.set(150,0,0),c.add(N,N.target);let k=new go("#fff","#fff",1);c.add(k);let B=xp(c,Mi.sn),X=new bc(c,Mi.isk,ii?260:330),G=Fi[qt.rezh],q=null,st=null,at=0,Bt=0,W={},K=U=>{G=U,se.uNoch.value=U.noch,se.uOkna.value=U.okna,se.uSneg.value=U.sneg,se.uFlud.value=U.flud,se.uTum.value.fromArray(U.tum);for(let[$,Lt]of[["uTumC","tumC"],["uTumS","tumS"],["uSolC","solC"],["uNebo","nebo"],["uGor","gor"],["uObl","obl"],["uZem","zem"],["uVodC","vod"],["uSol","sol"]])se[$].value.copy(U[Lt]);se.uZv.value=U.zv,se.uDisk.value=U.disk,se.uLed.value=U.led,N.color.copy(U.solC),N.intensity=U.li,N.position.copy(U.sol).multiplyScalar(2200).add(N.target.position),k.color.copy(U.hs),k.groundColor.copy(U.hz),k.intensity=U.hi,a.toneMappingExposure=U.eks,dt.strength=U.bl,c.environmentIntensity=U.env,B.u.uSn.value=U.sneg_,B.m.visible=U.sneg_>.02,S.dv.set(U.most),M.forEach($=>$.g.visible=U.led<.3)},ot=new gc(a,new qe(4,4,{type:Qe,samples:Mi.aa}));ot.addPass(new xc(c,h));let dt=new yr(new it(256,256),.5,.62,1);ot.addPass(dt),ot.addPass(new vc);let lt=new mr(a),ht=new $s,jt=U=>{if(!W[U]){let $=G;K(Fi[U]);let Lt=se.uDisk.value;se.uDisk.value=0,ht.add(y),W[U]=lt.fromScene(ht,.02,.1,8e3).texture,c.add(y),se.uDisk.value=Lt,K($)}return W[U]};c.environment=jt(qt.rezh),K(Fi[qt.rezh]),a.shadowMap.needsUpdate=!0,Ar(.93),await Jo();let Ut=()=>document.querySelectorAll("[data-r]").forEach(U=>{let $=U.dataset.r===qt.rezh;U.setAttribute("aria-checked",$),$&&(Te("#vypv>.kn b").textContent=U.textContent.trim(),Te("#vypv>.kn path").setAttribute("d",{belaya:"M13 8.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zM13 2v2.5M13 21.5V24M2 13h2.5M21.5 13H24M5.2 5.2l1.8 1.8M19 19l1.8 1.8M20.8 5.2L19 7M7 19l-1.8 1.8",zima:"M13 2.5v21M3.9 7.750l18.2 10.5M22.1 7.750L3.9 18.250M10 4.5l3 3 3-3M10 21.5l3-3 3 3"}[qt.rezh]||"M21 15.5A9 9 0 0 1 10.5 5 9 9 0 1 0 21 15.5z"))}),Jt=U=>{U!==qt.rezh&&(q=G,qt.rezh=U,st=Fi[U],at=0,Bt=0,jt(U),Ut(),document.body.dataset.r=U)},Qt=Mi.px,rt=!ii,xt=()=>{let U=innerWidth,$=innerHeight;a.setPixelRatio(Qt),a.setSize(U,$,!1),ot.setPixelRatio(Qt),ot.setSize(U,$),dt.setSize(U*Qt/2,$*Qt/2),h.aspect=U/$,h.fov=U<$?74:60,h.updateProjectionMatrix(),se.uPx.value=$*Qt/900};addEventListener("resize",xt),xt(),dt.enabled=rt;let H=new Mc(v),Ot=()=>{H.dom[3]=innerWidth<innerHeight?-3.1:-3.42},pt=new Sc,Yt={},Rt=null,fe=!1,de=99,ve=!1;Ot(),H.yaw=H.dom[3],addEventListener("resize",Ot);let O=new wc(v,c,Bi),Ne=new Cc(s,Bi),ue=Te("#itog"),we=Te("#iz"),vt=[["perevorot",1.7],["bochka",1.5],["petlya",2],["potyag",1.9]],Me=null,$t=-1,te=-1;qt.tryukov=0;let D=ss(0,0,0),E=(U,$,Lt)=>(D.set(U,$,Lt).project(h),{x:(D.x+1)/2*innerWidth,y:(1-D.y)/2*innerHeight,szadi:D.z>1}),Y=()=>{let U=E(H.x,H.y+1.75,H.z),$=E(H.x,H.y+.1,H.z);return{x:U.x,y:U.y,r:Math.max(46,Math.hypot(U.x-$.x,U.y-$.y)*.8),cy:(U.y+$.y)/2}},ut=U=>{let $=Y();return Math.hypot(U.clientX-$.x,U.clientY-$.cy)<$.r},nt=0,gt=()=>{let U;do U=Math.random()*6|0;while(U===te);te=U,qt.myau=U,pt.myau(U),Te("#myau").textContent=["\u041C\u044F\u0443!","\u041C\u044F?","\u041C\u044F\u044F\u044F\u0443!","\u041C\u044F\u0432!","\u041C\u0440\u0440\u043C\u044F\u0443!","\u0423\u0440\u0440\u043C\u044F!"][U],Te("#myau").classList.add("vid"),nt=1.5},_t=U=>{if(!Me){if(U===void 0){do U=Math.random()*4|0;while(U===$t);rs&&(U=3)}$t=U,Me={n:U,t:0,d:vt[U][1]},qt.tryukov++,qt.tryuk=vt[U][0],gt()}},tt=()=>{w.rotation.z=0,m.rotation.x=0,m.position.z=0,A.G.scale.set(1,1,1),A.G.position.y=.1},et=U=>{if(!Me)return;Me.t+=U;let $=An(Me.t/Me.d,0,1);if($>=1){tt(),Me=null;return}let Lt=yi($),bt=Math.sin($*Math.PI);if(Me.n===0)A.G.position.y=.1+bt*2.1,w.rotation.z=yi(An(($-.14)/.68,0,1))*6.2832;else if(Me.n===1)m.rotation.z+=Lt*6.2832,m.position.y+=bt*.7;else if(Me.n===2){let Dt=Lt*6.2832,Pt=2.1;m.rotation.x=Dt,m.position.y+=Pt*(1-Math.cos(Dt)),m.position.z=-Pt*Math.sin(Dt)}else{let Dt=Math.min(1,Math.sin($*Math.PI)*1.5);A.G.scale.set(1-.06*Dt,1-.26*Dt,1+.34*Dt)}},yt=()=>{de=0,H.sam=!1,H.tempo=0},zt={ArrowLeft:"l",KeyA:"l",ArrowRight:"p",KeyD:"p",ArrowUp:"v",KeyW:"v",ArrowDown:"n",KeyS:"n",ShiftLeft:"b",ShiftRight:"b",Space:"b"};addEventListener("keydown",U=>{if(!qt.igra||Ne.otkryta||U.target.closest?.("dialog,.menu"))return;if(U.code==="KeyT"&&!U.repeat){_t();return}let $=zt[U.code];$&&(U.code==="Space"&&U.target.closest?.("button")||(U.preventDefault(),Yt[$]=1,$!=="b"&&yt()))}),addEventListener("keyup",U=>{let $=zt[U.code];$&&(Yt[$]=0)}),addEventListener("blur",()=>{for(let U in Yt)Yt[U]=0});let F=Te("#mir"),Q=Te("#dj");F.addEventListener("pointermove",U=>{if(Rt&&Rt.id===U.pointerId){let $=U.clientX-Rt.x,Lt=U.clientY-Rt.y,bt=Math.hypot($,Lt),Dt=64;if(!Rt.d&&bt<12)return;Rt.d=1,bt>Dt&&($*=Dt/bt,Lt*=Dt/bt),Rt.tx=$/Dt,Rt.ty=-Lt/Dt,Q.hidden=!1,Q.lastElementChild.style.transform=`translate(${$}px,${Lt}px)`,yt()}else U.pointerType==="mouse"&&F.classList.toggle("kot",ut(U))}),F.addEventListener("pointerdown",U=>{if(U.button)return;let $=ut(U);if(!qt.igra){$&&qt.gotovo&&_t();return}if(F.setPointerCapture(U.pointerId),Rt){fe=U.pointerId;return}Rt={id:U.pointerId,x:U.clientX,y:U.clientY,tx:0,ty:0,kot:$},Q.style.left=U.clientX+"px",Q.style.top=U.clientY+"px",Q.lastElementChild.style.transform="",Q.hidden=$,F.classList.add("ved")});let ft=U=>{Rt&&Rt.id===U.pointerId&&(Rt.kot&&!Rt.d&&U.type==="pointerup"&&_t(),Rt=null,Q.hidden=!0,F.classList.remove("ved")),fe===U.pointerId&&(fe=!1)};addEventListener("pointerup",ft),addEventListener("pointercancel",ft);let mt=Te("#bystro");mt.addEventListener("pointerdown",U=>{ve=!0});for(let U of["pointerup","pointercancel","pointerleave","lostpointercapture"])mt.addEventListener(U,()=>ve=!1);mt.addEventListener("keydown",U=>{(U.code==="Space"||U.code==="Enter")&&(U.preventDefault(),ve=!0)});for(let U of["keyup","blur"])mt.addEventListener(U,()=>ve=!1);mt.addEventListener("contextmenu",U=>U.preventDefault()),document.querySelectorAll("[data-r]").forEach(U=>U.onclick=()=>{Jt(U.dataset.r)}),Ut(),document.body.dataset.r=qt.rezh,document.addEventListener("visibilitychange",()=>pt.tish(document.hidden)),Te("#zvuk").onclick=U=>{let $=!pt.on;pt.vkl($),U.currentTarget.setAttribute("aria-pressed",$)};{let U=[...document.querySelectorAll(".vyp")],$=bt=>U.forEach(Dt=>{let Pt=Dt.lastElementChild;Pt.hidden||(Pt.hidden=!0,Dt.firstElementChild.setAttribute("aria-expanded",!1),bt&&Dt.firstElementChild.focus())});for(let bt of U){let Dt=bt.firstElementChild,Pt=bt.lastElementChild;Dt.onclick=()=>{let Et=Pt.hidden;$(),Pt.hidden=!Et,Dt.setAttribute("aria-expanded",Et),Et&&(Pt.querySelector("[aria-checked=true]")||Pt.querySelector("button")).focus({preventScroll:!0})},Pt.addEventListener("click",Et=>{Et.target.closest("[role=menuitemradio]")&&($(),qt.igra&&F.focus())}),Pt.addEventListener("keydown",Et=>{let he=Et.code==="ArrowDown"?1:Et.code==="ArrowUp"?-1:0;if(!he)return;Et.preventDefault();let Ct=[...Pt.querySelectorAll("button")].filter(ae=>!ae.hidden);Ct[(Ct.indexOf(document.activeElement)+he+Ct.length)%Ct.length].focus()})}addEventListener("pointerdown",bt=>{bt.target.closest?.(".vyp")||$()},!0),addEventListener("keydown",bt=>{bt.key==="Escape"&&$(1)});let Lt=()=>document.querySelectorAll("[data-n]").forEach(bt=>{let Dt=bt.dataset.n===pt.n;bt.setAttribute("aria-checked",Dt),Dt&&(Te("#vypm>.kn b").textContent=bt.textContent.trim())});Lt(),document.querySelectorAll("[data-n]").forEach(bt=>bt.onclick=()=>{pt.nastr(bt.dataset.n),Lt()}),pt.naTrek=bt=>{Te("#trek").textContent=`${bt[1]}, ${bt[2]}`,Te("#trek").hidden=Te("#sled").hidden=!1},Te("#sled").onclick=()=>pt.dalshe(1.2)}addEventListener("click",()=>{pt.g||(pt.start(),qt.igra||(Me?pt.myau(te):gt()))},{capture:!0,once:!0}),Te("#izk").onclick=()=>we.showModal(),Te("#izz").onclick=()=>we.close(),we.onclick=U=>{U.target===we&&we.close()};let St=Te("#nadpis"),wt=0,Kt=(U,$=5)=>{St.textContent=U,St.classList.add("vid"),wt=$},ct=0,ce="top",Ht=0,At=7,pe=[];document.querySelectorAll("#marsh [data-m]").forEach(U=>U.onclick=()=>{ce=U.dataset.m,document.querySelectorAll("#marsh [data-m]").forEach($=>$.setAttribute("aria-pressed",$===U))});let Fe=Te("#mesto"),$e=0,Er=U=>{Fe.firstElementChild.textContent=U.im,Fe.lastElementChild.textContent=U.f,Fe.lastElementChild.hidden=!U.f,Fe.classList.add("vid"),$e=9.5,(U.ish||U).kogda=se.uT.value},si=()=>{Te("#hod").textContent=O.P&&!O.kon?`${Math.min($e>0&&O.ob?O.ob:O.ob+1,O.vsego)} \u0438\u0437 ${O.vsego}`:""},jo=(U,$)=>{qt.vybor=$,Ht={put:H.put,t:se.uT.value,tr:qt.tryukov,si:qt.siurp},H.sam=!0,de=99,H.tempo=0,U&&U.length?O.start(U,H):(O.stop(),H.blizh()),si(),H.zast=0},Qo=()=>{let U=(H.put-Ht.put)/1e3,$=Math.max(1,Math.round((se.uT.value-Ht.t)/60)),Lt=[[U.toFixed(1).replace(".",","),"\u043A\u0438\u043B\u043E\u043C\u0435\u0442\u0440\u0430"],[$,wr($,"\u043C\u0438\u043D\u0443\u0442\u0430","\u043C\u0438\u043D\u0443\u0442\u044B","\u043C\u0438\u043D\u0443\u0442").replace(/^\d+\s*/,"")],[O.vsego,wr(O.vsego,"\u043C\u0435\u0441\u0442\u043E","\u043C\u0435\u0441\u0442\u0430","\u043C\u0435\u0441\u0442").replace(/^\d+\s*/,"")],[qt.tryukov-Ht.tr,wr(qt.tryukov-Ht.tr,"\u0442\u0440\u044E\u043A","\u0442\u0440\u044E\u043A\u0430","\u0442\u0440\u044E\u043A\u043E\u0432").replace(/^\d+\s*/,"")]];Te("#itt").textContent=(qt.vybor?`\u041C\u0430\u0440\u0448\u0440\u0443\u0442 \xAB${Sr[qt.vybor][0]}\xBB \u043F\u0440\u043E\u0439\u0434\u0435\u043D.`:"\u0422\u0432\u043E\u0439 \u043C\u0430\u0440\u0448\u0440\u0443\u0442 \u043F\u0440\u043E\u0439\u0434\u0435\u043D.")+(qt.siurp?qt.siurp<5?` \u0421\u044E\u0440\u043F\u0440\u0438\u0437\u043E\u0432 \u043D\u0430\u0439\u0434\u0435\u043D\u043E: ${qt.siurp} \u0438\u0437 5.`:" \u0412\u0441\u0435 \u043F\u044F\u0442\u044C \u0441\u044E\u0440\u043F\u0440\u0438\u0437\u043E\u0432 \u043D\u0430\u0439\u0434\u0435\u043D\u044B.":" \u0412 \u0433\u043E\u0440\u043E\u0434\u0435 \u0441\u043F\u0440\u044F\u0442\u0430\u043D\u043E \u043F\u044F\u0442\u044C \u0441\u044E\u0440\u043F\u0440\u0438\u0437\u043E\u0432: \u0437\u0430\u0433\u043B\u044F\u0434\u044B\u0432\u0430\u0439 \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u0443 \u043E\u0442 \u043C\u0430\u0440\u0448\u0440\u0443\u0442\u0430."),Te("#ciferki").replaceChildren(...Lt.map(([bt,Dt])=>{let Pt=document.createElement("div"),Et=document.createElement("dt"),he=document.createElement("dd");return Et.textContent=Dt,he.textContent=bt,Pt.append(Et,he),Pt})),O.stop(),si(),H.tempo=0,H.blizh(),Fe.classList.remove("vid"),$e=0,gt(),ue.showModal()};Te("#itz").onclick=()=>ue.close(),Te("#itm").onclick=()=>{ue.close(),Ne.otkr(H,O)},ue.addEventListener("close",()=>F.focus()),Te("#mini").onclick=Te("#mar").onclick=()=>Ne.otkr(H,O),Ne.zakryli=()=>F.focus(),Ne.lety=(U,$)=>jo(U,$),Te("#poletel").onclick=()=>{if(!qt.gotovo||qt.igra)return;qt.igra=!0,At=5,document.body.classList.add("igra"),pt.start(),F.focus();let U=Sr[ce][1];jo(U&&U.map($=>hn[$]),ce)};let Ko=()=>Kt(Bi?"\u0417\u0430\u0436\u043C\u0438 \u0438 \u0432\u0435\u0434\u0438: \u043A\u043E\u0432\u0451\u0440 \u043F\u043E\u043B\u0435\u0442\u0438\u0442 \u0442\u0443\u0434\u0430. \u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u0411\u0430\u0440\u0441\u0438\u043A\u0430: \u043E\u043D \u043F\u043E\u043A\u0430\u0436\u0435\u0442 \u0442\u0440\u044E\u043A":"\u0417\u0430\u0436\u043C\u0438 \u0438 \u0432\u0435\u0434\u0438 \u0438\u043B\u0438 \u043B\u0435\u0442\u0438 \u0441\u0442\u0440\u0435\u043B\u043A\u0430\u043C\u0438. \u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u0411\u0430\u0440\u0441\u0438\u043A\u0430 \u0438\u043B\u0438 T: \u043E\u043D \u043F\u043E\u043A\u0430\u0436\u0435\u0442 \u0442\u0440\u044E\u043A",8),ri=Te("#znak"),Es=Te("#znak span"),Cr=Te("#myau"),os=Te("#metka"),as=0,ta=U=>{let $=innerWidth,Lt=innerHeight,bt=Y(),Dt=$<Lt;qt.igra&&At>0&&(At-=U)<=0&&Ko();let Pt=qt.gotovo&&(qt.igra?At>0&&ct>.75:!0)&&!Me;if(ri.classList.toggle("vid",Pt),Pt){let Ct=bt.x+bt.r*.5,ae=bt.y-bt.r*.12;ri.style.transform=`translate(${Ct.toFixed(1)}px,${ae.toFixed(1)}px)`,Es.style.left=Math.min(4,$-(qt.igra&&Lt<560&&!Dt?228:16)-Es.offsetWidth-Ct).toFixed(0)+"px"}nt>0&&(nt-=U)<=0&&Cr.classList.remove("vid"),nt>0&&(Cr.style.transform=`translate(${Math.min($-150,bt.x+bt.r*.95).toFixed(1)}px,${Math.max(Lt<560&&!Dt&&wt>0?150:90,bt.y-84).toFixed(1)}px)`),$e>0&&($e-=U)<=0&&(Fe.classList.remove("vid"),si());let Et=qt.igra&&!document.querySelector("#myau.vid")&&!document.querySelector(".menu:not([hidden])")&&At<=0&&$e<=0&&O.P&&!O.kon&&O.sled(),he=!1;if(Et){let Ct=Math.hypot(Et.x-H.x,Et.z-H.z);if(Ct>Et.r+130){he=!0;let ae=E(Et.x,Et.y+18,Et.z),Vt=ae.x,re=ae.y;ae.szadi&&(Vt=Vt<$/2?$:0,re=Lt*.55);let Ge=os.offsetWidth/2+12,Ve=Dt?330:$e>0||wt>0?170:96;re=An(re,Ve,Lt-(Dt?190:120)),Vt=An(Vt,re<360&&!Dt?250+Ge:Ge,$-Ge),os.style.transform=`translate(${Vt.toFixed(1)}px,${re.toFixed(1)}px) translate(-50%,-100%)`,(as-=U)<0&&(as=.25,os.textContent=`${Et.im}, ${Ct<950?Math.round(Ct/50)*50+" \u043C":(Ct/1e3).toFixed(1).replace(".",",")+" \u043A\u043C"}`)}}os.classList.toggle("vid",he),qt.igra&&Ne.mini(U,H,O)},zi=Zo("#ffc44d"),Pn=[],Rc=()=>{qt.siurp++,pt.zvon(),Kt(`\u0421\u044E\u0440\u043F\u0440\u0438\u0437 ${qt.siurp} \u0438\u0437 5`,4.5)},Rr=(U,$,Lt,bt,Dt,Pt,Et,he=0)=>{for(let Ct=0;Ct<Dt;Ct++){let ae=Math.random()*6.283,Vt=Math.acos(2*Math.random()-1),re=Pt*(.55+.45*Math.random());X.add(U,$,Lt,Math.sin(Vt)*Math.cos(ae)*re,Math.cos(Vt)*re+he,Math.sin(Vt)*Math.sin(ae)*re,bt,se.uT.value,Et*(.6+.4*Math.random()))}},kn=mu(x,Zo("#ffca55"));{let U=Ke(new dn({color:"#ffb52e",metalness:.35,roughness:.32,side:Je}),{key:"flyuger",em:"totalEmissiveRadiance+=diffuseColor.rgb*(.22+.35*uNoch);"});kn.traverse($=>{$.isMesh&&($.material=U)})}kn.scale.setScalar(.17),kn.position.set(93,72.75,172),c.add(kn),Pn.push({x:93,y:75,z:172,r:36,shag(U,$){if(U<0){kn.rotation.y=Math.sin(se.uT.value*.4)*.6;return}let Lt=yi(An(U/2.5,0,1)),bt=U*1.1,Dt=9+2*Math.sin(U*.7),Pt=ss(H.x+Math.cos(bt)*Dt,H.y+2.2+Math.sin(U*1.7)*1.6,H.z+Math.sin(bt)*Dt);if(U>46){let Ct=yi(An((U-46)/4,0,1));Pt.lerp(ss(93,75.5,172),Ct)}let Et=kn.position.clone();kn.position.lerp(Pt,U<2.5?Lt*.12:.25);let he=kn.position.clone().sub(Et);he.lengthSq()>1e-5&&(kn.rotation.y=Math.atan2(-he.z,he.x)),U<50&&Math.random()<.8&&X.add(Et.x,Et.y,Et.z,Math.random()-.5,-.6,Math.random()-.5,zi,se.uT.value,1.8)}});let Gn=mu(x,Zo("#d3122c"));Gn.position.set(190,-14,-520),Gn.scale.setScalar(1.7),Gn.visible=!1,c.add(Gn),Pn.push({x:56,y:22,z:-240,r:38,shag(U){if(U<0)return;Gn.visible=!0;let $=yi(An(U/6,0,1)),Lt=U*.035;Gn.position.set(190+Math.cos(Lt)*90-90,(se.uLed.value*8-1)*$-14*(1-$)+Math.sin(U*.8)*.35,-520+Math.sin(Lt)*-90),Gn.rotation.set(Math.sin(U*.7)*.02,Lt+Math.PI/2,Math.sin(U*.9)*.025);let bt=yi(An((U-3)/5,0,1));Gn.userData.par.scale.set(1,.06+.94*bt,1),U<14&&Math.random()<.7&&X.add(Gn.position.x+(Math.random()-.5)*50,4+Math.random()*46*$,Gn.position.z+(Math.random()-.5)*20,0,1.5,0,zi,se.uT.value,3)}});{let U=null;for(let Vt of n.b){if(!Vt[0])continue;let re=Ze(Vt[4][0]),Ge=0,Ve=0;for(let Le of re)Ge+=Le[0],Ve+=Le[1];Ge/=re.length,Ve/=re.length;let bi=Math.hypot(Ge-250,Ve-75);if(bi>150)continue;let mn=3+Vt[1]/10+Vt[2]/10,En=0;if(re.forEach((Le,ea)=>{let Lr=re[(ea+1)%re.length];En+=Le[0]*Lr[1]-Lr[0]*Le[1]}),En=Math.abs(En)/2,mn<20||mn>34||En<300||v.h(Ge,Ve)<12)continue;let Ir=mn-bi*.06;(!U||Ir>U.o)&&(U={x:Ge,z:Ve,h:mn,o:Ir})}U=U||{x:250,z:75,h:30};let $=new Ue,Lt=new qn,bt=U.h+.6;$.position.set(U.x,bt,U.z),Lt.box("most","#7a4a35",0,-.5,0,15,.6,9);for(let Vt of[-7,7])for(let re of[-4,4])Lt.box("most","#5b3a2a",Vt,-4,re,.4,8,.4),Lt.box("most","#5b3a2a",Vt,1.9,re,.16,4.6,.16);Lt.mesh(x,$),c.add($);let Dt=[],Pt=[],Et=[[2.4,.5,.4],[2.2,1.5,.3],[.5,1.7,1.9],[1.9,.6,1.8],[.7,2,.7]],he=(Vt,re)=>{for(let Ge=0;Ge<=12;Ge++){let Ve=Ge/12;Dt.push(U.x+Vt[0]+(re[0]-Vt[0])*Ve,bt+4.1-Math.sin(Ve*Math.PI)*.8,U.z+Vt[1]+(re[1]-Vt[1])*Ve),Pt.push(...Et[Ge%5])}};he([-7,-4],[7,-4]),he([7,-4],[7,4]),he([7,4],[-7,4]),he([-7,4],[-7,-4]),Ho(c,Dt,Pt,330);let Ct=[0,1,2,3,4].map(Vt=>{let re=uu(o,ii?3:6);return re.G.position.set((Vt-2)*2.7,-.15,Vt%2?1.1:-1),re.G.rotation.y=Math.PI,re.G.scale.setScalar(1.15),$.add(re.G),re});$.userData.k=Ct,qt.krysha=[U.x,bt,U.z],v.scena=[U.x,U.z,bt];let ae=v.h;v.h=(Vt,re)=>Math.abs(Vt-U.x)<8.5&&Math.abs(re-U.z)<5.5?Math.max(ae(Vt,re),bt+3.4):ae(Vt,re),Pn.push({x:U.x,y:bt+2,z:U.z,r:48,shag(Vt){let re=se.uT.value,Ge=Math.hypot(H.x-U.x,H.z-U.z)<420;$.visible=Ge||!0,Ct.forEach((Ve,bi)=>{if(Ve.G.visible=Ge,!Ge)return;let mn=Vt<0?.12:1,En=re*(Vt<0?1.4:7.4)+bi*(Vt<0?1:0);Ve.G.position.y=-.15+Math.abs(Math.sin(En/2))*.75*mn,Ve.G.rotation.z=Math.sin(En/2)*.24*mn,Ve.G.rotation.y=Math.PI+(Vt>0?Math.floor(re*.59)%4===3?re*7.4:Math.sin(En/4+bi)*.5:0),Ve.gol.rotation.z=Math.sin(En/2+1)*.3*mn}),Vt>0&&Vt<25&&Math.random()<.4&&X.add(U.x+(Math.random()-.5)*14,bt+4,U.z+(Math.random()-.5)*8,(Math.random()-.5)*3,3,(Math.random()-.5)*3,Zo().setHSL(Math.random(),.9,.6),re,2)}})}Pn.push({x:-48,y:92,z:547,r:62,shag(U){if(U<0)return;let $=yi(An(U/5,0,1))*(U>80?yi(An((95-U)/15,0,1)):1),Lt=An((G.noch-.2)/.6,0,1);se.uSiy.value=$*Lt,se.uRad.value=$*(1-Lt),U<6&&Math.random()<.9&&Rr(-48,104,547,zi,3,14,2.4)}});let Pr=0;Pn.push({x:504,y:104,z:-1234,r:62,shag(U,$){if(!(U<0||U>26)&&(Pr-=$,Pr<0)){Pr=.38+Math.random()*.5;let Lt=Math.random()*6.283,bt=70+Math.random()*110,Dt=Zo().setHSL(Math.random(),.95,.58);Rr(504+Math.cos(Lt)*bt,120+Math.random()*75,-1234+Math.sin(Lt)*bt,Dt.multiplyScalar(G.noch>.5?1.6:2.2),ii?60:Bi?130:210,30,2.6,2),pt.buh()}}}),Pn.forEach(U=>U.t=-1);let ls=0,Pc=ss(0,0,0),C=ss(0,0,0),V=H.yaw,j=9,Z=!0,J=$o.get("kadr");J&&(window.__kadr=J.split(",").map(Number));let Mt=0,kt=0,Tt=U=>{ct=qt.igra?Math.min(1,ct+U/(rs?.01:2.6)):0;let $=yi(ct),Lt=innerWidth<innerHeight,bt=Le=>1-Math.exp(-Le*U),Dt=V-H.yaw;Dt=Math.atan2(Math.sin(Dt),Math.cos(Dt)),V=H.yaw+Dt*Math.exp(-3.1*U);let Pt=0,Et=0;if(qt.igra&&O.P&&!Rt){let Le=O.vid(H);if(Le){let ea=Math.atan2(-(Le.m.x-H.x),-(Le.m.z-H.z))-V,Lr=Math.atan2(Math.sin(ea),Math.cos(ea));Pt=Math.sign(Lr)*An(Math.abs(Lr)-(Lt?.17:.3),0,1.75)*Le.w,Et=An(Math.atan2(H.y-(Le.m.vv||20)*.5,Math.max(30,Math.hypot(Le.m.x-H.x,Le.m.z-H.z)))-.1,0,.34)*Le.w}}ls+=(Pt-ls)*bt(1.7),Mt+=(Et-Mt)*bt(1.7),kt+=((Me&&Me.n<3?1:0)-kt)*bt(4);let he=(Lt?10.5:8.6)+kt*3.4+(H.v-25)*.05,Ct=V+ls+(1-$)*(Math.PI-.62),ae=he*$+(Lt?8.4:6.2)*(1-$),Vt=(3+H.pit*-1.6)*$+(Lt?1.9:1.3)*(1-$),re=ae,Ge=Math.sin(Ct),Ve=Math.cos(Ct);for(let Le=1.5;Le<=ae+.8;Le+=.8)if(v.bit(H.x+Ge*Le,H.y+Vt*Le/ae-1.2,H.z+Ve*Le)){re=Math.max(1.6,Le-1.4);break}j+=(re-j)*bt(re<j?14:2.2);let bi=j/ae;h.position.set(H.x+Ge*j,Math.max(1.4,H.y+Vt*(.35+.65*bi)+(1-bi)*1.2),H.z+Ve*j);let mn=Lt?0:-1.72*(1-$),En=ss(H.x-Math.sin(H.yaw+ls)*7*$+Math.cos(Ct)*mn,H.y-Math.tan(Mt)*(he+7)*$+(1.5+H.pit*5)*$+(Lt?1.05:1)*(1-$),H.z-Math.cos(H.yaw+ls)*7*$-Math.sin(Ct)*mn);Z&&(C.copy(En),Z=!1),C.lerp(En,qt.igra?bt(9):1),C.distanceTo(En)>6&&C.lerp(En,.5),h.up.set(0,1,0),h.lookAt(C),h.rotateZ(rs?0:-H.kr*.07*$);let Ir=(Lt?74:60)+(rs?0:An((H.v-28)/30,0,1)*11);if(Math.abs(h.fov-Ir)>.05&&(h.fov+=(Ir-h.fov)*bt(3),h.updateProjectionMatrix()),J){let Le=window.__kadr||[0,60,0,1,60,0];h.position.set(Le[0],Le[1],Le[2]),h.lookAt(Le[3],Le[4],Le[5])}},It=0,Zt=0,ee=0,_e=0,Wt=ss(0,0,0),ge=U=>{se.uT.value+=U;let $=se.uT.value;de+=U;let Lt=0,bt=0,Dt=!1;qt.igra&&(Rt&&Rt.d?(Lt=Rt.tx,bt=Rt.ty,de=0):(Yt.l||Yt.p||Yt.v||Yt.n)&&(Lt=(Yt.p?1:0)-(Yt.l?1:0),bt=(Yt.v?1:0)-(Yt.n?1:0),de=0),Dt=!!(Yt.b||ve||fe!==!1));let Pt=O.P&&!O.kon;if(qt.igra&&!H.sam&&de>(Pt?2.5:11)&&(Pt||H.blizh(),H.sam=!0),H.sam&&qt.igra&&(Pt?[Lt,bt]=O.avto(H,Dt):(H.tempo=0,[Lt,bt]=H.avto())),qt.igra){let Ct=O.shag(U,H);Ct>=0&&(pe.push(O.M[Ct].im),Ct===O.vsego-1&&(si.k=1),si());let ae=O.P&&O.podlet(U,H);if(ae&&(Er(ae),si()),O.P&&O.kon&&O.ob>=O.vsego&&$e<4&&Qo(),!O.P&&$e<=0&&(_e+=U)>.4){_e=0;for(let Vt of Object.values(hn))if(Math.hypot(Vt.x-H.x,Vt.z-H.z)<Vt.r+70&&!($-Vt.kogda<60)){Er(Vt);break}}Math.hypot(H.x-N.target.position.x,H.z-N.target.position.z)>(Bi||ii?600:480)&&!st&&(N.target.position.set(H.x-Math.sin(H.yaw)*250,0,H.z-Math.cos(H.yaw)*250),N.position.copy(G.sol).multiplyScalar(2200).add(N.target.position),a.shadowMap.needsUpdate=!0)}qt.sam=H.sam,qt.igra?H.shag(U,Lt,bt,Dt):H.visit($,rs?0:1),_.position.set(H.x,H.y,H.z),_.rotation.set(H.pit*.75,H.yaw,-H.kr*.5);let Et=rs?.3:1;for(m.position.y=Math.sin($*1.5)*.09*Et,m.rotation.z=Math.sin($*1.1)*.025*Et+(Math.random()-.5)*.05*H.udar,et(U),ee=qt.igra?($%13>10.2?Math.sin(($%13-10.2)/2.8*Math.PI)*1.15:0)-H.kr*.35:Math.sin($*.5)*.18-.55,A.gol.rotation.y+=(ee-A.gol.rotation.y)*(1-Math.exp(-5*U)),A.gol.rotation.z=Math.sin($*.9)*.05,A.gol.rotation.x=-H.pit*.3+Math.sin($*.7)*.03,It+=U*(rs?8:26+H.v*.9);It>1;)It--,Wt.set((Math.random()-.5)*3.2,-.05,2.5+Math.random()*.6).applyEuler(_.rotation).add(_.position),X.add(Wt.x,Wt.y,Wt.z,(Math.random()-.5)*.8,-.35-Math.random()*.5,(Math.random()-.5)*.8,zi,$,1.2+Math.random()*1.8);Zt+=U;let he=Zt>.16;he&&(Zt=0);for(let Ct of Pn){if(Ct.t<0&&qt.igra){let ae=Math.hypot(H.x-Ct.x,H.y-Ct.y,H.z-Ct.z);if(ae<Ct.r&&ct>.9)Ct.t=0,Rc();else if(he&&ae<900){let Vt=Math.random()*6.28;X.add(Ct.x+Math.cos(Vt)*7,Ct.y+Math.random()*9-2,Ct.z+Math.sin(Vt)*7,-Math.cos(Vt),2.5,-Math.sin(Vt),zi,$,2.6)}}Ct.t>=0&&(Ct.t+=U),Ct.shag(Ct.t,U)}for(let Ct of M){let ae=Ct.L||(Ct.L=Ct.c.getLength()),Vt=(Ct.f+$*Ct.v/ae)%2,re=Vt>1?2-Vt:Vt,Ge=Ct.c.getPointAt(re),Ve=Ct.c.getTangentAt(re);Vt>1&&Ve.negate(),Ct.g.position.set(Ge.x,.1+Math.sin($*1.3+Ct.f*9)*.08,Ge.z);let mn=Math.atan2(-Ve.z,Ve.x)-Ct.g.rotation.y;mn=Math.atan2(Math.sin(mn),Math.cos(mn)),Ct.g.rotation.y+=mn*Math.min(1,U*1.2)}st&&(at=Math.min(1,at+U/(rs?.05:2.6)),at>.5&&!Bt&&(Bt=1,c.environment=W[qt.rezh],a.shadowMap.needsUpdate=!0),K(up(q,st,yi(at))),at>=1&&(K(Fi[qt.rezh]),st=null,a.shadowMap.needsUpdate=!0)),X.upd(),pt.veter(An((H.v-10)/50,0,1),0),wt>0&&(wt-=U)<=0&&St.classList.remove("vid")},Be=0,Ie=0,Pe=performance.now(),rn=0,Gt=0,ln=0,Ae=()=>{if(requestAnimationFrame(Ae),document.hidden){Pe=performance.now();return}let U=performance.now(),$=(U-Pe)/1e3;if(Pe=U,(Ne.otkryta||ue.open||we.open)&&!J)return;let Lt=Math.min($,ii?1:.12);if(ge(Lt),Tt(Lt),L(Lt),h.updateMatrixWorld(),ta(Lt),!(J&&Be===window.__kadr&&++Ie>2)&&(J&&Be!==window.__kadr&&(Be=window.__kadr,Ie=0),!(window.__redko&&!window.__risui)&&(window.__risui=0,a.info.reset(),ot.render(),ln++,J&&Ie===2&&(window.__snimok=[window.__kadr,a.domElement.toDataURL("image/jpeg",.88)]),!Tp&&!ii&&$<.5&&(Gt+=$,++rn===50)))){let bt=Gt/50;Gt=rn=0,bt>.027&&Qt>.75?(Qt=Math.max(.75,Qt*.84),xt()):bt>.03&&dt.enabled&&(dt.enabled=!1)}};Mi.aa===0&&(dt.enabled=!0),K(Fi[qt.rezh]),window.__igra={sc:c,R:a,po:H,tv:v,zv:pt,vd:O,ka:Ne,tryuk:_t,cam:h,pokaz:pe,MAR:Sr,MESTA:hn,get tk(){return Me},get s(){return{bk:ve,x:H.x,y:H.y,z:H.z,yaw:H.yaw,v:H.v,sam:H.sam,udar:H.udar,put:H.put,h:v.h(H.x,H.z),bit:H.y<v.h(H.x,H.z)||!!v.most(H.x,H.y,H.z,0),siurp:qt.siurp,rezh:qt.rezh,igra:qt.igra,kadrov:ln,t:se.uT.value,krysha:qt.krysha,tri:a.info.render.triangles,vyz:a.info.render.calls}}},Ar(1),Ae(),qt.gotovo=!0,document.body.classList.add("gotovo"),Te("#poletel").disabled=!1}K_().catch(i=>{console.error(i),Te("#oshibka").hidden=!1,Te("#polosa").hidden=!0})});export default ty();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
