(()=>{var Sd=Object.defineProperty;var bd=(i,t)=>{for(var e in t)Sd(i,e,{get:t[e],enumerable:!0})};var Ah=0,Ll=1,Rh=2;var yr=1,Ch=2,As=3,Ai=0,tn=1,We=2,qi=0,Rs=1,Mr=2,Dl=3,Nl=4,Ph=5;var Yi=100,Ih=101,Lh=102,Dh=103,Nh=104,Uh=200,Fh=201,Oh=202,Bh=203,Ul=204,Fl=205,zh=206,kh=207,Gh=208,Vh=209,Hh=210,Wh=211,Xh=212,qh=213,Yh=214,ga=0,va=1,xa=2,vs=3,_a=4,ya=5,Ma=6,Sa=7,Ol=0,Zh=1,Kh=2,jn=0,Bl=1,zl=2,kl=3,Gl=4,Vl=5,Hl=6,Wl=7;var Xl=300,fi=301,Ri=302,Sr=303,br=304,Fi=1e3,Cn=1001,ba=1002,ze=1003,Qa=1004;var ql=1005;var Ke=1006,Jh=1007;var pi=1008;var bn=1009,Yl=1010,Zl=1011,Cs=1012,ja=1013,kn=1014,In=1015,Gn=1016,to=1017,eo=1018,Zi=1020,Kl=35902,Jl=35899,$l=1021,Ql=1022,Vn=1023,Kn=1026,ti=1027,jl=1028,no=1029,Ci=1030,io=1031;var so=1033,Tr=33776,wr=33777,Er=33778,Ar=33779,ro=35840,ao=35841,oo=35842,lo=35843,co=36196,ho=37492,uo=37496,fo=37488,po=37489,Rr=37490,mo=37491,go=37808,vo=37809,xo=37810,_o=37811,yo=37812,Mo=37813,So=37814,bo=37815,To=37816,wo=37817,Eo=37818,Ao=37819,Ro=37820,Co=37821,Po=36492,Io=36494,Lo=36495,Do=36283,No=36284,Cr=36285,Uo=36286;var Ks=2300,Ta=2301,pa=2302,Sl=2303,bl=2400,Tl=2401,wl=2402;var $h=3200;var tc=0,Qh=1,Hn="",_n="srgb",Oi="srgb-linear",Js="linear",Ae="srgb";var ma=7680;var jh=519,tu=512,eu=513,nu=514,ec=515,iu=516,su=517,nc=518,ic=519,ru=35044;var mi="300 es",Pn=2e3,$s=2001;function Td(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var wd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(wd.Float16Array=Float16Array);function Ed(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function au(){let i=Qs("canvas");return i.style.display="block",i}var Yc={},xs=null;function sc(...i){let t="THREE."+i.shift();xs?xs("log",t,...i):console.log(t,...i)}function ou(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qt(...i){i=ou(i);let t="THREE."+i.shift();if(xs)xs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function te(...i){i=ou(i);let t="THREE."+i.shift();if(xs)xs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Zn(...i){let t=i.join(" ");t in Yc||(Yc[t]=!0,Qt(...i))}function lu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var cu={[ga]:ga,[xa]:Ma,[_a]:_a,[vs]:ya,[va]:va,[Ma]:xa,[Sa]:Sa,[ya]:vs},Jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zc=1234567,Xs=Math.PI/180,_s=180/Math.PI;function Ki(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function me(i,t,e){return Math.max(t,Math.min(e,i))}function rc(i,t){return(i%t+t)%t}function Ad(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Rd(i,t,e){return i!==t?(e-i)/(t-i):0}function qs(i,t,e){return(1-e)*i+e*t}function Cd(i,t,e,n){return qs(i,t,1-Math.exp(-e*n))}function Pd(i,t=1){return t-Math.abs(rc(i,t*2)-t)}function Id(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ld(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Dd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Nd(i,t){return i+Math.random()*(t-i)}function Ud(i){return i*(.5-Math.random())}function Fd(i){i!==void 0&&(Zc=i);let t=Zc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Od(i){return i*Xs}function Bd(i){return i*_s}function zd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function kd(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Pr(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Gd(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*m,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*m,o*c);break;case"ZYZ":i.set(l*m,l*f,o*h,o*c);break;default:Qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ac(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ac(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function uu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ac(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var oc={DEG2RAD:Xs,RAD2DEG:_s,generateUUID:Ki,clamp:me,euclideanModulo:rc,mapLinear:Ad,inverseLerp:Rd,lerp:qs,damp:Cd,pingpong:Pd,smoothstep:Id,smootherstep:Ld,randInt:Dd,randFloat:Nd,randFloatSpread:Ud,seededRandom:Fd,degToRad:Od,radToDeg:Bd,isPowerOfTwo:zd,ceilPowerOfTwo:kd,floorPowerOfTwo:Pr,setQuaternionFromProperEuler:Gd,normalize:uu,denormalize:hu},fc=class fc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};fc.prototype.isVector2=!0;var Bt=fc,$n=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],m=r[a+2],M=r[a+3];if(d!==M||l!==u||c!==f||h!==m){let g=l*u+c*f+h*m+d*M;g<0&&(u=-u,f=-f,m=-m,M=-M,g=-g);let p=1-o;if(g<.9995){let S=Math.acos(g),E=Math.sin(S);p=Math.sin(p*S)/E,o=Math.sin(o*S)/E,l=l*p+u*o,c=c*p+f*o,h=h*p+m*o,d=d*p+M*o}else{l=l*p+u*o,c=c*p+f*o,h=h*p+m*o,d=d*p+M*o;let S=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=S,c*=S,h*=S,d*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*d+l*f-c*u,t[e+1]=l*m+h*u+c*d-o*f,t[e+2]=c*m+h*f+o*u-l*d,t[e+3]=h*m-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},pc=class pc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Qo.copy(this).projectOnVector(t),this.sub(Qo)}reflect(t){return this.sub(Qo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};pc.prototype.isVector3=!0;var B=pc,Qo=new B,Kc=new $n,mc=class mc{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],M=s[0],g=s[3],p=s[6],S=s[1],E=s[4],b=s[7],P=s[2],A=s[5],v=s[8];return r[0]=a*M+o*S+l*P,r[3]=a*g+o*E+l*A,r[6]=a*p+o*b+l*v,r[1]=c*M+h*S+d*P,r[4]=c*g+h*E+d*A,r[7]=c*p+h*b+d*v,r[2]=u*M+f*S+m*P,r[5]=u*g+f*E+m*A,r[8]=u*p+f*b+m*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,m=e*d+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/m;return t[0]=d*M,t[1]=(s*c-h*n)*M,t[2]=(o*n-s*a)*M,t[3]=u*M,t[4]=(h*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=f*M,t[7]=(n*l-c*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jo.makeScale(t,e)),this}rotate(t){return Zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jo.makeRotation(-t)),this}translate(t,e){return Zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};mc.prototype.isMatrix3=!0;var ne=mc,jo=new ne,Jc=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$c=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vd(){let i={enabled:!0,workingColorSpace:Oi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ae&&(s.r=hi(s.r),s.g=hi(s.g),s.b=hi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ae&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hn?Js:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Oi]:{primaries:t,whitePoint:n,transfer:Js,toXYZ:Jc,fromXYZ:$c,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:t,whitePoint:n,transfer:Ae,toXYZ:Jc,fromXYZ:$c,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),i}var _e=Vd();function hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ns,wa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ns===void 0&&(ns=Qs("canvas")),ns.width=t.width,ns.height=t.height;let s=ns.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ns}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=hi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hi(e[n]/255)*255):e[n]=hi(e[n]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hd=0,ys=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=Ki(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(tl(s[a].image)):r.push(tl(s[a]))}else r=tl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function tl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var Wd=0,el=new B,je=class i extends Jn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Cn,s=Cn,r=Ke,a=pi,o=Vn,l=bn,c=i.DEFAULT_ANISOTROPY,h=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=Ki(),this.name="",this.source=new ys(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(el).x}get height(){return this.source.getSize(el).y}get depth(){return this.source.getSize(el).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fi:t.x=t.x-Math.floor(t.x);break;case Cn:t.x=t.x<0?0:1;break;case ba:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fi:t.y=t.y-Math.floor(t.y);break;case Cn:t.y=t.y<0?0:1;break;case ba:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=Xl;je.DEFAULT_ANISOTROPY=1;var gc=class gc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=me(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],M=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-M)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+M)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,b=(f+1)/2,P=(p+1)/2,A=(h+u)/4,v=(d+M)/4,T=(m+g)/4;return E>b&&E>P?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=A/n,r=v/n):b>P?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=A/s,r=T/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=v/r,s=T/r),this.set(n,s,r,e),this}let S=Math.sqrt((g-m)*(g-m)+(d-M)*(d-M)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(g-m)/S,this.y=(d-M)/S,this.z=(u-h)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};gc.prototype.isVector4=!0;var ge=gc,Ea=class extends Jn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new je({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ys(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends Ea{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},js=class extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ze,this.minFilter=ze,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Aa=class extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ze,this.minFilter=ze,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var $a=class $a{constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,m,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,m,M,g)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,m,M,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=M,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $a().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/is.setFromMatrixColumn(t,0).length(),r=1/is.setFromMatrixColumn(t,1).length(),a=1/is.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,m=o*h,M=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=u-M*c,e[9]=-o*l,e[2]=M-u*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,m=c*h,M=c*d;e[0]=u+M*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=M+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,m=c*h,M=c*d;e[0]=u-M*o,e[4]=-a*d,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=M-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,m=o*h,M=o*d;e[0]=l*h,e[4]=m*c-f,e[8]=u*c+M,e[1]=l*d,e[5]=M*c+u,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,m=o*l,M=o*c;e[0]=l*h,e[4]=M-u*d,e[8]=m*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+m,e[10]=u-M*d}else if(t.order==="XZY"){let u=a*l,f=a*c,m=o*l,M=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+M,e[5]=a*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=o*h,e[10]=M*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xd,t,qd)}lookAt(t,e,n){let s=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),xi.crossVectors(n,vn),xi.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),xi.crossVectors(n,vn)),xi.normalize(),zr.crossVectors(vn,xi),s[0]=xi.x,s[4]=zr.x,s[8]=vn.x,s[1]=xi.y,s[5]=zr.y,s[9]=vn.y,s[2]=xi.z,s[6]=zr.z,s[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],M=n[6],g=n[10],p=n[14],S=n[3],E=n[7],b=n[11],P=n[15],A=s[0],v=s[4],T=s[8],z=s[12],C=s[1],G=s[5],$=s[9],F=s[13],X=s[2],Y=s[6],rt=s[10],q=s[14],at=s[3],j=s[7],lt=s[11],Nt=s[15];return r[0]=a*A+o*C+l*X+c*at,r[4]=a*v+o*G+l*Y+c*j,r[8]=a*T+o*$+l*rt+c*lt,r[12]=a*z+o*F+l*q+c*Nt,r[1]=h*A+d*C+u*X+f*at,r[5]=h*v+d*G+u*Y+f*j,r[9]=h*T+d*$+u*rt+f*lt,r[13]=h*z+d*F+u*q+f*Nt,r[2]=m*A+M*C+g*X+p*at,r[6]=m*v+M*G+g*Y+p*j,r[10]=m*T+M*$+g*rt+p*lt,r[14]=m*z+M*F+g*q+p*Nt,r[3]=S*A+E*C+b*X+P*at,r[7]=S*v+E*G+b*Y+P*j,r[11]=S*T+E*$+b*rt+P*lt,r[15]=S*z+E*F+b*q+P*Nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],M=t[7],g=t[11],p=t[15],S=l*f-c*u,E=o*f-c*d,b=o*u-l*d,P=a*f-c*h,A=a*u-l*h,v=a*d-o*h;return e*(M*S-g*E+p*b)-n*(m*S-g*P+p*A)+s*(m*E-M*P+p*v)-r*(m*b-M*A+g*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],M=t[13],g=t[14],p=t[15],S=e*o-n*a,E=e*l-s*a,b=e*c-r*a,P=n*l-s*o,A=n*c-r*o,v=s*c-r*l,T=h*M-d*m,z=h*g-u*m,C=h*p-f*m,G=d*g-u*M,$=d*p-f*M,F=u*p-f*g,X=S*F-E*$+b*G+P*C-A*z+v*T;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/X;return t[0]=(o*F-l*$+c*G)*Y,t[1]=(s*$-n*F-r*G)*Y,t[2]=(M*v-g*A+p*P)*Y,t[3]=(u*A-d*v-f*P)*Y,t[4]=(l*C-a*F-c*z)*Y,t[5]=(e*F-s*C+r*z)*Y,t[6]=(g*b-m*v-p*E)*Y,t[7]=(h*v-u*b+f*E)*Y,t[8]=(a*$-o*C+c*T)*Y,t[9]=(n*C-e*$-r*T)*Y,t[10]=(m*A-M*b+p*S)*Y,t[11]=(d*b-h*A-f*S)*Y,t[12]=(o*z-a*G-l*T)*Y,t[13]=(e*G-n*z+s*T)*Y,t[14]=(M*E-m*P-g*S)*Y,t[15]=(h*P-d*E+u*S)*Y,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,m=r*d,M=a*h,g=a*d,p=o*d,S=l*c,E=l*h,b=l*d,P=n.x,A=n.y,v=n.z;return s[0]=(1-(M+p))*P,s[1]=(f+b)*P,s[2]=(m-E)*P,s[3]=0,s[4]=(f-b)*A,s[5]=(1-(u+p))*A,s[6]=(g+S)*A,s[7]=0,s[8]=(m+E)*v,s[9]=(g-S)*v,s[10]=(1-(u+M))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=is.set(s[0],s[1],s[2]).length(),o=is.set(s[4],s[5],s[6]).length(),l=is.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Nn.copy(this);let c=1/a,h=1/o,d=1/l;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=d,Nn.elements[9]*=d,Nn.elements[10]*=d,e.setFromRotationMatrix(Nn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Pn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),m,M;if(l)m=r/(a-r),M=a*r/(a-r);else if(o===Pn)m=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===$s)m=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Pn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),m,M;if(l)m=1/(a-r),M=a/(a-r);else if(o===Pn)m=-2/(a-r),M=-(a+r)/(a-r);else if(o===$s)m=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};$a.prototype.isMatrix4=!0;var Oe=$a,is=new B,Nn=new Oe,Xd=new B(0,0,0),qd=new B(1,1,1),xi=new B,zr=new B,vn=new B,Qc=new Oe,jc=new $n,Qn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(me(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-me(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Qc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jc.setFromEuler(this),this.setFromQuaternion(jc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var tr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Yd=0,th=new B,ss=new $n,ri=new Oe,kr=new B,ks=new B,Zd=new B,Kd=new $n,eh=new B(1,0,0),nh=new B(0,1,0),ih=new B(0,0,1),sh={type:"added"},Jd={type:"removed"},rs={type:"childadded",child:null},nl={type:"childremoved",child:null},il=!0,sl=!0,zn=class i extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new Qn,n=new $n,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Oe},normalMatrix:{value:new ne}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=il,this.matrixWorldAutoUpdate=sl,this.matrixWorldNeedsUpdate=!1,this.layers=new tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.multiply(ss),this}rotateOnWorldAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.premultiply(ss),this}rotateX(t){return this.rotateOnAxis(eh,t)}rotateY(t){return this.rotateOnAxis(nh,t)}rotateZ(t){return this.rotateOnAxis(ih,t)}translateOnAxis(t,e){return th.copy(t).applyQuaternion(this.quaternion),this.position.add(th.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(eh,t)}translateY(t){return this.translateOnAxis(nh,t)}translateZ(t){return this.translateOnAxis(ih,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?kr.copy(t):kr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(ks,kr,this.up):ri.lookAt(kr,ks,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),ss.setFromRotationMatrix(ri),this.quaternion.premultiply(ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sh),rs.child=t,this.dispatchEvent(rs),rs.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jd),nl.child=t,this.dispatchEvent(nl),nl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sh),rs.child=t,this.dispatchEvent(rs),rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,t,Zd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,Kd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),il}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),il=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sl=t}};zn.DEFAULT_UP=new B(0,1,0);var un=class extends zn{constructor(){super(),this.isGroup=!0,this.type="Group"}},$d={type:"move"},Ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let g=e.getJointPose(M,n),p=this._getHandJoint(c,M);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($d)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new un;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},Ii={h:0,s:0,l:0};function rl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Me=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_n){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=_e.workingColorSpace){if(t=rc(t,1),e=me(e,0,1),n=me(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=rl(a,r,t+1/3),this.g=rl(a,r,t),this.b=rl(a,r,t-1/3)}return _e.colorSpaceToWorking(this,s),this}setStyle(t,e=_n){function n(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_n){let n=du[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hi(t.r),this.g=hi(t.g),this.b=hi(t.b),this}copyLinearToSRGB(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_n){return _e.workingToColorSpace(nn.copy(this),t),Math.round(me(nn.r*255,0,255))*65536+Math.round(me(nn.g*255,0,255))*256+Math.round(me(nn.b*255,0,255))}getHexString(t=_n){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(nn.copy(this),e);let n=nn.r,s=nn.g,r=nn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=_n){_e.workingToColorSpace(nn.copy(this),t);let e=nn.r,n=nn.g,s=nn.b;return t!==_n?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Un),this.setHSL(Un.h+t,Un.s+e,Un.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Un),t.getHSL(Ii),Un.s===0&&(Un.h=Ii.h),Ii.s===0&&(Ii.h=Un.h);let n=qs(Un.h,Ii.h,e),s=qs(Un.s,Ii.s,e),r=qs(Un.l,Ii.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new Me;Me.NAMES=du;var Bi=class extends zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fn=new B,ai=new B,al=new B,oi=new B,as=new B,os=new B,rh=new B,ol=new B,ll=new B,cl=new B,hl=new ge,ul=new ge,dl=new ge,er=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Fn.subVectors(t,e),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Fn.subVectors(s,e),ai.subVectors(n,e),al.subVectors(t,e);let a=Fn.dot(Fn),o=Fn.dot(ai),l=Fn.dot(al),c=ai.dot(ai),h=ai.dot(al),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,oi.x),l.addScaledVector(a,oi.y),l.addScaledVector(o,oi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return hl.setScalar(0),ul.setScalar(0),dl.setScalar(0),hl.fromBufferAttribute(t,e),ul.fromBufferAttribute(t,n),dl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(hl,r.x),a.addScaledVector(ul,r.y),a.addScaledVector(dl,r.z),a}static isFrontFacing(t,e,n,s){return Fn.subVectors(n,e),ai.subVectors(t,e),Fn.cross(ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Fn.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;as.subVectors(s,n),os.subVectors(r,n),ol.subVectors(t,n);let l=as.dot(ol),c=os.dot(ol);if(l<=0&&c<=0)return e.copy(n);ll.subVectors(t,s);let h=as.dot(ll),d=os.dot(ll);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(as,a);cl.subVectors(t,r);let f=as.dot(cl),m=os.dot(cl);if(m>=0&&f<=m)return e.copy(r);let M=f*c-l*m;if(M<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(os,o);let g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return rh.subVectors(r,s),o=(d-h)/(d-h+(f-m)),e.copy(s).addScaledVector(rh,o);let p=1/(g+M+u);return a=M*p,o=u*p,e.copy(n).addScaledVector(as,a).addScaledVector(os,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Si=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,On):On.fromBufferAttribute(r,a),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gr.copy(n.boundingBox)),Gr.applyMatrix4(t.matrixWorld),this.union(Gr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Gs),Vr.subVectors(this.max,Gs),ls.subVectors(t.a,Gs),cs.subVectors(t.b,Gs),hs.subVectors(t.c,Gs),!fl(Qd,ls,cs,hs,Vr)))return!1;_i.subVectors(cs,ls),yi.subVectors(hs,cs),Li.subVectors(ls,hs);let e=[0,-_i.z,_i.y,0,-yi.z,yi.y,0,-Li.z,Li.y,_i.z,0,-_i.x,yi.z,0,-yi.x,Li.z,0,-Li.x,-_i.y,_i.x,0,-yi.y,yi.x,0,-Li.y,Li.x,0];return fl(e,ls,cs,hs,Vr)?(Hr.crossVectors(_i,yi),e=[Hr.x,Hr.y,Hr.z],fl(e,ls,cs,hs,Vr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},li=[new B,new B,new B,new B,new B,new B,new B,new B],On=new B,Gr=new Si,ls=new B,cs=new B,hs=new B,_i=new B,yi=new B,Li=new B,Gs=new B,Vr=new B,Hr=new B,Di=new B,Qd=[1,0,0,0,1,0,0,0,1];function fl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Di.fromArray(i,r);let o=s.x*Math.abs(Di.x)+s.y*Math.abs(Di.y)+s.z*Math.abs(Di.z),l=t.dot(Di),c=e.dot(Di),h=n.dot(Di);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ve=new B,Wr=new Bt,jd=0,Qe=class extends Jn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ru,this.updateRanges=[],this.gpuType=In,this.version=0,this._normalizationScale=t!==void 0?ac(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wr.fromBufferAttribute(this,e),Wr.applyMatrix3(t),this.setXY(e,Wr.x,Wr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):hu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):uu(t,this.array)}};var nr=class extends Qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ir=class extends Qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ze=class extends Qe{constructor(t,e,n){super(new Float32Array(t),e,n)}},tf=new Si,Vs=new B,pl=new B,zi=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):tf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vs.subVectors(t,this.center);let e=Vs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Vs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vs.copy(t.center).add(pl)),this.expandByPoint(Vs.copy(t.center).sub(pl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ef=0,Rn=new Oe,ml=new zn,us=new B,xn=new Si,Hs=new Si,qn=new B,Xr=new B,qr=new B,dn=class i extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=Ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Td(t)?ir:nr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Rn.makeRotationFromQuaternion(t),this.applyMatrix4(Rn),this}rotateX(t){return Rn.makeRotationX(t),this.applyMatrix4(Rn),this}rotateY(t){return Rn.makeRotationY(t),this.applyMatrix4(Rn),this}rotateZ(t){return Rn.makeRotationZ(t),this.applyMatrix4(Rn),this}translate(t,e,n){return Rn.makeTranslation(t,e,n),this.applyMatrix4(Rn),this}scale(t,e,n){return Rn.makeScale(t,e,n),this.applyMatrix4(Rn),this}lookAt(t){return ml.lookAt(t),ml.updateMatrix(),this.applyMatrix4(ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ze(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xr.addVectors(this.boundingBox.min,xn.min),qr.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Xr),this.boundingBox.expandByPoint(qr)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Hs.setFromBufferAttribute(o),this.morphTargetsRelative?(Xr.addVectors(xn.min,Hs.min),qr.addVectors(xn.max,Hs.max),xn.expandByPoint(Xr),xn.expandByPoint(qr)):(xn.expandByPoint(Hs.min),xn.expandByPoint(Hs.max))}xn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)qn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(qn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)qn.fromBufferAttribute(o,c),l&&(us.fromBufferAttribute(t,c),qn.add(us)),s=Math.max(s,n.distanceToSquared(qn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Qe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let z=0;z<n.count;z++)o[z]=new B,l[z]=new B;let h=new B,d=new B,u=new B,f=new Bt,m=new Bt,M=new Bt,g=new B,p=new B;function S(z,C,G){c[z]=c[C]=c[G]=1,h.fromBufferAttribute(n,z),d.fromBufferAttribute(n,C),u.fromBufferAttribute(n,G),f.fromBufferAttribute(r,z),m.fromBufferAttribute(r,C),M.fromBufferAttribute(r,G),d.sub(h),u.sub(h),m.sub(f),M.sub(f);let $=1/(m.x*M.y-M.x*m.y);isFinite($)&&(g.copy(d).multiplyScalar(M.y).addScaledVector(u,-m.y).multiplyScalar($),p.copy(u).multiplyScalar(m.x).addScaledVector(d,-M.x).multiplyScalar($),o[z].add(g),o[C].add(g),o[G].add(g),l[z].add(p),l[C].add(p),l[G].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let z=0,C=E.length;z<C;++z){let G=E[z],$=G.start,F=G.count;for(let X=$,Y=Math.min(t.count,$+F);X<Y;X+=3)S(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let b=new B,P=new B,A=new B,v=new B;function T(z){A.fromBufferAttribute(s,z),v.copy(A);let C=o[z];b.copy(C),b.sub(A.multiplyScalar(A.dot(C))).normalize(),b.lengthSq()===0&&(Math.abs(v.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(v,b).normalize()),P.crossVectors(v,C);let $=P.dot(l[z])<0?-1:1;a.setXYZW(z,b.x,b.y,b.z,$)}for(let z=0,C=n.count;z<C;++z)c[z]&&T(z);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,d=new B;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),M=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qn.fromBufferAttribute(t,e),qn.normalize(),t.setXYZ(e,qn.x,qn.y,qn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let M=0,g=l.length;M<g;M++){o.isInterleavedBufferAttribute?f=l[M]*o.data.stride+o.offset:f=l[M]*h;for(let p=0;p<h;p++)u[m++]=c[f++]}return new Qe(u,h,d)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var gl=new B,nf=new B,sf=new ne,Bn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=gl.subVectors(n,e).cross(nf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(gl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||sf.getNormalMatrix(t),s=this.coplanarPoint(gl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},rf=0,bi=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Ki(),this.name="",this.type="Material",this.blending=Rs,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ul,this.blendDst=Fl,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ma,this.stencilZFail=ma,this.stencilZPass=ma,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Me().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Bn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ci=new B,vl=new B,Yr=new B,Zr=new B,sr=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ci.copy(this.origin).addScaledVector(this.direction,e),ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){vl.copy(t).add(e).multiplyScalar(.5),Yr.copy(e).sub(t).normalize(),Zr.copy(this.origin).sub(vl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Yr),o=Zr.dot(this.direction),l=-Zr.dot(Yr),c=Zr.lengthSq(),h=Math.abs(1-a*a),d,u,f,m;if(h>0)if(d=a*l-o,u=a*o-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let M=1/h;d*=M,u*=M,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(vl).addScaledVector(Yr,u),f}intersectSphere(t,e){if(t.radius<0)return null;ci.subVectors(t.center,this.origin);let n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ci)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,m=e.x-a.x,M=e.y-a.y,g=e.z-a.z,p=n.x-a.x,S=n.y-a.y,E=n.z-a.z,b=Math.abs(l),P=Math.abs(c),A=Math.abs(h),v,T,z,C,G,$,F,X,Y,rt,q,at;if(b>=P&&b>=A?(z=l,$=d,Y=m,at=p,l>=0?(v=c,T=h,C=u,G=f,F=M,X=g,rt=S,q=E):(v=h,T=c,C=f,G=u,F=g,X=M,rt=E,q=S)):P>=A?(z=c,$=u,Y=M,at=S,c>=0?(v=h,T=l,C=f,G=d,F=g,X=m,rt=E,q=p):(v=l,T=h,C=d,G=f,F=m,X=g,rt=p,q=E)):(z=h,$=f,Y=g,at=E,h>=0?(v=l,T=c,C=d,G=u,F=m,X=M,rt=p,q=S):(v=c,T=l,C=u,G=d,F=M,X=m,rt=S,q=p)),z===0)return null;let j=v/z,lt=T/z,Nt=1/z,ft=C-j*$,re=G-lt*$,it=F-j*Y,Pt=X-lt*Y,Ot=rt-j*at,kt=q-lt*at,Ct=Ot*Pt-kt*it,Jt=ft*kt-re*Ot,Te=it*re-Pt*ft;if(s){if(Ct<0||Jt<0||Te<0)return null}else if((Ct<0||Jt<0||Te<0)&&(Ct>0||Jt>0||Te>0))return null;let Lt=Ct+Jt+Te;if(Lt===0)return null;let pe=Nt*(Ct*$+Jt*Y+Te*at);return(Lt>0?pe<0:pe>0)?null:this.at(pe/Lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ra=class extends bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=Ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ah=new Oe,Ni=new sr,Kr=new zi,oh=new B,Jr=new B,$r=new B,Qr=new B,lh=new B,ch=new B,hh=new B,jr=new Bt,ta=new Bt,ea=new Bt,xl=new ge,na=new ge,uh=new B,ia=new B,fn=class extends zn{constructor(t=new dn,e=new Ra){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){na.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(xl.fromBufferAttribute(a[c],e),o?na.addScaledVector(xl,d):na.addScaledVector(xl.sub(n),d))}n.add(na)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere),Kr.applyMatrix4(r),Ni.copy(t.ray).recast(t.near),!(Kr.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(Kr,oh)===null||Ni.origin.distanceToSquared(oh)>(t.far-t.near)**2))&&(ah.copy(r).invert(),Ni.copy(t.ray).applyMatrix4(ah),!(n.boundingBox!==null&&Ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ni)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,M=u.length;m<M;m++){let g=u[m],p=a[g.materialIndex],S=Math.max(g.start,f.start),E=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let b=S,P=E;b<P;b+=3){let A=o.getX(b),v=o.getX(b+1),T=o.getX(b+2);s=sa(this,p,t,n,c,h,d,A,v,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let g=m,p=M;g<p;g+=3){let S=o.getX(g),E=o.getX(g+1),b=o.getX(g+2);s=sa(this,a,t,n,c,h,d,S,E,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,M=u.length;m<M;m++){let g=u[m],p=a[g.materialIndex],S=Math.max(g.start,f.start),E=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let b=S,P=E;b<P;b+=3){let A=b,v=b+1,T=b+2;s=sa(this,p,t,n,c,h,d,A,v,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let g=m,p=M;g<p;g+=3){let S=g,E=g+1,b=g+2;s=sa(this,a,t,n,c,h,d,S,E,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function af(i,t,e,n,s,r,a,o){let l;if(t.side===tn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ai,o),l===null)return null;ia.copy(o),ia.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ia);return c<e.near||c>e.far?null:{distance:c,point:ia.clone(),object:i}}function sa(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Jr),i.getVertexAttribute("position",l,$r),i.getVertexAttribute("position",c,Qr);let h=af(i,t,e,n,Jr,$r,Qr,uh);if(h){let d=new B;er.getBarycoord(uh,Jr,$r,Qr,d),s&&(i.getVertexAttribute("uv",o,jr),i.getVertexAttribute("uv",l,ta),i.getVertexAttribute("uv",c,ea),h.uv=new Bt().addScaledVector(jr,d.x).addScaledVector(ta,d.y).addScaledVector(ea,d.z)),r&&(i.getVertexAttribute("uv1",o,jr),i.getVertexAttribute("uv1",l,ta),i.getVertexAttribute("uv1",c,ea),h.uv1=new Bt().addScaledVector(jr,d.x).addScaledVector(ta,d.y).addScaledVector(ea,d.z)),a&&(i.getVertexAttribute("normal",o,lh),i.getVertexAttribute("normal",l,ch),i.getVertexAttribute("normal",c,hh),h.normal=new B().addScaledVector(lh,d.x).addScaledVector(ch,d.y).addScaledVector(hh,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new B,materialIndex:0};er.getNormal(Jr,$r,Qr,u.normal),h.face=u,h.barycoord=d}return h}var ki=class extends je{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ze,h=ze,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ui=new zi,of=new Bt(.5,.5),ra=new B,Gi=class{constructor(t=new Bn,e=new Bn,n=new Bn,s=new Bn,r=new Bn,a=new Bn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],M=r[9],g=r[10],p=r[11],S=r[12],E=r[13],b=r[14],P=r[15];if(s[0].setComponents(c-a,f-h,p-m,P-S).normalize(),s[1].setComponents(c+a,f+h,p+m,P+S).normalize(),s[2].setComponents(c+o,f+d,p+M,P+E).normalize(),s[3].setComponents(c-o,f-d,p-M,P-E).normalize(),n)s[4].setComponents(l,u,g,b).normalize(),s[5].setComponents(c-l,f-u,p-g,P-b).normalize();else if(s[4].setComponents(c-l,f-u,p-g,P-b).normalize(),e===Pn)s[5].setComponents(c+l,f+u,p+g,P+b).normalize();else if(e===$s)s[5].setComponents(l,u,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(t){Ui.center.set(0,0,0);let e=of.distanceTo(t.center);return Ui.radius=.7071067811865476+e,Ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ra.x=s.normal.x>0?t.max.x:t.min.x,ra.y=s.normal.y>0?t.max.y:t.min.y,ra.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ra)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},dh=new Oe,Ca=class i{constructor(){this.coordinateSystem=Pn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];dh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Gi),n[s].setFromProjectionMatrix(dh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Gi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Pa=class extends bi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},fh=new Oe,El=new sr,aa=new zi,oa=new B,rr=class extends zn{constructor(t=new dn,e=new Pa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(s),aa.radius+=r,t.ray.intersectsSphere(aa)===!1)return;fh.copy(s).invert(),El.copy(t.ray).applyMatrix4(fh);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=u,M=f;m<M;m++){let g=c.getX(m);oa.fromBufferAttribute(d,g),ph(oa,g,l,s,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=u,M=f;m<M;m++)oa.fromBufferAttribute(d,m),ph(oa,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ph(i,t,e,n,s,r,a){let o=El.distanceSqToPoint(i);if(o<e){let l=new B;El.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ar=class extends je{constructor(t=[],e=fi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Vi=class extends je{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ui=class extends je{constructor(t,e,n=kn,s,r,a,o=ze,l=ze,c,h=Kn,d=1){if(h!==Kn&&h!==ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ys(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},or=class extends ui{constructor(t,e=kn,n=fi,s,r,a=ze,o=ze,l,c=Kn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},lr=class extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ss=class i extends dn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(d,2));function m(M,g,p,S,E,b,P,A,v,T,z){let C=b/v,G=P/T,$=b/2,F=P/2,X=A/2,Y=v+1,rt=T+1,q=0,at=0,j=new B;for(let lt=0;lt<rt;lt++){let Nt=lt*G-F;for(let ft=0;ft<Y;ft++){let re=ft*C-$;j[M]=re*S,j[g]=Nt*E,j[p]=X,c.push(j.x,j.y,j.z),j[M]=0,j[g]=0,j[p]=A>0?1:-1,h.push(j.x,j.y,j.z),d.push(ft/v),d.push(1-lt/T),q+=1}}for(let lt=0;lt<T;lt++)for(let Nt=0;Nt<v;Nt++){let ft=u+Nt+Y*lt,re=u+Nt+Y*(lt+1),it=u+(Nt+1)+Y*(lt+1),Pt=u+(Nt+1)+Y*lt;l.push(ft,re,Pt),l.push(re,it,Pt),at+=6}o.addGroup(f,at,z),f+=at,u+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Bt:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new B,s=[],r=[],a=[],o=new B,l=new Oe;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(me(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(me(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},bs=class extends Mn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Bt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ia=class extends bs{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function lc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var mh=new B,gh=new B,_l=new lc,yl=new lc,Ml=new lc,La=class extends Mn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(gh.subVectors(s[0],s[1]).add(s[0]),c=gh);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(mh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=mh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),M=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);M<1e-4&&(M=1),m<1e-4&&(m=M),g<1e-4&&(g=M),_l.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,M,g),yl.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,M,g),Ml.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,M,g)}else this.curveType==="catmullrom"&&(_l.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),yl.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Ml.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(_l.calc(l),yl.calc(l),Ml.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function vh(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function lf(i,t){let e=1-i;return e*e*t}function cf(i,t){return 2*(1-i)*i*t}function hf(i,t){return i*i*t}function Ys(i,t,e,n){return lf(i,t)+cf(i,e)+hf(i,n)}function uf(i,t){let e=1-i;return e*e*e*t}function df(i,t){let e=1-i;return 3*e*e*i*t}function ff(i,t){return 3*(1-i)*i*i*t}function pf(i,t){return i*i*i*t}function Zs(i,t,e,n,s){return uf(i,t)+df(i,e)+ff(i,n)+pf(i,s)}var cr=class extends Mn{constructor(t=new Bt,e=new Bt,n=new Bt,s=new Bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Bt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zs(t,s.x,r.x,a.x,o.x),Zs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Da=class extends Mn{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zs(t,s.x,r.x,a.x,o.x),Zs(t,s.y,r.y,a.y,o.y),Zs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},hr=class extends Mn{constructor(t=new Bt,e=new Bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Bt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Na=class extends Mn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ur=class extends Mn{constructor(t=new Bt,e=new Bt,n=new Bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Bt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ys(t,s.x,r.x,a.x),Ys(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ua=class extends Mn{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ys(t,s.x,r.x,a.x),Ys(t,s.y,r.y,a.y),Ys(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dr=class extends Mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Bt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(vh(o,l.x,c.x,h.x,d.x),vh(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Bt().fromArray(s))}return this}},xh=Object.freeze({__proto__:null,ArcCurve:Ia,CatmullRomCurve3:La,CubicBezierCurve:cr,CubicBezierCurve3:Da,EllipseCurve:bs,LineCurve:hr,LineCurve3:Na,QuadraticBezierCurve:ur,QuadraticBezierCurve3:Ua,SplineCurve:dr}),Fa=class extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new xh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Hi=class extends Fa{constructor(t){super(),this.type="Path",this.currentPoint=new Bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new hr(this.currentPoint.clone(),new Bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ur(this.currentPoint.clone(),new Bt(t,e),new Bt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new cr(this.currentPoint.clone(),new Bt(t,e),new Bt(n,s),new Bt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new dr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new bs(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Wi=class extends Hi{constructor(t){super(t),this.uuid=Ki(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Hi().fromJSON(s))}return this}};function mf(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=fu(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=yf(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let u=e;u<s;u+=e){let f=i[u],m=i[u+1];f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>d&&(d=m)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return fr(r,a,e,o,l,c,0),a}function fu(i,t,e,n,s){let r;if(s===If(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=_h(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=_h(a/n|0,i[a],i[a+1],r);return r&&Ts(r,r.next)&&(mr(r),r=r.next),r}function Xi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ts(e,e.next)||Be(e.prev,e,e.next)===0)){if(mr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function fr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&wf(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?vf(i,n,s,r):gf(i)){t.push(l.i,i.i,c.i),mr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=xf(Xi(i),t),fr(i,t,e,n,s,r,2)):a===2&&_f(i,t,e,n,s,r):fr(Xi(i),t,e,n,s,r,1);break}}}function gf(i){let t=i.prev,e=i,n=i.next;if(Be(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&Ws(s,o,r,l,a,c,m.x,m.y)&&Be(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function vf(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Be(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),m=Math.min(h,d,u),M=Math.max(o,l,c),g=Math.max(h,d,u),p=Al(f,m,t,e,n),S=Al(M,g,t,e,n),E=i.prevZ,b=i.nextZ;for(;E&&E.z>=p&&b&&b.z<=S;){if(E.x>=f&&E.x<=M&&E.y>=m&&E.y<=g&&E!==s&&E!==a&&Ws(o,h,l,d,c,u,E.x,E.y)&&Be(E.prev,E,E.next)>=0||(E=E.prevZ,b.x>=f&&b.x<=M&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&Ws(o,h,l,d,c,u,b.x,b.y)&&Be(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;E&&E.z>=p;){if(E.x>=f&&E.x<=M&&E.y>=m&&E.y<=g&&E!==s&&E!==a&&Ws(o,h,l,d,c,u,E.x,E.y)&&Be(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;b&&b.z<=S;){if(b.x>=f&&b.x<=M&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&Ws(o,h,l,d,c,u,b.x,b.y)&&Be(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function xf(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ts(n,s)&&mu(n,e,e.next,s)&&pr(n,s)&&pr(s,n)&&(t.push(n.i,e.i,s.i),mr(e),mr(e.next),e=i=s),e=e.next}while(e!==i);return Xi(e)}function _f(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Rf(a,o)){let l=gu(a,o);a=Xi(a,a.next),l=Xi(l,l.next),fr(a,t,e,n,s,r,0),fr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function yf(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=fu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Af(c))}s.sort(Mf);for(let r=0;r<s.length;r++)e=Sf(s[r],e);return e}function Mf(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Sf(i,t){let e=bf(i,t);if(!e)return t;let n=gu(e,i);return Xi(n,n.next),Xi(e,e.next)}function bf(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Ts(i,e))return e;do{if(Ts(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&pu(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);pr(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&Tf(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function Tf(i,t){return Be(i.prev,i,t.prev)<0&&Be(t.next,i,i.next)<0}function wf(i,t,e,n){let s=i;do s.z===0&&(s.z=Al(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ef(s)}function Ef(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Al(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Af(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function pu(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ws(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&pu(i,t,e,n,s,r,a,o)}function Rf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Cf(i,t)&&(pr(i,t)&&pr(t,i)&&Pf(i,t)&&(Be(i.prev,i,t.prev)||Be(i,t.prev,t))||Ts(i,t)&&Be(i.prev,i,i.next)>0&&Be(t.prev,t,t.next)>0)}function Be(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ts(i,t){return i.x===t.x&&i.y===t.y}function mu(i,t,e,n){let s=ca(Be(i,t,e)),r=ca(Be(i,t,n)),a=ca(Be(e,n,i)),o=ca(Be(e,n,t));return!!(s!==r&&a!==o||s===0&&la(i,e,t)||r===0&&la(i,n,t)||a===0&&la(e,i,n)||o===0&&la(e,t,n))}function la(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ca(i){return i>0?1:i<0?-1:0}function Cf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&mu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function pr(i,t){return Be(i.prev,i,i.next)<0?Be(i,t,i.next)>=0&&Be(i,i.prev,t)>=0:Be(i,t,i.prev)<0||Be(i,i.next,t)<0}function Pf(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function gu(i,t){let e=Rl(i.i,i.x,i.y),n=Rl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function _h(i,t,e,n){let s=Rl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function mr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Rl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function If(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Cl=class{static triangulate(t,e,n=2){return mf(t,e,n)}},gs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];yh(t),Mh(n,t);let a=t.length;e.forEach(yh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Mh(n,e[l]);let o=Cl.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function yh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Mh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var di=class i extends dn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],m=[],M=[],g=[];for(let p=0;p<h;p++){let S=p*u-a;for(let E=0;E<c;E++){let b=E*d-r;m.push(b,-S,0),M.push(0,0,1),g.push(E/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){let E=S+c*p,b=S+c*(p+1),P=S+1+c*(p+1),A=S+1+c*p;f.push(E,b,A),f.push(b,P,A)}this.setIndex(f),this.setAttribute("position",new Ze(m,3)),this.setAttribute("normal",new Ze(M,3)),this.setAttribute("uv",new Ze(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var gr=class i extends dn{constructor(t=new Wi([new Bt(0,.5),new Bt(-.5,-.5),new Bt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ze(s,3)),this.setAttribute("normal",new Ze(r,3)),this.setAttribute("uv",new Ze(a,2));function c(h){let d=s.length/3,u=h.extractPoints(e),f=u.shape,m=u.holes;gs.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){let S=m[g];gs.isClockWise(S)===!0&&(m[g]=S.reverse())}let M=gs.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){let S=m[g];f=f.concat(S)}for(let g=0,p=f.length;g<p;g++){let S=f[g];s.push(S.x,S.y,0),r.push(0,0,1),a.push(S.x,S.y)}for(let g=0,p=M.length;g<p;g++){let S=M[g],E=S[0]+d,b=S[1]+d,P=S[2]+d;n.push(E,b,P),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Lf(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Lf(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var vr=class i extends dn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new B,u=new B,f=[],m=[],M=[],g=[];for(let p=0;p<=n;p++){let S=[],E=p/n,b=a+E*o,P=t*Math.cos(b),A=Math.sqrt(t*t-P*P),v=0;p===0&&a===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){let z=T/e,C=s+z*r;d.x=-A*Math.cos(C),d.y=P,d.z=A*Math.sin(C),m.push(d.x,d.y,d.z),u.copy(d).normalize(),M.push(u.x,u.y,u.z),g.push(z+v,1-E),S.push(c++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){let E=h[p][S+1],b=h[p][S],P=h[p+1][S],A=h[p+1][S+1];(p!==0||a>0)&&f.push(E,b,A),(p!==n-1||l<Math.PI)&&f.push(b,P,A)}this.setIndex(f),this.setAttribute("position",new Ze(m,3)),this.setAttribute("normal",new Ze(M,3)),this.setAttribute("uv",new Ze(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ji(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Sh(s))s.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Sh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function rn(i){let t={};for(let e=0;e<i.length;e++){let n=Ji(i[e]);for(let s in n)t[s]=n[s]}return t}function Sh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Df(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function cc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var vu={clone:Ji,merge:rn},Nf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Uf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nf,this.fragmentShader=Uf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ji(t.uniforms),this.uniformsGroups=Df(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Me().setHex(s.value);break;case"v2":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ge().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ne().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Oe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Oa=class extends sn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ba=class extends bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$h,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},za=class extends bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ds(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ha(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ti=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ka=class extends Ti{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bl,endingEnd:bl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Tl:r=t,o=2*e-n;break;case wl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Tl:a=t,l=2*n-e;break;case wl:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),M=m*m,g=M*m,p=-u*g+2*u*M-u*m,S=(1+u)*g+(-1.5-2*u)*M+(-.5+u)*m+1,E=(-1-f)*g+(1.5+f)*M+.5*m,b=f*g-f*M;for(let P=0;P!==o;++P)r[P]=p*a[h+P]+S*a[c+P]+E*a[l+P]+b*a[d+P];return r}},Ga=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Va=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ha=class extends Ti{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-e)/(s-e),M=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*M+a[l+g]*m;return r}let u=o*2,f=t-1;for(let m=0;m!==o;++m){let M=a[c+m],g=a[l+m],p=f*u+m*2,S=d[p],E=d[p+1],b=t*u+m*2,P=h[b],A=h[b+1],v=Of(n,e,S,P,s);r[m]=xu(v,M,E,A,g)}return r}};function xu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Ff(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Of(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=xu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Ff(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Sn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ds(e,this.TimeBufferType),this.values=ds(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ds(t.times,Array),values:ds(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ha(t.settings)&&(n.settings={inTangents:ds(t.settings.inTangents,Array),outTangents:ds(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Va(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ha(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ks:e=this.InterpolantFactoryMethodDiscrete;break;case Ta:e=this.InterpolantFactoryMethodLinear;break;case pa:e=this.InterpolantFactoryMethodSmooth;break;case Sl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ks;case this.InterpolantFactoryMethodLinear:return Ta;case this.InterpolantFactoryMethodSmooth:return pa;case this.InterpolantFactoryMethodBezier:return Sl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ha(this.settings)&&(bh(this.settings.inTangents,t),bh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ha(this.settings)&&(Th(this.settings.inTangents,t),Th(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(te("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(te("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){te("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){te("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Ed(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){te("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===pa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){let M=e[d+m];if(M!==e[u+m]||M!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ha(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function bh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Th(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=Ta;var wi=class extends Sn{constructor(t,e,n){super(t,e,n)}};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=Ks;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends Sn{constructor(t,e,n,s){super(t,e,n,s)}};Wa.prototype.ValueTypeName="color";var Xa=class extends Sn{constructor(t,e,n,s){super(t,e,n,s)}};Xa.prototype.ValueTypeName="number";var qa=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)$n.slerpFlat(r,0,a,c-o,a,c,l);return r}},xr=class extends Sn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new qa(this.times,this.values,this.getValueSize(),t)}};xr.prototype.ValueTypeName="quaternion";xr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ei=class extends Sn{constructor(t,e,n){super(t,e,n)}};Ei.prototype.ValueTypeName="string";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=Ks;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends Sn{constructor(t,e,n,s){super(t,e,n,s)}};Ya.prototype.ValueTypeName="vector";var Za=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_u=new Za,Ka=class{constructor(t){this.manager=t!==void 0?t:_u,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ka.DEFAULT_MATERIAL_NAME="__DEFAULT";var ua=new B,da=new $n,Yn=new B,_r=class extends zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ua,da,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ua,da,Yn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ua,da,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ua,da,Yn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Mi=new B,wh=new Bt,Eh=new Bt,hn=class extends _r{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_s*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _s*2*Math.atan(Math.tan(Xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z)}getViewSize(t,e){return this.getViewBounds(t,wh,Eh),e.subVectors(Eh,wh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Xs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ws=class extends _r{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var fs=-90,ps=1,Es=class extends zn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(fs,ps,t,e);s.layers=this.layers,this.add(s);let r=new hn(fs,ps,t,e);r.layers=this.layers,this.add(r);let a=new hn(fs,ps,t,e);a.layers=this.layers,this.add(a);let o=new hn(fs,ps,t,e);o.layers=this.layers,this.add(o);let l=new hn(fs,ps,t,e);l.layers=this.layers,this.add(l);let c=new hn(fs,ps,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$s)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ja=class extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var hc="\\[\\]\\.:\\/",Bf=new RegExp("["+hc+"]","g"),uc="[^"+hc+"]",zf="[^"+hc.replace("\\.","")+"]",kf=/((?:WC+[\/:])*)/.source.replace("WC",uc),Gf=/(WCOD+)?/.source.replace("WCOD",zf),Vf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uc),Hf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uc),Wf=new RegExp("^"+kf+Gf+Vf+Hf+"$"),Xf=["material","materials","bones","map"],fa=["__proto__","constructor","prototype"],Pl=class{constructor(t,e,n){let s=n||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},De=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Bf,"")}static parseTrackName(t){let e=Wf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Xf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(fa.includes(n)||fa.includes(e.objectIndex)||fa.includes(s)||fa.includes(r)){te("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;te("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){te("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=Pl;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fx=new Float32Array(1);var vc=class vc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};vc.prototype.isMatrix2=!0;var Il=vc;function dc(i,t,e,n){let s=qf(n);switch(e){case $l:return i*t;case jl:return i*t/s.components*s.byteLength;case no:return i*t/s.components*s.byteLength;case Ci:return i*t*2/s.components*s.byteLength;case io:return i*t*2/s.components*s.byteLength;case Ql:return i*t*3/s.components*s.byteLength;case Vn:return i*t*4/s.components*s.byteLength;case so:return i*t*4/s.components*s.byteLength;case Tr:case wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Er:case Ar:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ao:case lo:return Math.max(i,16)*Math.max(t,8)/4;case ro:case oo:return Math.max(i,8)*Math.max(t,8)/2;case co:case ho:case fo:case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case uo:case Rr:case mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case xo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case _o:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case yo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Mo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case So:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case bo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case To:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ro:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Co:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Po:case Io:case Lo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Do:case No:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Cr:case Uo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qf(i){switch(i){case bn:case Yl:return{byteLength:1,components:1};case Cs:case Zl:case Gn:return{byteLength:2,components:1};case to:case eo:return{byteLength:2,components:4};case kn:case ja:case In:return{byteLength:4,components:1};case Kl:case Jl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Gu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Zf(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let m=1;m<u.length;m++){let M=u[f],g=u[m];g.start<=M.start+M.count+1?M.count=Math.max(M.count,g.start+g.count-M.start):(++f,u[f]=g)}u.length=f+1;for(let m=0,M=u.length;m<M;m++){let g=u[m];i.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Kf=`#ifdef USE_ALPHAHASH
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
}`,fe={alphahash_fragment:Kf,alphahash_pars_fragment:Jf,alphamap_fragment:$f,alphamap_pars_fragment:Qf,alphatest_fragment:jf,alphatest_pars_fragment:tp,aomap_fragment:ep,aomap_pars_fragment:np,batching_pars_vertex:ip,batching_vertex:sp,begin_vertex:rp,beginnormal_vertex:ap,bsdfs:op,iridescence_fragment:lp,bumpmap_pars_fragment:cp,clipping_planes_fragment:hp,clipping_planes_pars_fragment:up,clipping_planes_pars_vertex:dp,clipping_planes_vertex:fp,color_fragment:pp,color_pars_fragment:mp,color_pars_vertex:gp,color_vertex:vp,common:xp,defaultnormal_vertex:_p,displacementmap_pars_vertex:yp,displacementmap_vertex:Mp,emissivemap_fragment:Sp,emissivemap_pars_fragment:bp,colorspace_fragment:Tp,colorspace_pars_fragment:wp,envmap_fragment:Ep,envmap_common_pars_fragment:Ap,envmap_pars_fragment:Rp,envmap_pars_vertex:Cp,envmap_physical_pars_fragment:kp,envmap_vertex:Pp,fog_vertex:Ip,fog_pars_vertex:Lp,fog_fragment:Dp,fog_pars_fragment:Np,gradientmap_pars_fragment:Up,lightmap_pars_fragment:Fp,lights_lambert_fragment:Op,lights_lambert_pars_fragment:Bp,lights_pars_begin:zp,lights_toon_fragment:Gp,lights_toon_pars_fragment:Vp,lights_phong_fragment:Hp,lights_phong_pars_fragment:Wp,lights_physical_fragment:Xp,lights_physical_pars_fragment:qp,lights_fragment_begin:Yp,lights_fragment_maps:Zp,lights_fragment_end:Kp,lightprobes_pars_fragment:Jp,logdepthbuf_fragment:$p,logdepthbuf_pars_fragment:Qp,logdepthbuf_pars_vertex:jp,logdepthbuf_vertex:tm,map_fragment:em,map_pars_fragment:nm,map_particle_fragment:im,map_particle_pars_fragment:sm,metalnessmap_fragment:rm,metalnessmap_pars_fragment:am,morphinstance_vertex:om,morphcolor_vertex:lm,morphnormal_vertex:cm,morphtarget_pars_vertex:hm,morphtarget_vertex:um,normal_fragment_begin:dm,normal_fragment_maps:fm,normal_pars_fragment:pm,normal_pars_vertex:mm,normal_vertex:gm,normalmap_pars_fragment:vm,clearcoat_normal_fragment_begin:xm,clearcoat_normal_fragment_maps:_m,clearcoat_pars_fragment:ym,iridescence_pars_fragment:Mm,opaque_fragment:Sm,packing:bm,premultiplied_alpha_fragment:Tm,project_vertex:wm,dithering_fragment:Em,dithering_pars_fragment:Am,roughnessmap_fragment:Rm,roughnessmap_pars_fragment:Cm,shadowmap_pars_fragment:Pm,shadowmap_pars_vertex:Im,shadowmap_vertex:Lm,shadowmask_pars_fragment:Dm,skinbase_vertex:Nm,skinning_pars_vertex:Um,skinning_vertex:Fm,skinnormal_vertex:Om,specularmap_fragment:Bm,specularmap_pars_fragment:zm,tonemapping_fragment:km,tonemapping_pars_fragment:Gm,transmission_fragment:Vm,transmission_pars_fragment:Hm,uv_pars_fragment:Wm,uv_pars_vertex:Xm,uv_vertex:qm,worldpos_vertex:Ym,background_vert:Zm,background_frag:Km,backgroundCube_vert:Jm,backgroundCube_frag:$m,cube_vert:Qm,cube_frag:jm,depth_vert:t0,depth_frag:e0,distance_vert:n0,distance_frag:i0,equirect_vert:s0,equirect_frag:r0,linedashed_vert:a0,linedashed_frag:o0,meshbasic_vert:l0,meshbasic_frag:c0,meshlambert_vert:h0,meshlambert_frag:u0,meshmatcap_vert:d0,meshmatcap_frag:f0,meshnormal_vert:p0,meshnormal_frag:m0,meshphong_vert:g0,meshphong_frag:v0,meshphysical_vert:x0,meshphysical_frag:_0,meshtoon_vert:y0,meshtoon_frag:M0,points_vert:S0,points_frag:b0,shadow_vert:T0,shadow_frag:w0,sprite_vert:E0,sprite_frag:A0},Dr=class extends yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ar(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ss(5,5,5),r=new sn({name:"CubemapFromEquirect",uniforms:Ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:qi});r.uniforms.tEquirect.value=e;let a=new fn(s,r),o=e.minFilter;return e.minFilter===pi&&(e.minFilter=Ke),new Es(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Bo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Es(1,10,null),this._boxMesh=new fn(new Ss(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===fi||t.mapping===Ri?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function zo(i,t,e){return new Dr(i,{minFilter:pi,generateMipmaps:t,type:Gn,colorSpace:Oi,depthBuffer:e})}function Is(i,t,e){return new sn({name:i,uniforms:t,vertexShader:fe.cube_vert,fragmentShader:e,side:tn,blending:qi,depthTest:!1,depthWrite:!1})}function yu(i){return Is(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Mu(i){return Is(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var R0=256,Su=256,C0=512,yc=class{constructor(t){this._cubeMapGenerator=new Bo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Pr(6/r),16),R0),o=Math.min(2*a,Su),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=zo(a,!1,!1),n.texture.minFilter=Ke);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=P0());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===fi||t.mapping===Ri?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Pr(s),Su),C0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=zo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function P0(){return Is("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ft={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},ni={basic:{uniforms:rn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:rn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Me(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:rn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:rn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:rn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new Me(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:rn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:rn([Ft.points,Ft.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:rn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:rn([Ft.common,Ft.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:rn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:rn([Ft.sprite,Ft.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:rn([Ft.common,Ft.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:rn([Ft.lights,Ft.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};ni.physical={uniforms:rn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var Fo={r:0,b:0,g:0},I0=new Oe,Vu=new ne;Vu.set(-1,0,0,0,1,0,0,0,1);function L0(i,t,e,n,s,r){let a=new Me(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,m=null;function M(P){let A=P.isScene===!0?P.background:null;if(A&&A.isTexture){let v=A.mapping;(v===fi||v===Ri||v===Sr||v===br)&&P.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=g(P):A=t.get(A)}return A}function g(P){let A=P.background,v=f.get(P);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(P,v));let T=P.backgroundBlurriness;if(v.texture!==A||v.version!==A.pmremVersion||v.blurriness!==T){let z=A.image;if(!(z&&(A.isCubeTexture===!0?z.length===6&&z.includes(void 0)===!1:z.height>0)))return null;m===null&&(m=new yc(i)),v.renderTarget=m.fromTexture(A,T,v.renderTarget),v.texture!==A&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),A.addEventListener("dispose",v.onTextureDispose),v.texture=A),v.version=A.pmremVersion,v.blurriness=T}return v.renderTarget.texture}function p(P){let A=!1,v=M(P);v===null?E(a,o):v&&v.isColor&&(E(v,1),A=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(P,A){let v=M(A);v&&v.isCubeTexture?(c===void 0&&(c=new fn(new Ss(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:Ji(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,z,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(I0.makeRotationFromEuler(A.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vu),c.material.toneMapped=_e.getTransfer(v.colorSpace)!==Ae,(h!==v||d!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,u=i.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new fn(new di(2,2),new sn({name:"BackgroundMaterial",uniforms:Ji(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=_e.getTransfer(v.colorSpace)!==Ae,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,u=i.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null))}function E(P,A){P.getRGB(Fo,cc(i)),e.buffers.color.setClear(Fo.r,Fo.g,Fo.b,A,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(P,A=1){a.set(P),o=A,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(P){o=P,E(a,o)},render:p,addToRenderList:S,dispose:b}}function D0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(G,$,F,X,Y){let rt=!1,q=d(G,X,F,$);r!==q&&(r=q,c(r.object)),rt=f(G,X,F,Y),rt&&m(G,X,F,Y),Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),(rt||a)&&(a=!1,b(G,$,F,X),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return i.createVertexArray()}function c(G){return i.bindVertexArray(G)}function h(G){return i.deleteVertexArray(G)}function d(G,$,F,X){let Y=X.wireframe===!0,rt=n[$.id];rt===void 0&&(rt={},n[$.id]=rt);let q=G.isInstancedMesh===!0?G.id:0,at=rt[q];at===void 0&&(at={},rt[q]=at);let j=at[F.id];j===void 0&&(j={},at[F.id]=j);let lt=j[Y];return lt===void 0&&(lt=u(l()),j[Y]=lt),lt}function u(G){let $=[],F=[],X=[];for(let Y=0;Y<e;Y++)$[Y]=0,F[Y]=0,X[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:F,attributeDivisors:X,object:G,attributes:{},index:null}}function f(G,$,F,X){let Y=r.attributes,rt=$.attributes,q=0,at=F.getAttributes();for(let j in at)if(at[j].location>=0){let Nt=Y[j],ft=rt[j];if(ft===void 0&&(j==="instanceMatrix"&&G.instanceMatrix&&(ft=G.instanceMatrix),j==="instanceColor"&&G.instanceColor&&(ft=G.instanceColor)),Nt===void 0||Nt.attribute!==ft||ft&&Nt.data!==ft.data)return!0;q++}return r.attributesNum!==q||r.index!==X}function m(G,$,F,X){let Y={},rt=$.attributes,q=0,at=F.getAttributes();for(let j in at)if(at[j].location>=0){let Nt=rt[j];Nt===void 0&&(j==="instanceMatrix"&&G.instanceMatrix&&(Nt=G.instanceMatrix),j==="instanceColor"&&G.instanceColor&&(Nt=G.instanceColor));let ft={};ft.attribute=Nt,Nt&&Nt.data&&(ft.data=Nt.data),Y[j]=ft,q++}r.attributes=Y,r.attributesNum=q,r.index=X}function M(){let G=r.newAttributes;for(let $=0,F=G.length;$<F;$++)G[$]=0}function g(G){p(G,0)}function p(G,$){let F=r.newAttributes,X=r.enabledAttributes,Y=r.attributeDivisors;F[G]=1,X[G]===0&&(i.enableVertexAttribArray(G),X[G]=1),Y[G]!==$&&(i.vertexAttribDivisor(G,$),Y[G]=$)}function S(){let G=r.newAttributes,$=r.enabledAttributes;for(let F=0,X=$.length;F<X;F++)$[F]!==G[F]&&(i.disableVertexAttribArray(F),$[F]=0)}function E(G,$,F,X,Y,rt,q){q===!0?i.vertexAttribIPointer(G,$,F,Y,rt):i.vertexAttribPointer(G,$,F,X,Y,rt)}function b(G,$,F,X){M();let Y=X.attributes,rt=F.getAttributes(),q=$.defaultAttributeValues;for(let at in rt){let j=rt[at];if(j.location>=0){let lt=Y[at];if(lt===void 0&&(at==="instanceMatrix"&&G.instanceMatrix&&(lt=G.instanceMatrix),at==="instanceColor"&&G.instanceColor&&(lt=G.instanceColor)),lt!==void 0){let Nt=lt.normalized,ft=lt.itemSize,re=t.get(lt);if(re===void 0)continue;let it=re.buffer,Pt=re.type,Ot=re.bytesPerElement,kt=Pt===i.INT||Pt===i.UNSIGNED_INT||lt.gpuType===ja;if(lt.isInterleavedBufferAttribute){let Ct=lt.data,Jt=Ct.isInterleavedBuffer===!0?Ct.stride:Ct.itemSize,Te=lt.offset;if(Ct.isInstancedInterleavedBuffer||Ct.isInstancedBufferAttribute){for(let Lt=0;Lt<j.locationSize;Lt++)p(j.location+Lt,Ct.meshPerAttribute);G.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Ct.meshPerAttribute*Ct.count)}else for(let Lt=0;Lt<j.locationSize;Lt++)g(j.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,it);for(let Lt=0;Lt<j.locationSize;Lt++)E(j.location+Lt,ft/j.locationSize,Pt,Nt,Jt*Ot,(Te+ft/j.locationSize*Lt)*Ot,kt)}else{if(lt.isInstancedBufferAttribute){for(let Ct=0;Ct<j.locationSize;Ct++)p(j.location+Ct,lt.meshPerAttribute);G.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Ct=0;Ct<j.locationSize;Ct++)g(j.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,it);for(let Ct=0;Ct<j.locationSize;Ct++)E(j.location+Ct,ft/j.locationSize,Pt,Nt,ft*Ot,ft/j.locationSize*Ct*Ot,kt)}}else if(q!==void 0){let Nt=q[at];if(Nt!==void 0)switch(Nt.length){case 2:i.vertexAttrib2fv(j.location,Nt);break;case 3:i.vertexAttrib3fv(j.location,Nt);break;case 4:i.vertexAttrib4fv(j.location,Nt);break;default:i.vertexAttrib1fv(j.location,Nt)}}}}S()}function P(){z();for(let G in n){let $=n[G];for(let F in $){let X=$[F];for(let Y in X){let rt=X[Y];for(let q in rt)h(rt[q].object),delete rt[q];delete X[Y]}}delete n[G]}}function A(G){if(n[G.id]===void 0)return;let $=n[G.id];for(let F in $){let X=$[F];for(let Y in X){let rt=X[Y];for(let q in rt)h(rt[q].object),delete rt[q];delete X[Y]}}delete n[G.id]}function v(G){for(let $ in n){let F=n[$];for(let X in F){let Y=F[X];if(Y[G.id]===void 0)continue;let rt=Y[G.id];for(let q in rt)h(rt[q].object),delete rt[q];delete Y[G.id]}}}function T(G){for(let $ in n){let F=n[$],X=G.isInstancedMesh===!0?G.id:0,Y=F[X];if(Y!==void 0){for(let rt in Y){let q=Y[rt];for(let at in q)h(q[at].object),delete q[at];delete Y[rt]}delete F[X],Object.keys(F).length===0&&delete n[$]}}}function z(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:z,resetDefaultState:C,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfObject:T,releaseStatesOfProgram:v,initAttributes:M,enableAttribute:g,disableUnusedAttributes:S}}function N0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function U0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Vn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let T=v===Gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==bn&&v!==In&&!T&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:M,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:b,maxSamples:P,samples:A}}function F0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Bn,o=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,M=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let S=r?0:n,E=S*4,b=p.clippingState||null;l.value=b,b=h(m,u,E,f);for(let P=0;P!==E;++P)b[P]=e[P];p.clippingState=b,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,m){let M=d!==null?d.length:0,g=null;if(M!==0){if(g=l.value,m!==!0||g===null){let p=f+M*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<p)&&(g=new Float32Array(p));for(let E=0,b=f;E!==M;++E,b+=4)a.copy(d[E]).applyMatrix4(S,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}var bu=256,O0=3,B0=20,Hu=256,Wu=16,z0=3,k0=new B,G0=new Me,ko=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Bo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=k0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(G0));let g=new Es(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=m,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(bu,Pr(t))}_fromTexture(t,e){t.mapping===fi||t.mapping===Ri?this._setSize(t.image.length===0?bu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=zo(t,!1,!1),n=Math.log2(t)-O0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=zo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=V0(),this._integrationMaterial=H0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Wu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-z0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Hu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=W0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function V0(){return Is("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hu}u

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
	`)}function H0(){return Is("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wu}},`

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
	`)}function W0(){return Is("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function X0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Sr||f===br)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let M=new Dr(m.height);return M.fromEquirectangularTexture(i,u),t.set(u,M),u.addEventListener("dispose",c),o(M.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===Sr||f===br,M=f===fi||f===Ri;if(m||M){let g=e.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new ko(i)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let S=u.image;return m&&S&&S.height>0||M&&S&&l(S)?(n===null&&(n=new ko(i)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===Sr?u.mapping=fi:f===br&&(u.mapping=Ri),u}function l(u){let f=0,m=6;for(let M=0;M<m;M++)u[M]!==void 0&&f++;return f===m}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function q0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Zn("WebGLRenderer: "+n+" extension not supported."),s}}}function Y0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let M=r.get(m);M&&(t.remove(M),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function h(m){let M=m.attributes;for(let g in M)t.update(M[g],i.ARRAY_BUFFER)}function d(m){let M=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let S=M!==null?M.count:g.count-1,E=g.count>=65535?ir:nr,b=new E(Math.ceil(S/3)*6,1),P=b.array;if(M!==null){let v=M.array;p=M.version;for(let T=0,z=0;T<S;T+=3){let C=v[T+0],G=v[T+1],$=v[T+2];P[z++]=C,P[z++]=G,P[z++]=G,P[z++]=$,P[z++]=$,P[z++]=C}}else{p=g.version;for(let v=0,T=0;v<S;v+=3){let z=v+0,C=v+1,G=v+2;P[T++]=z,P[T++]=C,P[T++]=C,P[T++]=G,P[T++]=G,P[T++]=z}}b.version=p;let A=r.get(m);A&&t.remove(A),r.set(m,b)}function u(m){let M=r.get(m);if(M){let g=m.index;g!==null&&M.version<g.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in s){let M=s[m].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Z0(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let M=0;for(let g=0;g<f;g++)M+=u[g];e.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function K0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:te("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function J0(i,t,e){let n=new WeakMap,s=new ge;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let z=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",z)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],E=0;f===!0&&(E=1),m===!0&&(E=2),M===!0&&(E=3);let b=o.attributes.position.count*E,P=1;b>t.maxTextureSize&&(P=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let A=new Float32Array(b*P*4*d),v=new js(A,b,P,d);v.type=In,v.needsUpdate=!0;let T=E*4;for(let C=0;C<d;C++){let G=g[C],$=p[C],F=S[C],X=b*P*4*C;for(let Y=0;Y<G.count;Y++){let rt=Y*T;f===!0&&(s.fromBufferAttribute(G,Y),A[X+rt+0]=s.x,A[X+rt+1]=s.y,A[X+rt+2]=s.z,A[X+rt+3]=0),m===!0&&(s.fromBufferAttribute($,Y),A[X+rt+4]=s.x,A[X+rt+5]=s.y,A[X+rt+6]=s.z,A[X+rt+7]=0),M===!0&&(s.fromBufferAttribute(F,Y),A[X+rt+8]=s.x,A[X+rt+9]=s.y,A[X+rt+10]=s.z,A[X+rt+11]=F.itemSize===4?s.w:1)}}u={count:d,texture:v,size:new Bt(b,P)},n.set(o,u),o.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let M=0;M<c.length;M++)f+=c[M];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function $0(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Q0={[Bl]:"LINEAR_TONE_MAPPING",[zl]:"REINHARD_TONE_MAPPING",[kl]:"CINEON_TONE_MAPPING",[Gl]:"ACES_FILMIC_TONE_MAPPING",[Hl]:"AGX_TONE_MAPPING",[Wl]:"NEUTRAL_TONE_MAPPING",[Vl]:"CUSTOM_TONE_MAPPING"};function j0(i,t,e,n,s,r){let a=new yn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new dn;h.setAttribute("position",new Ze([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ze([0,2,0,0,2,0],2));let d=new Oa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new fn(h,d),f=new ws(-1,1,1,-1,0,1),m=null,M=null,g=!1,p,S=null,E=[],b=!1,P=performance.now();this.setSize=function(A,v){a.setSize(A,v),o!==null&&o.setSize(A,v),l!==null&&l.setSize(A,v);for(let T=0;T<E.length;T++){let z=E[T];z.setSize&&z.setSize(A,v)}},this.setEffects=function(A){E=A,b=E.length>0&&E[0].isRenderPass===!0;let v=a.width,T=a.height;E.length>0&&o===null&&(o=new yn(v,T,{type:Gn,depthBuffer:!1,stencilBuffer:!1}),l=new yn(v,T,{type:Gn,depthBuffer:!1,stencilBuffer:!1}));let z=s===!0&&E.some(C=>C.needsDepthTexture===!0);z!==(a.depthTexture!==null)&&(z===!0&&c===null&&(c=new ui(v,T),r===!0&&(c.format=ti,c.type=Zi)),a.dispose(),a.depthTexture=z?c:null,a.resolveDepthBuffer=z,a.storeMultisampledDepthBuffer=z);for(let C=0;C<E.length;C++){let G=E[C];G.setSize&&G.setSize(v,T),z&&G.needsDepthTexture===!0&&G.setDepthTexture&&G.setDepthTexture(c)}},this.begin=function(A,v){if(g||A.toneMapping===jn&&E.length===0)return!1;if(S=v,v!==null){let T=v.width,z=v.height;(a.width!==T||a.height!==z)&&this.setSize(T,z)}return b===!1&&A.setRenderTarget(a),p=A.toneMapping,A.toneMapping=jn,!0},this.hasRenderPass=function(){return b},this.end=function(A){A.toneMapping=p,g=!0;let v=performance.now(),T=(v-P)/1e3;P=v;let z=a,C=o;for(let G=0;G<E.length;G++){let $=E[G];$.enabled!==!1&&($.render(A,C,z,T),$.needsSwap!==!1&&(z=C,C=C===o?l:o))}if(m!==A.outputColorSpace||M!==A.toneMapping){m=A.outputColorSpace,M=A.toneMapping,d.defines={},_e.getTransfer(m)===Ae&&(d.defines.SRGB_TRANSFER="");let G=Q0[M];G&&(d.defines[G]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=z.texture,A.setRenderTarget(S),A.render(u,f),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Xu=new je,qu=new ui(1,1),Yu=new or(1),Zu=new js,Ku=new Aa,Ju=new ar,Tu=[],wu=[],Eu=new Float32Array(16),Au=new Float32Array(9),Ru=new Float32Array(4);function Ls(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Tu[s];if(r===void 0&&(r=new Float32Array(s),Tu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Vo(i,t){let e=wu[t];e===void 0&&(e=new Int32Array(t),wu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function tg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2fv(this.addr,t),qe(e,t)}}function ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;i.uniform3fv(this.addr,t),qe(e,t)}}function ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4fv(this.addr,t),qe(e,t)}}function sg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Ru.set(n),i.uniformMatrix2fv(this.addr,!1,Ru),qe(e,n)}}function rg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Au.set(n),i.uniformMatrix3fv(this.addr,!1,Au),qe(e,n)}}function ag(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Eu.set(n),i.uniformMatrix4fv(this.addr,!1,Eu),qe(e,n)}}function og(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2iv(this.addr,t),qe(e,t)}}function cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3iv(this.addr,t),qe(e,t)}}function hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4iv(this.addr,t),qe(e,t)}}function ug(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2uiv(this.addr,t),qe(e,t)}}function fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3uiv(this.addr,t),qe(e,t)}}function pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4uiv(this.addr,t),qe(e,t)}}function Ho(i){return i.version===0&&(i.compareFunction=ic,i.needsUpdate=!0),i}function mg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ho(qu):r=Xu,e.setTexture2D(t||r,s)}function gg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ku,s)}function vg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ho(Yu):r=Ju,e.setTextureCube(t||r,s)}function xg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Zu,s)}function _g(i){switch(i){case 5126:return tg;case 35664:return eg;case 35665:return ng;case 35666:return ig;case 35674:return sg;case 35675:return rg;case 35676:return ag;case 5124:case 35670:return og;case 35667:case 35671:return lg;case 35668:case 35672:return cg;case 35669:case 35673:return hg;case 5125:return ug;case 36294:return dg;case 36295:return fg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return vg;case 36289:case 36303:case 36311:case 36292:return xg}}function yg(i,t){i.uniform1fv(this.addr,t)}function Mg(i,t){let e=Ls(t,this.size,2);i.uniform2fv(this.addr,e)}function Sg(i,t){let e=Ls(t,this.size,3);i.uniform3fv(this.addr,e)}function bg(i,t){let e=Ls(t,this.size,4);i.uniform4fv(this.addr,e)}function Tg(i,t){let e=Ls(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function wg(i,t){let e=Ls(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Eg(i,t){let e=Ls(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ag(i,t){i.uniform1iv(this.addr,t)}function Rg(i,t){i.uniform2iv(this.addr,t)}function Cg(i,t){i.uniform3iv(this.addr,t)}function Pg(i,t){i.uniform4iv(this.addr,t)}function Ig(i,t){i.uniform1uiv(this.addr,t)}function Lg(i,t){i.uniform2uiv(this.addr,t)}function Dg(i,t){i.uniform3uiv(this.addr,t)}function Ng(i,t){i.uniform4uiv(this.addr,t)}function Ug(i,t,e){let n=this.cache,s=t.length,r=Vo(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ho(qu):a=Xu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Fg(i,t,e){let n=this.cache,s=t.length,r=Vo(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ku,r[a])}function Og(i,t,e){let n=this.cache,s=t.length,r=Vo(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ho(Yu):a=Ju;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Bg(i,t,e){let n=this.cache,s=t.length,r=Vo(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Zu,r[a])}function zg(i){switch(i){case 5126:return yg;case 35664:return Mg;case 35665:return Sg;case 35666:return bg;case 35674:return Tg;case 35675:return wg;case 35676:return Eg;case 5124:case 35670:return Ag;case 35667:case 35671:return Rg;case 35668:case 35672:return Cg;case 35669:case 35673:return Pg;case 5125:return Ig;case 36294:return Lg;case 36295:return Dg;case 36296:return Ng;case 35678:case 36198:case 36298:case 36306:case 35682:return Ug;case 35679:case 36299:case 36307:return Fg;case 35680:case 36300:case 36308:case 36293:return Og;case 36289:case 36303:case 36311:case 36292:return Bg}}var Mc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=_g(e.type)}},Sc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zg(e.type)}},bc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},xc=/(\w+)(\])?(\[|\.)?/g;function Cu(i,t){i.seq.push(t),i.map[t.id]=t}function kg(i,t,e){let n=i.name,s=n.length;for(xc.lastIndex=0;;){let r=xc.exec(n),a=xc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Cu(e,c===void 0?new Mc(o,i,t):new Sc(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new bc(o),Cu(e,d)),e=d}}}var Ps=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);kg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Pu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Gg=37297,Vg=0;function Hg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Iu=new ne;function Wg(i){_e._getMatrix(Iu,_e.workingColorSpace,i);let t=`mat3( ${Iu.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(i)){case Js:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Lu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Hg(i.getShaderSource(t),o)}else return r}function Xg(i,t){let e=Wg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var qg={[Bl]:"Linear",[zl]:"Reinhard",[kl]:"Cineon",[Gl]:"ACESFilmic",[Hl]:"AgX",[Wl]:"Neutral",[Vl]:"Custom"};function Yg(i,t){let e=qg[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Oo=new B;function Zg(){_e.getLuminanceCoefficients(Oo);let i=Oo.x.toFixed(4),t=Oo.y.toFixed(4),e=Oo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lr).join(`
`)}function Jg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $g(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Lr(i){return i!==""}function Du(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Nu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Qg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tc(i){return i.replace(Qg,jg)}function jg(i,t){let e=fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Tc(e)}var tv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uu(i){return i.replace(tv,ev)}function ev(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var nv={[yr]:"SHADOWMAP_TYPE_PCF",[As]:"SHADOWMAP_TYPE_VSM"};function iv(i){return nv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var sv={[Ri]:"ENVMAP_MODE_REFRACTION"};function rv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":sv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var av={[Ol]:"ENVMAP_BLENDING_MULTIPLY",[Zh]:"ENVMAP_BLENDING_MIX",[Kh]:"ENVMAP_BLENDING_ADD"};function ov(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":av[i.combine]||"ENVMAP_BLENDING_NONE"}function lv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=iv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=rv(e),d=ov(e),u=Kg(e),f=Jg(r),m=s.createProgram(),M,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Lr).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Lr).join(`
`),g.length>0&&(g+=`
`)):(M=[Fu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lr).join(`
`),g=[Fu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==jn?"#define TONE_MAPPING":"",e.toneMapping!==jn?fe.tonemapping_pars_fragment:"",e.toneMapping!==jn?Yg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,Xg("linearToOutputTexel",e.outputColorSpace),Zg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Lr).join(`
`)),a=Tc(a),a=Du(a,e),a=Nu(a,e),o=Tc(o),o=Du(o,e),o=Nu(o,e),a=Uu(a),o=Uu(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",e.glslVersion===mi?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mi?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=p+M+a,E=p+g+o,b=Pu(s,s.VERTEX_SHADER,S),P=Pu(s,s.FRAGMENT_SHADER,E);s.attachShader(m,b),s.attachShader(m,P),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function A(C){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(m)||"",$=s.getShaderInfoLog(b)||"",F=s.getShaderInfoLog(P)||"",X=G.trim(),Y=$.trim(),rt=F.trim(),q=!0,at=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,b,P);else{let j=Lu(s,b,"vertex"),lt=Lu(s,P,"fragment");te("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+X+`
`+j+`
`+lt)}else X!==""?Qt("WebGLProgram: Program Info Log:",X):(Y===""||rt==="")&&(at=!1);at&&(C.diagnostics={runnable:q,programLog:X,vertexShader:{log:Y,prefix:M},fragmentShader:{log:rt,prefix:g}})}s.deleteShader(b),s.deleteShader(P),v=new Ps(s,m),T=$g(s,m)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(m,Gg)),z},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Vg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=P,this}var cv=0,wc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ec(t),e.set(t,n)),n}},Ec=class{constructor(t){this.id=cv++,this.code=t,this.usedTimes=0}};function hv(i){return i===Ci||i===Rr||i===Cr}function uv(i,t,e,n,s,r){let a=new tr,o=new wc,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,T,z,C,G,$){let F=C.fog,X=G.geometry,Y=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,rt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,q=t.get(v.envMap||Y,rt),at=u[v.type],j=n.precision;v.precision!==null&&(j=n.getMaxPrecision(v.precision),j!==v.precision&&Qt("WebGLProgram.getParameters:",v.precision,"not supported, using",j,"instead."));let lt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Nt=lt!==void 0?lt.length:0,ft=0;X.morphAttributes.position!==void 0&&(ft=1),X.morphAttributes.normal!==void 0&&(ft=2),X.morphAttributes.color!==void 0&&(ft=3);let re,it,Pt,Ot;if(at){let Mt=ni[at];re=Mt.vertexShader,it=Mt.fragmentShader}else{re=v.vertexShader,it=v.fragmentShader;let Mt=o.getVertexShaderStage(v),I=o.getFragmentShaderStage(v);o.update(v,Mt,I),Pt=Mt.id,Ot=I.id}let kt=i.getRenderTarget(),Ct=i.state.buffers.depth.getReversed(),Jt=G.isInstancedMesh===!0,Te=G.isBatchedMesh===!0,Lt=!!v.map,pe=!!v.matcap,ue=!!q,ie=ue&&q.isPMREMTexture===!0,Ue=!!v.aoMap,ye=!!v.lightMap,we=!!v.bumpMap&&v.wireframe===!1,ve=!!v.normalMap,Je=!!v.displacementMap,Pe=!!v.emissiveMap,Fe=!!v.metalnessMap,Re=!!v.roughnessMap,ae=v.anisotropy>0,U=v.clearcoat>0,$t=v.diffuseRoughness>0,xe=v.dispersion>0,be=v.retroreflectivity>0,_t=v.iridescence>0,Ce=v.sheen>0,Yt=v.transmission>0,Kt=ae&&!!v.anisotropyMap,w=U&&!!v.clearcoatMap,x=U&&!!v.clearcoatNormalMap,k=U&&!!v.clearcoatRoughnessMap,pt=$t&&!!v.diffuseRoughnessMap,nt=_t&&!!v.iridescenceMap,yt=_t&&!!v.iridescenceThicknessMap,St=Ce&&!!v.sheenColorMap,tt=Ce&&!!v.sheenRoughnessMap,et=!!v.specularMap,bt=!!v.specularColorMap,Ut=!!v.specularIntensityMap,R=Yt&&!!v.transmissionMap,Q=Yt&&!!v.thicknessMap,ut=!!v.gradientMap,xt=!!v.alphaMap,ct=v.alphaTest>0,vt=!!v.alphaHash,Zt=!!v.extensions,ht=jn;v.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(ht=i.toneMapping);let ee=ie?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Et={shaderID:at,shaderType:v.type,shaderName:v.name,vertexShader:re,fragmentShader:it,defines:v.defines,customVertexShaderID:Pt,customFragmentShaderID:Ot,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:j,batching:Te,batchingColor:Te&&G._colorsTexture!==null,instancing:Jt,instancingColor:Jt&&G.instanceColor!==null,instancingMorph:Jt&&G.morphTexture!==null,outputColorSpace:kt===null?i.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:_e.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Lt,matcap:pe,envMap:ue,envMapMode:ue&&q.mapping,envMapPMREM:ie,envMapMaxLod:ie?ee.length-1:null,envMapSize:ie?ee[0].width:null,aoMap:Ue,lightMap:ye,bumpMap:we,normalMap:ve,displacementMap:Je,emissiveMap:Pe,normalMapObjectSpace:ve&&v.normalMapType===Qh,normalMapTangentSpace:ve&&v.normalMapType===tc,packedNormalMap:ve&&v.normalMapType===tc&&hv(v.normalMap.format),metalnessMap:Fe,roughnessMap:Re,anisotropy:ae,anisotropyMap:Kt,clearcoat:U,clearcoatMap:w,clearcoatNormalMap:x,clearcoatRoughnessMap:k,diffuseRoughness:$t,diffuseRoughnessMap:pt,dispersion:xe,retroreflection:be,iridescence:_t,iridescenceMap:nt,iridescenceThicknessMap:yt,sheen:Ce,sheenColorMap:St,sheenRoughnessMap:tt,specularMap:et,specularColorMap:bt,specularIntensityMap:Ut,transmission:Yt,transmissionMap:R,thicknessMap:Q,gradientMap:ut,opaque:v.transparent===!1&&v.blending===Rs&&v.alphaToCoverage===!1,alphaMap:xt,alphaTest:ct,alphaHash:vt,combine:v.combine,mapUv:Lt&&f(v.map.channel),aoMapUv:Ue&&f(v.aoMap.channel),lightMapUv:ye&&f(v.lightMap.channel),bumpMapUv:we&&f(v.bumpMap.channel),normalMapUv:ve&&f(v.normalMap.channel),displacementMapUv:Je&&f(v.displacementMap.channel),emissiveMapUv:Pe&&f(v.emissiveMap.channel),metalnessMapUv:Fe&&f(v.metalnessMap.channel),roughnessMapUv:Re&&f(v.roughnessMap.channel),anisotropyMapUv:Kt&&f(v.anisotropyMap.channel),clearcoatMapUv:w&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:St&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:tt&&f(v.sheenRoughnessMap.channel),specularMapUv:et&&f(v.specularMap.channel),specularColorMapUv:bt&&f(v.specularColorMap.channel),specularIntensityMapUv:Ut&&f(v.specularIntensityMap.channel),transmissionMapUv:R&&f(v.transmissionMap.channel),thicknessMapUv:Q&&f(v.thicknessMap.channel),alphaMapUv:xt&&f(v.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(ve||ae),vertexNormals:!!X.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!X.attributes.uv&&(Lt||xt),fog:!!F,useFog:v.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||X.attributes.normal===void 0&&ve===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ct,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Nt,morphTextureStride:ft,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:$.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:ht,decodeVideoTexture:Lt&&v.map.isVideoTexture===!0&&_e.getTransfer(v.map.colorSpace)===Ae,decodeVideoTextureEmissive:Pe&&v.emissiveMap.isVideoTexture===!0&&_e.getTransfer(v.emissiveMap.colorSpace)===Ae,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===We,flipSided:v.side===tn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Zt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&v.extensions.multiDraw===!0||Te)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function M(v){let T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(let z in v.defines)T.push(z),T.push(v.defines[z]);return v.isRawShaderMaterial===!1&&(g(T,v),p(T,v)),T.push(v.customProgramCacheKey),T.join()}function g(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapPMREM),v.push(T.envMapMaxLod),v.push(T.envMapSize),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.diffuseRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.numSunLights),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numSunLightShadows),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbeGrids),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function p(v,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function S(v){let T=u[v.type],z;if(T){let C=ni[T];z=vu.clone(C.uniforms)}else z=v.uniforms;return z}function E(v,T){let z=h.get(T);return z!==void 0?++z.usedTimes:(z=new lv(i,T,v,s),c.push(z),h.set(T,z)),z}function b(v){if(--v.usedTimes===0){let T=c.indexOf(v);c[T]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function P(v){o.remove(v)}function A(){o.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:S,acquireProgram:E,releaseProgram:b,releaseShaderCache:P,programs:c,dispose:A}}function dv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function fv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ou(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,m,M,g,p){let S=i[t];return S===void 0?(S={id:u.id,object:u,geometry:f,material:m,materialVariant:a(u),groupOrder:M,renderOrder:u.renderOrder,z:g,group:p},i[t]=S):(S.id=u.id,S.object=u,S.geometry=f,S.material=m,S.materialVariant=a(u),S.groupOrder=M,S.renderOrder=u.renderOrder,S.z=g,S.group=p),t++,S}function l(u,f,m,M,g,p,S){S.reversedDepth===!0&&(g=-g);let E=o(u,f,m,M,g,p);m.transmission>0?n.push(E):m.transparent===!0?s.push(E):e.push(E)}function c(u,f,m,M,g,p){let S=o(u,f,m,M,g,p);m.transmission>0?n.unshift(S):m.transparent===!0?s.unshift(S):e.unshift(S)}function h(u,f){e.length>1&&e.sort(u||fv),n.length>1&&n.sort(f||Ou),s.length>1&&s.sort(f||Ou)}function d(){for(let u=t,f=i.length;u<f;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function pv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Bu,i.set(n,[a])):s>=r.length?(a=new Bu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function mv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new Me};break;case"SpotLight":e={position:new B,direction:new B,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Me,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":e={color:new Me,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function gv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var vv=0;function xv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function _v(i){let t=new mv,e=gv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new Oe,a=new Oe;function o(c){let h=0,d=0,u=0,f=0,m=0,M=0,g=0,p=0,S=0,E=0,b=0,P=0,A=0,v=0,T=0,z=0;c.sort(xv);for(let G=0,$=c.length;G<$;G++){let F=c[G],X=F.color,Y=F.intensity,rt=F.distance,q=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Ci?q=F.shadow.map.texture:q=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=X.r*Y,d+=X.g*Y,u+=X.b*Y;else if(F.isSunLight){let at=t.get(F);if(at.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let j=F.shadow,lt=e.get(F);lt.shadowIntensity=j.intensity,lt.shadowBias=j.bias,lt.shadowNormalBias=j.normalBias,lt.shadowRadius=j.radius,lt.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[m]=lt,n.sunShadowMap[m]=q;let Nt=j.getViewportCount();for(let ft=0;ft<Nt;ft++)n.sunShadowMatrix[M+ft]=j.getMatrix(ft),n.sunShadowCascade[M+ft]=j._cascadeData[ft];M+=Nt,m++}n.sun[f]=at,f++}else if(F.isDirectionalLight){let at=t.get(F);if(at.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let j=F.shadow,lt=e.get(F);lt.shadowIntensity=j.intensity,lt.shadowBias=j.bias,lt.shadowNormalBias=j.normalBias,lt.shadowRadius=j.radius,lt.shadowMapSize=j.mapSize,n.directionalShadow[g]=lt,n.directionalShadowMap[g]=q,n.directionalShadowMatrix[g]=F.shadow.matrix,P++}n.directional[g]=at,g++}else if(F.isSpotLight){let at=t.get(F);at.position.setFromMatrixPosition(F.matrixWorld),at.color.copy(X).multiplyScalar(Y),at.distance=rt,at.coneCos=Math.cos(F.angle),at.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),at.decay=F.decay,n.spot[S]=at;let j=F.shadow;if(F.map&&(n.spotLightMap[T]=F.map,T++,j.updateMatrices(F),F.castShadow&&z++),n.spotLightMatrix[S]=j.matrix,F.castShadow){let lt=e.get(F);lt.shadowIntensity=j.intensity,lt.shadowBias=j.bias,lt.shadowNormalBias=j.normalBias,lt.shadowRadius=j.radius,lt.shadowMapSize=j.mapSize,n.spotShadow[S]=lt,n.spotShadowMap[S]=q,v++}S++}else if(F.isRectAreaLight){let at=t.get(F);at.color.copy(X).multiplyScalar(Y),at.halfWidth.set(F.width*.5,0,0),at.halfHeight.set(0,F.height*.5,0),n.rectArea[E]=at,E++}else if(F.isPointLight){let at=t.get(F);if(at.color.copy(F.color).multiplyScalar(F.intensity),at.distance=F.distance,at.decay=F.decay,F.castShadow){let j=F.shadow,lt=e.get(F);lt.shadowIntensity=j.intensity,lt.shadowBias=j.bias,lt.shadowNormalBias=j.normalBias,lt.shadowRadius=j.radius,lt.shadowMapSize=j.mapSize,lt.shadowCameraNear=j.camera.near,lt.shadowCameraFar=j.camera.far,n.pointShadow[p]=lt,n.pointShadowMap[p]=q,n.pointShadowMatrix[p]=F.shadow.matrix,A++}n.point[p]=at,p++}else if(F.isHemisphereLight){let at=t.get(F);at.skyColor.copy(F.color).multiplyScalar(Y),at.groundColor.copy(F.groundColor).multiplyScalar(Y),n.hemi[b]=at,b++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let C=n.hash;(C.sunLength!==f||C.directionalLength!==g||C.pointLength!==p||C.spotLength!==S||C.rectAreaLength!==E||C.hemiLength!==b||C.numSunShadows!==m||C.numDirectionalShadows!==P||C.numPointShadows!==A||C.numSpotShadows!==v||C.numSpotMaps!==T)&&(n.sun.length=f,n.directional.length=g,n.spot.length=S,n.rectArea.length=E,n.point.length=p,n.hemi.length=b,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+T-z,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=z,C.sunLength=f,C.directionalLength=g,C.pointLength=p,C.spotLength=S,C.rectAreaLength=E,C.hemiLength=b,C.numSunShadows=m,C.numDirectionalShadows=P,C.numPointShadows=A,C.numSpotShadows=v,C.numSpotMaps=T,n.version=vv++)}function l(c,h){let d=0,u=0,f=0,m=0,M=0,g=0,p=h.matrixWorldInverse;for(let S=0,E=c.length;S<E;S++){let b=c[S];if(b.isSunLight){let P=n.sun[d];P.direction.setFromMatrixPosition(b.matrixWorld),P.direction.transformDirection(p),d++}else if(b.isDirectionalLight){let P=n.directional[u];P.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(p),u++}else if(b.isSpotLight){let P=n.spot[m];P.position.setFromMatrixPosition(b.matrixWorld),P.position.applyMatrix4(p),P.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(p),m++}else if(b.isRectAreaLight){let P=n.rectArea[M];P.position.setFromMatrixPosition(b.matrixWorld),P.position.applyMatrix4(p),a.identity(),r.copy(b.matrixWorld),r.premultiply(p),a.extractRotation(r),P.halfWidth.set(b.width*.5,0,0),P.halfHeight.set(0,b.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),M++}else if(b.isPointLight){let P=n.point[f];P.position.setFromMatrixPosition(b.matrixWorld),P.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){let P=n.hemi[g];P.direction.setFromMatrixPosition(b.matrixWorld),P.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:n}}function zu(i){let t=new _v(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function yv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new zu(i),t.set(s,[o])):r>=a.length?(o=new zu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Mv=`void main() {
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
}`,bv=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Tv=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],ku=new Oe,Ir=new B,_c=new B;function wv(i,t,e){let n=new Gi,s=new Bt,r=new Bt,a=new ge,o=new Ba,l=new za,c={},h=e.maxTextureSize,d={[Ai]:tn,[tn]:Ai,[We]:We},u=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:Mv,fragmentShader:Sv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new dn;m.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new fn(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yr;let p=this.type;this.render=function(A,v,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===Ch&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=yr);let z=i.getRenderTarget(),C=i.getActiveCubeFace(),G=i.getActiveMipmapLevel(),$=i.state;$.setBlending(qi),$.buffers.depth.getReversed()===!0?$.buffers.color.setClear(0,0,0,0):$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let F=p!==this.type;F&&v.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(Y=>Y.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,Y=A.length;X<Y;X++){let rt=A[X],q=rt.shadow;if(q===void 0){Qt("WebGLShadowMap:",rt,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let at=q.getFrameExtents();s.multiply(at),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/at.x),s.x=r.x*at.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/at.y),s.y=r.y*at.y,q.mapSize.y=r.y));let j=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=j,q.map===null||F===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===As){if(rt.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new yn(s.x,s.y,{format:Ci,type:Gn,minFilter:Ke,magFilter:Ke,generateMipmaps:!1}),q.map.texture.name=rt.name+".shadowMap",q.map.depthTexture=new ui(s.x,s.y,In),q.map.depthTexture.name=rt.name+".shadowMapDepth",q.map.depthTexture.format=Kn,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=ze,q.map.depthTexture.magFilter=ze}else rt.isPointLight?(q.map=new Dr(s.x),q.map.depthTexture=new or(s.x,kn)):(q.map=new yn(s.x,s.y),q.map.depthTexture=new ui(s.x,s.y,kn)),q.map.depthTexture.name=rt.name+".shadowMap",q.map.depthTexture.format=Kn,this.type===yr?(q.map.depthTexture.compareFunction=j?nc:ec,q.map.depthTexture.minFilter=Ke,q.map.depthTexture.magFilter=Ke):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=ze,q.map.depthTexture.magFilter=ze);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let lt=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();rt.isPointLight!==!0&&q.updateMatrices(rt,T);let Nt=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:T.layers;for(let ft=0;ft<lt;ft++){let re=q.getCamera(ft);if(rt.isPointLight){let it=q.camera,Pt=q.matrix,Ot=rt.distance||it.far;Ot!==it.far&&(it.far=Ot,it.updateProjectionMatrix()),Ir.setFromMatrixPosition(rt.matrixWorld),it.position.copy(Ir),_c.copy(it.position),_c.add(bv[ft]),it.up.copy(Tv[ft]),it.lookAt(_c),it.updateMatrixWorld(),Pt.makeTranslation(-Ir.x,-Ir.y,-Ir.z),ku.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),q._frustum.setFromProjectionMatrix(ku,it.coordinateSystem,it.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,ft),i.clear();else{ft===0&&(i.setRenderTarget(q.map),i.clear());let it=q.getViewport(ft);a.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),$.viewport(a)}n=q.getFrustum(ft),b(v,T,re,rt,Nt,this.type)}q.isPointLightShadow!==!0&&this.type===As&&S(q,T),q.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(z,C,G)};function S(A,v){let T=t.update(M);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new yn(s.x,s.y,{format:Ci,type:Gn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(v,null,T,u,M,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(v,null,T,f,M,null)}function E(A,v,T,z){let C=null,G=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(G!==void 0)C=G;else if(C=T.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let $=C.uuid,F=v.uuid,X=c[$];X===void 0&&(X={},c[$]=X);let Y=X[F];Y===void 0&&(Y=C.clone(),X[F]=Y,v.addEventListener("dispose",P)),C=Y}if(C.visible=v.visible,C.wireframe=v.wireframe,z===As?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:d[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let $=i.properties.get(C);$.light=T}return C}function b(A,v,T,z,C,G){if(A.visible===!1)return;if(A.layers.test(C)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&G===As)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);let X=t.update(A),Y=A.material;if(Array.isArray(Y)){let rt=X.groups;for(let q=0,at=rt.length;q<at;q++){let j=rt[q],lt=Y[j.materialIndex];if(lt&&lt.visible){let Nt=E(A,lt,z,G);A.onBeforeShadow(i,A,v,T,X,Nt,j),i.renderBufferDirect(T,null,X,Nt,A,j),A.onAfterShadow(i,A,v,T,X,Nt,j)}}}else if(Y.visible){let rt=E(A,Y,z,G);A.onBeforeShadow(i,A,v,T,X,rt,null),i.renderBufferDirect(T,null,X,rt,A,null),A.onAfterShadow(i,A,v,T,X,rt,null)}}let F=A.children;for(let X=0,Y=F.length;X<Y;X++)b(F[X],v,T,z,C,G)}function P(A){A.target.removeEventListener("dispose",P);for(let T in c){let z=c[T],C=A.target.uuid;C in z&&(z[C].dispose(),delete z[C])}}}function Ev(i,t){function e(){let R=!1,Q=new ge,ut=null,xt=new ge(0,0,0,0);return{setMask:function(ct){ut!==ct&&!R&&(i.colorMask(ct,ct,ct,ct),ut=ct)},setLocked:function(ct){R=ct},setClear:function(ct,vt,Zt,ht,ee){ee===!0&&(ct*=ht,vt*=ht,Zt*=ht),Q.set(ct,vt,Zt,ht),xt.equals(Q)===!1&&(i.clearColor(ct,vt,Zt,ht),xt.copy(Q))},reset:function(){R=!1,ut=null,xt.set(-1,0,0,0)}}}function n(){let R=!1,Q=!1,ut=null,xt=null,ct=null;return{setReversed:function(vt){if(Q!==vt){let Zt=t.get("EXT_clip_control");vt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),Q=vt;let ht=ct;ct=null,this.setClear(ht)}},getReversed:function(){return Q},setTest:function(vt){vt?Ct(i.DEPTH_TEST):Jt(i.DEPTH_TEST)},setMask:function(vt){ut!==vt&&!R&&(i.depthMask(vt),ut=vt)},setFunc:function(vt){if(Q&&(vt=cu[vt]),xt!==vt){switch(vt){case ga:i.depthFunc(i.NEVER);break;case va:i.depthFunc(i.ALWAYS);break;case xa:i.depthFunc(i.LESS);break;case vs:i.depthFunc(i.LEQUAL);break;case _a:i.depthFunc(i.EQUAL);break;case ya:i.depthFunc(i.GEQUAL);break;case Ma:i.depthFunc(i.GREATER);break;case Sa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=vt}},setLocked:function(vt){R=vt},setClear:function(vt){ct!==vt&&(ct=vt,Q&&(vt=1-vt),i.clearDepth(vt))},reset:function(){R=!1,ut=null,xt=null,ct=null,Q=!1}}}function s(){let R=!1,Q=null,ut=null,xt=null,ct=null,vt=null,Zt=null,ht=null,ee=null;return{setTest:function(Et){R||(Et?Ct(i.STENCIL_TEST):Jt(i.STENCIL_TEST))},setMask:function(Et){Q!==Et&&!R&&(i.stencilMask(Et),Q=Et)},setFunc:function(Et,Mt,I){(ut!==Et||xt!==Mt||ct!==I)&&(i.stencilFunc(Et,Mt,I),ut=Et,xt=Mt,ct=I)},setOp:function(Et,Mt,I){(vt!==Et||Zt!==Mt||ht!==I)&&(i.stencilOp(Et,Mt,I),vt=Et,Zt=Mt,ht=I)},setLocked:function(Et){R=Et},setClear:function(Et){ee!==Et&&(i.clearStencil(Et),ee=Et)},reset:function(){R=!1,Q=null,ut=null,xt=null,ct=null,vt=null,Zt=null,ht=null,ee=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],M=null,g=!1,p=null,S=null,E=null,b=null,P=null,A=null,v=null,T=new Me(0,0,0),z=0,C=!1,G=null,$=null,F=null,X=null,Y=null,rt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,at=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(j)[1]),q=at>=1):j.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),q=at>=2);let lt=null,Nt={},ft=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),it=new ge().fromArray(ft),Pt=new ge().fromArray(re);function Ot(R,Q,ut,xt){let ct=new Uint8Array(4),vt=i.createTexture();i.bindTexture(R,vt),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<ut;Zt++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(Q+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return vt}let kt={};kt[i.TEXTURE_2D]=Ot(i.TEXTURE_2D,i.TEXTURE_2D,1),kt[i.TEXTURE_CUBE_MAP]=Ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[i.TEXTURE_2D_ARRAY]=Ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),kt[i.TEXTURE_3D]=Ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ct(i.DEPTH_TEST),a.setFunc(vs),ve(!1),Je(Ll),Ct(i.CULL_FACE),ye(qi);function Ct(R){h[R]!==!0&&(i.enable(R),h[R]=!0)}function Jt(R){h[R]!==!1&&(i.disable(R),h[R]=!1)}function Te(R,Q){return R===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Q&&u[i.READ_FRAMEBUFFER]===Q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Q),u[i.DRAW_FRAMEBUFFER]=Q,u[i.READ_FRAMEBUFFER]=Q,!0):u[R]===Q?!1:(i.bindFramebuffer(R,Q),u[R]=Q,!0)}function Lt(R){return R===i.FRAMEBUFFER&&(R=i.DRAW_FRAMEBUFFER),u[R]||null}function pe(R,Q){let ut=m,xt=!1;if(R){ut=f.get(Q),ut===void 0&&(ut=[],f.set(Q,ut));let ct=R.textures;if(ut.length!==ct.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Zt=ct.length;vt<Zt;vt++)ut[vt]=i.COLOR_ATTACHMENT0+vt;ut.length=ct.length,xt=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,xt=!0);xt&&i.drawBuffers(ut)}function ue(R){return M!==R?(i.useProgram(R),M=R,!0):!1}let ie={[Yi]:i.FUNC_ADD,[Ih]:i.FUNC_SUBTRACT,[Lh]:i.FUNC_REVERSE_SUBTRACT};ie[Dh]=i.MIN,ie[Nh]=i.MAX;let Ue={[Uh]:i.ZERO,[Fh]:i.ONE,[Oh]:i.SRC_COLOR,[Ul]:i.SRC_ALPHA,[Hh]:i.SRC_ALPHA_SATURATE,[Gh]:i.DST_COLOR,[zh]:i.DST_ALPHA,[Bh]:i.ONE_MINUS_SRC_COLOR,[Fl]:i.ONE_MINUS_SRC_ALPHA,[Vh]:i.ONE_MINUS_DST_COLOR,[kh]:i.ONE_MINUS_DST_ALPHA,[Wh]:i.CONSTANT_COLOR,[Xh]:i.ONE_MINUS_CONSTANT_COLOR,[qh]:i.CONSTANT_ALPHA,[Yh]:i.ONE_MINUS_CONSTANT_ALPHA};function ye(R,Q,ut,xt,ct,vt,Zt,ht,ee,Et){if(R===qi){g===!0&&(Jt(i.BLEND),g=!1);return}if(g===!1&&(Ct(i.BLEND),g=!0),R!==Ph){if(R!==p||Et!==C){if((S!==Yi||P!==Yi)&&(i.blendEquation(i.FUNC_ADD),S=Yi,P=Yi),Et)switch(R){case Rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mr:i.blendFunc(i.ONE,i.ONE);break;case Dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:te("WebGLState: Invalid blending: ",R);break}else switch(R){case Rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Dl:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nl:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",R);break}E=null,b=null,A=null,v=null,T.set(0,0,0),z=0,p=R,C=Et}return}ct=ct||Q,vt=vt||ut,Zt=Zt||xt,(Q!==S||ct!==P)&&(i.blendEquationSeparate(ie[Q],ie[ct]),S=Q,P=ct),(ut!==E||xt!==b||vt!==A||Zt!==v)&&(i.blendFuncSeparate(Ue[ut],Ue[xt],Ue[vt],Ue[Zt]),E=ut,b=xt,A=vt,v=Zt),(ht.equals(T)===!1||ee!==z)&&(i.blendColor(ht.r,ht.g,ht.b,ee),T.copy(ht),z=ee),p=R,C=!1}function we(R,Q){R.side===We?Jt(i.CULL_FACE):Ct(i.CULL_FACE);let ut=R.side===tn;Q&&(ut=!ut),ve(ut),R.blending===Rs&&R.transparent===!1?ye(qi):ye(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let xt=R.stencilWrite;o.setTest(xt),xt&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Fe(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?Ct(i.SAMPLE_ALPHA_TO_COVERAGE):Jt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ve(R){G!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),G=R)}function Je(R){R!==Ah?(Ct(i.CULL_FACE),R!==$&&(R===Ll?i.cullFace(i.BACK):R===Rh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Jt(i.CULL_FACE),$=R}function Pe(R){R!==F&&(q&&i.lineWidth(R),F=R)}function Fe(R,Q,ut){R?(Ct(i.POLYGON_OFFSET_FILL),(X!==Q||Y!==ut)&&(X=Q,Y=ut,a.getReversed()&&(Q=-Q,ut=-ut),i.polygonOffset(Q,ut))):Jt(i.POLYGON_OFFSET_FILL)}function Re(R){R?Ct(i.SCISSOR_TEST):Jt(i.SCISSOR_TEST)}function ae(R){R===void 0&&(R=i.TEXTURE0+rt-1),lt!==R&&(i.activeTexture(R),lt=R)}function U(R,Q,ut){ut===void 0&&(lt===null?ut=i.TEXTURE0+rt-1:ut=lt);let xt=Nt[ut];xt===void 0&&(xt={type:void 0,texture:void 0},Nt[ut]=xt),(xt.type!==R||xt.texture!==Q)&&(lt!==ut&&(i.activeTexture(ut),lt=ut),i.bindTexture(R,Q||kt[R]),xt.type=R,xt.texture=Q)}function $t(){let R=Nt[lt];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function xe(){try{i.compressedTexImage2D(...arguments)}catch(R){te("WebGLState:",R)}}function be(){try{i.compressedTexImage3D(...arguments)}catch(R){te("WebGLState:",R)}}function _t(){try{i.texSubImage2D(...arguments)}catch(R){te("WebGLState:",R)}}function Ce(){try{i.texSubImage3D(...arguments)}catch(R){te("WebGLState:",R)}}function Yt(){try{i.compressedTexSubImage2D(...arguments)}catch(R){te("WebGLState:",R)}}function Kt(){try{i.compressedTexSubImage3D(...arguments)}catch(R){te("WebGLState:",R)}}function w(){try{i.texStorage2D(...arguments)}catch(R){te("WebGLState:",R)}}function x(){try{i.texStorage3D(...arguments)}catch(R){te("WebGLState:",R)}}function k(){try{i.texImage2D(...arguments)}catch(R){te("WebGLState:",R)}}function pt(){try{i.texImage3D(...arguments)}catch(R){te("WebGLState:",R)}}function nt(R){return d[R]!==void 0?d[R]:i.getParameter(R)}function yt(R,Q){d[R]!==Q&&(i.pixelStorei(R,Q),d[R]=Q)}function St(R){it.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),it.copy(R))}function tt(R){Pt.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),Pt.copy(R))}function et(R,Q){let ut=c.get(Q);ut===void 0&&(ut=new WeakMap,c.set(Q,ut));let xt=ut.get(R);xt===void 0&&(xt=i.getUniformBlockIndex(Q,R.name),i.uniformBlockBinding(Q,xt,xt),ut.set(R,xt))}function bt(R,Q,ut){let ct=c.get(Q).get(R);l[ct]!==ut&&(i.bindBufferBase(i.UNIFORM_BUFFER,ct,ut),l[ct]=ut)}function Ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},lt=null,Nt={},u={},l={},f=new WeakMap,m=[],M=null,g=!1,p=null,S=null,E=null,b=null,P=null,A=null,v=null,T=new Me(0,0,0),z=0,C=!1,G=null,$=null,F=null,X=null,Y=null,it.set(0,0,i.canvas.width,i.canvas.height),Pt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ct,disable:Jt,bindFramebuffer:Te,getBoundFramebuffer:Lt,drawBuffers:pe,useProgram:ue,setBlending:ye,setMaterial:we,setFlipSided:ve,setCullFace:Je,setLineWidth:Pe,setPolygonOffset:Fe,setScissorTest:Re,activeTexture:ae,bindTexture:U,unbindTexture:$t,compressedTexImage2D:xe,compressedTexImage3D:be,texImage2D:k,texImage3D:pt,pixelStorei:yt,getParameter:nt,updateUBOMapping:et,uniformBlockBinding:bt,texStorage2D:w,texStorage3D:x,texSubImage2D:_t,texSubImage3D:Ce,compressedTexSubImage2D:Yt,compressedTexSubImage3D:Kt,scissor:St,viewport:tt,reset:Ut}}function Av(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Bt,h=new WeakMap,d=new Set,u,f=new WeakMap,m=new Set,M=new FinalizationRegistry(w=>m.delete(w)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,x){return g?new OffscreenCanvas(w,x):Qs("canvas")}function S(w,x,k){let pt=1,nt=Kt(w);if((nt.width>k||nt.height>k)&&(pt=k/Math.max(nt.width,nt.height)),pt<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let yt=Math.floor(pt*nt.width),St=Math.floor(pt*nt.height);u===void 0&&(u=p(yt,St));let tt=x?p(yt,St):u;return tt.width=yt,tt.height=St,tt.getContext("2d").drawImage(w,0,0,yt,St),Qt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+yt+"x"+St+")."),tt}else return"data"in w&&Qt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),w;return w}function E(w){return w.type===In&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function b(w){i.generateMipmap(w)}function P(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(w,x,k,pt,nt,yt=!1){if(w!==null){if(i[w]!==void 0)return i[w];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let St;pt&&(St=t.get("EXT_texture_norm16"),St||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=x;if(x===i.RED&&(k===i.FLOAT&&(tt=i.R32F),k===i.HALF_FLOAT&&(tt=i.R16F),k===i.UNSIGNED_BYTE&&(tt=i.R8),k===i.UNSIGNED_SHORT&&St&&(tt=St.R16_EXT),k===i.SHORT&&St&&(tt=St.R16_SNORM_EXT)),x===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(tt=i.R8UI),k===i.UNSIGNED_SHORT&&(tt=i.R16UI),k===i.UNSIGNED_INT&&(tt=i.R32UI),k===i.BYTE&&(tt=i.R8I),k===i.SHORT&&(tt=i.R16I),k===i.INT&&(tt=i.R32I)),x===i.RG&&(k===i.FLOAT&&(tt=i.RG32F),k===i.HALF_FLOAT&&(tt=i.RG16F),k===i.UNSIGNED_BYTE&&(tt=i.RG8),k===i.UNSIGNED_SHORT&&St&&(tt=St.RG16_EXT),k===i.SHORT&&St&&(tt=St.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(tt=i.RG8UI),k===i.UNSIGNED_SHORT&&(tt=i.RG16UI),k===i.UNSIGNED_INT&&(tt=i.RG32UI),k===i.BYTE&&(tt=i.RG8I),k===i.SHORT&&(tt=i.RG16I),k===i.INT&&(tt=i.RG32I)),x===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),k===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),k===i.UNSIGNED_INT&&(tt=i.RGB32UI),k===i.BYTE&&(tt=i.RGB8I),k===i.SHORT&&(tt=i.RGB16I),k===i.INT&&(tt=i.RGB32I)),x===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),k===i.UNSIGNED_INT&&(tt=i.RGBA32UI),k===i.BYTE&&(tt=i.RGBA8I),k===i.SHORT&&(tt=i.RGBA16I),k===i.INT&&(tt=i.RGBA32I)),x===i.RGB&&(k===i.UNSIGNED_SHORT&&St&&(tt=St.RGB16_EXT),k===i.SHORT&&St&&(tt=St.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),x===i.RGBA){let et=yt?Js:_e.getTransfer(nt);k===i.FLOAT&&(tt=i.RGBA32F),k===i.HALF_FLOAT&&(tt=i.RGBA16F),k===i.UNSIGNED_BYTE&&(tt=et===Ae?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&St&&(tt=St.RGBA16_EXT),k===i.SHORT&&St&&(tt=St.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function v(w,x){let k;return w?x===null||x===kn||x===Zi?k=i.DEPTH24_STENCIL8:x===In?k=i.DEPTH32F_STENCIL8:x===Cs&&(k=i.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===kn||x===Zi?k=i.DEPTH_COMPONENT24:x===In?k=i.DEPTH_COMPONENT32F:x===Cs&&(k=i.DEPTH_COMPONENT16),k}function T(w,x){return E(w)===!0||w.isFramebufferTexture&&w.minFilter!==ze&&w.minFilter!==Ke?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function z(w){let x=new WeakRef(w);n.get(w).__ref=x,m.add(x),M.register(w,x,x)}function C(w){let x=n.get(w).__ref;x!==void 0&&(m.delete(x),M.unregister(x))}function G(w){F(w.target)}function $(w){X(w.target)}function F(w){w.removeEventListener("dispose",G),C(w),rt(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&d.delete(w)}function X(w){w.removeEventListener("dispose",$),C(w),at(w)}function Y(){for(let w of m){let x=w.deref();x!==void 0&&(x.isRenderTarget===!0?X(x):F(x))}m.clear(),d.clear()}function rt(w){let x=n.get(w);if(x.__webglInit===void 0)return;let k=w.source,pt=f.get(k);if(pt){let nt=pt[x.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&q(w),Object.keys(pt).length===0&&f.delete(k)}n.remove(w)}function q(w){let x=n.get(w);i.deleteTexture(x.__webglTexture);let k=w.source,pt=f.get(k);delete pt[x.__cacheKey],a.memory.textures--}function at(w){let x=n.get(w);x.__depthDisposeCallback&&x.__depthDisposeCallback();let k=w.depthTexture;if(k&&k.renderTarget===w&&F(k),w.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(x.__webglFramebuffer[nt]))for(let yt=0;yt<x.__webglFramebuffer[nt].length;yt++)i.deleteFramebuffer(x.__webglFramebuffer[nt][yt]);else i.deleteFramebuffer(x.__webglFramebuffer[nt]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[nt])}else{if(Array.isArray(x.__webglFramebuffer))for(let nt=0;nt<x.__webglFramebuffer.length;nt++)i.deleteFramebuffer(x.__webglFramebuffer[nt]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let nt=0;nt<x.__webglColorRenderbuffer.length;nt++)x.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[nt]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let pt=w.textures;for(let nt=0,yt=pt.length;nt<yt;nt++){let St=n.get(pt[nt]);St.__webglTexture&&(i.deleteTexture(St.__webglTexture),a.memory.textures--),n.remove(pt[nt])}n.remove(w)}let j=0;function lt(){j=0}function Nt(){return j}function ft(w){j=w}function re(){let w=j;return w>=s.maxTextures&&Qt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,w}function it(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.mipmapsAutoUpdate),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function Pt(w,x){let k=n.get(w);if(w.isVideoTexture&&Ce(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&k.__version!==w.version){let pt=w.image;if(pt===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{ye(k,w,x);return}}else w.isExternalTexture&&(k.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+x)}function Ot(w,x){let k=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){ye(k,w,x);return}else w.isExternalTexture&&(k.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+x)}function kt(w,x){let k=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){ye(k,w,x);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+x)}function Ct(w,x){let k=n.get(w);if(w.version>0&&k.__version!==w.version){we(k,w,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+x)}let Jt={[Fi]:i.REPEAT,[Cn]:i.CLAMP_TO_EDGE,[ba]:i.MIRRORED_REPEAT},Te={[ze]:i.NEAREST,[Qa]:i.NEAREST_MIPMAP_NEAREST,[ql]:i.NEAREST_MIPMAP_LINEAR,[Ke]:i.LINEAR,[Jh]:i.LINEAR_MIPMAP_NEAREST,[pi]:i.LINEAR_MIPMAP_LINEAR},Lt={[tu]:i.NEVER,[ic]:i.ALWAYS,[eu]:i.LESS,[ec]:i.LEQUAL,[nu]:i.EQUAL,[nc]:i.GEQUAL,[iu]:i.GREATER,[su]:i.NOTEQUAL};function pe(w,x){let k=x.magFilter,pt=x.minFilter;if(x.type===In&&x.format!==Kn&&x.format!==ti&&t.has("OES_texture_float_linear")===!1&&((k!==ze||pt!==ze&&pt!==Qa)&&Zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=ze,pt=pt!==ze&&pt!==Ke&&x.mipmaps.length>0?Qa:ze),i.texParameteri(w,i.TEXTURE_WRAP_S,Jt[x.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Jt[x.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Jt[x.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,Te[k]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,Te[pt]),x.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Lt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ze||x.minFilter!==ql&&x.minFilter!==pi||x.type===In&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ue(w,x){let k=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",G),z(x));let pt=x.source,nt=f.get(pt);nt===void 0&&(nt={},f.set(pt,nt));let yt=it(x);if(yt!==w.__cacheKey){nt[yt]===void 0&&(nt[yt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),nt[yt].usedTimes++;let St=nt[w.__cacheKey];St!==void 0&&(nt[w.__cacheKey].usedTimes--,St.usedTimes===0&&q(x)),w.__cacheKey=yt,w.__webglTexture=nt[yt].texture}return k}function ie(w,x,k){return Math.floor(Math.floor(w/k)/x)}function Ue(w,x,k,pt){let yt=w.updateRanges;if(yt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,k,pt,x.data);else{yt.sort((Ut,R)=>Ut.start-R.start);let St=0;for(let Ut=1;Ut<yt.length;Ut++){let R=yt[St],Q=yt[Ut],ut=R.start+R.count,xt=ie(Q.start,x.width,4),ct=ie(R.start,x.width,4);Q.start<=ut+1&&xt===ct&&ie(Q.start+Q.count-1,x.width,4)===xt?R.count=Math.max(R.count,Q.start+Q.count-R.start):(++St,yt[St]=Q)}yt.length=St+1;let tt=e.getParameter(i.UNPACK_ROW_LENGTH),et=e.getParameter(i.UNPACK_SKIP_PIXELS),bt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Ut=0,R=yt.length;Ut<R;Ut++){let Q=yt[Ut],ut=Math.floor(Q.start/4),xt=Math.ceil(Q.count/4),ct=ut%x.width,vt=Math.floor(ut/x.width),Zt=xt,ht=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt),e.texSubImage2D(i.TEXTURE_2D,0,ct,vt,Zt,ht,k,pt,x.data)}w.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,et),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt)}}function ye(w,x,k){let pt=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(pt=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(pt=i.TEXTURE_3D);let nt=ue(w,x),yt=x.source;e.bindTexture(pt,w.__webglTexture,i.TEXTURE0+k);let St=n.get(yt);if(yt.version!==St.__version||nt===!0){if(e.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let ht=_e.getPrimaries(_e.workingColorSpace),ee=x.colorSpace===Hn?null:_e.getPrimaries(x.colorSpace),Et=x.colorSpace===Hn||ht===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let et=S(x.image,!1,s.maxTextureSize);et=Yt(x,et);let bt=r.convert(x.format,x.colorSpace),Ut=r.convert(x.type),R=A(x.internalFormat,bt,Ut,x.normalized,x.colorSpace,x.isVideoTexture);pe(pt,x);let Q,ut=x.mipmaps,xt=x.isVideoTexture!==!0,ct=St.__version===void 0||nt===!0,vt=yt.dataReady,Zt=T(x,et);if(x.isDepthTexture)R=v(x.format===ti,x.type),ct&&(xt?e.texStorage2D(i.TEXTURE_2D,1,R,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,R,et.width,et.height,0,bt,Ut,null));else if(x.isDataTexture)if(ut.length>0){xt&&ct&&e.texStorage2D(i.TEXTURE_2D,Zt,R,ut[0].width,ut[0].height);for(let ht=0,ee=ut.length;ht<ee;ht++)Q=ut[ht],xt?vt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Q.width,Q.height,bt,Ut,Q.data):e.texImage2D(i.TEXTURE_2D,ht,R,Q.width,Q.height,0,bt,Ut,Q.data);x.generateMipmaps=!1}else xt?(ct&&e.texStorage2D(i.TEXTURE_2D,Zt,R,et.width,et.height),vt&&Ue(x,et,bt,Ut)):e.texImage2D(i.TEXTURE_2D,0,R,et.width,et.height,0,bt,Ut,et.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){xt&&ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,R,ut[0].width,ut[0].height,et.depth);for(let ht=0,ee=ut.length;ht<ee;ht++)if(Q=ut[ht],x.format!==Vn)if(bt!==null)if(xt){if(vt)if(x.layerUpdates.size>0){let Et=dc(Q.width,Q.height,x.format,x.type);for(let Mt of x.layerUpdates){let I=Q.data.subarray(Mt*Et/Q.data.BYTES_PER_ELEMENT,(Mt+1)*Et/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,Mt,Q.width,Q.height,1,bt,I)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,Q.width,Q.height,et.depth,bt,Q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,R,Q.width,Q.height,et.depth,0,Q.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,Q.width,Q.height,et.depth,bt,Ut,Q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,R,Q.width,Q.height,et.depth,0,bt,Ut,Q.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{xt&&ct&&e.texStorage2D(i.TEXTURE_2D,Zt,R,ut[0].width,ut[0].height);for(let ht=0,ee=ut.length;ht<ee;ht++)Q=ut[ht],x.format!==Vn?bt!==null?xt?vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,Q.width,Q.height,bt,Q.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,R,Q.width,Q.height,0,Q.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?vt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Q.width,Q.height,bt,Ut,Q.data):e.texImage2D(i.TEXTURE_2D,ht,R,Q.width,Q.height,0,bt,Ut,Q.data)}else if(x.isDataArrayTexture)if(xt){if(ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,R,et.width,et.height,et.depth),vt)if(x.layerUpdates.size>0){let ht=dc(et.width,et.height,x.format,x.type);for(let ee of x.layerUpdates){let Et=et.data.subarray(ee*ht/et.data.BYTES_PER_ELEMENT,(ee+1)*ht/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,et.width,et.height,1,bt,Ut,Et)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,bt,Ut,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,R,et.width,et.height,et.depth,0,bt,Ut,et.data);else if(x.isData3DTexture)xt?(ct&&e.texStorage3D(i.TEXTURE_3D,Zt,R,et.width,et.height,et.depth),vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,bt,Ut,et.data)):e.texImage3D(i.TEXTURE_3D,0,R,et.width,et.height,et.depth,0,bt,Ut,et.data);else if(x.isFramebufferTexture){if(ct)if(xt)e.texStorage2D(i.TEXTURE_2D,Zt,R,et.width,et.height);else{let ht=et.width,ee=et.height;for(let Et=0;Et<Zt;Et++)e.texImage2D(i.TEXTURE_2D,Et,R,ht,ee,0,bt,Ut,null),ht>>=1,ee>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ht=i.canvas;if(ht.getAttribute("content")!=="drawable"&&ht.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==ht){ht.appendChild(et),d.add(x),ht.onpaint=I=>{let H=I.changedElements;for(let ot of d)H.includes(ot.image)&&(ot.needsUpdate=!0)},ht.requestPaint();return}let ee;try{ee=ht.getElementImageDefaultSize(et)}catch(I){if(I.name!=="InvalidStateError")throw I;ht.requestPaint();return}let Et=Math.ceil(ee.width),Mt=Math.ceil(ee.height);if(Et===0||Mt===0)return;(ct||w.__width!==Et||w.__height!==Mt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Et,Mt,0,i.RGBA,i.UNSIGNED_BYTE,null),w.__width=Et,w.__height=Mt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,et,{width:Et,height:Mt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ut.length>0){if(xt&&ct){let ht=Kt(ut[0]);e.texStorage2D(i.TEXTURE_2D,Zt,R,ht.width,ht.height)}for(let ht=0,ee=ut.length;ht<ee;ht++)Q=ut[ht],xt?vt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,bt,Ut,Q):e.texImage2D(i.TEXTURE_2D,ht,R,bt,Ut,Q);x.generateMipmaps=!1}else if(xt){if(ct){let ht=Kt(et);e.texStorage2D(i.TEXTURE_2D,Zt,R,ht.width,ht.height)}vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,Ut,et)}else e.texImage2D(i.TEXTURE_2D,0,R,bt,Ut,et);E(x)&&x.mipmapsAutoUpdate===!0&&b(pt),St.__version=yt.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function we(w,x,k){if(x.image.length!==6)return;let pt=ue(w,x),nt=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+k);let yt=n.get(nt);if(nt.version!==yt.__version||pt===!0){e.activeTexture(i.TEXTURE0+k);let St=_e.getPrimaries(_e.workingColorSpace),tt=x.colorSpace===Hn?null:_e.getPrimaries(x.colorSpace),et=x.colorSpace===Hn||St===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let bt=x.isCompressedTexture||x.image[0].isCompressedTexture,Ut=x.image[0]&&x.image[0].isDataTexture,R=[];for(let Mt=0;Mt<6;Mt++)!bt&&!Ut?R[Mt]=S(x.image[Mt],!0,s.maxCubemapSize):R[Mt]=Ut?x.image[Mt].image:x.image[Mt],R[Mt]=Yt(x,R[Mt]);let Q=R[0],ut=r.convert(x.format,x.colorSpace),xt=r.convert(x.type),ct=A(x.internalFormat,ut,xt,x.normalized,x.colorSpace),vt=x.isVideoTexture!==!0,Zt=yt.__version===void 0||pt===!0,ht=nt.dataReady,ee=T(x,Q);pe(i.TEXTURE_CUBE_MAP,x);let Et;if(x.isDepthTexture){if(ct=v(x.format===ti,x.type),Zt)if(vt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ct,Q.width,Q.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,ct,Q.width,Q.height,0,ut,xt,null)}else if(bt){vt&&Zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,ct,Q.width,Q.height);for(let Mt=0;Mt<6;Mt++){Et=R[Mt].mipmaps;for(let I=0;I<Et.length;I++){let H=Et[I];x.format!==Vn?ut!==null?vt?ht&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,I,0,0,H.width,H.height,ut,H.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,I,ct,H.width,H.height,0,H.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,I,0,0,H.width,H.height,ut,xt,H.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,I,ct,H.width,H.height,0,ut,xt,H.data)}}}else{if(Et=x.mipmaps,vt&&Zt){Et.length>0&&ee++;let Mt=Kt(R[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,ct,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(Ut){vt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,R[Mt].width,R[Mt].height,ut,xt,R[Mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,ct,R[Mt].width,R[Mt].height,0,ut,xt,R[Mt].data);for(let I=0;I<Et.length;I++){let ot=Et[I].image[Mt].image;vt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,I+1,0,0,ot.width,ot.height,ut,xt,ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,I+1,ct,ot.width,ot.height,0,ut,xt,ot.data)}}else{vt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,ut,xt,R[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,ct,ut,xt,R[Mt]);for(let I=0;I<Et.length;I++){let H=Et[I];vt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,I+1,0,0,ut,xt,H.image[Mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,I+1,ct,ut,xt,H.image[Mt])}}}E(x)&&x.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),yt.__version=nt.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function ve(w,x,k,pt,nt,yt){let St=r.convert(k.format,k.colorSpace),tt=r.convert(k.type),et=A(k.internalFormat,St,tt,k.normalized,k.colorSpace),bt=n.get(x),Ut=n.get(k);if(Ut.__renderTarget=x,!bt.__hasExternalTextures){let R=Math.max(1,x.width>>yt),Q=Math.max(1,x.height>>yt);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,yt,et,R,Q,x.depth,0,St,tt,null):e.texImage2D(nt,yt,et,R,Q,0,St,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),_t(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,nt,Ut.__webglTexture,0,be(x)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pt,nt,Ut.__webglTexture,yt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(w,x,k){if(i.bindRenderbuffer(i.RENDERBUFFER,w),x.depthBuffer){let pt=x.depthTexture,nt=pt&&pt.isDepthTexture?pt.type:null,yt=v(x.stencilBuffer,nt),St=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_t(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(x),yt,x.width,x.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(x),yt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,yt,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,w)}else{let pt=x.textures;for(let nt=0;nt<pt.length;nt++){let yt=pt[nt],St=r.convert(yt.format,yt.colorSpace),tt=r.convert(yt.type),et=A(yt.internalFormat,St,tt,yt.normalized,yt.colorSpace);_t(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(x),et,x.width,x.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(x),et,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,et,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(w,x,k){let pt=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=n.get(x.depthTexture);nt.__renderTarget=x;let yt=pt?x.depthTexture.image[0]:x.depthTexture.image;(!nt.__webglTexture||yt.width!==x.width||yt.height!==x.height)&&(yt.width=x.width,yt.height=x.height,x.depthTexture.needsUpdate=!0),pt?Ct(x.depthTexture,0):Pt(x.depthTexture,0);let St=nt.__webglTexture,tt=be(x),et=pt?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,bt=x.depthTexture.format===ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Kn)_t(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,et,St,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,bt,et,St,0);else if(x.depthTexture.format===ti)_t(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,et,St,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,bt,et,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Fe(w){let x=n.get(w),k=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){let pt=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),pt){let nt=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,pt.removeEventListener("dispose",nt)};pt.addEventListener("dispose",nt),x.__depthDisposeCallback=nt}x.__boundDepthTexture=pt}if(w.depthTexture&&!x.__autoAllocateDepthBuffer)if(k)for(let pt=0;pt<6;pt++)Pe(x.__webglFramebuffer[pt],w,pt);else w.texture.mipmaps.length>0?Pe(x.__webglFramebuffer[0],w,0):Pe(x.__webglFramebuffer,w,0);else if(k){x.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[pt]),x.__webglDepthbuffer[pt]===void 0)x.__webglDepthbuffer[pt]=i.createRenderbuffer(),Je(x.__webglDepthbuffer[pt],w,!1);else{let nt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=x.__webglDepthbuffer[pt];i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,yt)}}else if(w.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Je(x.__webglDepthbuffer,w,!1);else{let nt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,yt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(w,x,k){let pt=n.get(w);x!==void 0&&ve(pt.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Fe(w)}function ae(w){let x=w.texture,k=n.get(w),pt=n.get(x);w.addEventListener("dispose",$),z(w);let nt=w.textures,yt=w.isWebGLCubeRenderTarget===!0,St=nt.length>1;if(St||(pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture()),pt.__version=x.version,a.memory.textures++),yt){k.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(x.mipmaps.length>0){k.__webglFramebuffer[tt]=[];for(let et=0;et<x.mipmaps.length;et++)k.__webglFramebuffer[tt][et]=i.createFramebuffer()}else k.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(x.mipmaps.length>0){k.__webglFramebuffer=[];for(let tt=0;tt<x.mipmaps.length;tt++)k.__webglFramebuffer[tt]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(St)for(let tt=0,et=nt.length;tt<et;tt++){let bt=n.get(nt[tt]);bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&_t(w)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let tt=0;tt<nt.length;tt++){let et=nt[tt];k.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[tt]);let bt=r.convert(et.format,et.colorSpace),Ut=r.convert(et.type),R=A(et.internalFormat,bt,Ut,et.normalized,et.colorSpace,w.isXRRenderTarget===!0),Q=be(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,R,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,k.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Je(k.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(yt){e.bindTexture(i.TEXTURE_CUBE_MAP,pt.__webglTexture),pe(i.TEXTURE_CUBE_MAP,x);for(let tt=0;tt<6;tt++)if(x.mipmaps.length>0)for(let et=0;et<x.mipmaps.length;et++)ve(k.__webglFramebuffer[tt][et],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else ve(k.__webglFramebuffer[tt],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);E(x)?b(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(St){for(let tt=0,et=nt.length;tt<et;tt++){let bt=nt[tt],Ut=n.get(bt),R=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(R=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(R,Ut.__webglTexture),pe(R,bt),ve(k.__webglFramebuffer,w,bt,i.COLOR_ATTACHMENT0+tt,R,0),E(bt)&&b(R)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(tt=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,pt.__webglTexture),pe(tt,x),x.mipmaps.length>0)for(let et=0;et<x.mipmaps.length;et++)ve(k.__webglFramebuffer[et],w,x,i.COLOR_ATTACHMENT0,tt,et);else ve(k.__webglFramebuffer,w,x,i.COLOR_ATTACHMENT0,tt,0);E(x)?b(tt):x.mipmaps.length>0&&i.texParameteri(tt,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}w.depthBuffer&&Fe(w)}function U(w){let x=w.textures;for(let k=0,pt=x.length;k<pt;k++){let nt=x[k];if(E(nt)&&nt.mipmapsAutoUpdate===!0){let yt=P(w),St=n.get(nt).__webglTexture;e.bindTexture(yt,St),b(yt),e.unbindTexture()}}}let $t=[];function xe(w){if(w.samples>0){if(_t(w)===!1){let x=w.textures,k=w.width,pt=w.height,nt=i.COLOR_BUFFER_BIT,yt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(w),tt=x.length>1;if(tt)for(let bt=0;bt<x.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let bt=0;bt<x.length;bt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[bt]);let Ut=n.get(x[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ut,0)}i.blitFramebuffer(0,0,k,pt,0,0,k,pt,nt,i.NEAREST),l===!0&&($t.length=0,$t.push(i.COLOR_ATTACHMENT0+bt),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&$t.push(yt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$t))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let bt=0;bt<x.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,St.__webglColorRenderbuffer[bt]);let Ut=n.get(x[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,Ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let x=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function be(w){return Math.min(s.maxSamples,w.samples)}function _t(w){let x=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ce(w){let x=a.render.frame;h.get(w)!==x&&(h.set(w,x),w.update())}function Yt(w,x){let k=w.colorSpace,pt=w.format,nt=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||k!==Oi&&k!==Hn&&(_e.getTransfer(k)===Ae?(pt!==Vn||nt!==bn)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",k)),x}function Kt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=re,this.resetTextureUnits=lt,this.getTextureUnits=Nt,this.setTextureUnits=ft,this.setTexture2D=Pt,this.setTexture2DArray=Ot,this.setTexture3D=kt,this.setTextureCube=Ct,this.rebindTextures=Re,this.setupRenderTarget=ae,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=_t,this.dispose=Y}function Rv(i,t){function e(n,s=Hn){let r,a=_e.getTransfer(s);if(n===bn)return i.UNSIGNED_BYTE;if(n===to)return i.UNSIGNED_SHORT_4_4_4_4;if(n===eo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yl)return i.BYTE;if(n===Zl)return i.SHORT;if(n===Cs)return i.UNSIGNED_SHORT;if(n===ja)return i.INT;if(n===kn)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===Gn)return i.HALF_FLOAT;if(n===$l)return i.ALPHA;if(n===Ql)return i.RGB;if(n===Vn)return i.RGBA;if(n===Kn)return i.DEPTH_COMPONENT;if(n===ti)return i.DEPTH_STENCIL;if(n===jl)return i.RED;if(n===no)return i.RED_INTEGER;if(n===Ci)return i.RG;if(n===io)return i.RG_INTEGER;if(n===so)return i.RGBA_INTEGER;if(n===Tr||n===wr||n===Er||n===Ar)if(a===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Tr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Tr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ro||n===ao||n===oo||n===lo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ro)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ao)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===co||n===ho||n===uo||n===fo||n===po||n===Rr||n===mo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===co||n===ho)return a===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===uo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===fo)return r.COMPRESSED_R11_EAC;if(n===po)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Rr)return r.COMPRESSED_RG11_EAC;if(n===mo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===go||n===vo||n===xo||n===_o||n===yo||n===Mo||n===So||n===bo||n===To||n===wo||n===Eo||n===Ao||n===Ro||n===Co)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===go)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_o)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===So)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===To)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Eo)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ao)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ro)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Co)return a===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Po||n===Io||n===Lo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Po)return a===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Io)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Do||n===No||n===Cr||n===Uo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Do)return r.COMPRESSED_RED_RGTC1_EXT;if(n===No)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Uo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Cv=`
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

}`,Ac=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new lr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new sn({vertexShader:Cv,fragmentShader:Pv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fn(new di(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rc=class extends Jn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,M=typeof XRWebGLBinding<"u",g=new Ac,p={},S=e.getContextAttributes(),E=null,b=null,P=[],A=[],v=new Bt,T=null,z=null,C=new hn;C.viewport=new ge;let G=new hn;G.viewport=new ge;let $=[C,G],F=new Ja,X=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let Pt=P[it];return Pt===void 0&&(Pt=new Ms,P[it]=Pt),Pt.getTargetRaySpace()},this.getControllerGrip=function(it){let Pt=P[it];return Pt===void 0&&(Pt=new Ms,P[it]=Pt),Pt.getGripSpace()},this.getHand=function(it){let Pt=P[it];return Pt===void 0&&(Pt=new Ms,P[it]=Pt),Pt.getHandSpace()};function rt(it){let Pt=A.indexOf(it.inputSource);if(Pt===-1)return;let Ot=P[Pt];Ot!==void 0&&(Ot.update(it.inputSource,it.frame,c||a),Ot.dispatchEvent({type:it.type,data:it.inputSource}))}function q(){s.removeEventListener("select",rt),s.removeEventListener("selectstart",rt),s.removeEventListener("selectend",rt),s.removeEventListener("squeeze",rt),s.removeEventListener("squeezestart",rt),s.removeEventListener("squeezeend",rt),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",at);for(let it=0;it<P.length;it++){let Pt=A[it];Pt!==null&&(A[it]=null,P[it].disconnect(Pt))}X=null,Y=null,g.reset();for(let it in p)delete p[it];if(t.setRenderTarget(E),f=null,u=null,d=null,s=null,b=null,re.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(v.width,v.height,!1),z!==null){let it=z.camera;it.fov=z.fov,it.zoom=z.zoom,it.updateProjectionMatrix(),z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,n.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){o=it,n.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(it){c=it},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",rt),s.addEventListener("selectstart",rt),s.addEventListener("selectend",rt),s.addEventListener("squeeze",rt),s.addEventListener("squeezestart",rt),s.addEventListener("squeezeend",rt),s.addEventListener("end",q),s.addEventListener("inputsourceschange",at),S.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(v),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ot=null,kt=null,Ct=null;S.depth&&(Ct=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ot=S.stencil?ti:Kn,kt=S.stencil?Zi:kn);let Jt={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Jt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new yn(u.textureWidth,u.textureHeight,{format:Vn,type:bn,depthTexture:new ui(u.textureWidth,u.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,Ot),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ot={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Ot),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new yn(f.framebufferWidth,f.framebufferHeight,{format:Vn,type:bn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),re.setContext(s),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function at(it){for(let Pt=0;Pt<it.removed.length;Pt++){let Ot=it.removed[Pt],kt=A.indexOf(Ot);kt>=0&&(A[kt]=null,P[kt].disconnect(Ot))}for(let Pt=0;Pt<it.added.length;Pt++){let Ot=it.added[Pt],kt=A.indexOf(Ot);if(kt===-1){for(let Jt=0;Jt<P.length;Jt++)if(Jt>=A.length){A.push(Ot),kt=Jt;break}else if(A[Jt]===null){A[Jt]=Ot,kt=Jt;break}if(kt===-1)break}let Ct=P[kt];Ct&&Ct.connect(Ot)}}function j(it,Pt){Pt===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(Pt.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let Pt=it.near,Ot=it.far;g.texture!==null&&(g.depthNear>0&&(Pt=g.depthNear),g.depthFar>0&&(Ot=g.depthFar)),F.near=G.near=C.near=Pt,F.far=G.far=C.far=Ot,(X!==F.near||Y!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),X=F.near,Y=F.far),F.layers.mask=it.layers.mask|6,C.layers.mask=F.layers.mask&-5,G.layers.mask=F.layers.mask&-3;let kt=it.parent,Ct=F.cameras;j(F,kt);for(let Jt=0;Jt<Ct.length;Jt++)j(Ct[Jt],kt);F.projectionMatrix.copy(C.projectionMatrix),F.projectionMatrixInverse.copy(C.projectionMatrixInverse),z===null&&it.isPerspectiveCamera&&(z={camera:it,fov:it.fov,zoom:it.zoom}),lt(it,F,kt)};function lt(it,Pt,Ot){Ot===null?it.matrix.copy(Pt.matrixWorld):(it.matrix.copy(Ot.matrixWorld),it.matrix.invert(),it.matrix.multiply(Pt.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(Pt.projectionMatrix),it.projectionMatrixInverse.copy(Pt.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=_s*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(it){l=it,u!==null&&(u.fixedFoveation=it),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=it)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(it){return p[it]};let Nt=null;function ft(it,Pt){if(h=Pt.getViewerPose(c||a),m=Pt,h!==null){let Ot=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let kt=!1;Ot.length!==F.cameras.length&&(F.cameras.length=0,kt=!0);for(let Lt=0;Lt<Ot.length;Lt++){let pe=Ot[Lt],ue=null;if(f!==null)ue=f.getViewport(pe);else{let Ue=d.getViewSubImage(u,pe);ue=Ue.viewport,Lt===0&&(t.setRenderTargetTextures(b,Ue.colorTexture,Ue.depthStencilTexture),t.setRenderTarget(b))}let ie=$[Lt];ie===void 0&&(ie=new hn,ie.layers.enable(Lt),ie.viewport=new ge,$[Lt]=ie),ie.matrix.fromArray(pe.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(pe.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(ue.x,ue.y,ue.width,ue.height),Lt===0&&(F.matrix.copy(ie.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),kt===!0&&F.cameras.push(ie)}let Ct=s.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){d=n.getBinding();let Lt=d.getDepthInformation(Ot[0]);Lt&&Lt.isValid&&Lt.texture&&g.init(Lt,s.renderState)}if(Ct&&Ct.includes("camera-access")&&M){t.state.unbindTexture(),d=n.getBinding();for(let Lt=0;Lt<Ot.length;Lt++){let pe=Ot[Lt].camera;if(pe){let ue=p[pe];ue||(ue=new lr,p[pe]=ue);let ie=d.getCameraImage(pe);ue.sourceTexture=ie}}}}for(let Ot=0;Ot<P.length;Ot++){let kt=A[Ot],Ct=P[Ot];kt!==null&&Ct!==void 0&&Ct.update(kt,Pt,c||a)}Nt&&Nt(it,Pt),Pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Pt}),m=null}let re=new Gu;re.setAnimationLoop(ft),this.setAnimationLoop=function(it){Nt=it},this.dispose=function(){}}},Iv=new Oe,$u=new ne;$u.set(-1,0,0,0,1,0,0,0,1);function Lv(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,cc(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,S,E,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,b)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),M(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,S,E):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===tn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===tn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let S=t.get(p),E=S.envMap,b=S.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(Iv.makeRotationFromEuler(b)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply($u),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,S,E){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*S,g.scale.value=E*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,S){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function M(g,p){let S=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Dv(i,t,e,n){let s={},r={};function a(S,E){let b=E.program;n.uniformBlockBinding(S,b,s[S.id])}function o(S,E){let b=s[S.id];b===void 0&&(m(S),b=l(S),s[S.id]=b,S.addEventListener("dispose",g));let P=E.program;n.updateUBOMapping(S,P);let A=t.render.frame;r[S.id]!==A&&(c(S),r[S.id]=A)}function l(S){let E=i.createBuffer(),b=S.__size,P=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,b,P),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(S){let E=s[S.id],b=S.uniforms,P=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let A=0,v=b.length;A<v;A++){let T=b[A];if(Array.isArray(T))for(let z=0,C=T.length;z<C;z++)h(T[z],A,z,P);else h(T,A,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,E,b,P){if(u(S,E,b,P)===!0){let A=S.__offset,v=S.value;if(Array.isArray(v)){let T=0;for(let z=0;z<v.length;z++){let C=v[z],G=M(C,!0);d(C,S.__data,T),T+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,S.__data)}}function d(S,E,b){typeof S=="number"||typeof S=="boolean"?E[b]=S:S.isMatrix3?(E[b]=S.elements[0],E[b+1]=S.elements[1],E[b+2]=S.elements[2],E[b+3]=0,E[b+4]=S.elements[3],E[b+5]=S.elements[4],E[b+6]=S.elements[5],E[b+7]=0,E[b+8]=S.elements[6],E[b+9]=S.elements[7],E[b+10]=S.elements[8],E[b+11]=0):ArrayBuffer.isView(S)?E.set(S.subarray(0,E.length-b),b):S.toArray(E,b)}function u(S,E,b,P){let A=S.value,v=E+"_"+b;if(Array.isArray(A)){P[v]===void 0&&(P[v]=[]);let T=P[v],z=!1;for(let C=0;C<A.length;C++)f(A[C],T,C)===!0&&(z=!0);return z}return f(A,P,v)}function f(S,E,b){if(E[b]===void 0)return typeof S=="number"||typeof S=="boolean"?E[b]=S:ArrayBuffer.isView(S)?E[b]=S.slice():E[b]=S.clone(),!0;{let P=E[b];if(typeof S=="number"||typeof S=="boolean"){if(P!==S)return E[b]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(P.equals(S)===!1)return P.copy(S),!0}}return!1}function m(S){let E=S.uniforms,b=0,P=16;for(let v=0,T=E.length;v<T;v++){let z=Array.isArray(E[v])?E[v]:[E[v]];for(let C=0,G=z.length;C<G;C++){let $=z[C],F=Array.isArray($.value)?$.value:[$.value],X=Array.isArray(E[v])||Array.isArray($.value),Y=b;for(let q=0,at=F.length;q<at;q++){let j=F[q],lt=M(j,X),Nt=b%P,ft=Nt%lt.boundary,re=Nt+ft;b+=ft,re!==0&&P-re<lt.storage&&(b+=P-re),q===0&&(Y=b),b+=lt.storage}let rt=$.type==="int"?Int32Array:$.type==="uint"?Uint32Array:Float32Array;$.__data=new rt((b-Y)/Float32Array.BYTES_PER_ELEMENT),$.__offset=Y}}let A=b%P;return A>0&&(b+=P-A),S.__size=b,S.__cache={},this}function M(S,E){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=16,b.storage=48):S.isMatrix4?(b.boundary=16,b.storage=64):S.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(b.boundary=16,b.storage=S.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",S),E===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(S){let E=S.target;E.removeEventListener("dispose",g),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:p}}var Nv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ei=null;function Uv(){return ei===null&&(ei=new ki(Nv,16,16,Ci,Gn),ei.name="DFG_LUT",ei.minFilter=Ke,ei.magFilter=Ke,ei.wrapS=Cn,ei.wrapT=Cn,ei.generateMipmaps=!1,ei.needsUpdate=!0),ei}var Go=class{constructor(t={}){let{canvas:e=au(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=bn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let M=f,g=new Set([so,io,no]),p=new Set([bn,kn,Cs,Zi,to,eo]),S=new Uint32Array(4),E=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,A=null,v=[],T=[],z=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,G=!1,$=null,F=null,X=null,Y=null;this._outputColorSpace=_n;let rt=0,q=0,at=null,j=-1,lt=null,Nt=new ge,ft=new ge,re=null,it=new Me(0),Pt=0,Ot=e.width,kt=e.height,Ct=1,Jt=null,Te=null,Lt=new ge(0,0,Ot,kt),pe=new ge(0,0,Ot,kt),ue=!1,ie=new Gi,Ue=new Ca,ye=!1,we=!1,ve=new Oe,Je=new B,Pe=new ge,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Re=!1;function ae(){return at===null?Ct:1}let U=n;function $t(_,L){return e.getContext(_,L)}let xe,be,_t,Ce,Yt,Kt,w,x,k,pt,nt,yt,St,tt,et,bt,Ut,R,Q,ut,xt,ct,vt;try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ee,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),U===null){let L="webgl2";if(U=$t(L,_),U===null)throw $t(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(_){throw e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),te("WebGLRenderer: "+_.message),_}function Zt(){xe=new q0(U),xe.init(),xt=new Rv(U,xe),be=new U0(U,xe,t,xt),_t=new Ev(U,xe),be.reversedDepthBuffer&&u&&_t.buffers.depth.setReversed(!0),F=U.createFramebuffer(),X=U.createFramebuffer(),Y=U.createFramebuffer(),Ce=new K0(U),Yt=new dv,Kt=new Av(U,xe,_t,Yt,be,xt,Ce),w=new X0(C),x=new Zf(U),ct=new D0(U,x),k=new Y0(U,x,Ce,ct),pt=new $0(U,k,x,ct,Ce),R=new J0(U,be,Kt),et=new F0(Yt),nt=new uv(C,w,xe,be,ct,et),yt=new Lv(C,Yt),St=new pv,tt=new yv(xe),Ut=new L0(C,w,_t,pt,m,l),bt=new wv(C,pt,be),vt=new Dv(U,Ce,be,_t),Q=new N0(U,xe,Ce),ut=new Z0(U,xe,Ce),Ce.programs=nt.programs,C.capabilities=be,C.extensions=xe,C.properties=Yt,C.renderLists=St,C.shadowMap=bt,C.state=_t,C.info=Ce}M!==bn&&(z=new j0(M,e.width,e.height,o,s,r));let ht=new Rc(C,U);this.xr=ht,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let _=xe.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=xe.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return Ct},this.setPixelRatio=function(_){_===void 0||_===Ct||(Ct=_,this.setSize(Ot,kt,!1))},this.getSize=function(_){return _.set(Ot,kt)},this.setSize=function(_,L,Z=!0){if(ht.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ot=_,kt=L,e.width=Math.floor(_*Ct),e.height=Math.floor(L*Ct),Z===!0&&(e.style.width=_+"px",e.style.height=L+"px"),z!==null&&z.setSize(e.width,e.height),this.setViewport(0,0,_,L)},this.getDrawingBufferSize=function(_){return _.set(Ot*Ct,kt*Ct).floor()},this.setDrawingBufferSize=function(_,L,Z){Ot=_,kt=L,Ct=Z,e.width=Math.floor(_*Z),e.height=Math.floor(L*Z),z!==null&&z.setSize(e.width,e.height),this.setViewport(0,0,_,L)},this.setEffects=function(_){if(M===bn){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let L=0;L<_.length;L++)if(_[L].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(Nt)},this.getViewport=function(_){return _.copy(Lt)},this.setViewport=function(_,L,Z,V){_.isVector4?Lt.set(_.x,_.y,_.z,_.w):Lt.set(_,L,Z,V),_t.viewport(Nt.copy(Lt).multiplyScalar(ae()).round())},this.getScissor=function(_){return _.copy(pe)},this.setScissor=function(_,L,Z,V){_.isVector4?pe.set(_.x,_.y,_.z,_.w):pe.set(_,L,Z,V),_t.scissor(ft.copy(pe).multiplyScalar(ae()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(_){_t.setScissorTest(ue=_)},this.setOpaqueSort=function(_){Jt=_},this.setTransparentSort=function(_){Te=_},this.getClearColor=function(_){return _.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(_=!0,L=!0,Z=!0){let V=0;if(_){let W=!1;if(at!==null){let y=at.texture.format;W=g.has(y)}if(W){let y=at.texture.type,D=p.has(y),N=Ut.getClearColor(),O=Ut.getClearAlpha(),K=N.r,J=N.g,gt=N.b;D?(S[0]=K,S[1]=J,S[2]=gt,S[3]=O,U.clearBufferuiv(U.COLOR,0,S)):(E[0]=K,E[1]=J,E[2]=gt,E[3]=O,U.clearBufferiv(U.COLOR,0,E))}else V|=U.COLOR_BUFFER_BIT}L&&(V|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(V|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&U.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),$=_},this.dispose=function(){e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),z!==null&&z.dispose(),Ut.dispose(),St.dispose(),tt.dispose(),Kt.dispose(),Yt.dispose(),w.dispose(),pt.dispose(),k.dispose(),ct.dispose(),vt.dispose(),nt.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",At),ht.removeEventListener("sessionend",Gt),zt.stop()};function ee(_){_.preventDefault(),sc("WebGLRenderer: Context Lost."),G=!0}function Et(){sc("WebGLRenderer: Context Restored."),G=!1;let _=Ce.autoReset,L=bt.enabled,Z=bt.autoUpdate,V=bt.needsUpdate,W=bt.type;Zt(),Ce.autoReset=_,bt.enabled=L,bt.autoUpdate=Z,bt.needsUpdate=V,bt.type=W}function Mt(_){te("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function I(_){let L=_.target;L.removeEventListener("dispose",I),H(L)}function H(_){ot(_),Yt.remove(_)}function ot(_){let L=Yt.get(_).programs;L!==void 0&&(L.forEach(function(Z){nt.releaseProgram(Z)}),(_.isShaderMaterial||_.isNodeMaterial)&&nt.releaseShaderCache(_))}this.renderBufferDirect=function(_,L,Z,V,W,y){L===null&&(L=Fe);let D=W.isMesh&&W.matrixWorld.determinantAffine()<0,N=gn(_,L,Z,V,W);_t.setMaterial(V,D);let O=Z.index,K=1;if(V.wireframe===!0){if(O=k.getWireframeAttribute(Z),O===void 0)return;K=2}let J=Z.drawRange,gt=Z.attributes.position,dt=J.start*K,It=(J.start+J.count)*K;y!==null&&(dt=Math.max(dt,y.start*K),It=Math.min(It,(y.start+y.count)*K)),O!==null?(dt=Math.max(dt,0),It=Math.min(It,O.count)):gt!=null&&(dt=Math.max(dt,0),It=Math.min(It,gt.count));let Ht=It-dt;if(Ht<0||Ht===1/0)return;ct.setup(W,V,N,Z,O);let Rt,qt=Q;if(O!==null&&(Rt=x.get(O),qt=ut,qt.setIndex(Rt)),W.isMesh)V.wireframe===!0?(_t.setLineWidth(V.wireframeLinewidth*ae()),qt.setMode(U.LINES)):qt.setMode(U.TRIANGLES);else if(W.isLine){let ce=V.linewidth;ce===void 0&&(ce=1),_t.setLineWidth(ce*ae()),W.isLineSegments?qt.setMode(U.LINES):W.isLineLoop?qt.setMode(U.LINE_LOOP):qt.setMode(U.LINE_STRIP)}else W.isPoints?qt.setMode(U.POINTS):W.isSprite&&qt.setMode(U.TRIANGLES);if(W.isBatchedMesh)if(xe.get("WEBGL_multi_draw"))qt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let ce=W._multiDrawStarts,wt=W._multiDrawCounts,he=W._multiDrawCount,oe=O?x.get(O).bytesPerElement:1,$e=Yt.get(V).currentProgram.getUniforms();for(let Ie=0;Ie<he;Ie++)$e.setValue(U,"_gl_DrawID",Ie),qt.render(ce[Ie]/oe,wt[Ie])}else if(W.isInstancedMesh)qt.renderInstances(dt,Ht,W.count);else if(Z.isInstancedBufferGeometry){let ce=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,wt=Math.min(Z.instanceCount,ce);qt.renderInstances(dt,Ht,wt)}else qt.render(dt,Ht)};function st(_,L,Z,V){$!==null&&_.isNodeMaterial&&$.setObject(V,_),ye===!0&&et.setState(_,Z,!1),_.transparent===!0&&_.side===We&&_.forceSinglePass===!1?(_.side=tn,_.needsUpdate=!0,Ee(_,L,V),_.side=Ai,_.needsUpdate=!0,Ee(_,L,V),_.side=We):Ee(_,L,V)}this.compile=function(_,L,Z=null){Z===null&&(Z=_),$!==null&&$.renderStart(_,L,Z),A=tt.get(Z),A.init(L),T.push(A),Z.traverseVisible(function(W){W.isLight&&W.layers.test(L.layers)&&(A.pushLight(W),W.castShadow&&A.pushShadow(W))}),_!==Z&&_.traverseVisible(function(W){W.isLight&&W.layers.test(L.layers)&&(A.pushLight(W),W.castShadow&&A.pushShadow(W))}),A.setupLights(),$!==null&&$.updateLights(A.state.lightsArray),we=this.localClippingEnabled,ye=et.init(this.clippingPlanes,we),ye===!0&&et.setGlobalState(this.clippingPlanes,L),$!==null&&bt.render(A.state.shadowsArray,Z,L);let V=new Set;return _.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let y=W.material;if(y)if(Array.isArray(y))for(let D=0;D<y.length;D++){let N=y[D];st(N,Z,L,W),V.add(N)}else st(y,Z,L,W),V.add(y)}),A=T.pop(),$!==null&&$.renderEnd(),V},this.compileAsync=function(_,L,Z=null){let V=this.compile(_,L,Z);return new Promise(W=>{function y(){if(V.forEach(function(D){let O=Yt.get(D).currentProgram;(O===void 0||O.isReady())&&V.delete(D)}),V.size===0){W(_);return}setTimeout(y,10)}xe.get("KHR_parallel_shader_compile")!==null?y():setTimeout(y,10)})};let mt=null;function Dt(_){mt&&mt(_)}function At(){zt.stop()}function Gt(){zt.start()}let zt=new Gu;zt.setAnimationLoop(Dt),typeof self<"u"&&zt.setContext(self),this.setAnimationLoop=function(_){mt=_,ht.setAnimationLoop(_),_===null?zt.stop():zt.start()},ht.addEventListener("sessionstart",At),ht.addEventListener("sessionend",Gt),this.render=function(_,L){if(L!==void 0&&L.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;$!==null&&$.renderStart(_,L);let Z=ht.enabled===!0&&ht.isPresenting===!0,V=z!==null&&(at===null||Z)&&z.begin(C,at);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(L),L=ht.getCamera()),_.isScene===!0&&_.onBeforeRender(C,_,L,at),A=tt.get(_,T.length),A.init(L),A.state.textureUnits=Kt.getTextureUnits(),T.push(A),ve.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?Ue.setFromArrayCamera(L):ie.setFromProjectionMatrix(ve,Pn,L.reversedDepth),we=this.localClippingEnabled,ye=et.init(this.clippingPlanes,we),P=St.get(_,v.length),P.init(),v.push(P),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){let D=C.xr.getDepthSensingMesh();D!==null&&Xt(D,L,-1/0,C.sortObjects)}Xt(_,L,0,C.sortObjects),P.finish(),$!==null&&$.updateLights(A.state.lightsArray),C.sortObjects===!0&&P.sort(Jt,Te),Re=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,Re&&Ut.addToRenderList(P,_),this.info.autoReset===!0&&this.info.reset(),ye===!0&&et.beginShadows();let W=A.state.shadowsArray;if(bt.render(W,_,L),ye===!0&&et.endShadows(),(V&&z.hasRenderPass())===!1){let D=P.opaque,N=P.transmissive;if(A.setupLights(),L.isArrayCamera){let O=L.cameras;if(N.length>0)for(let K=0,J=O.length;K<J;K++){let gt=O[K];Tt(D,N,_,gt)}Re&&Ut.render(_);for(let K=0,J=O.length;K<J;K++){let gt=O[K];Vt(P,_,gt,gt.viewport)}}else N.length>0&&Tt(D,N,_,L),Re&&Ut.render(_),Vt(P,_,L)}at!==null&&q===0&&(Kt.updateMultisampleRenderTarget(at),Kt.updateRenderTargetMipmap(at)),V&&z.end(C),_.isScene===!0&&_.onAfterRender(C,_,L),ct.resetDefaultState(),j=-1,lt=null,T.pop(),T.length>0?(A=T[T.length-1],Kt.setTextureUnits(A.state.textureUnits),ye===!0&&et.setGlobalState(C.clippingPlanes,A.state.camera)):A=null,v.pop(),v.length>0?P=v[v.length-1]:P=null,$!==null&&$.renderEnd()};function Xt(_,L,Z,V){if(_.visible===!1)return;if(_.layers.test(L.layers)){if(_.isGroup)Z=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(L);else if(_.isLight)A.pushLight(_),_.castShadow&&A.pushShadow(_);else if(_.isSprite){let D=L.isArrayCamera?Ue:ie;if(!_.frustumCulled||_.intersectsFrustum(D)){V&&Pe.setFromMatrixPosition(_.matrixWorld).applyMatrix4(ve);let N=pt.update(_),O=_.material;O.visible&&P.push(_,N,O,Z,Pe.z,null,L)}}else if(_.isMesh||_.isLine||_.isPoints){let D=L.isArrayCamera?Ue:ie;if(!_.frustumCulled||_.intersectsFrustum(D)){let N=pt.update(_),O=_.material;if(V&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Pe.copy(_.boundingSphere.center)):(N.boundingSphere===null&&N.computeBoundingSphere(),Pe.copy(N.boundingSphere.center)),Pe.applyMatrix4(_.matrixWorld).applyMatrix4(ve)),Array.isArray(O)){let K=N.groups;for(let J=0,gt=K.length;J<gt;J++){let dt=K[J],It=O[dt.materialIndex];It&&It.visible&&P.push(_,N,It,Z,Pe.z,dt,L)}}else O.visible&&P.push(_,N,O,Z,Pe.z,null,L)}}}let y=_.children;for(let D=0,N=y.length;D<N;D++)Xt(y[D],L,Z,V)}function Vt(_,L,Z,V){let{opaque:W,transmissive:y,transparent:D}=_;A.setupLightsView(Z),ye===!0&&et.setGlobalState(C.clippingPlanes,Z),V&&_t.viewport(Nt.copy(V)),W.length>0&&Wt(W,L,Z),y.length>0&&Wt(y,L,Z),D.length>0&&Wt(D,L,Z),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Tt(_,L,Z,V){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[V.id]===void 0){let dt=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[V.id]=new yn(1,1,{generateMipmaps:!0,type:dt?Gn:bn,minFilter:pi,samples:Math.max(4,be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_e.workingColorSpace})}let y=A.state.transmissionRenderTarget[V.id],D=V.viewport||Nt;y.setSize(D.z*C.transmissionResolutionScale,D.w*C.transmissionResolutionScale);let N=C.getRenderTarget(),O=C.getActiveCubeFace(),K=C.getActiveMipmapLevel();C.setRenderTarget(y),C.getClearColor(it),Pt=C.getClearAlpha(),Pt<1&&C.setClearColor(16777215,.5),C.clear(),Re&&Ut.render(Z);let J=C.toneMapping;C.toneMapping=jn;let gt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),A.setupLightsView(V),ye===!0&&et.setGlobalState(C.clippingPlanes,V),Wt(_,Z,V),Kt.updateMultisampleRenderTarget(y),Kt.updateRenderTargetMipmap(y),xe.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let It=0,Ht=L.length;It<Ht;It++){let Rt=L[It],{object:qt,geometry:ce,material:wt,group:he}=Rt;if(wt.side===We&&qt.layers.test(V.layers)){let oe=wt.side;wt.side=tn,wt.needsUpdate=!0,le(qt,Z,V,ce,wt,he),wt.side=oe,wt.needsUpdate=!0,dt=!0}}dt===!0&&(Kt.updateMultisampleRenderTarget(y),Kt.updateRenderTargetMipmap(y))}C.setRenderTarget(N,O,K),C.setClearColor(it,Pt),gt!==void 0&&(V.viewport=gt),C.toneMapping=J}function Wt(_,L,Z){let V=L.isScene===!0?L.overrideMaterial:null;for(let W=0,y=_.length;W<y;W++){let D=_[W],{object:N,geometry:O,group:K}=D,J=D.material;J.allowOverride===!0&&V!==null&&(J=V),N.layers.test(Z.layers)&&le(N,L,Z,O,J,K)}}function le(_,L,Z,V,W,y){$!==null&&W.isNodeMaterial&&$.setObject(_,W),_.onBeforeRender(C,L,Z,V,W,y),_.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),W.onBeforeRender(C,L,Z,V,_,y),W.transparent===!0&&W.side===We&&W.forceSinglePass===!1?(W.side=tn,W.needsUpdate=!0,C.renderBufferDirect(Z,L,V,W,_,y),W.side=Ai,W.needsUpdate=!0,C.renderBufferDirect(Z,L,V,W,_,y),W.side=We):C.renderBufferDirect(Z,L,V,W,_,y),_.onAfterRender(C,L,Z,V,W,y)}function de(_){let L=0;for(let Z of _)Z.texture!==null&&L++;return L}function Ee(_,L,Z){L.isScene!==!0&&(L=Fe);let V=Yt.get(_),W=A.state.lights,y=A.state.shadowsArray,D=W.state.version,N=nt.getParameters(_,W.state,y,L,Z,A.state.lightProbeGridArray),O=nt.getProgramCacheKey(N),K=V.programs;V.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,V.fog=L.fog;let J=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;V.envMap=w.get(_.envMap||V.environment,J),V.envMapRotation=V.environment!==null&&_.envMap===null?L.environmentRotation:_.envMapRotation,K===void 0&&(_.addEventListener("dispose",I),K=new Map,V.programs=K,V.programVariants=new Map);let gt=K.get(O);if(gt!==void 0){if(V.currentProgram===gt&&V.lightsStateVersion===D)return vi(_,N),gt}else N.uniforms=nt.getUniforms(_),$!==null&&_.isNodeMaterial&&$.build(_,Z,N),_.onBeforeCompile(N,C),gt=nt.acquireProgram(N,O),K.set(O,gt),V.uniforms=N.uniforms;let dt=V.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(dt.clippingPlanes=et.uniform),vi(_,N),V.needsLights=$o(_),V.lightsStateVersion=D,V.needsLights&&(dt.ambientLightColor.value=W.state.ambient,dt.sunLights.value=W.state.sun,dt.sunLightShadows.value=W.state.sunShadow,dt.directionalLights.value=W.state.directional,dt.directionalLightShadows.value=W.state.directionalShadow,dt.spotLights.value=W.state.spot,dt.spotLightShadows.value=W.state.spotShadow,dt.rectAreaLights.value=W.state.rectArea,dt.ltc_1.value=W.state.rectAreaLTC1,dt.ltc_2.value=W.state.rectAreaLTC2,dt.pointLights.value=W.state.point,dt.pointLightShadows.value=W.state.pointShadow,dt.hemisphereLights.value=W.state.hemi,dt.sunShadowMatrix.value=W.state.sunShadowMatrix,dt.sunShadowCascade.value=W.state.sunShadowCascade,dt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,dt.spotLightMatrix.value=W.state.spotLightMatrix,dt.spotLightMap.value=W.state.spotLightMap,dt.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=de(A.state.lightProbeGridArray),V.currentProgram=gt,V.uniformsList=null,gt}function ln(_,L,Z,V,W){let y=Yt.get(_),D=y.currentProgram.id+","+V+","+W,N=y.programVariants.get(D);return N===void 0?(N=Ee(_,L,Z),y.programVariants.set(D,N)):(y.currentProgram=N,y.uniformsList=null,y.outputColorSpace=V,y.toneMapping=W),N}function Wn(_){if(_.uniformsList===null){let L=_.currentProgram.getUniforms();_.uniformsList=Ps.seqWithValue(L.seq,_.uniforms)}return _.uniformsList}function vi(_,L){let Z=Yt.get(_);Z.outputColorSpace=L.outputColorSpace,Z.batching=L.batching,Z.batchingColor=L.batchingColor,Z.instancing=L.instancing,Z.instancingColor=L.instancingColor,Z.instancingMorph=L.instancingMorph,Z.skinning=L.skinning,Z.morphTargets=L.morphTargets,Z.morphNormals=L.morphNormals,Z.morphColors=L.morphColors,Z.morphTargetsCount=L.morphTargetsCount,Z.numClippingPlanes=L.numClippingPlanes,Z.numIntersection=L.numClipIntersection,Z.vertexAlphas=L.vertexAlphas,Z.vertexTangents=L.vertexTangents,Z.toneMapping=L.toneMapping}function gn(_,L,Z,V,W){L.isScene!==!0&&(L=Fe),Kt.resetTextureUnits();let y=L.fog,D=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?L.environment:null,N=at===null?C.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:_e.workingColorSpace,O=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,K=w.get(V.envMap||D,O),J=V.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,gt=!!Z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),dt=!!Z.morphAttributes.position,It=!!Z.morphAttributes.normal,Ht=!!Z.morphAttributes.color,Rt=jn;V.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Rt=C.toneMapping);let qt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ce=qt!==void 0?qt.length:0,wt=Yt.get(V),he=A.state.lights;if(ye===!0&&(we===!0||_!==lt)){let Le=_===lt&&V.id===j;et.setState(V,_,Le)}let oe=!1,$e=!1;V.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==he.state.version||W.isBatchedMesh&&wt.batching===!1||!W.isBatchedMesh&&wt.batching===!0||W.isBatchedMesh&&wt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&wt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&wt.instancing===!1||!W.isInstancedMesh&&wt.instancing===!0||W.isSkinnedMesh&&wt.skinning===!1||!W.isSkinnedMesh&&wt.skinning===!0||W.isInstancedMesh&&wt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&wt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&wt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&wt.instancingMorph===!1&&W.morphTexture!==null||wt.envMap!==K||V.fog===!0&&wt.fog!==y||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==et.numPlanes||wt.numIntersection!==et.numIntersection)||wt.vertexAlphas!==J||wt.vertexTangents!==gt||wt.morphTargets!==dt||wt.morphNormals!==It||wt.morphColors!==Ht||wt.morphTargetsCount!==ce||wt.numLightProbeGrids!==de(A.state.lightProbeGridArray)?oe=!0:(wt.outputColorSpace!==N||wt.toneMapping!==Rt)&&($e=!0):(oe=!0,wt.__version=V.version);let Ie=wt.currentProgram;(oe===!0||$e===!0)&&(Ie=$e===!0?ln(V,L,W,N,Rt):Ee(V,L,W),$&&V.isNodeMaterial&&$.onUpdateProgram(V,Ie,wt));let An=!1,cn=!1,Dn=!1,se=Ie.getUniforms(),Ge=wt.uniforms;if(_t.useProgram(Ie.program)&&(An=!0,cn=!0,Dn=!0),V.id!==j&&(j=V.id,cn=!0),An||lt!==_){_t.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),se.setValue(U,"projectionMatrix",_.projectionMatrix),se.setValue(U,"viewMatrix",_.matrixWorldInverse);let He=se.map.cameraPosition;He!==void 0&&He.setValue(U,Je.setFromMatrixPosition(_.matrixWorld)),be.logarithmicDepthBuffer&&se.setValue(U,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&se.setValue(U,"isOrthographic",_.isOrthographicCamera===!0),lt!==_&&(lt=_,cn=!0,Dn=!0)}if(wt.needsLights&&(he.state.sunShadowMap.length>0&&se.setValue(U,"sunShadowMap",he.state.sunShadowMap,Kt),he.state.directionalShadowMap.length>0&&se.setValue(U,"directionalShadowMap",he.state.directionalShadowMap,Kt),he.state.spotShadowMap.length>0&&se.setValue(U,"spotShadowMap",he.state.spotShadowMap,Kt),he.state.pointShadowMap.length>0&&se.setValue(U,"pointShadowMap",he.state.pointShadowMap,Kt)),W.isSkinnedMesh){se.setOptional(U,W,"bindMatrix"),se.setOptional(U,W,"bindMatrixInverse");let Le=W.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),se.setValue(U,"boneTexture",Le.boneTexture,Kt))}W.isBatchedMesh&&(se.setOptional(U,W,"batchingTexture"),se.setValue(U,"batchingTexture",W._matricesTexture,Kt),se.setOptional(U,W,"batchingIdTexture"),se.setValue(U,"batchingIdTexture",W._indirectTexture,Kt),se.setOptional(U,W,"batchingColorTexture"),W._colorsTexture!==null&&se.setValue(U,"batchingColorTexture",W._colorsTexture,Kt));let pn=Z.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&R.update(W,Z,Ie),(cn||wt.receiveShadow!==W.receiveShadow)&&(wt.receiveShadow=W.receiveShadow,se.setValue(U,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&L.environment!==null&&(Ge.envMapIntensity.value=L.environmentIntensity),Ge.dfgLUT!==void 0&&(Ge.dfgLUT.value=Uv()),cn){if(se.setValue(U,"toneMappingExposure",C.toneMappingExposure),wt.needsLights&&Br(Ge,Dn),y&&V.fog===!0&&yt.refreshFogUniforms(Ge,y),yt.refreshMaterialUniforms(Ge,V,Ct,kt,A.state.transmissionRenderTarget[_.id]),wt.needsLights&&wt.numLightProbeGrids>0){let Le=b,He=0;for(let Xn of A.state.lightProbeGridArray)Xn.texture!==null&&(Le.textures[He]=Xn.texture,Le.min[He]=Xn.boundingBox.min,Le.max[He]=Xn.boundingBox.max,Le.resolution[He]=Xn.resolution,Le.intensity[He]=Xn.intensity,He++);for(let Xn in Le)Le[Xn].length=He;Ge.probesSH.value=Le.textures,Ge.probesMin.value=Le.min,Ge.probesMax.value=Le.max,Ge.probesResolution.value=Le.resolution,Ge.probesIntensity.value=Le.intensity}Ps.upload(U,Wn(wt),Ge,Kt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ps.upload(U,Wn(wt),Ge,Kt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&se.setValue(U,"center",W.center),se.setValue(U,"modelViewMatrix",W.modelViewMatrix),se.setValue(U,"normalMatrix",W.normalMatrix),se.setValue(U,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let Le=V.uniformsGroups;for(let He=0,Xn=Le.length;He<Xn;He++){let qc=Le[He];vt.update(qc,Ie),vt.bind(qc,Ie)}}return Ie}function Br(_,L){_.ambientLightColor.needsUpdate=L,_.sunLights.needsUpdate=L,_.sunLightShadows.needsUpdate=L,_.directionalLights.needsUpdate=L,_.directionalLightShadows.needsUpdate=L,_.pointLights.needsUpdate=L,_.pointLightShadows.needsUpdate=L,_.spotLights.needsUpdate=L,_.spotLightShadows.needsUpdate=L,_.rectAreaLights.needsUpdate=L,_.hemisphereLights.needsUpdate=L}function $o(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return rt},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return at},this.setRenderTargetTextures=function(_,L,Z){let V=Yt.get(_);V.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Yt.get(_.texture).__webglTexture=L,Yt.get(_.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Z,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,L){let Z=Yt.get(_);Z.__webglFramebuffer=L,Z.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(_,L=0,Z=0){at=_,rt=L,q=Z;let V=null,W=!1,y=!1;if(_){let N=Yt.get(_);if(N.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(U.FRAMEBUFFER,N.__webglFramebuffer),Nt.copy(_.viewport),ft.copy(_.scissor),re=_.scissorTest,_t.viewport(Nt),_t.scissor(ft),_t.setScissorTest(re),j=-1;return}else if(N.__webglFramebuffer===void 0)Kt.setupRenderTarget(_);else if(N.__hasExternalTextures)Kt.rebindTextures(_,Yt.get(_.texture).__webglTexture,Yt.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let J=_.depthTexture;if(N.__boundDepthTexture!==J){if(J!==null&&Yt.has(J)&&(_.width!==J.image.width||_.height!==J.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(_)}}let O=_.texture;(O.isData3DTexture||O.isDataArrayTexture||O.isCompressedArrayTexture)&&(y=!0);let K=Yt.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(K[L])?V=K[L][Z]:V=K[L],W=!0):_.samples>0&&Kt.useMultisampledRTT(_)===!1?V=Yt.get(_).__webglMultisampledFramebuffer:Array.isArray(K)?V=K[Z]:V=K,Nt.copy(_.viewport),ft.copy(_.scissor),re=_.scissorTest}else Nt.copy(Lt).multiplyScalar(Ct).round(),ft.copy(pe).multiplyScalar(Ct).round(),re=ue;if(Z!==0&&(V=F),_t.bindFramebuffer(U.FRAMEBUFFER,V)&&_t.drawBuffers(_,V),_t.viewport(Nt),_t.scissor(ft),_t.setScissorTest(re),W){let N=Yt.get(_.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+L,N.__webglTexture,Z)}else if(y){let N=L;for(let O=0;O<_.textures.length;O++){let K=Yt.get(_.textures[O]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+O,K.__webglTexture,Z,N)}}else if(_!==null&&Z!==0){let N=Yt.get(_.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,N.__webglTexture,Z)}j=-1};function zs(_){let L=Yt.get(_);return(L.__readFormat!==_.format||L.__readType!==_.type)&&(L.__readFormat=_.format,L.__readType=_.type,L.__formatReadable=be.textureFormatReadable(_.format),L.__typeReadable=be.textureTypeReadable(_.type)),L}this.readRenderTargetPixels=function(_,L,Z,V,W,y,D,N=0){if(!(_&&_.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let O=Yt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&D!==void 0&&(O=O[D]),Array.isArray(O)&&(O=O[0]),O){let K=_t.getBoundFramebuffer(U.READ_FRAMEBUFFER);_t.bindFramebuffer(U.READ_FRAMEBUFFER,O);try{let J=_.textures[N],gt=J.format,dt=J.type;_.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+N);let It=zs(J);if(It.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(It.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=_.width-V&&Z>=0&&Z<=_.height-W&&U.readPixels(L,Z,V,W,xt.convert(gt),xt.convert(dt),y)}finally{_t.bindFramebuffer(U.READ_FRAMEBUFFER,K)}}},this.readRenderTargetPixelsAsync=async function(_,L,Z,V,W,y,D,N=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let O=Yt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&D!==void 0&&(O=O[D]),Array.isArray(O)&&(O=O[0]),O)if(L>=0&&L<=_.width-V&&Z>=0&&Z<=_.height-W){let K=_t.getBoundFramebuffer(U.READ_FRAMEBUFFER);_t.bindFramebuffer(U.READ_FRAMEBUFFER,O);let J=_.textures[N],gt=J.format,dt=J.type;_.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+N);let It=zs(J);if(It.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(It.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ht=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ht),U.bufferData(U.PIXEL_PACK_BUFFER,y.byteLength,U.STREAM_READ),U.readPixels(L,Z,V,W,xt.convert(gt),xt.convert(dt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),_t.bindFramebuffer(U.READ_FRAMEBUFFER,K);let Rt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await lu(U,Rt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ht),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,y),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Ht),U.deleteSync(Rt),y}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,L=null,Z=0){let V=Math.pow(2,-Z),W=Math.floor(_.image.width*V),y=Math.floor(_.image.height*V),D=L!==null?L.x:0,N=L!==null?L.y:0;Kt.setTexture2D(_,0),_t.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,Z,0,0,D,N,W,y),_t.unbindTexture()},this.copyTextureToTexture=function(_,L,Z=null,V=null,W=0,y=0){let D,N,O,K,J,gt,dt,It,Ht,Rt=_.isCompressedTexture?_.mipmaps[y]:_.image;if(Z!==null)D=Z.max.x-Z.min.x,N=Z.max.y-Z.min.y,O=Z.isBox3?Z.max.z-Z.min.z:1,K=Z.min.x,J=Z.min.y,gt=Z.isBox3?Z.min.z:0;else{let se=Math.pow(2,-W);D=Math.floor(_.width*se),N=Math.floor(_.height*se),_.isDataArrayTexture?O=Rt.depth:_.isData3DTexture?O=Math.floor(Rt.depth*se):O=1,K=0,J=0,gt=0}V!==null?(dt=V.x,It=V.y,Ht=V.z):(dt=0,It=0,Ht=0);let qt=xt.convert(L.format),ce=xt.convert(L.type),wt;L.isData3DTexture?(Kt.setTexture3D(L,0),wt=U.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Kt.setTexture2DArray(L,0),wt=U.TEXTURE_2D_ARRAY):(Kt.setTexture2D(L,0),wt=U.TEXTURE_2D),_t.activeTexture(U.TEXTURE0),_t.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,L.flipY),_t.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),_t.pixelStorei(U.UNPACK_ALIGNMENT,L.unpackAlignment);let he=_t.getParameter(U.UNPACK_ROW_LENGTH),oe=_t.getParameter(U.UNPACK_IMAGE_HEIGHT),$e=_t.getParameter(U.UNPACK_SKIP_PIXELS),Ie=_t.getParameter(U.UNPACK_SKIP_ROWS),An=_t.getParameter(U.UNPACK_SKIP_IMAGES);_t.pixelStorei(U.UNPACK_ROW_LENGTH,Rt.width),_t.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Rt.height),_t.pixelStorei(U.UNPACK_SKIP_PIXELS,K),_t.pixelStorei(U.UNPACK_SKIP_ROWS,J),_t.pixelStorei(U.UNPACK_SKIP_IMAGES,gt);let cn=_.isDataArrayTexture||_.isData3DTexture,Dn=L.isDataArrayTexture||L.isData3DTexture;if(_.isDepthTexture){let se=Yt.get(_),Ge=Yt.get(L),pn=Yt.get(se.__renderTarget),Le=Yt.get(Ge.__renderTarget);_t.bindFramebuffer(U.READ_FRAMEBUFFER,pn.__webglFramebuffer),_t.bindFramebuffer(U.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let He=0;He<O;He++)cn&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Yt.get(_).__webglTexture,W,gt+He),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Yt.get(L).__webglTexture,y,Ht+He)),U.blitFramebuffer(K,J,K+D,J+N,dt,It,dt+D,It+N,U.DEPTH_BUFFER_BIT,U.NEAREST);_t.bindFramebuffer(U.READ_FRAMEBUFFER,null),_t.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(W!==0||_.isRenderTargetTexture||Yt.has(_)){let se=Yt.get(_),Ge=Yt.get(L);_t.bindFramebuffer(U.READ_FRAMEBUFFER,X),_t.bindFramebuffer(U.DRAW_FRAMEBUFFER,Y);for(let pn=0;pn<O;pn++)cn?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,se.__webglTexture,W,gt+pn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,se.__webglTexture,W),Dn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ge.__webglTexture,y,Ht+pn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ge.__webglTexture,y),W!==0?U.blitFramebuffer(K,J,K+D,J+N,dt,It,dt+D,It+N,U.COLOR_BUFFER_BIT,U.NEAREST):Dn?U.copyTexSubImage3D(wt,y,dt,It,Ht+pn,K,J,D,N):U.copyTexSubImage2D(wt,y,dt,It,K,J,D,N);_t.bindFramebuffer(U.READ_FRAMEBUFFER,null),_t.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Dn?_.isDataTexture||_.isData3DTexture?U.texSubImage3D(wt,y,dt,It,Ht,D,N,O,qt,ce,Rt.data):L.isCompressedArrayTexture?U.compressedTexSubImage3D(wt,y,dt,It,Ht,Rt.width,Rt.height,O,qt,Rt.data):U.texSubImage3D(wt,y,dt,It,Ht,D,N,O,qt,ce,Rt):_.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,y,dt,It,D,N,qt,ce,Rt.data):_.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,y,dt,It,Rt.width,Rt.height,qt,Rt.data):U.texSubImage2D(U.TEXTURE_2D,y,dt,It,D,N,qt,ce,Rt);_t.pixelStorei(U.UNPACK_ROW_LENGTH,he),_t.pixelStorei(U.UNPACK_IMAGE_HEIGHT,oe),_t.pixelStorei(U.UNPACK_SKIP_PIXELS,$e),_t.pixelStorei(U.UNPACK_SKIP_ROWS,Ie),_t.pixelStorei(U.UNPACK_SKIP_IMAGES,An),y===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&U.generateMipmap(wt),_t.unbindTexture()},this.initRenderTarget=function(_){Yt.get(_).__webglFramebuffer===void 0&&Kt.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Kt.setTextureCube(_,0):_.isData3DTexture?Kt.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Kt.setTexture2DArray(_,0):Kt.setTexture2D(_,0),_t.unbindTexture()},this.resetState=function(){rt=0,q=0,at=null,_t.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}};var Qu=`precision highp float;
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
  vec2 uv=vec2(az/1.32+.5, .23+(el+.0085)*1.136);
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
`;var Wo=`// ---- \u0442\u043E\u043B\u0449\u0430 \u043B\u044C\u0434\u0430: \u043C\u0430\u0440\u0448 \u043F\u0440\u0435\u043B\u043E\u043C\u043B\u0451\u043D\u043D\u043E\u0433\u043E \u043B\u0443\u0447\u0430, \u0442\u0440\u0435\u0449\u0438\u043D\u044B-\u0437\u0430\u043D\u0430\u0432\u0435\u0441\u0438, \u043F\u0443\u0437\u044B\u0440\u0438 \u0441\u043B\u043E\u044F\u043C\u0438, \u0432\u043C\u0451\u0440\u0437\u0448\u0435\u0435 \u0441\u043B\u043E\u0432\u043E
uniform vec4 uDni[7]; uniform float uPut; uniform vec3 uOkna[3]; uniform float uTeplo; uniform vec4 uNerpaL;
uniform sampler2D tLico; uniform float uTrap,uSlK;
const mat2 RT=mat2(.8,.6,-.6,.8);
uniform float uWr;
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
  if(D.y<=uPut||any(lessThan(u,vec2(0.)))||any(greaterThan(u,vec2(1.))))return 0.;
  return smoothstep(.36,.62,textureGrad(tDni,vec2((float(n)+u.x)/7.,1.-u.y),dx/vec2(14.*D.z,2.*D.w),dy/vec2(14.*D.z,2.*D.w)).r); }
struct Led{vec3 c;float T;};
Led tolshcha(vec3 p,vec3 d,vec2 dx,vec2 dy,float dist,float teplo){
  Led o; o.c=vec3(0.); o.T=1.;
  float far=smoothstep(5.,13.,dist), N=dist>9.?max(5.,uShagi*.5):uShagi;
  float j=shum(gl_FragCoord.xy), iy=1./max(-d.y,.25);
  vec3 sv=mix(vec3(.62,.86,.90),vec3(.048,.092,.122),uNoch); sv+=vec3(.42,.20,.10)*uRassvet*.6;
  float pr=0.,sw=0.; vec2 q0=p.xz;
  bool lz=false,ld=false,okT=uRost>.001&&uNoch<.5, okS=uNoch>.5||uRassvet>.01;
  int dn=-1; float dl=1e9; if(okS) for(int i=0;i<7;i++){float e=abs(uDni[i].y-p.z);if(e<dl){dl=e;dn=i;}}
  for(float i=0.;i<N;i++){
    float t=pow((i+j)/N,1.55), gl=t*H, ds=gl-pr; pr=gl;
    vec2 q=q0+d.xz*iy*gl; float path=max(ds,.0)*iy;
    vec2 sh=d.xz*iy*ds*.8, gx=dx, gy=dy; float ls=dot(sh,sh), lx=dot(dx,dx), ly=dot(dy,dy); if(lx>ly){ if(ls>lx)gx=sh; } else if(ls>ly)gy=sh;   // \u0432\u044B\u0431\u043E\u0440\u043A\u0430 \u0443\u0441\u0440\u0435\u0434\u043D\u044F\u0435\u0442 \u0432\u0434\u043E\u043B\u044C \u0448\u0430\u0433\u0430: \u0431\u0435\u0437 \u0442\u043E\u0447\u0435\u0447\u043D\u043E\u0433\u043E \u0443\u0437\u043E\u0440\u0430
    float s=ledK(q+vec2(.16,.30)*gl,gx,gy,far);
    float g0=mix(.17,.80,pow(t,.8));
    float dens=s*s*mix(5.2,1.5,t)*(1.-.94*teplo);
    if(okT){ vec2 u=(q-uProrub.xy)/uProrub.z+.5; if(all(greaterThan(u,vec2(.0)))&&all(lessThan(u,vec2(1.)))){
      float r=length(q-uProrub.xy), m=textureGrad(tTreshch,u,gx/uProrub.z,gy/uProrub.z).r;
      float fr=uRost*uProrub.z*.56-r; float g1=mix(.26,.62,t); dens+=smoothstep(g1,g1+.42,m)*smoothstep(0.,.35,fr)*11.*(1.-t*.55); } }
    float cv=0.;
    if(okS){ dens+=sled(q,gl)*30.*(1.-.5*t);
      if(gl>GD&&gl<.46){ if(!ld){ ld=true; float w=cifra(dn,q0+d.xz*iy*GD,dx,dy)*smoothstep(2.6,4.4,dist); vec3 cc=(sv/vec3(.62,.86,.90)+vec3(1.02,.90,.70)*smoothstep(0.,.34,uNoch))*vec3(.80,.98,1.)*(.85+.3*ledK(q0+d.xz*iy*GD,dx,dy,far)); o.c+=o.T*w*cc; o.T*=1.-w; sw=max(sw,w); }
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
      float a=w*(okS?smoothstep(2.6,4.4,dist):1.)*(1.-exp(-path*(okS?46.:26.)))*(1.-.45*teplo); o.c+=o.T*a*cc; o.T*=1.-a; sw=max(sw,a); }
    if(o.T<.03)break;
  }
  // \u043F\u0443\u0437\u044B\u0440\u0438 \u043C\u0435\u0442\u0430\u043D\u0430: \u0447\u0435\u0442\u044B\u0440\u0435 \u043F\u043B\u043E\u0441\u043A\u0438\u0445 \u0441\u043B\u043E\u044F, \u043E\u0434\u0438\u043D \u043D\u0430\u0434 \u0434\u0440\u0443\u0433\u0438\u043C
  if(dist<13.){ float ob=o.T; vec3 cb=vec3(0.); float Tb=1.; float vid=(1.-far)*(1.-.93*teplo);
    for(float i=0.;i<4.;i++){ float gl=.06+i*.19+.02*sin(i*2.7); vec2 q=q0+d.xz*iy*gl+vec2(.021,-.030)*i;
      vec2 u=q*.86+vec2(.21,.63); float b=textureGrad(tPuz,u,dx*.86,dy*.86).r;
      float gp=smoothstep(.40+.18*uWr,.56+.20*uWr,.5+.5*sin(q0.x*1.1+1.9+sin(q0.y*.9)*1.4)*cos(q0.y*.75+.6)); b*=gp;
      float a=smoothstep(.12,.55,b)*.80*vid*(i<.5?1.:1.-sw*.9); vec3 L=sv*exp(-gl*vec3(4.6,2.1,1.8));
      cb+=Tb*a*L*vec3(.86,1.05,1.05)*(.22+.92*b); Tb*=1.-a; }
    o.c=o.c*mix(1.,Tb,.6)+cb*mix(ob,1.,.35); o.T*=Tb; }
  return o;
}
`;var ii=`out vec3 vP,vRo,vW,vN; out vec2 vU; in vec2 aU; uniform float uSkol;
float hv(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); return mix(mix(hv(i),hv(i+vec2(1.,0.)),f.x),mix(hv(i+vec2(0.,1.)),hv(i+1.),f.x),f.y); }
void main(){ vec3 p0=position;
  if(uSkol>0.){ float c=vn(p0.xz*4.3+7.), e=vn(p0.xz*13.+3.); p0.y-=uSkol*(.012+.17*c*c*c+.045*e*e)*smoothstep(.84,1.,aU.y); }   // \u0441\u043A\u043E\u043B\u043E\u0442\u0430\u044F \u043A\u0440\u043E\u043C\u043A\u0430: \u043E\u0434\u043D\u0430 \u0444\u0443\u043D\u043A\u0446\u0438\u044F \u0434\u043B\u044F \u0432\u0435\u0440\u0445\u0430 \u0438 \u0431\u043E\u043A\u0430, \u0449\u0435\u043B\u0438 \u043D\u0435\u0442
  vP=p0; vU=aU; vec4 w=modelMatrix*vec4(p0,1.); vW=w.xyz; vRo=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz; vN=mat3(modelMatrix)*normal; gl_Position=projectionMatrix*viewMatrix*w; }
`;var Cc=`// \u0432\u0435\u0440\u0445 \u043B\u044C\u0434\u0430: \u043F\u043B\u043E\u0441\u043A\u043E\u0441\u0442\u044C, \u0432\u0435\u0440\u0445\u043D\u0438\u0435 \u0433\u0440\u0430\u043D\u0438 \u043E\u0441\u043A\u043E\u043B\u043A\u043E\u0432
in vec3 vP,vRo,vW,vN; in vec2 vU; out vec4 cvet;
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
  vec3 dn=vnutriVody(vec3(0.,mix(-.55,.25,ot),0.),0.)*mix(.62,1.,ot)+ot*vec3(0.,.030,.036);
  if(uNerpaL.w>.01&&dist<9.){ float t=(1.42)/max(-d.y,.2); vec2 q=vP.xz+d.xz*t-uNerpaL.xy; q+=.018*vec2(sin(uT*1.3+q.y*9.),cos(uT*1.1+q.x*8.));
    vec2 u=q/vec2(1.,1.62)/uNerpaL.z+.5; if(all(greaterThan(u,vec2(0.)))&&all(lessThan(u,vec2(1.)))){
      float m=smoothstep(.5,.12,length((u-.5)*vec2(1.,.92))); vec3 f=lin(textureLod(tLico,vec2(u.x,1.-u.y),0.).rgb); dn=mix(dn,f*vec3(.72,1.02,1.04)*2.,m*uNerpaL.w); } }
  vec3 c=l.c+l.T*dn*mix(.55,1.,ot);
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
  c+=pow(s0,1.7)*mix(vec3(.50,.70,.73),vec3(.022,.042,.056),uNoch)*(1.-.75*ot)*.85*(1.-.8*osk);
  // \u0438\u043D\u0435\u0439 \u0438 \u0441\u043D\u0435\u0436\u043D\u0430\u044F \u043F\u044B\u043B\u044C \u043D\u0430 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u0438: \u0440\u0443\u043A\u0430 \u0438\u0445 \u0441\u043D\u0438\u043C\u0430\u0435\u0442
  vec3 sv=mix(vec3(.42,.60,.64),vec3(.012,.022,.032),uNoch)+vec3(.35,.18,.10)*uRassvet*.5;
  float pyl=textureLod(tLed,vP.xz*.045+.31,4.).r; pyl=smoothstep(.16,.42,pyl)*(.55+.9*s0);
  float mel=hash(floor(vP.xz*230.))*smoothstep(7.,1.,dist);
  c=mix(c,sv*(.85+.3*mel),saturate(pyl*.10+.008)*(1.-ot));
  c+=kr*vec3(.30,.44,.46)*(.35+.65*s0)*mix(1.,.1,uNoch)*.55;
  if(uNoch>.01){ float ds=abs(vP.x-trassa(vP.z)-.035*sin(vP.z*7.)); float ws=.010+dist*.0012; c+=smoothstep(ws,ws*.2,ds)*smoothstep(uPut-.6,uPut+.6,vP.z)*smoothstep(-7.4,-8.6,vP.z)*mix(vec3(.55,.80,.82),vec3(.16,.30,.34),uNoch); }
  // \u043E\u0442\u0440\u0430\u0436\u0435\u043D\u0438\u0435 \u043D\u0435\u0431\u0430
  vec3 nW=normalize(vN+vec3(n2.x,0.,n2.y)); vec3 rw=normalize(vW-cameraPosition), r=reflect(rw,nW); r.y=abs(r.y);
  float co=saturate(dot(-rw,nW)); float F=.02+.98*pow(1.-co,5.); F*=mix(.80,.92,uNoch)*(1.-.8*osk);
  vec3 ref; if(uNoch>.9)ref=nebo(r,1.5); else { vec3 r1=normalize(r+vec3(.012,.020,0.)), r2=normalize(r+vec3(-.016,.050,0.)); ref=(nebo(r,4.)+nebo(r1,4.)+nebo(r2,4.))*.31; }   // \u0434\u0430\u043B\u044C\u043D\u0438\u0439 \u043B\u0451\u0434 \u043C\u0430\u0442\u043E\u0432\u044B\u0439: \u0431\u0435\u0440\u0435\u0433 \u0441\u043C\u0430\u0437\u0430\u043D \u0432\u0432\u0435\u0440\u0445, \u0430 \u043D\u0435 \u043E\u0442\u0440\u0430\u0436\u0451\u043D \u0437\u0435\u0440\u043A\u0430\u043B\u043E\u043C
  if(uTeplo>.01){ vec3 tc=vec3(0.); float ta=0.;
    for(int i=0;i<3;i++){ vec2 e2=(vW.xz-vec2(uSh[i].x,uShZ[i]-.1))/vec2(uSh[i].z*.42,.55); float kt=1.-.75*exp(-dot(e2,e2)*1.5); c*=kt; ref*=kt; float t=(uShZ[i]-vW.z)/r.z; if(r.z<0.&&t>0.){ vec2 q=vW.xy+r.xy*t; q.y=(vW+r*t).y; vec2 u=vec2((q.x-uSh[i].x)/uSh[i].z+.5,(q.y-uSh[i].y)/uSh[i].w);
      if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){ vec4 k=karta(i,u); ref=mix(ref,lin(k.rgb)*uTeplo*1.4,k.a*smoothstep(2.4,6.,cameraPosition.z-uShZ[i]));} }
      vec2 e=vW.xz-vec2(uOkna[i].x,uShZ[i]); float g=exp(-dot(e,e)*.26)*uOkna[i].z; c+=uTeplo*g*vec3(1.,.42,.12)*(.010+4.2*l.c.g+.10*s0); }
    F=max(F,.05); }
  c=mix(c,ref,F);
  float fog=1.-exp(-max(dist-6.,0.)*.016); vec3 hz=normalize(vec3(rw.x,.012,rw.z)); c=mix(c,nebo(hz,4.)*mix(.92,.8,uNoch),fog*fog);
  c=voda(c,vW);
  cvet=vec4(vyvod(c),1.);
}
`;var Pc=`// \u0440\u0432\u0430\u043D\u044B\u0439 \u0442\u043E\u0440\u0435\u0446 \u043B\u044C\u0434\u0430: \u0441\u0442\u0435\u043D\u043A\u0430 \u043F\u0440\u043E\u0440\u0443\u0431\u0438 \u0438 \u0431\u043E\u043A\u0430 \u043E\u0441\u043A\u043E\u043B\u043A\u043E\u0432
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
`;var ju=`// \u043B\u0451\u0434 \u0441\u043D\u0438\u0437\u0443: \u043F\u0440\u043E\u0441\u0432\u0435\u0442 \u043D\u0435\u0431\u0430, \u0442\u0451\u043C\u043D\u044B\u0435 \u0437\u0430\u043D\u0430\u0432\u0435\u0441\u0438 \u0442\u0440\u0435\u0449\u0438\u043D, \u043E\u043A\u043D\u043E \u0421\u043D\u0435\u043B\u043B\u0438\u0443\u0441\u0430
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
`;var td=`// \u0432\u0441\u0451, \u0447\u0442\u043E \u0434\u0430\u043B\u044C\u0448\u0435 \u043B\u044C\u0434\u0430: \u043D\u0435\u0431\u043E \u043D\u0430\u0434 \u0432\u043E\u0434\u043E\u0439, \u0442\u043E\u043B\u0449\u0430 \u043F\u043E\u0434 \u0432\u043E\u0434\u043E\u0439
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
`;var ed=`// \u0433\u043B\u0430\u0434\u044C \u0432 \u043F\u0440\u043E\u0440\u0443\u0431\u0438: \u043B\u043E\u043C\u0430\u043D\u043E\u0435 \u043E\u0442\u0440\u0430\u0436\u0435\u043D\u0438\u0435 \u043D\u0435\u0431\u0430 \u0438 \u043B\u0435\u0434\u044F\u043D\u043E\u0439 \u0441\u0442\u0435\u043D\u044B, \u043F\u043E\u0434 \u043D\u0438\u043C \u0441\u0432\u0435\u0442 \u0443\u0445\u043E\u0434\u0438\u0442 \u0432 \u0433\u043B\u0443\u0431\u0438\u043D\u0443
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
`;var nd=`// \u0441\u0432\u0435\u0442 \u0438\u0437 \u043F\u0440\u043E\u0440\u0443\u0431\u0438: \u0432\u043B\u043E\u0436\u0435\u043D\u043D\u044B\u0435 \u043A\u043E\u043D\u0443\u0441\u044B, \u0433\u0430\u0441\u043D\u0443\u0442 \u0441 \u0433\u043B\u0443\u0431\u0438\u043D\u043E\u0439
in vec3 vP,vRo,vW,vN; in vec2 vU; out vec4 cvet; uniform float uFz;
void main(){
  vec3 v=vW-cameraPosition; float L=length(v); v/=L; float a=vU.x*6.2832;
  float s=.5+.5*sin(a*5.+uFz*3.+sin(a*3.-uT*.23+uFz)*1.7+uT*.11); s*=.55+.45*sin(a*11.-uT*.31+uFz*5.);
  s=smoothstep(.0,1.,s);
  float f=pow(abs(dot(normalize(vN),v)),1.4)*exp(vW.y*.30)*smoothstep(.2,1.6,L)*exp(-L*.10)*smoothstep(0.,.16,vU.y);
  cvet=vec4(vec3(.26,.60,.60)*s*f*uSvet*mix(.30,.03,uNoch),1.);
}
`;var Ic=`out vec3 vP,vRo,vW,vN; out vec2 vU; in vec2 aU; uniform float uT,uIzg,uMah;
void main(){
  vec3 p=position,n=normal; float u=aU.x, k=u*u*.17+.012, f=u*4.6-uT*2.7;
  float dz=k*sin(f), sl=(k*4.6*cos(f)+.34*u*sin(f))/1.7;
  p.z+=dz*1.0; p.y+=.014*sin(u*3.2-uT*1.3); n=normalize(vec3(n.x-n.z*sl,n.y,n.z));
  float b=uIzg*(u-.38); float c=cos(b),s=sin(b); p.xz=mat2(c,s,-s,c)*p.xz; n.xz=mat2(c,s,-s,c)*n.xz;
  vec2 q=aU; vec2 o=vec2(.345,.60); vec2 e=(vec2(q.x,1.-q.y)-o)*vec2(3.,1.); float m=smoothstep(.62,.12,length(e-vec2(.12,.12))); float w=uMah*m; e=mat2(cos(w),sin(w),-sin(w),cos(w))*e; e=e/vec2(3.,1.)+o; vU=vec2(e.x,1.-e.y);
  vP=p; vec4 h=modelMatrix*vec4(p,1.); vW=h.xyz; vRo=vec3(0.); vN=normalize(mat3(modelMatrix)*n); gl_Position=projectionMatrix*viewMatrix*h;
}
`;var Lc=`in vec3 vP,vRo,vW,vN; in vec2 vU; out vec4 cvet; uniform sampler2D tNerpa; uniform float uKarta;
void main(){
  vec4 t=texture(tNerpa,vU); float a=uKarta>.5?t.a:1.; if(a<.01)discard;
  vec3 c=lin(t.rgb), n=normalize(vN), v=normalize(vW-cameraPosition); if(dot(n,v)>0.)n.z=-n.z;
  if(uKarta>.5)n=normalize(vec3(0.,.35,.9));
  vec2 k=vW.xz*.55+vec2(uT*.035,-uT*.025); float ka=textureLod(tLed,k,3.).r*textureLod(tLed,k.yx*1.3-uT*.03,3.).r;
  float top=saturate(n.y*.6+.45); vec3 Lp=normalize(vec3(uProrub.x,-.4,uProrub.y)-vW);
  float ko=pow(1.-saturate(abs(dot(n,v))),2.6)*saturate(dot(n,Lp)*.6+.55)*smoothstep(-.25,.55,n.y);
  vec3 L=vec3(.42,.78,.80)*(.16+1.75*top*top)+vec3(.55,1.,1.)*ka*9.*saturate(n.y+.15)+vec3(.35,.95,.95)*max(dot(n,Lp),0.)*.7;
  c=c*L*svetNaGlubine(vW.y*.5)*1.25+vec3(.16,.55,.56)*ko*.55*uSvet; c+=lin(t.rgb)*fonar(vW)*.6;
  cvet=vec4(vyvod(voda(c,vW)),a);
}
`;var Dc=`out vec3 vP,vRo,vW,vN; out vec2 vU; in vec2 aU; uniform sampler2D tGl; uniform float uRel; uniform vec4 uFo;
void main(){ vU=aU; float g=textureLod(tGl,aU,0.).r; vec2 e=vec2(.012,0.); float gx=textureLod(tGl,aU+e,0.).r-textureLod(tGl,aU-e,0.).r, gy=textureLod(tGl,aU+e.yx,0.).r-textureLod(tGl,aU-e.yx,0.).r;
  vec3 p=position+normal*(g-.5)*uRel; float hy=smoothstep(.12,1.,aU.y); p.y*=1.+uFo.x*hy*sin(aU.x*uFo.w+uFo.z); p.x=p.x*(1.+uFo.y*hy)+uFo.x*.35*hy*hy; vP=p; vec3 n=normalize(normal*.35-vec3(gx*3.,gy*3.,0.)*step(.5,abs(normal.z))-vec3(gx*3.,0.,-gy*3.)*step(.5,abs(normal.y)));
  vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; vRo=vec3(0.); vN=normalize(mat3(modelMatrix)*n); gl_Position=projectionMatrix*viewMatrix*w; }
`;var Nc=`in vec3 vP,vRo,vW,vN; in vec2 vU; out vec4 cvet; uniform sampler2D tF; uniform float uDno; uniform vec3 uOtt;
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
`;var id=`in vec3 vP,vRo,vW,vN; in vec2 vU; out vec4 cvet; uniform sampler2D tF; uniform float uTeplo,uBez;
void main(){ vec4 t=texture(tF,vU); t.a*=max(uBez,smoothstep(2.2,4.4,abs(vW.z-cameraPosition.z))); if(t.a<.01)discard; vec3 c=lin(t.rgb)*mix(.6,1.25,uTeplo); float L=length(vW-cameraPosition);
  float f=1.-exp(-L*.004); c=mix(c,nebo(normalize(vec3(vW.x-cameraPosition.x,.3,vW.z-cameraPosition.z)),4.),f); cvet=vec4(vyvod(c),t.a); }
`;var sd={x:[.0404,.0535,.0667,.0798,.093,.1061,.1193,.1324,.1456,.1587,.1719,.185,.1982,.2113,.2245,.2376,.2508,.2639,.2771,.2902,.3033,.3165,.3296,.3428,.3559,.3691,.3822,.3954,.4085,.4217,.4348,.448,.4611,.4743,.4874,.5006,.5137,.5269,.54,.5532,.5663,.5795,.5926,.6058,.6189,.6321,.6452,.6584,.6715,.6847,.6978,.711,.7241,.7373,.7504,.7636,.7767,.7899,.803,.8162,.8293,.8425,.8556,.8688,.8819,.8951,.9082,.9214,.9345,.9477,.9608,.974],t:[.3962,.3674,.3425,.3133,.2645,.2239,.1946,.1741,.1598,.1503,.1448,.1429,.1453,.1502,.1577,.1666,.1768,.1836,.1848,.1811,.1748,.1667,.1584,.1508,.144,.1381,.1323,.1284,.1269,.1256,.126,.1273,.1298,.1336,.1394,.1458,.1542,.1624,.1735,.1853,.1974,.2105,.2245,.2396,.2542,.269,.2833,.2971,.3105,.323,.3368,.3511,.3675,.3823,.395,.4043,.4074,.4039,.4005,.397,.3863,.3701,.3514,.3357,.3248,.3182,.3158,.3175,.3348,.4567,.5279,.5876],b:[.4618,.492,.5151,.5329,.5493,.5683,.5893,.6103,.6347,.661,.6876,.7156,.7414,.7646,.7863,.8055,.8232,.8397,.8538,.8651,.8749,.8846,.8941,.9017,.9081,.9138,.9187,.9227,.9255,.9267,.9285,.9285,.9274,.9248,.922,.9181,.9127,.9062,.8979,.8905,.8821,.8708,.8587,.8462,.8327,.8171,.8003,.7819,.7621,.7411,.7201,.6986,.6771,.6561,.6354,.6173,.6046,.5951,.5907,.594,.6037,.6145,.6243,.6329,.6398,.6459,.651,.6542,.6552,.6522,.6417,.6193]};var kc={};bd(kc,{H:()=>Ds,PX:()=>Qi,PZ:()=>ji,YV:()=>ld,geo:()=>gi,kartaTreshchin:()=>zc,kletki:()=>qo,kontur:()=>Ln,konus:()=>Oc,led:()=>Fc,setka:()=>Ns,telo:()=>Bc});var Ds=.9,ld=-.085,Qi=0,ji=-3.4,rd=7,mn=()=>(rd=rd*16807%2147483647)/2147483647,Pi=(i,t,e)=>{let n=Math.sin(i*127.1+t*311.7+e*74.7)*43758.5453;return n-Math.floor(n)},cd=(i,t)=>.17+.13*Math.sin(i*3.1+1.3)*Math.cos(t*2.7+.4)+.05*Math.sin(i*8.3+t*6.1),hd=(i,t)=>.13+.07*Math.sin(i*2.3+.7)*Math.cos(t*2.9)+.03*Math.sin(i*7+t*5),$i=[[.13,.06]];for(let i=0;i<5;i++){let t=i/5*6.283+.3+mn()*.45,e=.52+mn()*.16;$i.push([Math.cos(t)*e,Math.sin(t)*e])}for(let i=0;i<9;i++){let t=i/9*6.283+mn()*.38,e=1+mn()*.2;$i.push([Math.cos(t)*e,Math.sin(t)*e])}var ad=$i.length;for(let i=0;i<15;i++){let t=i/15*6.283+mn()*.2,e=1.55+mn()*.22;$i.push([Math.cos(t)*e,Math.sin(t)*e])}function $v(i){let t=[[-4,-4],[4,-4],[4,4],[-4,4]].map(n=>({p:n,l:-1})),e=$i[i];return $i.forEach((n,s)=>{if(s===i)return;let r=n[0]-e[0],a=n[1]-e[1],o=r*(n[0]+e[0])/2+a*(n[1]+e[1])/2,l=h=>h[0]*r+h[1]*a-o,c=[];t.forEach((h,d)=>{let u=t[(d+1)%t.length],f=l(h.p),m=l(u.p),M=()=>{let g=f/(f-m);return[h.p[0]+(u.p[0]-h.p[0])*g,h.p[1]+(u.p[1]-h.p[1])*g]};f<=0?(c.push(h),m>0&&c.push({p:M(),l:s})):m<=0&&c.push({p:M(),l:h.l})}),t=c}),t}function Qv(i,t,e,n){let s=e>n;s&&([i,t]=[t,i]);let r=Math.min(e,n),a=Math.max(e,n),o=Math.hypot(t[0]-i[0],t[1]-i[1]),l=Math.max(2,Math.round(o/.075)),c=-(t[1]-i[1])/o,h=(t[0]-i[0])/o,d=[];for(let u=0;u<=l;u++){let f=u/l,m=Math.min(1,Math.min(f,1-f)*5),M=((Pi(r,a,Math.floor(f*3.99))-.5)*.1+(Pi(r,a,u+9)-.5)*.055)*Math.min(o,.8)*m;d.push([i[0]+(t[0]-i[0])*f+c*M,i[1]+(t[1]-i[1])*f+h*M])}return s?d.reverse():d}var qo=[],Xo=[];for(let i=0;i<ad;i++){let t=$v(i),e=[];t.forEach((n,s)=>{let r=t[(s+1)%t.length],a=Qv(n.p,r.p,i,n.l);n.l>=ad&&Xo.push(a),e.push(...a.slice(0,-1))}),qo.push({c:$i[i],pts:e})}var Ln=[];{let i=Xo.shift(),t=i[0];for(;;){Ln.push(...i.slice(0,-1));let e=i[i.length-1];if(Math.hypot(e[0]-t[0],e[1]-t[1])<1e-4)break;let n=Xo.findIndex(s=>Math.hypot(s[0][0]-e[0],s[0][1]-e[1])<1e-4);if(n<0)break;i=Xo.splice(n,1)[0]}}var gi=(i,t,e,n)=>{let s=new dn;return s.setAttribute("position",new Qe(new Float32Array(i),3)),s.setAttribute("normal",new Qe(new Float32Array(t),3)),s.setAttribute("aU",new Qe(new Float32Array(e),2)),s.setIndex(n),s};function Uc(i,t,e,n){let s=new gr(i),r=s.attributes.position,a=[],o=[],l=[],c=[];for(let d=0;d<r.count;d++)a.push(Qi+r.getX(d),t,ji-r.getY(d)),o.push(0,e?1:-1,0),l.push(n?r.getX(d)*.8:0,n?.06+.05*Math.sin(r.getY(d)*9):0);let h=s.index.array;for(let d=0;d<h.length;d+=3)e?c.push(h[d],h[d+1],h[d+2]):c.push(h[d],h[d+2],h[d+1]);return gi(a,o,l,c)}function od(i,t,e,n,s=()=>0,r=0){let a=i.length,o=[],l=[],c=[],h=[],d=r;for(let f=0;f<=a;f++){let m=i[f%a],M=i[(f+1)%a],g=i[(f-1+a)%a],p=M[1]-g[1],S=-(M[0]-g[0]),E=Math.hypot(p,S)||1;p/=E,S/=E;for(let b=0;b<=t;b++){let P=b/t,A=-(Ds-s(m[0],m[1]))*(b===0?0:b===1?.025:P),v=f%a,T=b===0||b===t?0:((Pi(v,b,1)-.5)*.55+(Pi(v>>1,b>>1,2)-.5)*.9+(Pi(v>>2,b>>2,3)-.3)*1.1)*e;T=n?-Math.abs(T)*.6:T,b===1&&(T=n?-.018:.02+.02*Pi(v,1,5)),o.push(Qi+m[0]+p*T,A,ji-m[1]-S*T);let z=n?1:-1;l.push(p*z,0,-S*z),c.push(d,1+A/Ds)}d+=Math.hypot(M[0]-m[0],M[1]-m[1])}let u=t+1;for(let f=0;f<a;f++)for(let m=0;m<t;m++){let M=f*u+m,g=M+u;h.push(M,M+1,g,g,M+1,g+1)}return gi(o,l,c,h)}function jv(i,t){let e=i.length,n=[0,.45,.8,.92,1],s=[.7,.72,.8,.915,1],r=[],a=[],o=[],l=[];n.forEach((c,h)=>i.forEach(d=>{r.push(Qi+t[0]+(d[0]-t[0])*c,0,ji-t[1]-(d[1]-t[1])*c),a.push(0,1,0),o.push(0,s[h])}));for(let c=0;c<n.length-1;c++)for(let h=0;h<e;h++){let d=c*e+h,u=c*e+(h+1)%e;l.push(d,d+e,u,u,d+e,u+e)}return gi(r,a,o,l)}function tx(i,t){let e=i.length,n=[0,.4,.75,1],s=[],r=[],a=[],o=[];n.forEach((l,c)=>i.forEach((h,d)=>{let u=t[0]+(h[0]-t[0])*l,f=t[1]+(h[1]-t[1])*l;s.push(Qi+u,-Ds+cd(u,f)-(l<1?.05*Pi(c?d>>2:0,c,8):0),ji-f),r.push(0,-1,0),a.push((u-t[0])*.9,.5+(f-t[1])*.42)}));for(let l=0;l<3;l++)for(let c=0;c<e;c++){let h=l*e+c,d=l*e+(c+1)%e;o.push(h,h+e,d,d,h+e,d+e)}return gi(s,r,a,o)}var ud=Ln.map(i=>{let t=Math.hypot(i[0],i[1]),e=Math.atan2(i[1],i[0]),n=.42+.1*Math.sin(5*e+1)+.05*Math.sin(11*e);return[i[0]*(1+n/t),i[1]*(1+n/t)]});function ex(){let i=Ln.length,t=6,e=[],n=[],s=[],r=[],a=0;for(let o=0;o<=i;o++){let l=Ln[o%i],c=Ln[(o+1)%i],h=ud[o%i],d=hd(l[0],l[1]);for(let u=0;u<=t;u++){let f=u/t;e.push(Qi+l[0]+(h[0]-l[0])*f,-Ds+d*(1-Math.sin(f*Math.PI/2))+.03*(Pi(o%i>>1,u,6)-.5)*Math.sin(f*Math.PI),ji-l[1]-(h[1]-l[1])*f),n.push(0,-1,0),s.push(a,1-f)}a+=Math.hypot(c[0]-l[0],c[1]-l[1])}for(let o=0;o<i;o++)for(let l=0;l<t;l++){let c=o*(t+1)+l,h=c+t+1;r.push(c,h,c+1,h,h+1,c+1)}return gi(e,n,s,r)}var nx=i=>new Wi(i.map(t=>({x:t[0],y:t[1]})));function Fc(){let i=t=>{let e=new Wi([[-75,-34],[75,-34],[75,190],[-75,190]].map(([n,s])=>({x:n,y:s})));return e.holes.push(new Hi([...t].reverse().map(n=>({x:n[0],y:n[1]})))),e};return{kontur:Ln,verh:Uc(i(Ln),0,!0),niz:Uc(i(ud),-Ds,!1),kolco:ex(),stena:od(Ln,18,.075,!1,hd),glad:Uc(nx(Ln),ld,!0),oskolki:qo.map((t,e)=>({c:[Qi+t.c[0],ji-t.c[1]],verh:jv(t.pts,t.c),bok:od(t.pts,12,.13,!0,cd,e*1.37),dno:tx(t.pts,t.c)}))}}function Oc(i,t,e,n=96){let s=[],r=[],a=[],o=[];for(let l=0;l<=n;l++){let c=l/n*6.28318,h=Math.cos(c),d=Math.sin(c);for(let u=0;u<=8;u++){let f=u/8,m=i+(t-i)*f;s.push(h*m+f*.9,-f*e,d*m),r.push(h,0,d),a.push(l/n,f)}}for(let l=0;l<n;l++)for(let c=0;c<8;c++){let h=l*9+c;o.push(h,h+1,h+9,h+9,h+1,h+10)}return gi(s,r,a,o)}function Ns(i,t,e,n,s){let r=[],a=[],o=[],l=[];for(let c=0;c<=n;c++)for(let h=0;h<=e;h++){let d=h/e,u=c/n;s?r.push((d-.5)*i,0,(.5-u)*t):r.push((d-.5)*i,u*t,0),a.push(...s?[0,1,0]:[0,0,1]),o.push(d,u)}for(let c=0;c<n;c++)for(let h=0;h<e;h++){let d=c*(e+1)+h,u=d+e+1;l.push(d,d+1,u,u,d+1,u+1)}return gi(r,a,o,l)}function Bc(i,t=1.7){let e=i.x.length,n=28,s=[],r=[],a=[],o=[],l=t/3;for(let c=0;c<e;c++){let h=(i.t[c]+i.b[c])/2,d=(i.b[c]-i.t[c])/2,u=i.x[c],f=Math.min(1,c/5),m=u>.74?Math.max(.22,.86-(u-.74)*5):.86;for(let M=0;M<=n;M++){let g=M/n*6.28318,p=Math.sin(g),S=Math.cos(g),E=h-p*d*.975;s.push((u-.5)*t,(.5-E)*l,S*d*m*l*(c===0?.3:1)),r.push(-(1-f)*.9,p,S*m+.001),a.push(u,1-E)}}for(let c=0;c<e-1;c++)for(let h=0;h<n;h++){let d=c*(n+1)+h,u=d+n+1;o.push(d,u,d+1,u,u+1,d+1)}return gi(s,r,a,o)}function zc(i,t){let e=document.createElement("canvas");e.width=e.height=i;let n=e.getContext("2d"),s=i/t,r=c=>i/2+c[0]*s,a=c=>i/2-c[1]*s;n.fillStyle="#000",n.fillRect(0,0,i,i),n.lineJoin=n.lineCap="round";let o=(c,h,d)=>{n.lineWidth=h,n.strokeStyle=`rgba(255,255,255,${d})`,n.beginPath(),c.forEach((u,f)=>f?n.lineTo(r(u),a(u)):n.moveTo(r(u),a(u))),n.stroke()};for(let c of qo){let h=[...c.pts,c.pts[0]];o(h,i/60,.1),o(h,i/170,.28),o(h,i/420,1)}let l=(c,h,d,u,f)=>{let m=[c],M=c,g=Math.round(d/.07);for(let S=0;S<g;S++)h+=(mn()-.5)*.42,M=[M[0]+Math.cos(h)*.07,M[1]+Math.sin(h)*.07],m.push(M),f<2&&mn()<.13&&l(M,h+(mn()<.5?-1:1)*(.45+mn()*.5),d*(.3+mn()*.35),u*.6,f+1);n.fillStyle="rgba(255,255,255,.12)",n.beginPath(),m.forEach((S,E)=>E?n.lineTo(r(S),a(S)):n.moveTo(r(S),a(S)));let p=.1+mn()*.16;[...m].reverse().forEach((S,E)=>{let b=Math.sin(E/m.length*3.14)*p;n.lineTo(r([S[0]+b,0]),a([0,S[1]+b]))}),n.fill(),m.forEach((S,E)=>{E&&o([m[E-1],S],Math.max(.8,u*(1-E/m.length*.8)),.95-.45*E/m.length)})};for(let c=0;c<17;c++){let h=Ln[Math.floor(c/17*Ln.length)],d=Math.atan2(h[1],h[0]);l(h,d+(mn()-.5)*.5,.7+mn()*1.5,i/250,0)}return e}var dd="rDl/9rLcYh5H9A/aKqE6hPJx5KEpuhPvv2XgNKwe+i2i8jkLqPecMUqnfFfuFMCo2k4SdkTTNhKe9mKTHe2adAbkZCVQC6nnnGaJs/xr4E8Trz8DZt5WPIonnILVQ453YcV/3VMfbuS8GswyktY4gBjF4rSYYOFtUoUy371YMNWLvJnQc8WCVSe9PxpckQvGl1uM9cZ6mRrT+ApSxA+n2QNHmCyzyH8PXYr8ZwJ06VmbP2woB70dp+ol0EkMgLVFWxcz7hw8+hLM5Hel0DS1du4tth5JMOyxW3k+tG/jWCjtrhP7Y0Pwld0nQL6jTa4N+Yum7FP7i0DAArJupuYa+HzKS6WJuZdtM5EE7lEh5EMY1WzMiKULcSvNoeodlT25iGvNeJIENalPsnbkH9EswmUcM82AaC3bd5Vc/YspZ6LiDGvXXgJJ3K9fR7hwhp5kqIBRBv1h4ka8jwViM/120BhROiLmudRtFtAKVZWD8ER63rhKFqTLEU3tNhZD2b42jrP9K3rpwSF+9yvZEvLMCfg33Zo7tILVGPZN2IisDF/zldylWkiGLPp+ofQ0YAiXrFUCkuc6tYdloc+6cZgEUSBBmhSrOFqcDMqijjxdLEy4ixa/WRAnmGs5fb4kyECjK70HgcYY65tZOMkbuXPixib9Z9h2Xe8i4AcshPRbxvBi04NSxPWK30JoHXbDrJR44iVt7XvP8VWu3qMQcFTbfedLcP0pZrIHwZBoStioQBOHOJ29KgqZSMJ7r0wSJ6p7Crsx2mwIKXWt6FX9B9sbxlqgR6suk0PBAipc7Jj3A5BkGbA6lNF2P+Ai6gOIKFfubNMZRIP3sG44+l/T6Io44Jxz8xySpk7QFDO6iEpo7z0C/MsN4WkcefyKy0c0sie+N9Wf5E0R9alQfbOb93fOk7JR7KTHVhrdkg6kPppnykooWK5F6GG1+n+W1iKjLn+qjWY2hVCy6qA3aLUXgGbSUO6FC1y+iDFjDMcuXD0YvQYufQ5iNdd6LVPLJHUDuhn8jMwCgDLGID5lAUZv6MBU0iG23ZokyApa0yDmld2mFHWaIMl6Jeuf2Y78cNKs42ZK+pi95YwDoLzrhbbz2lR9qRPtZdScEIrlob/2rg2UFPVJdhBc+X9CkLtMdwZYPv22Rmj4QrBuFj64H0cOlSp/pdI6biWvSP1eFjlmSZEv50BvN7lR83JNyilXgjZf33Izn+a/PKtm3hn2L6zxySqJCtgwogLbVcmBXqTteVTyxx5fEfBSeM4hcpvhCasezl7A3qIfiSvesAt16xrVjETIsVoYitcDLsFxpF+HHm2d5V99v+eElSnzBuQ1jNq2AUGMs9uHxA3gk0Gz0IH7bKQFk016/gmnPWKR0UiYuSb+BIAp8m1QnPGGPQffw0G3Ts8cqk8UXjm8oU9zwBJiLp9s504snjymYS7wE1Asvj1+8SkVtlzOb8Eb+jKqCFRzoGXcl7w3y3gVsNBVmRLrggE2kvEndM/+ah2I0CapRcr+GtB5BWf4HryFx3hjktwRV7DSjD/pL5fkVbWFavDB4BU/xU4MqiPgRmIh/ns1Zaf6d7tE2Z2zD0narz/5a95+UZM5puvIf1blSQGj6R9HneYzaZ/GEYJLAXwm1hY7gCyv9CGOavxXkrrmjatN2sgmVtxoFYNYM4957gxbmAaQILQQwFogRJEMrm75Nc2vcsGGCPh1JmCx0vSgQ+lenstLkl194zvSfA01bwkuuRmImxCwLcn1BOjDJpw0d+O6Nl/kcvOH1LUq2ziXG4pXCvUmYM1LptXvkTYVbMeOuAT7bBDUuQGkHMCe9sZD3XVc9TzlTI6hO2+lUdVktswWUPDHoCxKC2ub/HbKYLfeQGuW4DezGjtSCHHBWaodMFF3Jt6hM1Bz70djJ1KDpe+VA75rfc8JXOC6HocTQ/eLK6iCQQSLrd47GVtGEOkofMWlFVF4jdv8gK4jRN3+hNTurIxBw/Eil8qI5LDQFWQjT84rqRz5tiN8Rvpo5qYBWHDbG2PS+1jCeuervYGhUQb7MdS78gJmLJbO7XmYBWdAE8BbCmiDsl0QMXEFlDrWe7A+65FUNWWL1hGXxyp915c99cCbeDUZnyiLCNgx8W+zkV2BRSScwBJJYg67MVPJo3A02Z3pGD7+p9RB+FvqvQz8hWMN4cSi7DGvWzq0TB/FqwlRKLfha89S9kJnlhXQPSPsDK1t6li06KI9h9mtJ+WS+R95Ss+7bSSSvH+rKmyfVxfYmUF6A0xwzAaN3XD+XjF1kO4OS5MBuHKnH8VLieNoxJjfOcmJedMk+m0Y73gLRVe5qC6TBoVO3QtRHY1I4zPFqm0ktP4fnOaA8hmiDYjpstNghKvxP9Yv4X7+YK4Bo0ocdlMWMGUNj1fFR5RcwoLSAmTc9lrE7DJn8cTWAbR+H0zn0FaJxWE/KE9lvULKIkkVPMoteWIYmFYJtTYlefUyhs/9puLDOrHhAaY21R6aMu+LE3Q5phR7s5w6c/mWYPSPOAykLd8QuqfSlS/ad5tn36L7Hr/lrYfLQOma179Z2rdgBI1N9ptwKYHzc7X9aq9CxE61I9aWRtEPh1ghP8oIt3fwZX5FkHL5CHvtVgL3vIAJcVebC0z5JGODEW0+kwwpoj67IwlT0UPAWRIuThXZexye8YFd/CBV4y3BreFuLVWVwBix68giWTirG7SQOiNPx5NB24E3br3dqU34GbDncPOB0nSrheUPmeqI3KSQXSvkZsxAAb+NdaXwZhCdge3OHkfTOQFPndeHw0dw4mKq8jLosybH7RuVBTDDj9NUg0UQVy7qHTa4ZiKuPG3HBOuxlQ4wrm/eN7YKRZHSThY8qGH7cYiq9m4R51/+LMcT0ogaawFfoFK1flnrciFlM6TD37OZYsiV/kt3zQxV9jiDSNFUhuqaGWT3J9h5NP7Ai94FoCPhXTC+QyiaCoWeQnZWpcON/ncO4TjOnUS05QH+I40X10dvE4DZL/GUtyV0whr+crwlRc2DTZ+6WwGzVmsrfLhSlhN51YqydM5Tu+4G2jzjTS/UQ6VoHfsPf8mSc01qO371K1WxA6NegEjXmGOnPQWR9FunB+JuGuiBohzpw0TZNcnyrQdO3RzxOiFpkbglfha+kyHzxo1Tqi1aPtSx7sIFrZfT7EO/HeIUrAjqK93HZBXYMr+POcmUKtE7kBL2aYIaQmWc6zZop4DirTT6Ypzwbq1egwMxdd6/9R2aDSyfXuYcOWSNczPFa/pAjFJ5mkuwfmrvElf5SGbzda9ZoQey5ZDCIlrIkwNZxBFNhAzJUwg150642JdHB4lh6HhT0EKHxKkQzPegToYmXtO6Dvgi5z6bJrR0pRfDCUzXMYjOKFZ0Mvd/FLj7Q5hy0KThP7Lde8MXo2DyGm+3ozm+kfgLcFH0gSRYBuavzJsXaqY1hb4Azk/chyzhfJq7H+9lRv2d2gCo1klwMNgd9CtcGXSPIJpG+HMnO8TkUB/XEWomteArnEa12pQ+E3U37t9Iym5UkPxkDsVBs1o25W6pFLl7GEu7YY4m6ayGYbOK670y/WLOLokN0o6qezH7gkXnoT18YQDUaC98X/K3VIEhkQrbqB16NZ/xbQP/hBCPU9yTNstv8j0PxZtSCMk7DkiZ1lADt+NZsedIZBWXxq9eyYsV0YnurBj8waIo0QKpwmP0KUHkwq9KIpDWqUrOKcM/BemnJ4Wh3nlmHvB6ottpfRSphnEbnjV9AsrwWAtyLAVU/7EjOHSPSAnchENr/zNMnbV1XAftf8xWMhtp6KN29YRgTuIVWC//QLrWTCT6uCjH5Tz0S8do/7gtoT/ckvKp2G5JlstW4rtxVR2Y44sR138Vz5QvaReZ6nXBlDwKVyCyyA2WwrHTBqaGMJdvAFlCj2MipNUOkiNQieVqJb1DgTQZv90NpiA0oPbKri1YvGrvOlD5ptq5Owaw4F3ztdWfbDTtdkFngk/KElzjxoqt0vYKunotXd6rc9MXtHwOzGGc73s++meE7BQ+ZAd7zyKlA4y7H4JGX/eFTCcRey+JRP0bitcp9RyZcfeqHD/vFHgxmlLqjMJB9Ag4XJ37UuEgtwRdjSu4S8+SeLrqS/mURuBf6XEKziKgbdamj8BQ3wJdu6FTBKjjNttFab9+KqRM323LPgBsHp6CvO1FijFtkOlMrBvIdQCpW9sxjxqrNHTLKKw4wo/iMxPEOftpG8eXf+Y5asmHWLklkQXsVNhlwR+sFfuYtOhMZs0oEtipCcQ4dtZjnvBA4ycPpVfYaQu3hQ+ZTP1nVLPwflkKnedyPCPPD63rRHQLzHy0NJ6JCPiROIFg03ww2Q2nk2G+efNZoyf2CVIwgr1p/8ZAg8DkUPZc3HwXogCKSCTeuUQpqvS3T3otkxT/oWDzTuIetkJ5Vua3KkYWWoz/O3XpSiI92hKDu5DgzhGZToxzBe8kOp0d0C+35T++1GqsjWTNhFgHZ5v511/CPNkumRFyXszrE9WgBcTznK7DIlSwAtSGtpZnzEKqeF2u7hsv1rKZYX2wcEGOYyV19DAb6QU07hTVkeIcQbUjd6kZiEWu1YUtp2omSGeNc98IaoHP8i2fYBj9T+grD/ojOnHIo109Fs35AMPrpwfNlliEoMhSlmyxSjfCg1oAieZNaerFJPwAP5TEgv/RPB5TNddHF49vweM0fASxbJtNvo7jRQ71345KMZVSF3/7Sa0M4kRy/78lnvl3Kajxyp0yz7gGe2KiUbnwGFSxEKTssov4nrk6WQtIqMiNO9wbhNkDZLKHdiVnuOZs1C5bvDfYbyS3ETp/Dc9eF9tqEUZh+BOUVu83j+B4Yzfkli9gfcslWw147cyX93Ee71XB7GEwoPgh0VC/pA+EIK3hnWkaivdQlNeoW+VEhrmYO+qwgCByQK/RG8EMJcmLB3K92EMAb8HhLKgcgyrWY6Iuc8tEtnpVN5kG2jv8WslAiwvtyqQyxGXyKI7GMPMIT82OLMDZpeUqhkturPpIo9FL9xad86tLkGZF3Fa0QQ+8hgeqINQQ4cVs8Ioqep8G9HNPJ3paAoIXRnQFrmmje+MddFkETYRjCfeg210wfu0fZJAqWoc10w//vXYElOjNSvSWafuOSaeDGkSvY85JvjKq17Y937HontG361MZ2SpfqMXsmv8zy7Z0ORLGmQ+6PKt45rvcH3ybOxij8jVofSRbNg54L2DqKbpX3xnuIY5hF4b/DZJrQi5fhDeTy0KJ9TcOQGqtFEqWIOxTjOZxXN0Ey0cOa0/ntm/RXom/F56v4M+7oNnDAHH/nwiUbqvU7EVonlbSGfnICdsh/3e8AJe2ft+PJtToXsKAsCRC0SiG/5UzsZ/IBFcj7Ecr2lH8AIdG8VQWlkKMNM16wjlTfQC6zSAyvn1PjKhwSaUSWuhrTs0WVbxwiD4A1Wn1Cp+0SWwhYvGFL/iNrn7GCa13PcdkIQ==";var Us=i=>document.querySelector(i),Ye=Us("#tel"),ix="+7 (___) ___-__-__",Gc=[4,5,6,9,10,11,13,14,16,17],ke="",pd=i=>i>=10?18:Gc[i],si=i=>{let t=[...ix];if([...ke].forEach((e,n)=>t[Gc[n]]=e),Ye.value=t.join(""),document.activeElement===Ye){let e=pd(i??ke.length);Ye.setSelectionRange(e,e)}Ye.removeAttribute("aria-invalid")},Vc=i=>{let t=i.replace(/\D/g,"");return(/^\s*\+\s*7/.test(i)||t.length>10&&/^[78]/.test(t))&&(t=t.slice(1)),t.slice(0,10)},fd=i=>Gc.filter(t=>t<i).length;Ye.addEventListener("beforeinput",i=>{let t=Math.min(fd(Ye.selectionStart),ke.length),e=Math.min(fd(Ye.selectionEnd),ke.length),n=i.data??(i.dataTransfer&&i.dataTransfer.getData("text"))??"";if(i.cancelable){if(i.inputType.startsWith("delete"))return i.preventDefault(),t!==e?(ke=ke.slice(0,t)+ke.slice(e),si(t)):i.inputType.includes("Forward")?(ke=ke.slice(0,t)+ke.slice(t+1),si(t)):(ke=ke.slice(0,Math.max(0,t-1))+ke.slice(t),si(Math.max(0,t-1)));if(i.inputType.startsWith("insert")){if(!n&&i.inputType!=="insertText")return;i.preventDefault();let s=n.length>1?Vc(n):n.replace(/\D/g,"");if(!s)return;if(s.length===10)return ke=s,si(10);if(!ke&&s.length===1&&/[78]/.test(s))return si(0);ke=(ke.slice(0,t)+s+ke.slice(e)).slice(0,10),si(Math.min(10,t+s.length))}}});Ye.addEventListener("input",()=>{ke=Vc(Ye.value),si()});Ye.addEventListener("change",()=>{Ye.value.replace(/\D/g,"")!=="7"+ke&&(ke=Vc(Ye.value),si())});Ye.addEventListener("focus",()=>setTimeout(()=>si()));Ye.addEventListener("pointerup",()=>{Ye.selectionStart===Ye.selectionEnd&&Ye.selectionStart>pd(ke.length)&&si()});Us("#imya").addEventListener("input",i=>i.target.removeAttribute("aria-invalid"));Us("#forma").addEventListener("submit",i=>{i.preventDefault();let t=Us("#imya"),e=Us("#otvet"),n=t.value.trim();if(!n)return t.setAttribute("aria-invalid","true"),e.textContent="\u041D\u0430\u043F\u0438\u0448\u0438\u0442\u0435, \u043A\u0430\u043A \u043A \u0432\u0430\u043C \u043E\u0431\u0440\u0430\u0449\u0430\u0442\u044C\u0441\u044F.",t.focus();if(ke.length<10)return Ye.setAttribute("aria-invalid","true"),e.textContent="\u0412 \u043D\u043E\u043C\u0435\u0440\u0435 \u043D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 \u0446\u0438\u0444\u0440.",Ye.focus();e.textContent=`${n}, \u044D\u0442\u043E \u043A\u043E\u043D\u0446\u0435\u043F\u0446\u0438\u044F \u0441\u0430\u0439\u0442\u0430. \u0417\u0430\u044F\u0432\u043A\u0430 \u043D\u0438\u043A\u0443\u0434\u0430 \u043D\u0435 \u0443\u0448\u043B\u0430, \u0438 \u0437\u0432\u043E\u043D\u0438\u0442\u044C \u043D\u0438\u043A\u0442\u043E \u043D\u0435 \u0431\u0443\u0434\u0435\u0442.`;let s=document.createElement("a");s.className="kn",s.href="https://maria177777773.github.io/previews/elkina-sajt-2212/#dialog",s.textContent="\u041E\u0431\u0441\u0443\u0434\u0438\u0442\u044C \u0441\u0432\u043E\u0439 \u0441\u0430\u0439\u0442 \u0441 \u041C\u0430\u0440\u0438\u0435\u0439",e.append(s),Us("#forma").classList.add("ushla"),e.focus({preventScroll:!0})});var md=`precision highp float; precision highp sampler2D;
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
  vec2 d=(e-uLu)*vec2(uEkr.x/uEkr.y,1.); float f=exp(-dot(d,d)*4.5); c*=.82+.55*f; c+=vec3(.03,.10,.11)*f; c+=c*kaust(vec2(uv.x*9.,2.2/(.62-min(uv.y,.5))))*smoothstep(.45,.2,uv.y)*.18;
#endif
#if REZH==4
  float so=sh(vec2(uv.x*7.-uT*.25,uv.y*16.)); c+=vec3(.95,.82,.70)*pow(so,3.)*smoothstep(.42,.16,uv.y)*.16;
#endif
#if REZH!=0
  { vec2 w=(uv-uVsp.xy)*aa; float t=uVsp.z, r=length(w); c+=vec3(.55,.9,.95)*uVsp.w*exp(-pow((r-t*.34)*20.,2.))*exp(-t*2.6)*.6; c*=1.+.55*uVsp.w*exp(-r*r*36.)*exp(-t*1.1)*smoothstep(0.,.2,t); }
#endif
#if REZH==4
  { vec2 a; float z=0.; if(uEkr.x>uEkr.y){ a=(ek-vec2(.20,.78))/vec2(.34,.24); z=max(z,.75*exp(-dot(a*a,a*a))); a=(ek-vec2(.17,.12))/vec2(.27,.20); z=max(z,.9*exp(-dot(a*a,a*a))); a=(ek-vec2(.81,.32))/vec2(.27,.34); z=max(z,exp(-dot(a*a,a*a))); }
    else { a=(ek-vec2(.5,.92))/vec2(1.3,.16); z=.8*exp(-dot(a*a,a*a)); a=(ek-vec2(.5,.24))/vec2(1.4,.40); z=max(z,exp(-dot(a*a,a*a))); }
    c=mix(c,c*vec3(.20,.21,.27)+vec3(.004,.010,.022),uEkr.z*z); }
#else
  vec2 te=(ek-uTen.xy)/uTen.zw; c*=mix(vec3(1.),vec3(.20,.32,.36),uEkr.z*exp(-dot(te*te,te*te)));
#endif
  c*=1.-.50*smoothstep(.84,1.,ek.y);
  cvet=vec4(c+(hs(gl_FragCoord.xy)-.5)/255.,a);
}
`;var gd=`precision highp float; precision highp sampler2D;
in vec2 vU,vE; out vec4 cvet; uniform sampler2D tF; uniform vec3 uTon; uniform vec4 uVoda; uniform float uO,uOts,uYama,uT;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float sh(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
void main(){
  if(uYama>.5){ vec2 q=vU*2.-1.; float an=atan(q.y,q.x), r=length(q);
    float kr=.60+.05*sin(an*5.+1.)+.035*sin(an*11.+2.)+.03*(sh(vec2(an*3.2,4.))-.5)*2.; // \u0440\u0432\u0430\u043D\u044B\u0439 \u043A\u0440\u0430\u0439 \u0432\u043E\u0434\u044B
    float kasha=kr+.10+.16*sh(vec2(cos(an),sin(an))*3.4+7.); // \u043C\u043E\u043A\u0440\u0430\u044F \u043B\u0435\u0434\u044F\u043D\u0430\u044F \u043A\u0430\u0448\u0430 \u043F\u043E \u043A\u0440\u0430\u044E
    float vod=smoothstep(kr+.012,kr-.012,r), m=sh(q*vec2(13.,9.))*.6+sh(q*vec2(31.,22.))*.4;
    float luch=abs(fract(an*1.1141+.25*sh(q*3.))-.5), tr=smoothstep(.030,.0,luch*r)*smoothstep(1.,.62,r)*step(kr,r); // \u0442\u0440\u0435\u0449\u0438\u043D\u044B \u043E\u0442 \u0443\u0434\u0430\u0440\u0430
    vec3 voda=mix(vec3(.015,.10,.14),vec3(.10,.34,.40),pow(.5+.5*sin(r*24.-uT*6.),3.)*(1.-r)*.8+.25*smoothstep(-.4,.7,-q.y)*m);
    vec3 led=mix(vec3(.42,.66,.74),vec3(.90,.97,1.),m); led=mix(led,vec3(.22,.46,.55),smoothstep(kr+.05,kr,r)*.65*step(0.,q.y)); // \u0432\u0435\u0440\u0445\u043D\u044F\u044F \u0441\u0442\u0435\u043D\u043A\u0430 \u0432 \u0442\u0435\u043D\u0438
    float ak=smoothstep(kasha,kasha-.10,r)*(.45+.5*m), a=max(vod,max(ak,tr*.75));
    cvet=vec4(mix(mix(led,vec3(.86,.96,1.),tr),voda,vod),a*uO); return; }
  if(uOts>-9000.&&vE.y>uOts)discard;
  vec4 t=texture(tF,vU); if(t.a<.01)discard; vec3 c=mix(t.rgb*uTon,uVoda.rgb,uVoda.a); float a=t.a*uO; if(uOts>-9000.)a*=smoothstep(uOts,uOts-6.,vE.y); cvet=vec4(c,a); }
`;var vd=`precision highp float;
uniform vec2 uXY,uWH,uEk; uniform float uUg,uFl,uIz,uFz,uRast; out vec2 vU; out vec2 vE;
void main(){ vec2 q=position.xy; vU=uv;
  if(uRast>.5){ float h=q.y+.5; q.x+=(sin(uFz+h*2.2)+.35*sin(uFz*1.7+h*4.))*uIz*h*h*2.4; }
  else { float h=q.x+.5; q.y+=sin(uFz-h*4.6)*uIz*(.12+h*h*1.5); }
  vec2 s=q*uWH; s.x*=uFl; float c=cos(uUg),n=sin(uUg); s=vec2(c*s.x+n*s.y,-n*s.x+c*s.y); // \u0443\u0433\u043E\u043B \u043F\u043E \u0447\u0430\u0441\u043E\u0432\u043E\u0439, y \u0432\u0432\u0435\u0440\u0445
  vec2 e=uXY+vec2(s.x,-s.y); vE=e; gl_Position=vec4(e.x/uEk.x*2.-1.,1.-e.y/uEk.y*2.,0.,1.); }
`;var Tn=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Se=(i,t,e)=>(e=Tn((e-i)/(t-i)),e*e*(3-2*e)),an=(i,t,e)=>i+(t-i)*e,on=(i,t,e,n,s)=>Se(t,e,i)*(1-Se(n,s,i)),{sin:Ne,cos:ts,PI:Yo,min:xd,max:Fs,abs:Hc,pow:Zo}=Math,Os=i=>document.querySelector(i);function _d({T:i,U:t,prosnis:e}){let n=new Bi,s=new ws(-1,1,1,-1,-10,10),r=1,a=1,o=!1,l=1,c=new di(2,2),h=I=>({value:I}),d=(I,H,ot,st,mt)=>{let Dt={tF:ot,tG:st||ot,uG:h(st?1:0),uR:h(new ge(.5,.5,.53,.53)),uC:h(new Bt(.5,.5)),uM:h(new Bt(.5,.5)),uPar:h(new Bt),uO:h(0),uOtk:h(2),uAsp:h(H),uVsp:h(new ge(0,0,9,0)),uLu:h(new Bt(.5,.5)),uGlu:h(0),uT:t.uT,uTen:t.uTen,uEkr:t.uEkr,uVerh:t.uVerh,tShum:t.tShum},At=new fn(c,new sn({glslVersion:mi,vertexShader:"out vec2 e; void main(){e=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`#define REZH ${I}
`+md,uniforms:Dt,transparent:!0,depthTest:!1,depthWrite:!1}));return At.frustumCulled=!1,At.renderOrder=mt,At.visible=!1,n.add(At),{m:At,u:Dt,asp:H,z:1,cx:.5,cy:.5,vt:9}},u={dno:d(1,1.5,i.tDno,i.tDnoG,1),sin:d(0,1.5,i.tDno,null,2),dno2:d(3,1.5,i.tDno2,i.tDno2G,3),yurta:d(2,1.5,i.tYurta,i.tYurtaG,4),poydem:d(4,1.5,i.tPoydem,null,5)};function f(I,H,ot,st,mt,Dt,At){let Gt=r/a,zt=.5,Xt=.5;Gt>I.asp?Xt=.5*I.asp/Gt:zt=.5*Gt/I.asp,zt/=H,Xt/=H;let Vt=I.u.uR.value,Tt=1.06;ot=Tn(ot+mt*.02*At,zt+.005,.995-zt);let Wt=Tn(1-st+Dt*.02*At,Xt+.005,.995-Xt);I.u.uM.value.set(zt*Tt,Xt*Tt),I.u.uC.value.set(ot,Wt),I.u.uPar.value.set(-mt*.016*At,-Dt*.012*At),I.hx=zt,I.hy=Xt,I.px=ot,I.py=Wt,I.shir=r/(2*zt)}let m=(I,H,ot,st=.5)=>{let mt=H-I.u.uPar.value.x*(st-.35),Dt=1-ot-I.u.uPar.value.y*(st-.35);return[((mt-I.px)/(2*I.hx)+.5)*r,(.5-(Dt-I.py)/(2*I.hy))*a]},M=new di(1,1,20,1),g=new di(1,1,1,16),p=(I,H,ot={})=>{let st={tF:I,uXY:h(new Bt),uWH:h(new Bt(1,1)),uUg:h(0),uFl:h(1),uIz:h(0),uFz:h(0),uRast:h(ot.rast?1:0),uO:h(0),uTon:h(new B(1,1,1)),uVoda:h(new ge(0,0,0,0)),uOts:h(-9999),uEk:h(new Bt(r,a)),uSvet:h(0),uYama:h(ot.yama?1:0),uT:t.uT},mt=new fn(ot.rast?g:M,new sn({glslVersion:mi,vertexShader:vd,fragmentShader:gd,uniforms:st,side:We,transparent:!0,depthTest:!1,depthWrite:!1}));return mt.frustumCulled=!1,mt.renderOrder=ot.ro||20,mt.visible=!1,n.add(mt),{m:mt,u:st,asp:H,r:9,svet:0,x:0,y:0,w:0,h:0}},S=(I,H,ot,st,mt,Dt=0,At=1,Gt=0,zt=0)=>{let Xt=I.u,Vt=st/I.asp;I.x=H,I.y=ot,I.w=st,I.h=Vt,I.o=mt,I.m.visible=mt>.01&&H>-st&&H<r+st&&ot>-Vt&&ot<a+Vt,I.m.visible&&(Xt.uXY.value.set(H,ot),Xt.uWH.value.set(st,Vt),Xt.uUg.value=Dt,Xt.uFl.value=At,Xt.uIz.value=Gt,Xt.uFz.value=zt,Xt.uO.value=mt,Xt.uEk.value.set(r,a),Xt.uSvet.value=I.svet)},E={gubka:p(i.zGubka,700/1579,{rast:1,ro:21}),drap:p(i.zDrap,700/1321,{rast:1,ro:22}),klad:p(i.zKlad,700/709,{rast:1,ro:23}),harius:p(i.zHarius,900/433,{ro:24}),sig:p(i.zSig,900/405,{ro:20}),osetr:p(i.zOsetr,900/246,{ro:21}),shiro:p(i.zShiro,800/351,{ro:22}),boko:p(i.zBoko,800/454,{ro:22}),ulitka:p(i.zUlitka,640/386,{ro:22}),golom:p(i.zGolom,800/399,{ro:26}),smotrit:p(i.zSmotrit,900/1106,{ro:28}),spina:p(i.zSpina,900/386,{ro:28})},b=Array.from({length:9},(I,H)=>Object.assign(p(i.zOmul,900/336,{ro:20+H%3}),{i:H,a:H*2.4,d:.5+.5*(H*7%9)/9}));E.omul=b[8],E.omul.d=1;let P=p(i.zOmul,3.2,{yama:1,ro:29}),A=[p(i.zPryzhok,900/1492,{ro:30}),p(i.zOmul,900/336,{ro:30}),p(i.zHarius,900/433,{ro:30})],v=(I,H,ot,st,mt,Dt=1,At=.9,Gt=.95)=>{I.u.uVoda.value.set(H,ot,st,mt),I.u.uTon.value.set(Dt,At,Gt)};v(E.gubka,.03,.32,.36,.16,.82,1,1),v(E.drap,.03,.32,.36,.12,.82,1,1),v(E.klad,.03,.32,.36,.1,.85,1,1),v(E.harius,.03,.32,.38,.24,.75,.98,1),v(E.sig,.04,.42,.52,.32,.72,.98,1),v(E.osetr,.04,.36,.46,.2,.78,.98,1),v(E.shiro,.04,.36,.42,.1,.85,1,1),v(E.boko,.04,.36,.42,.1,.9,1,1),v(E.ulitka,.1,.42,.42,.04,1.35,1.4,1.4),v(E.golom,.02,.2,.36,.08,.85,.98,1.05),v(E.smotrit,.03,.3,.38,.22,.74,.98,1.05),v(E.spina,.02,.22,.28,.1,.86,1,1.02),b.forEach(I=>v(I,.02,.24,.4,.5-.36*I.d,.8,.98,1.05));let T=190,z=new Float32Array(T*3),C=new Float32Array(T*4),G=new dn;G.setAttribute("position",new Qe(z,3)),G.setAttribute("aD",new Qe(C,4));let $=h(1),F=new rr(G,new sn({glslVersion:mi,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uD:$},vertexShader:"in vec4 aD; out vec3 vD; uniform float uD; void main(){vD=aD.yzw;gl_Position=vec4(position.xy,0.,1.);gl_PointSize=aD.x*uD;}",fragmentShader:"precision highp float; in vec3 vD; out vec4 c; void main(){vec2 q=gl_PointCoord*2.-1.;float r=length(q);if(r>1.)discard;if(vD.y<.5){float a=smoothstep(1.,.86,r)*(.10+.75*smoothstep(.62,.95,r))+smoothstep(.34,.1,length(q-vec2(-.35,-.4)))*.9;c=vec4(.80,.97,1.,a*vD.x);}else if(vD.y<1.5)c=vec4(.93,.98,1.,pow(1.-r,1.4)*vD.x);else c=vec4(1.,.62,.22,pow(1.-r,1.6)*vD.x);}"}));F.frustumCulled=!1,F.renderOrder=40,n.add(F);let X=Array.from({length:T},()=>({t:9,zh:0})),Y=0,rt=(I,H,ot,st,mt,Dt,At,Gt=0)=>{let zt=X[Y++%110];Object.assign(zt,{x:I,y:H,vx:ot,vy:st,r:mt,zh:Dt,tip:At,tyag:Gt,t:0})},q=(I,H,ot=10,st=1)=>{for(let mt=0;mt<ot;mt++)rt(I+(Math.random()-.5)*60*st,H+(Math.random()-.5)*30*st,(Math.random()-.5)*30,-60-Math.random()*120,(6+Math.random()*20)*st,1.4+Math.random()*1.4,0,-30)},at=(I,H,ot,st)=>{for(let mt=0;mt<ot;mt++){let Dt=(Math.random()-.5)*2.1;rt(I+Ne(Dt)*40*st,H,Ne(Dt)*260*st*(.5+Math.random()),-ts(Dt)*(240+Math.random()*420)*st,(3+Math.random()*8)*(.6+st*.5),.9+Math.random()*.5,1,1150*st)}},j=(I,H)=>{for(let ot=0;ot<26;ot++)rt(I+(Math.random()-.5)*60,H,(Math.random()-.5)*90,-70-Math.random()*170,3+Math.random()*6,1+Math.random(),2,-20)},lt=Array.from({length:80},(I,H)=>({x:Math.random(),y:Math.random(),d:.25+.75*Math.random(),i:H}));function Nt(I,H,ot){let st=0;for(let Vt=0;Vt<110;Vt++,st++){let Tt=X[Vt];Tt.t+=H;let Wt=Tt.t<Tt.zh?1-Zo(Tt.t/Tt.zh,3):0;Wt&&(Tt.vy+=Tt.tyag*H,Tt.x+=(Tt.vx+(Tt.tip===0?Ne(Tt.t*6+Vt)*24:0))*H,Tt.y+=Tt.vy*H),z[st*3]=Wt?Tt.x/r*2-1:9,z[st*3+1]=Wt?1-Tt.y/a*2:9,C[st*4]=Wt?Tt.r:0,C[st*4+1]=Wt,C[st*4+2]=Tt.tip||0}let mt=Fs(1-Se(.6,1.05,I),Se(8.85,9,I)),Dt=on(I,1.95,2.2,5.9,6.05),At=on(I,4.85,5,5.42,5.6),Gt=Fs(mt,Dt)*(mt>Dt?.8:.45+.4*At),zt=mt>Dt?.05:-.03-.75*At,Xt=mt>Dt?-.1:.006;for(let Vt of lt)Vt.x=(Vt.x+(Xt*Vt.d+.006*Ne(ot*.6+Vt.i))*H+1)%1,Vt.y=(Vt.y+zt*Vt.d*H+2)%1,z[st*3]=Vt.x*2-1,z[st*3+1]=Gt>.01?1-Vt.y*2:9,C[st*4]=mt>Dt?2.5+5*Vt.d*Vt.d:2+4.5*Vt.d*Vt.d,C[st*4+1]=Gt*(.35+.5*Vt.d),C[st*4+2]=1,st++;F.visible=!0,G.attributes.position.needsUpdate=G.attributes.aD.needsUpdate=!0}let ft=null,re=0,it=-9,Pt=0,Ot=0,kt=0;function Ct(I,H,ot){if(ft||kt-it<(ot?.1:1.1))return;H=Fs(H,Ot+(a-Ot)*.1);let st=Tn((H-Ot)/(a-Ot));ft={n:re++%3,x:Tn(I,r*.12,r*.88),y:Tn(H,a*.3,a*.93),t:0,k:a*(o?.13+.24*st:.17+.38*st),z:I>r*.55?-1:1,b:0},it=kt,Pt++,ht(),e()}function Jt(I,H){if(A.forEach(Gt=>{Gt.m.visible=!1}),P.m.visible=!1,!ft)return;ft.t+=I;let ot=.22,st=ft.n?1.15:1.5,mt=(ft.t-ot)/st,Dt=ft.k,At=Se(0,.2,ft.t)*(1-Se(ot+st+.15,ot+st+1,ft.t))*H;if(S(P,ft.x,ft.y,Dt*(ft.n?1.6:1.8),At),mt>0&&!ft.b&&(ft.b=1,at(ft.x,ft.y,26,Dt/300)),mt>.93&&ft.b===1&&(ft.b=2,at(ft.x+ft.z*Dt*.12,ft.y,22,Dt/320)),mt>0&&mt<1){let Gt=A[ft.n],zt=4*mt*(1-mt);if(Gt.svet=0,Gt.u.uOts.value=ft.y+Dt*.02,ft.n){let Xt=Dt*1;S(Gt,ft.x+ft.z*an(-.42,.42,mt)*Dt,ft.y+Xt*.3-Dt*1.05*zt,Xt,H,ft.z*an(-1.15,1.15,mt),-ft.z,.09,kt*26)}else{let Xt=Dt*.74,Vt=Xt/Gt.asp;S(Gt,ft.x+ft.z*an(-.1,.16,mt)*Dt,ft.y+Vt*.55-Vt*1.12*Zo(zt,.8),Xt,H,ft.z*an(-.12,.5,mt),ft.z,.02,kt*9)}}ft.t>ot+st+1&&(ft=null)}let Te={},Lt=Os("#kto"),pe=Os("#privet"),ue=null,ie=0,Ue=0;document.querySelectorAll(".zh").forEach(I=>{let H=I.dataset.k;Te[H]={b:I,v:!1,s:""},I.addEventListener("click",ot=>{document.documentElement.className==="live"&&(ot.stopPropagation(),U(H))})});function ye(I,H,ot,st,mt,Dt,At=0,Gt=0){let zt=Te[I];if(!zt||(Dt=Dt&&H+st*.3>0&&H-st*.3<r&&ot>0&&ot<a,Dt!==zt.v&&(zt.v=Dt,zt.b.classList.toggle("vid",Dt)),zt.x=H,zt.y=ot,zt.w=st,zt.h=mt,!Dt))return;st=Fs(48,st),mt=Fs(48,mt);let Xt=`translate(${(H-st/2).toFixed(1)}px,${(ot-mt/2).toFixed(1)}px)`;if(Xt!==zt.s){zt.s=Xt;let Vt=zt.b.style;Vt.transform=Xt,Vt.width=st.toFixed(0)+"px",Vt.height=mt.toFixed(0)+"px",Vt.setProperty("--tx",(50+At*100).toFixed(0)+"%"),Vt.setProperty("--ty",(50+Gt*100).toFixed(0)+"%")}}let we={pech:[.51,.6,.16,.3],stol:[.3,.7,.22,.2],krovat:[.79,.55,.2,.16],kurtki:[.805,.41,.18,.18]},ve=null,Je=-99,Pe=0,Fe=9,Re=-99,ae=0;function U(I){let H=Te[I],ot=H.b;ot.classList.add("znakom");let st=ot.querySelector("b").textContent,mt=ot.dataset.f||ot.querySelector("span").textContent;if(Lt.innerHTML="<b></b><span></span>",Lt.firstChild.textContent=st,Lt.lastChild.textContent=mt,ue=I,ie=kt,Ue=ae,$t(),Lt.classList.add("vid"),ht(1),we[I])ve=ve===I?null:I,Je=kt,Pe=ae,u.yurta.u.uVsp.value.set(we[I][0],1-we[I][1],0,1),I==="pech"&&j(H.x,H.y);else{let Dt=E[I];if(I==="nerpa")ae<2.62?Fe=0:Re=kt,q(H.x,H.y,18,1.2);else{Dt.r=0,q(H.x,H.y-H.h*.2,12),I==="omul"&&b.forEach(Gt=>Gt.r=0);let At=ae<5?u.dno:u.dno2;At.u.uVsp.value.set((H.x/r-.5)*2*(At.hx||.5)+(At.px||.5),(.5-H.y/a)*2*(At.hy||.5)+(At.py||.5),0,.8)}}e()}function $t(){if(o||!ue)return;let I=Te[ue],H=Lt.offsetWidth,ot=Lt.offsetHeight,st=Tn(I.x-H/2,r*.47,r-H-28),mt=I.y-I.h*.5-ot-22;mt<96&&(mt=I.y+I.h*.5+22),mt=Tn(mt,96,a-ot-24),Lt.style.transform=`translate(${st.toFixed(0)}px,${mt.toFixed(0)}px)`}let xe=[0,10,50,200,500,1e3,1642],be=I=>{let H=0;for(;H<5&&I>xe[H+1];)H++;return-135+45*(H+Tn((I-xe[H])/(xe[H+1]-xe[H])))},_t=Os("#pribor"),Ce=Os("#str"),Yt=_t.querySelector("b"),Kt="";{let I="";for(let H=0;H<=30;H++){let ot=(-135+H*9)*Yo/180,st=H%5===0,mt=st?61:66;I+=`<path d="M${(Ne(ot)*mt).toFixed(1)} ${(-ts(ot)*mt).toFixed(1)}L${(Ne(ot)*71).toFixed(1)} ${(-ts(ot)*71).toFixed(1)}"/>`,st&&(I+=`<text x="${(Ne(ot)*46).toFixed(1)}" y="${(-ts(ot)*49+3.6).toFixed(1)}">${xe[H/5]}</text>`)}Os("#shk").innerHTML=I}function w(I,H){let ot=on(I,1.9,2.05,5.98,6.1);if(ot<.01)return _t.style.visibility!=="hidden"&&(_t.style.visibility="hidden"),0;let st=Fs(0,H);st=an(st,30,Se(3.7,4.3,I)),st=an(st,200,Se(4.86,5.1,I)),st=an(st,1642,Zo(Se(5.45,5.65,I),1.3)),_t.style.visibility="visible",_t.style.opacity=ot.toFixed(2);let mt=st<11?st.toFixed(1).replace(".",","):String(Math.round(st));return mt!==Kt&&(Kt=mt,Yt.textContent=mt+" \u043C",Ce.style.transform=`rotate(${be(st).toFixed(1)}deg)`),st}let x=I=>I.r<1.6?Ne(Yo*Tn(I.r/1.6)):0,k=0,pt=0,nt=0,yt=0,St=0,tt=0;function et(I,H,ot,st,mt,Dt,At,Gt,zt,Xt,Vt=.05){let Tt=Gt*zt+Xt,Wt=ts(Tt),le=-Math.tanh(Wt*5),de=x(I),Ee=I.r<1.6?Zo(1-I.r/1.6,2):0;S(I,H+Ne(Tt)*ot-le*de*Dt*.35,st+Ne(Tt*1.7+Xt)*mt-de*a*.05,Dt*(1+.1*de),At,(I.r<1.6?Se(0,1,I.r/1.3)*Yo*2*-le:0)+Ne(Tt*1.7)*.05,le,Vt*(1+Ee*1.6),Gt*(3.6+0*zt)+I.r*Ee*10+Xt)}function bt(I,H){let ot=o?r:xd(r,a*1.75),st=(mt,Dt=.5)=>{let At=E[mt];ye(mt,At.x,At.y,At.w*.8,At.h*.75,At.m.visible&&At.o>Dt)};{let mt=on(I,2.92,3.02,3.96,4.02),Dt=1-Se(2.92,3.28,I),At=Se(3.72,4,I),Gt=(zt,Xt,Vt,Tt)=>{let Wt=E[zt],le=a*Vt,de=le*Wt.asp,Ee=x(Wt);S(Wt,r*Xt+(.5-.5*Dt)*0,a*1.015-le/2+Dt*le*1.1-At*a*(1.1+Tt)+Ee*-6,de*(1+.07*Ee),mt,0,1,.045+.1*Ee,H*(1.1+4*Ee)+Xt*9),st(zt)};Gt("gubka",o?.6:.72,o?.44:.7,.3),Gt("drap",o?.2:.565,o?.33:.5,.15),Gt("klad",o?.86:.645,o?.16:.25,0),et(E.harius,r*(o?.5:.68),r*(o?.2:.13),a*(o?.5:.24)-At*a,a*.03,ot*(o?.42:.2),on(I,3,3.15,3.9,4),H,.33,1),st("harius")}{let mt=on(I,3.98,4.12,4.9,5),Dt=u.dno,At=Dt.shir||r,Gt=-Se(4.86,5.02,I)*a*.3,zt=(Xt,Vt,Tt,Wt,le)=>{let de=E[Xt];if(mt<.01){de.m.visible=!1,ye(Xt,0,0,0,0,!1);return}let Ee=x(de),[ln,Wn]=m(Dt,Vt,Tt,.8);S(de,ln+Ee*le*At*.05,Wn+Gt-Hc(Ne(de.r*6))*Ee*At*.03,At*Wt,mt,Ne(de.r*9)*Ee*.12,1,.012+.05*Ee,H*2+de.r*9*Ee),st(Xt)};zt("shiro",o?.545:.6,o?.8:.845,.135,1),zt("boko",.69,.545,.085,-1),zt("ulitka",.715,.755,.075,-.3),et(E.sig,r*(o?.5:.62),r*(o?.22:.2),a*(o?.47:.2)+Gt,a*.03,ot*(o?.44:.22),mt,H,.27,2),st("sig"),et(E.osetr,r*(o?.5:.66),r*(o?.3:.12),a*(o?.62:.4)+Gt,a*.02,ot*(o?.72:.36),mt,H,.17,.4,.035),st("osetr")}{let mt=on(I,5.02,5.12,5.5,5.62),Dt=-Se(5.4,5.62,I)*a*.7+(1-Se(5,5.2,I))*a*.6;b.forEach(At=>{let Gt=H*.22+.3+At.i%5*.22,zt=x(At),Xt=ts(Gt),Vt=-Math.tanh(Xt*5),Tt=ts(At.a)*(.05+.16*(1-At.d*.3))*(1+1.6*zt),Wt=Ne(At.a*1.7)*.11*(1+1.4*zt);S(At,r*(o?.5:.68)+Ne(Gt)*r*.13+Tt*ot*(o?1.7:1),a*(o?.55:.36)+Wt*a+Dt*(.6+.5*At.d)+Ne(H*.7+At.i)*6,ot*(o?.34:.17)*(.45+.55*At.d),mt,Ne(H*.5+At.i)*.05+zt*(At.i%2?.5:-.5),Vt,.06+.06*zt,H*5+At.i*2+At.r*zt*8)}),st("omul"),et(E.golom,r*(o?.52:.66),r*(o?.12:.1),a*(o?.66:.34)+(1-Se(5.5,5.68,I))*a*.5,a*.04,ot*(o?.62:.34),on(I,5.5,5.62,5.94,6.02),H,.2,0,.045),st("golom")}{let mt=on(I,2.62,2.7,2.92,3),Dt=H-Re,At=Se(0,.35,Dt)*(1-Se(3,3.4,Dt)),Gt=a*(o?.46:.74),zt=E.smotrit,Xt=Se(2.62,2.74,I)*(1-Se(2.9,3,I));S(zt,r*(o?.5:.64)+Ne(H*.5)*10,a-Gt*.3+(1-Xt)*Gt+Ne(H*1.1)*8+At*Gt,Gt*zt.asp,mt*(1-At),Ne(H*.7)*.03,1,.008,H);let Vt=E.spina,Tt=o?r*.86:xd(r*.42,a*.9);if(S(Vt,r*(o?.5:.66)+Ne(H*.8)*24,a*(o?.68:.56)+(1-At)*a*.25+Ne(H*1.7)*12,Tt,mt*At,Ne(H*2.2)*.09,1,.03,H*4),At>.5&&Math.random()<.1&&q(Vt.x-Tt*.4,Vt.y,1,.8),mt>.5){let Wt=At>.5?Vt:zt;ye("nerpa",Wt.x,Wt.y-(Wt===zt?Wt.h*.1:0),Wt.w*.8,Wt.h*.7,!0,Wt===zt?.22:0,Wt===zt?.2:0),Ut=[Wt.x-Wt.w*(Wt===zt?.1:.36),Wt.y-Wt.h*(Wt===zt?.46:.55),mt]}}}let Ut=null,R={S2:n,K2:s,L:u,plotno:!1,pryg:Ct,get kuv(){return Fe<1.5?Se(0,1.4,Fe)*Yo*2:0},get vsego(){return Pt},get zanyat(){return!!ft},razmer(I,H,ot,st){r=I,a=H,o=ot,l=st,$.value=st},tap(I,H){ve=null,ae<1.32?Ct(I,H,!0):ae>1.95&&ae<6?q(I,H,7):ae>8.9?at(I,H,10,.5):ae>6.98&&ae<7.95&&u.yurta.u.uVsp.value.set((I/r-.5)*2*u.yurta.hx+u.yurta.px,(.5-H/a)*2*u.yurta.hy+u.yurta.py,0,.7),e()},tyani(I){ae>6.9&&ae<7.95&&(k=Tn(k-I/(u.yurta.shir||r),-.5,.5),ve=null)},kadr({p:I,t:H,dt:ot,dver:st,gor:mt,mx:Dt,my:At,nr:Gt,gl:zt}){ae=I,kt=H,Ot=mt,Ut=null,Fe+=ot;for(let Tt in E)E[Tt].r+=ot;b.forEach(Tt=>{Tt!==E.omul&&(Tt.r+=ot)});for(let Tt in u)u[Tt].u.uVsp.value.z+=ot;if(I<1.32&&!ft&&H-it>(Pt?4.6:1.2)){let Tt=[[.76,.3],[.6,.18],[.86,.52],[.7,.14]][Pt%4];Ct(r*(o?.3+Tt[0]*.5:Tt[0]),Ot+(a-Ot)*(I>.8?.35+Tt[1]:o?Tt[1]*.5+.06:Tt[1]))}Jt(ot,1-Se(1.3,1.42,I));let Xt=(Tt,Wt)=>(Tt.o=Wt,Tt.u.uO.value=Wt,Tt.m.visible=Wt>.004,Tt.m.visible);Xt(u.dno,on(I,3.86,4.03,5.08,5.1))&&(f(u.dno,1.05+.1*Se(3.9,5,I),o?an(.44,.74,Se(4.08,4.86,I)):.56,.54+.06*Se(4.6,5,I),Dt,At,1),u.dno.u.uGlu.value=Se(4.75,5.08,I)),Xt(u.sin,on(I,4.86,5.06,5.62,5.64))&&(u.sin.u.uGlu.value=Se(4.9,5.5,I),u.sin.u.uLu.value.set(Dt*.5+.5,At*.5+.5)),Xt(u.dno2,on(I,5.46,5.62,5.98,6.08))&&(f(u.dno2,1.06+.12*(1-Se(5.46,5.8,I)),o?an(.4,.62,Se(5.5,5.95,I)):.5,.56-.1*(1-Se(5.46,5.7,I)),Dt,At,1),u.dno2.u.uLu.value.set(Dt*.5+.5,At*.5+.5));{let Tt=u.yurta;if(Xt(Tt,st||I>6.96?on(I,6.7,6.74,7.93,8.06):0)){let le=Se(6.94,7,I),de=st||[.5,.5,.5,.5];Tt.u.uR.value.set(an(de[0],.5,le),an(de[1],.5,le),an(de[2],.53,le),an(de[3],.53,le)),Tt.u.uOtk.value=I>6.95?3:Se(6.72,6.86,I)*1.1,(kt-Je>9||Math.abs(I-Pe)>.05)&&(ve=null);let ln=ve&&we[ve],Wn=1-Math.exp(-ot*3.2);Tt.z+=((ln?1.55:1.05)-Tt.z)*Wn,Tt.cx+=((ln?ln[0]:o?an(.3,.72,Se(7.05,7.85,I))+k:.5)-Tt.cx)*Wn,Tt.cy+=((ln?ln[1]:.5)-Tt.cy)*Wn;let vi=r/a;r=r*an(de[2]*2,1,le),a=a*an(de[3]*2,1,le),f(Tt,Tt.z,Tt.cx,Tt.cy,Dt,At,o?.6:2.4),r=Q,a=ut,Tt.shir=r/(2*Tt.hx)}let Wt=I>7.02&&I<7.9;(I<6.9||I>8.06)&&(k=0);for(let le in we){let de=we[le];if(Wt){let[Ee,ln]=m(Tt,de[0],de[1],.5);ye(le,Ee,ln,de[2]*Tt.shir,de[3]*Tt.shir/1.5,Ee>10&&Ee<r-10&&(!ve||ve===le))}else ye(le,0,0,0,0,!1)}if(Wt&&H-tt>.5){tt=H;let[le,de]=m(Tt,.515,.6);rt(le+(Math.random()-.5)*40,de,8,-46,3+Math.random()*3,1.3,2,-14)}}Xt(u.poydem,on(I,8.84,8.99,99,100))&&f(u.poydem,1.04+.08*Se(8.9,10,I),.5,.5,Dt,At,1.6),R.plotno=u.dno.o>.996||u.sin.o>.996||u.dno2.o>.996&&I<5.98||u.yurta.o>.996&&I>7.005||u.poydem.o>.996,Gt&&Gt.vid?(ye("nerpa",Gt.x,Gt.y,Gt.r*1.5,Gt.r*.9,!0),Ut=[Gt.x-Gt.r*.7,Gt.y-Gt.r*.5,Gt.o]):(I<2.62||I>3)&&ye("nerpa",0,0,0,0,!1),bt(I,H),Nt(I,ot,H);let Vt=!!Ut&&Ut[2]>.6;if(pe.classList.toggle("vid",Vt),Vt){let Tt=pe.offsetWidth||150,Wt=pe.offsetHeight||70;pe.style.transform=`translate(${Tn(Ut[0]-Tt*.1,o?12:r*.3,r-Tt-12).toFixed(0)}px,${Tn(Ut[1]-Wt,o?a*.4:90,a-Wt-20).toFixed(0)}px)`}return ue&&(H-ie>7.5||Hc(I-Ue)>.3||!Te[ue].v&&H-ie>.6&&ue!=="nerpa")?(ue=null,Lt.classList.remove("vid")):ue&&H-ie<.1&&$t(),Mt(I),w(I,zt)},get zhivo(){return ft||ue||ve||X.some(I=>I.t<I.zh)}},Q=1,ut=1,xt=R.razmer;R.razmer=(I,H,ot,st)=>{Q=I,ut=H,xt(I,H,ot,st)};let ct=null,vt=null,Zt=Os("#zvuk");function ht(I){if(!vt||!vt.vkl)return;let H=ct.createBufferSource(),ot=ct.createBiquadFilter(),st=ct.createGain(),mt=ct.currentTime;H.buffer=vt.sh,ot.type="bandpass",ot.Q.value=1.1,ot.frequency.setValueAtTime(I?500:1500,mt),ot.frequency.exponentialRampToValueAtTime(I?1100:340,mt+.4),st.gain.setValueAtTime(0,mt),st.gain.linearRampToValueAtTime(I?.25:.7,mt+.03),st.gain.exponentialRampToValueAtTime(.001,mt+.55),H.connect(ot).connect(st).connect(vt.m),H.start(mt,Math.random()*2,.6)}function ee(){ct=new(window.AudioContext||window.webkitAudioContext);let I=ct.sampleRate*4,H=ct.createBuffer(1,I,ct.sampleRate),ot=H.getChannelData(0),st=0;for(let Vt=0;Vt<I;Vt++)st=st*.97+(Math.random()*2-1)*.03,ot[Vt]=st*6+(Math.random()*2-1)*.12;let mt=ct.createGain();mt.gain.value=0,mt.connect(ct.destination);let Dt=(Vt,Tt,Wt)=>{let le=ct.createBufferSource(),de=ct.createBiquadFilter(),Ee=ct.createGain();return le.buffer=H,le.loop=!0,de.type=Vt,de.frequency.value=Tt,de.Q.value=Wt,Ee.gain.value=0,le.connect(de).connect(Ee).connect(mt),le.start(),{fl:de,g:Ee}},At=ct.createBuffer(1,I,ct.sampleRate),Gt=At.getChannelData(0);for(let Vt=0;Vt<70;Vt++){let Tt=Math.random()*(I-900)|0,Wt=.15+Math.random()*.6;for(let le=0;le<700;le++)Gt[Tt+le]+=(Math.random()*2-1)*Wt*Math.exp(-le/90)}let zt=ct.createBufferSource(),Xt=ct.createGain();zt.buffer=At,zt.loop=!0,Xt.gain.value=0,zt.connect(Xt).connect(mt),zt.start(),vt={sh:H,m:mt,veter:Dt("bandpass",420,.8),voda:Dt("lowpass",210,.7),ogon:Xt,vkl:!1}}Zt.addEventListener("click",()=>{ct||ee(),vt.vkl=!vt.vkl,ct.resume(),vt.m.gain.setTargetAtTime(vt.vkl?.55:0,ct.currentTime,.25),Zt.setAttribute("aria-pressed",vt.vkl),vt.vkl?ht():setTimeout(()=>{vt.vkl||ct.suspend()},1200),e()}),document.addEventListener("visibilitychange",()=>{ct&&vt.vkl&&(document.hidden?ct.suspend():ct.resume())});let Et=0;function Mt(I){if(!vt||!vt.vkl||Hc(kt-Et)<.1)return;Et=kt;let H=ct.currentTime,ot=on(I,1.9,2.1,5.95,6.1),st=on(I,6.8,7,7.92,8.05);vt.veter.g.gain.setTargetAtTime((1-ot)*(1-st*.85)*(.55+.25*Ne(kt*.5)),H,.4),vt.veter.fl.frequency.setTargetAtTime(420+160*Ne(kt*.37),H,.5),vt.voda.g.gain.setTargetAtTime(ot*1.1,H,.4),vt.ogon.gain.setTargetAtTime(st*.5,H,.4)}return R}var es=i=>document.querySelector(i),Bs=document.documentElement,{PX:Nr,PZ:Ur,YV:Wc}=kc,En=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),jt=(i,t,e)=>(e=En((e-i)/(t-i)),e*e*(3-2*e)),wn=(i,t,e)=>i+(t-i)*e,Md=i=>-1.15+.75*Math.sin(i*.17+1.1)+.42*Math.sin(i*.43+.4)+.13*Math.sin(i*1.63)+.05*Math.sin(i*4.1+1)+.022*Math.sin(i*11.3),Xc=i=>-1.15+.75*Math.sin(i*.17+1.1)+.42*Math.sin(i*.43+.4),Ko=[[0,0,1.6,2.2,-1,0,0],[.55,0,1.62,1.7,-10,0,0],[.98,.05,1.78,-.2,-42,0,0],[1.2,.06,1.8,-.42,-45,.6,0],[1.36,.1,1.95,-1.9,-64,3,1.5],[1.5,.05,1.8,-2.75,-76,5,3],[1.64,0,1.2,-2.95,-72,4,2],[1.76,-.05,.42,-2.75,-46,0,0],[1.86,-.05,-.02,-2.7,-24,-5,-1],[1.95,-.05,-.42,-2.75,-5,-9,-2],[2.06,0,-1.05,-2.5,8,-6,-1],[2.2,.3,-1.9,-1.1,19,-6,0],[2.5,.5,-2.15,.1,17,-7,0],[2.8,.3,-2.5,.3,9,-3,0],[3,.2,-4.2,.3,-10,0,0],[3.3,.3,-7.6,.1,-13,-3,0],[3.75,.7,-8.7,-1.5,-9,4,0],[4,.5,-9.6,-2.2,-14,0,0],[4.3,.2,-11.6,-2.8,-28,0,0],[4.62,0,-12,-3.4,-20,0,0],[4.86,0,-11.5,-3.4,60,0,0],[5,0,-9,-3.4,86,0,0],[5.2,0,-3.2,-3.4,80,2,2],[5.36,0,-.9,-3.35,62,3,3],[5.47,0,.1,-3.3,50,2,2],[5.6,-.4,1.5,-1.6,30,0,0],[5.74,-1.1,2.1,1.9,1,0,0],[5.95,-1.1,2,1.7,-2,0,0],[6.03,-.1,1.6,-8.6,4,0,0],[6.09,-.1,1.6,-8,-11,3,0]],ox=/[?&]3d=1/.test(location.search)||location.hash==="#kadr",Fr=[...Array(7)].map((i,t)=>{let e=-20.5-t*8.4;return{z:e,x:Md(e)+1.15}});for(let i=0;i<=12;i++){let t=-14-i*4.75;Ko.push([6.2+i*.058,Xc(t-4)+1.35,1.55,t,-15,0,0])}Ko.push([7,Xc(-75)+1.4,1.6,-74,-7,0,0],[8,Xc(-75)+1.4,1.6,-75,-6,0,0]);var Jo=(i,t)=>{let e=i.length,n=[],s=[];for(let r=0;r<e-1;r++)n.push((t[r+1]-t[r])/(i[r+1]-i[r]));s[0]=n[0],s[e-1]=0;for(let r=1;r<e-1;r++){let a=i[r]-i[r-1],o=i[r+1]-i[r];s[r]=n[r-1]*n[r]<=0?0:3*(a+o)/((2*o+a)/n[r-1]+(o+2*a)/n[r])}return r=>{r=En(r,i[0],i[e-1]);let a=0;for(;a<e-2&&r>i[a+1];)a++;let o=i[a+1]-i[a],l=(r-i[a])/o,c=l*l,h=c*l;return(2*h-3*c+1)*t[a]+(h-2*c+l)*o*s[a]+(-2*h+3*c)*t[a+1]+(h-c)*o*s[a+1]}},yd=[1,2,3,4,5,6].map(i=>Jo(Ko.map(t=>t[0]),Ko.map(t=>t[i]))),lx=Jo([0,.5,1,1.55,2,2.5,3,3.5,4,4.5],[0,.3,.9,1.2,1.86,2.5,3.02,3.5,4,4.02]),cx=Jo([4.5,6,6.26,6.4,6.5,6.7,6.97,7.5],[4.85,4.86,5.47,5.6,5.74,5.95,6.03,6.031]),hx=Jo([7.5,8,8.12,9,9.35,10],[6.09,6.1,6.2,6.842,7,7.05]),Or=i=>i<4.5?lx(i):i<7.5?cx(i):hx(i);async function ux(){let i=es("#holst"),t=new Go({canvas:i,antialias:!0,powerPreference:"high-performance"});t.outputColorSpace=Oi,t.setClearColor(401706,1),t.debug.onShaderError=(y,D,N,O)=>{let K=y.getShaderInfoLog(N)+y.getShaderInfoLog(O);console.error("\u0448\u0435\u0439\u0434\u0435\u0440",K),e=K};let e="",n=y=>{let D=new ki(new Uint8Array(y),1,1);return D.needsUpdate=!0,{value:D}},s=Math.min(8,t.capabilities.getMaxAnisotropy()),r=(y,D,N)=>(y.colorSpace=Hn,y.generateMipmaps=!0,y.minFilter=pi,y.magFilter=Ke,y.wrapS=y.wrapT=D?Fi:Cn,y.anisotropy=N||1,y.needsUpdate=!0,y),a=async(y,D,N,O)=>{let K,J=!0;try{K=await createImageBitmap(await(await fetch(`t/${D}.webp`)).blob(),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{J=!1,K=new Image,K.src=`t/${D}.webp`,await K.decode()}let gt=new je(K);J&&(gt.flipY=!1),y.value=r(gt,N,O),t.initTexture(y.value),J&&(gt.image={width:K.width,height:K.height},K.close()),gn()},o={};for(let y of["tLed","tPuz","tSlovo","tTeplo","tTreshch","tDni","tDen","tNoch","tLico","tTorec","tShA","tShB","tShC","tNerpa","tGub","tGubG","tKam","tKamG","tDno","tDnoG","tDno2","tDno2G","tYurta","tYurtaG","tPoydem","zGubka","zDrap","zKlad","zHarius","zSig","zOsetr","zShiro","zBoko","zUlitka","zGolom","zSmotrit","zSpina","zOmul","zPryzhok"])o[y]=n(y==="tLed"?[40,40,40,255]:[0,0,0,0]);let l=y=>({value:y}),c={uT:l(0),uPlot:l(0),uSkol:l(0),uTr:l(1),uDal:l(0),uWr:l(0),uNoch:l(0),uRassvet:l(0),uRost:l(0),uGlub:l(0),uSvet:l(1),uShagi:l(18),uSolnce:l(new B(0,1,0)),uSlovo:l(new ge),uProrub:l(new B(Nr,Ur,6.4)),uFonar:l(new B(0,0,-1)),uFonarK:l(0),uTen:l(new ge(.5,0,1,1)),uEkr:l(new B(1,1,0)),uVerh:l(0),uGl:l(new ge(.9,.1,.2,.2)),uGlK:l(0),uDni:l(Fr.map(y=>new ge(y.x,y.z,1,1.6))),uPut:l(0),uOkna:l([0,1,2].map(()=>new B)),uTeplo:l(0),uNerpaL:l(new ge(0,0,1,0)),uTrap:l(0),uSlK:l(1),uTeplR:l(new ge(0,-2,10,10)),uSh:l([0,1,2].map(()=>new ge)),uShZ:l([0,0,0])};for(let y of["tLed","tPuz","tSlovo","tTeplo","tTreshch","tDni","tDen","tNoch","tLico","tTorec","tShA","tShB","tShC","tNerpa"])c[y]=o[y];{let y=atob(dd),D=new Uint8Array(16384);for(let O=0;O<4096;O++)D.fill(y.charCodeAt(O),O*4,O*4+4);let N=new ki(D,64,64);N.wrapS=N.wrapT=Fi,N.needsUpdate=!0,c.tShum={value:N}}let h=(y,D,N={},O={})=>new sn({glslVersion:mi,vertexShader:y,fragmentShader:Qu+D,uniforms:{...c,...O},...N}),d=new Bi,u=new hn(50,1,.03,400);u.rotation.order="YXZ";let f=(y,D,N=d)=>{let O=new fn(y,D);return O.frustumCulled=!1,N.add(O),O},m=Fc(),M=h(ii,Wo+Cc,{},{uOskolok:l(0)}),g=l(0),p=h(ii,Wo+Cc,{},{uOskolok:l(1),uSkol:g}),S=h(ii,Wo+ju),E=h(ii,Pc,{side:We},{uOskolok:l(0)}),b=h(ii,Pc,{side:We},{uOskolok:l(1),uSkol:g}),P=f(m.verh,M),A=f(m.niz,S),v=f(m.stena,E),T=f(m.kolco,S),z=f(m.glad,h(ii,ed,{transparent:!0,depthWrite:!1}));z.renderOrder=20;let C=y=>{let D=Math.sin(y*91.7+3.1)*43758.5;return D-Math.floor(D)},G=m.oskolki.map((y,D)=>{let N=new un,O=new un;N.position.set(y.c[0],-.45,y.c[1]),O.position.set(-y.c[0],.45,-y.c[1]),N.add(O),d.add(N),f(y.verh,p,O),f(y.bok,b,O),f(y.dno,b,O);let K=Math.hypot(y.c[0]-Nr,y.c[1]-Ur);return{g:N,i:D,r:K,a:Math.atan2(y.c[1]-Ur,y.c[0]-Nr)||.4,c:y.c,z:En(K/1.25)*.3+C(D)*.18}}),$=[...Array(16)].map((y,D)=>{let N=m.oskolki[D%m.oskolki.length],O=new un,K=new un,J=.16+C(D+40)*.2;K.position.set(-N.c[0],.45,-N.c[1]),O.add(K),f(N.verh,p,K),f(N.bok,b,K),f(N.dno,b,K),O.scale.set(J,J*.42,J),d.add(O);let gt=D/16*6.283+C(D)*.5,dt=0;return m.kontur.forEach(It=>{let Ht=It[0],Rt=-It[1],qt=Math.atan2(Math.sin(Math.atan2(Rt,Ht)-gt),Math.cos(Math.atan2(Rt,Ht)-gt));Math.abs(qt)<.28&&(dt=Math.max(dt,Math.hypot(Ht,Rt)))}),{g:O,i:D,a:gt,r:dt+.34+C(D+9)*.8,k:J}}),F=f(new vr(180,24,16),h(ii,td,{side:tn,depthWrite:!1}));F.renderOrder=10;let X=[[.75,2.4,9],[1,3.4,8],[1.25,4.8,7]].map(([y,D,N],O)=>{let K=f(Oc(y,D,N),h(ii,nd,{side:We,transparent:!0,depthWrite:!1,blending:Mr},{uFz:l(O*1.7)}));return K.position.set(Nr,-.55,Ur),K.renderOrder=30,K}),Y=new un,rt=l(0),q=l(0),at=y=>({uIzg:rt,uMah:q,uKarta:l(y)});d.add(Y),f(Bc(sd),h(Ic,Lc,{side:We},at(0)),Y);{let y=Ns(1.7,.5666666666666667,64,18);y.translate(0,-1.7/6,0);let D=f(y,h(Ic,Lc,{side:We,transparent:!0,depthWrite:!1},at(1)),Y);D.renderOrder=25}let j=new un;d.add(j);let lt=f(Ns(22,16,90,64,!0),h(Dc,Nc,{},{tF:o.tKam,tGl:o.tKamG,uRel:l(1.1),uDno:l(1),uFo:{value:new ge(0,0,0,0)},uOtt:{value:new B(1,1,1)}}),j);lt.position.set(0,-10.9,-7),lt.rotation.x=.1;let Nt=[[0,0,0,0,1,1,1],[-.34,.16,.9,5.2,1.12,.98,.74],[.42,-.34,2.2,4.4,.78,.98,.96],[-.24,-.16,3.9,6.1,.98,.92,.62]].map(y=>h(Dc,Nc,{transparent:!0,side:We},{tF:o.tGub,tGl:o.tGubG,uRel:l(.22),uDno:l(0),uFo:{value:new ge(...y.slice(0,4))},uOtt:{value:new B(...y.slice(4))}})),ft=Ns(1.5,1,60,40);[[-3,-8.4,2.05,.25,.05],[1.7,-9.6,1.35,-.2,-.09],[4.9,-9.2,2.7,-.4,.06],[-.7,-11.2,1.15,.1,.1],[-6,-11.4,3,.35,-.04],[3.2,-12.4,2,-.1,.08],[-1.5,-5.7,.95,.4,-.1]].forEach(([y,D,N,O,K],J)=>{N*=1.3;let gt=f(ft,Nt[[0,1,2,3,1,0,3][J]],j);gt.userData.x=y,gt.position.set(y,-11-(D+7)*.1-.06*N,D),gt.scale.set(J%2?-N:N,N,N),gt.rotation.set(0,O,K),gt.renderOrder=12+J%3,gt.userData.z=D}),j.children.slice(1).sort((y,D)=>y.userData.z-D.userData.z).forEach((y,D)=>y.renderOrder=12+D);let re=new un;d.add(re);let it=[],Pt=[["a",2048/1365],["b",1024/792],["c",768/435]].map(([y,D],N)=>{let O=f(Ns(1,1,1,1),h(ii,id,{transparent:!0},{uBez:l(y==="a"?1:0),tF:o["tSh"+y.toUpperCase()]}),re);return O.renderOrder=14+(y==="a"?1:0),{m:O,a:D,i:N}});function Ot(y){j.children.slice(1).forEach(N=>N.position.x=N.userData.x*(y?.55:1));let D=y?[[0,-15,10],[-4.8,-18,3.2],[4.6,-18.5,3.4]]:[[0,-15,10],[7.4,-17,3.6],[-7.6,-17.5,3.6]];Pt.forEach(({m:N,a:O,i:K})=>{let[J,gt,dt]=D[K],It=dt/O,Ht=It*[.13,.052,.098][K];N.position.set(J,-Ht,gt),N.scale.set(dt,It,1),c.uSh.value[K].set(J,-Ht,dt,It),c.uShZ.value[K]=gt,c.uOkna.value[K].set(J-dt*.1,0,.9)})}await document.fonts.load("800 100px O","1234567");let kt=(y,D,N,O)=>{let K=document.createElement("canvas");K.width=D,K.height=N;let J=K.getContext("2d");return J.fillStyle="#000",J.fillRect(0,0,D,N),J.fillStyle="#fff",J.textBaseline="alphabetic",y.forEach((gt,dt)=>{J.font="800 400px O",J.letterSpacing=O?"0px":"-8px";let It=J.measureText(gt),Ht=It.actualBoundingBoxLeft+It.actualBoundingBoxRight,Rt=It.actualBoundingBoxAscent+It.actualBoundingBoxDescent,qt=D/y.length,ce=(qt-24)/Ht,wt=(N-20)/Rt,he=O?Math.min(ce,wt):0;J.save(),J.translate(qt*dt+qt/2,10),J.scale(he||ce,he||wt),J.filter="blur(1.2px)",J.fillText(gt,-Ht/2+It.actualBoundingBoxLeft,It.actualBoundingBoxAscent),J.restore()}),r(new Vi(K),!1,s)};o.tDni.value=kt(["1","2","3","4","5","6","7"],1792,384,!0);{let y=new Vi(zc(1024,6.4));y.flipY=!1,o.tTreshch.value=r(y,!1,s)}let Ct=document.createElement("canvas");Ct.width=Ct.height=256;let Jt=Ct.getContext("2d");o.tTeplo.value=new Vi(Ct),o.tTeplo.value.generateMipmaps=!1,o.tTeplo.value.minFilter=Ke;let Te=document.createElement("canvas");Te.width=Te.height=64;{let y=Te.getContext("2d"),D=y.createRadialGradient(32,32,0,32,32,32);D.addColorStop(0,"rgba(255,255,255,.95)"),D.addColorStop(.45,"rgba(255,255,255,.7)"),D.addColorStop(1,"rgba(255,255,255,0)"),y.fillStyle=D,y.fillRect(0,0,64,64)}let Lt=[],pe=!0,ue=c.uTeplR.value;function ie(y){if(!(!Lt.length&&!pe)){Jt.globalAlpha=1,Jt.fillStyle="#000",Jt.fillRect(0,0,256,256),Lt=Lt.filter(D=>(D.t+=y)<D.zh+2.6);for(let D of Lt){Jt.globalAlpha=jt(0,.35,D.t)*(1-jt(D.zh,D.zh+2.6,D.t));let N=D.r*(.55+.45*jt(0,.7,D.t))/ue.z*256,O=((D.x-ue.x)/ue.z+.5)*256,K=((D.z-ue.y)/ue.w+.5)*256;Jt.drawImage(Te,O-N,K-N*1.25,2*N,2.5*N)}o.tTeplo.value.needsUpdate=!0,pe=Lt.length>0}}let Ue=new Bt,ye=new Bt,we=new B,ve=(y,D)=>we.set(y,D,.5).unproject(u).sub(u.position).normalize();function Je(y,D){let N=ve(y,D);if(N.y>-.06)return null;let O=-u.position.y/N.y;if(O>9||O<0)return null;let K=1/1.31,J=-N.y,gt=1-K*K*(1-J*J),dt=-Math.sqrt(gt),It=u.position.x+N.x*O,Ht=u.position.z+N.z*O;return{x:It,z:Ht,t:O,qx:It+N.x*K*1.42/-dt,qz:Ht+N.z*K*1.42/-dt}}let Pe=null;function Fe(y,D,N=2.4,O){if(Mt>1.35)return;let K=Je(y,D);if(!K)return;let J=.27*(.62+K.t*.16)*1.5;if(!O&&Et>.9&&(Gt=!0),!Pe||Math.hypot(K.x-Pe.x,K.z-Pe.z)>J*.22)Lt.push({x:K.x,z:K.z,qx:K.qx,qz:K.qz,r:J,t:0,zh:N}),Lt.length>60&&Lt.shift(),Pe=K,Et<1.6&&Re.pryg((y+1)/2*ae,(1-D)/2*U);else{let gt=Lt[Lt.length-1];gt&&gt.t>.7&&(gt.t=Math.min(gt.t,.7))}{let gt=0,dt=0,It=0;for(let Ht of Lt){let Rt=Ht.r*(1-jt(Ht.zh,Ht.zh+2.6,Ht.t));gt+=Ht.qx*Rt,dt+=Ht.qz*Rt,It+=Rt}It>0&&ye.set(gt/It,dt/It)}gn()}let Re=_d({T:o,U:c,prosnis:gn}),ae=1,U=1,$t=!1,xe=[],be=[],_t=[...document.querySelectorAll("main>section")],Ce=1,Yt=0,Kt=0;function w(y){if(!(ox||!Bs.dataset.vse||y>900)){if(Kt=y>110?Kt+1:Math.max(0,Kt-1),Yt=y>36?Yt+1:Math.max(0,Yt-1),Kt>14&&Ce<.6)throw Error("\u043C\u0435\u0434\u043B\u0435\u043D\u043D\u043E");Yt>5&&Ce>.42&&(Yt=0,Ce*=.75,x())}}function x(){ae=Bs.clientWidth,U=innerHeight;let y=i.clientHeight||U;$t=ae/y<.8;let D=Math.min(devicePixelRatio||1,1.5);for(;ae*y*D*D>34e5;)D*=.94;D*=Ce,t.setPixelRatio(D),t.setSize(ae,y,!1),u.aspect=ae/y,u.fov=$t?62:oc.clamp(50*Math.pow(1.6/u.aspect,.5),44,60),u.updateProjectionMatrix(),c.uShagi.value=Math.max(10,Math.round(20*Ce)),t.getDrawingBufferSize(Ue),c.uEkr.value.x=Ue.x,c.uEkr.value.y=Ue.y,Fr.forEach((O,K)=>{O.w=$t?.62:1,O.h=$t?1.3:1.6,O.x=Md(O.z)+($t?.78:1.8),c.uDni.value[K].set(O.x,O.z,O.w,O.h)});let N=scrollY;xe=_t.map(O=>O.getBoundingClientRect().top+N),be=_t.map(O=>O.offsetHeight),Ot($t),et(.95,0),Re.razmer(ae,y,$t,D);{let O=Je($t?.1:.2,$t?-.42:-.44);O&&!Gt&&(c.uNerpaL.value.set(O.qx,O.qz,$t?1:1.25,1),ye.set(O.qx,O.qz))}gn()}let k=()=>{let y=scrollY,D=_t.length-1;for(;D>0&&y<xe[D];)D--;return Math.min(10,D+En((y-xe[D])/be[D],0,1))},pt=new Qn(0,0,0,"YXZ"),nt=0,yt=0,St=0,tt=0;function et(y,D,N=0){let[O,K,J,gt,dt,It]=yd.map(he=>he(y)),Ht=jt(2,2.3,y)*(1-jt(5.2,5.5,y)),Rt=1-jt(1.3,1.9,y)*.5;u.position.set(O+St*.1*Rt+Ht*.05*Math.sin(D*.4),K+Ht*.05*Math.sin(D*.53),J);let qt=gt;if($t&&y>2&&y<3){let he=jt(2,2.2,y)*(1-jt(2.8,3,y));u.position.x-=.3*he,dt+=6*he}else y>1.8&&y<3&&(dt+=8*jt(1.8,2.05,y)*(1-jt(2.7,3,y)));$t&&(u.position.x-=.6*jt(5.97,6.2,y)*(1-jt(6.9,7.1,y)),qt+=y>5.6&&y<5.97?2:0);let ce=N>6.5&&N<7.5?jt(6.62,6.97,N):0;if(ce){let he=u.position.z+15;u.position.set(wn(u.position.x,.06,ce),wn(u.position.y,1.42,ce),-15+he*Math.pow(2/he,ce)),qt=wn(qt,0,ce),dt=wn(dt,0,ce)}let wt=(1-jt(.35,1,y))*(1-ce);pt.set((qt+tt*wn(1.2,5,wt))*Math.PI/180,(dt-St*wn(1.6,14,wt))*Math.PI/180,(It+Ht*.8*Math.sin(D*.37))*Math.PI/180),u.quaternion.setFromEuler(pt),u.updateMatrixWorld()}t.autoClear=!1;let bt=_t.map(y=>y.querySelector(".tx,#forma")),Ut=[...document.querySelectorAll("#dni li")],R=es(".tx2"),Q=document.body,ut=[[-1,.55],[1.1,1.7],[2.1,2.62],[3.1,3.72],[4.08,4.74],[5.08,5.74],[6.2,6.42],[7.05,7.76],[8.1,8.7],[9,11]],xt=(y,D)=>{D=D<.04?"0.00":D.toFixed(2),y.dataset.o!==D&&(y.dataset.o=D,y.style.setProperty("--o",D),y.style.visibility=D==="0.00"?"hidden":"visible")},ct=es("#poloska"),vt=Ut.map((y,D)=>{let N=document.createElement("button"),O=document.createElement("b"),K=document.createElement("span");return N.type="button",O.textContent=D+1,K.textContent=y.querySelector("b").textContent,N.append(O,K),N.addEventListener("click",()=>{let J=8.12;for(let gt=8.12;gt<8.99;gt+=.005)yd[2](Or(gt))>=Fr[D].z+6.4&&(J=gt);scrollTo({top:xe[8]+(J-8)*be[8],behavior:"smooth"})}),ct.append(N),N}),Zt=-1;function ht(y){let D=jt(8.06,8.12,y)*(1-jt(8.98,9.03,y));if(xt(ct,D),D>0){let N=0;Fr.forEach((O,K)=>{u.position.z-O.z<10.2&&(N=K)}),N!==Zt&&(Zt=N,vt.forEach((O,K)=>{O.classList.toggle("tut",K===N),K===N?O.setAttribute("aria-current","step"):O.removeAttribute("aria-current")}))}}function ee(y,D){ht(y);let N=null,O=0,K=(J,gt)=>{gt>O&&(O=gt,N=J)};ut.forEach((J,gt)=>{if(!J)return;let dt=jt(J[0],J[0]+.1,y)*(1-jt(J[1],J[1]+.1,y));xt(bt[gt],dt),K(bt[gt],jt(J[0]-.1,J[0]+.05,y)*(1-jt(J[1]+.05,J[1]+.18,y)))});{let J=jt(6.52,6.6,y)*(1-jt(6.78,6.86,y));xt(R,J),K(R,J)}if(Q.classList.toggle("konec",y>9.3),Q.classList.toggle("nachalo-tut",y<.7),Ut.forEach((J,gt)=>{let dt=Fr[gt],It=u.position.z-dt.z,Ht=D>6&&It>1?jt(10.7,9.5,It)*jt(2.4,3.2,It)*(gt?1:$t?jt(6.17,6.21,D):jt(6.215,6.235,D)):0;if(Ht>0){let Rt=1e9,qt=-1e9,ce=-1e9,wt=1e9,he=-1e9;for(let se=0;se<4;se++){we.set(dt.x+(se&1?1:-1)*dt.w*.8,0,dt.z+(se&2?1:-1)*dt.h*.75).project(u);let Ge=(we.x*.5+.5)*ae,pn=(.5-we.y*.5)*U;Rt=Math.min(Rt,Ge),qt=Math.max(qt,Ge),se&2||(ce=Math.max(ce,Ge)),wt=Math.min(wt,pn),he=Math.max(he,pn)}let oe=$t?Rt+14:ce+.55*(Math.min(qt,ae+200)-ce)+88,$e=$t?he+(gt?26:70):wn(wt-30,wt-J.offsetHeight-28,jt(-10,60,oe-(ae-J.offsetWidth-20))),Ie=ae-J.offsetWidth-20,An=U-J.offsetHeight-($t?84:118),cn=En(oe,20,Ie),Dn=Math.min($e,An);$t&&(Ht*=jt(.72,.6,$e/U)),Ht*=$t?1-jt(4,40,$e-An):jt(84,110,$e),J.style.transform=`translate(${cn.toFixed(1)}px,${Dn.toFixed(1)}px)`}xt(J,Ht),K(J,Ht*.8)}),N){let J=N.getBoundingClientRect(),gt=N===bt[0],dt=c.uTen.value,It=ae,Ht=i.clientHeight||U;dt.set((J.left+J.width/2)/It,1-(J.top+J.height/2)/Ht,gt?1.2:(J.width*.5+($t?190:290))/It,(J.height*.5+($t?115:165))/Ht),N.id&&(dt.x=$t?.5:.12,dt.z=$t?1.2:.62,dt.y=.32,dt.w=.74)}c.uEkr.value.z=O*(N&&N.id?1:.96),c.uVerh.value=jt(.8,1,D)}let Et=0,Mt=0,I=0,H=!1,ot=0,st=0,mt=0,Dt=!1,At=0,Gt=!1,zt=!1,Xt=new B;function Vt(y,D){let N=c;N.uT.value=st,N.uPlot.value=jt(1.42,1.52,y),g.value=jt(1.44,1.56,y);let O=y>4.7?1:0;N.uNoch.value=O*(1-jt(6.14,6.8,y)*.62),N.uRassvet.value=jt(6.12,6.8,y),y>6.4&&(N.uNoch.value=Math.max(.38,N.uNoch.value)),N.uSvet.value=y<4.7?1-jt(3.95,4.38,y)*.985:wn(.02,1,jt(4.58,4.96,y)),N.uRost.value=O?0:jt(.62,1.42,y)*.95+jt(1.42,1.6,y)*.15,N.uSlK.value=0,N.uTeplo.value=O*jt(4.95,5.5,y)*(1-jt(6.35,6.6,y)*.9),N.uPut.value=y<5.9?5:wn(-6,u.position.z-11.5,jt(5.95,6.25,y)),y>6.9&&(N.uPut.value=Math.max(N.uPut.value,-90));let K=u.position.y,J=K<Wc;P.visible=K>-.05&&K<40,A.visible=K<-.05&&(K>-9.5||y>4.7),T.visible=A.visible,v.visible=(K>-9.5||y>4.7)&&y<6.05,z.visible=!J&&y>1.35&&y<6.05;let gt=En((y-1.4)/.52);G.forEach(Rt=>{let qt=En((gt-Rt.z)/.52);Rt.g.visible=y<3.1&&K>-5;let ce=Math.pow(En(qt*1.5),1.6),wt=jt(.58,1,qt),he=Rt.a+(C(Rt.i+5)-.5)*.7,oe=jt(1.88,2.24,y),$e=wt*(1.9+C(Rt.i+2)*1.5)*(1+oe*.3+2.6*jt(2.06,2.36,y)),Ie=1-oe*.15,An=Rt.c[1]+Math.sin(he)*(1.9+C(Rt.i+2)*1.5)>-1.4||!$t&&(Rt.i===1||Rt.i===6);Rt.g.scale.setScalar(wn(1,An?.001:.42+C(Rt.i+12)*.6,oe)*(1-.999*jt(2.12,2.3,y))),Rt.g.position.set(Rt.c[0]+Math.cos(he)*$e,wn(-.45-ce*(1.5+C(Rt.i+7)*.5),-1.62-C(Rt.i+7)*.35,oe)-(qt>0?.02*Math.sin(st*.8+Rt.i)*qt:0),Rt.c[1]+Math.sin(he)*$e);let cn=ce*(.35+C(Rt.i+3)*.5)+wt*(.3+C(Rt.i)*.6);Rt.g.rotation.set(Math.sin(he)*cn*Ie,wt*(C(Rt.i+1)-.5)*1.6,-Math.cos(he)*cn*Ie)}),$.forEach(Rt=>{let qt=En((y-1.44-C(Rt.i+3)*.05)/.2);Rt.g.visible=qt>0&&K>-.3&&y<6.4;let ce=wn(.9,Rt.r,qt);Rt.g.position.set(Nr+Math.cos(Rt.a)*ce,.45*Rt.k*.42*.62+Math.sin(qt*Math.PI)*(.35+C(Rt.i)*.45),Ur+Math.sin(Rt.a)*ce),Rt.g.rotation.set((1-qt)*5*(C(Rt.i+6)-.3),Rt.i+(1-qt)*3,(1-qt)*4*C(Rt.i+8))}),X.forEach(Rt=>Rt.visible=J&&K>-10&&y<5.4),F.position.copy(u.position);let dt=En((y-2.02)/1.06);if(Y.visible=y>2.02&&y<3.08,Y.visible){let Rt=.16*Math.sin(st*.31),qt=dt+Rt*.1,ce=se=>[wn(5.2,-6.2,se),-2.24+.55*Math.sin(se*3.6+.4)-.1*se,-5.2+($t?2.1:3.1)*Math.exp(-Math.pow((se-.56)/.26,2))],wt=ce(qt),he=ce(qt+.012),oe=he[0]-wt[0],$e=he[1]-wt[1],Ie=he[2]-wt[2];$t&&(wt[0]*=.72),Y.position.set(wt[0],wt[1]+($t?0:.38),wt[2]),Y.rotation.set(0,Math.atan2(Ie,-oe)*.8,0),Y.rotation.z=-Math.atan2($e,Math.hypot(oe,Ie))*.9-Re.kuv;let An=ce(qt+.05),cn=Math.atan2(An[2]-he[2],-(An[0]-he[0]))-Math.atan2(Ie,-oe);rt.value=En(-cn*1.4,-.7,.7)+.06*Math.sin(st*.7),q.value=.22*Math.sin(st*1.35)+.12;let Dn=$t?1:1.08;Y.scale.setScalar(Dn)}j.visible=y>2.7&&y<4.62,N.uFonarK.value=1.5*jt(3.05,3.4,y)*(1-jt(4.2,4.5,y)*.75)*(y<4.7?1:0),N.uFonar.value.lerp(ve($t&&!Tt?.1*Math.sin(st*.5):nt,$t&&!Tt?-.15:yt),1-Math.exp(-D*5)).normalize(),re.visible=O>0&&K>-2&&y<6.06;let It=N.uNerpaL.value,Ht=1-Math.exp(-D*1.3);It.x+=(ye.x-It.x)*Ht,It.y+=(ye.y-It.y)*Ht,It.w=1-jt(1,1.35,y)}let Tt=!1,Wt=null,le=0,de=(y,D,N)=>(we.set(y,D,N).project(u),[we.x*.5+.5,we.y*.5+.5]);function Ee(y){let D=i.clientHeight||U,N=null,O=null;if(Et>6.6&&Et<7.5){let J=de(-.75,.37,-15),gt=de(.85,2.47,-15);N=[(J[0]+gt[0])/2,(J[1]+gt[1])/2,(gt[0]-J[0])/2,(gt[1]-J[1])/2]}we.set(0,0,-1).applyQuaternion(u.quaternion);let K=de(u.position.x+we.x*900,u.position.y,u.position.z+we.z*900);if(Y.visible){let J=de(Y.position.x,Y.position.y,Y.position.z),gt=u.position.distanceTo(Y.position),dt=.85*Y.scale.x/gt/Math.tan(u.fov*Math.PI/360)*D/2,It=J[0]*ae,Ht=(1-J[1])*D,Rt=we.z<1&&It>20&&It<ae-20&&Ht>60&&Ht<D-60;O={x:It,y:Ht,r:dt,vid:Rt,o:Rt?1:0}}Re.kadr({p:Et,t:st,dt:y,dver:N,gor:(1-K[1])*D,mx:nt,my:yt,nr:O,gl:Wc-u.position.y}),t.clear(),Re.plotno||t.render(d,u),t.render(Re.S2,Re.K2)}let ln=y=>{try{Wn(y)}catch(D){Br(D)}};function Wn(y){if(!Dt)return;let D=y-I>4e3;if(D&&y-ot<30)return void requestAnimationFrame(ln);D||w(y-ot);let N=Math.min(.5,(y-ot)/1e3||.016);ot=y,st+=Math.min(N,.1);let O=k(),K=O-Et;Et+=K*(1-Math.exp(-N*5.5)),Math.abs(K)<2e-4&&(Et=O),Mt=Or(Et);let J=1-Math.exp(-N*3),gt=St,dt=tt;if(St+=(nt-St)*J,tt+=(yt-tt)*J,et(Mt,st,Et),Vt(Mt,N),ie(N),ee(Et,Mt),Ee(N),i.dataset.kadr=++mt,mt===1){if(e)throw Error(e);Q.classList.add("gotov"),setTimeout(zs,60)}if(!H&&Et>1.06&&Et<1.4&&(H=!0,$o()),At=Math.abs(O-Et)>1e-4||Lt.length||pe||Math.abs(St-gt)+Math.abs(tt-dt)>2e-4||Et<8||Et>8.84||Re.zhivo?0:At+1,At>4||document.hidden){Dt=!1;return}requestAnimationFrame(ln)}let vi=location.hash==="#kadr";function gn(){At=0,I=performance.now(),!(vi||Dt||document.hidden||!ae)&&(Dt=!0,ot=I,requestAnimationFrame(ln))}let Br=y=>{console.warn(y),Dt=!1,Bs.className="static"};function $o(){if(Gt)return;let y=0,D=15,N=$t?.1:.2,O=$t?-.42:-.44,K=setInterval(()=>{if(Gt||y>=D)return clearInterval(K);let J=y/D*6.283,gt=y/D;Fe(N+Math.cos(J*1)*($t?.26:.13)*gt,O+Math.sin(J)*.13*gt,4.2,!0),y++},70)}async function zs(){if(zt)return;zt=!0;let y=$t?"-m":"";for(let[D,N,O,K]of[["zPryzhok","n-pryzhok"],["zOmul","omul"],["zSmotrit","n-smotrit"],["tTorec","torec",!0,4],["tNerpa","nerpa"],["zSpina","n-spina"],["tGub","gubki"],["tGubG","gubki-g"],["tKam","kamni",!0,4],["tKamG","kamni-g",!0],["zGubka","v3"],["zDrap","v0"],["zKlad","v2"],["zHarius","harius"],["tDno","dno"],["tDnoG","dno-g"],["zSig","sig"],["zOsetr","osetr"],["zShiro","shirokolobka"],["zBoko","bokoplav"],["zUlitka","ulitka"],["tDno2","dno2"],["tDno2G","dno2-g"],["zGolom","golomyanka"],["tNoch","nebo"],["tShA","yurty"],["tShB","shater-b"],["tShC","shater-c"],["tYurta","yurta"],["tYurtaG","yurta-g"],["tPoydem","poydem"+y]])await a(o[D],N,O,K),vi||await new Promise(J=>setTimeout(J,24));t.compileAsync&&!vi&&(await t.compileAsync(d,u),await t.compileAsync(Re.S2,Re.K2)),Bs.dataset.vse=1,gn()}let _=es("#ruka"),L=y=>{nt=y.clientX/ae*2-1,yt=1-y.clientY/U*2};addEventListener("pointermove",y=>{L(y),Wt!==null&&y.buttons&&(le+=Math.abs(y.clientX-Wt),le>6&&Re.tyani(y.clientX-Wt),Wt=y.clientX),Tt=!0,(y.pointerType==="mouse"||y.buttons)&&(!y.target.closest||!y.target.closest("form,header"))&&Fe(nt,yt),gn()},{passive:!0}),addEventListener("click",y=>{le>12&&y.detail&&y.target.closest?.(".zh")&&(y.stopPropagation(),y.preventDefault()),le=0},!0),addEventListener("pointerdown",y=>{le=0,y.target.closest?.(".zh")&&(Wt=y.clientX)}),_.addEventListener("click",y=>{Re.tap(y.clientX,y.clientY),gn()}),addEventListener("pointerup",()=>Wt=null),addEventListener("pointercancel",()=>Wt=null),_.addEventListener("pointerdown",y=>{L(y),Wt=y.clientX,Tt=!0,Fe(nt,yt,3),gn()});let Z=0,V=-.35;_.addEventListener("keydown",y=>{let D={ArrowLeft:[-.07,0],ArrowRight:[.07,0],ArrowUp:[0,.08],ArrowDown:[0,-.08]}[y.key];!D||Mt>1.35||(y.preventDefault(),Z=En(Z+D[0],-.9,.9),V=En(V+D[1],-.9,.5),nt=Z*.5,yt=V*.5,Fe(Z,V,3.4))}),addEventListener("scroll",gn,{passive:!0}),document.addEventListener("visibilitychange",gn);let W=0;addEventListener("resize",()=>{if($t&&innerWidth===W&&Math.abs(innerHeight-U)<130){U=innerHeight;return}W=innerWidth,x()}),document.querySelectorAll('a[href^="#"]').forEach(y=>y.addEventListener("click",D=>{let N=es(y.hash);if(!N)return;D.preventDefault();let O=_t.indexOf(N);Q.classList.add("skachok"),setTimeout(()=>{scrollTo(0,xe[O]+be[O]*(O===0||O>8?0:O===6?.3:.2)),Et=k(),Mt=Or(Et),gn(),setTimeout(()=>Q.classList.remove("skachok"),120),O===9?(xt(es("#forma"),1),es("#imya").focus({preventScroll:!0})):_.focus({preventScroll:!0})},300)})),i.addEventListener("webglcontextlost",y=>{y.preventDefault(),Br("\u043A\u043E\u043D\u0442\u0435\u043A\u0441\u0442 \u043F\u043E\u0442\u0435\u0440\u044F\u043D")}),await Promise.all([a(o.tLed,"led",!0,s),a(o.tPuz,"puzyri",!0,4),a(o.tDen,innerWidth<700?"gory-m":"gory"),a(o.tLico,"lico")]),vi&&(await zs(),window.kadrP=(y,D=3,N)=>{let O=Math.min(9,y|0);if(scrollTo(0,xe[O]+(y-O)*be[O]),Et=y,Mt=Or(y),St=nt,tt=yt,et(Mt,D,y),Lt=[],N)for(let[J,gt,dt]of N)Pe=null,Fe(J,gt,9),Lt.length&&(Lt[Lt.length-1].t=2,dt&&(Lt[Lt.length-1].r*=dt));pe=!0;for(let J=0;J<9;J++)Vt(Mt,1);ie(0),ee(y,Mt);let K=window.KSH||40;for(let J=0;J<K;J++)st=D-(K-J)*.05,J<K-1&&Re.kadr({p:y,t:st,dt:.05,dver:null,gor:U/2,mx:nt,my:yt,nr:null,gl:Wc-u.position.y});return st=D,Ee(.05),t.getContext().readPixels(0,0,1,1,6408,5121,new Uint8Array(4)),Q.classList.add("gotov"),e}),x(),Et=k(),Mt=Or(Et),W=innerWidth,new ResizeObserver(()=>{let y=scrollY;xe=_t.map(D=>D.getBoundingClientRect().top+y),be=_t.map(D=>D.offsetHeight)}).observe(Q)}Bs.className==="live"&&ux().catch(i=>{console.error(i),Bs.className="static"});})();
