(()=>{var Sd=Object.defineProperty;var bd=(i,t)=>{for(var e in t)Sd(i,e,{get:t[e],enumerable:!0})};var Eh=0,Cl=1,Ah=2;var _r=1,Rh=2,bs=3,yi=0,Ke=1,ze=2,Hi=0,Ts=1,yr=2,Pl=3,Il=4,Ch=5;var Wi=100,Ph=101,Ih=102,Lh=103,Dh=104,Nh=200,Uh=201,Fh=202,Oh=203,Ll=204,Dl=205,Bh=206,zh=207,kh=208,Gh=209,Vh=210,Hh=211,Wh=212,Xh=213,qh=214,pa=0,ma=1,ga=2,fs=3,va=4,xa=5,_a=6,ya=7,Nl=0,Yh=1,Zh=2,Xn=0,Ul=1,Fl=2,Ol=3,Bl=4,zl=5,kl=6,Gl=7;var Vl=300,ai=301,Mi=302,Mr=303,Sr=304,Di=1e3,bn=1001,Ma=1002,Ie=1003,Ja=1004;var Hl=1005;var Xe=1006,Kh=1007;var oi=1008;var _n=1009,Wl=1010,Xl=1011,ws=1012,$a=1013,Nn=1014,wn=1015,Un=1016,Qa=1017,ja=1018,Xi=1020,ql=35902,Yl=35899,Zl=1021,Kl=1022,Fn=1023,Gn=1026,qn=1027,Jl=1028,to=1029,Si=1030,eo=1031;var no=1033,br=33776,Tr=33777,wr=33778,Er=33779,io=35840,so=35841,ro=35842,ao=35843,oo=36196,lo=37492,co=37496,ho=37488,uo=37489,Ar=37490,fo=37491,po=37808,mo=37809,go=37810,vo=37811,xo=37812,_o=37813,yo=37814,Mo=37815,So=37816,bo=37817,To=37818,wo=37819,Eo=37820,Ao=37821,Ro=36492,Co=36494,Po=36495,Io=36283,Lo=36284,Rr=36285,Do=36286;var Zs=2300,Sa=2301,da=2302,_l=2303,yl=2400,Ml=2401,Sl=2402;var Jh=3200;var $l=0,$h=1,On="",mn="srgb",Ni="srgb-linear",Ks="linear",Me="srgb";var fa=7680;var Qh=519,jh=512,tu=513,eu=514,Ql=515,nu=516,iu=517,jl=518,tc=519,su=35044;var li="300 es",Tn=2e3,Js=2001;function Td(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var wd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(wd.Float16Array=Float16Array);function Ed(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function $s(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ru(){let i=$s("canvas");return i.style.display="block",i}var qc={},ps=null;function ec(...i){let t="THREE."+i.shift();ps?ps("log",t,...i):console.log(t,...i)}function au(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Kt(...i){i=au(i);let t="THREE."+i.shift();if(ps)ps("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Jt(...i){i=au(i);let t="THREE."+i.shift();if(ps)ps("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function kn(...i){let t=i.join(" ");t in qc||(qc[t]=!0,Kt(...i))}function ou(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var lu={[pa]:pa,[ga]:_a,[va]:va,[fs]:xa,[ma]:ma,[_a]:ga,[ya]:ya,[xa]:fs},Vn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},$e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yc=1234567,Ws=Math.PI/180,ms=180/Math.PI;function qi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]).toLowerCase()}function le(i,t,e){return Math.max(t,Math.min(e,i))}function nc(i,t){return(i%t+t)%t}function Ad(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Rd(i,t,e){return i!==t?(e-i)/(t-i):0}function Xs(i,t,e){return(1-e)*i+e*t}function Cd(i,t,e,n){return Xs(i,t,1-Math.exp(-e*n))}function Pd(i,t=1){return t-Math.abs(nc(i,t*2)-t)}function Id(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ld(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Dd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Nd(i,t){return i+Math.random()*(t-i)}function Ud(i){return i*(.5-Math.random())}function Fd(i){i!==void 0&&(Yc=i);let t=Yc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Od(i){return i*Ws}function Bd(i){return i*ms}function zd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function kd(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Cr(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Gd(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*m,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*m,o*c);break;case"ZYZ":i.set(l*m,l*f,o*h,o*c);break;default:Kt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ic(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ic(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function hu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ic(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var sc={DEG2RAD:Ws,RAD2DEG:ms,generateUUID:qi,clamp:le,euclideanModulo:nc,mapLinear:Ad,inverseLerp:Rd,lerp:Xs,damp:Cd,pingpong:Pd,smoothstep:Id,smootherstep:Ld,randInt:Dd,randFloat:Nd,randFloatSpread:Ud,seededRandom:Fd,degToRad:Od,radToDeg:Bd,isPowerOfTwo:zd,ceilPowerOfTwo:kd,floorPowerOfTwo:Cr,setQuaternionFromProperEuler:Gd,normalize:hu,denormalize:cu},hc=class hc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};hc.prototype.isVector2=!0;var Ut=hc,Hn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],m=r[a+2],M=r[a+3];if(d!==M||l!==u||c!==f||h!==m){let g=l*u+c*f+h*m+d*M;g<0&&(u=-u,f=-f,m=-m,M=-M,g=-g);let p=1-o;if(g<.9995){let S=Math.acos(g),A=Math.sin(S);p=Math.sin(p*S)/A,o=Math.sin(o*S)/A,l=l*p+u*o,c=c*p+f*o,h=h*p+m*o,d=d*p+M*o}else{l=l*p+u*o,c=c*p+f*o,h=h*p+m*o,d=d*p+M*o;let S=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=S,c*=S,h*=S,d*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*d+l*f-c*u,t[e+1]=l*m+h*u+c*d-o*f,t[e+2]=c*m+h*f+o*u-l*d,t[e+3]=h*m-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},uc=class uc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ko.copy(this).projectOnVector(t),this.sub(Ko)}reflect(t){return this.sub(Ko.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};uc.prototype.isVector3=!0;var B=uc,Ko=new B,Zc=new Hn,dc=class dc{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],M=s[0],g=s[3],p=s[6],S=s[1],A=s[4],b=s[7],I=s[2],E=s[5],v=s[8];return r[0]=a*M+o*S+l*I,r[3]=a*g+o*A+l*E,r[6]=a*p+o*b+l*v,r[1]=c*M+h*S+d*I,r[4]=c*g+h*A+d*E,r[7]=c*p+h*b+d*v,r[2]=u*M+f*S+m*I,r[5]=u*g+f*A+m*E,r[8]=u*p+f*b+m*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,m=e*d+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/m;return t[0]=d*M,t[1]=(s*c-h*n)*M,t[2]=(o*n-s*a)*M,t[3]=u*M,t[4]=(h*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=f*M,t[7]=(n*l-c*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Jo.makeScale(t,e)),this}rotate(t){return kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Jo.makeRotation(-t)),this}translate(t,e){return kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Jo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};dc.prototype.isMatrix3=!0;var $t=dc,Jo=new $t,Kc=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jc=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vd(){let i={enabled:!0,workingColorSpace:Ni,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Me&&(s.r=ii(s.r),s.g=ii(s.g),s.b=ii(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Me&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===On?Ks:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ni]:{primaries:t,whitePoint:n,transfer:Ks,toXYZ:Kc,fromXYZ:Jc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:t,whitePoint:n,transfer:Me,toXYZ:Kc,fromXYZ:Jc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),i}var he=Vd();function ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Qi,ba=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Qi===void 0&&(Qi=$s("canvas")),Qi.width=t.width,Qi.height=t.height;let s=Qi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Qi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$s("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ii(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ii(e[n]/255)*255):e[n]=ii(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hd=0,gs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=qi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push($o(s[a].image)):r.push($o(s[a]))}else r=$o(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function $o(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ba.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var Wd=0,Qo=new B,Ze=class i extends Vn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=bn,s=bn,r=Xe,a=oi,o=Fn,l=_n,c=i.DEFAULT_ANISOTROPY,h=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=qi(),this.name="",this.source=new gs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qo).x}get height(){return this.source.getSize(Qo).y}get depth(){return this.source.getSize(Qo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Di:t.x=t.x-Math.floor(t.x);break;case bn:t.x=t.x<0?0:1;break;case Ma:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Di:t.y=t.y-Math.floor(t.y);break;case bn:t.y=t.y<0?0:1;break;case Ma:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=Vl;Ze.DEFAULT_ANISOTROPY=1;var fc=class fc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=le(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],M=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-M)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+M)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,b=(f+1)/2,I=(p+1)/2,E=(h+u)/4,v=(d+M)/4,T=(m+g)/4;return A>b&&A>I?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=E/n,r=v/n):b>I?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=E/s,r=T/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=v/r,s=T/r),this.set(n,s,r,e),this}let S=Math.sqrt((g-m)*(g-m)+(d-M)*(d-M)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(g-m)/S,this.y=(d-M)/S,this.z=(u-h)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};fc.prototype.isVector4=!0;var ce=fc,Ta=class extends Vn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ze({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Xe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new gs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Ta{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qs=class extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var wa=class extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ka=class Ka{constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,m,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,m,M,g)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,m,M,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=M,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ka().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ji.setFromMatrixColumn(t,0).length(),r=1/ji.setFromMatrixColumn(t,1).length(),a=1/ji.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,m=o*h,M=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=u-M*c,e[9]=-o*l,e[2]=M-u*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,m=c*h,M=c*d;e[0]=u+M*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=M+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,m=c*h,M=c*d;e[0]=u-M*o,e[4]=-a*d,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=M-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,m=o*h,M=o*d;e[0]=l*h,e[4]=m*c-f,e[8]=u*c+M,e[1]=l*d,e[5]=M*c+u,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,m=o*l,M=o*c;e[0]=l*h,e[4]=M-u*d,e[8]=m*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+m,e[10]=u-M*d}else if(t.order==="XZY"){let u=a*l,f=a*c,m=o*l,M=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+M,e[5]=a*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=o*h,e[10]=M*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xd,t,qd)}lookAt(t,e,n){let s=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),ui.crossVectors(n,fn),ui.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),ui.crossVectors(n,fn)),ui.normalize(),Or.crossVectors(fn,ui),s[0]=ui.x,s[4]=Or.x,s[8]=fn.x,s[1]=ui.y,s[5]=Or.y,s[9]=fn.y,s[2]=ui.z,s[6]=Or.z,s[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],M=n[6],g=n[10],p=n[14],S=n[3],A=n[7],b=n[11],I=n[15],E=s[0],v=s[4],T=s[8],z=s[12],P=s[1],V=s[5],nt=s[9],O=s[13],Z=s[2],$=s[6],ct=s[10],J=s[14],ut=s[3],it=s[7],ft=s[11],Pt=s[15];return r[0]=a*E+o*P+l*Z+c*ut,r[4]=a*v+o*V+l*$+c*it,r[8]=a*T+o*nt+l*ct+c*ft,r[12]=a*z+o*O+l*J+c*Pt,r[1]=h*E+d*P+u*Z+f*ut,r[5]=h*v+d*V+u*$+f*it,r[9]=h*T+d*nt+u*ct+f*ft,r[13]=h*z+d*O+u*J+f*Pt,r[2]=m*E+M*P+g*Z+p*ut,r[6]=m*v+M*V+g*$+p*it,r[10]=m*T+M*nt+g*ct+p*ft,r[14]=m*z+M*O+g*J+p*Pt,r[3]=S*E+A*P+b*Z+I*ut,r[7]=S*v+A*V+b*$+I*it,r[11]=S*T+A*nt+b*ct+I*ft,r[15]=S*z+A*O+b*J+I*Pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],M=t[7],g=t[11],p=t[15],S=l*f-c*u,A=o*f-c*d,b=o*u-l*d,I=a*f-c*h,E=a*u-l*h,v=a*d-o*h;return e*(M*S-g*A+p*b)-n*(m*S-g*I+p*E)+s*(m*A-M*I+p*v)-r*(m*b-M*E+g*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],M=t[13],g=t[14],p=t[15],S=e*o-n*a,A=e*l-s*a,b=e*c-r*a,I=n*l-s*o,E=n*c-r*o,v=s*c-r*l,T=h*M-d*m,z=h*g-u*m,P=h*p-f*m,V=d*g-u*M,nt=d*p-f*M,O=u*p-f*g,Z=S*O-A*nt+b*V+I*P-E*z+v*T;if(Z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/Z;return t[0]=(o*O-l*nt+c*V)*$,t[1]=(s*nt-n*O-r*V)*$,t[2]=(M*v-g*E+p*I)*$,t[3]=(u*E-d*v-f*I)*$,t[4]=(l*P-a*O-c*z)*$,t[5]=(e*O-s*P+r*z)*$,t[6]=(g*b-m*v-p*A)*$,t[7]=(h*v-u*b+f*A)*$,t[8]=(a*nt-o*P+c*T)*$,t[9]=(n*P-e*nt-r*T)*$,t[10]=(m*E-M*b+p*S)*$,t[11]=(d*b-h*E-f*S)*$,t[12]=(o*z-a*V-l*T)*$,t[13]=(e*V-n*z+s*T)*$,t[14]=(M*A-m*I-g*S)*$,t[15]=(h*I-d*A+u*S)*$,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,m=r*d,M=a*h,g=a*d,p=o*d,S=l*c,A=l*h,b=l*d,I=n.x,E=n.y,v=n.z;return s[0]=(1-(M+p))*I,s[1]=(f+b)*I,s[2]=(m-A)*I,s[3]=0,s[4]=(f-b)*E,s[5]=(1-(u+p))*E,s[6]=(g+S)*E,s[7]=0,s[8]=(m+A)*v,s[9]=(g-S)*v,s[10]=(1-(u+M))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ji.set(s[0],s[1],s[2]).length(),o=ji.set(s[4],s[5],s[6]).length(),l=ji.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Rn.copy(this);let c=1/a,h=1/o,d=1/l;return Rn.elements[0]*=c,Rn.elements[1]*=c,Rn.elements[2]*=c,Rn.elements[4]*=h,Rn.elements[5]*=h,Rn.elements[6]*=h,Rn.elements[8]*=d,Rn.elements[9]*=d,Rn.elements[10]*=d,e.setFromRotationMatrix(Rn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Tn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),m,M;if(l)m=r/(a-r),M=a*r/(a-r);else if(o===Tn)m=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Js)m=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Tn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),m,M;if(l)m=1/(a-r),M=a/(a-r);else if(o===Tn)m=-2/(a-r),M=-(a+r)/(a-r);else if(o===Js)m=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ka.prototype.isMatrix4=!0;var Ce=Ka,ji=new B,Rn=new Ce,Xd=new B(0,0,0),qd=new B(1,1,1),ui=new B,Or=new B,fn=new B,$c=new Ce,Qc=new Hn,Wn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $c.makeRotationFromQuaternion(t),this.setFromRotationMatrix($c,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qc.setFromEuler(this),this.setFromQuaternion(Qc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var js=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Yd=0,jc=new B,ts=new Hn,Qn=new Ce,Br=new B,zs=new B,Zd=new B,Kd=new Hn,th=new B(1,0,0),eh=new B(0,1,0),nh=new B(0,0,1),ih={type:"added"},Jd={type:"removed"},es={type:"childadded",child:null},jo={type:"childremoved",child:null},tl=!0,el=!0,Dn=class i extends Vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new Wn,n=new Hn,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ce},normalMatrix:{value:new $t}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=tl,this.matrixWorldAutoUpdate=el,this.matrixWorldNeedsUpdate=!1,this.layers=new js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.multiply(ts),this}rotateOnWorldAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.premultiply(ts),this}rotateX(t){return this.rotateOnAxis(th,t)}rotateY(t){return this.rotateOnAxis(eh,t)}rotateZ(t){return this.rotateOnAxis(nh,t)}translateOnAxis(t,e){return jc.copy(t).applyQuaternion(this.quaternion),this.position.add(jc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(th,t)}translateY(t){return this.translateOnAxis(eh,t)}translateZ(t){return this.translateOnAxis(nh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Br.copy(t):Br.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(zs,Br,this.up):Qn.lookAt(Br,zs,this.up),this.quaternion.setFromRotationMatrix(Qn),s&&(Qn.extractRotation(s.matrixWorld),ts.setFromRotationMatrix(Qn),this.quaternion.premultiply(ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ih),es.child=t,this.dispatchEvent(es),es.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jd),jo.child=t,this.dispatchEvent(jo),jo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ih),es.child=t,this.dispatchEvent(es),es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,t,Zd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,Kd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),tl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),tl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),el}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),el=t}};Dn.DEFAULT_UP=new B(0,1,0);var sn=class extends Dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},$d={type:"move"},vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let g=e.getJointPose(M,n),p=this._getHandJoint(c,M);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($d)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new sn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},uu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cn={h:0,s:0,l:0},Ri={h:0,s:0,l:0};function nl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var fe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=he.workingColorSpace){if(t=nc(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=nl(a,r,t+1/3),this.g=nl(a,r,t),this.b=nl(a,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=mn){function n(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=mn){let n=uu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ii(t.r),this.g=ii(t.g),this.b=ii(t.b),this}copyLinearToSRGB(t){return this.r=us(t.r),this.g=us(t.g),this.b=us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mn){return he.workingToColorSpace(Qe.copy(this),t),Math.round(le(Qe.r*255,0,255))*65536+Math.round(le(Qe.g*255,0,255))*256+Math.round(le(Qe.b*255,0,255))}getHexString(t=mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(Qe.copy(this),e);let n=Qe.r,s=Qe.g,r=Qe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=mn){he.workingToColorSpace(Qe.copy(this),t);let e=Qe.r,n=Qe.g,s=Qe.b;return t!==mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Cn),this.setHSL(Cn.h+t,Cn.s+e,Cn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Cn),t.getHSL(Ri),Cn.s===0&&(Cn.h=Ri.h),Ri.s===0&&(Ri.h=Cn.h);let n=Xs(Cn.h,Ri.h,e),s=Xs(Cn.s,Ri.s,e),r=Xs(Cn.l,Ri.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new fe;fe.NAMES=uu;var Ui=class extends Dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Pn=new B,jn=new B,il=new B,ti=new B,ns=new B,is=new B,sh=new B,sl=new B,rl=new B,al=new B,ol=new ce,ll=new ce,cl=new ce,tr=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Pn.subVectors(t,e),s.cross(Pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Pn.subVectors(s,e),jn.subVectors(n,e),il.subVectors(t,e);let a=Pn.dot(Pn),o=Pn.dot(jn),l=Pn.dot(il),c=jn.dot(jn),h=jn.dot(il),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ti.x),l.addScaledVector(a,ti.y),l.addScaledVector(o,ti.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return ol.setScalar(0),ll.setScalar(0),cl.setScalar(0),ol.fromBufferAttribute(t,e),ll.fromBufferAttribute(t,n),cl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ol,r.x),a.addScaledVector(ll,r.y),a.addScaledVector(cl,r.z),a}static isFrontFacing(t,e,n,s){return Pn.subVectors(n,e),jn.subVectors(t,e),Pn.cross(jn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pn.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),Pn.cross(jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ns.subVectors(s,n),is.subVectors(r,n),sl.subVectors(t,n);let l=ns.dot(sl),c=is.dot(sl);if(l<=0&&c<=0)return e.copy(n);rl.subVectors(t,s);let h=ns.dot(rl),d=is.dot(rl);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(ns,a);al.subVectors(t,r);let f=ns.dot(al),m=is.dot(al);if(m>=0&&f<=m)return e.copy(r);let M=f*c-l*m;if(M<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(is,o);let g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return sh.subVectors(r,s),o=(d-h)/(d-h+(f-m)),e.copy(s).addScaledVector(sh,o);let p=1/(g+M+u);return a=M*p,o=u*p,e.copy(n).addScaledVector(ns,a).addScaledVector(is,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},mi=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(In.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(In.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=In.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,In):In.fromBufferAttribute(r,a),In.applyMatrix4(t.matrixWorld),this.expandByPoint(In);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zr.copy(n.boundingBox)),zr.applyMatrix4(t.matrixWorld),this.union(zr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,In),In.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ks),kr.subVectors(this.max,ks),ss.subVectors(t.a,ks),rs.subVectors(t.b,ks),as.subVectors(t.c,ks),!hl(Qd,ss,rs,as,kr)))return!1;di.subVectors(rs,ss),fi.subVectors(as,rs),Ci.subVectors(ss,as);let e=[0,-di.z,di.y,0,-fi.z,fi.y,0,-Ci.z,Ci.y,di.z,0,-di.x,fi.z,0,-fi.x,Ci.z,0,-Ci.x,-di.y,di.x,0,-fi.y,fi.x,0,-Ci.y,Ci.x,0];return hl(e,ss,rs,as,kr)?(Gr.crossVectors(di,fi),e=[Gr.x,Gr.y,Gr.z],hl(e,ss,rs,as,kr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,In).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(In).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ei=[new B,new B,new B,new B,new B,new B,new B,new B],In=new B,zr=new mi,ss=new B,rs=new B,as=new B,di=new B,fi=new B,Ci=new B,ks=new B,kr=new B,Gr=new B,Pi=new B,Qd=[1,0,0,0,1,0,0,0,1];function hl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Pi.fromArray(i,r);let o=s.x*Math.abs(Pi.x)+s.y*Math.abs(Pi.y)+s.z*Math.abs(Pi.z),l=t.dot(Pi),c=e.dot(Pi),h=n.dot(Pi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Fe=new B,Vr=new Ut,jd=0,Ye=class extends Vn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=su,this.updateRanges=[],this.gpuType=wn,this.version=0,this._normalizationScale=t!==void 0?ic(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Vr.fromBufferAttribute(this,e),Vr.applyMatrix3(t),this.setXY(e,Vr.x,Vr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):cu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):hu(t,this.array)}};var er=class extends Ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var nr=class extends Ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var We=class extends Ye{constructor(t,e,n){super(new Float32Array(t),e,n)}},tf=new mi,Gs=new B,ul=new B,Fi=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):tf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gs.subVectors(t,this.center);let e=Gs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Gs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ul.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gs.copy(t.center).add(ul)),this.expandByPoint(Gs.copy(t.center).sub(ul))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ef=0,Sn=new Ce,dl=new Dn,os=new B,pn=new mi,Vs=new mi,Bn=new B,Hr=new B,Wr=new B,rn=class i extends Vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Td(t)?nr:er)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,n){return Sn.makeTranslation(t,e,n),this.applyMatrix4(Sn),this}scale(t,e,n){return Sn.makeScale(t,e,n),this.applyMatrix4(Sn),this}lookAt(t){return dl.lookAt(t),dl.updateMatrix(),this.applyMatrix4(dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new We(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Hr.addVectors(this.boundingBox.min,pn.min),Wr.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Hr),this.boundingBox.expandByPoint(Wr)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Vs.setFromBufferAttribute(o),this.morphTargetsRelative?(Hr.addVectors(pn.min,Vs.min),Wr.addVectors(pn.max,Vs.max),pn.expandByPoint(Hr),pn.expandByPoint(Wr)):(pn.expandByPoint(Vs.min),pn.expandByPoint(Vs.max))}pn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Bn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Bn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Bn.fromBufferAttribute(o,c),l&&(os.fromBufferAttribute(t,c),Bn.add(os)),s=Math.max(s,n.distanceToSquared(Bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ye(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let z=0;z<n.count;z++)o[z]=new B,l[z]=new B;let h=new B,d=new B,u=new B,f=new Ut,m=new Ut,M=new Ut,g=new B,p=new B;function S(z,P,V){c[z]=c[P]=c[V]=1,h.fromBufferAttribute(n,z),d.fromBufferAttribute(n,P),u.fromBufferAttribute(n,V),f.fromBufferAttribute(r,z),m.fromBufferAttribute(r,P),M.fromBufferAttribute(r,V),d.sub(h),u.sub(h),m.sub(f),M.sub(f);let nt=1/(m.x*M.y-M.x*m.y);isFinite(nt)&&(g.copy(d).multiplyScalar(M.y).addScaledVector(u,-m.y).multiplyScalar(nt),p.copy(u).multiplyScalar(m.x).addScaledVector(d,-M.x).multiplyScalar(nt),o[z].add(g),o[P].add(g),o[V].add(g),l[z].add(p),l[P].add(p),l[V].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let z=0,P=A.length;z<P;++z){let V=A[z],nt=V.start,O=V.count;for(let Z=nt,$=Math.min(t.count,nt+O);Z<$;Z+=3)S(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}let b=new B,I=new B,E=new B,v=new B;function T(z){E.fromBufferAttribute(s,z),v.copy(E);let P=o[z];b.copy(P),b.sub(E.multiplyScalar(E.dot(P))).normalize(),b.lengthSq()===0&&(Math.abs(v.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(v,b).normalize()),I.crossVectors(v,P);let nt=I.dot(l[z])<0?-1:1;a.setXYZW(z,b.x,b.y,b.z,nt)}for(let z=0,P=n.count;z<P;++z)c[z]&&T(z);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,d=new B;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),M=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Bn.fromBufferAttribute(t,e),Bn.normalize(),t.setXYZ(e,Bn.x,Bn.y,Bn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let M=0,g=l.length;M<g;M++){o.isInterleavedBufferAttribute?f=l[M]*o.data.stride+o.offset:f=l[M]*h;for(let p=0;p<h;p++)u[m++]=c[f++]}return new Ye(u,h,d)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var fl=new B,nf=new B,sf=new $t,Ln=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=fl.subVectors(n,e).cross(nf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(fl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||sf.getNormalMatrix(t),s=this.coplanarPoint(fl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},rf=0,gi=class extends Vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=qi(),this.name="",this.type="Material",this.blending=Ts,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ll,this.blendDst=Dl,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fe(0,0,0),this.blendAlpha=0,this.depthFunc=fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fa,this.stencilZFail=fa,this.stencilZPass=fa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new fe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ln().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ut().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ni=new B,pl=new B,Xr=new B,qr=new B,ir=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ni.copy(this.origin).addScaledVector(this.direction,e),ni.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){pl.copy(t).add(e).multiplyScalar(.5),Xr.copy(e).sub(t).normalize(),qr.copy(this.origin).sub(pl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Xr),o=qr.dot(this.direction),l=-qr.dot(Xr),c=qr.lengthSq(),h=Math.abs(1-a*a),d,u,f,m;if(h>0)if(d=a*l-o,u=a*o-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let M=1/h;d*=M,u*=M,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(pl).addScaledVector(Xr,u),f}intersectSphere(t,e){if(t.radius<0)return null;ni.subVectors(t.center,this.origin);let n=ni.dot(this.direction),s=ni.dot(ni)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ni)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,m=e.x-a.x,M=e.y-a.y,g=e.z-a.z,p=n.x-a.x,S=n.y-a.y,A=n.z-a.z,b=Math.abs(l),I=Math.abs(c),E=Math.abs(h),v,T,z,P,V,nt,O,Z,$,ct,J,ut;if(b>=I&&b>=E?(z=l,nt=d,$=m,ut=p,l>=0?(v=c,T=h,P=u,V=f,O=M,Z=g,ct=S,J=A):(v=h,T=c,P=f,V=u,O=g,Z=M,ct=A,J=S)):I>=E?(z=c,nt=u,$=M,ut=S,c>=0?(v=h,T=l,P=f,V=d,O=g,Z=m,ct=A,J=p):(v=l,T=h,P=d,V=f,O=m,Z=g,ct=p,J=A)):(z=h,nt=f,$=g,ut=A,h>=0?(v=l,T=c,P=d,V=u,O=m,Z=M,ct=p,J=S):(v=c,T=l,P=u,V=d,O=M,Z=m,ct=S,J=p)),z===0)return null;let it=v/z,ft=T/z,Pt=1/z,pt=P-it*nt,te=V-ft*nt,ot=O-it*$,Rt=Z-ft*$,Dt=ct-it*ut,kt=J-ft*ut,At=Dt*Rt-kt*ot,Zt=pt*kt-te*Dt,ve=ot*te-Rt*pt;if(s){if(At<0||Zt<0||ve<0)return null}else if((At<0||Zt<0||ve<0)&&(At>0||Zt>0||ve>0))return null;let Ct=At+Zt+ve;if(Ct===0)return null;let Qt=Pt*(At*nt+Zt*$+ve*ut);return(Ct>0?Qt<0:Qt>0)?null:this.at(Qt/Ct,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ea=class extends gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},rh=new Ce,Ii=new ir,Yr=new Fi,ah=new B,Zr=new B,Kr=new B,Jr=new B,oh=new B,lh=new B,ch=new B,$r=new Ut,Qr=new Ut,jr=new Ut,ml=new ce,ta=new ce,hh=new B,ea=new B,an=class extends Dn{constructor(t=new rn,e=new Ea){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ta.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(ml.fromBufferAttribute(a[c],e),o?ta.addScaledVector(ml,d):ta.addScaledVector(ml.sub(n),d))}n.add(ta)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(r),Ii.copy(t.ray).recast(t.near),!(Yr.containsPoint(Ii.origin)===!1&&(Ii.intersectSphere(Yr,ah)===null||Ii.origin.distanceToSquared(ah)>(t.far-t.near)**2))&&(rh.copy(r).invert(),Ii.copy(t.ray).applyMatrix4(rh),!(n.boundingBox!==null&&Ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ii)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,M=u.length;m<M;m++){let g=u[m],p=a[g.materialIndex],S=Math.max(g.start,f.start),A=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let b=S,I=A;b<I;b+=3){let E=o.getX(b),v=o.getX(b+1),T=o.getX(b+2);s=na(this,p,t,n,c,h,d,E,v,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let g=m,p=M;g<p;g+=3){let S=o.getX(g),A=o.getX(g+1),b=o.getX(g+2);s=na(this,a,t,n,c,h,d,S,A,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,M=u.length;m<M;m++){let g=u[m],p=a[g.materialIndex],S=Math.max(g.start,f.start),A=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let b=S,I=A;b<I;b+=3){let E=b,v=b+1,T=b+2;s=na(this,p,t,n,c,h,d,E,v,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let g=m,p=M;g<p;g+=3){let S=g,A=g+1,b=g+2;s=na(this,a,t,n,c,h,d,S,A,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function af(i,t,e,n,s,r,a,o){let l;if(t.side===Ke?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===yi,o),l===null)return null;ea.copy(o),ea.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ea);return c<e.near||c>e.far?null:{distance:c,point:ea.clone(),object:i}}function na(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Zr),i.getVertexAttribute("position",l,Kr),i.getVertexAttribute("position",c,Jr);let h=af(i,t,e,n,Zr,Kr,Jr,hh);if(h){let d=new B;tr.getBarycoord(hh,Zr,Kr,Jr,d),s&&(i.getVertexAttribute("uv",o,$r),i.getVertexAttribute("uv",l,Qr),i.getVertexAttribute("uv",c,jr),h.uv=new Ut().addScaledVector($r,d.x).addScaledVector(Qr,d.y).addScaledVector(jr,d.z)),r&&(i.getVertexAttribute("uv1",o,$r),i.getVertexAttribute("uv1",l,Qr),i.getVertexAttribute("uv1",c,jr),h.uv1=new Ut().addScaledVector($r,d.x).addScaledVector(Qr,d.y).addScaledVector(jr,d.z)),a&&(i.getVertexAttribute("normal",o,oh),i.getVertexAttribute("normal",l,lh),i.getVertexAttribute("normal",c,ch),h.normal=new B().addScaledVector(oh,d.x).addScaledVector(lh,d.y).addScaledVector(ch,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new B,materialIndex:0};tr.getNormal(Zr,Kr,Jr,u.normal),h.face=u,h.barycoord=d}return h}var Oi=class extends Ze{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ie,h=Ie,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Li=new Fi,of=new Ut(.5,.5),ia=new B,Bi=class{constructor(t=new Ln,e=new Ln,n=new Ln,s=new Ln,r=new Ln,a=new Ln){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Tn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],M=r[9],g=r[10],p=r[11],S=r[12],A=r[13],b=r[14],I=r[15];if(s[0].setComponents(c-a,f-h,p-m,I-S).normalize(),s[1].setComponents(c+a,f+h,p+m,I+S).normalize(),s[2].setComponents(c+o,f+d,p+M,I+A).normalize(),s[3].setComponents(c-o,f-d,p-M,I-A).normalize(),n)s[4].setComponents(l,u,g,b).normalize(),s[5].setComponents(c-l,f-u,p-g,I-b).normalize();else if(s[4].setComponents(c-l,f-u,p-g,I-b).normalize(),e===Tn)s[5].setComponents(c+l,f+u,p+g,I+b).normalize();else if(e===Js)s[5].setComponents(l,u,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(t){Li.center.set(0,0,0);let e=of.distanceTo(t.center);return Li.radius=.7071067811865476+e,Li.applyMatrix4(t.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ia.x=s.normal.x>0?t.max.x:t.min.x,ia.y=s.normal.y>0?t.max.y:t.min.y,ia.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ia)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},uh=new Ce,Aa=class i{constructor(){this.coordinateSystem=Tn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];uh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Bi),n[s].setFromProjectionMatrix(uh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Bi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ra=class extends gi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},dh=new Ce,bl=new ir,sa=new Fi,ra=new B,sr=class extends Dn{constructor(t=new rn,e=new Ra){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(s),sa.radius+=r,t.ray.intersectsSphere(sa)===!1)return;dh.copy(s).invert(),bl.copy(t.ray).applyMatrix4(dh);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=u,M=f;m<M;m++){let g=c.getX(m);ra.fromBufferAttribute(d,g),fh(ra,g,l,s,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=u,M=f;m<M;m++)ra.fromBufferAttribute(d,m),fh(ra,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function fh(i,t,e,n,s,r,a){let o=bl.distanceSqToPoint(i);if(o<e){let l=new B;bl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var rr=class extends Ze{constructor(t=[],e=ai,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},zi=class extends Ze{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var si=class extends Ze{constructor(t,e,n=Nn,s,r,a,o=Ie,l=Ie,c,h=Gn,d=1){if(h!==Gn&&h!==qn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new gs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ar=class extends si{constructor(t,e=Nn,n=ai,s,r,a=Ie,o=Ie,l,c=Gn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},or=class extends Ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},xs=class i extends rn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(d,2));function m(M,g,p,S,A,b,I,E,v,T,z){let P=b/v,V=I/T,nt=b/2,O=I/2,Z=E/2,$=v+1,ct=T+1,J=0,ut=0,it=new B;for(let ft=0;ft<ct;ft++){let Pt=ft*V-O;for(let pt=0;pt<$;pt++){let te=pt*P-nt;it[M]=te*S,it[g]=Pt*A,it[p]=Z,c.push(it.x,it.y,it.z),it[M]=0,it[g]=0,it[p]=E>0?1:-1,h.push(it.x,it.y,it.z),d.push(pt/v),d.push(1-ft/T),J+=1}}for(let ft=0;ft<T;ft++)for(let Pt=0;Pt<v;Pt++){let pt=u+Pt+$*ft,te=u+Pt+$*(ft+1),ot=u+(Pt+1)+$*(ft+1),Rt=u+(Pt+1)+$*ft;l.push(pt,te,Rt),l.push(te,ot,Rt),ut+=6}o.addGroup(f,ut,z),f+=ut,u+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Ut:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new B,s=[],r=[],a=[],o=new B,l=new Ce;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(le(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(le(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},_s=class extends vn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Ut){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ca=class extends _s{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function rc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var ph=new B,mh=new B,gl=new rc,vl=new rc,xl=new rc,Pa=class extends vn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(mh.subVectors(s[0],s[1]).add(s[0]),c=mh);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ph.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ph),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),M=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);M<1e-4&&(M=1),m<1e-4&&(m=M),g<1e-4&&(g=M),gl.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,M,g),vl.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,M,g),xl.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,M,g)}else this.curveType==="catmullrom"&&(gl.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),vl.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),xl.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(gl.calc(l),vl.calc(l),xl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function gh(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function lf(i,t){let e=1-i;return e*e*t}function cf(i,t){return 2*(1-i)*i*t}function hf(i,t){return i*i*t}function qs(i,t,e,n){return lf(i,t)+cf(i,e)+hf(i,n)}function uf(i,t){let e=1-i;return e*e*e*t}function df(i,t){let e=1-i;return 3*e*e*i*t}function ff(i,t){return 3*(1-i)*i*i*t}function pf(i,t){return i*i*i*t}function Ys(i,t,e,n,s){return uf(i,t)+df(i,e)+ff(i,n)+pf(i,s)}var lr=class extends vn{constructor(t=new Ut,e=new Ut,n=new Ut,s=new Ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ut){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ys(t,s.x,r.x,a.x,o.x),Ys(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ia=class extends vn{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ys(t,s.x,r.x,a.x,o.x),Ys(t,s.y,r.y,a.y,o.y),Ys(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},cr=class extends vn{constructor(t=new Ut,e=new Ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},La=class extends vn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hr=class extends vn{constructor(t=new Ut,e=new Ut,n=new Ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ut){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(qs(t,s.x,r.x,a.x),qs(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Da=class extends vn{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(qs(t,s.x,r.x,a.x),qs(t,s.y,r.y,a.y),qs(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ur=class extends vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ut){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(gh(o,l.x,c.x,h.x,d.x),gh(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ut().fromArray(s))}return this}},vh=Object.freeze({__proto__:null,ArcCurve:Ca,CatmullRomCurve3:Pa,CubicBezierCurve:lr,CubicBezierCurve3:Ia,EllipseCurve:_s,LineCurve:cr,LineCurve3:La,QuadraticBezierCurve:hr,QuadraticBezierCurve3:Da,SplineCurve:ur}),Na=class extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new vh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ki=class extends Na{constructor(t){super(),this.type="Path",this.currentPoint=new Ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new cr(this.currentPoint.clone(),new Ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new hr(this.currentPoint.clone(),new Ut(t,e),new Ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new lr(this.currentPoint.clone(),new Ut(t,e),new Ut(n,s),new Ut(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ur(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new _s(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Gi=class extends ki{constructor(t){super(t),this.uuid=qi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ki().fromJSON(s))}return this}};function mf(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=du(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=yf(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let u=e;u<s;u+=e){let f=i[u],m=i[u+1];f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>d&&(d=m)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return dr(r,a,e,o,l,c,0),a}function du(i,t,e,n,s){let r;if(s===If(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=xh(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=xh(a/n|0,i[a],i[a+1],r);return r&&ys(r,r.next)&&(pr(r),r=r.next),r}function Vi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ys(e,e.next)||Pe(e.prev,e,e.next)===0)){if(pr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function dr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&wf(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?vf(i,n,s,r):gf(i)){t.push(l.i,i.i,c.i),pr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=xf(Vi(i),t),dr(i,t,e,n,s,r,2)):a===2&&_f(i,t,e,n,s,r):dr(Vi(i),t,e,n,s,r,1);break}}}function gf(i){let t=i.prev,e=i,n=i.next;if(Pe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&Hs(s,o,r,l,a,c,m.x,m.y)&&Pe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function vf(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Pe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),m=Math.min(h,d,u),M=Math.max(o,l,c),g=Math.max(h,d,u),p=Tl(f,m,t,e,n),S=Tl(M,g,t,e,n),A=i.prevZ,b=i.nextZ;for(;A&&A.z>=p&&b&&b.z<=S;){if(A.x>=f&&A.x<=M&&A.y>=m&&A.y<=g&&A!==s&&A!==a&&Hs(o,h,l,d,c,u,A.x,A.y)&&Pe(A.prev,A,A.next)>=0||(A=A.prevZ,b.x>=f&&b.x<=M&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&Hs(o,h,l,d,c,u,b.x,b.y)&&Pe(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;A&&A.z>=p;){if(A.x>=f&&A.x<=M&&A.y>=m&&A.y<=g&&A!==s&&A!==a&&Hs(o,h,l,d,c,u,A.x,A.y)&&Pe(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;b&&b.z<=S;){if(b.x>=f&&b.x<=M&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&Hs(o,h,l,d,c,u,b.x,b.y)&&Pe(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function xf(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ys(n,s)&&pu(n,e,e.next,s)&&fr(n,s)&&fr(s,n)&&(t.push(n.i,e.i,s.i),pr(e),pr(e.next),e=i=s),e=e.next}while(e!==i);return Vi(e)}function _f(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Rf(a,o)){let l=mu(a,o);a=Vi(a,a.next),l=Vi(l,l.next),dr(a,t,e,n,s,r,0),dr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function yf(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=du(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Af(c))}s.sort(Mf);for(let r=0;r<s.length;r++)e=Sf(s[r],e);return e}function Mf(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Sf(i,t){let e=bf(i,t);if(!e)return t;let n=mu(e,i);return Vi(n,n.next),Vi(e,e.next)}function bf(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(ys(i,e))return e;do{if(ys(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&fu(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);fr(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&Tf(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function Tf(i,t){return Pe(i.prev,i,t.prev)<0&&Pe(t.next,i,i.next)<0}function wf(i,t,e,n){let s=i;do s.z===0&&(s.z=Tl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ef(s)}function Ef(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Tl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Af(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function fu(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Hs(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&fu(i,t,e,n,s,r,a,o)}function Rf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Cf(i,t)&&(fr(i,t)&&fr(t,i)&&Pf(i,t)&&(Pe(i.prev,i,t.prev)||Pe(i,t.prev,t))||ys(i,t)&&Pe(i.prev,i,i.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ys(i,t){return i.x===t.x&&i.y===t.y}function pu(i,t,e,n){let s=oa(Pe(i,t,e)),r=oa(Pe(i,t,n)),a=oa(Pe(e,n,i)),o=oa(Pe(e,n,t));return!!(s!==r&&a!==o||s===0&&aa(i,e,t)||r===0&&aa(i,n,t)||a===0&&aa(e,i,n)||o===0&&aa(e,t,n))}function aa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function oa(i){return i>0?1:i<0?-1:0}function Cf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&pu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function fr(i,t){return Pe(i.prev,i,i.next)<0?Pe(i,t,i.next)>=0&&Pe(i,i.prev,t)>=0:Pe(i,t,i.prev)<0||Pe(i,i.next,t)<0}function Pf(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function mu(i,t){let e=wl(i.i,i.x,i.y),n=wl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function xh(i,t,e,n){let s=wl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function pr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function wl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function If(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var El=class{static triangulate(t,e,n=2){return mf(t,e,n)}},ds=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];_h(t),yh(n,t);let a=t.length;e.forEach(_h);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,yh(n,e[l]);let o=El.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function _h(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function yh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ri=class i extends rn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],m=[],M=[],g=[];for(let p=0;p<h;p++){let S=p*u-a;for(let A=0;A<c;A++){let b=A*d-r;m.push(b,-S,0),M.push(0,0,1),g.push(A/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){let A=S+c*p,b=S+c*(p+1),I=S+1+c*(p+1),E=S+1+c*p;f.push(A,b,E),f.push(b,I,E)}this.setIndex(f),this.setAttribute("position",new We(m,3)),this.setAttribute("normal",new We(M,3)),this.setAttribute("uv",new We(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var mr=class i extends rn{constructor(t=new Gi([new Ut(0,.5),new Ut(-.5,-.5),new Ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new We(s,3)),this.setAttribute("normal",new We(r,3)),this.setAttribute("uv",new We(a,2));function c(h){let d=s.length/3,u=h.extractPoints(e),f=u.shape,m=u.holes;ds.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){let S=m[g];ds.isClockWise(S)===!0&&(m[g]=S.reverse())}let M=ds.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){let S=m[g];f=f.concat(S)}for(let g=0,p=f.length;g<p;g++){let S=f[g];s.push(S.x,S.y,0),r.push(0,0,1),a.push(S.x,S.y)}for(let g=0,p=M.length;g<p;g++){let S=M[g],A=S[0]+d,b=S[1]+d,I=S[2]+d;n.push(A,b,I),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Lf(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Lf(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var gr=class i extends rn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new B,u=new B,f=[],m=[],M=[],g=[];for(let p=0;p<=n;p++){let S=[],A=p/n,b=a+A*o,I=t*Math.cos(b),E=Math.sqrt(t*t-I*I),v=0;p===0&&a===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){let z=T/e,P=s+z*r;d.x=-E*Math.cos(P),d.y=I,d.z=E*Math.sin(P),m.push(d.x,d.y,d.z),u.copy(d).normalize(),M.push(u.x,u.y,u.z),g.push(z+v,1-A),S.push(c++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){let A=h[p][S+1],b=h[p][S],I=h[p+1][S],E=h[p+1][S+1];(p!==0||a>0)&&f.push(A,b,E),(p!==n-1||l<Math.PI)&&f.push(b,I,E)}this.setIndex(f),this.setAttribute("position",new We(m,3)),this.setAttribute("normal",new We(M,3)),this.setAttribute("uv",new We(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Yi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Mh(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Mh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function tn(i){let t={};for(let e=0;e<i.length;e++){let n=Yi(i[e]);for(let s in n)t[s]=n[s]}return t}function Mh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Df(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ac(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var gu={clone:Yi,merge:tn},Nf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Uf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,je=class extends gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nf,this.fragmentShader=Uf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Yi(t.uniforms),this.uniformsGroups=Df(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new fe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ce().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $t().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ce().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ua=class extends je{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Fa=class extends gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Oa=class extends gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ls(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function la(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var vi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ba=class extends vi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yl,endingEnd:yl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ml:r=t,o=2*e-n;break;case Sl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ml:a=t,l=2*n-e;break;case Sl:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),M=m*m,g=M*m,p=-u*g+2*u*M-u*m,S=(1+u)*g+(-1.5-2*u)*M+(-.5+u)*m+1,A=(-1-f)*g+(1.5+f)*M+.5*m,b=f*g-f*M;for(let I=0;I!==o;++I)r[I]=p*a[h+I]+S*a[c+I]+A*a[l+I]+b*a[d+I];return r}},za=class extends vi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},ka=class extends vi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ga=class extends vi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-e)/(s-e),M=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*M+a[l+g]*m;return r}let u=o*2,f=t-1;for(let m=0;m!==o;++m){let M=a[c+m],g=a[l+m],p=f*u+m*2,S=d[p],A=d[p+1],b=t*u+m*2,I=h[b],E=h[b+1],v=Of(n,e,S,I,s);r[m]=vu(v,M,A,E,g)}return r}};function vu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Ff(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Of(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=vu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Ff(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var xn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ls(e,this.TimeBufferType),this.values=ls(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ls(t.times,Array),values:ls(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),la(t.settings)&&(n.settings={inTangents:ls(t.settings.inTangents,Array),outTangents:ls(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ga(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Zs:e=this.InterpolantFactoryMethodDiscrete;break;case Sa:e=this.InterpolantFactoryMethodLinear;break;case da:e=this.InterpolantFactoryMethodSmooth;break;case _l:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zs;case this.InterpolantFactoryMethodLinear:return Sa;case this.InterpolantFactoryMethodSmooth:return da;case this.InterpolantFactoryMethodBezier:return _l}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;la(this.settings)&&(Sh(this.settings.inTangents,t),Sh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;la(this.settings)&&(bh(this.settings.inTangents,t),bh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Jt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Jt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Ed(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Jt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===da,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){let M=e[d+m];if(M!==e[u+m]||M!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,la(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Sh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function bh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}xn.prototype.ValueTypeName="";xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=Sa;var xi=class extends xn{constructor(t,e,n){super(t,e,n)}};xi.prototype.ValueTypeName="bool";xi.prototype.ValueBufferType=Array;xi.prototype.DefaultInterpolation=Zs;xi.prototype.InterpolantFactoryMethodLinear=void 0;xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends xn{constructor(t,e,n,s){super(t,e,n,s)}};Va.prototype.ValueTypeName="color";var Ha=class extends xn{constructor(t,e,n,s){super(t,e,n,s)}};Ha.prototype.ValueTypeName="number";var Wa=class extends vi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Hn.slerpFlat(r,0,a,c-o,a,c,l);return r}},vr=class extends xn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Wa(this.times,this.values,this.getValueSize(),t)}};vr.prototype.ValueTypeName="quaternion";vr.prototype.InterpolantFactoryMethodSmooth=void 0;var _i=class extends xn{constructor(t,e,n){super(t,e,n)}};_i.prototype.ValueTypeName="string";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=Zs;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var Xa=class extends xn{constructor(t,e,n,s){super(t,e,n,s)}};Xa.prototype.ValueTypeName="vector";var qa=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xu=new qa,Ya=class{constructor(t){this.manager=t!==void 0?t:xu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ya.DEFAULT_MATERIAL_NAME="__DEFAULT";var ca=new B,ha=new Hn,zn=new B,xr=class extends Dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ca,ha,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ca,ha,zn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ca,ha,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ca,ha,zn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},pi=new B,Th=new Ut,wh=new Ut,nn=class extends xr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ms*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ws*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ms*2*Math.atan(Math.tan(Ws*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(pi.x,pi.y).multiplyScalar(-t/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-t/pi.z)}getViewSize(t,e){return this.getViewBounds(t,Th,wh),e.subVectors(wh,Th)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ws*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ms=class extends xr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var cs=-90,hs=1,Ss=class extends Dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(cs,hs,t,e);s.layers=this.layers,this.add(s);let r=new nn(cs,hs,t,e);r.layers=this.layers,this.add(r);let a=new nn(cs,hs,t,e);a.layers=this.layers,this.add(a);let o=new nn(cs,hs,t,e);o.layers=this.layers,this.add(o);let l=new nn(cs,hs,t,e);l.layers=this.layers,this.add(l);let c=new nn(cs,hs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Za=class extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var oc="\\[\\]\\.:\\/",Bf=new RegExp("["+oc+"]","g"),lc="[^"+oc+"]",zf="[^"+oc.replace("\\.","")+"]",kf=/((?:WC+[\/:])*)/.source.replace("WC",lc),Gf=/(WCOD+)?/.source.replace("WCOD",zf),Vf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lc),Hf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lc),Wf=new RegExp("^"+kf+Gf+Vf+Hf+"$"),Xf=["material","materials","bones","map"],ua=["__proto__","constructor","prototype"],Al=class{constructor(t,e,n){let s=n||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Re=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Bf,"")}static parseTrackName(t){let e=Wf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Xf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ua.includes(n)||ua.includes(e.objectIndex)||ua.includes(s)||ua.includes(r)){Jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=Al;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fx=new Float32Array(1);var pc=class pc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};pc.prototype.isMatrix2=!0;var Rl=pc;function cc(i,t,e,n){let s=qf(n);switch(e){case Zl:return i*t;case Jl:return i*t/s.components*s.byteLength;case to:return i*t/s.components*s.byteLength;case Si:return i*t*2/s.components*s.byteLength;case eo:return i*t*2/s.components*s.byteLength;case Kl:return i*t*3/s.components*s.byteLength;case Fn:return i*t*4/s.components*s.byteLength;case no:return i*t*4/s.components*s.byteLength;case br:case Tr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wr:case Er:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case so:case ao:return Math.max(i,16)*Math.max(t,8)/4;case io:case ro:return Math.max(i,8)*Math.max(t,8)/2;case oo:case lo:case ho:case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case co:case Ar:case fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case go:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case vo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case xo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case _o:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case yo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Mo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case So:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case bo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case To:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case wo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Eo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ao:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ro:case Co:case Po:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Io:case Lo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Rr:case Do:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qf(i){switch(i){case _n:case Wl:return{byteLength:1,components:1};case ws:case Xl:case Un:return{byteLength:2,components:1};case Qa:case ja:return{byteLength:2,components:4};case Nn:case $a:case wn:return{byteLength:4,components:1};case ql:case Yl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ku(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Zf(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let m=1;m<u.length;m++){let M=u[f],g=u[m];g.start<=M.start+M.count+1?M.count=Math.max(M.count,g.start+g.count-M.start):(++f,u[f]=g)}u.length=f+1;for(let m=0,M=u.length;m<M;m++){let g=u[m];i.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Kf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jf=`#ifdef USE_ALPHAHASH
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
#endif`,$f=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ep=`#ifdef USE_AOMAP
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
#endif`,np=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ip=`#ifdef USE_BATCHING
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
#endif`,sp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ap=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,op=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lp=`#ifdef USE_IRIDESCENCE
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
#endif`,cp=`#ifdef USE_BUMPMAP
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
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xp=`#define PI 3.141592653589793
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
} // validated`,_p=`vec3 transformedNormal = objectNormal;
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
#endif`,yp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tp="gl_FragColor = linearToOutputTexel( gl_FragColor );",wp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ep=`#ifdef USE_ENVMAP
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
#endif`,Ap=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Rp=`#ifdef USE_ENVMAP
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
#endif`,Cp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Ip=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Np=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Up=`#ifdef USE_GRADIENTMAP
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
}`,Fp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Op=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,kp=`#ifdef USE_ANISOTROPY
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
#endif`,Gp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xp=`PhysicalMaterial material;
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
#endif`,qp=`uniform sampler2D dfgLUT;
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
}`,Yp=`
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
#endif`,Zp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$p=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,em=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,im=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sm=`#if defined( USE_POINTS_UV )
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
#endif`,rm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,am=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,om=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lm=`#if defined( USE_MORPHCOLORS )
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
#endif`,cm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hm=`#ifdef USE_MORPHTARGETS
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
#endif`,um=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vm=`#ifdef USE_NORMALMAP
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
#endif`,xm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_m=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ym=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Em=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Am=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Im=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dm=`float getShadowMask() {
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
}`,Nm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Um=`#ifdef USE_SKINNING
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
#endif`,Fm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Om=`#ifdef USE_SKINNING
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
#endif`,Bm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,km=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vm=`#ifdef USE_TRANSMISSION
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
#endif`,Hm=`#ifdef USE_TRANSMISSION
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
#endif`,Wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ym=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Km=`uniform sampler2D t2D;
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
}`,Jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$m=`uniform float backgroundBlurriness;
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t0=`#include <common>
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
}`,e0=`#if DEPTH_PACKING == 3200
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
}`,n0=`#define DISTANCE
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
}`,i0=`#define DISTANCE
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
}`,s0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,r0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a0=`uniform float scale;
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
}`,o0=`uniform vec3 diffuse;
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
}`,l0=`#include <common>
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
}`,c0=`uniform vec3 diffuse;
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
}`,h0=`#define LAMBERT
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
}`,u0=`#define LAMBERT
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
}`,d0=`#define MATCAP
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
}`,f0=`#define MATCAP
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
}`,p0=`#define NORMAL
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
}`,m0=`#define NORMAL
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
}`,g0=`#define PHONG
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
}`,v0=`#define PHONG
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
}`,x0=`#define STANDARD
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
}`,_0=`#define STANDARD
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
}`,y0=`#define TOON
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
}`,M0=`#define TOON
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
}`,S0=`uniform float size;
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
}`,b0=`uniform vec3 diffuse;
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
}`,T0=`#include <common>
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
}`,w0=`uniform vec3 color;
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
}`,E0=`uniform float rotation;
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
}`,A0=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:Kf,alphahash_pars_fragment:Jf,alphamap_fragment:$f,alphamap_pars_fragment:Qf,alphatest_fragment:jf,alphatest_pars_fragment:tp,aomap_fragment:ep,aomap_pars_fragment:np,batching_pars_vertex:ip,batching_vertex:sp,begin_vertex:rp,beginnormal_vertex:ap,bsdfs:op,iridescence_fragment:lp,bumpmap_pars_fragment:cp,clipping_planes_fragment:hp,clipping_planes_pars_fragment:up,clipping_planes_pars_vertex:dp,clipping_planes_vertex:fp,color_fragment:pp,color_pars_fragment:mp,color_pars_vertex:gp,color_vertex:vp,common:xp,defaultnormal_vertex:_p,displacementmap_pars_vertex:yp,displacementmap_vertex:Mp,emissivemap_fragment:Sp,emissivemap_pars_fragment:bp,colorspace_fragment:Tp,colorspace_pars_fragment:wp,envmap_fragment:Ep,envmap_common_pars_fragment:Ap,envmap_pars_fragment:Rp,envmap_pars_vertex:Cp,envmap_physical_pars_fragment:kp,envmap_vertex:Pp,fog_vertex:Ip,fog_pars_vertex:Lp,fog_fragment:Dp,fog_pars_fragment:Np,gradientmap_pars_fragment:Up,lightmap_pars_fragment:Fp,lights_lambert_fragment:Op,lights_lambert_pars_fragment:Bp,lights_pars_begin:zp,lights_toon_fragment:Gp,lights_toon_pars_fragment:Vp,lights_phong_fragment:Hp,lights_phong_pars_fragment:Wp,lights_physical_fragment:Xp,lights_physical_pars_fragment:qp,lights_fragment_begin:Yp,lights_fragment_maps:Zp,lights_fragment_end:Kp,lightprobes_pars_fragment:Jp,logdepthbuf_fragment:$p,logdepthbuf_pars_fragment:Qp,logdepthbuf_pars_vertex:jp,logdepthbuf_vertex:tm,map_fragment:em,map_pars_fragment:nm,map_particle_fragment:im,map_particle_pars_fragment:sm,metalnessmap_fragment:rm,metalnessmap_pars_fragment:am,morphinstance_vertex:om,morphcolor_vertex:lm,morphnormal_vertex:cm,morphtarget_pars_vertex:hm,morphtarget_vertex:um,normal_fragment_begin:dm,normal_fragment_maps:fm,normal_pars_fragment:pm,normal_pars_vertex:mm,normal_vertex:gm,normalmap_pars_fragment:vm,clearcoat_normal_fragment_begin:xm,clearcoat_normal_fragment_maps:_m,clearcoat_pars_fragment:ym,iridescence_pars_fragment:Mm,opaque_fragment:Sm,packing:bm,premultiplied_alpha_fragment:Tm,project_vertex:wm,dithering_fragment:Em,dithering_pars_fragment:Am,roughnessmap_fragment:Rm,roughnessmap_pars_fragment:Cm,shadowmap_pars_fragment:Pm,shadowmap_pars_vertex:Im,shadowmap_vertex:Lm,shadowmask_pars_fragment:Dm,skinbase_vertex:Nm,skinning_pars_vertex:Um,skinning_vertex:Fm,skinnormal_vertex:Om,specularmap_fragment:Bm,specularmap_pars_fragment:zm,tonemapping_fragment:km,tonemapping_pars_fragment:Gm,transmission_fragment:Vm,transmission_pars_fragment:Hm,uv_pars_fragment:Wm,uv_pars_vertex:Xm,uv_vertex:qm,worldpos_vertex:Ym,background_vert:Zm,background_frag:Km,backgroundCube_vert:Jm,backgroundCube_frag:$m,cube_vert:Qm,cube_frag:jm,depth_vert:t0,depth_frag:e0,distance_vert:n0,distance_frag:i0,equirect_vert:s0,equirect_frag:r0,linedashed_vert:a0,linedashed_frag:o0,meshbasic_vert:l0,meshbasic_frag:c0,meshlambert_vert:h0,meshlambert_frag:u0,meshmatcap_vert:d0,meshmatcap_frag:f0,meshnormal_vert:p0,meshnormal_frag:m0,meshphong_vert:g0,meshphong_frag:v0,meshphysical_vert:x0,meshphysical_frag:_0,meshtoon_vert:y0,meshtoon_frag:M0,points_vert:S0,points_frag:b0,shadow_vert:T0,shadow_frag:w0,sprite_vert:E0,sprite_frag:A0},Lr=class extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new rr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xs(5,5,5),r=new je({name:"CubemapFromEquirect",uniforms:Yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:Hi});r.uniforms.tEquirect.value=e;let a=new an(s,r),o=e.minFilter;return e.minFilter===oi&&(e.minFilter=Xe),new Ss(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Fo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ss(1,10,null),this._boxMesh=new an(new xs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ai||t.mapping===Mi?(this._cubemapMaterial===null&&(this._cubemapMaterial=yu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_u(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_u(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Oo(i,t,e){return new Lr(i,{minFilter:oi,generateMipmaps:t,type:Un,colorSpace:Ni,depthBuffer:e})}function As(i,t,e){return new je({name:i,uniforms:t,vertexShader:ae.cube_vert,fragmentShader:e,side:Ke,blending:Hi,depthTest:!1,depthWrite:!1})}function _u(i){return As(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function yu(i){return As(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var R0=256,Mu=256,C0=512,vc=class{constructor(t){this._cubeMapGenerator=new Fo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Cr(6/r),16),R0),o=Math.min(2*a,Mu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Oo(a,!1,!1),n.texture.minFilter=Xe);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=P0());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ai||t.mapping===Mi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Cr(s),Mu),C0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Oo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function P0(){return As("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var It={common:{diffuse:{value:new fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new fe(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Zn={basic:{uniforms:tn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:tn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new fe(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:tn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new fe(0)},specular:{value:new fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:tn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:tn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new fe(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:tn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:tn([It.points,It.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:tn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:tn([It.common,It.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:tn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:tn([It.sprite,It.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:tn([It.common,It.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:tn([It.lights,It.fog,{color:{value:new fe(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};Zn.physical={uniforms:tn([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new fe(0)},specularColor:{value:new fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var No={r:0,b:0,g:0},I0=new Ce,Gu=new $t;Gu.set(-1,0,0,0,1,0,0,0,1);function L0(i,t,e,n,s,r){let a=new fe(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,m=null;function M(I){let E=I.isScene===!0?I.background:null;if(E&&E.isTexture){let v=E.mapping;(v===ai||v===Mi||v===Mr||v===Sr)&&I.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=g(I):E=t.get(E)}return E}function g(I){let E=I.background,v=f.get(I);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(I,v));let T=I.backgroundBlurriness;if(v.texture!==E||v.version!==E.pmremVersion||v.blurriness!==T){let z=E.image;if(!(z&&(E.isCubeTexture===!0?z.length===6&&z.includes(void 0)===!1:z.height>0)))return null;m===null&&(m=new vc(i)),v.renderTarget=m.fromTexture(E,T,v.renderTarget),v.texture!==E&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),E.addEventListener("dispose",v.onTextureDispose),v.texture=E),v.version=E.pmremVersion,v.blurriness=T}return v.renderTarget.texture}function p(I){let E=!1,v=M(I);v===null?A(a,o):v&&v.isColor&&(A(v,1),E=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(I,E){let v=M(E);v&&v.isCubeTexture?(c===void 0&&(c=new an(new xs(1,1,1),new je({name:"BackgroundCubeMaterial",uniforms:Yi(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,z,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(I0.makeRotationFromEuler(E.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Gu),c.material.toneMapped=he.getTransfer(v.colorSpace)!==Me,(h!==v||d!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,u=i.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new an(new ri(2,2),new je({name:"BackgroundMaterial",uniforms:Yi(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=he.getTransfer(v.colorSpace)!==Me,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,u=i.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null))}function A(I,E){I.getRGB(No,ac(i)),e.buffers.color.setClear(No.r,No.g,No.b,E,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(I,E=1){a.set(I),o=E,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(I){o=I,A(a,o)},render:p,addToRenderList:S,dispose:b}}function D0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(V,nt,O,Z,$){let ct=!1,J=d(V,Z,O,nt);r!==J&&(r=J,c(r.object)),ct=f(V,Z,O,$),ct&&m(V,Z,O,$),$!==null&&t.update($,i.ELEMENT_ARRAY_BUFFER),(ct||a)&&(a=!1,b(V,nt,O,Z),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function l(){return i.createVertexArray()}function c(V){return i.bindVertexArray(V)}function h(V){return i.deleteVertexArray(V)}function d(V,nt,O,Z){let $=Z.wireframe===!0,ct=n[nt.id];ct===void 0&&(ct={},n[nt.id]=ct);let J=V.isInstancedMesh===!0?V.id:0,ut=ct[J];ut===void 0&&(ut={},ct[J]=ut);let it=ut[O.id];it===void 0&&(it={},ut[O.id]=it);let ft=it[$];return ft===void 0&&(ft=u(l()),it[$]=ft),ft}function u(V){let nt=[],O=[],Z=[];for(let $=0;$<e;$++)nt[$]=0,O[$]=0,Z[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:nt,enabledAttributes:O,attributeDivisors:Z,object:V,attributes:{},index:null}}function f(V,nt,O,Z){let $=r.attributes,ct=nt.attributes,J=0,ut=O.getAttributes();for(let it in ut)if(ut[it].location>=0){let Pt=$[it],pt=ct[it];if(pt===void 0&&(it==="instanceMatrix"&&V.instanceMatrix&&(pt=V.instanceMatrix),it==="instanceColor"&&V.instanceColor&&(pt=V.instanceColor)),Pt===void 0||Pt.attribute!==pt||pt&&Pt.data!==pt.data)return!0;J++}return r.attributesNum!==J||r.index!==Z}function m(V,nt,O,Z){let $={},ct=nt.attributes,J=0,ut=O.getAttributes();for(let it in ut)if(ut[it].location>=0){let Pt=ct[it];Pt===void 0&&(it==="instanceMatrix"&&V.instanceMatrix&&(Pt=V.instanceMatrix),it==="instanceColor"&&V.instanceColor&&(Pt=V.instanceColor));let pt={};pt.attribute=Pt,Pt&&Pt.data&&(pt.data=Pt.data),$[it]=pt,J++}r.attributes=$,r.attributesNum=J,r.index=Z}function M(){let V=r.newAttributes;for(let nt=0,O=V.length;nt<O;nt++)V[nt]=0}function g(V){p(V,0)}function p(V,nt){let O=r.newAttributes,Z=r.enabledAttributes,$=r.attributeDivisors;O[V]=1,Z[V]===0&&(i.enableVertexAttribArray(V),Z[V]=1),$[V]!==nt&&(i.vertexAttribDivisor(V,nt),$[V]=nt)}function S(){let V=r.newAttributes,nt=r.enabledAttributes;for(let O=0,Z=nt.length;O<Z;O++)nt[O]!==V[O]&&(i.disableVertexAttribArray(O),nt[O]=0)}function A(V,nt,O,Z,$,ct,J){J===!0?i.vertexAttribIPointer(V,nt,O,$,ct):i.vertexAttribPointer(V,nt,O,Z,$,ct)}function b(V,nt,O,Z){M();let $=Z.attributes,ct=O.getAttributes(),J=nt.defaultAttributeValues;for(let ut in ct){let it=ct[ut];if(it.location>=0){let ft=$[ut];if(ft===void 0&&(ut==="instanceMatrix"&&V.instanceMatrix&&(ft=V.instanceMatrix),ut==="instanceColor"&&V.instanceColor&&(ft=V.instanceColor)),ft!==void 0){let Pt=ft.normalized,pt=ft.itemSize,te=t.get(ft);if(te===void 0)continue;let ot=te.buffer,Rt=te.type,Dt=te.bytesPerElement,kt=Rt===i.INT||Rt===i.UNSIGNED_INT||ft.gpuType===$a;if(ft.isInterleavedBufferAttribute){let At=ft.data,Zt=At.isInterleavedBuffer===!0?At.stride:At.itemSize,ve=ft.offset;if(At.isInstancedInterleavedBuffer||At.isInstancedBufferAttribute){for(let Ct=0;Ct<it.locationSize;Ct++)p(it.location+Ct,At.meshPerAttribute);V.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let Ct=0;Ct<it.locationSize;Ct++)g(it.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let Ct=0;Ct<it.locationSize;Ct++)A(it.location+Ct,pt/it.locationSize,Rt,Pt,Zt*Dt,(ve+pt/it.locationSize*Ct)*Dt,kt)}else{if(ft.isInstancedBufferAttribute){for(let At=0;At<it.locationSize;At++)p(it.location+At,ft.meshPerAttribute);V.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let At=0;At<it.locationSize;At++)g(it.location+At);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let At=0;At<it.locationSize;At++)A(it.location+At,pt/it.locationSize,Rt,Pt,pt*Dt,pt/it.locationSize*At*Dt,kt)}}else if(J!==void 0){let Pt=J[ut];if(Pt!==void 0)switch(Pt.length){case 2:i.vertexAttrib2fv(it.location,Pt);break;case 3:i.vertexAttrib3fv(it.location,Pt);break;case 4:i.vertexAttrib4fv(it.location,Pt);break;default:i.vertexAttrib1fv(it.location,Pt)}}}}S()}function I(){z();for(let V in n){let nt=n[V];for(let O in nt){let Z=nt[O];for(let $ in Z){let ct=Z[$];for(let J in ct)h(ct[J].object),delete ct[J];delete Z[$]}}delete n[V]}}function E(V){if(n[V.id]===void 0)return;let nt=n[V.id];for(let O in nt){let Z=nt[O];for(let $ in Z){let ct=Z[$];for(let J in ct)h(ct[J].object),delete ct[J];delete Z[$]}}delete n[V.id]}function v(V){for(let nt in n){let O=n[nt];for(let Z in O){let $=O[Z];if($[V.id]===void 0)continue;let ct=$[V.id];for(let J in ct)h(ct[J].object),delete ct[J];delete $[V.id]}}}function T(V){for(let nt in n){let O=n[nt],Z=V.isInstancedMesh===!0?V.id:0,$=O[Z];if($!==void 0){for(let ct in $){let J=$[ct];for(let ut in J)h(J[ut].object),delete J[ut];delete $[ct]}delete O[Z],Object.keys(O).length===0&&delete n[nt]}}}function z(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:z,resetDefaultState:P,dispose:I,releaseStatesOfGeometry:E,releaseStatesOfObject:T,releaseStatesOfProgram:v,initAttributes:M,enableAttribute:g,disableUnusedAttributes:S}}function N0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function U0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Fn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let T=v===Un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==_n&&v!==wn&&!T&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:M,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:b,maxSamples:I,samples:E}}function F0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Ln,o=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,M=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let S=r?0:n,A=S*4,b=p.clippingState||null;l.value=b,b=h(m,u,A,f);for(let I=0;I!==A;++I)b[I]=e[I];p.clippingState=b,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,m){let M=d!==null?d.length:0,g=null;if(M!==0){if(g=l.value,m!==!0||g===null){let p=f+M*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<p)&&(g=new Float32Array(p));for(let A=0,b=f;A!==M;++A,b+=4)a.copy(d[A]).applyMatrix4(S,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}var Su=256,O0=3,B0=20,Vu=256,Hu=16,z0=3,k0=new B,G0=new fe,Bo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Fo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=k0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(G0));let g=new Ss(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=m,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Su,Cr(t))}_fromTexture(t,e){t.mapping===ai||t.mapping===Mi?this._setSize(t.image.length===0?Su:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Oo(t,!1,!1),n=Math.log2(t)-O0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Oo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=V0(),this._integrationMaterial=H0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Hu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-z0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Vu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=W0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function V0(){return As("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vu}u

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
	`)}function H0(){return As("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hu}},`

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
	`)}function W0(){return As("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${B0}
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
	`)}function X0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Mr||f===Sr)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let M=new Lr(m.height);return M.fromEquirectangularTexture(i,u),t.set(u,M),u.addEventListener("dispose",c),o(M.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===Mr||f===Sr,M=f===ai||f===Mi;if(m||M){let g=e.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Bo(i)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let S=u.image;return m&&S&&S.height>0||M&&S&&l(S)?(n===null&&(n=new Bo(i)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===Mr?u.mapping=ai:f===Sr&&(u.mapping=Mi),u}function l(u){let f=0,m=6;for(let M=0;M<m;M++)u[M]!==void 0&&f++;return f===m}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function q0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&kn("WebGLRenderer: "+n+" extension not supported."),s}}}function Y0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let M=r.get(m);M&&(t.remove(M),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function h(m){let M=m.attributes;for(let g in M)t.update(M[g],i.ARRAY_BUFFER)}function d(m){let M=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let S=M!==null?M.count:g.count-1,A=g.count>=65535?nr:er,b=new A(Math.ceil(S/3)*6,1),I=b.array;if(M!==null){let v=M.array;p=M.version;for(let T=0,z=0;T<S;T+=3){let P=v[T+0],V=v[T+1],nt=v[T+2];I[z++]=P,I[z++]=V,I[z++]=V,I[z++]=nt,I[z++]=nt,I[z++]=P}}else{p=g.version;for(let v=0,T=0;v<S;v+=3){let z=v+0,P=v+1,V=v+2;I[T++]=z,I[T++]=P,I[T++]=P,I[T++]=V,I[T++]=V,I[T++]=z}}b.version=p;let E=r.get(m);E&&t.remove(E),r.set(m,b)}function u(m){let M=r.get(m);if(M){let g=m.index;g!==null&&M.version<g.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in s){let M=s[m].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Z0(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let M=0;for(let g=0;g<f;g++)M+=u[g];e.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function K0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function J0(i,t,e){let n=new WeakMap,s=new ce;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let z=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",z)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],A=0;f===!0&&(A=1),m===!0&&(A=2),M===!0&&(A=3);let b=o.attributes.position.count*A,I=1;b>t.maxTextureSize&&(I=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let E=new Float32Array(b*I*4*d),v=new Qs(E,b,I,d);v.type=wn,v.needsUpdate=!0;let T=A*4;for(let P=0;P<d;P++){let V=g[P],nt=p[P],O=S[P],Z=b*I*4*P;for(let $=0;$<V.count;$++){let ct=$*T;f===!0&&(s.fromBufferAttribute(V,$),E[Z+ct+0]=s.x,E[Z+ct+1]=s.y,E[Z+ct+2]=s.z,E[Z+ct+3]=0),m===!0&&(s.fromBufferAttribute(nt,$),E[Z+ct+4]=s.x,E[Z+ct+5]=s.y,E[Z+ct+6]=s.z,E[Z+ct+7]=0),M===!0&&(s.fromBufferAttribute(O,$),E[Z+ct+8]=s.x,E[Z+ct+9]=s.y,E[Z+ct+10]=s.z,E[Z+ct+11]=O.itemSize===4?s.w:1)}}u={count:d,texture:v,size:new Ut(b,I)},n.set(o,u),o.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let M=0;M<c.length;M++)f+=c[M];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function $0(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Q0={[Ul]:"LINEAR_TONE_MAPPING",[Fl]:"REINHARD_TONE_MAPPING",[Ol]:"CINEON_TONE_MAPPING",[Bl]:"ACES_FILMIC_TONE_MAPPING",[kl]:"AGX_TONE_MAPPING",[Gl]:"NEUTRAL_TONE_MAPPING",[zl]:"CUSTOM_TONE_MAPPING"};function j0(i,t,e,n,s,r){let a=new gn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new rn;h.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new We([0,2,0,0,2,0],2));let d=new Ua({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new an(h,d),f=new Ms(-1,1,1,-1,0,1),m=null,M=null,g=!1,p,S=null,A=[],b=!1,I=performance.now();this.setSize=function(E,v){a.setSize(E,v),o!==null&&o.setSize(E,v),l!==null&&l.setSize(E,v);for(let T=0;T<A.length;T++){let z=A[T];z.setSize&&z.setSize(E,v)}},this.setEffects=function(E){A=E,b=A.length>0&&A[0].isRenderPass===!0;let v=a.width,T=a.height;A.length>0&&o===null&&(o=new gn(v,T,{type:Un,depthBuffer:!1,stencilBuffer:!1}),l=new gn(v,T,{type:Un,depthBuffer:!1,stencilBuffer:!1}));let z=s===!0&&A.some(P=>P.needsDepthTexture===!0);z!==(a.depthTexture!==null)&&(z===!0&&c===null&&(c=new si(v,T),r===!0&&(c.format=qn,c.type=Xi)),a.dispose(),a.depthTexture=z?c:null,a.resolveDepthBuffer=z,a.storeMultisampledDepthBuffer=z);for(let P=0;P<A.length;P++){let V=A[P];V.setSize&&V.setSize(v,T),z&&V.needsDepthTexture===!0&&V.setDepthTexture&&V.setDepthTexture(c)}},this.begin=function(E,v){if(g||E.toneMapping===Xn&&A.length===0)return!1;if(S=v,v!==null){let T=v.width,z=v.height;(a.width!==T||a.height!==z)&&this.setSize(T,z)}return b===!1&&E.setRenderTarget(a),p=E.toneMapping,E.toneMapping=Xn,!0},this.hasRenderPass=function(){return b},this.end=function(E){E.toneMapping=p,g=!0;let v=performance.now(),T=(v-I)/1e3;I=v;let z=a,P=o;for(let V=0;V<A.length;V++){let nt=A[V];nt.enabled!==!1&&(nt.render(E,P,z,T),nt.needsSwap!==!1&&(z=P,P=P===o?l:o))}if(m!==E.outputColorSpace||M!==E.toneMapping){m=E.outputColorSpace,M=E.toneMapping,d.defines={},he.getTransfer(m)===Me&&(d.defines.SRGB_TRANSFER="");let V=Q0[M];V&&(d.defines[V]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=z.texture,E.setRenderTarget(S),E.render(u,f),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Wu=new Ze,Xu=new si(1,1),qu=new ar(1),Yu=new Qs,Zu=new wa,Ku=new rr,bu=[],Tu=[],wu=new Float32Array(16),Eu=new Float32Array(9),Au=new Float32Array(4);function Rs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=bu[s];if(r===void 0&&(r=new Float32Array(s),bu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ge(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ko(i,t){let e=Tu[t];e===void 0&&(e=new Int32Array(t),Tu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function tg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2fv(this.addr,t),Ge(e,t)}}function ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;i.uniform3fv(this.addr,t),Ge(e,t)}}function ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4fv(this.addr,t),Ge(e,t)}}function sg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(ke(e,n))return;Au.set(n),i.uniformMatrix2fv(this.addr,!1,Au),Ge(e,n)}}function rg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(ke(e,n))return;Eu.set(n),i.uniformMatrix3fv(this.addr,!1,Eu),Ge(e,n)}}function ag(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(ke(e,n))return;wu.set(n),i.uniformMatrix4fv(this.addr,!1,wu),Ge(e,n)}}function og(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2iv(this.addr,t),Ge(e,t)}}function cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3iv(this.addr,t),Ge(e,t)}}function hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4iv(this.addr,t),Ge(e,t)}}function ug(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2uiv(this.addr,t),Ge(e,t)}}function fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3uiv(this.addr,t),Ge(e,t)}}function pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4uiv(this.addr,t),Ge(e,t)}}function Go(i){return i.version===0&&(i.compareFunction=tc,i.needsUpdate=!0),i}function mg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Go(Xu):r=Wu,e.setTexture2D(t||r,s)}function gg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Zu,s)}function vg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Go(qu):r=Ku,e.setTextureCube(t||r,s)}function xg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Yu,s)}function _g(i){switch(i){case 5126:return tg;case 35664:return eg;case 35665:return ng;case 35666:return ig;case 35674:return sg;case 35675:return rg;case 35676:return ag;case 5124:case 35670:return og;case 35667:case 35671:return lg;case 35668:case 35672:return cg;case 35669:case 35673:return hg;case 5125:return ug;case 36294:return dg;case 36295:return fg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return vg;case 36289:case 36303:case 36311:case 36292:return xg}}function yg(i,t){i.uniform1fv(this.addr,t)}function Mg(i,t){let e=Rs(t,this.size,2);i.uniform2fv(this.addr,e)}function Sg(i,t){let e=Rs(t,this.size,3);i.uniform3fv(this.addr,e)}function bg(i,t){let e=Rs(t,this.size,4);i.uniform4fv(this.addr,e)}function Tg(i,t){let e=Rs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function wg(i,t){let e=Rs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Eg(i,t){let e=Rs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ag(i,t){i.uniform1iv(this.addr,t)}function Rg(i,t){i.uniform2iv(this.addr,t)}function Cg(i,t){i.uniform3iv(this.addr,t)}function Pg(i,t){i.uniform4iv(this.addr,t)}function Ig(i,t){i.uniform1uiv(this.addr,t)}function Lg(i,t){i.uniform2uiv(this.addr,t)}function Dg(i,t){i.uniform3uiv(this.addr,t)}function Ng(i,t){i.uniform4uiv(this.addr,t)}function Ug(i,t,e){let n=this.cache,s=t.length,r=ko(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Go(Xu):a=Wu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Fg(i,t,e){let n=this.cache,s=t.length,r=ko(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Zu,r[a])}function Og(i,t,e){let n=this.cache,s=t.length,r=ko(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Go(qu):a=Ku;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Bg(i,t,e){let n=this.cache,s=t.length,r=ko(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Yu,r[a])}function zg(i){switch(i){case 5126:return yg;case 35664:return Mg;case 35665:return Sg;case 35666:return bg;case 35674:return Tg;case 35675:return wg;case 35676:return Eg;case 5124:case 35670:return Ag;case 35667:case 35671:return Rg;case 35668:case 35672:return Cg;case 35669:case 35673:return Pg;case 5125:return Ig;case 36294:return Lg;case 36295:return Dg;case 36296:return Ng;case 35678:case 36198:case 36298:case 36306:case 35682:return Ug;case 35679:case 36299:case 36307:return Fg;case 35680:case 36300:case 36308:case 36293:return Og;case 36289:case 36303:case 36311:case 36292:return Bg}}var xc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=_g(e.type)}},_c=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zg(e.type)}},yc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},mc=/(\w+)(\])?(\[|\.)?/g;function Ru(i,t){i.seq.push(t),i.map[t.id]=t}function kg(i,t,e){let n=i.name,s=n.length;for(mc.lastIndex=0;;){let r=mc.exec(n),a=mc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ru(e,c===void 0?new xc(o,i,t):new _c(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new yc(o),Ru(e,d)),e=d}}}var Es=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);kg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Cu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Gg=37297,Vg=0;function Hg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Pu=new $t;function Wg(i){he._getMatrix(Pu,he.workingColorSpace,i);let t=`mat3( ${Pu.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(i)){case Ks:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Iu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Hg(i.getShaderSource(t),o)}else return r}function Xg(i,t){let e=Wg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var qg={[Ul]:"Linear",[Fl]:"Reinhard",[Ol]:"Cineon",[Bl]:"ACESFilmic",[kl]:"AgX",[Gl]:"Neutral",[zl]:"Custom"};function Yg(i,t){let e=qg[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Uo=new B;function Zg(){he.getLuminanceCoefficients(Uo);let i=Uo.x.toFixed(4),t=Uo.y.toFixed(4),e=Uo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ir).join(`
`)}function Jg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $g(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ir(i){return i!==""}function Lu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Du(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Qg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mc(i){return i.replace(Qg,jg)}function jg(i,t){let e=ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Mc(e)}var tv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nu(i){return i.replace(tv,ev)}function ev(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Uu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var nv={[_r]:"SHADOWMAP_TYPE_PCF",[bs]:"SHADOWMAP_TYPE_VSM"};function iv(i){return nv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var sv={[Mi]:"ENVMAP_MODE_REFRACTION"};function rv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":sv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var av={[Nl]:"ENVMAP_BLENDING_MULTIPLY",[Yh]:"ENVMAP_BLENDING_MIX",[Zh]:"ENVMAP_BLENDING_ADD"};function ov(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":av[i.combine]||"ENVMAP_BLENDING_NONE"}function lv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=iv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=rv(e),d=ov(e),u=Kg(e),f=Jg(r),m=s.createProgram(),M,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ir).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ir).join(`
`),g.length>0&&(g+=`
`)):(M=[Uu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ir).join(`
`),g=[Uu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xn?"#define TONE_MAPPING":"",e.toneMapping!==Xn?ae.tonemapping_pars_fragment:"",e.toneMapping!==Xn?Yg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,Xg("linearToOutputTexel",e.outputColorSpace),Zg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ir).join(`
`)),a=Mc(a),a=Lu(a,e),a=Du(a,e),o=Mc(o),o=Lu(o,e),o=Du(o,e),a=Nu(a),o=Nu(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",e.glslVersion===li?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===li?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=p+M+a,A=p+g+o,b=Cu(s,s.VERTEX_SHADER,S),I=Cu(s,s.FRAGMENT_SHADER,A);s.attachShader(m,b),s.attachShader(m,I),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(P){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(m)||"",nt=s.getShaderInfoLog(b)||"",O=s.getShaderInfoLog(I)||"",Z=V.trim(),$=nt.trim(),ct=O.trim(),J=!0,ut=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,b,I);else{let it=Iu(s,b,"vertex"),ft=Iu(s,I,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+Z+`
`+it+`
`+ft)}else Z!==""?Kt("WebGLProgram: Program Info Log:",Z):($===""||ct==="")&&(ut=!1);ut&&(P.diagnostics={runnable:J,programLog:Z,vertexShader:{log:$,prefix:M},fragmentShader:{log:ct,prefix:g}})}s.deleteShader(b),s.deleteShader(I),v=new Es(s,m),T=$g(s,m)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(m,Gg)),z},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Vg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=I,this}var cv=0,Sc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new bc(t),e.set(t,n)),n}},bc=class{constructor(t){this.id=cv++,this.code=t,this.usedTimes=0}};function hv(i){return i===Si||i===Ar||i===Rr}function uv(i,t,e,n,s,r){let a=new js,o=new Sc,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,T,z,P,V,nt){let O=P.fog,Z=V.geometry,$=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,ct=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,J=t.get(v.envMap||$,ct),ut=u[v.type],it=n.precision;v.precision!==null&&(it=n.getMaxPrecision(v.precision),it!==v.precision&&Kt("WebGLProgram.getParameters:",v.precision,"not supported, using",it,"instead."));let ft=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Pt=ft!==void 0?ft.length:0,pt=0;Z.morphAttributes.position!==void 0&&(pt=1),Z.morphAttributes.normal!==void 0&&(pt=2),Z.morphAttributes.color!==void 0&&(pt=3);let te,ot,Rt,Dt;if(ut){let rt=Zn[ut];te=rt.vertexShader,ot=rt.fragmentShader}else{te=v.vertexShader,ot=v.fragmentShader;let rt=o.getVertexShaderStage(v),vt=o.getFragmentShaderStage(v);o.update(v,rt,vt),Rt=rt.id,Dt=vt.id}let kt=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),Zt=V.isInstancedMesh===!0,ve=V.isBatchedMesh===!0,Ct=!!v.map,Qt=!!v.matcap,ue=!!J,ne=ue&&J.isPMREMTexture===!0,Se=!!v.aoMap,de=!!v.lightMap,jt=!!v.bumpMap&&v.wireframe===!1,xe=!!v.normalMap,qe=!!v.displacementMap,be=!!v.emissiveMap,De=!!v.metalnessMap,se=!!v.roughnessMap,Je=v.anisotropy>0,L=v.clearcoat>0,_e=v.diffuseRoughness>0,Ft=v.dispersion>0,pe=v.retroreflectivity>0,St=v.iridescence>0,Te=v.sheen>0,Xt=v.transmission>0,qt=Je&&!!v.anisotropyMap,w=L&&!!v.clearcoatMap,x=L&&!!v.clearcoatNormalMap,G=L&&!!v.clearcoatRoughnessMap,dt=_e&&!!v.diffuseRoughnessMap,lt=St&&!!v.iridescenceMap,_t=St&&!!v.iridescenceThicknessMap,yt=Te&&!!v.sheenColorMap,X=Te&&!!v.sheenRoughnessMap,K=!!v.specularMap,Mt=!!v.specularColorMap,Nt=!!v.specularIntensityMap,C=Xt&&!!v.transmissionMap,at=Xt&&!!v.thicknessMap,gt=!!v.gradientMap,R=!!v.alphaMap,D=v.alphaTest>0,W=!!v.alphaHash,tt=!!v.extensions,F=Xn;v.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(F=i.toneMapping);let mt=ne?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,st={shaderID:ut,shaderType:v.type,shaderName:v.name,vertexShader:te,fragmentShader:ot,defines:v.defines,customVertexShaderID:Rt,customFragmentShaderID:Dt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:it,batching:ve,batchingColor:ve&&V._colorsTexture!==null,instancing:Zt,instancingColor:Zt&&V.instanceColor!==null,instancingMorph:Zt&&V.morphTexture!==null,outputColorSpace:kt===null?i.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ct,matcap:Qt,envMap:ue,envMapMode:ue&&J.mapping,envMapPMREM:ne,envMapMaxLod:ne?mt.length-1:null,envMapSize:ne?mt[0].width:null,aoMap:Se,lightMap:de,bumpMap:jt,normalMap:xe,displacementMap:qe,emissiveMap:be,normalMapObjectSpace:xe&&v.normalMapType===$h,normalMapTangentSpace:xe&&v.normalMapType===$l,packedNormalMap:xe&&v.normalMapType===$l&&hv(v.normalMap.format),metalnessMap:De,roughnessMap:se,anisotropy:Je,anisotropyMap:qt,clearcoat:L,clearcoatMap:w,clearcoatNormalMap:x,clearcoatRoughnessMap:G,diffuseRoughness:_e,diffuseRoughnessMap:dt,dispersion:Ft,retroreflection:pe,iridescence:St,iridescenceMap:lt,iridescenceThicknessMap:_t,sheen:Te,sheenColorMap:yt,sheenRoughnessMap:X,specularMap:K,specularColorMap:Mt,specularIntensityMap:Nt,transmission:Xt,transmissionMap:C,thicknessMap:at,gradientMap:gt,opaque:v.transparent===!1&&v.blending===Ts&&v.alphaToCoverage===!1,alphaMap:R,alphaTest:D,alphaHash:W,combine:v.combine,mapUv:Ct&&f(v.map.channel),aoMapUv:Se&&f(v.aoMap.channel),lightMapUv:de&&f(v.lightMap.channel),bumpMapUv:jt&&f(v.bumpMap.channel),normalMapUv:xe&&f(v.normalMap.channel),displacementMapUv:qe&&f(v.displacementMap.channel),emissiveMapUv:be&&f(v.emissiveMap.channel),metalnessMapUv:De&&f(v.metalnessMap.channel),roughnessMapUv:se&&f(v.roughnessMap.channel),anisotropyMapUv:qt&&f(v.anisotropyMap.channel),clearcoatMapUv:w&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:X&&f(v.sheenRoughnessMap.channel),specularMapUv:K&&f(v.specularMap.channel),specularColorMapUv:Mt&&f(v.specularColorMap.channel),specularIntensityMapUv:Nt&&f(v.specularIntensityMap.channel),transmissionMapUv:C&&f(v.transmissionMap.channel),thicknessMapUv:at&&f(v.thicknessMap.channel),alphaMapUv:R&&f(v.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(xe||Je),vertexNormals:!!Z.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!Z.attributes.uv&&(Ct||R),fog:!!O,useFog:v.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||Z.attributes.normal===void 0&&xe===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:At,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:Z.attributes.position!==void 0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Pt,morphTextureStride:pt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:nt.filter(rt=>rt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:F,decodeVideoTexture:Ct&&v.map.isVideoTexture===!0&&he.getTransfer(v.map.colorSpace)===Me,decodeVideoTextureEmissive:be&&v.emissiveMap.isVideoTexture===!0&&he.getTransfer(v.emissiveMap.colorSpace)===Me,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ze,flipSided:v.side===Ke,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:tt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&v.extensions.multiDraw===!0||ve)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return st.vertexUv1s=l.has(1),st.vertexUv2s=l.has(2),st.vertexUv3s=l.has(3),l.clear(),st}function M(v){let T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(let z in v.defines)T.push(z),T.push(v.defines[z]);return v.isRawShaderMaterial===!1&&(g(T,v),p(T,v)),T.push(v.customProgramCacheKey),T.join()}function g(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapPMREM),v.push(T.envMapMaxLod),v.push(T.envMapSize),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.diffuseRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.numSunLights),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numSunLightShadows),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbeGrids),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function p(v,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function S(v){let T=u[v.type],z;if(T){let P=Zn[T];z=gu.clone(P.uniforms)}else z=v.uniforms;return z}function A(v,T){let z=h.get(T);return z!==void 0?++z.usedTimes:(z=new lv(i,T,v,s),c.push(z),h.set(T,z)),z}function b(v){if(--v.usedTimes===0){let T=c.indexOf(v);c[T]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function I(v){o.remove(v)}function E(){o.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:S,acquireProgram:A,releaseProgram:b,releaseShaderCache:I,programs:c,dispose:E}}function dv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function fv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Fu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ou(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,m,M,g,p){let S=i[t];return S===void 0?(S={id:u.id,object:u,geometry:f,material:m,materialVariant:a(u),groupOrder:M,renderOrder:u.renderOrder,z:g,group:p},i[t]=S):(S.id=u.id,S.object=u,S.geometry=f,S.material=m,S.materialVariant=a(u),S.groupOrder=M,S.renderOrder=u.renderOrder,S.z=g,S.group=p),t++,S}function l(u,f,m,M,g,p,S){S.reversedDepth===!0&&(g=-g);let A=o(u,f,m,M,g,p);m.transmission>0?n.push(A):m.transparent===!0?s.push(A):e.push(A)}function c(u,f,m,M,g,p){let S=o(u,f,m,M,g,p);m.transmission>0?n.unshift(S):m.transparent===!0?s.unshift(S):e.unshift(S)}function h(u,f){e.length>1&&e.sort(u||fv),n.length>1&&n.sort(f||Fu),s.length>1&&s.sort(f||Fu)}function d(){for(let u=t,f=i.length;u<f;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function pv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Ou,i.set(n,[a])):s>=r.length?(a=new Ou,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function mv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new fe};break;case"SpotLight":e={position:new B,direction:new B,color:new fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new fe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new fe,groundColor:new fe};break;case"RectAreaLight":e={color:new fe,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function gv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var vv=0;function xv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function _v(i){let t=new mv,e=gv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new Ce,a=new Ce;function o(c){let h=0,d=0,u=0,f=0,m=0,M=0,g=0,p=0,S=0,A=0,b=0,I=0,E=0,v=0,T=0,z=0;c.sort(xv);for(let V=0,nt=c.length;V<nt;V++){let O=c[V],Z=O.color,$=O.intensity,ct=O.distance,J=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Si?J=O.shadow.map.texture:J=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)h+=Z.r*$,d+=Z.g*$,u+=Z.b*$;else if(O.isSunLight){let ut=t.get(O);if(ut.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let it=O.shadow,ft=e.get(O);ft.shadowIntensity=it.intensity,ft.shadowBias=it.bias,ft.shadowNormalBias=it.normalBias,ft.shadowRadius=it.radius,ft.shadowMapSize.copy(it.mapSize).multiply(it.getFrameExtents()),n.sunShadow[m]=ft,n.sunShadowMap[m]=J;let Pt=it.getViewportCount();for(let pt=0;pt<Pt;pt++)n.sunShadowMatrix[M+pt]=it.getMatrix(pt),n.sunShadowCascade[M+pt]=it._cascadeData[pt];M+=Pt,m++}n.sun[f]=ut,f++}else if(O.isDirectionalLight){let ut=t.get(O);if(ut.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let it=O.shadow,ft=e.get(O);ft.shadowIntensity=it.intensity,ft.shadowBias=it.bias,ft.shadowNormalBias=it.normalBias,ft.shadowRadius=it.radius,ft.shadowMapSize=it.mapSize,n.directionalShadow[g]=ft,n.directionalShadowMap[g]=J,n.directionalShadowMatrix[g]=O.shadow.matrix,I++}n.directional[g]=ut,g++}else if(O.isSpotLight){let ut=t.get(O);ut.position.setFromMatrixPosition(O.matrixWorld),ut.color.copy(Z).multiplyScalar($),ut.distance=ct,ut.coneCos=Math.cos(O.angle),ut.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),ut.decay=O.decay,n.spot[S]=ut;let it=O.shadow;if(O.map&&(n.spotLightMap[T]=O.map,T++,it.updateMatrices(O),O.castShadow&&z++),n.spotLightMatrix[S]=it.matrix,O.castShadow){let ft=e.get(O);ft.shadowIntensity=it.intensity,ft.shadowBias=it.bias,ft.shadowNormalBias=it.normalBias,ft.shadowRadius=it.radius,ft.shadowMapSize=it.mapSize,n.spotShadow[S]=ft,n.spotShadowMap[S]=J,v++}S++}else if(O.isRectAreaLight){let ut=t.get(O);ut.color.copy(Z).multiplyScalar($),ut.halfWidth.set(O.width*.5,0,0),ut.halfHeight.set(0,O.height*.5,0),n.rectArea[A]=ut,A++}else if(O.isPointLight){let ut=t.get(O);if(ut.color.copy(O.color).multiplyScalar(O.intensity),ut.distance=O.distance,ut.decay=O.decay,O.castShadow){let it=O.shadow,ft=e.get(O);ft.shadowIntensity=it.intensity,ft.shadowBias=it.bias,ft.shadowNormalBias=it.normalBias,ft.shadowRadius=it.radius,ft.shadowMapSize=it.mapSize,ft.shadowCameraNear=it.camera.near,ft.shadowCameraFar=it.camera.far,n.pointShadow[p]=ft,n.pointShadowMap[p]=J,n.pointShadowMatrix[p]=O.shadow.matrix,E++}n.point[p]=ut,p++}else if(O.isHemisphereLight){let ut=t.get(O);ut.skyColor.copy(O.color).multiplyScalar($),ut.groundColor.copy(O.groundColor).multiplyScalar($),n.hemi[b]=ut,b++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let P=n.hash;(P.sunLength!==f||P.directionalLength!==g||P.pointLength!==p||P.spotLength!==S||P.rectAreaLength!==A||P.hemiLength!==b||P.numSunShadows!==m||P.numDirectionalShadows!==I||P.numPointShadows!==E||P.numSpotShadows!==v||P.numSpotMaps!==T)&&(n.sun.length=f,n.directional.length=g,n.spot.length=S,n.rectArea.length=A,n.point.length=p,n.hemi.length=b,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.directionalShadowMatrix.length=I,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+T-z,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=z,P.sunLength=f,P.directionalLength=g,P.pointLength=p,P.spotLength=S,P.rectAreaLength=A,P.hemiLength=b,P.numSunShadows=m,P.numDirectionalShadows=I,P.numPointShadows=E,P.numSpotShadows=v,P.numSpotMaps=T,n.version=vv++)}function l(c,h){let d=0,u=0,f=0,m=0,M=0,g=0,p=h.matrixWorldInverse;for(let S=0,A=c.length;S<A;S++){let b=c[S];if(b.isSunLight){let I=n.sun[d];I.direction.setFromMatrixPosition(b.matrixWorld),I.direction.transformDirection(p),d++}else if(b.isDirectionalLight){let I=n.directional[u];I.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(p),u++}else if(b.isSpotLight){let I=n.spot[m];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(p),I.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(p),m++}else if(b.isRectAreaLight){let I=n.rectArea[M];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(p),a.identity(),r.copy(b.matrixWorld),r.premultiply(p),a.extractRotation(r),I.halfWidth.set(b.width*.5,0,0),I.halfHeight.set(0,b.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),M++}else if(b.isPointLight){let I=n.point[f];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){let I=n.hemi[g];I.direction.setFromMatrixPosition(b.matrixWorld),I.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:n}}function Bu(i){let t=new _v(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function yv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Bu(i),t.set(s,[o])):r>=a.length?(o=new Bu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Mv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sv=`uniform sampler2D shadow_pass;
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
}`,bv=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Tv=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],zu=new Ce,Pr=new B,gc=new B;function wv(i,t,e){let n=new Bi,s=new Ut,r=new Ut,a=new ce,o=new Fa,l=new Oa,c={},h=e.maxTextureSize,d={[yi]:Ke,[Ke]:yi,[ze]:ze},u=new je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:Mv,fragmentShader:Sv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new rn;m.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new an(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_r;let p=this.type;this.render=function(E,v,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===Rh&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_r);let z=i.getRenderTarget(),P=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),nt=i.state;nt.setBlending(Hi),nt.buffers.depth.getReversed()===!0?nt.buffers.color.setClear(0,0,0,0):nt.buffers.color.setClear(1,1,1,1),nt.buffers.depth.setTest(!0),nt.setScissorTest(!1);let O=p!==this.type;O&&v.traverse(function(Z){Z.material&&(Array.isArray(Z.material)?Z.material.forEach($=>$.needsUpdate=!0):Z.material.needsUpdate=!0)});for(let Z=0,$=E.length;Z<$;Z++){let ct=E[Z],J=ct.shadow;if(J===void 0){Kt("WebGLShadowMap:",ct,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let ut=J.getFrameExtents();s.multiply(ut),r.copy(J.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ut.x),s.x=r.x*ut.x,J.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ut.y),s.y=r.y*ut.y,J.mapSize.y=r.y));let it=i.state.buffers.depth.getReversed();if(J.camera._reversedDepth=it,J.map===null||O===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===bs){if(ct.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new gn(s.x,s.y,{format:Si,type:Un,minFilter:Xe,magFilter:Xe,generateMipmaps:!1}),J.map.texture.name=ct.name+".shadowMap",J.map.depthTexture=new si(s.x,s.y,wn),J.map.depthTexture.name=ct.name+".shadowMapDepth",J.map.depthTexture.format=Gn,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Ie,J.map.depthTexture.magFilter=Ie}else ct.isPointLight?(J.map=new Lr(s.x),J.map.depthTexture=new ar(s.x,Nn)):(J.map=new gn(s.x,s.y),J.map.depthTexture=new si(s.x,s.y,Nn)),J.map.depthTexture.name=ct.name+".shadowMap",J.map.depthTexture.format=Gn,this.type===_r?(J.map.depthTexture.compareFunction=it?jl:Ql,J.map.depthTexture.minFilter=Xe,J.map.depthTexture.magFilter=Xe):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Ie,J.map.depthTexture.magFilter=Ie);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);let ft=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();ct.isPointLight!==!0&&J.updateMatrices(ct,T);let Pt=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:T.layers;for(let pt=0;pt<ft;pt++){let te=J.getCamera(pt);if(ct.isPointLight){let ot=J.camera,Rt=J.matrix,Dt=ct.distance||ot.far;Dt!==ot.far&&(ot.far=Dt,ot.updateProjectionMatrix()),Pr.setFromMatrixPosition(ct.matrixWorld),ot.position.copy(Pr),gc.copy(ot.position),gc.add(bv[pt]),ot.up.copy(Tv[pt]),ot.lookAt(gc),ot.updateMatrixWorld(),Rt.makeTranslation(-Pr.x,-Pr.y,-Pr.z),zu.multiplyMatrices(ot.projectionMatrix,ot.matrixWorldInverse),J._frustum.setFromProjectionMatrix(zu,ot.coordinateSystem,ot.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)i.setRenderTarget(J.map,pt),i.clear();else{pt===0&&(i.setRenderTarget(J.map),i.clear());let ot=J.getViewport(pt);a.set(r.x*ot.x,r.y*ot.y,r.x*ot.z,r.y*ot.w),nt.viewport(a)}n=J.getFrustum(pt),b(v,T,te,ct,Pt,this.type)}J.isPointLightShadow!==!0&&this.type===bs&&S(J,T),J.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(z,P,V)};function S(E,v){let T=t.update(M);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new gn(s.x,s.y,{format:Si,type:Un}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(v,null,T,u,M,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(v,null,T,f,M,null)}function A(E,v,T,z){let P=null,V=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(V!==void 0)P=V;else if(P=T.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let nt=P.uuid,O=v.uuid,Z=c[nt];Z===void 0&&(Z={},c[nt]=Z);let $=Z[O];$===void 0&&($=P.clone(),Z[O]=$,v.addEventListener("dispose",I)),P=$}if(P.visible=v.visible,P.wireframe=v.wireframe,z===bs?P.side=v.shadowSide!==null?v.shadowSide:v.side:P.side=v.shadowSide!==null?v.shadowSide:d[v.side],P.alphaMap=v.alphaMap,P.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,P.map=v.map,P.clipShadows=v.clipShadows,P.clippingPlanes=v.clippingPlanes,P.clipIntersection=v.clipIntersection,P.displacementMap=v.displacementMap,P.displacementScale=v.displacementScale,P.displacementBias=v.displacementBias,P.wireframeLinewidth=v.wireframeLinewidth,P.linewidth=v.linewidth,T.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let nt=i.properties.get(P);nt.light=T}return P}function b(E,v,T,z,P,V){if(E.visible===!1)return;if(E.layers.test(P)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&V===bs)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let Z=t.update(E),$=E.material;if(Array.isArray($)){let ct=Z.groups;for(let J=0,ut=ct.length;J<ut;J++){let it=ct[J],ft=$[it.materialIndex];if(ft&&ft.visible){let Pt=A(E,ft,z,V);E.onBeforeShadow(i,E,v,T,Z,Pt,it),i.renderBufferDirect(T,null,Z,Pt,E,it),E.onAfterShadow(i,E,v,T,Z,Pt,it)}}}else if($.visible){let ct=A(E,$,z,V);E.onBeforeShadow(i,E,v,T,Z,ct,null),i.renderBufferDirect(T,null,Z,ct,E,null),E.onAfterShadow(i,E,v,T,Z,ct,null)}}let O=E.children;for(let Z=0,$=O.length;Z<$;Z++)b(O[Z],v,T,z,P,V)}function I(E){E.target.removeEventListener("dispose",I);for(let T in c){let z=c[T],P=E.target.uuid;P in z&&(z[P].dispose(),delete z[P])}}}function Ev(i,t){function e(){let C=!1,at=new ce,gt=null,R=new ce(0,0,0,0);return{setMask:function(D){gt!==D&&!C&&(i.colorMask(D,D,D,D),gt=D)},setLocked:function(D){C=D},setClear:function(D,W,tt,F,mt){mt===!0&&(D*=F,W*=F,tt*=F),at.set(D,W,tt,F),R.equals(at)===!1&&(i.clearColor(D,W,tt,F),R.copy(at))},reset:function(){C=!1,gt=null,R.set(-1,0,0,0)}}}function n(){let C=!1,at=!1,gt=null,R=null,D=null;return{setReversed:function(W){if(at!==W){let tt=t.get("EXT_clip_control");W?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),at=W;let F=D;D=null,this.setClear(F)}},getReversed:function(){return at},setTest:function(W){W?At(i.DEPTH_TEST):Zt(i.DEPTH_TEST)},setMask:function(W){gt!==W&&!C&&(i.depthMask(W),gt=W)},setFunc:function(W){if(at&&(W=lu[W]),R!==W){switch(W){case pa:i.depthFunc(i.NEVER);break;case ma:i.depthFunc(i.ALWAYS);break;case ga:i.depthFunc(i.LESS);break;case fs:i.depthFunc(i.LEQUAL);break;case va:i.depthFunc(i.EQUAL);break;case xa:i.depthFunc(i.GEQUAL);break;case _a:i.depthFunc(i.GREATER);break;case ya:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}R=W}},setLocked:function(W){C=W},setClear:function(W){D!==W&&(D=W,at&&(W=1-W),i.clearDepth(W))},reset:function(){C=!1,gt=null,R=null,D=null,at=!1}}}function s(){let C=!1,at=null,gt=null,R=null,D=null,W=null,tt=null,F=null,mt=null;return{setTest:function(st){C||(st?At(i.STENCIL_TEST):Zt(i.STENCIL_TEST))},setMask:function(st){at!==st&&!C&&(i.stencilMask(st),at=st)},setFunc:function(st,rt,vt){(gt!==st||R!==rt||D!==vt)&&(i.stencilFunc(st,rt,vt),gt=st,R=rt,D=vt)},setOp:function(st,rt,vt){(W!==st||tt!==rt||F!==vt)&&(i.stencilOp(st,rt,vt),W=st,tt=rt,F=vt)},setLocked:function(st){C=st},setClear:function(st){mt!==st&&(i.clearStencil(st),mt=st)},reset:function(){C=!1,at=null,gt=null,R=null,D=null,W=null,tt=null,F=null,mt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],M=null,g=!1,p=null,S=null,A=null,b=null,I=null,E=null,v=null,T=new fe(0,0,0),z=0,P=!1,V=null,nt=null,O=null,Z=null,$=null,ct=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,ut=0,it=i.getParameter(i.VERSION);it.indexOf("WebGL")!==-1?(ut=parseFloat(/^WebGL (\d)/.exec(it)[1]),J=ut>=1):it.indexOf("OpenGL ES")!==-1&&(ut=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),J=ut>=2);let ft=null,Pt={},pt=i.getParameter(i.SCISSOR_BOX),te=i.getParameter(i.VIEWPORT),ot=new ce().fromArray(pt),Rt=new ce().fromArray(te);function Dt(C,at,gt,R){let D=new Uint8Array(4),W=i.createTexture();i.bindTexture(C,W),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let tt=0;tt<gt;tt++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(at,0,i.RGBA,1,1,R,0,i.RGBA,i.UNSIGNED_BYTE,D):i.texImage2D(at+tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,D);return W}let kt={};kt[i.TEXTURE_2D]=Dt(i.TEXTURE_2D,i.TEXTURE_2D,1),kt[i.TEXTURE_CUBE_MAP]=Dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[i.TEXTURE_2D_ARRAY]=Dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),kt[i.TEXTURE_3D]=Dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),At(i.DEPTH_TEST),a.setFunc(fs),xe(!1),qe(Cl),At(i.CULL_FACE),de(Hi);function At(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Zt(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function ve(C,at){return C===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===at&&u[i.READ_FRAMEBUFFER]===at?!1:(i.bindFramebuffer(i.FRAMEBUFFER,at),u[i.DRAW_FRAMEBUFFER]=at,u[i.READ_FRAMEBUFFER]=at,!0):u[C]===at?!1:(i.bindFramebuffer(C,at),u[C]=at,!0)}function Ct(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),u[C]||null}function Qt(C,at){let gt=m,R=!1;if(C){gt=f.get(at),gt===void 0&&(gt=[],f.set(at,gt));let D=C.textures;if(gt.length!==D.length||gt[0]!==i.COLOR_ATTACHMENT0){for(let W=0,tt=D.length;W<tt;W++)gt[W]=i.COLOR_ATTACHMENT0+W;gt.length=D.length,R=!0}}else gt[0]!==i.BACK&&(gt[0]=i.BACK,R=!0);R&&i.drawBuffers(gt)}function ue(C){return M!==C?(i.useProgram(C),M=C,!0):!1}let ne={[Wi]:i.FUNC_ADD,[Ph]:i.FUNC_SUBTRACT,[Ih]:i.FUNC_REVERSE_SUBTRACT};ne[Lh]=i.MIN,ne[Dh]=i.MAX;let Se={[Nh]:i.ZERO,[Uh]:i.ONE,[Fh]:i.SRC_COLOR,[Ll]:i.SRC_ALPHA,[Vh]:i.SRC_ALPHA_SATURATE,[kh]:i.DST_COLOR,[Bh]:i.DST_ALPHA,[Oh]:i.ONE_MINUS_SRC_COLOR,[Dl]:i.ONE_MINUS_SRC_ALPHA,[Gh]:i.ONE_MINUS_DST_COLOR,[zh]:i.ONE_MINUS_DST_ALPHA,[Hh]:i.CONSTANT_COLOR,[Wh]:i.ONE_MINUS_CONSTANT_COLOR,[Xh]:i.CONSTANT_ALPHA,[qh]:i.ONE_MINUS_CONSTANT_ALPHA};function de(C,at,gt,R,D,W,tt,F,mt,st){if(C===Hi){g===!0&&(Zt(i.BLEND),g=!1);return}if(g===!1&&(At(i.BLEND),g=!0),C!==Ch){if(C!==p||st!==P){if((S!==Wi||I!==Wi)&&(i.blendEquation(i.FUNC_ADD),S=Wi,I=Wi),st)switch(C){case Ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yr:i.blendFunc(i.ONE,i.ONE);break;case Pl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Il:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Jt("WebGLState: Invalid blending: ",C);break}else switch(C){case Ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Pl:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Il:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",C);break}A=null,b=null,E=null,v=null,T.set(0,0,0),z=0,p=C,P=st}return}D=D||at,W=W||gt,tt=tt||R,(at!==S||D!==I)&&(i.blendEquationSeparate(ne[at],ne[D]),S=at,I=D),(gt!==A||R!==b||W!==E||tt!==v)&&(i.blendFuncSeparate(Se[gt],Se[R],Se[W],Se[tt]),A=gt,b=R,E=W,v=tt),(F.equals(T)===!1||mt!==z)&&(i.blendColor(F.r,F.g,F.b,mt),T.copy(F),z=mt),p=C,P=!1}function jt(C,at){C.side===ze?Zt(i.CULL_FACE):At(i.CULL_FACE);let gt=C.side===Ke;at&&(gt=!gt),xe(gt),C.blending===Ts&&C.transparent===!1?de(Hi):de(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let R=C.stencilWrite;o.setTest(R),R&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),De(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?At(i.SAMPLE_ALPHA_TO_COVERAGE):Zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function xe(C){V!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),V=C)}function qe(C){C!==Eh?(At(i.CULL_FACE),C!==nt&&(C===Cl?i.cullFace(i.BACK):C===Ah?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Zt(i.CULL_FACE),nt=C}function be(C){C!==O&&(J&&i.lineWidth(C),O=C)}function De(C,at,gt){C?(At(i.POLYGON_OFFSET_FILL),(Z!==at||$!==gt)&&(Z=at,$=gt,a.getReversed()&&(at=-at,gt=-gt),i.polygonOffset(at,gt))):Zt(i.POLYGON_OFFSET_FILL)}function se(C){C?At(i.SCISSOR_TEST):Zt(i.SCISSOR_TEST)}function Je(C){C===void 0&&(C=i.TEXTURE0+ct-1),ft!==C&&(i.activeTexture(C),ft=C)}function L(C,at,gt){gt===void 0&&(ft===null?gt=i.TEXTURE0+ct-1:gt=ft);let R=Pt[gt];R===void 0&&(R={type:void 0,texture:void 0},Pt[gt]=R),(R.type!==C||R.texture!==at)&&(ft!==gt&&(i.activeTexture(gt),ft=gt),i.bindTexture(C,at||kt[C]),R.type=C,R.texture=at)}function _e(){let C=Pt[ft];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Ft(){try{i.compressedTexImage2D(...arguments)}catch(C){Jt("WebGLState:",C)}}function pe(){try{i.compressedTexImage3D(...arguments)}catch(C){Jt("WebGLState:",C)}}function St(){try{i.texSubImage2D(...arguments)}catch(C){Jt("WebGLState:",C)}}function Te(){try{i.texSubImage3D(...arguments)}catch(C){Jt("WebGLState:",C)}}function Xt(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Jt("WebGLState:",C)}}function qt(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Jt("WebGLState:",C)}}function w(){try{i.texStorage2D(...arguments)}catch(C){Jt("WebGLState:",C)}}function x(){try{i.texStorage3D(...arguments)}catch(C){Jt("WebGLState:",C)}}function G(){try{i.texImage2D(...arguments)}catch(C){Jt("WebGLState:",C)}}function dt(){try{i.texImage3D(...arguments)}catch(C){Jt("WebGLState:",C)}}function lt(C){return d[C]!==void 0?d[C]:i.getParameter(C)}function _t(C,at){d[C]!==at&&(i.pixelStorei(C,at),d[C]=at)}function yt(C){ot.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),ot.copy(C))}function X(C){Rt.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),Rt.copy(C))}function K(C,at){let gt=c.get(at);gt===void 0&&(gt=new WeakMap,c.set(at,gt));let R=gt.get(C);R===void 0&&(R=i.getUniformBlockIndex(at,C.name),i.uniformBlockBinding(at,R,R),gt.set(C,R))}function Mt(C,at,gt){let D=c.get(at).get(C);l[D]!==gt&&(i.bindBufferBase(i.UNIFORM_BUFFER,D,gt),l[D]=gt)}function Nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},ft=null,Pt={},u={},l={},f=new WeakMap,m=[],M=null,g=!1,p=null,S=null,A=null,b=null,I=null,E=null,v=null,T=new fe(0,0,0),z=0,P=!1,V=null,nt=null,O=null,Z=null,$=null,ot.set(0,0,i.canvas.width,i.canvas.height),Rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:At,disable:Zt,bindFramebuffer:ve,getBoundFramebuffer:Ct,drawBuffers:Qt,useProgram:ue,setBlending:de,setMaterial:jt,setFlipSided:xe,setCullFace:qe,setLineWidth:be,setPolygonOffset:De,setScissorTest:se,activeTexture:Je,bindTexture:L,unbindTexture:_e,compressedTexImage2D:Ft,compressedTexImage3D:pe,texImage2D:G,texImage3D:dt,pixelStorei:_t,getParameter:lt,updateUBOMapping:K,uniformBlockBinding:Mt,texStorage2D:w,texStorage3D:x,texSubImage2D:St,texSubImage3D:Te,compressedTexSubImage2D:Xt,compressedTexSubImage3D:qt,scissor:yt,viewport:X,reset:Nt}}function Av(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ut,h=new WeakMap,d=new Set,u,f=new WeakMap,m=new Set,M=new FinalizationRegistry(w=>m.delete(w)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,x){return g?new OffscreenCanvas(w,x):$s("canvas")}function S(w,x,G){let dt=1,lt=qt(w);if((lt.width>G||lt.height>G)&&(dt=G/Math.max(lt.width,lt.height)),dt<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let _t=Math.floor(dt*lt.width),yt=Math.floor(dt*lt.height);u===void 0&&(u=p(_t,yt));let X=x?p(_t,yt):u;return X.width=_t,X.height=yt,X.getContext("2d").drawImage(w,0,0,_t,yt),Kt("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+_t+"x"+yt+")."),X}else return"data"in w&&Kt("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),w;return w}function A(w){return w.type===wn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function b(w){i.generateMipmap(w)}function I(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(w,x,G,dt,lt,_t=!1){if(w!==null){if(i[w]!==void 0)return i[w];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let yt;dt&&(yt=t.get("EXT_texture_norm16"),yt||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=x;if(x===i.RED&&(G===i.FLOAT&&(X=i.R32F),G===i.HALF_FLOAT&&(X=i.R16F),G===i.UNSIGNED_BYTE&&(X=i.R8),G===i.UNSIGNED_SHORT&&yt&&(X=yt.R16_EXT),G===i.SHORT&&yt&&(X=yt.R16_SNORM_EXT)),x===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(X=i.R8UI),G===i.UNSIGNED_SHORT&&(X=i.R16UI),G===i.UNSIGNED_INT&&(X=i.R32UI),G===i.BYTE&&(X=i.R8I),G===i.SHORT&&(X=i.R16I),G===i.INT&&(X=i.R32I)),x===i.RG&&(G===i.FLOAT&&(X=i.RG32F),G===i.HALF_FLOAT&&(X=i.RG16F),G===i.UNSIGNED_BYTE&&(X=i.RG8),G===i.UNSIGNED_SHORT&&yt&&(X=yt.RG16_EXT),G===i.SHORT&&yt&&(X=yt.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(X=i.RG8UI),G===i.UNSIGNED_SHORT&&(X=i.RG16UI),G===i.UNSIGNED_INT&&(X=i.RG32UI),G===i.BYTE&&(X=i.RG8I),G===i.SHORT&&(X=i.RG16I),G===i.INT&&(X=i.RG32I)),x===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(X=i.RGB8UI),G===i.UNSIGNED_SHORT&&(X=i.RGB16UI),G===i.UNSIGNED_INT&&(X=i.RGB32UI),G===i.BYTE&&(X=i.RGB8I),G===i.SHORT&&(X=i.RGB16I),G===i.INT&&(X=i.RGB32I)),x===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),G===i.UNSIGNED_INT&&(X=i.RGBA32UI),G===i.BYTE&&(X=i.RGBA8I),G===i.SHORT&&(X=i.RGBA16I),G===i.INT&&(X=i.RGBA32I)),x===i.RGB&&(G===i.UNSIGNED_SHORT&&yt&&(X=yt.RGB16_EXT),G===i.SHORT&&yt&&(X=yt.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),x===i.RGBA){let K=_t?Ks:he.getTransfer(lt);G===i.FLOAT&&(X=i.RGBA32F),G===i.HALF_FLOAT&&(X=i.RGBA16F),G===i.UNSIGNED_BYTE&&(X=K===Me?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&yt&&(X=yt.RGBA16_EXT),G===i.SHORT&&yt&&(X=yt.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function v(w,x){let G;return w?x===null||x===Nn||x===Xi?G=i.DEPTH24_STENCIL8:x===wn?G=i.DEPTH32F_STENCIL8:x===ws&&(G=i.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Nn||x===Xi?G=i.DEPTH_COMPONENT24:x===wn?G=i.DEPTH_COMPONENT32F:x===ws&&(G=i.DEPTH_COMPONENT16),G}function T(w,x){return A(w)===!0||w.isFramebufferTexture&&w.minFilter!==Ie&&w.minFilter!==Xe?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function z(w){let x=new WeakRef(w);n.get(w).__ref=x,m.add(x),M.register(w,x,x)}function P(w){let x=n.get(w).__ref;x!==void 0&&(m.delete(x),M.unregister(x))}function V(w){O(w.target)}function nt(w){Z(w.target)}function O(w){w.removeEventListener("dispose",V),P(w),ct(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&d.delete(w)}function Z(w){w.removeEventListener("dispose",nt),P(w),ut(w)}function $(){for(let w of m){let x=w.deref();x!==void 0&&(x.isRenderTarget===!0?Z(x):O(x))}m.clear(),d.clear()}function ct(w){let x=n.get(w);if(x.__webglInit===void 0)return;let G=w.source,dt=f.get(G);if(dt){let lt=dt[x.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&J(w),Object.keys(dt).length===0&&f.delete(G)}n.remove(w)}function J(w){let x=n.get(w);i.deleteTexture(x.__webglTexture);let G=w.source,dt=f.get(G);delete dt[x.__cacheKey],a.memory.textures--}function ut(w){let x=n.get(w);x.__depthDisposeCallback&&x.__depthDisposeCallback();let G=w.depthTexture;if(G&&G.renderTarget===w&&O(G),w.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(x.__webglFramebuffer[lt]))for(let _t=0;_t<x.__webglFramebuffer[lt].length;_t++)i.deleteFramebuffer(x.__webglFramebuffer[lt][_t]);else i.deleteFramebuffer(x.__webglFramebuffer[lt]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[lt])}else{if(Array.isArray(x.__webglFramebuffer))for(let lt=0;lt<x.__webglFramebuffer.length;lt++)i.deleteFramebuffer(x.__webglFramebuffer[lt]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let lt=0;lt<x.__webglColorRenderbuffer.length;lt++)x.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[lt]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let dt=w.textures;for(let lt=0,_t=dt.length;lt<_t;lt++){let yt=n.get(dt[lt]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),a.memory.textures--),n.remove(dt[lt])}n.remove(w)}let it=0;function ft(){it=0}function Pt(){return it}function pt(w){it=w}function te(){let w=it;return w>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),it+=1,w}function ot(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.mipmapsAutoUpdate),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function Rt(w,x){let G=n.get(w);if(w.isVideoTexture&&Te(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&G.__version!==w.version){let dt=w.image;if(dt===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{de(G,w,x);return}}else w.isExternalTexture&&(G.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+x)}function Dt(w,x){let G=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version){de(G,w,x);return}else w.isExternalTexture&&(G.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+x)}function kt(w,x){let G=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version){de(G,w,x);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+x)}function At(w,x){let G=n.get(w);if(w.version>0&&G.__version!==w.version){jt(G,w,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+x)}let Zt={[Di]:i.REPEAT,[bn]:i.CLAMP_TO_EDGE,[Ma]:i.MIRRORED_REPEAT},ve={[Ie]:i.NEAREST,[Ja]:i.NEAREST_MIPMAP_NEAREST,[Hl]:i.NEAREST_MIPMAP_LINEAR,[Xe]:i.LINEAR,[Kh]:i.LINEAR_MIPMAP_NEAREST,[oi]:i.LINEAR_MIPMAP_LINEAR},Ct={[jh]:i.NEVER,[tc]:i.ALWAYS,[tu]:i.LESS,[Ql]:i.LEQUAL,[eu]:i.EQUAL,[jl]:i.GEQUAL,[nu]:i.GREATER,[iu]:i.NOTEQUAL};function Qt(w,x){let G=x.magFilter,dt=x.minFilter;if(x.type===wn&&x.format!==Gn&&x.format!==qn&&t.has("OES_texture_float_linear")===!1&&((G!==Ie||dt!==Ie&&dt!==Ja)&&kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Ie,dt=dt!==Ie&&dt!==Xe&&x.mipmaps.length>0?Ja:Ie),i.texParameteri(w,i.TEXTURE_WRAP_S,Zt[x.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Zt[x.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Zt[x.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ve[G]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ve[dt]),x.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Ct[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ie||x.minFilter!==Hl&&x.minFilter!==oi||x.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let lt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ue(w,x){let G=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",V),z(x));let dt=x.source,lt=f.get(dt);lt===void 0&&(lt={},f.set(dt,lt));let _t=ot(x);if(_t!==w.__cacheKey){lt[_t]===void 0&&(lt[_t]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),lt[_t].usedTimes++;let yt=lt[w.__cacheKey];yt!==void 0&&(lt[w.__cacheKey].usedTimes--,yt.usedTimes===0&&J(x)),w.__cacheKey=_t,w.__webglTexture=lt[_t].texture}return G}function ne(w,x,G){return Math.floor(Math.floor(w/G)/x)}function Se(w,x,G,dt){let _t=w.updateRanges;if(_t.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,G,dt,x.data);else{_t.sort((Nt,C)=>Nt.start-C.start);let yt=0;for(let Nt=1;Nt<_t.length;Nt++){let C=_t[yt],at=_t[Nt],gt=C.start+C.count,R=ne(at.start,x.width,4),D=ne(C.start,x.width,4);at.start<=gt+1&&R===D&&ne(at.start+at.count-1,x.width,4)===R?C.count=Math.max(C.count,at.start+at.count-C.start):(++yt,_t[yt]=at)}_t.length=yt+1;let X=e.getParameter(i.UNPACK_ROW_LENGTH),K=e.getParameter(i.UNPACK_SKIP_PIXELS),Mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Nt=0,C=_t.length;Nt<C;Nt++){let at=_t[Nt],gt=Math.floor(at.start/4),R=Math.ceil(at.count/4),D=gt%x.width,W=Math.floor(gt/x.width),tt=R,F=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,D),e.pixelStorei(i.UNPACK_SKIP_ROWS,W),e.texSubImage2D(i.TEXTURE_2D,0,D,W,tt,F,G,dt,x.data)}w.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,X),e.pixelStorei(i.UNPACK_SKIP_PIXELS,K),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt)}}function de(w,x,G){let dt=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(dt=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(dt=i.TEXTURE_3D);let lt=ue(w,x),_t=x.source;e.bindTexture(dt,w.__webglTexture,i.TEXTURE0+G);let yt=n.get(_t);if(_t.version!==yt.__version||lt===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let F=he.getPrimaries(he.workingColorSpace),mt=x.colorSpace===On?null:he.getPrimaries(x.colorSpace),st=x.colorSpace===On||F===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let K=S(x.image,!1,s.maxTextureSize);K=Xt(x,K);let Mt=r.convert(x.format,x.colorSpace),Nt=r.convert(x.type),C=E(x.internalFormat,Mt,Nt,x.normalized,x.colorSpace,x.isVideoTexture);Qt(dt,x);let at,gt=x.mipmaps,R=x.isVideoTexture!==!0,D=yt.__version===void 0||lt===!0,W=_t.dataReady,tt=T(x,K);if(x.isDepthTexture)C=v(x.format===qn,x.type),D&&(R?e.texStorage2D(i.TEXTURE_2D,1,C,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,C,K.width,K.height,0,Mt,Nt,null));else if(x.isDataTexture)if(gt.length>0){R&&D&&e.texStorage2D(i.TEXTURE_2D,tt,C,gt[0].width,gt[0].height);for(let F=0,mt=gt.length;F<mt;F++)at=gt[F],R?W&&e.texSubImage2D(i.TEXTURE_2D,F,0,0,at.width,at.height,Mt,Nt,at.data):e.texImage2D(i.TEXTURE_2D,F,C,at.width,at.height,0,Mt,Nt,at.data);x.generateMipmaps=!1}else R?(D&&e.texStorage2D(i.TEXTURE_2D,tt,C,K.width,K.height),W&&Se(x,K,Mt,Nt)):e.texImage2D(i.TEXTURE_2D,0,C,K.width,K.height,0,Mt,Nt,K.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){R&&D&&e.texStorage3D(i.TEXTURE_2D_ARRAY,tt,C,gt[0].width,gt[0].height,K.depth);for(let F=0,mt=gt.length;F<mt;F++)if(at=gt[F],x.format!==Fn)if(Mt!==null)if(R){if(W)if(x.layerUpdates.size>0){let st=cc(at.width,at.height,x.format,x.type);for(let rt of x.layerUpdates){let vt=at.data.subarray(rt*st/at.data.BYTES_PER_ELEMENT,(rt+1)*st/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,F,0,0,rt,at.width,at.height,1,Mt,vt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,F,0,0,0,at.width,at.height,K.depth,Mt,at.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,F,C,at.width,at.height,K.depth,0,at.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else R?W&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,F,0,0,0,at.width,at.height,K.depth,Mt,Nt,at.data):e.texImage3D(i.TEXTURE_2D_ARRAY,F,C,at.width,at.height,K.depth,0,Mt,Nt,at.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{R&&D&&e.texStorage2D(i.TEXTURE_2D,tt,C,gt[0].width,gt[0].height);for(let F=0,mt=gt.length;F<mt;F++)at=gt[F],x.format!==Fn?Mt!==null?R?W&&e.compressedTexSubImage2D(i.TEXTURE_2D,F,0,0,at.width,at.height,Mt,at.data):e.compressedTexImage2D(i.TEXTURE_2D,F,C,at.width,at.height,0,at.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):R?W&&e.texSubImage2D(i.TEXTURE_2D,F,0,0,at.width,at.height,Mt,Nt,at.data):e.texImage2D(i.TEXTURE_2D,F,C,at.width,at.height,0,Mt,Nt,at.data)}else if(x.isDataArrayTexture)if(R){if(D&&e.texStorage3D(i.TEXTURE_2D_ARRAY,tt,C,K.width,K.height,K.depth),W)if(x.layerUpdates.size>0){let F=cc(K.width,K.height,x.format,x.type);for(let mt of x.layerUpdates){let st=K.data.subarray(mt*F/K.data.BYTES_PER_ELEMENT,(mt+1)*F/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,mt,K.width,K.height,1,Mt,Nt,st)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,Mt,Nt,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,C,K.width,K.height,K.depth,0,Mt,Nt,K.data);else if(x.isData3DTexture)R?(D&&e.texStorage3D(i.TEXTURE_3D,tt,C,K.width,K.height,K.depth),W&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,Mt,Nt,K.data)):e.texImage3D(i.TEXTURE_3D,0,C,K.width,K.height,K.depth,0,Mt,Nt,K.data);else if(x.isFramebufferTexture){if(D)if(R)e.texStorage2D(i.TEXTURE_2D,tt,C,K.width,K.height);else{let F=K.width,mt=K.height;for(let st=0;st<tt;st++)e.texImage2D(i.TEXTURE_2D,st,C,F,mt,0,Mt,Nt,null),F>>=1,mt>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let F=i.canvas;if(F.getAttribute("content")!=="drawable"&&F.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==F){F.appendChild(K),d.add(x),F.onpaint=vt=>{let xt=vt.changedElements;for(let ht of d)xt.includes(ht.image)&&(ht.needsUpdate=!0)},F.requestPaint();return}let mt;try{mt=F.getElementImageDefaultSize(K)}catch(vt){if(vt.name!=="InvalidStateError")throw vt;F.requestPaint();return}let st=Math.ceil(mt.width),rt=Math.ceil(mt.height);if(st===0||rt===0)return;(D||w.__width!==st||w.__height!==rt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,st,rt,0,i.RGBA,i.UNSIGNED_BYTE,null),w.__width=st,w.__height=rt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:st,height:rt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(gt.length>0){if(R&&D){let F=qt(gt[0]);e.texStorage2D(i.TEXTURE_2D,tt,C,F.width,F.height)}for(let F=0,mt=gt.length;F<mt;F++)at=gt[F],R?W&&e.texSubImage2D(i.TEXTURE_2D,F,0,0,Mt,Nt,at):e.texImage2D(i.TEXTURE_2D,F,C,Mt,Nt,at);x.generateMipmaps=!1}else if(R){if(D){let F=qt(K);e.texStorage2D(i.TEXTURE_2D,tt,C,F.width,F.height)}W&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,Nt,K)}else e.texImage2D(i.TEXTURE_2D,0,C,Mt,Nt,K);A(x)&&x.mipmapsAutoUpdate===!0&&b(dt),yt.__version=_t.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function jt(w,x,G){if(x.image.length!==6)return;let dt=ue(w,x),lt=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+G);let _t=n.get(lt);if(lt.version!==_t.__version||dt===!0){e.activeTexture(i.TEXTURE0+G);let yt=he.getPrimaries(he.workingColorSpace),X=x.colorSpace===On?null:he.getPrimaries(x.colorSpace),K=x.colorSpace===On||yt===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let Mt=x.isCompressedTexture||x.image[0].isCompressedTexture,Nt=x.image[0]&&x.image[0].isDataTexture,C=[];for(let rt=0;rt<6;rt++)!Mt&&!Nt?C[rt]=S(x.image[rt],!0,s.maxCubemapSize):C[rt]=Nt?x.image[rt].image:x.image[rt],C[rt]=Xt(x,C[rt]);let at=C[0],gt=r.convert(x.format,x.colorSpace),R=r.convert(x.type),D=E(x.internalFormat,gt,R,x.normalized,x.colorSpace),W=x.isVideoTexture!==!0,tt=_t.__version===void 0||dt===!0,F=lt.dataReady,mt=T(x,at);Qt(i.TEXTURE_CUBE_MAP,x);let st;if(x.isDepthTexture){if(D=v(x.format===qn,x.type),tt)if(W)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,D,at.width,at.height);else for(let rt=0;rt<6;rt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,D,at.width,at.height,0,gt,R,null)}else if(Mt){W&&tt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,D,at.width,at.height);for(let rt=0;rt<6;rt++){st=C[rt].mipmaps;for(let vt=0;vt<st.length;vt++){let xt=st[vt];x.format!==Fn?gt!==null?W?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,vt,0,0,xt.width,xt.height,gt,xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,vt,D,xt.width,xt.height,0,xt.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,vt,0,0,xt.width,xt.height,gt,R,xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,vt,D,xt.width,xt.height,0,gt,R,xt.data)}}}else{if(st=x.mipmaps,W&&tt){st.length>0&&mt++;let rt=qt(C[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,D,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(Nt){W?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,C[rt].width,C[rt].height,gt,R,C[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,D,C[rt].width,C[rt].height,0,gt,R,C[rt].data);for(let vt=0;vt<st.length;vt++){let ht=st[vt].image[rt].image;W?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,vt+1,0,0,ht.width,ht.height,gt,R,ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,vt+1,D,ht.width,ht.height,0,gt,R,ht.data)}}else{W?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,gt,R,C[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,D,gt,R,C[rt]);for(let vt=0;vt<st.length;vt++){let xt=st[vt];W?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,vt+1,0,0,gt,R,xt.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,vt+1,D,gt,R,xt.image[rt])}}}A(x)&&x.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),_t.__version=lt.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function xe(w,x,G,dt,lt,_t){let yt=r.convert(G.format,G.colorSpace),X=r.convert(G.type),K=E(G.internalFormat,yt,X,G.normalized,G.colorSpace),Mt=n.get(x),Nt=n.get(G);if(Nt.__renderTarget=x,!Mt.__hasExternalTextures){let C=Math.max(1,x.width>>_t),at=Math.max(1,x.height>>_t);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,_t,K,C,at,x.depth,0,yt,X,null):e.texImage2D(lt,_t,K,C,at,0,yt,X,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),St(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,lt,Nt.__webglTexture,0,pe(x)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,dt,lt,Nt.__webglTexture,_t),e.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(w,x,G){if(i.bindRenderbuffer(i.RENDERBUFFER,w),x.depthBuffer){let dt=x.depthTexture,lt=dt&&dt.isDepthTexture?dt.type:null,_t=v(x.stencilBuffer,lt),yt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;St(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe(x),_t,x.width,x.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe(x),_t,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,_t,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,w)}else{let dt=x.textures;for(let lt=0;lt<dt.length;lt++){let _t=dt[lt],yt=r.convert(_t.format,_t.colorSpace),X=r.convert(_t.type),K=E(_t.internalFormat,yt,X,_t.normalized,_t.colorSpace);St(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe(x),K,x.width,x.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe(x),K,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,K,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(w,x,G){let dt=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lt=n.get(x.depthTexture);lt.__renderTarget=x;let _t=dt?x.depthTexture.image[0]:x.depthTexture.image;(!lt.__webglTexture||_t.width!==x.width||_t.height!==x.height)&&(_t.width=x.width,_t.height=x.height,x.depthTexture.needsUpdate=!0),dt?At(x.depthTexture,0):Rt(x.depthTexture,0);let yt=lt.__webglTexture,X=pe(x),K=dt?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,Mt=x.depthTexture.format===qn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Gn)St(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,K,yt,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,Mt,K,yt,0);else if(x.depthTexture.format===qn)St(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,K,yt,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,Mt,K,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function De(w){let x=n.get(w),G=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){let dt=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),dt){let lt=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,dt.removeEventListener("dispose",lt)};dt.addEventListener("dispose",lt),x.__depthDisposeCallback=lt}x.__boundDepthTexture=dt}if(w.depthTexture&&!x.__autoAllocateDepthBuffer)if(G)for(let dt=0;dt<6;dt++)be(x.__webglFramebuffer[dt],w,dt);else w.texture.mipmaps.length>0?be(x.__webglFramebuffer[0],w,0):be(x.__webglFramebuffer,w,0);else if(G){x.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[dt]),x.__webglDepthbuffer[dt]===void 0)x.__webglDepthbuffer[dt]=i.createRenderbuffer(),qe(x.__webglDepthbuffer[dt],w,!1);else{let lt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=x.__webglDepthbuffer[dt];i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,_t)}}else if(w.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),qe(x.__webglDepthbuffer,w,!1);else{let lt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,_t)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function se(w,x,G){let dt=n.get(w);x!==void 0&&xe(dt.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&De(w)}function Je(w){let x=w.texture,G=n.get(w),dt=n.get(x);w.addEventListener("dispose",nt),z(w);let lt=w.textures,_t=w.isWebGLCubeRenderTarget===!0,yt=lt.length>1;if(yt||(dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture()),dt.__version=x.version,a.memory.textures++),_t){G.__webglFramebuffer=[];for(let X=0;X<6;X++)if(x.mipmaps.length>0){G.__webglFramebuffer[X]=[];for(let K=0;K<x.mipmaps.length;K++)G.__webglFramebuffer[X][K]=i.createFramebuffer()}else G.__webglFramebuffer[X]=i.createFramebuffer()}else{if(x.mipmaps.length>0){G.__webglFramebuffer=[];for(let X=0;X<x.mipmaps.length;X++)G.__webglFramebuffer[X]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(yt)for(let X=0,K=lt.length;X<K;X++){let Mt=n.get(lt[X]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&St(w)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let X=0;X<lt.length;X++){let K=lt[X];G.__webglColorRenderbuffer[X]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[X]);let Mt=r.convert(K.format,K.colorSpace),Nt=r.convert(K.type),C=E(K.internalFormat,Mt,Nt,K.normalized,K.colorSpace,w.isXRRenderTarget===!0),at=pe(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,at,C,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,G.__webglColorRenderbuffer[X])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),qe(G.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_t){e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture),Qt(i.TEXTURE_CUBE_MAP,x);for(let X=0;X<6;X++)if(x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)xe(G.__webglFramebuffer[X][K],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,K);else xe(G.__webglFramebuffer[X],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);A(x)?b(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let X=0,K=lt.length;X<K;X++){let Mt=lt[X],Nt=n.get(Mt),C=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(C=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(C,Nt.__webglTexture),Qt(C,Mt),xe(G.__webglFramebuffer,w,Mt,i.COLOR_ATTACHMENT0+X,C,0),A(Mt)&&b(C)}e.unbindTexture()}else{let X=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(X=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(X,dt.__webglTexture),Qt(X,x),x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)xe(G.__webglFramebuffer[K],w,x,i.COLOR_ATTACHMENT0,X,K);else xe(G.__webglFramebuffer,w,x,i.COLOR_ATTACHMENT0,X,0);A(x)?b(X):x.mipmaps.length>0&&i.texParameteri(X,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}w.depthBuffer&&De(w)}function L(w){let x=w.textures;for(let G=0,dt=x.length;G<dt;G++){let lt=x[G];if(A(lt)&&lt.mipmapsAutoUpdate===!0){let _t=I(w),yt=n.get(lt).__webglTexture;e.bindTexture(_t,yt),b(_t),e.unbindTexture()}}}let _e=[];function Ft(w){if(w.samples>0){if(St(w)===!1){let x=w.textures,G=w.width,dt=w.height,lt=i.COLOR_BUFFER_BIT,_t=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(w),X=x.length>1;if(X)for(let Mt=0;Mt<x.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Mt=0;Mt<x.length;Mt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),X){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[Mt]);let Nt=n.get(x[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Nt,0)}i.blitFramebuffer(0,0,G,dt,0,0,G,dt,lt,i.NEAREST),l===!0&&(_e.length=0,_e.push(i.COLOR_ATTACHMENT0+Mt),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&_e.push(_t),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_e))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),X)for(let Mt=0;Mt<x.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,yt.__webglColorRenderbuffer[Mt]);let Nt=n.get(x[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,Nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let x=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function pe(w){return Math.min(s.maxSamples,w.samples)}function St(w){let x=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Te(w){let x=a.render.frame;h.get(w)!==x&&(h.set(w,x),w.update())}function Xt(w,x){let G=w.colorSpace,dt=w.format,lt=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||G!==Ni&&G!==On&&(he.getTransfer(G)===Me?(dt!==Fn||lt!==_n)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",G)),x}function qt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=te,this.resetTextureUnits=ft,this.getTextureUnits=Pt,this.setTextureUnits=pt,this.setTexture2D=Rt,this.setTexture2DArray=Dt,this.setTexture3D=kt,this.setTextureCube=At,this.rebindTextures=se,this.setupRenderTarget=Je,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=St,this.dispose=$}function Rv(i,t){function e(n,s=On){let r,a=he.getTransfer(s);if(n===_n)return i.UNSIGNED_BYTE;if(n===Qa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ja)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ql)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wl)return i.BYTE;if(n===Xl)return i.SHORT;if(n===ws)return i.UNSIGNED_SHORT;if(n===$a)return i.INT;if(n===Nn)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===Un)return i.HALF_FLOAT;if(n===Zl)return i.ALPHA;if(n===Kl)return i.RGB;if(n===Fn)return i.RGBA;if(n===Gn)return i.DEPTH_COMPONENT;if(n===qn)return i.DEPTH_STENCIL;if(n===Jl)return i.RED;if(n===to)return i.RED_INTEGER;if(n===Si)return i.RG;if(n===eo)return i.RG_INTEGER;if(n===no)return i.RGBA_INTEGER;if(n===br||n===Tr||n===wr||n===Er)if(a===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===io||n===so||n===ro||n===ao)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===io)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===so)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ro)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ao)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oo||n===lo||n===co||n===ho||n===uo||n===Ar||n===fo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===oo||n===lo)return a===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===co)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ho)return r.COMPRESSED_R11_EAC;if(n===uo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ar)return r.COMPRESSED_RG11_EAC;if(n===fo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===po||n===mo||n===go||n===vo||n===xo||n===_o||n===yo||n===Mo||n===So||n===bo||n===To||n===wo||n===Eo||n===Ao)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===po)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mo)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===go)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vo)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xo)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_o)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yo)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Mo)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===So)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bo)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===To)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wo)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Eo)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ao)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ro||n===Co||n===Po)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ro)return a===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Co)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Po)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Io||n===Lo||n===Rr||n===Do)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Io)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Lo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Do)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Cv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Pv=`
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

}`,Tc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new or(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new je({vertexShader:Cv,fragmentShader:Pv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new an(new ri(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wc=class extends Vn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,M=typeof XRWebGLBinding<"u",g=new Tc,p={},S=e.getContextAttributes(),A=null,b=null,I=[],E=[],v=new Ut,T=null,z=null,P=new nn;P.viewport=new ce;let V=new nn;V.viewport=new ce;let nt=[P,V],O=new Za,Z=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ot){let Rt=I[ot];return Rt===void 0&&(Rt=new vs,I[ot]=Rt),Rt.getTargetRaySpace()},this.getControllerGrip=function(ot){let Rt=I[ot];return Rt===void 0&&(Rt=new vs,I[ot]=Rt),Rt.getGripSpace()},this.getHand=function(ot){let Rt=I[ot];return Rt===void 0&&(Rt=new vs,I[ot]=Rt),Rt.getHandSpace()};function ct(ot){let Rt=E.indexOf(ot.inputSource);if(Rt===-1)return;let Dt=I[Rt];Dt!==void 0&&(Dt.update(ot.inputSource,ot.frame,c||a),Dt.dispatchEvent({type:ot.type,data:ot.inputSource}))}function J(){s.removeEventListener("select",ct),s.removeEventListener("selectstart",ct),s.removeEventListener("selectend",ct),s.removeEventListener("squeeze",ct),s.removeEventListener("squeezestart",ct),s.removeEventListener("squeezeend",ct),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",ut);for(let ot=0;ot<I.length;ot++){let Rt=E[ot];Rt!==null&&(E[ot]=null,I[ot].disconnect(Rt))}Z=null,$=null,g.reset();for(let ot in p)delete p[ot];if(t.setRenderTarget(A),f=null,u=null,d=null,s=null,b=null,te.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(v.width,v.height,!1),z!==null){let ot=z.camera;ot.fov=z.fov,ot.zoom=z.zoom,ot.updateProjectionMatrix(),z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ot){r=ot,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ot){o=ot,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ot){c=ot},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(ot){if(s=ot,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",ct),s.addEventListener("selectstart",ct),s.addEventListener("selectend",ct),s.addEventListener("squeeze",ct),s.addEventListener("squeezestart",ct),s.addEventListener("squeezeend",ct),s.addEventListener("end",J),s.addEventListener("inputsourceschange",ut),S.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(v),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Dt=null,kt=null,At=null;S.depth&&(At=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Dt=S.stencil?qn:Gn,kt=S.stencil?Xi:Nn);let Zt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Zt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new gn(u.textureWidth,u.textureHeight,{format:Fn,type:_n,depthTexture:new si(u.textureWidth,u.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,Dt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Dt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Dt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new gn(f.framebufferWidth,f.framebufferHeight,{format:Fn,type:_n,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),te.setContext(s),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ut(ot){for(let Rt=0;Rt<ot.removed.length;Rt++){let Dt=ot.removed[Rt],kt=E.indexOf(Dt);kt>=0&&(E[kt]=null,I[kt].disconnect(Dt))}for(let Rt=0;Rt<ot.added.length;Rt++){let Dt=ot.added[Rt],kt=E.indexOf(Dt);if(kt===-1){for(let Zt=0;Zt<I.length;Zt++)if(Zt>=E.length){E.push(Dt),kt=Zt;break}else if(E[Zt]===null){E[Zt]=Dt,kt=Zt;break}if(kt===-1)break}let At=I[kt];At&&At.connect(Dt)}}function it(ot,Rt){Rt===null?ot.matrixWorld.copy(ot.matrix):ot.matrixWorld.multiplyMatrices(Rt.matrixWorld,ot.matrix),ot.matrixWorldInverse.copy(ot.matrixWorld).invert()}this.updateCamera=function(ot){if(s===null)return;let Rt=ot.near,Dt=ot.far;g.texture!==null&&(g.depthNear>0&&(Rt=g.depthNear),g.depthFar>0&&(Dt=g.depthFar)),O.near=V.near=P.near=Rt,O.far=V.far=P.far=Dt,(Z!==O.near||$!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),Z=O.near,$=O.far),O.layers.mask=ot.layers.mask|6,P.layers.mask=O.layers.mask&-5,V.layers.mask=O.layers.mask&-3;let kt=ot.parent,At=O.cameras;it(O,kt);for(let Zt=0;Zt<At.length;Zt++)it(At[Zt],kt);O.projectionMatrix.copy(P.projectionMatrix),O.projectionMatrixInverse.copy(P.projectionMatrixInverse),z===null&&ot.isPerspectiveCamera&&(z={camera:ot,fov:ot.fov,zoom:ot.zoom}),ft(ot,O,kt)};function ft(ot,Rt,Dt){Dt===null?ot.matrix.copy(Rt.matrixWorld):(ot.matrix.copy(Dt.matrixWorld),ot.matrix.invert(),ot.matrix.multiply(Rt.matrixWorld)),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.updateMatrixWorld(!0),ot.projectionMatrix.copy(Rt.projectionMatrix),ot.projectionMatrixInverse.copy(Rt.projectionMatrixInverse),ot.isPerspectiveCamera&&(ot.fov=ms*2*Math.atan(1/ot.projectionMatrix.elements[5]),ot.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(ot){l=ot,u!==null&&(u.fixedFoveation=ot),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ot)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(ot){return p[ot]};let Pt=null;function pt(ot,Rt){if(h=Rt.getViewerPose(c||a),m=Rt,h!==null){let Dt=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let kt=!1;Dt.length!==O.cameras.length&&(O.cameras.length=0,kt=!0);for(let Ct=0;Ct<Dt.length;Ct++){let Qt=Dt[Ct],ue=null;if(f!==null)ue=f.getViewport(Qt);else{let Se=d.getViewSubImage(u,Qt);ue=Se.viewport,Ct===0&&(t.setRenderTargetTextures(b,Se.colorTexture,Se.depthStencilTexture),t.setRenderTarget(b))}let ne=nt[Ct];ne===void 0&&(ne=new nn,ne.layers.enable(Ct),ne.viewport=new ce,nt[Ct]=ne),ne.matrix.fromArray(Qt.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Qt.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(ue.x,ue.y,ue.width,ue.height),Ct===0&&(O.matrix.copy(ne.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),kt===!0&&O.cameras.push(ne)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){d=n.getBinding();let Ct=d.getDepthInformation(Dt[0]);Ct&&Ct.isValid&&Ct.texture&&g.init(Ct,s.renderState)}if(At&&At.includes("camera-access")&&M){t.state.unbindTexture(),d=n.getBinding();for(let Ct=0;Ct<Dt.length;Ct++){let Qt=Dt[Ct].camera;if(Qt){let ue=p[Qt];ue||(ue=new or,p[Qt]=ue);let ne=d.getCameraImage(Qt);ue.sourceTexture=ne}}}}for(let Dt=0;Dt<I.length;Dt++){let kt=E[Dt],At=I[Dt];kt!==null&&At!==void 0&&At.update(kt,Rt,c||a)}Pt&&Pt(ot,Rt),Rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Rt}),m=null}let te=new ku;te.setAnimationLoop(pt),this.setAnimationLoop=function(ot){Pt=ot},this.dispose=function(){}}},Iv=new Ce,Ju=new $t;Ju.set(-1,0,0,0,1,0,0,0,1);function Lv(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,ac(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,S,A,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,b)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),M(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,S,A):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ke&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ke&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let S=t.get(p),A=S.envMap,b=S.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(Iv.makeRotationFromEuler(b)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Ju),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,S,A){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*S,g.scale.value=A*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,S){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ke&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function M(g,p){let S=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Dv(i,t,e,n){let s={},r={};function a(S,A){let b=A.program;n.uniformBlockBinding(S,b,s[S.id])}function o(S,A){let b=s[S.id];b===void 0&&(m(S),b=l(S),s[S.id]=b,S.addEventListener("dispose",g));let I=A.program;n.updateUBOMapping(S,I);let E=t.render.frame;r[S.id]!==E&&(c(S),r[S.id]=E)}function l(S){let A=i.createBuffer(),b=S.__size,I=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,b,I),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(S){let A=s[S.id],b=S.uniforms,I=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let E=0,v=b.length;E<v;E++){let T=b[E];if(Array.isArray(T))for(let z=0,P=T.length;z<P;z++)h(T[z],E,z,I);else h(T,E,0,I)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,A,b,I){if(u(S,A,b,I)===!0){let E=S.__offset,v=S.value;if(Array.isArray(v)){let T=0;for(let z=0;z<v.length;z++){let P=v[z],V=M(P,!0);d(P,S.__data,T),T+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,S.__data)}}function d(S,A,b){typeof S=="number"||typeof S=="boolean"?A[b]=S:S.isMatrix3?(A[b]=S.elements[0],A[b+1]=S.elements[1],A[b+2]=S.elements[2],A[b+3]=0,A[b+4]=S.elements[3],A[b+5]=S.elements[4],A[b+6]=S.elements[5],A[b+7]=0,A[b+8]=S.elements[6],A[b+9]=S.elements[7],A[b+10]=S.elements[8],A[b+11]=0):ArrayBuffer.isView(S)?A.set(S.subarray(0,A.length-b),b):S.toArray(A,b)}function u(S,A,b,I){let E=S.value,v=A+"_"+b;if(Array.isArray(E)){I[v]===void 0&&(I[v]=[]);let T=I[v],z=!1;for(let P=0;P<E.length;P++)f(E[P],T,P)===!0&&(z=!0);return z}return f(E,I,v)}function f(S,A,b){if(A[b]===void 0)return typeof S=="number"||typeof S=="boolean"?A[b]=S:ArrayBuffer.isView(S)?A[b]=S.slice():A[b]=S.clone(),!0;{let I=A[b];if(typeof S=="number"||typeof S=="boolean"){if(I!==S)return A[b]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(I.equals(S)===!1)return I.copy(S),!0}}return!1}function m(S){let A=S.uniforms,b=0,I=16;for(let v=0,T=A.length;v<T;v++){let z=Array.isArray(A[v])?A[v]:[A[v]];for(let P=0,V=z.length;P<V;P++){let nt=z[P],O=Array.isArray(nt.value)?nt.value:[nt.value],Z=Array.isArray(A[v])||Array.isArray(nt.value),$=b;for(let J=0,ut=O.length;J<ut;J++){let it=O[J],ft=M(it,Z),Pt=b%I,pt=Pt%ft.boundary,te=Pt+pt;b+=pt,te!==0&&I-te<ft.storage&&(b+=I-te),J===0&&($=b),b+=ft.storage}let ct=nt.type==="int"?Int32Array:nt.type==="uint"?Uint32Array:Float32Array;nt.__data=new ct((b-$)/Float32Array.BYTES_PER_ELEMENT),nt.__offset=$}}let E=b%I;return E>0&&(b+=I-E),S.__size=b,S.__cache={},this}function M(S,A){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=16,b.storage=48):S.isMatrix4?(b.boundary=16,b.storage=64):S.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(b.boundary=16,b.storage=S.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",S),A===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(S){let A=S.target;A.removeEventListener("dispose",g),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:p}}var Nv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yn=null;function Uv(){return Yn===null&&(Yn=new Oi(Nv,16,16,Si,Un),Yn.name="DFG_LUT",Yn.minFilter=Xe,Yn.magFilter=Xe,Yn.wrapS=bn,Yn.wrapT=bn,Yn.generateMipmaps=!1,Yn.needsUpdate=!0),Yn}var zo=class{constructor(t={}){let{canvas:e=ru(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=_n}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let M=f,g=new Set([no,eo,to]),p=new Set([_n,Nn,ws,Xi,Qa,ja]),S=new Uint32Array(4),A=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,E=null,v=[],T=[],z=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,V=!1,nt=null,O=null,Z=null,$=null;this._outputColorSpace=mn;let ct=0,J=0,ut=null,it=-1,ft=null,Pt=new ce,pt=new ce,te=null,ot=new fe(0),Rt=0,Dt=e.width,kt=e.height,At=1,Zt=null,ve=null,Ct=new ce(0,0,Dt,kt),Qt=new ce(0,0,Dt,kt),ue=!1,ne=new Bi,Se=new Aa,de=!1,jt=!1,xe=new Ce,qe=new B,be=new ce,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function Je(){return ut===null?At:1}let L=n;function _e(_,N){return e.getContext(_,N)}let Ft,pe,St,Te,Xt,qt,w,x,G,dt,lt,_t,yt,X,K,Mt,Nt,C,at,gt,R,D,W;try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",st,!1),e.addEventListener("webglcontextcreationerror",rt,!1),L===null){let N="webgl2";if(L=_e(N,_),L===null)throw _e(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}tt()}catch(_){throw e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",st,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),Jt("WebGLRenderer: "+_.message),_}function tt(){Ft=new q0(L),Ft.init(),R=new Rv(L,Ft),pe=new U0(L,Ft,t,R),St=new Ev(L,Ft),pe.reversedDepthBuffer&&u&&St.buffers.depth.setReversed(!0),O=L.createFramebuffer(),Z=L.createFramebuffer(),$=L.createFramebuffer(),Te=new K0(L),Xt=new dv,qt=new Av(L,Ft,St,Xt,pe,R,Te),w=new X0(P),x=new Zf(L),D=new D0(L,x),G=new Y0(L,x,Te,D),dt=new $0(L,G,x,D,Te),C=new J0(L,pe,qt),K=new F0(Xt),lt=new uv(P,w,Ft,pe,D,K),_t=new Lv(P,Xt),yt=new pv,X=new yv(Ft),Nt=new L0(P,w,St,dt,m,l),Mt=new wv(P,dt,pe),W=new Dv(L,Te,pe,St),at=new N0(L,Ft,Te),gt=new Z0(L,Ft,Te),Te.programs=lt.programs,P.capabilities=pe,P.extensions=Ft,P.properties=Xt,P.renderLists=yt,P.shadowMap=Mt,P.state=St,P.info=Te}M!==_n&&(z=new j0(M,e.width,e.height,o,s,r));let F=new wc(P,L);this.xr=F,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let _=Ft.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=Ft.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return At},this.setPixelRatio=function(_){_===void 0||_===At||(At=_,this.setSize(Dt,kt,!1))},this.getSize=function(_){return _.set(Dt,kt)},this.setSize=function(_,N,et=!0){if(F.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}Dt=_,kt=N,e.width=Math.floor(_*At),e.height=Math.floor(N*At),et===!0&&(e.style.width=_+"px",e.style.height=N+"px"),z!==null&&z.setSize(e.width,e.height),this.setViewport(0,0,_,N)},this.getDrawingBufferSize=function(_){return _.set(Dt*At,kt*At).floor()},this.setDrawingBufferSize=function(_,N,et){Dt=_,kt=N,At=et,e.width=Math.floor(_*et),e.height=Math.floor(N*et),z!==null&&z.setSize(e.width,e.height),this.setViewport(0,0,_,N)},this.setEffects=function(_){if(M===_n){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let N=0;N<_.length;N++)if(_[N].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(Pt)},this.getViewport=function(_){return _.copy(Ct)},this.setViewport=function(_,N,et,H){_.isVector4?Ct.set(_.x,_.y,_.z,_.w):Ct.set(_,N,et,H),St.viewport(Pt.copy(Ct).multiplyScalar(Je()).round())},this.getScissor=function(_){return _.copy(Qt)},this.setScissor=function(_,N,et,H){_.isVector4?Qt.set(_.x,_.y,_.z,_.w):Qt.set(_,N,et,H),St.scissor(pt.copy(Qt).multiplyScalar(Je()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(_){St.setScissorTest(ue=_)},this.setOpaqueSort=function(_){Zt=_},this.setTransparentSort=function(_){ve=_},this.getClearColor=function(_){return _.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(_=!0,N=!0,et=!0){let H=0;if(_){let q=!1;if(ut!==null){let wt=ut.texture.format;q=g.has(wt)}if(q){let wt=ut.texture.type,zt=p.has(wt),Et=Nt.getClearColor(),y=Nt.getClearAlpha(),U=Et.r,k=Et.g,Q=Et.b;zt?(S[0]=U,S[1]=k,S[2]=Q,S[3]=y,L.clearBufferuiv(L.COLOR,0,S)):(A[0]=U,A[1]=k,A[2]=Q,A[3]=y,L.clearBufferiv(L.COLOR,0,A))}else H|=L.COLOR_BUFFER_BIT}N&&(H|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(H|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&L.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),nt=_},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",st,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),z!==null&&z.dispose(),Nt.dispose(),yt.dispose(),X.dispose(),qt.dispose(),Xt.dispose(),w.dispose(),dt.dispose(),G.dispose(),D.dispose(),W.dispose(),lt.dispose(),F.dispose(),F.removeEventListener("sessionstart",oe),F.removeEventListener("sessionend",ge),Oe.stop()};function mt(_){_.preventDefault(),ec("WebGLRenderer: Context Lost."),V=!0}function st(){ec("WebGLRenderer: Context Restored."),V=!1;let _=Te.autoReset,N=Mt.enabled,et=Mt.autoUpdate,H=Mt.needsUpdate,q=Mt.type;tt(),Te.autoReset=_,Mt.enabled=N,Mt.autoUpdate=et,Mt.needsUpdate=H,Mt.type=q}function rt(_){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function vt(_){let N=_.target;N.removeEventListener("dispose",vt),xt(N)}function xt(_){ht(_),Xt.remove(_)}function ht(_){let N=Xt.get(_).programs;N!==void 0&&(N.forEach(function(et){lt.releaseProgram(et)}),(_.isShaderMaterial||_.isNodeMaterial)&&lt.releaseShaderCache(_))}this.renderBufferDirect=function(_,N,et,H,q,wt){N===null&&(N=De);let zt=q.isMesh&&q.matrixWorld.determinantAffine()<0,Et=Bs(_,N,et,H,q);St.setMaterial(H,zt);let y=et.index,U=1;if(H.wireframe===!0){if(y=G.getWireframeAttribute(et),y===void 0)return;U=2}let k=et.drawRange,Q=et.attributes.position,j=k.start*U,Y=(k.start+k.count)*U;wt!==null&&(j=Math.max(j,wt.start*U),Y=Math.min(Y,(wt.start+wt.count)*U)),y!==null?(j=Math.max(j,0),Y=Math.min(Y,y.count)):Q!=null&&(j=Math.max(j,0),Y=Math.min(Y,Q.count));let bt=Y-j;if(bt<0||bt===1/0)return;D.setup(q,H,Et,et,y);let Lt,Ot=at;if(y!==null&&(Lt=x.get(y),Ot=gt,Ot.setIndex(Lt)),q.isMesh)H.wireframe===!0?(St.setLineWidth(H.wireframeLinewidth*Je()),Ot.setMode(L.LINES)):Ot.setMode(L.TRIANGLES);else if(q.isLine){let Ht=H.linewidth;Ht===void 0&&(Ht=1),St.setLineWidth(Ht*Je()),q.isLineSegments?Ot.setMode(L.LINES):q.isLineLoop?Ot.setMode(L.LINE_LOOP):Ot.setMode(L.LINE_STRIP)}else q.isPoints?Ot.setMode(L.POINTS):q.isSprite&&Ot.setMode(L.TRIANGLES);if(q.isBatchedMesh)if(Ft.get("WEBGL_multi_draw"))Ot.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Ht=q._multiDrawStarts,Tt=q._multiDrawCounts,Bt=q._multiDrawCount,Gt=y?x.get(y).bytesPerElement:1,we=Xt.get(H).currentProgram.getUniforms();for(let ee=0;ee<Bt;ee++)we.setValue(L,"_gl_DrawID",ee),Ot.render(Ht[ee]/Gt,Tt[ee])}else if(q.isInstancedMesh)Ot.renderInstances(j,bt,q.count);else if(et.isInstancedBufferGeometry){let Ht=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Tt=Math.min(et.instanceCount,Ht);Ot.renderInstances(j,bt,Tt)}else Ot.render(j,bt)};function Yt(_,N,et,H){nt!==null&&_.isNodeMaterial&&nt.setObject(H,_),de===!0&&K.setState(_,et,!1),_.transparent===!0&&_.side===ze&&_.forceSinglePass===!1?(_.side=Ke,_.needsUpdate=!0,ln(_,N,H),_.side=yi,_.needsUpdate=!0,ln(_,N,H),_.side=ze):ln(_,N,H)}this.compile=function(_,N,et=null){et===null&&(et=_),nt!==null&&nt.renderStart(_,N,et),E=X.get(et),E.init(N),T.push(E),et.traverseVisible(function(q){q.isLight&&q.layers.test(N.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),_!==et&&_.traverseVisible(function(q){q.isLight&&q.layers.test(N.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),E.setupLights(),nt!==null&&nt.updateLights(E.state.lightsArray),jt=this.localClippingEnabled,de=K.init(this.clippingPlanes,jt),de===!0&&K.setGlobalState(this.clippingPlanes,N),nt!==null&&Mt.render(E.state.shadowsArray,et,N);let H=new Set;return _.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let wt=q.material;if(wt)if(Array.isArray(wt))for(let zt=0;zt<wt.length;zt++){let Et=wt[zt];Yt(Et,et,N,q),H.add(Et)}else Yt(wt,et,N,q),H.add(wt)}),E=T.pop(),nt!==null&&nt.renderEnd(),H},this.compileAsync=function(_,N,et=null){let H=this.compile(_,N,et);return new Promise(q=>{function wt(){if(H.forEach(function(zt){let y=Xt.get(zt).currentProgram;(y===void 0||y.isReady())&&H.delete(zt)}),H.size===0){q(_);return}setTimeout(wt,10)}Ft.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let Wt=null;function re(_){Wt&&Wt(_)}function oe(){Oe.stop()}function ge(){Oe.start()}let Oe=new ku;Oe.setAnimationLoop(re),typeof self<"u"&&Oe.setContext(self),this.setAnimationLoop=function(_){Wt=_,F.setAnimationLoop(_),_===null?Oe.stop():Oe.start()},F.addEventListener("sessionstart",oe),F.addEventListener("sessionend",ge),this.render=function(_,N){if(N!==void 0&&N.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;nt!==null&&nt.renderStart(_,N);let et=F.enabled===!0&&F.isPresenting===!0,H=z!==null&&(ut===null||et)&&z.begin(P,ut);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),F.enabled===!0&&F.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(F.cameraAutoUpdate===!0&&F.updateCamera(N),N=F.getCamera()),_.isScene===!0&&_.onBeforeRender(P,_,N,ut),E=X.get(_,T.length),E.init(N),E.state.textureUnits=qt.getTextureUnits(),T.push(E),xe.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Se.setFromArrayCamera(N):ne.setFromProjectionMatrix(xe,Tn,N.reversedDepth),jt=this.localClippingEnabled,de=K.init(this.clippingPlanes,jt),I=yt.get(_,v.length),I.init(),v.push(I),this.info.render.frame++,F.enabled===!0&&F.isPresenting===!0){let zt=P.xr.getDepthSensingMesh();zt!==null&&An(zt,N,-1/0,P.sortObjects)}An(_,N,0,P.sortObjects),I.finish(),nt!==null&&nt.updateLights(E.state.lightsArray),P.sortObjects===!0&&I.sort(Zt,ve),se=F.enabled===!1||F.isPresenting===!1||F.hasDepthSensing()===!1,se&&Nt.addToRenderList(I,_),this.info.autoReset===!0&&this.info.reset(),de===!0&&K.beginShadows();let q=E.state.shadowsArray;if(Mt.render(q,_,N),de===!0&&K.endShadows(),(H&&z.hasRenderPass())===!1){let zt=I.opaque,Et=I.transmissive;if(E.setupLights(),N.isArrayCamera){let y=N.cameras;if(Et.length>0)for(let U=0,k=y.length;U<k;U++){let Q=y[U];Ns(zt,Et,_,Q)}se&&Nt.render(_);for(let U=0,k=y.length;U<k;U++){let Q=y[U];Ti(I,_,Q,Q.viewport)}}else Et.length>0&&Ns(zt,Et,_,N),se&&Nt.render(_),Ti(I,_,N)}ut!==null&&J===0&&(qt.updateMultisampleRenderTarget(ut),qt.updateRenderTargetMipmap(ut)),H&&z.end(P),_.isScene===!0&&_.onAfterRender(P,_,N),D.resetDefaultState(),it=-1,ft=null,T.pop(),T.length>0?(E=T[T.length-1],qt.setTextureUnits(E.state.textureUnits),de===!0&&K.setGlobalState(P.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?I=v[v.length-1]:I=null,nt!==null&&nt.renderEnd()};function An(_,N,et,H){if(_.visible===!1)return;if(_.layers.test(N.layers)){if(_.isGroup)et=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(N);else if(_.isLight)E.pushLight(_),_.castShadow&&E.pushShadow(_);else if(_.isSprite){let zt=N.isArrayCamera?Se:ne;if(!_.frustumCulled||_.intersectsFrustum(zt)){H&&be.setFromMatrixPosition(_.matrixWorld).applyMatrix4(xe);let Et=dt.update(_),y=_.material;y.visible&&I.push(_,Et,y,et,be.z,null,N)}}else if(_.isMesh||_.isLine||_.isPoints){let zt=N.isArrayCamera?Se:ne;if(!_.frustumCulled||_.intersectsFrustum(zt)){let Et=dt.update(_),y=_.material;if(H&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),be.copy(_.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),be.copy(Et.boundingSphere.center)),be.applyMatrix4(_.matrixWorld).applyMatrix4(xe)),Array.isArray(y)){let U=Et.groups;for(let k=0,Q=U.length;k<Q;k++){let j=U[k],Y=y[j.materialIndex];Y&&Y.visible&&I.push(_,Et,Y,et,be.z,j,N)}}else y.visible&&I.push(_,Et,y,et,be.z,null,N)}}}let wt=_.children;for(let zt=0,Et=wt.length;zt<Et;zt++)An(wt[zt],N,et,H)}function Ti(_,N,et,H){let{opaque:q,transmissive:wt,transparent:zt}=_;E.setupLightsView(et),de===!0&&K.setGlobalState(P.clippingPlanes,et),H&&St.viewport(Pt.copy(H)),q.length>0&&Us(q,N,et),wt.length>0&&Us(wt,N,et),zt.length>0&&Us(zt,N,et),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function Ns(_,N,et,H){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[H.id]===void 0){let j=Ft.has("EXT_color_buffer_half_float")||Ft.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[H.id]=new gn(1,1,{generateMipmaps:!0,type:j?Un:_n,minFilter:oi,samples:Math.max(4,pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let wt=E.state.transmissionRenderTarget[H.id],zt=H.viewport||Pt;wt.setSize(zt.z*P.transmissionResolutionScale,zt.w*P.transmissionResolutionScale);let Et=P.getRenderTarget(),y=P.getActiveCubeFace(),U=P.getActiveMipmapLevel();P.setRenderTarget(wt),P.getClearColor(ot),Rt=P.getClearAlpha(),Rt<1&&P.setClearColor(16777215,.5),P.clear(),se&&Nt.render(et);let k=P.toneMapping;P.toneMapping=Xn;let Q=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),E.setupLightsView(H),de===!0&&K.setGlobalState(P.clippingPlanes,H),Us(_,et,H),qt.updateMultisampleRenderTarget(wt),qt.updateRenderTargetMipmap(wt),Ft.has("WEBGL_multisampled_render_to_texture")===!1){let j=!1;for(let Y=0,bt=N.length;Y<bt;Y++){let Lt=N[Y],{object:Ot,geometry:Ht,material:Tt,group:Bt}=Lt;if(Tt.side===ze&&Ot.layers.test(H.layers)){let Gt=Tt.side;Tt.side=Ke,Tt.needsUpdate=!0,Fs(Ot,et,H,Ht,Tt,Bt),Tt.side=Gt,Tt.needsUpdate=!0,j=!0}}j===!0&&(qt.updateMultisampleRenderTarget(wt),qt.updateRenderTargetMipmap(wt))}P.setRenderTarget(Et,y,U),P.setClearColor(ot,Rt),Q!==void 0&&(H.viewport=Q),P.toneMapping=k}function Us(_,N,et){let H=N.isScene===!0?N.overrideMaterial:null;for(let q=0,wt=_.length;q<wt;q++){let zt=_[q],{object:Et,geometry:y,group:U}=zt,k=zt.material;k.allowOverride===!0&&H!==null&&(k=H),Et.layers.test(et.layers)&&Fs(Et,N,et,y,k,U)}}function Fs(_,N,et,H,q,wt){nt!==null&&q.isNodeMaterial&&nt.setObject(_,q),_.onBeforeRender(P,N,et,H,q,wt),_.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),q.onBeforeRender(P,N,et,H,_,wt),q.transparent===!0&&q.side===ze&&q.forceSinglePass===!1?(q.side=Ke,q.needsUpdate=!0,P.renderBufferDirect(et,N,H,q,_,wt),q.side=yi,q.needsUpdate=!0,P.renderBufferDirect(et,N,H,q,_,wt),q.side=ze):P.renderBufferDirect(et,N,H,q,_,wt),_.onAfterRender(P,N,et,H,q,wt)}function wi(_){let N=0;for(let et of _)et.texture!==null&&N++;return N}function ln(_,N,et){N.isScene!==!0&&(N=De);let H=Xt.get(_),q=E.state.lights,wt=E.state.shadowsArray,zt=q.state.version,Et=lt.getParameters(_,q.state,wt,N,et,E.state.lightProbeGridArray),y=lt.getProgramCacheKey(Et),U=H.programs;H.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;let k=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;H.envMap=w.get(_.envMap||H.environment,k),H.envMapRotation=H.environment!==null&&_.envMap===null?N.environmentRotation:_.envMapRotation,U===void 0&&(_.addEventListener("dispose",vt),U=new Map,H.programs=U,H.programVariants=new Map);let Q=U.get(y);if(Q!==void 0){if(H.currentProgram===Q&&H.lightsStateVersion===zt)return Os(_,Et),Q}else Et.uniforms=lt.getUniforms(_),nt!==null&&_.isNodeMaterial&&nt.build(_,et,Et),_.onBeforeCompile(Et,P),Q=lt.acquireProgram(Et,y),U.set(y,Q),H.uniforms=Et.uniforms;let j=H.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(j.clippingPlanes=K.uniform),Os(_,Et),H.needsLights=$i(_),H.lightsStateVersion=zt,H.needsLights&&(j.ambientLightColor.value=q.state.ambient,j.sunLights.value=q.state.sun,j.sunLightShadows.value=q.state.sunShadow,j.directionalLights.value=q.state.directional,j.directionalLightShadows.value=q.state.directionalShadow,j.spotLights.value=q.state.spot,j.spotLightShadows.value=q.state.spotShadow,j.rectAreaLights.value=q.state.rectArea,j.ltc_1.value=q.state.rectAreaLTC1,j.ltc_2.value=q.state.rectAreaLTC2,j.pointLights.value=q.state.point,j.pointLightShadows.value=q.state.pointShadow,j.hemisphereLights.value=q.state.hemi,j.sunShadowMatrix.value=q.state.sunShadowMatrix,j.sunShadowCascade.value=q.state.sunShadowCascade,j.directionalShadowMatrix.value=q.state.directionalShadowMatrix,j.spotLightMatrix.value=q.state.spotLightMatrix,j.spotLightMap.value=q.state.spotLightMap,j.pointShadowMatrix.value=q.state.pointShadowMatrix),H.numLightProbeGrids=wi(E.state.lightProbeGridArray),H.currentProgram=Q,H.uniformsList=null,Q}function Ei(_,N,et,H,q){let wt=Xt.get(_),zt=wt.currentProgram.id+","+H+","+q,Et=wt.programVariants.get(zt);return Et===void 0?(Et=ln(_,N,et),wt.programVariants.set(zt,Et)):(wt.currentProgram=Et,wt.uniformsList=null,wt.outputColorSpace=H,wt.toneMapping=q),Et}function Ai(_){if(_.uniformsList===null){let N=_.currentProgram.getUniforms();_.uniformsList=Es.seqWithValue(N.seq,_.uniforms)}return _.uniformsList}function Os(_,N){let et=Xt.get(_);et.outputColorSpace=N.outputColorSpace,et.batching=N.batching,et.batchingColor=N.batchingColor,et.instancing=N.instancing,et.instancingColor=N.instancingColor,et.instancingMorph=N.instancingMorph,et.skinning=N.skinning,et.morphTargets=N.morphTargets,et.morphNormals=N.morphNormals,et.morphColors=N.morphColors,et.morphTargetsCount=N.morphTargetsCount,et.numClippingPlanes=N.numClippingPlanes,et.numIntersection=N.numClipIntersection,et.vertexAlphas=N.vertexAlphas,et.vertexTangents=N.vertexTangents,et.toneMapping=N.toneMapping}function Bs(_,N,et,H,q){N.isScene!==!0&&(N=De),qt.resetTextureUnits();let wt=N.fog,zt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,Et=ut===null?P.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:he.workingColorSpace,y=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,U=w.get(H.envMap||zt,y),k=H.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,Q=!!et.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),j=!!et.morphAttributes.position,Y=!!et.morphAttributes.normal,bt=!!et.morphAttributes.color,Lt=Xn;H.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(Lt=P.toneMapping);let Ot=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Ht=Ot!==void 0?Ot.length:0,Tt=Xt.get(H),Bt=E.state.lights;if(de===!0&&(jt===!0||_!==ft)){let me=_===ft&&H.id===it;K.setState(H,_,me)}let Gt=!1,we=!1;H.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==Bt.state.version||q.isBatchedMesh&&Tt.batching===!1||!q.isBatchedMesh&&Tt.batching===!0||q.isBatchedMesh&&Tt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Tt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Tt.instancing===!1||!q.isInstancedMesh&&Tt.instancing===!0||q.isSkinnedMesh&&Tt.skinning===!1||!q.isSkinnedMesh&&Tt.skinning===!0||q.isInstancedMesh&&Tt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Tt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Tt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Tt.instancingMorph===!1&&q.morphTexture!==null||Tt.envMap!==U||H.fog===!0&&Tt.fog!==wt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==K.numPlanes||Tt.numIntersection!==K.numIntersection)||Tt.vertexAlphas!==k||Tt.vertexTangents!==Q||Tt.morphTargets!==j||Tt.morphNormals!==Y||Tt.morphColors!==bt||Tt.morphTargetsCount!==Ht||Tt.numLightProbeGrids!==wi(E.state.lightProbeGridArray)?Gt=!0:(Tt.outputColorSpace!==Et||Tt.toneMapping!==Lt)&&(we=!0):(Gt=!0,Tt.__version=H.version);let ee=Tt.currentProgram;(Gt===!0||we===!0)&&(ee=we===!0?Ei(H,N,q,Et,Lt):ln(H,N,q),nt&&H.isNodeMaterial&&nt.onUpdateProgram(H,ee,Tt));let Be=!1,Ue=!1,hn=!1,ie=ee.getUniforms(),Ae=Tt.uniforms;if(St.useProgram(ee.program)&&(Be=!0,Ue=!0,hn=!0),H.id!==it&&(it=H.id,Ue=!0),Be||ft!==_){St.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),ie.setValue(L,"projectionMatrix",_.projectionMatrix),ie.setValue(L,"viewMatrix",_.matrixWorldInverse);let Ee=ie.map.cameraPosition;Ee!==void 0&&Ee.setValue(L,qe.setFromMatrixPosition(_.matrixWorld)),pe.logarithmicDepthBuffer&&ie.setValue(L,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ie.setValue(L,"isOrthographic",_.isOrthographicCamera===!0),ft!==_&&(ft=_,Ue=!0,hn=!0)}if(Tt.needsLights&&(Bt.state.sunShadowMap.length>0&&ie.setValue(L,"sunShadowMap",Bt.state.sunShadowMap,qt),Bt.state.directionalShadowMap.length>0&&ie.setValue(L,"directionalShadowMap",Bt.state.directionalShadowMap,qt),Bt.state.spotShadowMap.length>0&&ie.setValue(L,"spotShadowMap",Bt.state.spotShadowMap,qt),Bt.state.pointShadowMap.length>0&&ie.setValue(L,"pointShadowMap",Bt.state.pointShadowMap,qt)),q.isSkinnedMesh){ie.setOptional(L,q,"bindMatrix"),ie.setOptional(L,q,"bindMatrixInverse");let me=q.skeleton;me&&(me.boneTexture===null&&me.computeBoneTexture(),ie.setValue(L,"boneTexture",me.boneTexture,qt))}q.isBatchedMesh&&(ie.setOptional(L,q,"batchingTexture"),ie.setValue(L,"batchingTexture",q._matricesTexture,qt),ie.setOptional(L,q,"batchingIdTexture"),ie.setValue(L,"batchingIdTexture",q._indirectTexture,qt),ie.setOptional(L,q,"batchingColorTexture"),q._colorsTexture!==null&&ie.setValue(L,"batchingColorTexture",q._colorsTexture,qt));let He=et.morphAttributes;if((He.position!==void 0||He.normal!==void 0||He.color!==void 0)&&C.update(q,et,ee),(Ue||Tt.receiveShadow!==q.receiveShadow)&&(Tt.receiveShadow=q.receiveShadow,ie.setValue(L,"receiveShadow",q.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(Ae.envMapIntensity.value=N.environmentIntensity),Ae.dfgLUT!==void 0&&(Ae.dfgLUT.value=Uv()),Ue){if(ie.setValue(L,"toneMappingExposure",P.toneMappingExposure),Tt.needsLights&&Zo(Ae,hn),wt&&H.fog===!0&&_t.refreshFogUniforms(Ae,wt),_t.refreshMaterialUniforms(Ae,H,At,kt,E.state.transmissionRenderTarget[_.id]),Tt.needsLights&&Tt.numLightProbeGrids>0){let me=b,Ee=0;for(let dn of E.state.lightProbeGridArray)dn.texture!==null&&(me.textures[Ee]=dn.texture,me.min[Ee]=dn.boundingBox.min,me.max[Ee]=dn.boundingBox.max,me.resolution[Ee]=dn.resolution,me.intensity[Ee]=dn.intensity,Ee++);for(let dn in me)me[dn].length=Ee;Ae.probesSH.value=me.textures,Ae.probesMin.value=me.min,Ae.probesMax.value=me.max,Ae.probesResolution.value=me.resolution,Ae.probesIntensity.value=me.intensity}Es.upload(L,Ai(Tt),Ae,qt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Es.upload(L,Ai(Tt),Ae,qt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ie.setValue(L,"center",q.center),ie.setValue(L,"modelViewMatrix",q.modelViewMatrix),ie.setValue(L,"normalMatrix",q.normalMatrix),ie.setValue(L,"modelMatrix",q.matrixWorld),H.uniformsGroups!==void 0){let me=H.uniformsGroups;for(let Ee=0,dn=me.length;Ee<dn;Ee++){let Xc=me[Ee];W.update(Xc,ee),W.bind(Xc,ee)}}return ee}function Zo(_,N){_.ambientLightColor.needsUpdate=N,_.sunLights.needsUpdate=N,_.sunLightShadows.needsUpdate=N,_.directionalLights.needsUpdate=N,_.directionalLightShadows.needsUpdate=N,_.pointLights.needsUpdate=N,_.pointLightShadows.needsUpdate=N,_.spotLights.needsUpdate=N,_.spotLightShadows.needsUpdate=N,_.rectAreaLights.needsUpdate=N,_.hemisphereLights.needsUpdate=N}function $i(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return ct},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return ut},this.setRenderTargetTextures=function(_,N,et){let H=Xt.get(_);H.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Xt.get(_.texture).__webglTexture=N,Xt.get(_.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:et,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,N){let et=Xt.get(_);et.__webglFramebuffer=N,et.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(_,N=0,et=0){ut=_,ct=N,J=et;let H=null,q=!1,wt=!1;if(_){let Et=Xt.get(_);if(Et.__useDefaultFramebuffer!==void 0){St.bindFramebuffer(L.FRAMEBUFFER,Et.__webglFramebuffer),Pt.copy(_.viewport),pt.copy(_.scissor),te=_.scissorTest,St.viewport(Pt),St.scissor(pt),St.setScissorTest(te),it=-1;return}else if(Et.__webglFramebuffer===void 0)qt.setupRenderTarget(_);else if(Et.__hasExternalTextures)qt.rebindTextures(_,Xt.get(_.texture).__webglTexture,Xt.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let k=_.depthTexture;if(Et.__boundDepthTexture!==k){if(k!==null&&Xt.has(k)&&(_.width!==k.image.width||_.height!==k.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(_)}}let y=_.texture;(y.isData3DTexture||y.isDataArrayTexture||y.isCompressedArrayTexture)&&(wt=!0);let U=Xt.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(U[N])?H=U[N][et]:H=U[N],q=!0):_.samples>0&&qt.useMultisampledRTT(_)===!1?H=Xt.get(_).__webglMultisampledFramebuffer:Array.isArray(U)?H=U[et]:H=U,Pt.copy(_.viewport),pt.copy(_.scissor),te=_.scissorTest}else Pt.copy(Ct).multiplyScalar(At).round(),pt.copy(Qt).multiplyScalar(At).round(),te=ue;if(et!==0&&(H=O),St.bindFramebuffer(L.FRAMEBUFFER,H)&&St.drawBuffers(_,H),St.viewport(Pt),St.scissor(pt),St.setScissorTest(te),q){let Et=Xt.get(_.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+N,Et.__webglTexture,et)}else if(wt){let Et=N;for(let y=0;y<_.textures.length;y++){let U=Xt.get(_.textures[y]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+y,U.__webglTexture,et,Et)}}else if(_!==null&&et!==0){let Et=Xt.get(_.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Et.__webglTexture,et)}it=-1};function cn(_){let N=Xt.get(_);return(N.__readFormat!==_.format||N.__readType!==_.type)&&(N.__readFormat=_.format,N.__readType=_.type,N.__formatReadable=pe.textureFormatReadable(_.format),N.__typeReadable=pe.textureTypeReadable(_.type)),N}this.readRenderTargetPixels=function(_,N,et,H,q,wt,zt,Et=0){if(!(_&&_.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let y=Xt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&zt!==void 0&&(y=y[zt]),Array.isArray(y)&&(y=y[0]),y){let U=St.getBoundFramebuffer(L.READ_FRAMEBUFFER);St.bindFramebuffer(L.READ_FRAMEBUFFER,y);try{let k=_.textures[Et],Q=k.format,j=k.type;_.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Et);let Y=cn(k);if(Y.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Y.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=_.width-H&&et>=0&&et<=_.height-q&&L.readPixels(N,et,H,q,R.convert(Q),R.convert(j),wt)}finally{St.bindFramebuffer(L.READ_FRAMEBUFFER,U)}}},this.readRenderTargetPixelsAsync=async function(_,N,et,H,q,wt,zt,Et=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let y=Xt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&zt!==void 0&&(y=y[zt]),Array.isArray(y)&&(y=y[0]),y)if(N>=0&&N<=_.width-H&&et>=0&&et<=_.height-q){let U=St.getBoundFramebuffer(L.READ_FRAMEBUFFER);St.bindFramebuffer(L.READ_FRAMEBUFFER,y);let k=_.textures[Et],Q=k.format,j=k.type;_.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Et);let Y=cn(k);if(Y.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Y.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let bt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,bt),L.bufferData(L.PIXEL_PACK_BUFFER,wt.byteLength,L.STREAM_READ),L.readPixels(N,et,H,q,R.convert(Q),R.convert(j),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),St.bindFramebuffer(L.READ_FRAMEBUFFER,U);let Lt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await ou(L,Lt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,bt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,wt),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(bt),L.deleteSync(Lt),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,N=null,et=0){let H=Math.pow(2,-et),q=Math.floor(_.image.width*H),wt=Math.floor(_.image.height*H),zt=N!==null?N.x:0,Et=N!==null?N.y:0;qt.setTexture2D(_,0),St.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,et,0,0,zt,Et,q,wt),St.unbindTexture()},this.copyTextureToTexture=function(_,N,et=null,H=null,q=0,wt=0){let zt,Et,y,U,k,Q,j,Y,bt,Lt=_.isCompressedTexture?_.mipmaps[wt]:_.image;if(et!==null)zt=et.max.x-et.min.x,Et=et.max.y-et.min.y,y=et.isBox3?et.max.z-et.min.z:1,U=et.min.x,k=et.min.y,Q=et.isBox3?et.min.z:0;else{let ie=Math.pow(2,-q);zt=Math.floor(_.width*ie),Et=Math.floor(_.height*ie),_.isDataArrayTexture?y=Lt.depth:_.isData3DTexture?y=Math.floor(Lt.depth*ie):y=1,U=0,k=0,Q=0}H!==null?(j=H.x,Y=H.y,bt=H.z):(j=0,Y=0,bt=0);let Ot=R.convert(N.format),Ht=R.convert(N.type),Tt;N.isData3DTexture?(qt.setTexture3D(N,0),Tt=L.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(qt.setTexture2DArray(N,0),Tt=L.TEXTURE_2D_ARRAY):(qt.setTexture2D(N,0),Tt=L.TEXTURE_2D),St.activeTexture(L.TEXTURE0),St.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,N.flipY),St.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),St.pixelStorei(L.UNPACK_ALIGNMENT,N.unpackAlignment);let Bt=St.getParameter(L.UNPACK_ROW_LENGTH),Gt=St.getParameter(L.UNPACK_IMAGE_HEIGHT),we=St.getParameter(L.UNPACK_SKIP_PIXELS),ee=St.getParameter(L.UNPACK_SKIP_ROWS),Be=St.getParameter(L.UNPACK_SKIP_IMAGES);St.pixelStorei(L.UNPACK_ROW_LENGTH,Lt.width),St.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Lt.height),St.pixelStorei(L.UNPACK_SKIP_PIXELS,U),St.pixelStorei(L.UNPACK_SKIP_ROWS,k),St.pixelStorei(L.UNPACK_SKIP_IMAGES,Q);let Ue=_.isDataArrayTexture||_.isData3DTexture,hn=N.isDataArrayTexture||N.isData3DTexture;if(_.isDepthTexture){let ie=Xt.get(_),Ae=Xt.get(N),He=Xt.get(ie.__renderTarget),me=Xt.get(Ae.__renderTarget);St.bindFramebuffer(L.READ_FRAMEBUFFER,He.__webglFramebuffer),St.bindFramebuffer(L.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let Ee=0;Ee<y;Ee++)Ue&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Xt.get(_).__webglTexture,q,Q+Ee),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Xt.get(N).__webglTexture,wt,bt+Ee)),L.blitFramebuffer(U,k,U+zt,k+Et,j,Y,j+zt,Y+Et,L.DEPTH_BUFFER_BIT,L.NEAREST);St.bindFramebuffer(L.READ_FRAMEBUFFER,null),St.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(q!==0||_.isRenderTargetTexture||Xt.has(_)){let ie=Xt.get(_),Ae=Xt.get(N);St.bindFramebuffer(L.READ_FRAMEBUFFER,Z),St.bindFramebuffer(L.DRAW_FRAMEBUFFER,$);for(let He=0;He<y;He++)Ue?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ie.__webglTexture,q,Q+He):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ie.__webglTexture,q),hn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ae.__webglTexture,wt,bt+He):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ae.__webglTexture,wt),q!==0?L.blitFramebuffer(U,k,U+zt,k+Et,j,Y,j+zt,Y+Et,L.COLOR_BUFFER_BIT,L.NEAREST):hn?L.copyTexSubImage3D(Tt,wt,j,Y,bt+He,U,k,zt,Et):L.copyTexSubImage2D(Tt,wt,j,Y,U,k,zt,Et);St.bindFramebuffer(L.READ_FRAMEBUFFER,null),St.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else hn?_.isDataTexture||_.isData3DTexture?L.texSubImage3D(Tt,wt,j,Y,bt,zt,Et,y,Ot,Ht,Lt.data):N.isCompressedArrayTexture?L.compressedTexSubImage3D(Tt,wt,j,Y,bt,Lt.width,Lt.height,y,Ot,Lt.data):L.texSubImage3D(Tt,wt,j,Y,bt,zt,Et,y,Ot,Ht,Lt):_.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,wt,j,Y,zt,Et,Ot,Ht,Lt.data):_.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,wt,j,Y,Lt.width,Lt.height,Ot,Lt.data):L.texSubImage2D(L.TEXTURE_2D,wt,j,Y,zt,Et,Ot,Ht,Lt);St.pixelStorei(L.UNPACK_ROW_LENGTH,Bt),St.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Gt),St.pixelStorei(L.UNPACK_SKIP_PIXELS,we),St.pixelStorei(L.UNPACK_SKIP_ROWS,ee),St.pixelStorei(L.UNPACK_SKIP_IMAGES,Be),wt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&L.generateMipmap(Tt),St.unbindTexture()},this.initRenderTarget=function(_){Xt.get(_).__webglFramebuffer===void 0&&qt.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?qt.setTextureCube(_,0):_.isData3DTexture?qt.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?qt.setTexture2DArray(_,0):qt.setTexture2D(_,0),St.unbindTexture()},this.resetState=function(){ct=0,J=0,ut=null,St.reset(),D.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var $u=`precision highp float;
precision highp sampler2D;
uniform sampler2D tLed,tPuz,tSlovo,tTeplo,tTreshch,tDni,tDen,tNoch;
uniform vec3 uSolnce;
uniform float uT,uNoch,uRassvet,uRost,uGlub,uSvet,uShagi;
uniform vec4 uSlovo;           // x,z \u0446\u0435\u043D\u0442\u0440\u0430, \u043F\u043E\u043B\u0443\u0448\u0438\u0440\u0438\u043D\u0430, \u043F\u043E\u043B\u0443\u0434\u043B\u0438\u043D\u0430
uniform vec3 uProrub;          // x,z,\u0440\u0430\u0437\u043C\u0430\u0445 \u043A\u0430\u0440\u0442\u044B \u0442\u0440\u0435\u0449\u0438\u043D
uniform vec3 uFonar;           // \u043D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u043B\u0443\u0447\u0430
uniform float uFonarK;
uniform vec4 uTen;             // \u0442\u0435\u043D\u044C \u043F\u043E\u0434 \u0441\u043B\u043E\u0432\u0430\u043C\u0438: \u0446\u0435\u043D\u0442\u0440 \u0438 \u0440\u0430\u0434\u0438\u0443\u0441\u044B \u0432 \u0434\u043E\u043B\u044F\u0445 \u044D\u043A\u0440\u0430\u043D\u0430
uniform vec3 uEkr;             // \u0440\u0430\u0437\u043C\u0435\u0440 \u0445\u043E\u043B\u0441\u0442\u0430 \u0438 \u0441\u0438\u043B\u0430 \u0442\u0435\u043D\u0438
uniform vec4 uGl; uniform float uGlK;   // \u0442\u0435\u043D\u044C \u043F\u043E\u0434 \u0433\u043B\u0443\u0431\u0438\u043D\u043E\u043C\u0435\u0440\u043E\u043C
uniform float uVerh;           // \u0442\u0435\u043D\u044C \u043F\u043E\u0434 \u0448\u0430\u043F\u043A\u043E\u0439
const float H=.9;              // \u0442\u043E\u043B\u0449\u0438\u043D\u0430 \u043B\u044C\u0434\u0430, \u043C
const float YV=-.085;          // \u0432\u043E\u0434\u0430 \u0432 \u043F\u0440\u043E\u0440\u0443\u0431\u0438
#define saturate(x) clamp(x,0.,1.)

uniform sampler2D tShum; float shum(vec2 p){return textureLod(tShum,(floor(p)+.5)/64.,0.).r;}
float igr(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 lin(vec3 c){return c*c*(c*.305306+.682171)+c*.012522;}

// ---- \u043D\u0435\u0431\u043E: \u0434\u0435\u043D\u044C (\u0443\u0437\u043A\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u0430 \u0431\u0435\u0440\u0435\u0433\u0430) \u0438 \u043D\u043E\u0447\u044C (\u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u044F \u041C\u043B\u0435\u0447\u043D\u043E\u0433\u043E \u041F\u0443\u0442\u0438, \u0433\u043D\u043E\u043C\u043E\u043D\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u043F\u0440\u043E\u0435\u043A\u0446\u0438\u044F)
vec3 den(vec3 d,float lod){
  float az=atan(d.x,-d.z), el=asin(clamp(d.y,-1.,1.));
  vec2 uv=vec2(az/1.6+.5, .23+(el+.0085)*1.136);
  uv.x=1.-abs(fract(uv.x*.5)*2.-1.);
  float v=max(uv.y,.004);
  vec3 c=lin(textureLod(tDen,vec2(uv.x,v),lod).rgb);
  vec3 zen=vec3(.030,.115,.33);
  c*=.92;
  c=mix(c,zen,smoothstep(.42,.64,el));
  // \u0440\u0430\u0441\u0441\u0432\u0435\u0442: \u0442\u0451\u043F\u043B\u0430\u044F \u043F\u043E\u043B\u043E\u0441\u0430 \u043D\u0438\u0437\u043A\u043E \u043D\u0430\u0434 \u0434\u0430\u043B\u044C\u043D\u0438\u043C \u0431\u0435\u0440\u0435\u0433\u043E\u043C
  float t=exp(-abs(el-.03)*9.)*exp(-az*az*1.1);
  c=mix(c,c*vec3(1.15,.92,.80)+vec3(.62,.27,.12)*t,uRassvet);
  return c;
}
vec3 noch(vec3 d,float lod){
  const float a=.74; vec3 f=vec3(0.,sin(a),-cos(a)), u=vec3(0.,cos(a),sin(a));
  float z=dot(d,f); vec2 q=vec2(d.x,dot(d,u))/max(z,.05);
  vec2 uv=vec2(q.x/2.62+.5,q.y/1.746+.5);
  vec2 m=1.-abs(fract(uv*.5)*2.-1.);
  vec3 c=lin(textureLod(tNoch,m,lod).rgb)*1.35;
  c.g=min(c.g,(c.r+c.b)*.60);
  c=mix(vec3(.0025,.006,.012),c,smoothstep(.12,.5,z));
  return c;
}
vec3 nebo(vec3 d,float lod){
  if(uNoch<.001)return den(d,lod);
  if(uNoch>.999)return noch(vec3(d.x,abs(d.y),d.z),lod);
  float w=mix(uNoch,uNoch*.35*smoothstep(.10,.30,d.y),uRassvet);   // \u043A \u0440\u0430\u0441\u0441\u0432\u0435\u0442\u0443 \u0437\u0432\u0451\u0437\u0434\u044B \u043E\u0441\u0442\u0430\u044E\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u0432\u044B\u0441\u043E\u043A\u043E
  return mix(den(d,lod)*mix(1.,.62,uNoch*uRassvet),noch(vec3(d.x,abs(d.y),d.z),lod),w);
}
// ---- \u0432\u043E\u0434\u0430: \u0441\u0432\u0435\u0442 \u043F\u043E \u0434\u043B\u0438\u043D\u0435 \u043F\u0443\u0442\u0438 \u043F\u043E\u0434 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u044C\u044E, \u043E\u0434\u0438\u043D \u0437\u0430\u043A\u043E\u043D \u0434\u043B\u044F \u0432\u0441\u0435\u0445 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u043E\u0432
vec3 vnutriVody(vec3 d,float gl){
  float k=smoothstep(-.75,.95,d.y);
  vec3 c=mix(vec3(.0022,.030,.038),vec3(.012,.098,.115),smoothstep(0.,.55,k));
  c=mix(c,vec3(.055,.36,.38),smoothstep(.5,1.,k));
  c*=exp(-min(max(gl,0.),8.)*vec3(.34,.20,.185));
  return c*mix(1.,.045,uNoch)*uSvet;
}
vec3 voda(vec3 c,vec3 w){
  vec3 v=w-cameraPosition; float L=length(v);
  bool a=cameraPosition.y<YV,b=w.y<YV; float f=(a&&b)?1.:(!a&&!b)?0.:abs((a?cameraPosition.y:w.y)-YV)/max(abs(v.y),1e-4);
  float l=L*min(f,1.); vec3 T=exp(-l*vec3(.30,.105,.095));
  float gl=YV-(a?cameraPosition.y:YV)+(b?min(l,3.)*.25:0.);
  return c*T+vnutriVody(v/L,gl)*(1.-T);
}
vec3 svetNaGlubine(float y){return exp(min(y,0.)*vec3(.34,.13,.12))*mix(1.,.06,uNoch)*uSvet;}
float fonar(vec3 w){
  vec3 v=w-cameraPosition; float r=length(v); float c=dot(v/r,uFonar);
  return uFonarK*(smoothstep(.90,.992,c)+.35*smoothstep(.72,.95,c))*exp(-r*.10)*3.2/(1.+r*r*.09);
}
vec3 vyvod(vec3 c){
  vec2 ek=gl_FragCoord.xy/uEkr.xy, te=(ek-uTen.xy)/uTen.zw; c*=mix(vec3(1.),vec3(.045,.095,.11),uEkr.z*exp(-dot(te*te,te*te)));
  bool uz=uEkr.x<uEkr.y; vec2 lg=(ek-(uz?vec2(.08,.985):vec2(.03,.98)))/(uz?vec2(.44,.115):vec2(.21,.17));
  c*=1.-uVerh*vec3(.62,.55,.53)*smoothstep(.84,1.,ek.y); c*=1.-uVerh*vec3(.92,.87,.85)*exp(-dot(lg,lg));
  vec2 gb=(ek-uGl.xy)/uGl.zw; c*=1.-uGlK*vec3(.80,.66,.62)*exp(-dot(gb,gb));
  c*=1.12; c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);           // ACES
  c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c));
  vec2 g=gl_FragCoord.xy; float n=hash(g+fract(uT)*61.)+hash(g+17.3+fract(uT)*37.)-1.;
  return c+n*(1.6/255.);
}
`;var Vo=`// ---- \u0442\u043E\u043B\u0449\u0430 \u043B\u044C\u0434\u0430: \u043C\u0430\u0440\u0448 \u043F\u0440\u0435\u043B\u043E\u043C\u043B\u0451\u043D\u043D\u043E\u0433\u043E \u043B\u0443\u0447\u0430, \u0442\u0440\u0435\u0449\u0438\u043D\u044B-\u0437\u0430\u043D\u0430\u0432\u0435\u0441\u0438, \u043F\u0443\u0437\u044B\u0440\u0438 \u0441\u043B\u043E\u044F\u043C\u0438, \u0432\u043C\u0451\u0440\u0437\u0448\u0435\u0435 \u0441\u043B\u043E\u0432\u043E
uniform vec4 uDni[7]; uniform float uPut; uniform vec3 uOkna[3]; uniform float uTeplo; uniform vec4 uNerpaL;
uniform sampler2D tLico; uniform float uTrap,uSlK;
const mat2 RT=mat2(.8,.6,-.6,.8);
uniform float uWr,uTih;   // uTih: \u0441\u043F\u043E\u043A\u043E\u0439\u043D\u044B\u0439 \u043B\u0451\u0434, \u043C\u0435\u043D\u044C\u0448\u0435 \u0442\u0440\u0435\u0449\u0438\u043D \u0438 \u043F\u0443\u0437\u044B\u0440\u0435\u0439
float ledK(vec2 q,vec2 dx,vec2 dy,float far){ q+=uWr*1.5*vec2(sin(q.y*.41+1.7)+.5*sin(q.y*.93+q.x*.5),sin(q.x*.57+.6)+.6*sin(q.x*.31-q.y*.37));
  float a=0.;
  if(far<.99) a=textureGrad(tLed,q*.235+vec2(.36,.13),dx*.235,dy*.235).r;
  if(far>.01) a=mix(a,textureGrad(tLed,RT*q*.071+.17,dx*.071,dy*.071).r,far);
  return a;
}
uniform float uTr,uDal; float trassa(float z){return -1.15+uTr*(.75*sin(z*.17+1.1)+.42*sin(z*.43+.4)+.13*sin(z*1.63)+.05*sin(z*4.1+1.)+.022*sin(z*11.3));}
float sled(vec2 q,float gl){       // \u0442\u0440\u0435\u0449\u0438\u043D\u0430-\u043C\u0430\u0440\u0448\u0440\u0443\u0442: \u0440\u0432\u0430\u043D\u0430\u044F, \u0448\u0438\u0440\u0435 \u0443 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u0438
  float s=trassa(q.y)+gl*(.13+.10*sin(q.y*.61))+.035*sin(q.y*7.+gl*9.);
  float d=abs(q.x-s), w=.018+.03*pow(.5+.5*sin(q.y*2.3+sin(q.y*.7)*3.),2.);
  float k=smoothstep(w,w*.25,d)+.06*smoothstep(.22,.0,d)*smoothstep(H,.0,gl);
  return k*smoothstep(uPut-.6,uPut+.6,q.y)*smoothstep(-7.4,-8.6,q.y);
}
const float GS=.075;
float slovo(vec2 q,vec2 dx,vec2 dy){ vec2 u=(q-uSlovo.xy)/(2.*uSlovo.zw); u.x/=1.-uTrap*u.y; u+=.5;
  if(any(lessThan(u,vec2(0.)))||any(greaterThan(u,vec2(1.))))return 0.;
  return smoothstep(.40,.60,textureGrad(tSlovo,vec2(u.x,1.-u.y),dx/(2.*uSlovo.zw),dy/(2.*uSlovo.zw)).r)*uSlK; }
const float GD=.09;
float cifra(int n,vec2 q,vec2 dx,vec2 dy){ if(n<0)return 0.; vec4 D=uDni[n]; vec2 u=(q-D.xy)/(2.*D.zw)+.5;
  float rk=cameraPosition.z-D.y, vid=smoothstep(4.2,5.,rk)*smoothstep(11.6,10.7,rk)*smoothstep(2.8,3.6,cameraPosition.z-q.y); if(vid<.004)return 0.;   // \u0446\u0438\u0444\u0440\u0430 \u0433\u0430\u0441\u043D\u0435\u0442 \u0440\u0430\u043D\u044C\u0448\u0435 \u043F\u043E\u043B\u043E\u0441\u044B \u0434\u043D\u0435\u0439, \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0430\u044F \u0436\u0434\u0451\u0442 \u043E\u0447\u0435\u0440\u0435\u0434\u0438
  if(D.y<=uPut||any(lessThan(u,vec2(0.)))||any(greaterThan(u,vec2(1.))))return 0.;
  return vid*smoothstep(.36,.62,textureGrad(tDni,vec2((float(n)+u.x)/7.,1.-u.y),dx/vec2(14.*D.z,2.*D.w),dy/vec2(14.*D.z,2.*D.w)).r); }
struct Led{vec3 c;float T;}; float oknN=0.;   // \u0447\u0438\u0441\u0442\u043E\u0435 \u043E\u043A\u043D\u043E \u0432\u043E \u043B\u044C\u0434\u0443 \u0442\u0430\u043C, \u0433\u0434\u0435 \u0441\u043C\u043E\u0442\u0440\u0438\u0442 \u043D\u0435\u0440\u043F\u0430
Led tolshcha(vec3 p,vec3 d,vec2 dx,vec2 dy,float dist,float teplo){
  Led o; o.c=vec3(0.); o.T=1.;
  float far=smoothstep(5.,13.,dist), N=dist>9.?max(5.,uShagi*.5):uShagi;
  float j=shum(gl_FragCoord.xy), iy=1./max(-d.y,.25);
  vec3 sv=mix(vec3(.62,.86,.90),vec3(.048,.092,.122),uNoch); sv+=vec3(.42,.20,.10)*uRassvet*.6;
  float pr=0.,sw=0.; vec2 q0=p.xz;
  if(uNerpaL.w>.01){ vec2 e=(q0+d.xz*1.42/max(-d.y,.2)-uNerpaL.xy)/(uNerpaL.z*vec2(.56,.82)); float r2=dot(e,e); oknN=uTih*uNerpaL.w*exp(-r2*r2*.7); }
  bool lz=false,ld=false,okT=uRost>.001&&uNoch<.5, okS=uNoch>.5||uRassvet>.01;
  int dn=-1; float dl=1e9; if(okS) for(int i=0;i<7;i++){float e=abs(uDni[i].y-p.z);if(e<dl){dl=e;dn=i;}}
  for(float i=0.;i<N;i++){
    float t=pow((i+j)/N,1.55), gl=t*H, ds=gl-pr; pr=gl;
    vec2 q=q0+d.xz*iy*gl; float path=max(ds,.0)*iy;
    vec2 sh=d.xz*iy*ds*.8, gx=dx, gy=dy; float ls=dot(sh,sh), lx=dot(dx,dx), ly=dot(dy,dy); if(lx>ly){ if(ls>lx)gx=sh; } else if(ls>ly)gy=sh;   // \u0432\u044B\u0431\u043E\u0440\u043A\u0430 \u0443\u0441\u0440\u0435\u0434\u043D\u044F\u0435\u0442 \u0432\u0434\u043E\u043B\u044C \u0448\u0430\u0433\u0430: \u0431\u0435\u0437 \u0442\u043E\u0447\u0435\u0447\u043D\u043E\u0433\u043E \u0443\u0437\u043E\u0440\u0430
    float s=ledK(q+vec2(.16,.30)*gl,gx,gy,far);
    float g0=mix(.17,.80,pow(t,.8));
    float dens=s*s*mix(5.2,1.5,t)*(1.-.94*teplo)*(1.-.55*uTih*(1.-smoothstep(.45,.8,s)*.5))*(1.-.93*oknN);
    if(okT){ vec2 u=(q-uProrub.xy)/uProrub.z+.5; if(all(greaterThan(u,vec2(.0)))&&all(lessThan(u,vec2(1.)))){
      float r=length(q-uProrub.xy), m=textureGrad(tTreshch,u,gx/uProrub.z,gy/uProrub.z).r;
      float fr=uRost*uProrub.z*.56-r; float g1=mix(.26,.62,t); dens+=smoothstep(g1,g1+.42,m)*smoothstep(0.,.35,fr)*11.*(1.-t*.55)*(1.-.45*uTih); } }
    float cv=0.;
    if(okS){ dens+=sled(q,gl)*30.*(1.-.5*t);
      if(gl>GD&&gl<.46){ if(!ld){ ld=true; float w=cifra(dn,q0+d.xz*iy*GD,dx,dy)*smoothstep(2.1,2.9,dist); vec3 cc=(sv/vec3(.62,.86,.90)+vec3(1.02,.90,.70)*smoothstep(0.,.34,uNoch))*vec3(.80,.98,1.)*(.85+.3*ledK(q0+d.xz*iy*GD,dx,dy,far)); o.c+=o.T*w*cc; o.T*=1.-w; sw=max(sw,w); }
        cv=cifra(dn,q,dx,dy); } }
    if(gl>GS&&gl<.46&&uSlK>.001){ if(!lz){ lz=true; float w=slovo(q0+d.xz*iy*GS,dx,dy)*(1.-.35*teplo);
        vec3 cc=sv*vec3(1.02,1.14,1.12)*(.80+.5*ledK(q0+d.xz*iy*GS,dx,dy,far)); o.c+=o.T*w*cc; o.T*=1.-w; sw=max(sw,w); }
      cv=slovo(q,dx,dy); }
    vec3 L=sv*exp(-gl*vec3(2.5,.62,.52));
    // \u0442\u0435\u043B\u043E \u043B\u044C\u0434\u0430: \u0431\u0438\u0440\u044E\u0437\u043E\u0432\u043E\u0435 \u0440\u0430\u0441\u0441\u0435\u044F\u043D\u0438\u0435
    float dm=.62*(1.-.85*teplo);
    o.c+=o.T*path*dm*L*mix(vec3(.010,.105,.128),vec3(.03,.33,.36),uNoch);
    o.T*=exp(-path*dm*.9);
    if(dens>.002){ float a=1.-exp(-dens*path); o.c+=o.T*a*L*vec3(.86,1.,1.); o.T*=1.-a*.86; }
    if(cv>.01){ float gr=.98+.35*s; float w=smoothstep(.36,.62,cv);
      float lic=exp(-max(gl-.08,0.)*9.); vec3 cc=mix(vec3(.004,.075,.095),vec3(.30,.62,.66)*gr,lic)*(sv/vec3(.62,.86,.90)+.06*uNoch); if(okS)cc=mix(vec3(.02,.16,.20),vec3(.84,1.,1.02),lic)*(sv/vec3(.62,.86,.90)+vec3(1.02,.90,.70)*smoothstep(0.,.34,uNoch));
      float a=w*(okS?smoothstep(2.1,2.9,dist):1.)*(1.-exp(-path*(okS?46.:26.)))*(1.-.45*teplo); o.c+=o.T*a*cc; o.T*=1.-a; sw=max(sw,a); }
    if(o.T<.03)break;
  }
  // \u043F\u0443\u0437\u044B\u0440\u0438 \u043C\u0435\u0442\u0430\u043D\u0430: \u0447\u0435\u0442\u044B\u0440\u0435 \u043F\u043B\u043E\u0441\u043A\u0438\u0445 \u0441\u043B\u043E\u044F, \u043E\u0434\u0438\u043D \u043D\u0430\u0434 \u0434\u0440\u0443\u0433\u0438\u043C
  if(dist<13.){ float ob=o.T; vec3 cb=vec3(0.); float Tb=1.; float vid=(1.-far)*(1.-.93*teplo)*(1.-.35*uTih); vid*=1.-oknN;
    for(float i=0.;i<4.;i++){ float gl=.06+i*.19+.02*sin(i*2.7); vec2 q=q0+d.xz*iy*gl+vec2(.021,-.030)*i;
      vec2 u=q*.86+vec2(.21,.63); float b=textureGrad(tPuz,u,dx*.86,dy*.86).r;
      float gp=smoothstep(.40+.18*uWr+.22*uTih,.56+.20*uWr+.22*uTih,.5+.5*sin(q0.x*1.1+1.9+sin(q0.y*.9)*1.4)*cos(q0.y*.75+.6)); b*=gp;
      float a=smoothstep(.12,.55,b)*.80*vid*(i<.5?1.:1.-sw*.9); vec3 L=sv*exp(-gl*vec3(4.6,2.1,1.8));
      cb+=Tb*a*L*vec3(.86,1.05,1.05)*(.22+.92*b); Tb*=1.-a; }
    o.c=o.c*mix(1.,Tb,.6)+cb*mix(ob,1.,.35); o.T*=Tb; }
  return o;
}
`;var Kn=`out vec3 vP,vRo,vW,vN; out vec2 vU; in vec2 aU; uniform float uSkol;
float hv(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); return mix(mix(hv(i),hv(i+vec2(1.,0.)),f.x),mix(hv(i+vec2(0.,1.)),hv(i+1.),f.x),f.y); }
void main(){ vec3 p0=position;
  if(uSkol>0.){ float c=vn(p0.xz*4.3+7.), e=vn(p0.xz*13.+3.); p0.y-=uSkol*(.012+.17*c*c*c+.045*e*e)*smoothstep(.84,1.,aU.y); }   // \u0441\u043A\u043E\u043B\u043E\u0442\u0430\u044F \u043A\u0440\u043E\u043C\u043A\u0430: \u043E\u0434\u043D\u0430 \u0444\u0443\u043D\u043A\u0446\u0438\u044F \u0434\u043B\u044F \u0432\u0435\u0440\u0445\u0430 \u0438 \u0431\u043E\u043A\u0430, \u0449\u0435\u043B\u0438 \u043D\u0435\u0442
  vP=p0; vU=aU; vec4 w=modelMatrix*vec4(p0,1.); vW=w.xyz; vRo=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz; vN=mat3(modelMatrix)*normal; gl_Position=projectionMatrix*viewMatrix*w; }
`;var Ec=`// \u0432\u0435\u0440\u0445 \u043B\u044C\u0434\u0430: \u043F\u043B\u043E\u0441\u043A\u043E\u0441\u0442\u044C, \u0432\u0435\u0440\u0445\u043D\u0438\u0435 \u0433\u0440\u0430\u043D\u0438 \u043E\u0441\u043A\u043E\u043B\u043A\u043E\u0432
in vec3 vP,vRo,vW,vN; in vec2 vU; out vec4 cvet;
uniform float uIney;
uniform vec4 uTeplR; uniform sampler2D tShA,tShB,tShC; uniform vec4 uSh[3]; uniform float uShZ[3]; uniform float uOskolok,uPlot; uniform sampler2D tTorec;
vec4 karta(int i,vec2 u){return i==0?textureLod(tShA,u,2.5):i==1?textureLod(tShB,u,2.5):textureLod(tShC,u,2.5);}
float vnf(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y); }
void main(){
  vec3 rd=normalize(vP-vRo); float dist=length(vP-vRo)-uDal;
  vec2 dx=dFdx(vP.xz),dy=dFdy(vP.xz);
  vec2 ut=(vP.xz-uTeplR.xy)/uTeplR.zw+.5; float tp=0.;
  if(uNoch<.5&&all(greaterThan(ut,vec2(0.)))&&all(lessThan(ut,vec2(1.)))) tp=texture(tTeplo,vec2(ut.x,1.-ut.y)).r;
  float s0=ledK(vP.xz,dx,dy,smoothstep(5.,13.,dist));   // \u0442\u0430\u043B\u044B\u0439 \u043A\u0440\u0430\u0439 \u0438\u0434\u0451\u0442 \u043F\u043E \u0442\u0440\u0435\u0449\u0438\u043D\u0430\u043C, \u0430 \u043D\u0435 \u043E\u0432\u0430\u043B\u043E\u043C
  float tr=tp+smoothstep(0.,.25,tp)*((s0-.35)*.5+(textureLod(tLed,vP.xz*.5,3.).r-.3)*.8), ot=smoothstep(.30,.42,tr), kr=smoothstep(.16,.31,tr)*(1.-smoothstep(.33,.46,tr));
  // \u043F\u043E\u043B\u043E\u0433\u0438\u0435 \u043D\u0435\u0440\u043E\u0432\u043D\u043E\u0441\u0442\u0438 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u0438
  vec2 n2=vec2(sin(vP.x*1.7+sin(vP.z*.9)*1.3),cos(vP.z*1.9+sin(vP.x*1.1)))*.010+vec2(sin(vP.z*5.1+vP.x*2.),cos(vP.x*4.3-vP.z))*.005;
  n2+=vec2(dFdx(s0),dFdy(s0))*.05/(1.+dist*.3); n2*=1./(1.+dist*dist*.012); n2+=(vec2(dFdx(tp),dFdy(tp)))*.9*kr;
  vec3 n=normalize(vec3(n2.x,1.,n2.y));
  vec3 d=refract(rd,n,1./1.31);
  Led l=tolshcha(vP,d,dx,dy,dist,ot);
  // \u0432\u043E\u0434\u0430 \u043F\u043E\u0434 \u043B\u044C\u0434\u043E\u043C \u0438 \u0442\u043E\u0442, \u043A\u0442\u043E \u0432 \u043D\u0435\u0439
  float mf=0.; vec3 dn=vnutriVody(vec3(0.,mix(-.55,.25,ot),0.),0.)*mix(.62,1.,ot)+ot*vec3(0.,.030,.036);
  if(uNerpaL.w>.01&&dist<9.){ float t=(1.42)/max(-d.y,.2); vec2 q=vP.xz+d.xz*t-uNerpaL.xy; q+=.018*vec2(sin(uT*1.3+q.y*9.),cos(uT*1.1+q.x*8.));
    vec2 u=q/vec2(1.,1.62)/uNerpaL.z+.5; if(all(greaterThan(u,vec2(0.)))&&all(lessThan(u,vec2(1.)))){
      float m=smoothstep(.5,.12,length((u-.5)*vec2(1.,.92))); vec3 f=lin(textureLod(tLico,vec2(u.x,1.-u.y),0.).rgb); dn=mix(dn,f*vec3(.80,1.02,1.02)*2.7,m*uNerpaL.w); mf=m*uNerpaL.w; } }
  vec3 c=l.c+l.T*dn*mix(.55,1.,ot); c=mix(c,dn,mf*mix(.35+.52*uTih,.90,ot));
  // \u043E\u0442\u043A\u043E\u043B\u043E\u0442\u044B\u0439 \u043A\u0443\u0441\u043E\u043A: \u043F\u043B\u043E\u0442\u043D\u044B\u0439 \u043B\u0451\u0434 \u043F\u043E\u0434 \u043A\u043E\u0440\u043A\u043E\u0439 \u0441\u043D\u0435\u0433\u0430, \u043F\u043E \u043A\u0440\u0430\u044E \u0441\u0432\u0435\u0436\u0438\u0439 \u0441\u043A\u043E\u043B
  float osk=uOskolok*uPlot, sneg=0.; vec3 nG=vec3(0.,1.,0.);
  if(osk>.001){ nG=normalize(cross(dFdx(vW),dFdy(vW))); if(dot(nG,cameraPosition-vW)<0.)nG=-nG;
    vec2 q=mat2(.8,.6,-.6,.8)*vP.xz; vec3 g=lin(texture(tTorec,1.-abs(fract(q*vec2(.31,.27)+.13)*2.-1.)).rgb); g=mix(g,vec3(dot(g,vec3(.3,.5,.2))),.35);
    float k1=texture(tLed,q*.83+.2).r, k2=texture(tLed,q.yx*2.7).r, k3=vnf(vP.xz*150.), k0=vnf(q*1.5+3.)*.55+vnf(q*4.1)*.28+vnf(q*11.)*.17;
    float kraj=smoothstep(.86,.97,vU.y); sneg=smoothstep(.49,.68,k0+(k3-.5)*.10-k1*.16)*(1.-kraj*.9);
    vec3 pl=g*vec3(.62,.92,.92)*(.7+.9*k1)+vec3(.02,.06,.07);
    vec3 sn=vec3(.47,.85,.96)*(1.0+.34*(vnf(q*23.)-.4)+.12*k3);
    pl=mix(pl,vec3(.46,.70,.72)*(.55+.9*k2+.5*k1),kraj*.75); pl=mix(pl,sn,sneg*.72);
    pl*=(.50+.62*saturate(dot(nG,normalize(vec3(-.35,.85,-.4)))))*mix(1.,.10,uNoch);
    c=mix(c,pl,osk); }
  // \u0432\u043E\u043B\u043E\u0441\u044F\u043D\u044B\u0435 \u0442\u0440\u0435\u0449\u0438\u043D\u044B \u0443 \u0441\u0430\u043C\u043E\u0439 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u0438: \u043E\u0434\u0438\u043D \u0440\u0435\u0437\u043A\u0438\u0439 \u0441\u043B\u043E\u0439 \u043F\u043E\u0432\u0435\u0440\u0445 \u0432\u0441\u0435\u0433\u043E
  c+=pow(s0,1.7)*mix(vec3(.50,.70,.73),vec3(.022,.042,.056),uNoch)*(1.-.75*ot)*.85*(1.-.8*osk)*(1.-.5*uTih)*(1.-.95*max(mf*uTih,oknN));
  // \u0438\u043D\u0435\u0439 \u0438 \u0441\u043D\u0435\u0436\u043D\u0430\u044F \u043F\u044B\u043B\u044C \u043D\u0430 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u0438: \u0440\u0443\u043A\u0430 \u0438\u0445 \u0441\u043D\u0438\u043C\u0430\u0435\u0442
  vec3 sv=mix(vec3(.42,.60,.64),vec3(.012,.022,.032),uNoch)+vec3(.35,.18,.10)*uRassvet*.5;
  float pyl=textureLod(tLed,vP.xz*.045+.31,4.).r; pyl=smoothstep(.16,.42,pyl)*(.55+.9*s0);
  float mel=hash(floor(vP.xz*230.))*smoothstep(7.,1.,dist);
  c=mix(c,sv*(.85+.3*mel),saturate(pyl*(.10+.20*uIney)+.008+.05*uIney)*(1.-ot)*(1.-.95*max(mf*uIney,oknN)));
  c+=kr*vec3(.30,.44,.46)*(.35+.65*s0)*mix(1.,.1,uNoch)*.55;
  if(uNoch>.01){ float ds=abs(vP.x-trassa(vP.z)-.035*sin(vP.z*7.)); float ws=.010+dist*.0012; c+=smoothstep(ws,ws*.2,ds)*smoothstep(uPut-.6,uPut+.6,vP.z)*smoothstep(-7.4,-8.6,vP.z)*mix(vec3(.55,.80,.82),vec3(.16,.30,.34),uNoch); }
  // \u043B\u0430\u0433\u0435\u0440\u044C \u0441\u0442\u043E\u0438\u0442 \u043D\u0430 \u0441\u043D\u0435\u0436\u043D\u043E\u043C \u043D\u0430\u043C\u0451\u0442\u0435: \u0440\u0432\u0430\u043D\u044B\u0439 \u043A\u0440\u0430\u0439, \u043F\u0440\u043E\u0434\u0443\u0442\u044B\u0435 \u043F\u043E\u043B\u043E\u0441\u044B, \u043F\u043E\u0434 \u0441\u0442\u0435\u043D\u0430\u043C\u0438 \u0442\u0435\u043D\u044C
  float sn=0.; if(uTeplo>.01){ vec2 es=(vW.xz-vec2(0.,-16.6))/vec2(12.5,4.); float ns=textureLod(tLed,vP.xz*vec2(.05,.11)+.17,2.).r*.6+textureLod(tLed,vP.xz*vec2(.21,.34),1.).r*.4;
    sn=smoothstep(1.02,.62,length(es)+(ns-.38)*1.15)*smoothstep(-18.9,-17.4,vW.z)*smoothstep(-14.4,-11.5,cameraPosition.z); vec3 cs=vec3(.105,.165,.25)*(.55+1.1*ns);
    for(int i=0;i<3;i++){ vec2 e2=(vW.xz-vec2(uSh[i].x,uShZ[i]+.1))/vec2(uSh[i].z*.52,.8); cs*=1.-.72*exp(-dot(e2,e2)*1.6); vec2 eo=vW.xz-vec2(uOkna[i].x,uShZ[i]+1.); cs+=uTeplo*vec3(.34,.13,.035)*exp(-dot(eo,eo)*vec2(.35).x)*uOkna[i].z; }
    c=mix(c,cs,sn*.94); }
  // \u043E\u0442\u0440\u0430\u0436\u0435\u043D\u0438\u0435 \u043D\u0435\u0431\u0430
  vec3 nW=normalize(vN+vec3(n2.x,0.,n2.y)); vec3 rw=normalize(vW-cameraPosition), r=reflect(rw,nW); r.y=abs(r.y);
  float co=saturate(dot(-rw,nW)); float F=.02+.98*pow(1.-co,5.); F*=mix(.80,.92,uNoch)*(1.-.8*osk);
  vec3 ref; if(uNoch>.9)ref=nebo(r,1.5); else { vec3 r1=normalize(r+vec3(.012,.020,0.)), r2=normalize(r+vec3(-.016,.050,0.)); ref=(nebo(r,4.)+nebo(r1,4.)+nebo(r2,4.))*.31; }   // \u0434\u0430\u043B\u044C\u043D\u0438\u0439 \u043B\u0451\u0434 \u043C\u0430\u0442\u043E\u0432\u044B\u0439: \u0431\u0435\u0440\u0435\u0433 \u0441\u043C\u0430\u0437\u0430\u043D \u0432\u0432\u0435\u0440\u0445, \u0430 \u043D\u0435 \u043E\u0442\u0440\u0430\u0436\u0451\u043D \u0437\u0435\u0440\u043A\u0430\u043B\u043E\u043C
  if(uTeplo>.01){ vec3 tc=vec3(0.); float ta=0.;
    for(int i=0;i<3;i++){ vec2 e2=(vW.xz-vec2(uSh[i].x,uShZ[i]-.1))/vec2(uSh[i].z*.42,.55); float kt=1.-.75*exp(-dot(e2,e2)*1.5); c*=kt; ref*=kt; float t=(uShZ[i]-vW.z)/r.z; if(r.z<0.&&t>0.){ vec2 q=vW.xy+r.xy*t; q.y=(vW+r*t).y; vec2 u=vec2((q.x-uSh[i].x)/uSh[i].z+.5,(q.y-uSh[i].y)/uSh[i].w);
      if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){ vec4 k=karta(i,u); ref=mix(ref,lin(k.rgb)*uTeplo*1.4,k.a*.42*(1.-.7*saturate(t*.12))*smoothstep(2.4,6.,cameraPosition.z-uShZ[i]));} }
      vec2 e=vW.xz-vec2(uOkna[i].x,uShZ[i]); float g=exp(-dot(e,e)*.26)*uOkna[i].z; c+=uTeplo*g*vec3(1.,.42,.12)*(.010+4.2*l.c.g+.10*s0); }
    F=max(F,.05)*(1.-sn); }
  c=mix(c,ref,F);
  float fog=1.-exp(-max(dist-6.,0.)*.016); vec3 hz=normalize(vec3(rw.x,.012,rw.z)); c=mix(c,nebo(hz,4.)*mix(.92,.8,uNoch),fog*fog);
  c=voda(c,vW);
  cvet=vec4(vyvod(c),1.);
}
`;var Ac=`// \u0440\u0432\u0430\u043D\u044B\u0439 \u0442\u043E\u0440\u0435\u0446 \u043B\u044C\u0434\u0430: \u0441\u0442\u0435\u043D\u043A\u0430 \u043F\u0440\u043E\u0440\u0443\u0431\u0438 \u0438 \u0431\u043E\u043A\u0430 \u043E\u0441\u043A\u043E\u043B\u043A\u043E\u0432
in vec3 vP,vRo,vW,vN; in vec2 vU; out vec4 cvet; uniform sampler2D tTorec; uniform float uOskolok,uTeplo;
void main(){
  vec3 n=normalize(cross(dFdx(vW),dFdy(vW))); vec3 rw=normalize(vW-cameraPosition); if(dot(n,rw)>0.)n=-n;
  vec3 s=normalize(vN); if(dot(s,rw)>0.)s=-s; n=normalize(mix(s,n,.55));
  vec2 uv=vec2(vU.x*.52,vU.y); vec3 t=lin(texture(tTorec,uv).rgb);
  // \u043F\u0430\u0440\u0430\u043B\u043B\u0430\u043A\u0441 \u0432\u043D\u0443\u0442\u0440\u044C \u0442\u043E\u0440\u0446\u0430: \u0432\u0442\u043E\u0440\u043E\u0439 \u0441\u043B\u043E\u0439 \u0442\u043E\u0439 \u0436\u0435 \u0442\u043E\u043B\u0449\u0438 \u0433\u043B\u0443\u0431\u0436\u0435
  vec3 rl=normalize(vP-vRo); vec2 sh=vec2(dot(rl.xz,normalize(vec2(-vN.z,vN.x)+1e-4)),rl.y)*.22;
  vec3 t2=lin(textureLod(tTorec,uv*vec2(1.7,.9)+vec2(.37,.04)+sh,1.5).rgb);
  float gl=saturate(-vP.y/H);
  t=mix(t,vec3(dot(t,vec3(.3,.5,.2))),.20); t2=mix(t2,vec3(dot(t2,vec3(.3,.5,.2))),.20);
  vec3 L=mix(vec3(1.25,1.3,1.25),vec3(.13,.40,.43),pow(gl,.6));
  float od=.62+.55*saturate(n.y*.7+.45)+.35*pow(saturate(1.-abs(dot(n,rw))),3.);
  vec3 c=(t*.95+t2*.55)*L*od; c+=pow(t.g,3.)*.8*L;
  c+=vec3(.55,.80,.80)*smoothstep(.085,.0,gl)*(.35+.8*t.r)*1.1;                 // \u0441\u0432\u0435\u0442\u043B\u0430\u044F \u043A\u0440\u043E\u043C\u043A\u0430 \u0441\u0432\u0435\u0440\u0445\u0443
  c*=mix(vec3(1.),vec3(.055,.125,.165),uNoch); c+=t.g*vec3(.55,.24,.08)*uTeplo*smoothstep(.55,.0,gl)*.35; c+=vec3(.25,.12,.06)*uRassvet*.2;
  float F=.03+.6*pow(1.-saturate(dot(-rw,n)),5.); c=mix(c,nebo(vec3(reflect(rw,n).x,abs(reflect(rw,n).y),reflect(rw,n).z),4.),F*.6);
  if(vW.y<YV) c*=mix(vec3(1.),max(svetNaGlubine(vW.y)*1.1,vec3(.55,.85,.90)*uNoch*uSvet),smoothstep(YV,YV-.5,vW.y));
  c+=smoothstep(.03,.0,abs(vW.y-YV))*(1.-uOskolok)*vec3(.12,.30,.31)*mix(1.,.05,uNoch);
  cvet=vec4(vyvod(voda(c,vW)),1.);
}
`;var Qu=`// \u043B\u0451\u0434 \u0441\u043D\u0438\u0437\u0443: \u043F\u0440\u043E\u0441\u0432\u0435\u0442 \u043D\u0435\u0431\u0430, \u0442\u0451\u043C\u043D\u044B\u0435 \u0437\u0430\u043D\u0430\u0432\u0435\u0441\u0438 \u0442\u0440\u0435\u0449\u0438\u043D, \u043E\u043A\u043D\u043E \u0421\u043D\u0435\u043B\u043B\u0438\u0443\u0441\u0430
in vec3 vP,vRo,vW,vN; in vec2 vU; uniform sampler2D tTorec; out vec4 cvet;
void main(){
  vec3 rd=normalize(vP-vRo); float dist=length(vP-vRo); vec2 dx=dFdx(vP.xz),dy=dFdy(vP.xz);
  float vol=sin(vP.x*2.1+sin(vP.z*1.3)*1.6)*cos(vP.z*1.7+vP.x*.6), j=shum(gl_FragCoord.xy), far=smoothstep(6.,15.,dist);
  float T=1.; vec3 c=vec3(0.); float N=max(8.,uShagi*.7), iy=1./max(rd.y,.3); vec2 sh=rd.xz*iy*(H/N)*.9; float ls=dot(sh,sh),lx=dot(dx,dx),ly=dot(dy,dy); if(lx>ly){ if(ls>lx)dx=sh; } else if(ls>ly)dy=sh;
  vec3 sv=mix(vec3(.26,.86,.86),vec3(.020,.055,.075),uNoch);
  vec2 wq=vec2(sin(vP.z*.31+1.7)+.5*sin(vP.z*.73+vP.x*.2),sin(vP.x*.27+.6)+.5*sin(vP.x*.67-vP.z*.23))*1.35;   // \u0440\u0438\u0441\u0443\u043D\u043E\u043A \u043D\u0435 \u043F\u043E\u0432\u0442\u043E\u0440\u044F\u0435\u0442\u0441\u044F \u043F\u043B\u0438\u0442\u043A\u043E\u0439
  for(float i=0.;i<N;i++){ float t=(i+j)/N, up=t*H; vec2 q=vP.xz+rd.xz*iy*up; float gl=H-up; float s=ledK(q+wq+vec2(.16,.30)*gl,dx,dy,far);
    float th=mix(.17,.80,pow(gl/H,.8)); float k=smoothstep(th,th+.34,s); float a=1.-exp(-k*6.*iy*H/N); c+=T*a*sv*vec3(.75,1.05,1.05)*exp(-gl*.9)*.85; T*=1.-a*.8; }
  float okno=smoothstep(.12,.80,rd.y); vec3 lum=mix(vec3(.010,.085,.10)*mix(1.,.06,uNoch),sv*.95,okno*okno);
  c=c*(.25+.75*okno)*mix(1.,2.6,uNoch)+T*lum*(1.+.16*vol)*mix(1.,.42,uNoch);
  float r=length(vP.xz-uProrub.xy); c+=sv*exp(-max(r-.9,0.)*2.4)*mix(.55,1.1,uNoch);                // \u0441\u0432\u0435\u0442, \u0437\u0430\u0442\u0451\u043A\u0448\u0438\u0439 \u0432 \u043B\u0451\u0434 \u043E\u0442 \u043F\u0440\u043E\u0440\u0443\u0431\u0438
  float kk=saturate(vU.y); if(kk>0.){ vec3 t=lin(texture(tTorec,vec2(vU.x*.52,.14*kk)).rgb); t=mix(t,vec3(dot(t,vec3(.3,.5,.2))),.2); c=mix(c,t*vec3(.26,.74,.79)*mix(1.,.10,uNoch),smoothstep(0.,.85,kk)*.85); }
  cvet=vec4(vyvod(mix(voda(c*uSvet,vW),vnutriVody(normalize(vW-cameraPosition),YV-cameraPosition.y),smoothstep(6.,15.,dist))),1.);
}
`;var ju=`// \u0432\u0441\u0451, \u0447\u0442\u043E \u0434\u0430\u043B\u044C\u0448\u0435 \u043B\u044C\u0434\u0430: \u043D\u0435\u0431\u043E \u043D\u0430\u0434 \u0432\u043E\u0434\u043E\u0439, \u0442\u043E\u043B\u0449\u0430 \u043F\u043E\u0434 \u0432\u043E\u0434\u043E\u0439
in vec3 vP,vRo,vW,vN; out vec4 cvet;
void main(){
  vec3 d=normalize(vW-cameraPosition); vec3 c; float cy=cameraPosition.y;
  if(cy>YV){ if(d.y>-.05) c=nebo(d,0.); else c=vnutriVody(d,0.); }
  else if(d.y<.02) c=vnutriVody(d,YV-cy);
  else { float t=(YV-cy)/d.y; vec3 w=cameraPosition+d*t; float rm=length(w.xz-uProrub.xy);
    vec2 r=vec2(sin(w.x*7.+uT*1.7+sin(w.z*5.)),cos(w.z*8.-uT*1.4+sin(w.x*4.)))*.05*min(t,1.5)/(1.+t*.7);
    float et=mix(1.05,1.33,saturate((YV-cy)*.25)); r*=mix(1.,.35,uNoch);
    vec3 n=normalize(vec3(d.x*et+r.x,sqrt(max(1.-dot(d.xz,d.xz)*et*et,.02)),d.z*et+r.y));
    vec3 s=nebo(n,uNoch>.5?0.:3.); s=mix(s*.45+vec3(.17,.48,.48)*(1.-.45*smoothstep(.3,1.9,rm)),s,uNoch); c=voda(s,w); c*=mix(1.,1.-smoothstep(1.7,3.,rm),uNoch); c=mix(c,vnutriVody(d,YV-cy),smoothstep(4.,9.,rm)); }
  cvet=vec4(vyvod(c),1.);
}
`;var td=`// \u0433\u043B\u0430\u0434\u044C \u0432 \u043F\u0440\u043E\u0440\u0443\u0431\u0438: \u043B\u043E\u043C\u0430\u043D\u043E\u0435 \u043E\u0442\u0440\u0430\u0436\u0435\u043D\u0438\u0435 \u043D\u0435\u0431\u0430 \u0438 \u043B\u0435\u0434\u044F\u043D\u043E\u0439 \u0441\u0442\u0435\u043D\u044B, \u043F\u043E\u0434 \u043D\u0438\u043C \u0441\u0432\u0435\u0442 \u0443\u0445\u043E\u0434\u0438\u0442 \u0432 \u0433\u043B\u0443\u0431\u0438\u043D\u0443
in vec3 vP,vRo,vW,vN; out vec4 cvet; uniform sampler2D tTorec;
float sh(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float volna(vec2 p){float a=uT*.55; p+=.22*vec2(sh(p*1.6+a),sh(p*1.6+9.-a)); return sh(p*2.7+vec2(a,-a*.6))*.55+sh(p*mat2(.8,.6,-.6,.8)*6.1-vec2(a*1.3,a))*.27+sh(p*13.+vec2(-a,a*2.))*.09;}
void main(){
  if(cameraPosition.y<YV)discard;
  vec3 r=normalize(vW-cameraPosition); vec2 p=vW.xz; const float e=.02;
  float h0=volna(p); vec2 n=vec2(volna(p+vec2(e,0))-h0,volna(p+vec2(0,e))-h0)/e*.06;
  vec3 N=normalize(vec3(-n.x,1.,-n.y)); float F=.02+.98*pow(1.-saturate(dot(-r,N)),5.); vec3 q=reflect(r,N); q.y=abs(q.y)+.06;
  vec2 o=p-uProrub.xy, d=normalize(q.xz+1e-4); float b=dot(o,d), l=-b+sqrt(max(b*b-dot(o,o)+5.3,.01)), vys=l*q.y/max(length(q.xz),1e-3);
  float a=atan(o.x+d.x*l,o.y+d.y*l); vec3 led=lin(textureLod(tTorec,vec2(a*.48,saturate(vys*.9)),4.4).rgb)*mix(1.25,.25,uNoch);
  vec3 c=mix(led,nebo(q,4.)*1.15,smoothstep(.35,1.6,vys));
  float rr=length(o); vec3 gz=vec3(.012,.115,.125)*smoothstep(.2,2.3,rr)*(.55+1.1*saturate(h0*1.5-.2))*mix(1.,.10,uNoch);
  float al=saturate(F*2.3+.10+.05*smoothstep(.01,.09,length(n)));
  cvet=vec4(vyvod(c*al+gz*(1.-al)),max(al,.62*smoothstep(.2,2.3,rr)));
}
`;var ed=`// \u0441\u0432\u0435\u0442 \u0438\u0437 \u043F\u0440\u043E\u0440\u0443\u0431\u0438: \u0432\u043B\u043E\u0436\u0435\u043D\u043D\u044B\u0435 \u043A\u043E\u043D\u0443\u0441\u044B, \u0433\u0430\u0441\u043D\u0443\u0442 \u0441 \u0433\u043B\u0443\u0431\u0438\u043D\u043E\u0439
in vec3 vP,vRo,vW,vN; in vec2 vU; out vec4 cvet; uniform float uFz;
void main(){
  vec3 v=vW-cameraPosition; float L=length(v); v/=L; float a=vU.x*6.2832;
  float s=.5+.5*sin(a*5.+uFz*3.+sin(a*3.-uT*.23+uFz)*1.7+uT*.11); s*=.55+.45*sin(a*11.-uT*.31+uFz*5.);
  s=smoothstep(.0,1.,s);
  float f=pow(abs(dot(normalize(vN),v)),1.4)*exp(vW.y*.30)*smoothstep(.2,1.6,L)*exp(-L*.10)*smoothstep(0.,.16,vU.y);
  cvet=vec4(vec3(.26,.60,.60)*s*f*uSvet*mix(.30,.03,uNoch),1.);
}
`;var Rc=`out vec3 vP,vRo,vW,vN; out vec2 vU; in vec2 aU; uniform float uT,uIzg,uMah;
void main(){
  vec3 p=position,n=normal; float u=aU.x, k=u*u*.17+.012, f=u*4.6-uT*2.7;
  float dz=k*sin(f), sl=(k*4.6*cos(f)+.34*u*sin(f))/1.7;
  p.z+=dz*1.0; p.y+=.014*sin(u*3.2-uT*1.3); n=normalize(vec3(n.x-n.z*sl,n.y,n.z));
  float b=uIzg*(u-.38); float c=cos(b),s=sin(b); p.xz=mat2(c,s,-s,c)*p.xz; n.xz=mat2(c,s,-s,c)*n.xz;
  vec2 q=aU; vec2 o=vec2(.345,.60); vec2 e=(vec2(q.x,1.-q.y)-o)*vec2(3.,1.); float m=smoothstep(.62,.12,length(e-vec2(.12,.12))); float w=uMah*m; e=mat2(cos(w),sin(w),-sin(w),cos(w))*e; e=e/vec2(3.,1.)+o; vU=vec2(e.x,1.-e.y);
  vP=p; vec4 h=modelMatrix*vec4(p,1.); vW=h.xyz; vRo=vec3(0.); vN=normalize(mat3(modelMatrix)*n); gl_Position=projectionMatrix*viewMatrix*h;
}
`;var Cc=`in vec3 vP,vRo,vW,vN; in vec2 vU; out vec4 cvet; uniform sampler2D tNerpa; uniform float uKarta;
void main(){
  vec4 t=texture(tNerpa,vU); float a=uKarta>.5?t.a:1.; if(a<.01)discard;
  vec3 c=lin(t.rgb), n=normalize(vN), v=normalize(vW-cameraPosition); if(dot(n,v)>0.)n.z=-n.z;
  if(uKarta>.5)n=normalize(vec3(0.,.35,.9));
  vec2 k=vW.xz*.55+vec2(uT*.035,-uT*.025); float ka=textureLod(tLed,k,3.).r*textureLod(tLed,k.yx*1.3-uT*.03,3.).r;
  float top=saturate(n.y*.6+.45); vec3 Lp=normalize(vec3(uProrub.x,-.4,uProrub.y)-vW);
  float ko=pow(1.-saturate(abs(dot(n,v))),2.6)*saturate(dot(n,Lp)*.6+.55)*smoothstep(-.25,.55,n.y);
  vec3 L=vec3(.42,.78,.80)*(.16+1.75*top*top)+vec3(.55,1.,1.)*ka*9.*saturate(n.y+.15)+vec3(.35,.95,.95)*max(dot(n,Lp),0.)*.7;
  c=c*L*svetNaGlubine(vW.y*.5)*1.7+vec3(.16,.55,.56)*ko*.8*uSvet; c+=lin(t.rgb)*fonar(vW)*.6;
  cvet=vec4(vyvod(voda(c,vW)),a);
}
`;var Pc=`out vec3 vP,vRo,vW,vN; out vec2 vU; in vec2 aU; uniform sampler2D tGl; uniform float uRel; uniform vec4 uFo;
void main(){ vU=aU; float g=textureLod(tGl,aU,0.).r; vec2 e=vec2(.012,0.); float gx=textureLod(tGl,aU+e,0.).r-textureLod(tGl,aU-e,0.).r, gy=textureLod(tGl,aU+e.yx,0.).r-textureLod(tGl,aU-e.yx,0.).r;
  vec3 p=position+normal*(g-.5)*uRel; float hy=smoothstep(.12,1.,aU.y); p.y*=1.+uFo.x*hy*sin(aU.x*uFo.w+uFo.z); p.x=p.x*(1.+uFo.y*hy)+uFo.x*.35*hy*hy; vP=p; vec3 n=normalize(normal*.35-vec3(gx*3.,gy*3.,0.)*step(.5,abs(normal.z))-vec3(gx*3.,0.,-gy*3.)*step(.5,abs(normal.y)));
  vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; vRo=vec3(0.); vN=normalize(mat3(modelMatrix)*n); gl_Position=projectionMatrix*viewMatrix*w; }
`;var Ic=`in vec3 vP,vRo,vW,vN; in vec2 vU; out vec4 cvet; uniform sampler2D tF; uniform float uDno; uniform vec3 uOtt;
void main(){
  vec2 u=uDno>.5?1.-abs(fract(vU*vec2(1.,1.)*.5)*2.-1.):vU; vec4 t=texture(tF,u); float a=uDno>.5?1.:t.a; if(a<.01)discard;
  vec3 v=normalize(vW-cameraPosition), n=normalize(vN); vec2 k=vW.xz*.5+vec2(uT*.03,-uT*.02); float ka=textureLod(tLed,k,3.5).r*textureLod(tLed,k.yx*1.2-uT*.025,3.5).r;
  vec3 b=lin(t.rgb); if(uDno<.5){ float y=dot(b,vec3(.25,.6,.15)); b=mix(vec3(y)*vec3(.80,.98,.62),b,.42)*uOtt; } 
  if(uDno>.5){ float r=length(vW-cameraPosition), bl=smoothstep(7.,1.5,r); vec2 q=mat2(.8,.6,-.6,.8)*vU; vec3 w=vec3(.25,.6,.15); float d1=dot(lin(texture(tF,1.-abs(fract(q*1.9)*2.-1.)).rgb),w), d2=dot(lin(texture(tF,1.-abs(fract(q.yx*4.3+.3)*2.-1.)).rgb),w), d3=dot(lin(texture(tF,1.-abs(fract(q*10.7+.6)*2.-1.)).rgb),w), m0=dot(lin(textureLod(tF,vec2(.5),9.).rgb),w); b*=mix(1.,clamp(.12+.34*d1/m0+.30*d2/m0+.24*d3/m0,.22,2.4),bl)*mix(1.,.42,smoothstep(3.6,1.5,r)); }
  vec3 c=b*(svetNaGlubine(vW.y)*(1.7+2.4*saturate(n.y))*(1.+ka*14.)*vec3(.5,1.,1.));
  c+=b*vec3(1.1,1.02,.86)*fonar(vW)*(.35+1.1*saturate(dot(n,-v)));
  c=voda(c,vW); if(uDno>.5){ vec2 e=abs(vP.xz)/vec2(11.,8.); float m=smoothstep(.55,1.,max(e.x,e.y)); c=mix(c,vnutriVody(v,YV-cameraPosition.y),m); }
  cvet=vec4(vyvod(c),a);
}
`;var nd=`in vec3 vP,vRo,vW,vN; in vec2 vU; out vec4 cvet; uniform sampler2D tF; uniform float uTeplo,uBez;
void main(){ vec4 t=texture(tF,vU); t.a*=max(uBez,smoothstep(2.2,4.4,abs(vW.z-cameraPosition.z))); if(t.a<.01)discard; vec3 c=lin(t.rgb)*mix(.6,1.25,uTeplo); float L=length(vW-cameraPosition);
  float f=1.-exp(-L*.004); c=mix(c,nebo(normalize(vec3(vW.x-cameraPosition.x,.3,vW.z-cameraPosition.z)),4.),f); cvet=vec4(vyvod(c),t.a); }
`;var id={x:[.0404,.0535,.0667,.0798,.093,.1061,.1193,.1324,.1456,.1587,.1719,.185,.1982,.2113,.2245,.2376,.2508,.2639,.2771,.2902,.3033,.3165,.3296,.3428,.3559,.3691,.3822,.3954,.4085,.4217,.4348,.448,.4611,.4743,.4874,.5006,.5137,.5269,.54,.5532,.5663,.5795,.5926,.6058,.6189,.6321,.6452,.6584,.6715,.6847,.6978,.711,.7241,.7373,.7504,.7636,.7767,.7899,.803,.8162,.8293,.8425,.8556,.8688,.8819,.8951,.9082,.9214,.9345,.9477,.9608,.974],t:[.3962,.3674,.3425,.3133,.2645,.2239,.1946,.1741,.1598,.1503,.1448,.1429,.1453,.1502,.1577,.1666,.1768,.1836,.1848,.1811,.1748,.1667,.1584,.1508,.144,.1381,.1323,.1284,.1269,.1256,.126,.1273,.1298,.1336,.1394,.1458,.1542,.1624,.1735,.1853,.1974,.2105,.2245,.2396,.2542,.269,.2833,.2971,.3105,.323,.3368,.3511,.3675,.3823,.395,.4043,.4074,.4039,.4005,.397,.3863,.3701,.3514,.3357,.3248,.3182,.3158,.3175,.3348,.4567,.5279,.5876],b:[.4618,.492,.5151,.5329,.5493,.5683,.5893,.6103,.6347,.661,.6876,.7156,.7414,.7646,.7863,.8055,.8232,.8397,.8538,.8651,.8749,.8846,.8941,.9017,.9081,.9138,.9187,.9227,.9255,.9267,.9285,.9285,.9274,.9248,.922,.9181,.9127,.9062,.8979,.8905,.8821,.8708,.8587,.8462,.8327,.8171,.8003,.7819,.7621,.7411,.7201,.6986,.6771,.6561,.6354,.6173,.6046,.5951,.5907,.594,.6037,.6145,.6243,.6329,.6398,.6459,.651,.6542,.6552,.6522,.6417,.6193]};var Oc={};bd(Oc,{H:()=>Cs,PX:()=>Ki,PZ:()=>Ji,YV:()=>od,geo:()=>ci,kartaTreshchin:()=>Fc,kletki:()=>Wo,kontur:()=>En,konus:()=>Nc,led:()=>Dc,setka:()=>Ps,telo:()=>Uc});var Cs=.9,od=-.085,Ki=0,Ji=-3.4,sd=7,un=()=>(sd=sd*16807%2147483647)/2147483647,bi=(i,t,e)=>{let n=Math.sin(i*127.1+t*311.7+e*74.7)*43758.5453;return n-Math.floor(n)},ld=(i,t)=>.17+.13*Math.sin(i*3.1+1.3)*Math.cos(t*2.7+.4)+.05*Math.sin(i*8.3+t*6.1),cd=(i,t)=>.13+.07*Math.sin(i*2.3+.7)*Math.cos(t*2.9)+.03*Math.sin(i*7+t*5),Zi=[[.13,.06]];for(let i=0;i<5;i++){let t=i/5*6.283+.3+un()*.45,e=.52+un()*.16;Zi.push([Math.cos(t)*e,Math.sin(t)*e])}for(let i=0;i<9;i++){let t=i/9*6.283+un()*.38,e=1+un()*.2;Zi.push([Math.cos(t)*e,Math.sin(t)*e])}var rd=Zi.length;for(let i=0;i<15;i++){let t=i/15*6.283+un()*.2,e=1.55+un()*.22;Zi.push([Math.cos(t)*e,Math.sin(t)*e])}function $v(i){let t=[[-4,-4],[4,-4],[4,4],[-4,4]].map(n=>({p:n,l:-1})),e=Zi[i];return Zi.forEach((n,s)=>{if(s===i)return;let r=n[0]-e[0],a=n[1]-e[1],o=r*(n[0]+e[0])/2+a*(n[1]+e[1])/2,l=h=>h[0]*r+h[1]*a-o,c=[];t.forEach((h,d)=>{let u=t[(d+1)%t.length],f=l(h.p),m=l(u.p),M=()=>{let g=f/(f-m);return[h.p[0]+(u.p[0]-h.p[0])*g,h.p[1]+(u.p[1]-h.p[1])*g]};f<=0?(c.push(h),m>0&&c.push({p:M(),l:s})):m<=0&&c.push({p:M(),l:h.l})}),t=c}),t}function Qv(i,t,e,n){let s=e>n;s&&([i,t]=[t,i]);let r=Math.min(e,n),a=Math.max(e,n),o=Math.hypot(t[0]-i[0],t[1]-i[1]),l=Math.max(2,Math.round(o/.075)),c=-(t[1]-i[1])/o,h=(t[0]-i[0])/o,d=[];for(let u=0;u<=l;u++){let f=u/l,m=Math.min(1,Math.min(f,1-f)*5),M=((bi(r,a,Math.floor(f*3.99))-.5)*.1+(bi(r,a,u+9)-.5)*.055)*Math.min(o,.8)*m;d.push([i[0]+(t[0]-i[0])*f+c*M,i[1]+(t[1]-i[1])*f+h*M])}return s?d.reverse():d}var Wo=[],Ho=[];for(let i=0;i<rd;i++){let t=$v(i),e=[];t.forEach((n,s)=>{let r=t[(s+1)%t.length],a=Qv(n.p,r.p,i,n.l);n.l>=rd&&Ho.push(a),e.push(...a.slice(0,-1))}),Wo.push({c:Zi[i],pts:e})}var En=[];{let i=Ho.shift(),t=i[0];for(;;){En.push(...i.slice(0,-1));let e=i[i.length-1];if(Math.hypot(e[0]-t[0],e[1]-t[1])<1e-4)break;let n=Ho.findIndex(s=>Math.hypot(s[0][0]-e[0],s[0][1]-e[1])<1e-4);if(n<0)break;i=Ho.splice(n,1)[0]}}var ci=(i,t,e,n)=>{let s=new rn;return s.setAttribute("position",new Ye(new Float32Array(i),3)),s.setAttribute("normal",new Ye(new Float32Array(t),3)),s.setAttribute("aU",new Ye(new Float32Array(e),2)),s.setIndex(n),s};function Lc(i,t,e,n){let s=new mr(i),r=s.attributes.position,a=[],o=[],l=[],c=[];for(let d=0;d<r.count;d++)a.push(Ki+r.getX(d),t,Ji-r.getY(d)),o.push(0,e?1:-1,0),l.push(n?r.getX(d)*.8:0,n?.06+.05*Math.sin(r.getY(d)*9):0);let h=s.index.array;for(let d=0;d<h.length;d+=3)e?c.push(h[d],h[d+1],h[d+2]):c.push(h[d],h[d+2],h[d+1]);return ci(a,o,l,c)}function ad(i,t,e,n,s=()=>0,r=0){let a=i.length,o=[],l=[],c=[],h=[],d=r;for(let f=0;f<=a;f++){let m=i[f%a],M=i[(f+1)%a],g=i[(f-1+a)%a],p=M[1]-g[1],S=-(M[0]-g[0]),A=Math.hypot(p,S)||1;p/=A,S/=A;for(let b=0;b<=t;b++){let I=b/t,E=-(Cs-s(m[0],m[1]))*(b===0?0:b===1?.025:I),v=f%a,T=b===0||b===t?0:((bi(v,b,1)-.5)*.55+(bi(v>>1,b>>1,2)-.5)*.9+(bi(v>>2,b>>2,3)-.3)*1.1)*e;T=n?-Math.abs(T)*.6:T,b===1&&(T=n?-.018:.02+.02*bi(v,1,5)),o.push(Ki+m[0]+p*T,E,Ji-m[1]-S*T);let z=n?1:-1;l.push(p*z,0,-S*z),c.push(d,1+E/Cs)}d+=Math.hypot(M[0]-m[0],M[1]-m[1])}let u=t+1;for(let f=0;f<a;f++)for(let m=0;m<t;m++){let M=f*u+m,g=M+u;h.push(M,M+1,g,g,M+1,g+1)}return ci(o,l,c,h)}function jv(i,t){let e=i.length,n=[0,.45,.8,.92,1],s=[.7,.72,.8,.915,1],r=[],a=[],o=[],l=[];n.forEach((c,h)=>i.forEach(d=>{r.push(Ki+t[0]+(d[0]-t[0])*c,0,Ji-t[1]-(d[1]-t[1])*c),a.push(0,1,0),o.push(0,s[h])}));for(let c=0;c<n.length-1;c++)for(let h=0;h<e;h++){let d=c*e+h,u=c*e+(h+1)%e;l.push(d,d+e,u,u,d+e,u+e)}return ci(r,a,o,l)}function tx(i,t){let e=i.length,n=[0,.4,.75,1],s=[],r=[],a=[],o=[];n.forEach((l,c)=>i.forEach((h,d)=>{let u=t[0]+(h[0]-t[0])*l,f=t[1]+(h[1]-t[1])*l;s.push(Ki+u,-Cs+ld(u,f)-(l<1?.05*bi(c?d>>2:0,c,8):0),Ji-f),r.push(0,-1,0),a.push((u-t[0])*.9,.5+(f-t[1])*.42)}));for(let l=0;l<3;l++)for(let c=0;c<e;c++){let h=l*e+c,d=l*e+(c+1)%e;o.push(h,h+e,d,d,h+e,d+e)}return ci(s,r,a,o)}var hd=En.map(i=>{let t=Math.hypot(i[0],i[1]),e=Math.atan2(i[1],i[0]),n=.42+.1*Math.sin(5*e+1)+.05*Math.sin(11*e);return[i[0]*(1+n/t),i[1]*(1+n/t)]});function ex(){let i=En.length,t=6,e=[],n=[],s=[],r=[],a=0;for(let o=0;o<=i;o++){let l=En[o%i],c=En[(o+1)%i],h=hd[o%i],d=cd(l[0],l[1]);for(let u=0;u<=t;u++){let f=u/t;e.push(Ki+l[0]+(h[0]-l[0])*f,-Cs+d*(1-Math.sin(f*Math.PI/2))+.03*(bi(o%i>>1,u,6)-.5)*Math.sin(f*Math.PI),Ji-l[1]-(h[1]-l[1])*f),n.push(0,-1,0),s.push(a,1-f)}a+=Math.hypot(c[0]-l[0],c[1]-l[1])}for(let o=0;o<i;o++)for(let l=0;l<t;l++){let c=o*(t+1)+l,h=c+t+1;r.push(c,h,c+1,h,h+1,c+1)}return ci(e,n,s,r)}var nx=i=>new Gi(i.map(t=>({x:t[0],y:t[1]})));function Dc(){let i=t=>{let e=new Gi([[-75,-34],[75,-34],[75,190],[-75,190]].map(([n,s])=>({x:n,y:s})));return e.holes.push(new ki([...t].reverse().map(n=>({x:n[0],y:n[1]})))),e};return{kontur:En,verh:Lc(i(En),0,!0),niz:Lc(i(hd),-Cs,!1),kolco:ex(),stena:ad(En,18,.075,!1,cd),glad:Lc(nx(En),od,!0),oskolki:Wo.map((t,e)=>({c:[Ki+t.c[0],Ji-t.c[1]],verh:jv(t.pts,t.c),bok:ad(t.pts,12,.13,!0,ld,e*1.37),dno:tx(t.pts,t.c)}))}}function Nc(i,t,e,n=96){let s=[],r=[],a=[],o=[];for(let l=0;l<=n;l++){let c=l/n*6.28318,h=Math.cos(c),d=Math.sin(c);for(let u=0;u<=8;u++){let f=u/8,m=i+(t-i)*f;s.push(h*m+f*.9,-f*e,d*m),r.push(h,0,d),a.push(l/n,f)}}for(let l=0;l<n;l++)for(let c=0;c<8;c++){let h=l*9+c;o.push(h,h+1,h+9,h+9,h+1,h+10)}return ci(s,r,a,o)}function Ps(i,t,e,n,s){let r=[],a=[],o=[],l=[];for(let c=0;c<=n;c++)for(let h=0;h<=e;h++){let d=h/e,u=c/n;s?r.push((d-.5)*i,0,(.5-u)*t):r.push((d-.5)*i,u*t,0),a.push(...s?[0,1,0]:[0,0,1]),o.push(d,u)}for(let c=0;c<n;c++)for(let h=0;h<e;h++){let d=c*(e+1)+h,u=d+e+1;l.push(d,d+1,u,u,d+1,u+1)}return ci(r,a,o,l)}function Uc(i,t=1.7){let e=i.x.length,n=28,s=[],r=[],a=[],o=[],l=t/3;for(let c=0;c<e;c++){let h=(i.t[c]+i.b[c])/2,d=(i.b[c]-i.t[c])/2,u=i.x[c],f=Math.min(1,c/5),m=u>.74?Math.max(.22,.86-(u-.74)*5):.86;for(let M=0;M<=n;M++){let g=M/n*6.28318,p=Math.sin(g),S=Math.cos(g),A=h-p*d*.975;s.push((u-.5)*t,(.5-A)*l,S*d*m*l*(c===0?.3:1)),r.push(-(1-f)*.9,p,S*m+.001),a.push(u,1-A)}}for(let c=0;c<e-1;c++)for(let h=0;h<n;h++){let d=c*(n+1)+h,u=d+n+1;o.push(d,u,d+1,u,u+1,d+1)}return ci(s,r,a,o)}function Fc(i,t){let e=document.createElement("canvas");e.width=e.height=i;let n=e.getContext("2d"),s=i/t,r=c=>i/2+c[0]*s,a=c=>i/2-c[1]*s;n.fillStyle="#000",n.fillRect(0,0,i,i),n.lineJoin=n.lineCap="round";let o=(c,h,d)=>{n.lineWidth=h,n.strokeStyle=`rgba(255,255,255,${d})`,n.beginPath(),c.forEach((u,f)=>f?n.lineTo(r(u),a(u)):n.moveTo(r(u),a(u))),n.stroke()};for(let c of Wo){let h=[...c.pts,c.pts[0]];o(h,i/480,.18)}let l=(c,h,d,u,f)=>{let m=[c],M=c,g=Math.round(d/.07);for(let S=0;S<g;S++)h+=(un()-.5)*.42,M=[M[0]+Math.cos(h)*.07,M[1]+Math.sin(h)*.07],m.push(M),f<2&&un()<.13&&l(M,h+(un()<.5?-1:1)*(.45+un()*.5),d*(.3+un()*.35),u*.6,f+1);n.fillStyle="rgba(255,255,255,.12)",n.beginPath(),m.forEach((S,A)=>A?n.lineTo(r(S),a(S)):n.moveTo(r(S),a(S)));let p=.1+un()*.16;[...m].reverse().forEach((S,A)=>{let b=Math.sin(A/m.length*3.14)*p;n.lineTo(r([S[0]+b,0]),a([0,S[1]+b]))}),n.fill(),m.forEach((S,A)=>{A&&o([m[A-1],S],Math.max(.8,u*(1-A/m.length*.8)),.95-.45*A/m.length)})};for(let c=0;c<17;c++){let h=En[Math.floor(c/17*En.length)],d=Math.atan2(h[1],h[0]);l(h,d+(un()-.5)*.5,.7+un()*1.5,i/250,0)}return e}var ud="rDl/9rLcYh5H9A/aKqE6hPJx5KEpuhPvv2XgNKwe+i2i8jkLqPecMUqnfFfuFMCo2k4SdkTTNhKe9mKTHe2adAbkZCVQC6nnnGaJs/xr4E8Trz8DZt5WPIonnILVQ453YcV/3VMfbuS8GswyktY4gBjF4rSYYOFtUoUy371YMNWLvJnQc8WCVSe9PxpckQvGl1uM9cZ6mRrT+ApSxA+n2QNHmCyzyH8PXYr8ZwJ06VmbP2woB70dp+ol0EkMgLVFWxcz7hw8+hLM5Hel0DS1du4tth5JMOyxW3k+tG/jWCjtrhP7Y0Pwld0nQL6jTa4N+Yum7FP7i0DAArJupuYa+HzKS6WJuZdtM5EE7lEh5EMY1WzMiKULcSvNoeodlT25iGvNeJIENalPsnbkH9EswmUcM82AaC3bd5Vc/YspZ6LiDGvXXgJJ3K9fR7hwhp5kqIBRBv1h4ka8jwViM/120BhROiLmudRtFtAKVZWD8ER63rhKFqTLEU3tNhZD2b42jrP9K3rpwSF+9yvZEvLMCfg33Zo7tILVGPZN2IisDF/zldylWkiGLPp+ofQ0YAiXrFUCkuc6tYdloc+6cZgEUSBBmhSrOFqcDMqijjxdLEy4ixa/WRAnmGs5fb4kyECjK70HgcYY65tZOMkbuXPixib9Z9h2Xe8i4AcshPRbxvBi04NSxPWK30JoHXbDrJR44iVt7XvP8VWu3qMQcFTbfedLcP0pZrIHwZBoStioQBOHOJ29KgqZSMJ7r0wSJ6p7Crsx2mwIKXWt6FX9B9sbxlqgR6suk0PBAipc7Jj3A5BkGbA6lNF2P+Ai6gOIKFfubNMZRIP3sG44+l/T6Io44Jxz8xySpk7QFDO6iEpo7z0C/MsN4WkcefyKy0c0sie+N9Wf5E0R9alQfbOb93fOk7JR7KTHVhrdkg6kPppnykooWK5F6GG1+n+W1iKjLn+qjWY2hVCy6qA3aLUXgGbSUO6FC1y+iDFjDMcuXD0YvQYufQ5iNdd6LVPLJHUDuhn8jMwCgDLGID5lAUZv6MBU0iG23ZokyApa0yDmld2mFHWaIMl6Jeuf2Y78cNKs42ZK+pi95YwDoLzrhbbz2lR9qRPtZdScEIrlob/2rg2UFPVJdhBc+X9CkLtMdwZYPv22Rmj4QrBuFj64H0cOlSp/pdI6biWvSP1eFjlmSZEv50BvN7lR83JNyilXgjZf33Izn+a/PKtm3hn2L6zxySqJCtgwogLbVcmBXqTteVTyxx5fEfBSeM4hcpvhCasezl7A3qIfiSvesAt16xrVjETIsVoYitcDLsFxpF+HHm2d5V99v+eElSnzBuQ1jNq2AUGMs9uHxA3gk0Gz0IH7bKQFk016/gmnPWKR0UiYuSb+BIAp8m1QnPGGPQffw0G3Ts8cqk8UXjm8oU9zwBJiLp9s504snjymYS7wE1Asvj1+8SkVtlzOb8Eb+jKqCFRzoGXcl7w3y3gVsNBVmRLrggE2kvEndM/+ah2I0CapRcr+GtB5BWf4HryFx3hjktwRV7DSjD/pL5fkVbWFavDB4BU/xU4MqiPgRmIh/ns1Zaf6d7tE2Z2zD0narz/5a95+UZM5puvIf1blSQGj6R9HneYzaZ/GEYJLAXwm1hY7gCyv9CGOavxXkrrmjatN2sgmVtxoFYNYM4957gxbmAaQILQQwFogRJEMrm75Nc2vcsGGCPh1JmCx0vSgQ+lenstLkl194zvSfA01bwkuuRmImxCwLcn1BOjDJpw0d+O6Nl/kcvOH1LUq2ziXG4pXCvUmYM1LptXvkTYVbMeOuAT7bBDUuQGkHMCe9sZD3XVc9TzlTI6hO2+lUdVktswWUPDHoCxKC2ub/HbKYLfeQGuW4DezGjtSCHHBWaodMFF3Jt6hM1Bz70djJ1KDpe+VA75rfc8JXOC6HocTQ/eLK6iCQQSLrd47GVtGEOkofMWlFVF4jdv8gK4jRN3+hNTurIxBw/Eil8qI5LDQFWQjT84rqRz5tiN8Rvpo5qYBWHDbG2PS+1jCeuervYGhUQb7MdS78gJmLJbO7XmYBWdAE8BbCmiDsl0QMXEFlDrWe7A+65FUNWWL1hGXxyp915c99cCbeDUZnyiLCNgx8W+zkV2BRSScwBJJYg67MVPJo3A02Z3pGD7+p9RB+FvqvQz8hWMN4cSi7DGvWzq0TB/FqwlRKLfha89S9kJnlhXQPSPsDK1t6li06KI9h9mtJ+WS+R95Ss+7bSSSvH+rKmyfVxfYmUF6A0xwzAaN3XD+XjF1kO4OS5MBuHKnH8VLieNoxJjfOcmJedMk+m0Y73gLRVe5qC6TBoVO3QtRHY1I4zPFqm0ktP4fnOaA8hmiDYjpstNghKvxP9Yv4X7+YK4Bo0ocdlMWMGUNj1fFR5RcwoLSAmTc9lrE7DJn8cTWAbR+H0zn0FaJxWE/KE9lvULKIkkVPMoteWIYmFYJtTYlefUyhs/9puLDOrHhAaY21R6aMu+LE3Q5phR7s5w6c/mWYPSPOAykLd8QuqfSlS/ad5tn36L7Hr/lrYfLQOma179Z2rdgBI1N9ptwKYHzc7X9aq9CxE61I9aWRtEPh1ghP8oIt3fwZX5FkHL5CHvtVgL3vIAJcVebC0z5JGODEW0+kwwpoj67IwlT0UPAWRIuThXZexye8YFd/CBV4y3BreFuLVWVwBix68giWTirG7SQOiNPx5NB24E3br3dqU34GbDncPOB0nSrheUPmeqI3KSQXSvkZsxAAb+NdaXwZhCdge3OHkfTOQFPndeHw0dw4mKq8jLosybH7RuVBTDDj9NUg0UQVy7qHTa4ZiKuPG3HBOuxlQ4wrm/eN7YKRZHSThY8qGH7cYiq9m4R51/+LMcT0ogaawFfoFK1flnrciFlM6TD37OZYsiV/kt3zQxV9jiDSNFUhuqaGWT3J9h5NP7Ai94FoCPhXTC+QyiaCoWeQnZWpcON/ncO4TjOnUS05QH+I40X10dvE4DZL/GUtyV0whr+crwlRc2DTZ+6WwGzVmsrfLhSlhN51YqydM5Tu+4G2jzjTS/UQ6VoHfsPf8mSc01qO371K1WxA6NegEjXmGOnPQWR9FunB+JuGuiBohzpw0TZNcnyrQdO3RzxOiFpkbglfha+kyHzxo1Tqi1aPtSx7sIFrZfT7EO/HeIUrAjqK93HZBXYMr+POcmUKtE7kBL2aYIaQmWc6zZop4DirTT6Ypzwbq1egwMxdd6/9R2aDSyfXuYcOWSNczPFa/pAjFJ5mkuwfmrvElf5SGbzda9ZoQey5ZDCIlrIkwNZxBFNhAzJUwg150642JdHB4lh6HhT0EKHxKkQzPegToYmXtO6Dvgi5z6bJrR0pRfDCUzXMYjOKFZ0Mvd/FLj7Q5hy0KThP7Lde8MXo2DyGm+3ozm+kfgLcFH0gSRYBuavzJsXaqY1hb4Azk/chyzhfJq7H+9lRv2d2gCo1klwMNgd9CtcGXSPIJpG+HMnO8TkUB/XEWomteArnEa12pQ+E3U37t9Iym5UkPxkDsVBs1o25W6pFLl7GEu7YY4m6ayGYbOK670y/WLOLokN0o6qezH7gkXnoT18YQDUaC98X/K3VIEhkQrbqB16NZ/xbQP/hBCPU9yTNstv8j0PxZtSCMk7DkiZ1lADt+NZsedIZBWXxq9eyYsV0YnurBj8waIo0QKpwmP0KUHkwq9KIpDWqUrOKcM/BemnJ4Wh3nlmHvB6ottpfRSphnEbnjV9AsrwWAtyLAVU/7EjOHSPSAnchENr/zNMnbV1XAftf8xWMhtp6KN29YRgTuIVWC//QLrWTCT6uCjH5Tz0S8do/7gtoT/ckvKp2G5JlstW4rtxVR2Y44sR138Vz5QvaReZ6nXBlDwKVyCyyA2WwrHTBqaGMJdvAFlCj2MipNUOkiNQieVqJb1DgTQZv90NpiA0oPbKri1YvGrvOlD5ptq5Owaw4F3ztdWfbDTtdkFngk/KElzjxoqt0vYKunotXd6rc9MXtHwOzGGc73s++meE7BQ+ZAd7zyKlA4y7H4JGX/eFTCcRey+JRP0bitcp9RyZcfeqHD/vFHgxmlLqjMJB9Ag4XJ37UuEgtwRdjSu4S8+SeLrqS/mURuBf6XEKziKgbdamj8BQ3wJdu6FTBKjjNttFab9+KqRM323LPgBsHp6CvO1FijFtkOlMrBvIdQCpW9sxjxqrNHTLKKw4wo/iMxPEOftpG8eXf+Y5asmHWLklkQXsVNhlwR+sFfuYtOhMZs0oEtipCcQ4dtZjnvBA4ycPpVfYaQu3hQ+ZTP1nVLPwflkKnedyPCPPD63rRHQLzHy0NJ6JCPiROIFg03ww2Q2nk2G+efNZoyf2CVIwgr1p/8ZAg8DkUPZc3HwXogCKSCTeuUQpqvS3T3otkxT/oWDzTuIetkJ5Vua3KkYWWoz/O3XpSiI92hKDu5DgzhGZToxzBe8kOp0d0C+35T++1GqsjWTNhFgHZ5v511/CPNkumRFyXszrE9WgBcTznK7DIlSwAtSGtpZnzEKqeF2u7hsv1rKZYX2wcEGOYyV19DAb6QU07hTVkeIcQbUjd6kZiEWu1YUtp2omSGeNc98IaoHP8i2fYBj9T+grD/ojOnHIo109Fs35AMPrpwfNlliEoMhSlmyxSjfCg1oAieZNaerFJPwAP5TEgv/RPB5TNddHF49vweM0fASxbJtNvo7jRQ71345KMZVSF3/7Sa0M4kRy/78lnvl3Kajxyp0yz7gGe2KiUbnwGFSxEKTssov4nrk6WQtIqMiNO9wbhNkDZLKHdiVnuOZs1C5bvDfYbyS3ETp/Dc9eF9tqEUZh+BOUVu83j+B4Yzfkli9gfcslWw147cyX93Ee71XB7GEwoPgh0VC/pA+EIK3hnWkaivdQlNeoW+VEhrmYO+qwgCByQK/RG8EMJcmLB3K92EMAb8HhLKgcgyrWY6Iuc8tEtnpVN5kG2jv8WslAiwvtyqQyxGXyKI7GMPMIT82OLMDZpeUqhkturPpIo9FL9xad86tLkGZF3Fa0QQ+8hgeqINQQ4cVs8Ioqep8G9HNPJ3paAoIXRnQFrmmje+MddFkETYRjCfeg210wfu0fZJAqWoc10w//vXYElOjNSvSWafuOSaeDGkSvY85JvjKq17Y937HontG361MZ2SpfqMXsmv8zy7Z0ORLGmQ+6PKt45rvcH3ybOxij8jVofSRbNg54L2DqKbpX3xnuIY5hF4b/DZJrQi5fhDeTy0KJ9TcOQGqtFEqWIOxTjOZxXN0Ey0cOa0/ntm/RXom/F56v4M+7oNnDAHH/nwiUbqvU7EVonlbSGfnICdsh/3e8AJe2ft+PJtToXsKAsCRC0SiG/5UzsZ/IBFcj7Ecr2lH8AIdG8VQWlkKMNM16wjlTfQC6zSAyvn1PjKhwSaUSWuhrTs0WVbxwiD4A1Wn1Cp+0SWwhYvGFL/iNrn7GCa13PcdkIQ==";var Is=i=>document.querySelector(i),Ve=Is("#tel"),ix="+7 (___) ___-__-__",Bc=[4,5,6,9,10,11,13,14,16,17],Le="",fd=i=>i>=10?18:Bc[i],Jn=i=>{let t=[...ix];if([...Le].forEach((e,n)=>t[Bc[n]]=e),Ve.value=t.join(""),document.activeElement===Ve){let e=fd(i??Le.length);Ve.setSelectionRange(e,e)}Ve.removeAttribute("aria-invalid")},zc=i=>{let t=i.replace(/\D/g,"");return(/^\s*\+\s*7/.test(i)||t.length>10&&/^[78]/.test(t))&&(t=t.slice(1)),t.slice(0,10)},dd=i=>Bc.filter(t=>t<i).length;Ve.addEventListener("beforeinput",i=>{let t=Math.min(dd(Ve.selectionStart),Le.length),e=Math.min(dd(Ve.selectionEnd),Le.length),n=i.data??(i.dataTransfer&&i.dataTransfer.getData("text"))??"";if(i.cancelable){if(i.inputType.startsWith("delete"))return i.preventDefault(),t!==e?(Le=Le.slice(0,t)+Le.slice(e),Jn(t)):i.inputType.includes("Forward")?(Le=Le.slice(0,t)+Le.slice(t+1),Jn(t)):(Le=Le.slice(0,Math.max(0,t-1))+Le.slice(t),Jn(Math.max(0,t-1)));if(i.inputType.startsWith("insert")){if(!n&&i.inputType!=="insertText")return;i.preventDefault();let s=n.length>1?zc(n):n.replace(/\D/g,"");if(!s)return;if(s.length===10)return Le=s,Jn(10);if(!Le&&s.length===1&&/[78]/.test(s))return Jn(0);Le=(Le.slice(0,t)+s+Le.slice(e)).slice(0,10),Jn(Math.min(10,t+s.length))}}});Ve.addEventListener("input",()=>{Le=zc(Ve.value),Jn()});Ve.addEventListener("change",()=>{Ve.value.replace(/\D/g,"")!=="7"+Le&&(Le=zc(Ve.value),Jn())});Ve.addEventListener("focus",()=>setTimeout(()=>Jn()));Ve.addEventListener("pointerup",()=>{Ve.selectionStart===Ve.selectionEnd&&Ve.selectionStart>fd(Le.length)&&Jn()});Is("#imya").addEventListener("input",i=>i.target.removeAttribute("aria-invalid"));Is("#forma").addEventListener("submit",i=>{i.preventDefault();let t=Is("#imya"),e=Is("#otvet"),n=t.value.trim();if(!n)return t.setAttribute("aria-invalid","true"),e.textContent="\u041D\u0430\u043F\u0438\u0448\u0438\u0442\u0435, \u043A\u0430\u043A \u043A \u0432\u0430\u043C \u043E\u0431\u0440\u0430\u0449\u0430\u0442\u044C\u0441\u044F.",t.focus();if(Le.length<10)return Ve.setAttribute("aria-invalid","true"),e.textContent="\u0412 \u043D\u043E\u043C\u0435\u0440\u0435 \u043D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 \u0446\u0438\u0444\u0440.",Ve.focus();e.textContent=`${n}, \u044D\u0442\u043E \u043A\u043E\u043D\u0446\u0435\u043F\u0446\u0438\u044F \u0441\u0430\u0439\u0442\u0430. \u0417\u0430\u044F\u0432\u043A\u0430 \u043D\u0438\u043A\u0443\u0434\u0430 \u043D\u0435 \u0443\u0448\u043B\u0430, \u0438 \u0437\u0432\u043E\u043D\u0438\u0442\u044C \u043D\u0438\u043A\u0442\u043E \u043D\u0435 \u0431\u0443\u0434\u0435\u0442.`;let s=document.createElement("a");s.className="kn",s.href="https://maria177777773.github.io/previews/elkina-sajt-2212/#dialog",s.textContent="\u041E\u0431\u0441\u0443\u0434\u0438\u0442\u044C \u0441\u0432\u043E\u0439 \u0441\u0430\u0439\u0442 \u0441 \u041C\u0430\u0440\u0438\u0435\u0439",e.append(s),Is("#forma").classList.add("ushla"),e.focus({preventScroll:!0})});var pd=`precision highp float; precision highp sampler2D;
in vec2 e; out vec4 cvet;
uniform sampler2D tF,tG,tShum; uniform vec4 uR,uVsp,uTen; uniform vec2 uC,uM,uPar,uLu; uniform vec3 uEkr; uniform float uO,uOtk,uT,uAsp,uGlu,uVerh,uG;
float hs(vec2 p){return textureLod(tShum,(floor(p)+.5)/64.,0.).r;}
float sh(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
float kaust(vec2 p){float a=0.;vec2 q=p;for(int i=0;i<3;i++){q+=vec2(sin(q.y*1.7+uT*.6+float(i)),cos(q.x*1.5-uT*.5))*.55;a+=abs(sin(q.x+q.y*.4)*sin(q.y*1.1));}return pow(1.-a/3.,3.);}
void main(){
  vec2 l=(e-uR.xy)/uR.zw; float a=uO; vec2 ek=gl_FragCoord.xy/uEkr.xy;
#if REZH==2
  a*=smoothstep(1.,.985,max(abs(l.x),abs(l.y)))*smoothstep(uOtk,uOtk-.02,l.x*.5+.5);
#endif
  if(a<.004)discard;
  vec2 uv=uC+l*uM; vec3 c;
#if REZH==0
  // \u0442\u043E\u043B\u0449\u0430 \u0432\u043E\u0434\u044B \u043D\u0430 \u0441\u043F\u0443\u0441\u043A\u0435: \u043D\u0435 \u0447\u0451\u0440\u043D\u0430\u044F, \u0441\u0438\u043D\u0435\u0435\u0442 \u0441 \u0433\u043B\u0443\u0431\u0438\u043D\u043E\u0439, \u0440\u0443\u043A\u0430 \u0441\u0432\u0435\u0442\u0438\u0442
  float y=e.y, asp=uEkr.x/uEkr.y; vec3 v=mix(vec3(.03,.50,.60),vec3(.03,.27,.50),uGlu), n=mix(vec3(.01,.24,.36),vec3(.012,.085,.24),uGlu); c=mix(n,v,pow(y,1.25));
  float lu=sh(vec2((e.x+.25*(1.-y))*9.,uT*.12))*sh(vec2((e.x+.25*(1.-y))*23.+4.,uT*.2)); c+=vec3(.10,.42,.44)*lu*pow(y,1.6)*(1.-uGlu*.75)*1.2;
  float st=sh(vec2(e.x*70.,y*5.-uT*2.6)); c+=vec3(.05,.2,.26)*pow(st,7.)*2.;
  vec2 d=(e-uLu)*vec2(asp,1.); c+=vec3(.05,.24,.28)*exp(-dot(d,d)*7.)*(.5+.5*uGlu);
#else
  if(uG>.5){float g=texture(tG,uv).r; g=texture(tG,uv+uPar*(g-.35)).r; uv+=uPar*(g-.35);}
  uv=1.-abs(1.-abs(uv));
  c=texture(tF,uv).rgb; vec2 aa=vec2(uAsp,1.);
#endif
#if REZH==1
  float niz=smoothstep(.56,.30,uv.y); vec2 kp=vec2((uv.x-.5)/(.62-uv.y+.12)*1.5,1.4/(.62-uv.y+.10)); c+=c*kaust(kp*3.)*niz*.75;
  vec2 r=uv-vec2(.10,1.12); float an=atan(r.x,-r.y); float lu=sh(vec2(an*13.+2.,uT*.16))*.6+sh(vec2(an*31.,uT*.23+7.))*.4; c+=vec3(.16,.40,.36)*pow(lu,2.2)*exp(-length(r)*1.35)*1.5;
  c=mix(c,c*vec3(.25,.6,.8)+vec3(0.,.05,.09),uGlu);
#endif
#if REZH==2
  float mg=.5+.5*sin(uT*7.3)*sin(uT*4.1+1.)+.35*(sh(vec2(uT*9.,3.))-.5); vec2 q=(uv-vec2(.515,.385))*aa; c*=.93+.42*mg*exp(-dot(q,q)*13.)+.07*mg; float og=smoothstep(.62,.95,c.r)*step(abs(q.x),.06)*step(abs(q.y),.055); c+=vec3(.35,.14,.02)*og*mg;
#endif
#if REZH==3
  vec2 d=(e-uLu)*vec2(uEkr.x/uEkr.y,1.); float f=exp(-dot(d,d)*4.5); c*=(.50+1.0*f)*mix(1.,.34,smoothstep(.40,.72,uv.y)*(1.-.45*f)); c+=vec3(.02,.09,.11)*f; c+=c*kaust(vec2(uv.x*9.,2.2/(.62-min(uv.y,.5))))*smoothstep(.45,.2,uv.y)*.18; { float yr=dot(c,vec3(.3,.5,.2)); vec3 hp=texture(tF,uv).rgb-textureLod(tF,uv,4.5).rgb; c*=mix(vec3(1.),vec3(.80,.90,1.)*pow(.50/max(.50,yr),.72)*(1.-.45*smoothstep(.42,.12,uv.y)),uGlu); c=max(c*(1.+uGlu*3.2*dot(hp,vec3(.33))/max(.25,yr)),0.); }
#endif
#if REZH==4
  float so=sh(vec2(uv.x*7.-uT*.25,uv.y*16.)); c+=vec3(.95,.82,.70)*pow(so,3.)*smoothstep(.42,.16,uv.y)*.16;
#endif
#if REZH!=0
  { vec2 w=(uv-uVsp.xy)*aa; float t=uVsp.z, r=length(w); c+=vec3(.55,.9,.95)*uVsp.w*exp(-pow((r-t*.34)*20.,2.))*exp(-t*2.6)*.6; c*=1.+.55*uVsp.w*exp(-r*r*36.)*exp(-t*1.1)*smoothstep(0.,.2,t); }
#endif
#if REZH==4
  { vec2 a; float z=0.; if(uEkr.x>uEkr.y){ a=(ek-vec2(.20,.78))/vec2(.34,.24); z=max(z,.75*exp(-dot(a*a,a*a))); a=(ek-vec2(.17,.12))/vec2(.27,.20); z=max(z,.9*exp(-dot(a*a,a*a))); a=(ek-vec2(.81,.32))/vec2(.27,.34); z=max(z,exp(-dot(a*a,a*a))); }
    else { a=(ek-vec2(.5,.92))/vec2(1.3,.16); z=.8*exp(-dot(a*a,a*a)); a=(ek-vec2(.5,.26))/vec2(1.6,.47); z=max(z,1.12*exp(-dot(a*a,a*a))); }
    c=mix(c,c*vec3(.20,.21,.27)+vec3(.004,.010,.022),uEkr.z*z); }
#else
  vec2 te=(ek-uTen.xy)/uTen.zw; c*=mix(vec3(1.),vec3(.20,.32,.36),uEkr.z*exp(-dot(te*te,te*te)));
#endif
  c*=1.-.50*smoothstep(.84,1.,ek.y);
  cvet=vec4(c+(hs(gl_FragCoord.xy)-.5)/255.,a);
}
`;var md=`precision highp float; precision highp sampler2D;
in vec2 vU,vE; out vec4 cvet; uniform sampler2D tF; uniform vec3 uTon; uniform vec4 uVoda; uniform float uO,uOts,uYama,uT;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float sh(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float saturate_(float x){return clamp(x,0.,1.);}
float izl(float a,float n,float s){ a=a/6.28318*n; float i=floor(a), f=a-i; return mix(h2(vec2(mod(i,n),s)),h2(vec2(mod(i+1.,n),s)),f)-.5; }
float otv(vec2 q){ float an=atan(q.y,q.x)+3.14159; return length(q)-(.58+.22*izl(an,9.,1.)+.11*izl(an,23.,5.)+.035*izl(an,61.,8.)); }
void main(){
  if(uYama>.5){ vec2 q=vU*2.-1.; float r=length(q), v=otv(q); // v<0 \u0432\u043D\u0443\u0442\u0440\u0438 \u043F\u0440\u043E\u043B\u043E\u043C\u0430
    float m=sh(q*vec2(9.,13.))*.5+sh(q*vec2(24.,34.))*.3+sh(q*vec2(70.,90.))*.2;
    float vod=smoothstep(.010,-.010,v), st=vod*smoothstep(-.014,.014,otv(q+vec2(0.,.07+.09*sh(vec2(q.x*7.,3.)))));   // \u0434\u0430\u043B\u044C\u043D\u044F\u044F \u0441\u0442\u0435\u043D\u043A\u0430: \u0442\u043E\u043B\u0449\u0430 \u043B\u044C\u0434\u0430 \u043D\u0430\u0434 \u0432\u043E\u0434\u043E\u0439
    float ryab=sh(vec2(q.x*4.+uT*.25,q.y*30.-uT*.5))*.6+sh(vec2(q.x*11.-uT*.4,q.y*64.+uT*.7))*.4;
    vec3 voda=mix(vec3(.012,.130,.165),vec3(.045,.310,.350),smoothstep(.5,-.6,q.y)); voda+=vec3(.42,.50,.56)*smoothstep(.60,.86,ryab)*(.05+.12*smoothstep(-.5,.1,-q.y));
    vec3 stv=mix(vec3(.02,.13,.17),vec3(.30,.50,.55),smoothstep(-.12,.0,v))*(.35+.55*sh(vec2(q.x*34.,q.y*5.))+.5*sh(q*vec2(11.,26.)));
    // \u0432\u043E\u043A\u0440\u0443\u0433: \u0431\u0438\u0442\u044B\u0439 \u043B\u0451\u0434 \u0438 \u043C\u043E\u043A\u0440\u044B\u0439 \u0441\u043D\u0435\u0433, \u0440\u0432\u0430\u043D\u044B\u043C\u0438 \u043A\u0443\u0441\u043A\u0430\u043C\u0438, \u0430 \u043D\u0435 \u043A\u0430\u0439\u043C\u043E\u0439
    vec2 g=q*vec2(6.,8.)+.7*vec2(sh(q*5.),sh(q*5.+9.)), gi=floor(g), gf=fract(g); float d1=9.,d2=9.,id=0.;
    for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 o=vec2(x,y), c=o+vec2(h2(gi+o),h2(gi+o+31.))-gf; float d=dot(c,c); if(d<d1){d2=d1;d1=d;id=h2(gi+o+5.);}else if(d<d2)d2=d; }
    float shov=smoothstep(-.02,.30,sqrt(d2)-sqrt(d1)), da=smoothstep(.34,.02,v+.34*(id-.55)+.10*(m-.5));
    vec3 led=mix(vec3(.30,.52,.60),vec3(.80,.88,.92),saturate_(m*.75+id*.5-.1))*(.34+.40*shov)*(.55+.75*m);
    float snow=da*shov*step(.36,id)*(.25+.75*m), kro=smoothstep(.024,.002,abs(v))*smoothstep(.30,.75,m)*.8;
    float a=max(vod*.97,max(snow,kro)); vec3 c=mix(mix(led,vec3(.86,.94,.97),kro*.8),mix(voda,stv,st),vod); c+=vec3(.5,.6,.62)*kro*vod*.35;
    a*=smoothstep(1.,.86,r); cvet=vec4(c,a*uO); return; }
  if(uOts>-9000.&&vE.y>uOts)discard;
  vec4 t=texture(tF,vU); if(t.a<.01)discard; vec3 c=mix(t.rgb*uTon,uVoda.rgb,uVoda.a); float a=t.a*uO; if(uOts>-9000.)a*=smoothstep(uOts,uOts-6.,vE.y); cvet=vec4(c,a); }
`;var gd=`precision highp float;
uniform vec2 uXY,uWH,uEk; uniform float uUg,uFl,uIz,uFz,uRast; out vec2 vU; out vec2 vE;
void main(){ vec2 q=position.xy; vU=uv;
  if(uRast>.5){ float h=q.y+.5; q.x+=(sin(uFz+h*2.2)+.35*sin(uFz*1.7+h*4.))*uIz*h*h*2.4; }
  else { float h=q.x+.5; q.y+=sin(uFz-h*4.6)*uIz*(.12+h*h*1.5); }
  vec2 s=q*uWH; s.x*=uFl; float c=cos(uUg),n=sin(uUg); s=vec2(c*s.x+n*s.y,-n*s.x+c*s.y); // \u0443\u0433\u043E\u043B \u043F\u043E \u0447\u0430\u0441\u043E\u0432\u043E\u0439, y \u0432\u0432\u0435\u0440\u0445
  vec2 e=uXY+vec2(s.x,-s.y); vE=e; gl_Position=vec4(e.x/uEk.x*2.-1.,1.-e.y/uEk.y*2.,0.,1.); }
`;var $n=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),ye=(i,t,e)=>(e=$n((e-i)/(t-i)),e*e*(3-2*e)),yn=(i,t,e)=>i+(t-i)*e,on=(i,t,e,n,s)=>ye(t,e,i)*(1-ye(n,s,i)),{sin:Ne,cos:Xo,PI:kc,min:vd,max:Ls,abs:Gc,pow:Vc}=Math,xd=i=>document.querySelector(i);function _d({T:i,U:t,prosnis:e}){let n=new Ui,s=new Ms(-1,1,1,-1,-10,10),r=1,a=1,o=!1,l=1,c=new ri(2,2),h=R=>({value:R}),d=(R,D,W,tt,F)=>{let mt={tF:W,tG:tt||W,uG:h(tt?1:0),uR:h(new ce(.5,.5,.53,.53)),uC:h(new Ut(.5,.5)),uM:h(new Ut(.5,.5)),uPar:h(new Ut),uO:h(0),uOtk:h(2),uAsp:h(D),uVsp:h(new ce(0,0,9,0)),uLu:h(new Ut(.5,.5)),uGlu:h(0),uT:t.uT,uTen:t.uTen,uEkr:t.uEkr,uVerh:t.uVerh,tShum:t.tShum},st=new an(c,new je({glslVersion:li,vertexShader:"out vec2 e; void main(){e=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`#define REZH ${R}
`+pd,uniforms:mt,transparent:!0,depthTest:!1,depthWrite:!1}));return st.frustumCulled=!1,st.renderOrder=F,st.visible=!1,n.add(st),{m:st,u:mt,asp:D,z:1,cx:.5,cy:.5,vt:9}},u={dno:d(1,1.5,i.tDno,i.tDnoG,1),sin:d(0,1.5,i.tDno,null,2),dno2:d(3,1.5,i.tDno2,i.tDno2G,3),yurta:d(2,1.5,i.tYurta,i.tYurtaG,4),poydem:d(4,1.5,i.tPoydem,null,5)};function f(R,D,W,tt,F,mt,st){let rt=r/a,vt=.5,xt=.5;rt>R.asp?xt=.5*R.asp/rt:vt=.5*rt/R.asp,vt/=D,xt/=D;let ht=R.u.uR.value,Yt=1.06;W=$n(W+F*.02*st,vt+.005,.995-vt);let Wt=$n(1-tt+mt*.02*st,xt+.005,.995-xt);R.u.uM.value.set(vt*Yt,xt*Yt),R.u.uC.value.set(W,Wt),R.u.uPar.value.set(-F*.016*st,-mt*.012*st),R.hx=vt,R.hy=xt,R.px=W,R.py=Wt,R.shir=r/(2*vt)}let m=(R,D,W,tt=.5)=>{let F=D-R.u.uPar.value.x*(tt-.35),mt=1-W-R.u.uPar.value.y*(tt-.35);return[((F-R.px)/(2*R.hx)+.5)*r,(.5-(mt-R.py)/(2*R.hy))*a]},M=new ri(1,1,20,1),g=new ri(1,1,1,16),p=(R,D,W={})=>{let tt={tF:R,uXY:h(new Ut),uWH:h(new Ut(1,1)),uUg:h(0),uFl:h(1),uIz:h(0),uFz:h(0),uRast:h(W.rast?1:0),uO:h(0),uTon:h(new B(1,1,1)),uVoda:h(new ce(0,0,0,0)),uOts:h(-9999),uEk:h(new Ut(r,a)),uSvet:h(0),uYama:h(W.yama?1:0),uT:t.uT},F=new an(W.rast?g:M,new je({glslVersion:li,vertexShader:gd,fragmentShader:md,uniforms:tt,side:ze,transparent:!0,depthTest:!1,depthWrite:!1}));return F.frustumCulled=!1,F.renderOrder=W.ro||20,F.visible=!1,n.add(F),{m:F,u:tt,asp:D,r:9,svet:0,x:0,y:0,w:0,h:0}},S=(R,D,W,tt,F,mt=0,st=1,rt=0,vt=0)=>{let xt=R.u,ht=tt/R.asp;R.x=D,R.y=W,R.w=tt,R.h=ht,R.o=F,R.m.visible=F>.01&&D>-tt&&D<r+tt&&W>-ht&&W<a+ht,R.m.visible&&(xt.uXY.value.set(D,W),xt.uWH.value.set(tt,ht),xt.uUg.value=mt,xt.uFl.value=st,xt.uIz.value=rt,xt.uFz.value=vt,xt.uO.value=F,xt.uEk.value.set(r,a),xt.uSvet.value=R.svet)},A={gubka:p(i.zGubka,700/1579,{rast:1,ro:21}),drap:p(i.zDrap,700/1321,{rast:1,ro:22}),klad:p(i.zKlad,700/709,{rast:1,ro:23}),harius:p(i.zHarius,900/433,{ro:24}),sig:p(i.zSig,900/405,{ro:20}),osetr:p(i.zOsetr,900/246,{ro:21}),shiro:p(i.zShiro,800/351,{ro:22}),boko:p(i.zBoko,800/454,{ro:22}),ulitka:p(i.zUlitka,640/386,{ro:22}),golom:p(i.zGolom,800/399,{ro:26}),smotrit:p(i.zSmotrit,900/1106,{ro:28}),spina:p(i.zSpina,900/386,{ro:28})},b=Array.from({length:9},(R,D)=>Object.assign(p(i.zOmul,900/336,{ro:20+D%3}),{i:D,a:D*2.4,d:.5+.5*(D*7%9)/9}));A.omul=b[8],A.omul.d=1;let I=p(i.zOmul,3.2,{yama:1,ro:29}),E=[p(i.zPryzhok,900/1492,{ro:30}),p(i.zOmul,900/336,{ro:30}),p(i.zHarius,900/433,{ro:30})],v=(R,D,W,tt,F,mt=1,st=.9,rt=.95)=>{R.u.uVoda.value.set(D,W,tt,F),R.u.uTon.value.set(mt,st,rt)};v(A.gubka,.02,.24,.26,.03,1.02,1.3,1.12),v(A.drap,.02,.24,.26,.02,1.02,1.3,1.1),v(A.klad,.02,.24,.26,.02,1.02,1.28,1.12),v(A.harius,.03,.3,.34,.26,.66,1.02,1),v(A.sig,.04,.42,.52,.32,.72,.98,1),v(A.osetr,.02,.3,.36,.28,.66,1,1),v(A.shiro,.04,.36,.42,.1,.85,1,1),v(A.boko,.04,.36,.42,.1,.9,1,1),v(A.ulitka,.1,.42,.42,.04,1.35,1.4,1.4),v(A.golom,.02,.2,.36,.08,.85,.98,1.05),v(A.smotrit,.015,.27,.32,.34,.56,.96,1),v(A.spina,.02,.22,.28,.1,.86,1,1.02),b.forEach(R=>v(R,.02,.24,.4,.5-.36*R.d,.8,.98,1.05));let T=190,z=new Float32Array(T*3),P=new Float32Array(T*4),V=new rn;V.setAttribute("position",new Ye(z,3)),V.setAttribute("aD",new Ye(P,4));let nt=h(1),O=new sr(V,new je({glslVersion:li,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uD:nt},vertexShader:"in vec4 aD; out vec3 vD; uniform float uD; void main(){vD=aD.yzw;gl_Position=vec4(position.xy,0.,1.);gl_PointSize=aD.x*uD;}",fragmentShader:"precision highp float; in vec3 vD; out vec4 c; void main(){vec2 q=gl_PointCoord*2.-1.;float r=length(q);if(r>1.)discard;if(vD.y<.5){float a=smoothstep(1.,.86,r)*(.10+.75*smoothstep(.62,.95,r))+smoothstep(.34,.1,length(q-vec2(-.35,-.4)))*.9;c=vec4(.80,.97,1.,a*vD.x);}else if(vD.y<1.5)c=vec4(.93,.98,1.,pow(1.-r,1.4)*vD.x);else c=vec4(1.,.62,.22,pow(1.-r,1.6)*vD.x);}"}));O.frustumCulled=!1,O.renderOrder=40,n.add(O);let Z=Array.from({length:T},()=>({t:9,zh:0})),$=0,ct=(R,D,W,tt,F,mt,st,rt=0)=>{let vt=Z[$++%110];Object.assign(vt,{x:R,y:D,vx:W,vy:tt,r:F,zh:mt,tip:st,tyag:rt,t:0})},J=(R,D,W=10,tt=1)=>{for(let F=0;F<W;F++)ct(R+(Math.random()-.5)*60*tt,D+(Math.random()-.5)*30*tt,(Math.random()-.5)*30,-60-Math.random()*120,(6+Math.random()*20)*tt,1.4+Math.random()*1.4,0,-30)},ut=(R,D,W,tt)=>{for(let F=0;F<W;F++){let mt=(Math.random()-.5)*2.1;ct(R+Ne(mt)*40*tt,D,Ne(mt)*260*tt*(.5+Math.random()),-Xo(mt)*(240+Math.random()*420)*tt,(3+Math.random()*8)*(.6+tt*.5),.9+Math.random()*.5,1,1150*tt)}},it=(R,D)=>{for(let W=0;W<26;W++)ct(R+(Math.random()-.5)*60,D,(Math.random()-.5)*90,-70-Math.random()*170,3+Math.random()*6,1+Math.random(),2,-20)},ft=Array.from({length:80},(R,D)=>({x:Math.random(),y:Math.random(),d:.25+.75*Math.random(),i:D}));function Pt(R,D,W){let tt=0;for(let ht=0;ht<110;ht++,tt++){let Yt=Z[ht];Yt.t+=D;let Wt=Yt.t<Yt.zh?1-Vc(Yt.t/Yt.zh,3):0;Wt&&(Yt.vy+=Yt.tyag*D,Yt.x+=(Yt.vx+(Yt.tip===0?Ne(Yt.t*6+ht)*24:0))*D,Yt.y+=Yt.vy*D),z[tt*3]=Wt?Yt.x/r*2-1:9,z[tt*3+1]=Wt?1-Yt.y/a*2:9,P[tt*4]=Wt?Yt.r:0,P[tt*4+1]=Wt,P[tt*4+2]=Yt.tip||0}let F=Ls(1-ye(.6,1.05,R),ye(8.85,9,R)),mt=on(R,1.95,2.2,5.9,6.05),st=on(R,4.85,5,5.42,5.6),rt=Ls(F,mt)*(F>mt?.8:.45+.4*st),vt=F>mt?.05:-.03-.75*st,xt=F>mt?-.1:.006;for(let ht of ft)ht.x=(ht.x+(xt*ht.d+.006*Ne(W*.6+ht.i))*D+1)%1,ht.y=(ht.y+vt*ht.d*D+2)%1,z[tt*3]=ht.x*2-1,z[tt*3+1]=rt>.01?1-ht.y*2:9,P[tt*4]=F>mt?2.5+5*ht.d*ht.d:2+4.5*ht.d*ht.d,P[tt*4+1]=rt*(.35+.5*ht.d),P[tt*4+2]=1,tt++;O.visible=!0,V.attributes.position.needsUpdate=V.attributes.aD.needsUpdate=!0}let pt=null,te=0,ot=-9,Rt=0,Dt=0,kt=0;function At(R,D,W){if(window.BEZL||pt||kt-ot<(W?.1:1.1))return;D=Ls(D,Dt+(a-Dt)*.1);let tt=$n((D-Dt)/(a-Dt));pt={n:te++%3,x:$n(R,r*.12,r*.88),y:$n(D,a*.3,a*.93),t:0,k:a*(o?.13+.24*tt:.17+.38*tt),z:R>r*.55?-1:1,b:0},pt.l=dt.led&&dt.led.k(pt.x,pt.y),ot=kt,Rt++,Nt(),e()}function Zt(R,D){if(E.forEach(rt=>{rt.m.visible=!1}),I.m.visible=!1,!pt)return;pt.t+=R;{let rt=pt.l&&dt.led.e(...pt.l);rt&&(pt.x=rt[0],pt.y=rt[1])}let W=.22,tt=pt.n?1.15:1.5,F=(pt.t-W)/tt,mt=pt.k,st=ye(0,.2,pt.t)*(1-ye(W+tt+.15,W+tt+1,pt.t))*D;if(S(I,pt.x,pt.y,mt*(pt.n?1.6:1.8),st),F>0&&!pt.b&&(pt.b=1,ut(pt.x,pt.y,26,mt/300)),F>.93&&pt.b===1&&(pt.b=2,ut(pt.x+pt.z*mt*.12,pt.y,22,mt/320)),F>0&&F<1){let rt=E[pt.n],vt=4*F*(1-F);if(rt.svet=0,rt.u.uOts.value=pt.y+mt*.02,pt.n){let xt=mt*1;S(rt,pt.x+pt.z*yn(-.42,.42,F)*mt,pt.y+xt*.3-mt*1.05*vt,xt,D,pt.z*yn(-1.15,1.15,F),-pt.z,.09,kt*26)}else{let xt=mt*.74,ht=xt/rt.asp;S(rt,pt.x+pt.z*yn(-.1,.16,F)*mt,pt.y+ht*.55-ht*1.12*Vc(vt,.8),xt,D,pt.z*yn(-.12,.5,F),pt.z,.02,kt*9)}}pt.t>W+tt+1&&(pt=null)}let ve={},Ct=xd("#kto"),Qt=null,ue=0,ne=0;document.querySelectorAll(".zh").forEach(R=>{let D=R.dataset.k;ve[D]={b:R,v:!1,s:""},R.addEventListener("click",W=>{document.documentElement.className==="live"&&(W.stopPropagation(),Je(D))})});function Se(R,D,W,tt,F,mt,st=0,rt=0){let vt=ve[R];if(!vt||(mt=mt&&D+tt*.3>0&&D-tt*.3<r&&W>0&&W<a,mt!==vt.v&&(vt.v=mt,vt.b.classList.toggle("vid",mt)),vt.x=D,vt.y=W,vt.w=tt,vt.h=F,!mt))return;tt=Ls(48,tt),F=Ls(48,F);let xt=`translate(${(D-tt/2).toFixed(1)}px,${(W-F/2).toFixed(1)}px)`;if(xt!==vt.s){vt.s=xt;let ht=vt.b.style;ht.transform=xt,ht.width=tt.toFixed(0)+"px",ht.height=F.toFixed(0)+"px",ht.setProperty("--tx",(50+st*100).toFixed(0)+"%"),ht.setProperty("--ty",(50+rt*100).toFixed(0)+"%")}}let de={pech:[.51,.6,.16,.3],stol:[.3,.7,.22,.2],krovat:[.79,.55,.2,.16],kurtki:[.805,.41,.18,.18]},jt=null,xe=-99,qe=0,be=9,De=-99,se=0;function Je(R){let D=ve[R],W=D.b;W.classList.add("znakom");let tt=W.querySelector("b").textContent,F=W.dataset.f||W.querySelector("span").textContent;if(Ct.innerHTML="<b></b><span></span>",Ct.firstChild.textContent=tt,Ct.lastChild.textContent=F,Qt=R,ue=kt,ne=se,Ct.classList.toggle("verh",R==="nerpa"),L(),Ct.classList.add("vid"),Nt(1),de[R])jt=jt===R?null:R,xe=kt,qe=se,u.yurta.u.uVsp.value.set(de[R][0],1-de[R][1],0,1),R==="pech"&&it(D.x,D.y);else{let mt=A[R];if(R==="nerpa")se<2.62?be=0:De=kt,J(D.x,D.y,18,1.2);else{mt.r=0,J(D.x,D.y-D.h*.2,12),R==="omul"&&b.forEach(rt=>rt.r=0);let st=se<5?u.dno:u.dno2;st.u.uVsp.value.set((D.x/r-.5)*2*(st.hx||.5)+(st.px||.5),(.5-D.y/a)*2*(st.hy||.5)+(st.py||.5),0,.8)}}e()}function L(){if(o||!Qt)return;let R=ve[Qt],D=Ct.offsetWidth,W=Ct.offsetHeight,tt=$n(R.x-D/2,r*.47,r-D-28),F=R.y-R.h*.5-W-22;F<96&&(F=R.y+R.h*.5+22),F=$n(F,96,a-W-24),Ct.style.transform=`translate(${tt.toFixed(0)}px,${F.toFixed(0)}px)`}let _e=R=>R.r<1.6?Ne(kc*$n(R.r/1.6)):0,Ft=0,pe=0,St=0,Te=0,Xt=0,qt=0;function w(R,D,W,tt,F,mt,st,rt,vt,xt,ht=.05){let Yt=rt*vt+xt,Wt=Xo(Yt),re=-Math.tanh(Wt*5),oe=_e(R),ge=R.r<1.6?Vc(1-R.r/1.6,2):0;S(R,D+Ne(Yt)*W-re*oe*mt*.35,tt+Ne(Yt*1.7+xt)*F-oe*a*.05,mt*(1+.1*oe),st,(R.r<1.6?ye(0,1,R.r/1.3)*kc*2*-re:0)+Ne(Yt*1.7)*.05,re,ht*(1+ge*1.6),rt*(3.6+0*vt)+R.r*ge*10+xt)}function x(R,D){let W=o?r:vd(r,a*1.75),tt=(F,mt=.5)=>{let st=A[F];Se(F,st.x,st.y,st.w*.8,st.h*.75,st.m.visible&&st.o>mt)};{let F=on(R,2.96,3,3.96,4.02),mt=1-ye(2.96,3.28,R),st=ye(3.72,4,R),rt=(vt,xt,ht,Yt)=>{let Wt=A[vt],re=a*ht,oe=re*Wt.asp,ge=_e(Wt);S(Wt,r*xt+(.5-.5*mt)*0,a*1.015-re/2+mt*re*1.1-st*a*(1.1+Yt)+ge*-6,oe*(1+.07*ge),F,0,1,.045+.1*ge,D*(1.1+4*ge)+xt*9),tt(vt)};rt("gubka",o?.6:.72,o?.44:.7,.3),rt("drap",o?.2:.565,o?.33:.5,.15),rt("klad",o?.86:.645,o?.16:.25,0),w(A.harius,r*(o?.5:.33),r*(o?.2:.1),a*(o?.5:.24)-st*a,a*.03,W*(o?.42:.2),o&&/bezcifr/.test(location.search)?0:on(R,3,3.15,3.62,3.74),D,.33,1),tt("harius")}{let F=on(R,3.98,4.12,4.9,5),mt=u.dno,st=mt.shir||r,rt=-ye(4.86,5.02,R)*a*.3,vt=(xt,ht,Yt,Wt,re)=>{let oe=A[xt];if(F<.01){oe.m.visible=!1,Se(xt,0,0,0,0,!1);return}let ge=_e(oe),[Oe,An]=m(mt,ht,Yt,.8);S(oe,Oe+ge*re*st*.05,An+rt-Gc(Ne(oe.r*6))*ge*st*.03,st*Wt,F,Ne(oe.r*9)*ge*.12,1,.012+.05*ge,D*2+oe.r*9*ge),tt(xt)};w(A.osetr,r*(o?.5:.66),r*(o?.07:.12),a*(o?.42:.4)+rt,a*.02,W*(o?.74:.44),F,D,.17,.4,.035),tt("osetr")}{let F=on(R,5.02,5.12,5.34,5.44),mt=-ye(5.3,5.46,R)*a*(o?.06:.16)+(1-ye(5,5.2,R))*a*.6;b.forEach(st=>{let rt=D*.22+.3+st.i%5*.22,vt=_e(st),xt=Xo(rt),ht=-Math.tanh(xt*5),Yt=Xo(st.a)*(.05+.16*(1-st.d*.3))*(1+1.6*vt),Wt=Ne(st.a*1.7)*.11*(1+1.4*vt);S(st,r*(o?.5:.68)+Ne(rt)*r*.13+Yt*W*(o?1.7:1),a*(o?.55:.36)+Wt*a+mt*(.6+.5*st.d)+Ne(D*.7+st.i)*6,W*(o?.34:.17)*(.45+.55*st.d),F,Ne(D*.5+st.i)*.05+vt*(st.i%2?.5:-.5),ht,.06+.06*vt,D*5+st.i*2+st.r*vt*8)}),tt("omul"),w(A.golom,r*(o?.52:.66),r*(o?.12:.1),a*(o?.66:.34)+(1-ye(5.5,5.68,R))*a*.5,a*.04,W*(o?.62:.34),on(R,5.5,5.62,5.94,6.02),D,.2,0,.045),tt("golom")}{let F=on(R,2.62,2.65,2.95,2.965),mt=D-De,st=ye(0,.35,mt)*(1-ye(3,3.4,mt)),rt=a*(o?.46:.74),vt=A.smotrit,xt=ye(2.62,2.74,R)*(1-ye(2.86,2.95,R));S(vt,r*(o?.5:.64)+Ne(D*.5)*10,a-rt*.3+(1-xt)*rt+Ne(D*1.1)*8+st*rt,rt*vt.asp,F*(1-st),Ne(D*.7)*.03,1,.008,D);let ht=A.spina,Yt=o?r*.86:vd(r*.42,a*.9);if(S(ht,r*(o?.5:.66)+Ne(D*.8)*24,a*(o?.68:.56)+(1-st)*a*.25+Ne(D*1.7)*12,Yt,F*st,Ne(D*2.2)*.09,1,.03,D*4),st>.5&&Math.random()<.1&&J(ht.x-Yt*.4,ht.y,1,.8),F>.5&&xt>.9){let Wt=st>.5?ht:vt;Se("nerpa",Wt.x,Wt.y-(Wt===vt?Wt.h*.1:0),Wt.w*.8,Wt.h*.7,!0,Wt===vt?.22:0,Wt===vt?.2:0),G=[Wt.x-Wt.w*(Wt===vt?.1:.36),Wt.y-Wt.h*(Wt===vt?.46:.55),F]}}}let G=null,dt={S2:n,K2:s,L:u,plotno:!1,pryg:At,get kuv(){return be<1.5?ye(0,1.4,be)*kc*2:0},get vsego(){return Rt},get zanyat(){return!!pt},razmer(R,D,W,tt){r=R,a=D,o=W,l=tt,nt.value=tt},tap(R,D){jt=null,se<.9?At(R,D,!0):se>1.95&&se<6?J(R,D,7):se>8.9?ut(R,D,10,.5):se>6.98&&se<7.95&&u.yurta.u.uVsp.value.set((R/r-.5)*2*u.yurta.hx+u.yurta.px,(.5-D/a)*2*u.yurta.hy+u.yurta.py,0,.7),e()},tyani(R){se>6.9&&se<7.95&&(Ft=$n(Ft-R/(u.yurta.shir||r),-.5,.5),jt=null)},kadr({p:R,t:D,dt:W,dver:tt,gor:F,mx:mt,my:st,nr:rt,gl:vt}){se=R,kt=D,Dt=F,G=null,be+=W;for(let ht in A)A[ht].r+=W;b.forEach(ht=>{ht!==A.omul&&(ht.r+=W)});for(let ht in u)u[ht].u.uVsp.value.z+=W;if(R>.8&&R<.84&&!pt&&D-ot>(Rt?4.6:1.2)){let ht=[[.76,.3],[.6,.18],[.86,.52],[.7,.14]][Rt%4];At(r*(o?.3+ht[0]*.5:ht[0]),Dt+(a-Dt)*(R>.8?.35+ht[1]:o?ht[1]*.5+.06:ht[1]))}Zt(W,1-ye(.9,1,R));let xt=(ht,Yt)=>(ht.o=Yt,ht.u.uO.value=Yt,ht.m.visible=Yt>.004,ht.m.visible);xt(u.dno,on(R,3.86,4.03,5.08,5.1))&&(f(u.dno,1.05+.1*ye(3.9,5,R),o?yn(.44,.74,ye(4.08,4.86,R)):.56,.54+.06*ye(4.6,5,R),mt,st,1),u.dno.u.uGlu.value=ye(4.75,5.08,R)),xt(u.sin,on(R,4.86,5.06,5.62,5.64))&&(u.sin.u.uGlu.value=ye(4.9,5.5,R),u.sin.u.uLu.value.set(mt*.5+.5,st*.5+.5)),xt(u.dno2,on(R,5.46,5.62,5.98,6.08))&&(f(u.dno2,1.06+.12*(1-ye(5.46,5.8,R)),o?yn(.4,.62,ye(5.5,5.95,R)):.5,.56-.1*(1-ye(5.46,5.7,R)),mt,st,1),u.dno2.u.uGlu.value=o?1:0,u.dno2.u.uLu.value.set(mt*.5+.5,st*.5+.5));{let ht=u.yurta;if(xt(ht,tt||R>6.96?on(R,6.7,6.74,7.945,7.955):0)){let Wt=ye(6.94,7,R),re=tt||[.5,.5,.5,.5];ht.u.uR.value.set(yn(re[0],.5,Wt),yn(re[1],.5,Wt),yn(re[2],.53,Wt),yn(re[3],.53,Wt)),ht.u.uOtk.value=R>6.95?3:ye(6.72,6.86,R)*1.1,(kt-xe>9||Math.abs(R-qe)>.05)&&(jt=null);let ge=jt&&de[jt],Oe=1-Math.exp(-W*3.2);ht.z+=((ge?1.55:1.05)-ht.z)*Oe,ht.cx+=((ge?ge[0]:o?yn(.3,.72,ye(7.05,7.85,R))+Ft:.5)-ht.cx)*Oe,ht.cy+=((ge?ge[1]:.5)-ht.cy)*Oe;let An=r/a;r=r*yn(re[2]*2,1,Wt),a=a*yn(re[3]*2,1,Wt),f(ht,ht.z,ht.cx,ht.cy,mt,st,o?.6:2.4),r=lt,a=_t,ht.shir=r/(2*ht.hx)}let Yt=R>7.16&&R<7.86;(R<6.9||R>8.06)&&(Ft=0);for(let Wt in de){let re=de[Wt];if(Yt){let[oe,ge]=m(ht,re[0],re[1],.5);Se(Wt,oe,ge,re[2]*ht.shir,re[3]*ht.shir/1.5,oe>10&&oe<r-10&&(!jt||jt===Wt))}else Se(Wt,0,0,0,0,!1)}if(Yt&&D-qt>.5){qt=D;let[Wt,re]=m(ht,.515,.6);ct(Wt+(Math.random()-.5)*40,re,8,-46,3+Math.random()*3,1.3,2,-14)}}return xt(u.poydem,on(R,8.865,8.945,99,100))&&f(u.poydem,1.04+.08*ye(8.9,10,R),o?.33:.5,.5,mt,st,1.6),dt.plotno=u.dno.o>.996||u.sin.o>.996||u.dno2.o>.996&&R<5.98||u.yurta.o>.996&&R>7.005||u.poydem.o>.996,rt&&rt.vid?(Se("nerpa",rt.x,rt.y,rt.r*1.5,rt.r*.9,!0),G=[rt.x-rt.r*.7,rt.y-rt.r*.5,rt.o]):G||Se("nerpa",0,0,0,0,!1),x(R,D),Pt(R,W,D),window.BEZL&&[...Object.values(A),...b,...E,I].forEach(ht=>{ht.m.visible=!1}),Qt&&(D-ue>7.5||Gc(R-ne)>.3||!ve[Qt].v&&D-ue>.6&&Qt!=="nerpa")?(Qt=null,Ct.classList.remove("vid")):Qt&&D-ue<.1&&L(),gt(R),Ls(0,vt)},get zhivo(){return pt||Qt||jt||Z.some(R=>R.t<R.zh)}},lt=1,_t=1,yt=dt.razmer;dt.razmer=(R,D,W,tt)=>{lt=R,_t=D,yt(R,D,W,tt)};let X=null,K=null,Mt=xd("#zvuk");function Nt(R){if(!K||!K.vkl)return;let D=X.createBufferSource(),W=X.createBiquadFilter(),tt=X.createGain(),F=X.currentTime;D.buffer=K.sh,W.type="bandpass",W.Q.value=1.1,W.frequency.setValueAtTime(R?500:1500,F),W.frequency.exponentialRampToValueAtTime(R?1100:340,F+.4),tt.gain.setValueAtTime(0,F),tt.gain.linearRampToValueAtTime(R?.25:.7,F+.03),tt.gain.exponentialRampToValueAtTime(.001,F+.55),D.connect(W).connect(tt).connect(K.m),D.start(F,Math.random()*2,.6)}function C(){X=new(window.AudioContext||window.webkitAudioContext);let R=X.sampleRate*4,D=X.createBuffer(1,R,X.sampleRate),W=D.getChannelData(0),tt=0;for(let ht=0;ht<R;ht++)tt=tt*.97+(Math.random()*2-1)*.03,W[ht]=tt*6+(Math.random()*2-1)*.12;let F=X.createGain();F.gain.value=0,F.connect(X.destination);let mt=(ht,Yt,Wt)=>{let re=X.createBufferSource(),oe=X.createBiquadFilter(),ge=X.createGain();return re.buffer=D,re.loop=!0,oe.type=ht,oe.frequency.value=Yt,oe.Q.value=Wt,ge.gain.value=0,re.connect(oe).connect(ge).connect(F),re.start(),{fl:oe,g:ge}},st=X.createBuffer(1,R,X.sampleRate),rt=st.getChannelData(0);for(let ht=0;ht<70;ht++){let Yt=Math.random()*(R-900)|0,Wt=.15+Math.random()*.6;for(let re=0;re<700;re++)rt[Yt+re]+=(Math.random()*2-1)*Wt*Math.exp(-re/90)}let vt=X.createBufferSource(),xt=X.createGain();vt.buffer=st,vt.loop=!0,xt.gain.value=0,vt.connect(xt).connect(F),vt.start(),K={sh:D,m:F,veter:mt("bandpass",420,.8),voda:mt("lowpass",210,.7),ogon:xt,vkl:!1}}Mt.addEventListener("click",()=>{X||C(),K.vkl=!K.vkl,X.resume(),K.m.gain.setTargetAtTime(K.vkl?.55:0,X.currentTime,.25),Mt.setAttribute("aria-pressed",K.vkl),K.vkl?Nt():setTimeout(()=>{K.vkl||X.suspend()},1200),e()}),document.addEventListener("visibilitychange",()=>{X&&K.vkl&&(document.hidden?X.suspend():X.resume())});let at=0;function gt(R){if(!K||!K.vkl||Gc(kt-at)<.1)return;at=kt;let D=X.currentTime,W=on(R,1.9,2.1,5.95,6.1),tt=on(R,6.8,7,7.92,8.05);K.veter.g.gain.setTargetAtTime((1-W)*(1-tt*.85)*(.55+.25*Ne(kt*.5)),D,.4),K.veter.fl.frequency.setTargetAtTime(420+160*Ne(kt*.37),D,.5),K.voda.g.gain.setTargetAtTime(W*1.1,D,.4),K.ogon.gain.setTargetAtTime(tt*.5,D,.4)}return dt}var hi=i=>document.querySelector(i),Ds=document.documentElement,{PX:Dr,PZ:Nr,YV:Hc}=Oc,en=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Vt=(i,t,e)=>(e=en((e-i)/(t-i)),e*e*(3-2*e)),Mn=(i,t,e)=>i+(t-i)*e,Md=i=>-1.15+.75*Math.sin(i*.17+1.1)+.42*Math.sin(i*.43+.4)+.13*Math.sin(i*1.63)+.05*Math.sin(i*4.1+1)+.022*Math.sin(i*11.3),Wc=i=>-1.15+.75*Math.sin(i*.17+1.1)+.42*Math.sin(i*.43+.4),qo=[[0,0,1.6,2.2,-1,0,0],[.55,0,1.62,1.7,-10,0,0],[.98,.05,1.78,-.2,-42,0,0],[1.2,.06,1.8,-.42,-45,.6,0],[1.36,.1,1.95,-1.9,-64,3,1.5],[1.5,.05,1.8,-2.75,-76,5,3],[1.64,0,1.2,-2.95,-72,4,2],[1.76,-.05,.42,-2.75,-46,0,0],[1.86,-.05,-.02,-2.7,-24,-5,-1],[1.95,-.05,-.42,-2.75,-5,-9,-2],[2.06,0,-1.05,-2.5,8,-6,-1],[2.2,.3,-1.9,-1.1,19,-6,0],[2.5,.5,-2.15,.1,17,-7,0],[2.8,.3,-2.5,.3,9,-3,0],[3,.2,-4.2,.3,-10,0,0],[3.3,.3,-7.6,.1,-13,-3,0],[3.75,.7,-8.7,-1.5,-9,4,0],[4,.5,-9.6,-2.2,-14,0,0],[4.3,.2,-11.6,-2.8,-28,0,0],[4.62,0,-12,-3.4,-20,0,0],[4.86,0,-11.5,-3.4,60,0,0],[5,0,-9,-3.4,86,0,0],[5.2,0,-3.2,-3.4,80,2,2],[5.36,0,-.9,-3.35,62,3,3],[5.47,0,.1,-3.3,50,2,2],[5.6,-.4,1.5,-1.6,30,0,0],[5.74,-1.1,2.1,1.9,1,0,0],[5.95,-1.1,2,1.7,-2,0,0],[6.03,-.1,1.6,-8.6,4,0,0],[6.09,-.1,1.6,-8,-11,3,0]],ox=/[?&]3d=1/.test(location.search)||location.hash==="#kadr",Ur=[...Array(7)].map((i,t)=>{let e=-20.5-t*8.4;return{z:e,x:Md(e)+1.15}});for(let i=0;i<=12;i++){let t=-14-i*4.75;qo.push([6.2+i*.058,Wc(t-4)+1.35,1.55,t,-15,0,0])}qo.push([7,Wc(-75)+1.4,1.6,-74,-7,0,0],[8,Wc(-75)+1.4,1.6,-75,-6,0,0]);var Yo=(i,t)=>{let e=i.length,n=[],s=[];for(let r=0;r<e-1;r++)n.push((t[r+1]-t[r])/(i[r+1]-i[r]));s[0]=n[0],s[e-1]=0;for(let r=1;r<e-1;r++){let a=i[r]-i[r-1],o=i[r+1]-i[r];s[r]=n[r-1]*n[r]<=0?0:3*(a+o)/((2*o+a)/n[r-1]+(o+2*a)/n[r])}return r=>{r=en(r,i[0],i[e-1]);let a=0;for(;a<e-2&&r>i[a+1];)a++;let o=i[a+1]-i[a],l=(r-i[a])/o,c=l*l,h=c*l;return(2*h-3*c+1)*t[a]+(h-2*c+l)*o*s[a]+(-2*h+3*c)*t[a+1]+(h-c)*o*s[a+1]}},yd=[1,2,3,4,5,6].map(i=>Yo(qo.map(t=>t[0]),qo.map(t=>t[i]))),lx=Yo([0,.5,1,1.55,2,2.5,3,3.5,4,4.5],[0,.3,.9,1.2,1.86,2.5,3.02,3.5,4,4.02]),cx=Yo([4.5,6,6.26,6.4,6.5,6.7,6.97,7.5],[4.85,4.86,5.47,5.6,5.74,5.95,6.03,6.031]),hx=Yo([7.5,7.94,8.01,8.12,8.82,9,9.35,10],[6.09,6.1,6.19,6.215,6.868,6.895,7,7.05]),Fr=i=>i<4.5?lx(i):i<7.5?cx(i):hx(i);async function ux(){let i=hi("#holst"),t=new zo({canvas:i,antialias:!0,powerPreference:"high-performance"});t.outputColorSpace=Ni,t.setClearColor(401706,1),t.debug.onShaderError=(y,U,k,Q)=>{let j=y.getShaderInfoLog(k)+y.getShaderInfoLog(Q);console.error("\u0448\u0435\u0439\u0434\u0435\u0440",j),e=j};let e="",n=y=>{let U=new Oi(new Uint8Array(y),1,1);return U.needsUpdate=!0,{value:U}},s=Math.min(8,t.capabilities.getMaxAnisotropy()),r=(y,U,k)=>(y.colorSpace=On,y.generateMipmaps=!0,y.minFilter=oi,y.magFilter=Xe,y.wrapS=y.wrapT=U?Di:bn,y.anisotropy=k||1,y.needsUpdate=!0,y),a=async(y,U,k,Q)=>{let j,Y=!0;try{j=await createImageBitmap(await(await fetch(`t/${U}.webp`)).blob(),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{Y=!1,j=new Image,j.src=`t/${U}.webp`,await j.decode()}let bt=new Ze(j);Y&&(bt.flipY=!1),y.value=r(bt,k,Q),t.initTexture(y.value),Y&&(bt.image={width:j.width,height:j.height},j.close()),cn()},o={};for(let y of["tLed","tPuz","tSlovo","tTeplo","tTreshch","tDni","tDen","tNoch","tLico","tTorec","tShA","tShB","tShC","tNerpa","tGub","tGubG","tKam","tKamG","tDno","tDnoG","tDno2","tDno2G","tYurta","tYurtaG","tPoydem","zGubka","zDrap","zKlad","zHarius","zSig","zOsetr","zShiro","zBoko","zUlitka","zGolom","zSmotrit","zSpina","zOmul","zPryzhok"])o[y]=n(y==="tLed"?[40,40,40,255]:[0,0,0,0]);let l=y=>({value:y}),c={uT:l(0),uPlot:l(0),uSkol:l(0),uTr:l(1),uDal:l(0),uWr:l(0),uTih:l(0),uNoch:l(0),uIney:l(0),uRassvet:l(0),uRost:l(0),uGlub:l(0),uSvet:l(1),uShagi:l(18),uSolnce:l(new B(0,1,0)),uSlovo:l(new ce),uProrub:l(new B(Dr,Nr,6.4)),uFonar:l(new B(0,0,-1)),uFonarK:l(0),uTen:l(new ce(.5,0,1,1)),uEkr:l(new B(1,1,0)),uVerh:l(0),uGl:l(new ce(.9,.1,.2,.2)),uGlK:l(0),uDni:l(Ur.map(y=>new ce(y.x,y.z,1,1.6))),uPut:l(0),uOkna:l([0,1,2].map(()=>new B)),uTeplo:l(0),uNerpaL:l(new ce(0,0,1,0)),uTrap:l(0),uSlK:l(1),uTeplR:l(new ce(0,-2,10,10)),uSh:l([0,1,2].map(()=>new ce)),uShZ:l([0,0,0])};for(let y of["tLed","tPuz","tSlovo","tTeplo","tTreshch","tDni","tDen","tNoch","tLico","tTorec","tShA","tShB","tShC","tNerpa"])c[y]=o[y];{let y=atob(ud),U=new Uint8Array(16384);for(let Q=0;Q<4096;Q++)U.fill(y.charCodeAt(Q),Q*4,Q*4+4);let k=new Oi(U,64,64);k.wrapS=k.wrapT=Di,k.needsUpdate=!0,c.tShum={value:k}}let h=(y,U,k={},Q={})=>new je({glslVersion:li,vertexShader:y,fragmentShader:$u+U,uniforms:{...c,...Q},...k}),d=new Ui,u=new nn(50,1,.03,400);u.rotation.order="YXZ";let f=(y,U,k=d)=>{let Q=new an(y,U);return Q.frustumCulled=!1,k.add(Q),Q},m=Dc(),M=h(Kn,Vo+Ec,{},{uOskolok:l(0)}),g=l(0),p=h(Kn,Vo+Ec,{},{uOskolok:l(1),uSkol:g}),S=h(Kn,Vo+Qu),A=h(Kn,Ac,{side:ze},{uOskolok:l(0)}),b=h(Kn,Ac,{side:ze},{uOskolok:l(1),uSkol:g}),I=f(m.verh,M),E=f(m.niz,S),v=f(m.stena,A),T=f(m.kolco,S),z=f(m.glad,h(Kn,td,{transparent:!0,depthWrite:!1}));z.renderOrder=20;let P=y=>{let U=Math.sin(y*91.7+3.1)*43758.5;return U-Math.floor(U)},V=m.oskolki.map((y,U)=>{let k=new sn,Q=new sn;k.position.set(y.c[0],-.45,y.c[1]),Q.position.set(-y.c[0],.45,-y.c[1]),k.add(Q),d.add(k),f(y.verh,p,Q),f(y.bok,b,Q),f(y.dno,b,Q);let j=Math.hypot(y.c[0]-Dr,y.c[1]-Nr);return{g:k,i:U,r:j,a:Math.atan2(y.c[1]-Nr,y.c[0]-Dr)||.4,c:y.c,z:en(j/1.25)*.3+P(U)*.18}}),nt=[...Array(16)].map((y,U)=>{let k=m.oskolki[U%m.oskolki.length],Q=new sn,j=new sn,Y=.16+P(U+40)*.2;j.position.set(-k.c[0],.45,-k.c[1]),Q.add(j),f(k.verh,p,j),f(k.bok,b,j),f(k.dno,b,j),Q.scale.set(Y,Y*.42,Y),d.add(Q);let bt=U/16*6.283+P(U)*.5,Lt=0;return m.kontur.forEach(Ot=>{let Ht=Ot[0],Tt=-Ot[1],Bt=Math.atan2(Math.sin(Math.atan2(Tt,Ht)-bt),Math.cos(Math.atan2(Tt,Ht)-bt));Math.abs(Bt)<.28&&(Lt=Math.max(Lt,Math.hypot(Ht,Tt)))}),{g:Q,i:U,a:bt,r:Lt+.34+P(U+9)*.8,k:Y}}),O=f(new gr(180,24,16),h(Kn,ju,{side:Ke,depthWrite:!1}));O.renderOrder=10;let Z=[[.75,2.4,9],[1,3.4,8],[1.25,4.8,7]].map(([y,U,k],Q)=>{let j=f(Nc(y,U,k),h(Kn,ed,{side:ze,transparent:!0,depthWrite:!1,blending:yr},{uFz:l(Q*1.7)}));return j.position.set(Dr,-.55,Nr),j.renderOrder=30,j}),$=new sn,ct=l(0),J=l(0),ut=y=>({uIzg:ct,uMah:J,uKarta:l(y)});d.add($),f(Uc(id),h(Rc,Cc,{side:ze},ut(0)),$);{let y=Ps(1.7,.5666666666666667,64,18);y.translate(0,-1.7/6,0);let U=f(y,h(Rc,Cc,{side:ze,transparent:!0,depthWrite:!1},ut(1)),$);U.renderOrder=25}let it=new sn;d.add(it);let ft=f(Ps(22,16,90,64,!0),h(Pc,Ic,{},{tF:o.tKam,tGl:o.tKamG,uRel:l(1.1),uDno:l(1),uFo:{value:new ce(0,0,0,0)},uOtt:{value:new B(1,1,1)}}),it);ft.position.set(0,-10.9,-7),ft.rotation.x=.1;let Pt=[[0,0,0,0,1,1,1],[-.34,.16,.9,5.2,1.12,.98,.74],[.42,-.34,2.2,4.4,.78,.98,.96],[-.24,-.16,3.9,6.1,.98,.92,.62]].map(y=>h(Pc,Ic,{transparent:!0,side:ze},{tF:o.tGub,tGl:o.tGubG,uRel:l(.22),uDno:l(0),uFo:{value:new ce(...y.slice(0,4))},uOtt:{value:new B(...y.slice(4))}})),pt=Ps(1.5,1,60,40);[[-3,-8.4,2.05,.25,.05],[1.7,-9.6,1.35,-.2,-.09],[4.9,-9.2,2.7,-.4,.06],[-.7,-11.2,1.15,.1,.1],[-6,-11.4,3,.35,-.04],[3.2,-12.4,2,-.1,.08],[-1.5,-5.7,.95,.4,-.1]].forEach(([y,U,k,Q,j],Y)=>{k*=1.3;let bt=f(pt,Pt[[0,1,2,3,1,0,3][Y]],it);bt.userData.x=y,bt.position.set(y,-11-(U+7)*.1-.06*k,U),bt.scale.set(Y%2?-k:k,k,k),bt.rotation.set(0,Q,j),bt.renderOrder=12+Y%3,bt.userData.z=U}),it.children.slice(1).sort((y,U)=>y.userData.z-U.userData.z).forEach((y,U)=>y.renderOrder=12+U);let te=new sn;d.add(te);let ot=[],Rt=[["a",2048/1365],["b",1024/792],["c",768/435]].map(([y,U],k)=>{let Q=f(Ps(1,1,1,1),h(Kn,nd,{transparent:!0},{uBez:l(y==="a"?1:0),tF:o["tSh"+y.toUpperCase()]}),te);return Q.renderOrder=14+(y==="a"?1:0),{m:Q,a:U,i:k}});function Dt(y){it.children.slice(1).forEach(k=>k.position.x=k.userData.x*(y?.55:1));let U=y?[[0,-15,10],[-4.8,-18,3.2],[4.6,-18.5,3.4]]:[[0,-15,10],[7.4,-17,3.6],[-7.6,-17.5,3.6]];Rt.forEach(({m:k,a:Q,i:j})=>{let[Y,bt,Lt]=U[j],Ot=Lt/Q,Ht=Ot*[.13,.052,.098][j];k.position.set(Y,-Ht,bt),k.scale.set(Lt,Ot,1),c.uSh.value[j].set(Y,-Ht,Lt,Ot),c.uShZ.value[j]=bt,c.uOkna.value[j].set(Y-Lt*.1,0,.9)})}await document.fonts.load("800 100px O","1234567");let kt=(y,U,k,Q)=>{let j=document.createElement("canvas");j.width=U,j.height=k;let Y=j.getContext("2d");return Y.fillStyle="#000",Y.fillRect(0,0,U,k),Y.fillStyle="#fff",Y.textBaseline="alphabetic",y.forEach((bt,Lt)=>{Y.font="800 400px O",Y.letterSpacing=Q?"0px":"-8px";let Ot=Y.measureText(bt),Ht=Ot.actualBoundingBoxLeft+Ot.actualBoundingBoxRight,Tt=Ot.actualBoundingBoxAscent+Ot.actualBoundingBoxDescent,Bt=U/y.length,Gt=(Bt-24)/Ht,we=(k-20)/Tt,ee=Q?Math.min(Gt,we):0;Y.save(),Y.translate(Bt*Lt+Bt/2,10),Y.scale(ee||Gt,ee||we),Y.filter="blur(1.2px)",Y.fillText(bt,-Ht/2+Ot.actualBoundingBoxLeft,Ot.actualBoundingBoxAscent),Y.restore()}),r(new zi(j),!1,s)};o.tDni.value=kt(["1","2","3","4","5","6","7"],1792,384,!0);{let y=new zi(Fc(1024,6.4));y.flipY=!1,o.tTreshch.value=r(y,!1,s)}let At=document.createElement("canvas");At.width=At.height=256;let Zt=At.getContext("2d");o.tTeplo.value=new zi(At),o.tTeplo.value.generateMipmaps=!1,o.tTeplo.value.minFilter=Xe;let ve=document.createElement("canvas");ve.width=ve.height=64;{let y=ve.getContext("2d"),U=y.createRadialGradient(32,32,0,32,32,32);U.addColorStop(0,"rgba(255,255,255,.95)"),U.addColorStop(.45,"rgba(255,255,255,.7)"),U.addColorStop(1,"rgba(255,255,255,0)"),y.fillStyle=U,y.fillRect(0,0,64,64)}let Ct=[],Qt=!0,ue=c.uTeplR.value;function ne(y){if(!(!Ct.length&&!Qt)){Zt.globalAlpha=1,Zt.fillStyle="#000",Zt.fillRect(0,0,256,256),Ct=Ct.filter(U=>(U.t+=y)<U.zh+2.6);for(let U of Ct){Zt.globalAlpha=Vt(0,.35,U.t)*(1-Vt(U.zh,U.zh+2.6,U.t));let k=U.r*(.55+.45*Vt(0,.7,U.t))/ue.z*256,Q=((U.x-ue.x)/ue.z+.5)*256,j=((U.z-ue.y)/ue.w+.5)*256;Zt.drawImage(ve,Q-k,j-k*1.25,2*k,2.5*k)}o.tTeplo.value.needsUpdate=!0,Qt=Ct.length>0}}let Se=new Ut,de=new Ut,jt=new B,xe=(y,U)=>jt.set(y,U,.5).unproject(u).sub(u.position).normalize();function qe(y,U){let k=xe(y,U);if(k.y>-.06)return null;let Q=-u.position.y/k.y;if(Q>9||Q<0)return null;let j=1/1.31,Y=-k.y,bt=1-j*j*(1-Y*Y),Lt=-Math.sqrt(bt),Ot=u.position.x+k.x*Q,Ht=u.position.z+k.z*Q;return{x:Ot,z:Ht,t:Q,qx:Ot+k.x*j*1.42/-Lt,qz:Ht+k.z*j*1.42/-Lt}}let be=null;function De(y,U,k=2.4,Q){if(ht>1.35)return;let j=qe(y,U);if(!j)return;let Y=.27*(.62+j.t*.16)*1.5;if(!Q&&xt>.9&&(Ti=!0),!be||Math.hypot(j.x-be.x,j.z-be.z)>Y*.22)Ct.push({x:j.x,z:j.z,qx:j.qx,qz:j.qz,r:Y,t:0,zh:k}),Ct.length>60&&Ct.shift(),be=j,xt<.9&&se.pryg((y+1)/2*L,(1-U)/2*_e);else{let bt=Ct[Ct.length-1];bt&&bt.t>.7&&(bt.t=Math.min(bt.t,.7))}{let bt=0,Lt=0,Ot=0;for(let Ht of Ct){let Tt=Ht.r*(1-Vt(Ht.zh,Ht.zh+2.6,Ht.t));bt+=Ht.qx*Tt,Lt+=Ht.qz*Tt,Ot+=Tt}Ot>0&&de.set(bt/Ot,Lt/Ot)}cn()}let se=_d({T:o,U:c,prosnis:cn}),Je=()=>(jt.set(0,0,-1).applyQuaternion(u.quaternion),jt.set(u.position.x+jt.x*900,u.position.y,u.position.z+jt.z*900).project(u),(.5-jt.y*.5)*(i.clientHeight||_e));se.led={k:(y,U)=>{let k=i.clientHeight||_e,Q=xe(y/L*2-1,1-U/k*2);if(Q.y>-.004)return null;let j=-u.position.y/Q.y;return[u.position.x+Q.x*j,u.position.z+Q.z*j]},e:(y,U)=>(jt.set(y,0,U).project(u),jt.z<1?[(jt.x*.5+.5)*L,(.5-jt.y*.5)*(i.clientHeight||_e)]:null)};let L=1,_e=1,Ft=!1,pe=[],St=[],Te=[...document.querySelectorAll("main>section")],Xt=1,qt=0,w=0;function x(y){if(!(ox||!Ds.dataset.vse||y>900)){if(w=y>110?w+1:Math.max(0,w-1),qt=y>36?qt+1:Math.max(0,qt-1),w>14&&Xt<.6)throw Error("\u043C\u0435\u0434\u043B\u0435\u043D\u043D\u043E");qt>5&&Xt>.42&&(qt=0,Xt*=.75,G())}}function G(){L=Ds.clientWidth,_e=innerHeight;let y=i.clientHeight||_e;Ft=L/y<.8||/[?&]tel=1/.test(location.search);let U=Math.min(devicePixelRatio||1,1.5);for(;L*y*U*U>34e5;)U*=.94;U*=Xt,t.setPixelRatio(U),t.setSize(L,y,!1),u.aspect=L/y,u.fov=Ft?62:sc.clamp(50*Math.pow(1.6/u.aspect,.5),44,60),u.updateProjectionMatrix(),c.uShagi.value=Math.max(10,Math.round(20*Xt)),t.getDrawingBufferSize(Se),c.uEkr.value.x=Se.x,c.uEkr.value.y=Se.y,Ur.forEach((Q,j)=>{Q.w=Ft?.62:1,Q.h=Ft?2:2.5,Q.x=Md(Q.z)+(Ft?.78:1.8),c.uDni.value[j].set(/[?&]bezcifr=1/.test(location.search)?999:Q.x,Q.z,Q.w,Q.h)});let k=scrollY;pe=Te.map(Q=>Q.getBoundingClientRect().top+k),St=Te.map(Q=>Q.offsetHeight),Dt(Ft),Mt(.95,0),se.razmer(L,y,Ft,U);{let Q=qe(Ft?.1:.2,Ft?-.3:-.4);Q&&!Ti&&(c.uNerpaL.value.set(Q.qx,Q.qz,Ft?1:1.25,1),de.set(Q.qx,Q.qz))}cn()}let dt=()=>{let y=scrollY,U=Te.length-1;for(;U>0&&y<pe[U];)U--;return Math.min(10,U+en((y-pe[U])/St[U],0,1))},lt=new Wn(0,0,0,"YXZ"),_t=0,yt=0,X=0,K=0;function Mt(y,U,k=0){let[Q,j,Y,bt,Lt,Ot]=yd.map(ee=>ee(y)),Ht=Vt(2,2.3,y)*(1-Vt(5.2,5.5,y)),Tt=1-Vt(1.3,1.9,y)*.5;u.position.set(Q+X*.1*Tt+Ht*.05*Math.sin(U*.4),j+Ht*.05*Math.sin(U*.53),Y);let Bt=bt;if(Ft&&y>2&&y<3){let ee=Vt(2,2.2,y)*(1-Vt(2.8,3,y));u.position.x-=.3*ee,Lt+=6*ee}else y>1.8&&y<3&&(Lt+=8*Vt(1.8,2.05,y)*(1-Vt(2.7,3,y)));Ft&&(u.position.x-=.6*Vt(5.97,6.2,y)*(1-Vt(6.9,7.1,y)),Bt+=y>5.6&&y<5.97?2:0);let Gt=k>6.5&&k<7.5?Vt(6.62,6.97,k):0;if(Gt){let ee=u.position.z+15;u.position.set(Mn(u.position.x,.06,Gt),Mn(u.position.y,1.42,Gt),-15+ee*Math.pow(2/ee,Gt)),Bt=Mn(Bt,0,Gt),Lt=Mn(Lt,0,Gt)}let we=(1-Vt(.35,1,y))*(1-Gt);lt.set((Bt+K*Mn(1.2,5,we))*Math.PI/180,(Lt-X*Mn(1.6,10,we))*Math.PI/180,(Ot+Ht*.8*Math.sin(U*.37))*Math.PI/180),u.quaternion.setFromEuler(lt),u.updateMatrixWorld()}t.autoClear=!1;let Nt=Te.map(y=>y.querySelector(".tx,#forma")),C=[...document.querySelectorAll("#dni li")],at=hi(".tx2"),gt=hi("#vhodit"),R=hi("#dymka"),D=document.body,W=[[-1,.45],[1.22,1.66],[2.18,2.5],[3.2,3.68],[4.14,4.78],[5.12,5.7],[6.2,6.39,.06],[7.08,7.76],[8.02,8.76],[9.42,11]],tt=(y,U)=>{U=U<.04?"0.00":U.toFixed(2),y.dataset.o!==U&&(y.dataset.o=U,y.style.setProperty("--o",U),y.style.visibility=U==="0.00"?"hidden":"visible")},F=hi("#poloska"),mt=C.map((y,U)=>{let k=document.createElement("button"),Q=document.createElement("span");return k.type="button",Q.textContent=y.querySelector("b").textContent,k.append(Q),k.addEventListener("click",()=>{let j=8.12;for(let Y=8.12;Y<8.99;Y+=.005)yd[2](Fr(Y))>=Ur[U].z+6.4&&(j=Y);scrollTo({top:pe[8]+(j-8)*St[8],behavior:"smooth"})}),F.append(k),k}),st=-1;function rt(y){let U=Vt(8.06,8.12,y)*(1-Vt(8.82,8.88,y));if(tt(F,U),U>0){let k=0;Ur.forEach((Q,j)=>{u.position.z-Q.z<11.4&&(k=j)}),k!==st&&(st=k,mt.forEach((Q,j)=>{Q.classList.toggle("tut",j===k),j===k?Q.setAttribute("aria-current","step"):Q.removeAttribute("aria-current")}))}}function vt(y,U){rt(y);let k=null,Q=0,j=(Y,bt)=>{bt>Q&&(Q=bt,k=Y)};W.forEach((Y,bt)=>{if(!Y)return;let Lt=Vt(Y[0],Y[0]+.1,y)*(1-Vt(Y[1],Y[1]+(Y[2]||.1),y));tt(Nt[bt],Lt),j(Nt[bt],Vt(Y[0]-.1,Y[0]+.05,y)*(1-Vt(Y[1]+.05,Y[1]+.18,y)))});{let Y=Vt(6.5,6.57,y)*(1-Vt(6.69,6.76,y));tt(at,Y),j(at,Y)}{let Y=Vt(9.04,9.12,y)*(1-Vt(9.3,9.38,y));tt(gt,Y),j(gt,Y)}D.classList.toggle("konec",y>9.5);{let Y=Vt(7.86,7.94,y)*(1-Vt(8.02,8.1,y)),bt=Vt(8.85,8.912,y)*(1-Vt(8.93,9.03,y)),Lt=Ft?Vt(9.33,9.42,y):0;tt(R,Math.max(Y,bt*.5,Lt)),R.classList.toggle("temno",y>7.5&&y<8.4),R.classList.toggle("den",y>8.4&&y<9.2),R.classList.toggle("pol",y>=9.2)}if(D.classList.toggle("nachalo-tut",y<.7),C.forEach((Y,bt)=>{let Lt=Ur[bt],Ot=u.position.z-Lt.z;Lt.h=Math.max(Ft?2:2.5,en(Ot,0,12)*(Ft?.3:.39)),c.uDni.value[bt].w=Lt.h;let Ht=U>6&&Ot>1?Vt(11.5,10.7,Ot)*Vt(4.2,5,Ot)*(bt?1:Ft?Vt(6.195,6.22,U):Vt(6.195,6.215,U)):0;if(Ht>0){let Tt=1e9,Bt=-1e9,Gt=-1e9,we=1e9,ee=-1e9;for(let me=0;me<4;me++){jt.set(Lt.x+(me&1?1:-1)*Lt.w*.8,0,Lt.z+(me&2?1:-1)*Lt.h*.75).project(u);let Ee=(jt.x*.5+.5)*L,dn=(.5-jt.y*.5)*_e;Tt=Math.min(Tt,Ee),Bt=Math.max(Bt,Ee),me&2||(Gt=Math.max(Gt,Ee)),we=Math.min(we,dn),ee=Math.max(ee,dn)}Ft&&(Ht=Vt(11.5,10.7,Ot)*Vt(4.2,5,Ot)*(bt?1:Vt(6.195,6.22,U))),Ht*=1-Vt(8.8,8.86,y);let Be=Ft?Tt+14:Gt+.55*(Math.min(Bt,L+200)-Gt)+88,Ue=Ft?ee+(bt?26:70):Mn(we-30,we-Y.offsetHeight-28,Vt(-10,60,Be-(L-Y.offsetWidth-20))),hn=L-Y.offsetWidth-20,ie=_e-Y.offsetHeight-(Ft?84:118),Ae=Ft?20:en(Be,20,hn),He=Ft?160:Math.min(Ue,ie);Ft||(Ht*=Vt(84,110,Ue)),Y.style.transform=`translate(${Ae.toFixed(1)}px,${He.toFixed(1)}px)`}tt(Y,Ht),j(Y,Ht*.8)}),k){let Y=k.getBoundingClientRect(),bt=k===Nt[0],Lt=k===Nt[1]?1.3:1,Ot=c.uTen.value,Ht=L,Tt=i.clientHeight||_e;Ot.set((Y.left+Y.width/2)/Ht,1-(Y.top+Y.height/2)/Tt,bt?1.2:(Y.width*.5+(Ft?190:290))*Lt/Ht,(Y.height*.5+(Ft?115:165))*Lt/Tt),k.id&&(Ot.x=Ft?.5:.12,Ot.z=Ft?1.2:.62,Ot.y=.32,Ot.w=.74)}c.uEkr.value.z=Q*(k&&k.id?1:.96),c.uVerh.value=Vt(.8,1,U)}let xt=0,ht=0,Yt=0,Wt=!1,re=0,oe=0,ge=0,Oe=!1,An=0,Ti=!1,Ns=!1,Us=new B;function Fs(y,U){let k=c;k.uT.value=oe,k.uTih.value=y<3?Vt(.55,.95,y):0,k.uIney.value=y<2?Vt(1,1.16,y)*(1-Vt(1.46,1.6,y)):0,k.uPlot.value=Vt(1.42,1.52,y),g.value=Vt(1.44,1.56,y);let Q=y>4.7?1:0,j=y>6.095?Math.max(.45,Vt(6.12,6.8,y)):0;k.uNoch.value=Q*(1-j*.62),k.uRassvet.value=j,y>6.4&&(k.uNoch.value=Math.max(.38,k.uNoch.value)),k.uSvet.value=y<4.7?1-Vt(3.95,4.38,y)*.985:Mn(.02,1,Vt(4.58,4.96,y)),k.uRost.value=Q?0:Vt(.62,1.42,y)*.95+Vt(1.42,1.6,y)*.15,k.uSlK.value=0,k.uTeplo.value=Q*Vt(4.95,5.5,y)*(1-Vt(6.35,6.6,y)*.9),k.uPut.value=y<5.9?5:Mn(-6,u.position.z-11.5,Vt(5.95,6.25,y)),y>6.9&&(k.uPut.value=Math.max(k.uPut.value,-90));let Y=u.position.y,bt=Y<Hc;I.visible=Y>-.05&&Y<40,E.visible=Y<-.05&&(Y>-9.5||y>4.7),T.visible=E.visible,v.visible=(Y>-9.5||y>4.7)&&y<6.05,z.visible=!bt&&y>1.35&&y<6.05;let Lt=en((y-1.4)/.52);V.forEach(Bt=>{let Gt=en((Lt-Bt.z)/.52);Bt.g.visible=y<3.1&&Y>-5;let we=Math.pow(en(Gt*1.5),1.6),ee=Vt(.58,1,Gt),Be=Bt.a+(P(Bt.i+5)-.5)*.7,Ue=Vt(1.88,2.24,y),hn=ee*(1.9+P(Bt.i+2)*1.5)*(1+Ue*.3+2.6*Vt(2.06,2.36,y)),ie=1-Ue*.15,Ae=Bt.c[1]+Math.sin(Be)*(1.9+P(Bt.i+2)*1.5)>-1.4||!Ft&&(Bt.i===1||Bt.i===6);Bt.g.scale.setScalar(Mn(1,Ae?.001:.42+P(Bt.i+12)*.6,Ue)*(1-.999*Vt(2.12,2.3,y))),Bt.g.position.set(Bt.c[0]+Math.cos(Be)*hn,Mn(-.45-we*(1.5+P(Bt.i+7)*.5),-1.62-P(Bt.i+7)*.35,Ue)-(Gt>0?.02*Math.sin(oe*.8+Bt.i)*Gt:0),Bt.c[1]+Math.sin(Be)*hn);let He=we*(.35+P(Bt.i+3)*.5)+ee*(.3+P(Bt.i)*.6);Bt.g.rotation.set(Math.sin(Be)*He*ie,ee*(P(Bt.i+1)-.5)*1.6,-Math.cos(Be)*He*ie)}),nt.forEach(Bt=>{let Gt=en((y-1.44-P(Bt.i+3)*.05)/.2);Bt.g.visible=Gt>0&&Y>-.3&&y<6.4;let we=Mn(.9,Bt.r,Gt);Bt.g.position.set(Dr+Math.cos(Bt.a)*we,.45*Bt.k*.42*.62+Math.sin(Gt*Math.PI)*(.35+P(Bt.i)*.45),Nr+Math.sin(Bt.a)*we),Bt.g.rotation.set((1-Gt)*5*(P(Bt.i+6)-.3),Bt.i+(1-Gt)*3,(1-Gt)*4*P(Bt.i+8))}),Z.forEach(Bt=>Bt.visible=bt&&Y>-10&&y<5.4),O.position.copy(u.position);let Ot=Ft?y<2.16?.392*en((y-2.02)/.14):y<2.54?.392+.03*(y-2.16)/.38:.422+.578*en((y-2.54)/.3):en((y-2.02)/1.06);if($.visible=y>2.02&&y<3.08&&!window.BEZL,$.visible){let Bt=.16*Math.sin(oe*.31),Gt=Ot+Bt*.1,we=Ee=>[Mn(5.2,-6.2,Ee),-2.24+.55*Math.sin(Ee*3.6+.4)-.1*Ee,-5.2+(Ft?1.35:3.1)*Math.exp(-Math.pow((Ee-.56)/.26,2))],ee=we(Gt),Be=we(Gt+.012),Ue=Be[0]-ee[0],hn=Be[1]-ee[1],ie=Be[2]-ee[2];Ft&&(ee[0]*=.72),$.position.set(ee[0],ee[1]+(Ft?.62:.53),ee[2]),$.rotation.set(0,Math.atan2(ie,-Ue)*.8,0),$.rotation.z=-Math.atan2(hn,Math.hypot(Ue,ie))*.9-se.kuv;let Ae=we(Gt+.05),He=Math.atan2(Ae[2]-Be[2],-(Ae[0]-Be[0]))-Math.atan2(ie,-Ue);ct.value=en(-He*1.4,-.7,.7)+.06*Math.sin(oe*.7),J.value=.22*Math.sin(oe*1.35)+.12;let me=Ft?1:1.08;$.scale.setScalar(me)}it.visible=y>2.7&&y<4.62,k.uFonarK.value=1.5*Vt(3.05,3.4,y)*(1-Vt(4.2,4.5,y)*.75)*(y<4.7?1:0),k.uFonar.value.lerp(xe(Ft&&!wi?.1*Math.sin(oe*.5):_t,Ft&&!wi?-.15:yt),1-Math.exp(-U*5)).normalize(),te.visible=Q>0&&Y>-2&&y<6.06;let Ht=k.uNerpaL.value,Tt=1-Math.exp(-U*1.3);Ht.x+=(de.x-Ht.x)*Tt,Ht.y+=(de.y-Ht.y)*Tt,Ht.w=Vt(.35,.7,y)*(1-Vt(1.28,1.4,y))}let wi=!1,ln=null,Ei=0,Ai=(y,U,k)=>(jt.set(y,U,k).project(u),[jt.x*.5+.5,jt.y*.5+.5]);function Os(y){let U=i.clientHeight||_e,k=null,Q=null;if(xt>6.6&&xt<7.5){let Y=Ai(-.75,.37,-15),bt=Ai(.85,2.47,-15);k=[(Y[0]+bt[0])/2,(Y[1]+bt[1])/2,(bt[0]-Y[0])/2,(bt[1]-Y[1])/2]}jt.set(0,0,-1).applyQuaternion(u.quaternion);let j=Ai(u.position.x+jt.x*900,u.position.y,u.position.z+jt.z*900);if($.visible){let Y=Ai($.position.x,$.position.y,$.position.z),bt=u.position.distanceTo($.position),Lt=.85*$.scale.x/bt/Math.tan(u.fov*Math.PI/360)*U/2,Ot=Y[0]*L,Ht=(1-Y[1])*U,Tt=jt.z<1&&Ot>20&&Ot<L-20&&Ht>60&&Ht<U-60&&xt<2.54;Q={x:Ot,y:Ht,r:Lt,vid:Tt,o:Tt?1:0}}se.kadr({p:xt,t:oe,dt:y,dver:k,gor:(1-j[1])*U,mx:_t,my:yt,nr:Q,gl:Hc-u.position.y}),t.clear(),se.plotno||t.render(d,u),t.render(se.S2,se.K2)}let Bs=y=>{try{Zo(y)}catch(U){_(U)}};function Zo(y){if(!Oe)return;let U=y-Yt>4e3;if(U&&y-re<30)return void requestAnimationFrame(Bs);U||x(y-re);let k=Math.min(.5,(y-re)/1e3||.016);re=y,oe+=Math.min(k,.1);let Q=dt(),j=Q-xt;xt+=j*(1-Math.exp(-k*5.5)),Math.abs(j)<2e-4&&(xt=Q),ht=Fr(xt);let Y=1-Math.exp(-k*3),bt=X,Lt=K;if(X+=(_t-X)*Y,K+=(yt-K)*Y,Mt(ht,oe,xt),Fs(ht,k),ne(k),vt(xt,ht),Os(k),i.dataset.kadr=++ge,ge<200&&xt>.7&&D.classList.add("srazu"),ge===1){if(e)throw Error(e);D.classList.add("gotov"),setTimeout(et,60)}if(!Wt&&xt>1.06&&xt<1.4&&(Wt=!0,N()),An=Math.abs(Q-xt)>1e-4||Ct.length||Qt||Math.abs(X-bt)+Math.abs(K-Lt)>2e-4||xt<8||xt>8.84||se.zhivo?0:An+1,An>4||document.hidden){Oe=!1;return}requestAnimationFrame(Bs)}let $i=location.hash==="#kadr";function cn(){An=0,Yt=performance.now(),!($i||Oe||document.hidden||!L)&&(Oe=!0,re=Yt,requestAnimationFrame(Bs))}let _=y=>{console.warn(y),Oe=!1,Ds.className="static"};function N(){if(Ti)return;let y=0,U=15,k=Ft?.1:.2,Q=Ft?-.42:-.44,j=setInterval(()=>{if(Ti||y>=U)return clearInterval(j);let Y=y/U*6.283,bt=y/U;De(k+Math.cos(Y*1)*(Ft?.26:.13)*bt,Q+Math.sin(Y)*.13*bt,4.2,!0),y++},70)}async function et(){if(Ns)return;Ns=!0;let y=Ft?"-m":"";for(let[U,k,Q,j]of[["zPryzhok","n-pryzhok"],["zOmul","omul"],["zSmotrit","n-smotrit"],["tTorec","torec",!0,4],["tNerpa","nerpa"],["zSpina","n-spina"],["tGub","gubki"],["tGubG","gubki-g"],["tKam","kamni",!0,4],["tKamG","kamni-g",!0],["zGubka","v3"],["zDrap","v0"],["zKlad","v2"],["zHarius","harius"],["tDno","dno"],["tDnoG","dno-g"],["zSig","sig"],["zOsetr","osetr"],["zShiro","shirokolobka"],["zBoko","bokoplav"],["zUlitka","ulitka"],["tDno2","dno2"],["tDno2G","dno2-g"],["zGolom","golomyanka"],["tNoch","nebo"],["tShA","yurty"],["tShB","shater-b"],["tShC","shater-c"],["tYurta","yurta"],["tYurtaG","yurta-g"],["tPoydem","poydem"+y]])await a(o[U],k,Q,j),$i||await new Promise(Y=>setTimeout(Y,24));t.compileAsync&&!$i&&(await t.compileAsync(d,u),await t.compileAsync(se.S2,se.K2)),Ds.dataset.vse=1,cn()}let H=hi("#ruka"),q=y=>{_t=y.clientX/L*2-1,yt=1-y.clientY/_e*2};addEventListener("pointermove",y=>{q(y),ln!==null&&y.buttons&&(Ei+=Math.abs(y.clientX-ln),Ei>6&&se.tyani(y.clientX-ln),ln=y.clientX),wi=!0,(y.pointerType==="mouse"||y.buttons)&&(!y.target.closest||!y.target.closest("form,header"))&&De(_t,yt),cn()},{passive:!0}),addEventListener("click",y=>{Ei>12&&y.detail&&y.target.closest?.(".zh")&&(y.stopPropagation(),y.preventDefault()),Ei=0},!0),addEventListener("pointerdown",y=>{Ei=0,y.target.closest?.(".zh")&&(ln=y.clientX)}),H.addEventListener("click",y=>{se.tap(y.clientX,y.clientY),cn()}),addEventListener("pointerup",()=>ln=null),addEventListener("pointercancel",()=>ln=null),H.addEventListener("pointerdown",y=>{q(y),ln=y.clientX,wi=!0,De(_t,yt,3),cn()});let wt=0,zt=-.35;H.addEventListener("keydown",y=>{let U={ArrowLeft:[-.07,0],ArrowRight:[.07,0],ArrowUp:[0,.08],ArrowDown:[0,-.08]}[y.key];!U||ht>1.35||(y.preventDefault(),wt=en(wt+U[0],-.9,.9),zt=en(zt+U[1],-.9,.5),_t=wt*.5,yt=zt*.5,De(wt,zt,3.4))}),addEventListener("scroll",cn,{passive:!0}),document.addEventListener("visibilitychange",cn);let Et=0;addEventListener("resize",()=>{if(Ft&&innerWidth===Et&&Math.abs(innerHeight-_e)<130){_e=innerHeight;return}Et=innerWidth,G()}),document.querySelectorAll('a[href^="#"]').forEach(y=>y.addEventListener("click",U=>{let k=hi(y.hash);if(!k)return;U.preventDefault();let Q=Te.indexOf(k);D.classList.add("skachok"),setTimeout(()=>{scrollTo(0,pe[Q]+St[Q]*(Q===0?0:Q>8?.56:Q===6?.3:.26)),xt=dt(),ht=Fr(xt),cn(),setTimeout(()=>D.classList.remove("skachok"),120),Q===9?(tt(hi("#forma"),1),hi("#imya").focus({preventScroll:!0})):H.focus({preventScroll:!0})},300)})),i.addEventListener("webglcontextlost",y=>{y.preventDefault(),_("\u043A\u043E\u043D\u0442\u0435\u043A\u0441\u0442 \u043F\u043E\u0442\u0435\u0440\u044F\u043D")}),await Promise.all([a(o.tLed,"led",!0,s),a(o.tPuz,"puzyri",!0,4),a(o.tDen,innerWidth<700?"gory-m":"gory"),a(o.tLico,"lico")]),$i&&(await et(),window.kadrP=(y,U=3,k)=>{let Q=Math.min(9,y|0);if(scrollTo(0,pe[Q]+(y-Q)*St[Q]),xt=y,ht=Fr(y),X=_t,K=yt,Mt(ht,U,y),Ct=[],k)for(let[Y,bt,Lt]of k)be=null,De(Y,bt,9),Ct.length&&(Ct[Ct.length-1].t=2,Lt&&(Ct[Ct.length-1].r*=Lt));Qt=!0;for(let Y=0;Y<9;Y++)Fs(ht,1);ne(0),vt(y,ht);let j=window.KSH||40;for(let Y=0;Y<j;Y++)oe=U-(j-Y)*.05,Y<j-1&&se.kadr({p:y,t:oe,dt:.05,dver:null,gor:Je(),mx:_t,my:yt,nr:null,gl:Hc-u.position.y});return oe=U,Os(.05),t.getContext().readPixels(0,0,1,1,6408,5121,new Uint8Array(4)),D.classList.add("srazu","gotov"),e}),G(),xt=dt(),ht=Fr(xt),Et=innerWidth,new ResizeObserver(()=>{let y=scrollY;pe=Te.map(U=>U.getBoundingClientRect().top+y),St=Te.map(U=>U.offsetHeight)}).observe(D)}Ds.className==="live"&&ux().catch(i=>{console.error(i),Ds.className="static"});})();
