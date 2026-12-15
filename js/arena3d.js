/* Bad Chemistry's 3D arena, built by tools/arena3d/build.mjs from tools/arena3d/arena3d.mjs with three.js 0.187.0 (MIT, notice at the end). Don't edit: rebuild. */
(()=>{var jd=0,Uh=1,Kd=2;var Zs=1,Jd=2,Jr=3,vn=0,jt=1,kt=2,Ji=0,Yr=1,Oh=2,kh=3,Bh=4,xi=5;var En=100,Yd=101,Zd=102,$d=103,Qd=104,Zr=200,Qt=201,ep=202,tp=203,zh=204,Yi=205,np=206,ip=207,sp=208,rp=209,ap=210,op=211,lp=212,cp=213,hp=214,pl=0,Lr=1,ml=2,Dr=3,gl=4,bl=5,xl=6,vl=7,kl=0,up=1,fp=2,vi=0,Gh=1,Hh=2,Vh=3,Wh=4,qh=5,Xh=6,lo=7,Eh="attached",dp="detached",jh=300,$s=301,$r=302,Bl=303,zl=304,Kn=1e3,qt=1001,Fr=1002,Ht=1003,Gl=1004;var Qs=1005;var wt=1006,Qr=1007;var Rn=1008;var yn=1009,Kh=1010,Jh=1011,ea=1012,Hl=1013,Fn=1014,Bn=1015,Cn=1016,Vl=1017,Wl=1018,er=1020,Yh=35902,Zh=35899,$h=1021,Qh=1022,Nn=1023,ni=1026,Zi=1027,ta=1028,ql=1029,bs=1030,Xl=1031;var jl=1033,co=33776,ho=33777,uo=33778,fo=33779,Kl=35840,Jl=35841,Yl=35842,Zl=35843,$l=36196,Ql=37492,ec=37496,tc=37488,nc=37489,po=37490,ic=37491,sc=37808,rc=37809,ac=37810,oc=37811,lc=37812,cc=37813,hc=37814,uc=37815,fc=37816,dc=37817,pc=37818,mc=37819,gc=37820,bc=37821,xc=36492,vc=36494,yc=36495,_c=36283,Mc=36284,mo=36285,wc=36286,Sc=2200,Tc=2201,pp=2202,ks=2300,Bs=2301,fl=2302,Rh=2303,Ns=2400,Us=2401,ka=2402,Ac=2500,mp=2501,eu=0,go=1,na=2,gp=3200,tu=3201;var bo=0,bp=1,en="",We="srgb",Tn="srgb-linear",Ba="linear",Rt="srgb";var dl=7680;var xp=519,vp=512,yp=513,_p=514,xo=515,Mp=516,wp=517,nu=518,iu=519,su=35044,tr=35048;var ru="300 es",jn=2e3,Nr=2001;function H0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function V0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sp(){let i=Ur("canvas");return i.style.display="block",i}var rd={},Or=null;function za(...i){let e="THREE."+i.shift();Or?Or("log",e,...i):console.log(e,...i)}function Tp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ye(...i){i=Tp(i);let e="THREE."+i.shift();if(Or)Or("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function it(...i){i=Tp(i);let e="THREE."+i.shift();if(Or)Or("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Os(...i){let e=i.join(" ");e in rd||(rd[e]=!0,Ye(...i))}function Ap(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ep={[pl]:pl,[ml]:xl,[gl]:gl,[Dr]:bl,[Lr]:Lr,[xl]:ml,[vl]:vl,[bl]:Dr},ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ad=1234567,Ua=Math.PI/180,zs=180/Math.PI;function yi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]+"-"+bn[e&255]+bn[e>>8&255]+"-"+bn[e>>16&15|64]+bn[e>>24&255]+"-"+bn[t&63|128]+bn[t>>8&255]+"-"+bn[t>>16&255]+bn[t>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function xt(i,e,t){return Math.max(e,Math.min(t,i))}function au(i,e){return(i%e+e)%e}function W0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function q0(i,e,t){return i!==e?(t-i)/(e-i):0}function Oa(i,e,t){return(1-t)*i+t*e}function X0(i,e,t,n){return Oa(i,e,1-Math.exp(-t*n))}function j0(i,e=1){return e-Math.abs(au(i,e*2)-e)}function K0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function J0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Y0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Z0(i,e){return i+Math.random()*(e-i)}function $0(i){return i*(.5-Math.random())}function Q0(i){i!==void 0&&(ad=i);let e=ad+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function eg(i){return i*Ua}function tg(i){return i*zs}function ng(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ig(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ou(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function sg(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*d,o*h,o*c);break;default:Ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ec(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lu(i,e){if(e.constructor===Float32Array)return i;let t=Ec(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function cu(i,e){if(e.constructor===Float32Array)return i;let t=Ec(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Rc={DEG2RAD:Ua,RAD2DEG:zs,generateUUID:yi,clamp:xt,euclideanModulo:au,mapLinear:W0,inverseLerp:q0,lerp:Oa,damp:X0,pingpong:j0,smoothstep:K0,smootherstep:J0,randInt:Y0,randFloat:Z0,randFloatSpread:$0,seededRandom:Q0,degToRad:eg,radToDeg:tg,isPowerOfTwo:ng,ceilPowerOfTwo:ig,floorPowerOfTwo:ou,setQuaternionFromProperEuler:sg,normalize:cu,denormalize:lu},pu=class pu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};pu.prototype.isVector2=!0;var Qe=pu,Ct=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],g=r[a+2],b=r[a+3];if(u!==b||l!==f||c!==d||h!==g){let m=l*f+c*d+h*g+u*b;m<0&&(f=-f,d=-d,g=-g,b=-b,m=-m);let p=1-o;if(m<.9995){let v=Math.acos(m),_=Math.sin(v);p=Math.sin(p*v)/_,o=Math.sin(o*v)/_,l=l*p+f*o,c=c*p+d*o,h=h*p+g*o,u=u*p+b*o}else{l=l*p+f*o,c=c*p+d*o,h=h*p+g*o,u=u*p+b*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-o*d,e[t+2]=c*g+h*d+o*f-l*u,e[t+3]=h*g-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},mu=class mu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(od.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(od.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nh.copy(this).projectOnVector(e),this.sub(nh)}reflect(e){return this.sub(nh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};mu.prototype.isVector3=!0;var R=mu,nh=new R,od=new Ct,gu=class gu{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],b=s[0],m=s[3],p=s[6],v=s[1],_=s[4],x=s[7],M=s[2],w=s[5],y=s[8];return r[0]=a*b+o*v+l*M,r[3]=a*m+o*_+l*w,r[6]=a*p+o*x+l*y,r[1]=c*b+h*v+u*M,r[4]=c*m+h*_+u*w,r[7]=c*p+h*x+u*y,r[2]=f*b+d*v+g*M,r[5]=f*m+d*_+g*w,r[8]=f*p+d*x+g*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=u*b,e[1]=(s*c-h*n)*b,e[2]=(o*n-s*a)*b,e[3]=f*b,e[4]=(h*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=d*b,e[7]=(n*l-c*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Os("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ih.makeScale(e,t)),this}rotate(e){return Os("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ih.makeRotation(-e)),this}translate(e,t){return Os("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ih.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};gu.prototype.isMatrix3=!0;var rt=gu,ih=new rt,ld=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cd=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rg(){let i={enabled:!0,workingColorSpace:Tn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Rt&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Rt&&(s.r=Ir(s.r),s.g=Ir(s.g),s.b=Ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===en?Ba:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Tn]:{primaries:e,whitePoint:n,transfer:Ba,toXYZ:ld,fromXYZ:cd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:e,whitePoint:n,transfer:Rt,toXYZ:ld,fromXYZ:cd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:We}}}),i}var mt=rg();function zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var dr,yl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{dr===void 0&&(dr=Ur("canvas")),dr.width=e.width,dr.height=e.height;let s=dr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=dr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ur("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=zi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(zi(t[n]/255)*255):t[n]=zi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ag=0,Gs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=yi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(sh(s[a].image)):r.push(sh(s[a]))}else r=sh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function sh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var og=0,rh=new R,Vt=class i extends ii{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=qt,s=qt,r=wt,a=Rn,o=Nn,l=yn,c=i.DEFAULT_ANISOTROPY,h=en){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=yi(),this.name="",this.source=new Gs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Qe(0,0),this.repeat=new Qe(1,1),this.center=new Qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rh).x}get height(){return this.source.getSize(rh).y}get depth(){return this.source.getSize(rh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kn:e.x=e.x-Math.floor(e.x);break;case qt:e.x=e.x<0?0:1;break;case Fr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kn:e.y=e.y-Math.floor(e.y);break;case qt:e.y=e.y<0?0:1;break;case Fr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=jh;Vt.DEFAULT_ANISOTROPY=1;var bu=class bu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],b=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+b)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,x=(d+1)/2,M=(p+1)/2,w=(h+f)/4,y=(u+b)/4,T=(g+m)/4;return _>x&&_>M?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=w/n,r=y/n):x>M?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=w/s,r=T/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=y/r,s=T/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(u-b)*(u-b)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-b)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this.w=xt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this.w=xt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};bu.prototype.isVector4=!0;var ht=bu,_l=class extends ii{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Vt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Gs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends _l{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ga=class extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=qt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ml=class extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=qt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ol=class Ol{constructor(e,t,n,s,r,a,o,l,c,h,u,f,d,g,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,d,g,b,m)}set(e,t,n,s,r,a,o,l,c,h,u,f,d,g,b,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=b,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ol().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/pr.setFromMatrixColumn(e,0).length(),r=1/pr.setFromMatrixColumn(e,1).length(),a=1/pr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,g=o*h,b=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-b*c,t[9]=-o*l,t[2]=b-f*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,b=c*u;t[0]=f+b*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=b+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,b=c*u;t[0]=f-b*o,t[4]=-a*u,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=b-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*u,g=o*h,b=o*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+b,t[1]=l*u,t[5]=b*c+f,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,g=o*l,b=o*c;t[0]=l*h,t[4]=b-f*u,t[8]=g*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-b*u}else if(e.order==="XZY"){let f=a*l,d=a*c,g=o*l,b=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+b,t[5]=a*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=o*h,t[10]=b*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lg,e,cg)}lookAt(e,t,n){let s=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),os.crossVectors(n,Un),os.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),os.crossVectors(n,Un)),os.normalize(),ko.crossVectors(Un,os),s[0]=os.x,s[4]=ko.x,s[8]=Un.x,s[1]=os.y,s[5]=ko.y,s[9]=Un.y,s[2]=os.z,s[6]=ko.z,s[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],b=n[6],m=n[10],p=n[14],v=n[3],_=n[7],x=n[11],M=n[15],w=s[0],y=s[4],T=s[8],F=s[12],C=s[1],N=s[5],U=s[9],K=s[13],D=s[2],z=s[6],$=s[10],Y=s[14],W=s[3],O=s[7],q=s[11],L=s[15];return r[0]=a*w+o*C+l*D+c*W,r[4]=a*y+o*N+l*z+c*O,r[8]=a*T+o*U+l*$+c*q,r[12]=a*F+o*K+l*Y+c*L,r[1]=h*w+u*C+f*D+d*W,r[5]=h*y+u*N+f*z+d*O,r[9]=h*T+u*U+f*$+d*q,r[13]=h*F+u*K+f*Y+d*L,r[2]=g*w+b*C+m*D+p*W,r[6]=g*y+b*N+m*z+p*O,r[10]=g*T+b*U+m*$+p*q,r[14]=g*F+b*K+m*Y+p*L,r[3]=v*w+_*C+x*D+M*W,r[7]=v*y+_*N+x*z+M*O,r[11]=v*T+_*U+x*$+M*q,r[15]=v*F+_*K+x*Y+M*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],b=e[7],m=e[11],p=e[15],v=l*d-c*f,_=o*d-c*u,x=o*f-l*u,M=a*d-c*h,w=a*f-l*h,y=a*u-o*h;return t*(b*v-m*_+p*x)-n*(g*v-m*M+p*w)+s*(g*_-b*M+p*y)-r*(g*x-b*w+m*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],b=e[13],m=e[14],p=e[15],v=t*o-n*a,_=t*l-s*a,x=t*c-r*a,M=n*l-s*o,w=n*c-r*o,y=s*c-r*l,T=h*b-u*g,F=h*m-f*g,C=h*p-d*g,N=u*m-f*b,U=u*p-d*b,K=f*p-d*m,D=v*K-_*U+x*N+M*C-w*F+y*T;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/D;return e[0]=(o*K-l*U+c*N)*z,e[1]=(s*U-n*K-r*N)*z,e[2]=(b*y-m*w+p*M)*z,e[3]=(f*w-u*y-d*M)*z,e[4]=(l*C-a*K-c*F)*z,e[5]=(t*K-s*C+r*F)*z,e[6]=(m*x-g*y-p*_)*z,e[7]=(h*y-f*x+d*_)*z,e[8]=(a*U-o*C+c*T)*z,e[9]=(n*C-t*U-r*T)*z,e[10]=(g*w-b*x+p*v)*z,e[11]=(u*x-h*w-d*v)*z,e[12]=(o*F-a*N-l*T)*z,e[13]=(t*N-n*F+s*T)*z,e[14]=(b*_-g*M-m*v)*z,e[15]=(h*M-u*_+f*v)*z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,b=a*h,m=a*u,p=o*u,v=l*c,_=l*h,x=l*u,M=n.x,w=n.y,y=n.z;return s[0]=(1-(b+p))*M,s[1]=(d+x)*M,s[2]=(g-_)*M,s[3]=0,s[4]=(d-x)*w,s[5]=(1-(f+p))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(g+_)*y,s[9]=(m-v)*y,s[10]=(1-(f+b))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=pr.set(s[0],s[1],s[2]).length(),o=pr.set(s[4],s[5],s[6]).length(),l=pr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),$n.copy(this);let c=1/a,h=1/o,u=1/l;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=u,$n.elements[9]*=u,$n.elements[10]*=u,t.setFromRotationMatrix($n),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=jn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,b;if(l)g=r/(a-r),b=a*r/(a-r);else if(o===jn)g=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===Nr)g=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=jn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,b;if(l)g=1/(a-r),b=a/(a-r);else if(o===jn)g=-2/(a-r),b=-(a+r)/(a-r);else if(o===Nr)g=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ol.prototype.isMatrix4=!0;var ze=Ol,pr=new R,$n=new ze,lg=new R(0,0,0),cg=new R(1,1,1),os=new R,ko=new R,Un=new R,hd=new ze,ud=new Ct,cn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(xt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ud.setFromEuler(this),this.setFromQuaternion(ud,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";var Ha=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},hg=0,fd=new R,mr=new Ct,Li=new ze,Bo=new R,Sa=new R,ug=new R,fg=new Ct,dd=new R(1,0,0),pd=new R(0,1,0),md=new R(0,0,1),gd={type:"added"},dg={type:"removed"},gr={type:"childadded",child:null},ah={type:"childremoved",child:null},Mt=class i extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new R,t=new cn,n=new Ct,s=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ze},normalMatrix:{value:new rt}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.multiply(mr),this}rotateOnWorldAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.premultiply(mr),this}rotateX(e){return this.rotateOnAxis(dd,e)}rotateY(e){return this.rotateOnAxis(pd,e)}rotateZ(e){return this.rotateOnAxis(md,e)}translateOnAxis(e,t){return fd.copy(e).applyQuaternion(this.quaternion),this.position.add(fd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dd,e)}translateY(e){return this.translateOnAxis(pd,e)}translateZ(e){return this.translateOnAxis(md,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Bo.copy(e):Bo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(Sa,Bo,this.up):Li.lookAt(Bo,Sa,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),mr.setFromRotationMatrix(Li),this.quaternion.premultiply(mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gd),gr.child=e,this.dispatchEvent(gr),gr.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dg),ah.child=e,this.dispatchEvent(ah),ah.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gd),gr.child=e,this.dispatchEvent(gr),gr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,e,ug),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,fg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Mt.DEFAULT_UP=new R(0,1,0);Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ut=class extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}},pg={type:"move"},kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),p=this._getHandJoint(c,b);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ut;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Rp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},zo={h:0,s:0,l:0};function oh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var De=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=We){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=au(e,1),t=xt(t,0,1),n=xt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=oh(a,r,e+1/3),this.g=oh(a,r,e),this.b=oh(a,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=We){function n(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=We){let n=Rp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}copyLinearToSRGB(e){return this.r=Ir(e.r),this.g=Ir(e.g),this.b=Ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=We){return mt.workingToColorSpace(xn.copy(this),e),Math.round(xt(xn.r*255,0,255))*65536+Math.round(xt(xn.g*255,0,255))*256+Math.round(xt(xn.b*255,0,255))}getHexString(e=We){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(xn.copy(this),t);let n=xn.r,s=xn.g,r=xn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=We){mt.workingToColorSpace(xn.copy(this),e);let t=xn.r,n=xn.g,s=xn.b;return e!==We?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ls),this.setHSL(ls.h+e,ls.s+t,ls.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ls),e.getHSL(zo);let n=Oa(ls.h,zo.h,t),s=Oa(ls.s,zo.s,t),r=Oa(ls.l,zo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new De;De.NAMES=Rp;var pi=class extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Qn=new R,Di=new R,lh=new R,Fi=new R,br=new R,xr=new R,bd=new R,ch=new R,hh=new R,uh=new R,fh=new ht,dh=new ht,ph=new ht,ki=class i{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Qn.subVectors(e,t),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Qn.subVectors(s,t),Di.subVectors(n,t),lh.subVectors(e,t);let a=Qn.dot(Qn),o=Qn.dot(Di),l=Qn.dot(lh),c=Di.dot(Di),h=Di.dot(lh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fi.x),l.addScaledVector(a,Fi.y),l.addScaledVector(o,Fi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return fh.setScalar(0),dh.setScalar(0),ph.setScalar(0),fh.fromBufferAttribute(e,t),dh.fromBufferAttribute(e,n),ph.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(fh,r.x),a.addScaledVector(dh,r.y),a.addScaledVector(ph,r.z),a}static isFrontFacing(e,t,n,s){return Qn.subVectors(n,t),Di.subVectors(e,t),Qn.cross(Di).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),Qn.cross(Di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;br.subVectors(s,n),xr.subVectors(r,n),ch.subVectors(e,n);let l=br.dot(ch),c=xr.dot(ch);if(l<=0&&c<=0)return t.copy(n);hh.subVectors(e,s);let h=br.dot(hh),u=xr.dot(hh);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(br,a);uh.subVectors(e,r);let d=br.dot(uh),g=xr.dot(uh);if(g>=0&&d<=g)return t.copy(r);let b=d*c-l*g;if(b<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(xr,o);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return bd.subVectors(r,s),o=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(bd,o);let p=1/(m+b+f);return a=b*p,o=f*p,t.copy(n).addScaledVector(br,a).addScaledVector(xr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Zt=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ei):ei.fromBufferAttribute(r,a),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Go.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Go.copy(n.boundingBox)),Go.applyMatrix4(e.matrixWorld),this.union(Go)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ta),Ho.subVectors(this.max,Ta),vr.subVectors(e.a,Ta),yr.subVectors(e.b,Ta),_r.subVectors(e.c,Ta),cs.subVectors(yr,vr),hs.subVectors(_r,yr),Is.subVectors(vr,_r);let t=[0,-cs.z,cs.y,0,-hs.z,hs.y,0,-Is.z,Is.y,cs.z,0,-cs.x,hs.z,0,-hs.x,Is.z,0,-Is.x,-cs.y,cs.x,0,-hs.y,hs.x,0,-Is.y,Is.x,0];return!mh(t,vr,yr,_r,Ho)||(t=[1,0,0,0,1,0,0,0,1],!mh(t,vr,yr,_r,Ho))?!1:(Vo.crossVectors(cs,hs),t=[Vo.x,Vo.y,Vo.z],mh(t,vr,yr,_r,Ho))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ni=[new R,new R,new R,new R,new R,new R,new R,new R],ei=new R,Go=new Zt,vr=new R,yr=new R,_r=new R,cs=new R,hs=new R,Is=new R,Ta=new R,Ho=new R,Vo=new R,Ls=new R;function mh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ls.fromArray(i,r);let o=s.x*Math.abs(Ls.x)+s.y*Math.abs(Ls.y)+s.z*Math.abs(Ls.z),l=e.dot(Ls),c=t.dot(Ls),h=n.dot(Ls);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Bi=mg();function mg(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function gg(i){Math.abs(i)>65504&&Ye("DataUtils.toHalfFloat(): Value out of range."),i=xt(i,-65504,65504),Bi.floatView[0]=i;let e=Bi.uint32View[0],t=e>>23&511;return Bi.baseTable[t]+((e&8388607)>>Bi.shiftTable[t])}function bg(i){let e=i>>10;return Bi.uint32View[0]=Bi.mantissaTable[Bi.offsetTable[e]+(i&1023)]+Bi.exponentTable[e],Bi.floatView[0]}var Br=class{static toHalfFloat(e){return gg(e)}static fromHalfFloat(e){return bg(e)}},Jt=new R,Wo=new Qe,xg=0,et=class extends ii{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=su,this.updateRanges=[],this.gpuType=Bn,this.version=0,this._normalizationScale=e!==void 0?Ec(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wo.fromBufferAttribute(this,t),Wo.applyMatrix3(e),this.setXY(t,Wo.x,Wo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):lu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):cu(e,this.array)}};var Va=class extends et{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Wa=class extends et{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Bt=class extends et{constructor(e,t,n){super(new Float32Array(e),t,n)}},vg=new Zt,Aa=new R,gh=new R,In=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):vg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Aa.subVectors(e,this.center);let t=Aa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Aa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Aa.copy(e.center).add(gh)),this.expandByPoint(Aa.copy(e.center).sub(gh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yg=0,Xn=new ze,bh=new Mt,Mr=new R,On=new Zt,Ea=new Zt,on=new R,vt=class i extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(H0(e)?Wa:Va)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return bh.lookAt(e),bh.updateMatrix(),this.applyMatrix4(bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Bt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ea.setFromBufferAttribute(o),this.morphTargetsRelative?(on.addVectors(On.min,Ea.min),On.expandByPoint(on),on.addVectors(On.max,Ea.max),On.expandByPoint(on)):(On.expandByPoint(Ea.min),On.expandByPoint(Ea.max))}On.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)on.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(on));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)on.fromBufferAttribute(o,c),l&&(Mr.fromBufferAttribute(e,c),on.add(Mr)),s=Math.max(s,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new et(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new R,l[F]=new R;let h=new R,u=new R,f=new R,d=new Qe,g=new Qe,b=new Qe,m=new R,p=new R;function v(F,C,N){c[F]=c[C]=c[N]=1,h.fromBufferAttribute(n,F),u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,N),d.fromBufferAttribute(r,F),g.fromBufferAttribute(r,C),b.fromBufferAttribute(r,N),u.sub(h),f.sub(h),g.sub(d),b.sub(d);let U=1/(g.x*b.y-b.x*g.y);isFinite(U)&&(m.copy(u).multiplyScalar(b.y).addScaledVector(f,-g.y).multiplyScalar(U),p.copy(f).multiplyScalar(g.x).addScaledVector(u,-b.x).multiplyScalar(U),o[F].add(m),o[C].add(m),o[N].add(m),l[F].add(p),l[C].add(p),l[N].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let F=0,C=_.length;F<C;++F){let N=_[F],U=N.start,K=N.count;for(let D=U,z=U+K;D<z;D+=3)v(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let x=new R,M=new R,w=new R,y=new R;function T(F){w.fromBufferAttribute(s,F),y.copy(w);let C=o[F];x.copy(C),x.sub(w.multiplyScalar(w.dot(C))).normalize(),M.crossVectors(y,C);let U=M.dot(l[F])<0?-1:1;a.setXYZW(F,x.x,x.y,x.z,U)}for(let F=0,C=n.count;F<C;++F)c[F]&&T(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new R,r=new R,a=new R,o=new R,l=new R,c=new R,h=new R,u=new R;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),b=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let b=0,m=l.length;b<m;b++){o.isInterleavedBufferAttribute?d=l[b]*o.data.stride+o.offset:d=l[b]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new et(f,h,u)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=su,this.updateRanges=[],this.version=0,this.uuid=yi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=xd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=xd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function xd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=yi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Sn=new R,ds=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Ec(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){za("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new et(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){za("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):lu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):cu(e,this.data.array)}},xh=new R,_g=new R,Mg=new rt,ti=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=xh.subVectors(n,t).cross(_g.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(xh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Mg.getNormalMatrix(e),s=this.coplanarPoint(xh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},wg=0,fn=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=yi(),this.name="",this.type="Material",this.blending=Yr,this.side=vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zh,this.blendDst=Yi,this.blendEquation=En,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dl,this.stencilZFail=dl,this.stencilZPass=dl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new De().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ti().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Qe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},zr=class extends fn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wr,Ra=new R,Sr=new R,Tr=new R,Ar=new Qe,Ca=new Qe,Cp=new ze,qo=new R,Pa=new R,Xo=new R,vd=new Qe,vh=new Qe,yd=new Qe,qa=class extends Mt{constructor(e=new zr){if(super(),this.isSprite=!0,this.type="Sprite",wr===void 0){wr=new vt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Hs(t,5);wr.setIndex([0,1,2,0,2,3]),wr.setAttribute("position",new ds(n,3,0,!1)),wr.setAttribute("uv",new ds(n,2,3,!1))}this.geometry=wr,this.material=e,this.center=new Qe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&it('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Sr.setFromMatrixScale(this.matrixWorld),Cp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Tr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Sr.multiplyScalar(-Tr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;jo(qo.set(-.5,-.5,0),Tr,a,Sr,s,r),jo(Pa.set(.5,-.5,0),Tr,a,Sr,s,r),jo(Xo.set(.5,.5,0),Tr,a,Sr,s,r),vd.set(0,0),vh.set(1,0),yd.set(1,1);let o=e.ray.intersectTriangle(qo,Pa,Xo,!1,Ra);if(o===null&&(jo(Pa.set(-.5,.5,0),Tr,a,Sr,s,r),vh.set(0,1),o=e.ray.intersectTriangle(qo,Xo,Pa,!1,Ra),o===null))return;let l=e.ray.origin.distanceTo(Ra);l<e.near||l>e.far||t.push({distance:l,point:Ra.clone(),uv:ki.getInterpolation(Ra,qo,Pa,Xo,vd,vh,yd,new Qe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function jo(i,e,t,n,s,r){Ar.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ca.x=r*Ar.x-s*Ar.y,Ca.y=s*Ar.x+r*Ar.y):Ca.copy(Ar),i.copy(e),i.x+=Ca.x,i.y+=Ca.y,i.applyMatrix4(Cp)}var Ui=new R,yh=new R,Ko=new R,Jo=new R,Vs=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,t),Ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){yh.copy(e).add(t).multiplyScalar(.5),Ko.copy(t).sub(e).normalize(),Jo.copy(this.origin).sub(yh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ko),o=Jo.dot(this.direction),l=-Jo.dot(Ko),c=Jo.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let b=1/h;u*=b,f*=b,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(yh).addScaledVector(Ko,f),d}intersectSphere(e,t){if(e.radius<0)return null;Ui.subVectors(e.center,this.origin);let n=Ui.dot(this.direction),s=Ui.dot(Ui)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,d=e.z-a.z,g=t.x-a.x,b=t.y-a.y,m=t.z-a.z,p=n.x-a.x,v=n.y-a.y,_=n.z-a.z,x=Math.abs(l),M=Math.abs(c),w=Math.abs(h),y,T,F,C,N,U,K,D,z,$,Y,W;if(x>=M&&x>=w?(F=l,U=u,z=g,W=p,l>=0?(y=c,T=h,C=f,N=d,K=b,D=m,$=v,Y=_):(y=h,T=c,C=d,N=f,K=m,D=b,$=_,Y=v)):M>=w?(F=c,U=f,z=b,W=v,c>=0?(y=h,T=l,C=d,N=u,K=m,D=g,$=_,Y=p):(y=l,T=h,C=u,N=d,K=g,D=m,$=p,Y=_)):(F=h,U=d,z=m,W=_,h>=0?(y=l,T=c,C=u,N=f,K=g,D=b,$=p,Y=v):(y=c,T=l,C=f,N=u,K=b,D=g,$=v,Y=p)),F===0)return null;let O=y/F,q=T/F,L=1/F,H=C-O*U,re=N-q*U,j=K-O*z,ie=D-q*z,P=$-O*W,V=Y-q*W,X=P*ie-V*j,le=H*V-re*P,ve=j*re-ie*H;if(s){if(X<0||le<0||ve<0)return null}else if((X<0||le<0||ve<0)&&(X>0||le>0||ve>0))return null;let oe=X+le+ve;if(oe===0)return null;let _e=L*(X*U+le*z+ve*W);return(oe>0?_e<0:_e>0)?null:this.at(_e/oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ft=class extends fn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_d=new ze,Ds=new Vs,Yo=new In,Md=new R,Zo=new R,$o=new R,Qo=new R,_h=new R,el=new R,wd=new R,tl=new R,ge=class extends Mt{constructor(e=new vt,t=new Ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){el.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(_h.fromBufferAttribute(u,e),a?el.addScaledVector(_h,h):el.addScaledVector(_h.sub(t),h))}t.add(el)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(r),Ds.copy(e.ray).recast(e.near),!(Yo.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere(Yo,Md)===null||Ds.origin.distanceToSquared(Md)>(e.far-e.near)**2))&&(_d.copy(r).invert(),Ds.copy(e.ray).applyMatrix4(_d),!(n.boundingBox!==null&&Ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ds)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=f.length;g<b;g++){let m=f[g],p=a[m.materialIndex],v=Math.max(m.start,d.start),_=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let x=v,M=_;x<M;x+=3){let w=o.getX(x),y=o.getX(x+1),T=o.getX(x+2);s=nl(this,p,e,n,c,h,u,w,y,T),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),b=Math.min(o.count,d.start+d.count);for(let m=g,p=b;m<p;m+=3){let v=o.getX(m),_=o.getX(m+1),x=o.getX(m+2);s=nl(this,a,e,n,c,h,u,v,_,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,b=f.length;g<b;g++){let m=f[g],p=a[m.materialIndex],v=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=v,M=_;x<M;x+=3){let w=x,y=x+1,T=x+2;s=nl(this,p,e,n,c,h,u,w,y,T),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),b=Math.min(l.count,d.start+d.count);for(let m=g,p=b;m<p;m+=3){let v=m,_=m+1,x=m+2;s=nl(this,a,e,n,c,h,u,v,_,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Sg(i,e,t,n,s,r,a,o){let l;if(e.side===jt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===vn,o),l===null)return null;tl.copy(o),tl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(tl);return c<t.near||c>t.far?null:{distance:c,point:tl.clone(),object:i}}function nl(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Zo),i.getVertexPosition(l,$o),i.getVertexPosition(c,Qo);let h=Sg(i,e,t,n,Zo,$o,Qo,wd);if(h){let u=new R;ki.getBarycoord(wd,Zo,$o,Qo,u),s&&(h.uv=ki.getInterpolatedAttribute(s,o,l,c,u,new Qe)),r&&(h.uv1=ki.getInterpolatedAttribute(r,o,l,c,u,new Qe)),a&&(h.normal=ki.getInterpolatedAttribute(a,o,l,c,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new R,materialIndex:0};ki.getNormal(Zo,$o,Qo,f.normal),h.face=f,h.barycoord=u}return h}var Ia=new ht,Sd=new ht,Td=new ht,Tg=new ht,Ad=new ze,il=new R,Mh=new In,Ed=new ze,wh=new Vs,Xa=class extends ge{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Eh,this.bindMatrix=new ze,this.bindMatrixInverse=new ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Zt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,il),this.boundingBox.expandByPoint(il)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new In),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,il),this.boundingSphere.expandByPoint(il)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mh.copy(this.boundingSphere),Mh.applyMatrix4(s),e.ray.intersectsSphere(Mh)!==!1&&(Ed.copy(s).invert(),wh.copy(e.ray).applyMatrix4(Ed),!(this.boundingBox!==null&&wh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,wh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Eh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===dp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ye("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Sd.fromBufferAttribute(s.attributes.skinIndex,e),Td.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ia.copy(t),t.set(0,0,0,0)):(Ia.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ia.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Td.getComponent(r);if(a!==0){let o=Sd.getComponent(r);Ad.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Tg.copy(Ia).applyMatrix4(Ad),a)}}return t.isVector4&&(t.w=Ia.w),t.applyMatrix4(this.bindMatrixInverse)}},Gr=class extends Mt{constructor(){super(),this.isBone=!0,this.type="Bone"}},si=class extends Vt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Ht,h=Ht,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Rd=new ze,Ag=new ze,ja=class i{constructor(e=[],t=[]){this.uuid=yi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ye("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Ag;Rd.multiplyMatrices(o,t[r]),Rd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new si(t,e,e,Nn,Bn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ye("Skeleton: No bone found with UUID:",r),a=new Gr),this.bones.push(a),this.boneInverses.push(new ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},kn=class extends et{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Er=new ze,Cd=new ze,sl=[],Pd=new Zt,Eg=new ze,La=new ge,Da=new In,Gi=class extends ge{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new kn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Eg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Er),Pd.copy(e.boundingBox).applyMatrix4(Er),this.boundingBox.union(Pd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new In),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Er),Da.copy(e.boundingSphere).applyMatrix4(Er),this.boundingSphere.union(Da)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(La.geometry=this.geometry,La.material=this.material,La.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Da.copy(this.boundingSphere),Da.applyMatrix4(n),e.ray.intersectsSphere(Da)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Er),Cd.multiplyMatrices(n,Er),La.matrixWorld=Cd,La.raycast(e,sl);for(let a=0,o=sl.length;a<o;a++){let l=sl[a];l.instanceId=r,l.object=this,t.push(l)}sl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new kn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new si(new Float32Array(s*this.count),s,this.count,ta,Bn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Fs=new In,Rg=new Qe(.5,.5),rl=new R,ps=class{constructor(e=new ti,t=new ti,n=new ti,s=new ti,r=new ti,a=new ti){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=jn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],b=r[9],m=r[10],p=r[11],v=r[12],_=r[13],x=r[14],M=r[15];if(s[0].setComponents(c-a,d-h,p-g,M-v).normalize(),s[1].setComponents(c+a,d+h,p+g,M+v).normalize(),s[2].setComponents(c+o,d+u,p+b,M+_).normalize(),s[3].setComponents(c-o,d-u,p-b,M-_).normalize(),n)s[4].setComponents(l,f,m,x).normalize(),s[5].setComponents(c-l,d-f,p-m,M-x).normalize();else if(s[4].setComponents(c-l,d-f,p-m,M-x).normalize(),t===jn)s[5].setComponents(c+l,d+f,p+m,M+x).normalize();else if(t===Nr)s[5].setComponents(l,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(e){Fs.center.set(0,0,0);let t=Rg.distanceTo(e.center);return Fs.radius=.7071067811865476+t,Fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(rl.x=s.normal.x>0?e.max.x:e.min.x,rl.y=s.normal.y>0?e.max.y:e.min.y,rl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(rl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Id=new ze,wl=class i{constructor(){this.coordinateSystem=jn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Id.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ps),n[s].setFromProjectionMatrix(Id,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ps),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Hr=class extends fn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Sl=new R,Tl=new R,Ld=new ze,Fa=new Vs,al=new In,Sh=new R,Dd=new R,Ws=class extends Mt{constructor(e=new vt,t=new Hr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Sl.fromBufferAttribute(t,s-1),Tl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Sl.distanceTo(Tl);e.setAttribute("lineDistance",new Bt(n,1))}else Ye("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),al.copy(n.boundingSphere),al.applyMatrix4(s),al.radius+=r,e.ray.intersectsSphere(al)===!1)return;Ld.copy(s).invert(),Fa.copy(e.ray).applyMatrix4(Ld);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let b=d,m=g-1;b<m;b+=c){let p=h.getX(b),v=h.getX(b+1),_=ol(this,e,Fa,l,p,v,b);_&&t.push(_)}if(this.isLineLoop){let b=h.getX(g-1),m=h.getX(d),p=ol(this,e,Fa,l,b,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let b=d,m=g-1;b<m;b+=c){let p=ol(this,e,Fa,l,b,b+1,b);p&&t.push(p)}if(this.isLineLoop){let b=ol(this,e,Fa,l,g-1,d,g-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ol(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Sl.fromBufferAttribute(o,s),Tl.fromBufferAttribute(o,r),t.distanceSqToSegment(Sl,Tl,Sh,Dd)>n)return;Sh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Sh);if(!(c<e.near||c>e.far))return{distance:c,point:Dd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Fd=new R,Nd=new R,Ka=class extends Ws{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Fd.fromBufferAttribute(t,s),Nd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Fd.distanceTo(Nd);e.setAttribute("lineDistance",new Bt(n,1))}else Ye("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ja=class extends Ws{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Vr=class extends fn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ud=new ze,Ch=new Vs,ll=new In,cl=new R,qs=class extends Mt{constructor(e=new vt,t=new Vr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ll.copy(n.boundingSphere),ll.applyMatrix4(s),ll.radius+=r,e.ray.intersectsSphere(ll)===!1)return;Ud.copy(s).invert(),Ch.copy(e.ray).applyMatrix4(Ud);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,b=d;g<b;g++){let m=c.getX(g);cl.fromBufferAttribute(u,m),Od(cl,m,l,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,b=d;g<b;g++)cl.fromBufferAttribute(u,g),Od(cl,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Od(i,e,t,n,s,r,a){let o=Ch.distanceSqToPoint(i);if(o<t){let l=new R;Ch.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ya=class extends Vt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Ht,this.minFilter=Ht,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new Gs(Object.assign({},e.image)),this}};var Za=class extends Vt{constructor(e=[],t=$s,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},An=class extends Vt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Jn=class extends Vt{constructor(e,t,n=Fn,s,r,a,o=Ht,l=Ht,c,h=ni,u=1){if(h!==ni&&h!==Zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},$a=class extends Jn{constructor(e,t=Fn,n=$s,s,r,a=Ht,o=Ht,l,c=ni){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Qa=class extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Tt=class i extends vt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(u,2));function g(b,m,p,v,_,x,M,w,y,T,F){let C=x/y,N=M/T,U=x/2,K=M/2,D=w/2,z=y+1,$=T+1,Y=0,W=0,O=new R;for(let q=0;q<$;q++){let L=q*N-K;for(let H=0;H<z;H++){let re=H*C-U;O[b]=re*v,O[m]=L*_,O[p]=D,c.push(O.x,O.y,O.z),O[b]=0,O[m]=0,O[p]=w>0?1:-1,h.push(O.x,O.y,O.z),u.push(H/y),u.push(1-q/T),Y+=1}}for(let q=0;q<T;q++)for(let L=0;L<y;L++){let H=f+L+z*q,re=f+L+z*(q+1),j=f+(L+1)+z*(q+1),ie=f+(L+1)+z*q;l.push(H,re,ie),l.push(re,j,ie),W+=6}o.addGroup(d,W,F),d+=W,f+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Xt=class i extends vt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,b=[],m=n/2,p=0;v(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Bt(u,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(d,2));function v(){let x=new R,M=new R,w=0,y=(t-e)/n;for(let T=0;T<=r;T++){let F=[],C=T/r,N=C*(t-e)+e;for(let U=0;U<=s;U++){let K=U/s,D=K*l+o,z=Math.sin(D),$=Math.cos(D);M.x=N*z,M.y=-C*n+m,M.z=N*$,u.push(M.x,M.y,M.z),x.set(z,y,$).normalize(),f.push(x.x,x.y,x.z),d.push(K,1-C),F.push(g++)}b.push(F)}for(let T=0;T<s;T++)for(let F=0;F<r;F++){let C=b[F][T],N=b[F+1][T],U=b[F+1][T+1],K=b[F][T+1];(e>0||F!==0)&&(h.push(C,N,K),w+=3),(t>0||F!==r-1)&&(h.push(N,U,K),w+=3)}c.addGroup(p,w,0),p+=w}function _(x){let M=g,w=new Qe,y=new R,T=0,F=x===!0?e:t,C=x===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*C,0),f.push(0,C,0),d.push(.5,.5),g++;let N=g;for(let U=0;U<=s;U++){let D=U/s*l+o,z=Math.cos(D),$=Math.sin(D);y.x=F*$,y.y=m*C,y.z=F*z,u.push(y.x,y.y,y.z),f.push(0,C,0),w.x=z*.5+.5,w.y=$*.5*C+.5,d.push(w.x,w.y),g++}for(let U=0;U<s;U++){let K=M+U,D=N+U;x===!0?h.push(D,D+1,K):h.push(D+1,D,K),T+=3}c.addGroup(p,T,x===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Wr=class i extends Xt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var dn=class i extends vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],g=[],b=[],m=[];for(let p=0;p<h;p++){let v=p*f-a;for(let _=0;_<c;_++){let x=_*u-r;g.push(x,-v,0),b.push(0,0,1),m.push(_/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let _=v+c*p,x=v+c*(p+1),M=v+1+c*(p+1),w=v+1+c*p;d.push(_,x,w),d.push(x,M,w)}this.setIndex(d),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(b,3)),this.setAttribute("uv",new Bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Xs=class i extends vt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new R,f=new R,d=[],g=[],b=[],m=[];for(let p=0;p<=n;p++){let v=[],_=p/n,x=a+_*o,M=e*Math.cos(x),w=Math.sqrt(e*e-M*M),y=0;p===0&&a===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){let F=T/t,C=s+F*r;u.x=-w*Math.cos(C),u.y=M,u.z=w*Math.sin(C),g.push(u.x,u.y,u.z),f.copy(u).normalize(),b.push(f.x,f.y,f.z),m.push(F+y,1-_),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let _=h[p][v+1],x=h[p][v],M=h[p+1][v],w=h[p+1][v+1];(p!==0||a>0)&&d.push(_,x,w),(p!==n-1||l<Math.PI)&&d.push(x,M,w)}this.setIndex(d),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(b,3)),this.setAttribute("uv",new Bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ln=class i extends vt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new R,d=new R,g=new R;for(let b=0;b<=n;b++){let m=a+b/n*o;for(let p=0;p<=s;p++){let v=p/s*r;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),g.subVectors(d,f).normalize(),h.push(g.x,g.y,g.z),u.push(p/s),u.push(b/n)}}for(let b=1;b<=n;b++)for(let m=1;m<=s;m++){let p=(s+1)*b+m-1,v=(s+1)*(b-1)+m-1,_=(s+1)*(b-1)+m,x=(s+1)*b+m;l.push(p,v,x),l.push(v,_,x)}this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var eo=class extends fn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new De(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function nr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(kd(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(kd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function _n(i){let e={};for(let t=0;t<i.length;t++){let n=nr(i[t]);for(let s in n)e[s]=n[s]}return e}function kd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Cg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function hu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var Pp={clone:nr,merge:_n},Pg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ig=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nt=class extends fn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pg,this.fragmentShader=Ig,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=nr(e.uniforms),this.uniformsGroups=Cg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new De().setHex(s.value);break;case"v2":this.uniforms[n].value=new Qe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new R().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ht().fromArray(s.value);break;case"m3":this.uniforms[n].value=new rt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ze().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Al=class extends Nt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ct=class extends fn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bo,this.normalScale=new Qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$t=class extends ct{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Qe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return xt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Os('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Os('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var to=class extends fn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bo,this.normalScale=new Qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=kl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ms=class extends fn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},El=class extends fn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Na(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Lg(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Bd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Dg(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var mi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Rl=class extends mi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ns,endingEnd:Ns}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Us:r=e,o=2*t-n;break;case ka:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Us:a=e,l=2*n-t;break;case ka:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),b=g*g,m=b*g,p=-f*m+2*f*b-f*g,v=(1+f)*m+(-1.5-2*f)*b+(-.5+f)*g+1,_=(-1-d)*m+(1.5+d)*b+.5*g,x=d*m-d*b;for(let M=0;M!==o;++M)r[M]=p*a[h+M]+v*a[c+M]+_*a[l+M]+x*a[u+M];return r}},no=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Cl=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Pl=class extends mi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(s-t),b=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*b+a[l+m]*g;return r}let f=o*2,d=e-1;for(let g=0;g!==o;++g){let b=a[c+g],m=a[l+g],p=d*f+g*2,v=u[p],_=u[p+1],x=e*f+g*2,M=h[x],w=h[x+1],y=Ng(n,t,v,M,s);r[g]=Ip(y,b,_,w,m)}return r}};function Ip(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Fg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Ng(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Ip(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Fg(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Dn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fs(t,this.TimeBufferType),this.values=fs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fs(e.times,Array),values:fs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Na(e.settings)&&(n.settings={inTangents:fs(e.settings.inTangents,Array),outTangents:fs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new no(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Pl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ks:t=this.InterpolantFactoryMethodDiscrete;break;case Bs:t=this.InterpolantFactoryMethodLinear;break;case fl:t=this.InterpolantFactoryMethodSmooth;break;case Rh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ye("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ks;case this.InterpolantFactoryMethodLinear:return Bs;case this.InterpolantFactoryMethodSmooth:return fl;case this.InterpolantFactoryMethodBezier:return Rh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Na(this.settings)&&(zd(this.settings.inTangents,e),zd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Na(this.settings)&&(Gd(this.settings.inTangents,e),Gd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(it("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(it("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){it("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){it("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&V0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){it("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===fl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let b=t[u+g];if(b!==t[f+g]||b!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Na(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function zd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Gd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=Bs;var Hi=class extends Dn{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="bool";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=ks;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var io=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};io.prototype.ValueTypeName="color";var Vi=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};Vi.prototype.ValueTypeName="number";var Il=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ct.slerpFlat(r,0,a,c-o,a,c,l);return r}},Wi=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Il(this.times,this.values,this.getValueSize(),e)}};Wi.prototype.ValueTypeName="quaternion";Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends Dn{constructor(e,t,n){super(e,t,n)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=ks;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};gs.prototype.ValueTypeName="vector";var js=class{constructor(e="",t=-1,n=[],s=Ac){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=yi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Og(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Dn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=Lg(l);l=Bd(l,1,h),c=Bd(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Vi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Ug(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Vi;case"vector":case"vector2":case"vector3":case"vector4":return gs;case"color":return io;case"quaternion":return Wi;case"bool":case"boolean":return Hi;case"string":return qi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Og(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Ug(i.type);if(i.times===void 0){let n=[],s=[];Dg(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Na(i.settings)&&(t.settings={inTangents:fs(i.settings.inTangents,Float32Array),outTangents:fs(i.settings.outTangents,Float32Array)}),t}var di={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Hd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Hd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Hd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ll=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Lp=new Ll,gi=class{constructor(e){this.manager=e!==void 0?e:Lp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};gi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Oi={},Ph=class extends Error{constructor(e,t){super(e),this.response=t}},qr=class extends gi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=di.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Oi[e]!==void 0){Oi[e].push({onLoad:t,onProgress:n,onError:s});return}Oi[e]=[],Oi[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ye("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Oi[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,b=0,m=new ReadableStream({start(p){v();function v(){u.read().then(({done:_,value:x})=>{if(_)p.close();else{b+=x.byteLength;let M=new ProgressEvent("progress",{lengthComputable:g,loaded:b,total:d});for(let w=0,y=h.length;w<y;w++){let T=h[w];T.onProgress&&T.onProgress(M)}p.enqueue(x),v()}},_=>{p.error(_)})}}});return new Response(m)}else throw new Ph(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{di.add(`file:${e}`,c);let h=Oi[e];delete Oi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Oi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Oi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Rr=new WeakMap,Dl=class extends gi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=di.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Rr.get(a);u===void 0&&(u=[],Rr.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=Ur("img");function l(){h(),t&&t(this);let u=Rr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Rr.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),di.remove(`image:${e}`);let f=Rr.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}Rr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),di.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var so=class extends gi{constructor(e){super(e)}load(e,t,n,s){let r=new Vt,a=new Dl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ks=class extends Mt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Xr=class extends Ks{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Th=new ze,Vd=new R,Wd=new R,jr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qe(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ps,this._frameExtents=new Qe(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Vd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vd),Wd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Th.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Th,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Nr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Th)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},hl=new R,ul=new Ct,fi=new R,Js=class extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(hl,ul,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hl,ul,fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(hl,ul,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hl,ul,fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},us=new R,qd=new Qe,Xd=new Qe,Yt=class extends Js{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=zs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ua*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zs*2*Math.atan(Math.tan(Ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(us.x,us.y).multiplyScalar(-e/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(us.x,us.y).multiplyScalar(-e/us.z)}getViewSize(e,t){return this.getViewBounds(e,qd,Xd),t.subVectors(Xd,qd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ua*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ih=class extends jr{constructor(){super(new Yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=zs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Xi=class extends Ks{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Ih}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Lh=class extends jr{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0}},ji=class extends Ks{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Lh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},bi=class extends Js{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Dh=class extends jr{constructor(){super(new bi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ro=class extends Ks{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new Dh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ki=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ys=class extends vt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ah=new WeakMap,ao=class extends gi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ye("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ye("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=di.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Ah.has(a)===!0?(s&&s(Ah.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return di.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Ah.set(l,c),di.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});di.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Cr=-90,Pr=1,Kr=class extends Mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yt(Cr,Pr,e,t);s.layers=this.layers,this.add(s);let r=new Yt(Cr,Pr,e,t);r.layers=this.layers,this.add(r);let a=new Yt(Cr,Pr,e,t);a.layers=this.layers,this.add(a);let o=new Yt(Cr,Pr,e,t);o.layers=this.layers,this.add(o);let l=new Yt(Cr,Pr,e,t);l.layers=this.layers,this.add(l);let c=new Yt(Cr,Pr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Fl=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Nl=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){Ct.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;Ct.multiplyQuaternionsFlat(e,a,e,t,e,n),Ct.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*s}}},uu="\\[\\]\\.:\\/",kg=new RegExp("["+uu+"]","g"),fu="[^"+uu+"]",Bg="[^"+uu.replace("\\.","")+"]",zg=/((?:WC+[\/:])*)/.source.replace("WC",fu),Gg=/(WCOD+)?/.source.replace("WCOD",Bg),Hg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fu),Vg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fu),Wg=new RegExp("^"+zg+Gg+Hg+Vg+"$"),qg=["material","materials","bones","map"],Fh=class{constructor(e,t,n){let s=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(kg,"")}static parseTrackName(e){let t=Wg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);qg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){it("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){it("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){it("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){it("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){it("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;it("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=Fh;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ul=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:Ns,endingEnd:Ns};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Tc,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case mp:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case Ac:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===pp;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===Sc){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=Us,s.endingEnd=Us):(e?s.endingStart=this.zeroSlopeAtStart?Us:Ns:s.endingStart=ka,t?s.endingEnd=this.zeroSlopeAtEnd?Us:Ns:s.endingEnd=ka)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}},Xg=new Float32Array(1),oo=class extends ii{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let f=s[u],d=f.name,g=h[d];if(g!==void 0)++g.referenceCount,a[u]=g;else{if(g=a[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,d));continue}let b=t&&t._propertyBindings[u].binding.parsedPath;g=new Nl(It.create(n,d,b),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,d),a[u]=g}o[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s[t];a===void 0&&(a={},s[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new no(new Float32Array(2),new Float32Array(2),1,Xg),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?js.findByName(s,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip[o],c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Ac),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new Ul(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?js.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var xu=class xu{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};xu.prototype.isMatrix2=!0;var Nh=xu;function du(i,e,t,n){let s=jg(n);switch(t){case $h:return i*e;case ta:return i*e/s.components*s.byteLength;case ql:return i*e/s.components*s.byteLength;case bs:return i*e*2/s.components*s.byteLength;case Xl:return i*e*2/s.components*s.byteLength;case Qh:return i*e*3/s.components*s.byteLength;case Nn:return i*e*4/s.components*s.byteLength;case jl:return i*e*4/s.components*s.byteLength;case co:case ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case uo:case fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jl:case Zl:return Math.max(i,16)*Math.max(e,8)/4;case Kl:case Yl:return Math.max(i,8)*Math.max(e,8)/2;case $l:case Ql:case tc:case nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ec:case po:case ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ac:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case oc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case lc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case cc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case hc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case uc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case fc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case pc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case mc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case gc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case bc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case xc:case vc:case yc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _c:case Mc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case mo:case wc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function jg(i){switch(i){case yn:case Kh:return{byteLength:1,components:1};case ea:case Jh:case Cn:return{byteLength:2,components:1};case Vl:case Wl:return{byteLength:2,components:4};case Fn:case Hl:case Bn:return{byteLength:4,components:1};case Yh:case Zh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function em(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Jg(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],b=u[d];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++f,u[f]=b)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let b=u[d];i.bufferSubData(c,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Yg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zg=`#ifdef USE_ALPHAHASH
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
#endif`,$g=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nb=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ib=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sb=`#ifdef USE_BATCHING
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
#endif`,rb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ab=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ob=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cb=`#ifdef USE_IRIDESCENCE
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
#endif`,hb=`#ifdef USE_BUMPMAP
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
#endif`,ub=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,db=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,vb=`#define PI 3.141592653589793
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
} // validated`,yb=`vec3 transformedNormal = objectNormal;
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
#endif`,_b=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ab=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Eb=`#ifdef USE_ENVMAP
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
#endif`,Rb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Cb=`#ifdef USE_ENVMAP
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
#endif`,Pb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ib=`#ifdef USE_ENVMAP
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
#endif`,Lb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Db=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ub=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ob=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zb=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,Gb=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Hb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xb=`PhysicalMaterial material;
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
#endif`,jb=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Kb=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Jb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Yb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zb=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,$b=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ex=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ix=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rx=`#if defined( USE_POINTS_UV )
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
#endif`,ax=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ox=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cx=`#if defined( USE_MORPHCOLORS )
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
#endif`,hx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ux=`#ifdef USE_MORPHTARGETS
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
#endif`,fx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,px=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xx=`#ifdef USE_NORMALMAP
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
#endif`,vx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_x=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ax=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ex=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Px=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fx=`float getShadowMask() {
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
}`,Nx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ux=`#ifdef USE_SKINNING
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
#endif`,Ox=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kx=`#ifdef USE_SKINNING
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
#endif`,Bx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vx=`#ifdef USE_TRANSMISSION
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
#endif`,Wx=`#ifdef USE_TRANSMISSION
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
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yx=`uniform sampler2D t2D;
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
}`,Zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$x=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ev=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tv=`#include <common>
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
}`,nv=`#if DEPTH_PACKING == 3200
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
}`,iv=`#define DISTANCE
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
}`,sv=`#define DISTANCE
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
}`,rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,av=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ov=`uniform float scale;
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
}`,lv=`uniform vec3 diffuse;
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
}`,cv=`#include <common>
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
}`,hv=`uniform vec3 diffuse;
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
}`,uv=`#define LAMBERT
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
}`,fv=`#define LAMBERT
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
}`,dv=`#define MATCAP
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
}`,pv=`#define MATCAP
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
}`,mv=`#define NORMAL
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
}`,gv=`#define NORMAL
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
}`,bv=`#define PHONG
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
}`,xv=`#define PHONG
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
}`,vv=`#define STANDARD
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
}`,yv=`#define STANDARD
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
}`,_v=`#define TOON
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
}`,Mv=`#define TOON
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
}`,wv=`uniform float size;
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
}`,Sv=`uniform vec3 diffuse;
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
}`,Tv=`#include <common>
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
}`,Av=`uniform vec3 color;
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
}`,Ev=`uniform float rotation;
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
}`,Rv=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:Yg,alphahash_pars_fragment:Zg,alphamap_fragment:$g,alphamap_pars_fragment:Qg,alphatest_fragment:eb,alphatest_pars_fragment:tb,aomap_fragment:nb,aomap_pars_fragment:ib,batching_pars_vertex:sb,batching_vertex:rb,begin_vertex:ab,beginnormal_vertex:ob,bsdfs:lb,iridescence_fragment:cb,bumpmap_pars_fragment:hb,clipping_planes_fragment:ub,clipping_planes_pars_fragment:fb,clipping_planes_pars_vertex:db,clipping_planes_vertex:pb,color_fragment:mb,color_pars_fragment:gb,color_pars_vertex:bb,color_vertex:xb,common:vb,defaultnormal_vertex:yb,displacementmap_pars_vertex:_b,displacementmap_vertex:Mb,emissivemap_fragment:wb,emissivemap_pars_fragment:Sb,colorspace_fragment:Tb,colorspace_pars_fragment:Ab,envmap_fragment:Eb,envmap_common_pars_fragment:Rb,envmap_pars_fragment:Cb,envmap_pars_vertex:Pb,envmap_physical_pars_fragment:Gb,envmap_vertex:Ib,fog_vertex:Lb,fog_pars_vertex:Db,fog_fragment:Fb,fog_pars_fragment:Nb,gradientmap_pars_fragment:Ub,lightmap_pars_fragment:Ob,lights_lambert_fragment:kb,lights_lambert_pars_fragment:Bb,lights_pars_begin:zb,lights_toon_fragment:Hb,lights_toon_pars_fragment:Vb,lights_phong_fragment:Wb,lights_phong_pars_fragment:qb,lights_physical_fragment:Xb,lights_physical_pars_fragment:jb,lights_fragment_begin:Kb,lights_fragment_maps:Jb,lights_fragment_end:Yb,lightprobes_pars_fragment:Zb,logdepthbuf_fragment:$b,logdepthbuf_pars_fragment:Qb,logdepthbuf_pars_vertex:ex,logdepthbuf_vertex:tx,map_fragment:nx,map_pars_fragment:ix,map_particle_fragment:sx,map_particle_pars_fragment:rx,metalnessmap_fragment:ax,metalnessmap_pars_fragment:ox,morphinstance_vertex:lx,morphcolor_vertex:cx,morphnormal_vertex:hx,morphtarget_pars_vertex:ux,morphtarget_vertex:fx,normal_fragment_begin:dx,normal_fragment_maps:px,normal_pars_fragment:mx,normal_pars_vertex:gx,normal_vertex:bx,normalmap_pars_fragment:xx,clearcoat_normal_fragment_begin:vx,clearcoat_normal_fragment_maps:yx,clearcoat_pars_fragment:_x,iridescence_pars_fragment:Mx,opaque_fragment:wx,packing:Sx,premultiplied_alpha_fragment:Tx,project_vertex:Ax,dithering_fragment:Ex,dithering_pars_fragment:Rx,roughnessmap_fragment:Cx,roughnessmap_pars_fragment:Px,shadowmap_pars_fragment:Ix,shadowmap_pars_vertex:Lx,shadowmap_vertex:Dx,shadowmask_pars_fragment:Fx,skinbase_vertex:Nx,skinning_pars_vertex:Ux,skinning_vertex:Ox,skinnormal_vertex:kx,specularmap_fragment:Bx,specularmap_pars_fragment:zx,tonemapping_fragment:Gx,tonemapping_pars_fragment:Hx,transmission_fragment:Vx,transmission_pars_fragment:Wx,uv_pars_fragment:qx,uv_pars_vertex:Xx,uv_vertex:jx,worldpos_vertex:Kx,background_vert:Jx,background_frag:Yx,backgroundCube_vert:Zx,backgroundCube_frag:$x,cube_vert:Qx,cube_frag:ev,depth_vert:tv,depth_frag:nv,distance_vert:iv,distance_frag:sv,equirect_vert:rv,equirect_frag:av,linedashed_vert:ov,linedashed_frag:lv,meshbasic_vert:cv,meshbasic_frag:hv,meshlambert_vert:uv,meshlambert_frag:fv,meshmatcap_vert:dv,meshmatcap_frag:pv,meshnormal_vert:mv,meshnormal_frag:gv,meshphong_vert:bv,meshphong_frag:xv,meshphysical_vert:vv,meshphysical_frag:yv,meshtoon_vert:_v,meshtoon_frag:Mv,points_vert:wv,points_frag:Sv,shadow_vert:Tv,shadow_frag:Av,sprite_vert:Ev,sprite_frag:Rv},Ne={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Mi={basic:{uniforms:_n([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:_n([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new De(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:_n([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:_n([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:_n([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new De(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:_n([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:_n([Ne.points,Ne.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:_n([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:_n([Ne.common,Ne.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:_n([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:_n([Ne.sprite,Ne.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:_n([Ne.common,Ne.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:_n([Ne.lights,Ne.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Mi.physical={uniforms:_n([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var Cc={r:0,b:0,g:0},Cv=new ze,tm=new rt;tm.set(-1,0,0,0,1,0,0,0,1);function Pv(i,e,t,n,s,r){let a=new De(0),o=s===!0?0:1,l,c,h=null,u=0,f=null;function d(v){let _=v.isScene===!0?v.background:null;if(_&&_.isTexture){let x=v.backgroundBlurriness>0;_=e.get(_,x)}return _}function g(v){let _=!1,x=d(v);x===null?m(a,o):x&&x.isColor&&(m(x,1),_=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(v,_){let x=d(_);x&&x.isCubeTexture?(c===void 0&&(c=new ge(new Tt(1,1,1),new Nt({name:"BackgroundCubeMaterial",uniforms:nr(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,w,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Cv.makeRotationFromEuler(_.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(tm),c.material.toneMapped=mt.getTransfer(x.colorSpace)!==Rt,(h!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ge(new dn(2,2),new Nt({name:"BackgroundMaterial",uniforms:nr(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=mt.getTransfer(x.colorSpace)!==Rt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,_){v.getRGB(Cc,hu(i)),t.buffers.color.setClear(Cc.r,Cc.g,Cc.b,_,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),o=_,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:g,addToRenderList:b,dispose:p}}function Iv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(N,U,K,D,z){let $=!1,Y=u(N,D,K,U);r!==Y&&(r=Y,c(r.object)),$=d(N,D,K,z),$&&g(N,D,K,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,x(N,U,K,D),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function u(N,U,K,D){let z=D.wireframe===!0,$=n[U.id];$===void 0&&($={},n[U.id]=$);let Y=N.isInstancedMesh===!0?N.id:0,W=$[Y];W===void 0&&(W={},$[Y]=W);let O=W[K.id];O===void 0&&(O={},W[K.id]=O);let q=O[z];return q===void 0&&(q=f(l()),O[z]=q),q}function f(N){let U=[],K=[],D=[];for(let z=0;z<t;z++)U[z]=0,K[z]=0,D[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:K,attributeDivisors:D,object:N,attributes:{},index:null}}function d(N,U,K,D){let z=r.attributes,$=U.attributes,Y=0,W=K.getAttributes();for(let O in W)if(W[O].location>=0){let L=z[O],H=$[O];if(H===void 0&&(O==="instanceMatrix"&&N.instanceMatrix&&(H=N.instanceMatrix),O==="instanceColor"&&N.instanceColor&&(H=N.instanceColor)),L===void 0||L.attribute!==H||H&&L.data!==H.data)return!0;Y++}return r.attributesNum!==Y||r.index!==D}function g(N,U,K,D){let z={},$=U.attributes,Y=0,W=K.getAttributes();for(let O in W)if(W[O].location>=0){let L=$[O];L===void 0&&(O==="instanceMatrix"&&N.instanceMatrix&&(L=N.instanceMatrix),O==="instanceColor"&&N.instanceColor&&(L=N.instanceColor));let H={};H.attribute=L,L&&L.data&&(H.data=L.data),z[O]=H,Y++}r.attributes=z,r.attributesNum=Y,r.index=D}function b(){let N=r.newAttributes;for(let U=0,K=N.length;U<K;U++)N[U]=0}function m(N){p(N,0)}function p(N,U){let K=r.newAttributes,D=r.enabledAttributes,z=r.attributeDivisors;K[N]=1,D[N]===0&&(i.enableVertexAttribArray(N),D[N]=1),z[N]!==U&&(i.vertexAttribDivisor(N,U),z[N]=U)}function v(){let N=r.newAttributes,U=r.enabledAttributes;for(let K=0,D=U.length;K<D;K++)U[K]!==N[K]&&(i.disableVertexAttribArray(K),U[K]=0)}function _(N,U,K,D,z,$,Y){Y===!0?i.vertexAttribIPointer(N,U,K,z,$):i.vertexAttribPointer(N,U,K,D,z,$)}function x(N,U,K,D){b();let z=D.attributes,$=K.getAttributes(),Y=U.defaultAttributeValues;for(let W in $){let O=$[W];if(O.location>=0){let q=z[W];if(q===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(q=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(q=N.instanceColor)),q!==void 0){let L=q.normalized,H=q.itemSize,re=e.get(q);if(re===void 0)continue;let j=re.buffer,ie=re.type,P=re.bytesPerElement,V=ie===i.INT||ie===i.UNSIGNED_INT||q.gpuType===Hl;if(q.isInterleavedBufferAttribute){let X=q.data,le=X.isInterleavedBuffer===!0?X.stride:X.itemSize,ve=q.offset;if(X.isInstancedInterleavedBuffer||X.isInstancedBufferAttribute){for(let oe=0;oe<O.locationSize;oe++)p(O.location+oe,X.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let oe=0;oe<O.locationSize;oe++)m(O.location+oe);i.bindBuffer(i.ARRAY_BUFFER,j);for(let oe=0;oe<O.locationSize;oe++)_(O.location+oe,H/O.locationSize,ie,L,le*P,(ve+H/O.locationSize*oe)*P,V)}else{if(q.isInstancedBufferAttribute){for(let X=0;X<O.locationSize;X++)p(O.location+X,q.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let X=0;X<O.locationSize;X++)m(O.location+X);i.bindBuffer(i.ARRAY_BUFFER,j);for(let X=0;X<O.locationSize;X++)_(O.location+X,H/O.locationSize,ie,L,H*P,H/O.locationSize*X*P,V)}}else if(Y!==void 0){let L=Y[W];if(L!==void 0)switch(L.length){case 2:i.vertexAttrib2fv(O.location,L);break;case 3:i.vertexAttrib3fv(O.location,L);break;case 4:i.vertexAttrib4fv(O.location,L);break;default:i.vertexAttrib1fv(O.location,L)}}}}v()}function M(){F();for(let N in n){let U=n[N];for(let K in U){let D=U[K];for(let z in D){let $=D[z];for(let Y in $)h($[Y].object),delete $[Y];delete D[z]}}delete n[N]}}function w(N){if(n[N.id]===void 0)return;let U=n[N.id];for(let K in U){let D=U[K];for(let z in D){let $=D[z];for(let Y in $)h($[Y].object),delete $[Y];delete D[z]}}delete n[N.id]}function y(N){for(let U in n){let K=n[U];for(let D in K){let z=K[D];if(z[N.id]===void 0)continue;let $=z[N.id];for(let Y in $)h($[Y].object),delete $[Y];delete z[N.id]}}}function T(N){for(let U in n){let K=n[U],D=N.isInstancedMesh===!0?N.id:0,z=K[D];if(z!==void 0){for(let $ in z){let Y=z[$];for(let W in Y)h(Y[W].object),delete Y[W];delete z[$]}delete K[D],Object.keys(K).length===0&&delete n[U]}}}function F(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:C,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfObject:T,releaseStatesOfProgram:y,initAttributes:b,enableAttribute:m,disableUnusedAttributes:v}}function Lv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Dv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Nn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let T=y===Cn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==yn&&y!==Bn&&!T&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ye("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:x,maxSamples:M,samples:w}}function Fv(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ti,o=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,b=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,_=v*4,x=p.clippingState||null;l.value=x,x=h(g,f,_,d);for(let M=0;M!==_;++M)x[M]=t[M];p.clippingState=x,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let b=u!==null?u.length:0,m=null;if(b!==0){if(m=l.value,g!==!0||m===null){let p=d+b*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,x=d;_!==b;++_,x+=4)a.copy(u[_]).applyMatrix4(v,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}var _o=class extends ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Za(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Tt(5,5,5),r=new Nt({name:"CubemapFromEquirect",uniforms:nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:Ji});r.uniforms.tEquirect.value=t;let a=new ge(s,r),o=t.minFilter;return t.minFilter===Rn&&(t.minFilter=wt),new Kr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Dp=256,Nv=3,Uv=20,nm=256,im=16,Ov=3,kv=new R,Bv=new De,sa=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Kr(1,10,null),this._boxMesh=new ge(new Tt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=kv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(Bv));let m=new Kr(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Up(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Np(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Dp,ou(e))}_fromTexture(e,t){e.mapping===$s||e.mapping===$r?this._setSize(e.image.length===0?Dp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Fp(e,!1,!1),n=Math.log2(e)-Nv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Fp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===$s||e.mapping===$r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Up()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Np()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=zv(),this._integrationMaterial=Gv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/im);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Ov)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(nm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Hv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Fp(i,e,t){return new _o(i,{minFilter:Rn,generateMipmaps:e,type:Cn,colorSpace:Tn,depthBuffer:t})}function Mo(i,e,t){return new Nt({name:i,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:jt,blending:Ji,depthTest:!1,depthWrite:!1})}function zv(){return Mo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nm}u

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
	`)}function Gv(){return Mo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:im}},`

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
	`)}function Hv(){return Mo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Uv}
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
	`)}function Np(){return Mo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Up(){return Mo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Vv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Bl||d===zl)if(e.has(f)){let g=e.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let b=new _o(g.height);return b.fromEquirectangularTexture(i,f),e.set(f,b),f.addEventListener("dispose",c),o(b.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===Bl||d===zl,b=d===$s||d===$r;if(g||b){let m=t.get(f),p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new sa(i)),m=g?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return g&&v&&v.height>0||b&&v&&l(v)?(n===null&&(n=new sa(i)),m=g?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===Bl?f.mapping=$s:d===zl&&(f.mapping=$r),f}function l(f){let d=0,g=6;for(let b=0;b<g;b++)f[b]!==void 0&&d++;return d===g}function c(f){let d=f.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Wv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Os("WebGLRenderer: "+n+" extension not supported."),s}}}function qv(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let b=r.get(g);b&&(e.remove(b),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(g){let b=g.attributes;for(let m in b)e.update(b[m],i.ARRAY_BUFFER)}function u(g){let b=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let v=b!==null?b.array.length:m.array.length/3-1,_=m.count>=65535?Wa:Va,x=new _(Math.ceil(v/3)*6,1),M=x.array;if(b!==null){let y=b.array;p=b.version;for(let T=0,F=0;T<v;T+=3){let C=y[T+0],N=y[T+1],U=y[T+2];M[F++]=C,M[F++]=N,M[F++]=N,M[F++]=U,M[F++]=U,M[F++]=C}}else{p=m.version;for(let y=0,T=0;y<v;y+=3){let F=y+0,C=y+1,N=y+2;M[T++]=F,M[T++]=C,M[T++]=C,M[T++]=N,M[T++]=N,M[T++]=F}}x.version=p;let w=r.get(g);w&&e.remove(w),r.set(g,x)}function f(g){let b=r.get(g);if(b){let m=g.index;m!==null&&b.version<m.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let b=s[g].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Xv(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),t.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let b=0;for(let m=0;m<d;m++)b+=f[m];t.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function jv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:it("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Kv(i,e,t){let n=new WeakMap,s=new ht;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let F=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",F)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),b===!0&&(_=3);let x=o.attributes.position.count*_,M=1;x>e.maxTextureSize&&(M=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let w=new Float32Array(x*M*4*u),y=new Ga(w,x,M,u);y.type=Bn,y.needsUpdate=!0;let T=_*4;for(let C=0;C<u;C++){let N=m[C],U=p[C],K=v[C],D=x*M*4*C;for(let z=0;z<N.count;z++){let $=z*T;d===!0&&(s.fromBufferAttribute(N,z),w[D+$+0]=s.x,w[D+$+1]=s.y,w[D+$+2]=s.z,w[D+$+3]=0),g===!0&&(s.fromBufferAttribute(U,z),w[D+$+4]=s.x,w[D+$+5]=s.y,w[D+$+6]=s.z,w[D+$+7]=0),b===!0&&(s.fromBufferAttribute(K,z),w[D+$+8]=s.x,w[D+$+9]=s.y,w[D+$+10]=s.z,w[D+$+11]=K.itemSize===4?s.w:1)}}f={count:u,texture:y,size:new Qe(x,M)},n.set(o,f),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let b=0;b<c.length;b++)d+=c[b];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Jv(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Yv={[Gh]:"LINEAR_TONE_MAPPING",[Hh]:"REINHARD_TONE_MAPPING",[Vh]:"CINEON_TONE_MAPPING",[Wh]:"ACES_FILMIC_TONE_MAPPING",[Xh]:"AGX_TONE_MAPPING",[lo]:"NEUTRAL_TONE_MAPPING",[qh]:"CUSTOM_TONE_MAPPING"};function Zv(i,e,t,n,s,r){let a=new ln(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new vt;h.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Bt([0,2,0,0,2,0],2));let u=new Al({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ge(h,u),d=new bi(-1,1,1,-1,0,1),g=null,b=null,m=!1,p,v=null,_=[],x=!1;this.setSize=function(M,w){a.setSize(M,w),o!==null&&o.setSize(M,w),l!==null&&l.setSize(M,w);for(let y=0;y<_.length;y++){let T=_[y];T.setSize&&T.setSize(M,w)}},this.setEffects=function(M){_=M,x=_.length>0&&_[0].isRenderPass===!0;let w=a.width,y=a.height;_.length>0&&o===null&&(o=new ln(w,y,{type:Cn,depthBuffer:!1,stencilBuffer:!1}),l=new ln(w,y,{type:Cn,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&_.some(F=>F.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new Jn(w,y),r===!0&&(c.format=Zi,c.type=er)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let F=0;F<_.length;F++){let C=_[F];C.setSize&&C.setSize(w,y),T&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(M,w){if(m||M.toneMapping===vi&&_.length===0)return!1;if(v=w,w!==null){let y=w.width,T=w.height;(a.width!==y||a.height!==T)&&this.setSize(y,T)}return x===!1&&M.setRenderTarget(a),p=M.toneMapping,M.toneMapping=vi,!0},this.hasRenderPass=function(){return x},this.end=function(M,w){M.toneMapping=p,m=!0;let y=a,T=o;for(let F=0;F<_.length;F++){let C=_[F];C.enabled!==!1&&(C.render(M,T,y,w),C.needsSwap!==!1&&(y=T,T=T===o?l:o))}if(g!==M.outputColorSpace||b!==M.toneMapping){g=M.outputColorSpace,b=M.toneMapping,u.defines={},mt.getTransfer(g)===Rt&&(u.defines.SRGB_TRANSFER="");let F=Yv[b];F&&(u.defines[F]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,M.setRenderTarget(v),M.render(f,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var sm=new Vt,rm=new Jn(1,1),am=new $a(1),om=new Ga,lm=new Ml,cm=new Za,Op=[],kp=[],Bp=new Float32Array(16),zp=new Float32Array(9),Gp=new Float32Array(4);function ra(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Op[s];if(r===void 0&&(r=new Float32Array(s),Op[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function tn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function nn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Lc(i,e){let t=kp[e];t===void 0&&(t=new Int32Array(e),kp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function $v(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Qv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2fv(this.addr,e),nn(t,e)}}function ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;i.uniform3fv(this.addr,e),nn(t,e)}}function ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4fv(this.addr,e),nn(t,e)}}function ny(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Gp.set(n),i.uniformMatrix2fv(this.addr,!1,Gp),nn(t,n)}}function iy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;zp.set(n),i.uniformMatrix3fv(this.addr,!1,zp),nn(t,n)}}function sy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Bp.set(n),i.uniformMatrix4fv(this.addr,!1,Bp),nn(t,n)}}function ry(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2iv(this.addr,e),nn(t,e)}}function oy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3iv(this.addr,e),nn(t,e)}}function ly(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4iv(this.addr,e),nn(t,e)}}function cy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function hy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2uiv(this.addr,e),nn(t,e)}}function uy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3uiv(this.addr,e),nn(t,e)}}function fy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4uiv(this.addr,e),nn(t,e)}}function Dc(i){return i.version===0&&(i.compareFunction=iu,i.needsUpdate=!0),i}function dy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Dc(rm):r=sm,t.setTexture2D(e||r,s)}function py(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||lm,s)}function my(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Dc(am):r=cm,t.setTextureCube(e||r,s)}function gy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||om,s)}function by(i){switch(i){case 5126:return $v;case 35664:return Qv;case 35665:return ey;case 35666:return ty;case 35674:return ny;case 35675:return iy;case 35676:return sy;case 5124:case 35670:return ry;case 35667:case 35671:return ay;case 35668:case 35672:return oy;case 35669:case 35673:return ly;case 5125:return cy;case 36294:return hy;case 36295:return uy;case 36296:return fy;case 35678:case 36198:case 36298:case 36306:case 35682:return dy;case 35679:case 36299:case 36307:return py;case 35680:case 36300:case 36308:case 36293:return my;case 36289:case 36303:case 36311:case 36292:return gy}}function xy(i,e){i.uniform1fv(this.addr,e)}function vy(i,e){let t=ra(e,this.size,2);i.uniform2fv(this.addr,t)}function yy(i,e){let t=ra(e,this.size,3);i.uniform3fv(this.addr,t)}function _y(i,e){let t=ra(e,this.size,4);i.uniform4fv(this.addr,t)}function My(i,e){let t=ra(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function wy(i,e){let t=ra(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Sy(i,e){let t=ra(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ty(i,e){i.uniform1iv(this.addr,e)}function Ay(i,e){i.uniform2iv(this.addr,e)}function Ey(i,e){i.uniform3iv(this.addr,e)}function Ry(i,e){i.uniform4iv(this.addr,e)}function Cy(i,e){i.uniform1uiv(this.addr,e)}function Py(i,e){i.uniform2uiv(this.addr,e)}function Iy(i,e){i.uniform3uiv(this.addr,e)}function Ly(i,e){i.uniform4uiv(this.addr,e)}function Dy(i,e,t){let n=this.cache,s=e.length,r=Lc(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Dc(rm):a=sm;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Fy(i,e,t){let n=this.cache,s=e.length,r=Lc(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||lm,r[a])}function Ny(i,e,t){let n=this.cache,s=e.length,r=Lc(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Dc(am):a=cm;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Uy(i,e,t){let n=this.cache,s=e.length,r=Lc(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||om,r[a])}function Oy(i){switch(i){case 5126:return xy;case 35664:return vy;case 35665:return yy;case 35666:return _y;case 35674:return My;case 35675:return wy;case 35676:return Sy;case 5124:case 35670:return Ty;case 35667:case 35671:return Ay;case 35668:case 35672:return Ey;case 35669:case 35673:return Ry;case 5125:return Cy;case 36294:return Py;case 36295:return Iy;case 36296:return Ly;case 35678:case 36198:case 36298:case 36306:case 35682:return Dy;case 35679:case 36299:case 36307:return Fy;case 35680:case 36300:case 36308:case 36293:return Ny;case 36289:case 36303:case 36311:case 36292:return Uy}}var _u=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=by(t.type)}},Mu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Oy(t.type)}},wu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},vu=/(\w+)(\])?(\[|\.)?/g;function Hp(i,e){i.seq.push(e),i.map[e.id]=e}function ky(i,e,t){let n=i.name,s=n.length;for(vu.lastIndex=0;;){let r=vu.exec(n),a=vu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Hp(t,c===void 0?new _u(o,i,e):new Mu(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new wu(o),Hp(t,u)),t=u}}}var ia=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);ky(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Vp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var By=37297,zy=0;function Gy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Wp=new rt;function Hy(i){mt._getMatrix(Wp,mt.workingColorSpace,i);let e=`mat3( ${Wp.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case Ba:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function qp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Gy(i.getShaderSource(e),o)}else return r}function Vy(i,e){let t=Hy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Wy={[Gh]:"Linear",[Hh]:"Reinhard",[Vh]:"Cineon",[Wh]:"ACESFilmic",[Xh]:"AgX",[lo]:"Neutral",[qh]:"Custom"};function qy(i,e){let t=Wy[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Pc=new R;function Xy(){mt.getLuminanceCoefficients(Pc);let i=Pc.x.toFixed(4),e=Pc.y.toFixed(4),t=Pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yo).join(`
`)}function Ky(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Jy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function yo(i){return i!==""}function Xp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function jp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Yy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Su(i){return i.replace(Yy,Zy)}function Zy(i,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Su(t)}var $y=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kp(i){return i.replace($y,Qy)}function Qy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jp(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var e_={[Zs]:"SHADOWMAP_TYPE_PCF",[Jr]:"SHADOWMAP_TYPE_VSM"};function t_(i){return e_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var n_={[$r]:"ENVMAP_MODE_REFRACTION"};function i_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":n_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var s_={[kl]:"ENVMAP_BLENDING_MULTIPLY",[up]:"ENVMAP_BLENDING_MIX",[fp]:"ENVMAP_BLENDING_ADD"};function r_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":s_[i.combine]||"ENVMAP_BLENDING_NONE"}function a_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=t_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=i_(t),u=r_(t),f=jy(t),d=Ky(r),g=s.createProgram(),b,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(yo).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(yo).join(`
`),m.length>0&&(m+=`
`)):(b=[Jp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yo).join(`
`),m=[Jp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?ot.tonemapping_pars_fragment:"",t.toneMapping!==vi?qy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,Vy("linearToOutputTexel",t.outputColorSpace),Xy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(yo).join(`
`)),a=Su(a),a=Xp(a,t),a=jp(a,t),o=Su(o),o=Xp(o,t),o=jp(o,t),a=Kp(a),o=Kp(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,b=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",t.glslVersion===ru?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ru?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=p+b+a,_=p+m+o,x=Vp(s,s.VERTEX_SHADER,v),M=Vp(s,s.FRAGMENT_SHADER,_);s.attachShader(g,x),s.attachShader(g,M),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(C){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(x)||"",K=s.getShaderInfoLog(M)||"",D=N.trim(),z=U.trim(),$=K.trim(),Y=!0,W=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,x,M);else{let O=qp(s,x,"vertex"),q=qp(s,M,"fragment");it("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+O+`
`+q)}else D!==""?Ye("WebGLProgram: Program Info Log:",D):(z===""||$==="")&&(W=!1);W&&(C.diagnostics={runnable:Y,programLog:D,vertexShader:{log:z,prefix:b},fragmentShader:{log:$,prefix:m}})}s.deleteShader(x),s.deleteShader(M),y=new ia(s,g),T=Jy(s,g)}let y;this.getUniforms=function(){return y===void 0&&w(this),y};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(g,By)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zy++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=M,this}var o_=0,Tu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Au(e),t.set(e,n)),n}},Au=class{constructor(e){this.id=o_++,this.code=e,this.usedTimes=0}};function l_(i){return i===bs||i===po||i===mo}function c_(i,e,t,n,s,r){let a=new Ha,o=new Tu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,T,F,C,N,U){let K=C.fog,D=N.geometry,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,$=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,Y=e.get(y.envMap||z,$),W=f[y.type],O=n.precision;y.precision!==null&&(O=n.getMaxPrecision(y.precision),O!==y.precision&&Ye("WebGLProgram.getParameters:",y.precision,"not supported, using",O,"instead."));let q=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,L=q!==void 0?q.length:0,H=0;D.morphAttributes.position!==void 0&&(H=1),D.morphAttributes.normal!==void 0&&(H=2),D.morphAttributes.color!==void 0&&(H=3);let re,j,ie,P;if(W){let Pe=Mi[W];re=Pe.vertexShader,j=Pe.fragmentShader}else{re=y.vertexShader,j=y.fragmentShader;let Pe=o.getVertexShaderStage(y),bt=o.getFragmentShaderStage(y);o.update(y,Pe,bt),ie=Pe.id,P=bt.id}let V=i.getRenderTarget(),X=i.state.buffers.depth.getReversed(),le=N.isInstancedMesh===!0,ve=N.isBatchedMesh===!0,oe=!!y.map,_e=!!y.matcap,Ee=!!Y,me=Ee&&Y.isPMREMTexture===!0,Ge=!!y.aoMap,ee=!!y.lightMap,we=!!y.bumpMap&&y.wireframe===!1,Re=!!y.normalMap,tt=!!y.displacementMap,st=!!y.emissiveMap,ke=!!y.metalnessMap,$e=!!y.roughnessMap,dt=y.anisotropy>0,B=y.clearcoat>0,fe=y.diffuseRoughness>0,Se=y.dispersion>0,Fe=y.retroreflectivity>0,de=y.iridescence>0,Ve=y.sheen>0,pe=y.transmission>0,Ae=dt&&!!y.anisotropyMap,E=B&&!!y.clearcoatMap,S=B&&!!y.clearcoatNormalMap,J=B&&!!y.clearcoatRoughnessMap,ue=fe&&!!y.diffuseRoughnessMap,ce=de&&!!y.iridescenceMap,Me=de&&!!y.iridescenceThicknessMap,Ce=Ve&&!!y.sheenColorMap,ne=Ve&&!!y.sheenRoughnessMap,ae=!!y.specularMap,he=!!y.specularColorMap,I=!!y.specularIntensityMap,te=pe&&!!y.transmissionMap,G=pe&&!!y.thicknessMap,be=!!y.gradientMap,xe=!!y.alphaMap,ye=y.alphaTest>0,Be=!!y.alphaHash,at=!!y.extensions,Te=vi;y.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Te=i.toneMapping);let He=me?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,Ze={shaderID:W,shaderType:y.type,shaderName:y.name,vertexShader:re,fragmentShader:j,defines:y.defines,customVertexShaderID:ie,customFragmentShaderID:P,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:O,batching:ve,batchingColor:ve&&N._colorsTexture!==null,instancing:le,instancingColor:le&&N.instanceColor!==null,instancingMorph:le&&N.morphTexture!==null,outputColorSpace:V===null?i.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:oe,matcap:_e,envMap:Ee,envMapMode:Ee&&Y.mapping,envMapPMREM:me,envMapMaxLod:me?He.length-1:null,envMapSize:me?He[0].width:null,aoMap:Ge,lightMap:ee,bumpMap:we,normalMap:Re,displacementMap:tt,emissiveMap:st,normalMapObjectSpace:Re&&y.normalMapType===bp,normalMapTangentSpace:Re&&y.normalMapType===bo,packedNormalMap:Re&&y.normalMapType===bo&&l_(y.normalMap.format),metalnessMap:ke,roughnessMap:$e,anisotropy:dt,anisotropyMap:Ae,clearcoat:B,clearcoatMap:E,clearcoatNormalMap:S,clearcoatRoughnessMap:J,diffuseRoughness:fe,diffuseRoughnessMap:ue,dispersion:Se,retroreflection:Fe,iridescence:de,iridescenceMap:ce,iridescenceThicknessMap:Me,sheen:Ve,sheenColorMap:Ce,sheenRoughnessMap:ne,specularMap:ae,specularColorMap:he,specularIntensityMap:I,transmission:pe,transmissionMap:te,thicknessMap:G,gradientMap:be,opaque:y.transparent===!1&&y.blending===Yr&&y.alphaToCoverage===!1,alphaMap:xe,alphaTest:ye,alphaHash:Be,combine:y.combine,mapUv:oe&&d(y.map.channel),aoMapUv:Ge&&d(y.aoMap.channel),lightMapUv:ee&&d(y.lightMap.channel),bumpMapUv:we&&d(y.bumpMap.channel),normalMapUv:Re&&d(y.normalMap.channel),displacementMapUv:tt&&d(y.displacementMap.channel),emissiveMapUv:st&&d(y.emissiveMap.channel),metalnessMapUv:ke&&d(y.metalnessMap.channel),roughnessMapUv:$e&&d(y.roughnessMap.channel),anisotropyMapUv:Ae&&d(y.anisotropyMap.channel),clearcoatMapUv:E&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:ne&&d(y.sheenRoughnessMap.channel),specularMapUv:ae&&d(y.specularMap.channel),specularColorMapUv:he&&d(y.specularColorMap.channel),specularIntensityMapUv:I&&d(y.specularIntensityMap.channel),transmissionMapUv:te&&d(y.transmissionMap.channel),thicknessMapUv:G&&d(y.thicknessMap.channel),alphaMapUv:xe&&d(y.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Re||dt),vertexNormals:!!D.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!D.attributes.uv&&(oe||xe),fog:!!K,useFog:y.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||D.attributes.normal===void 0&&Re===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:X,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:L,morphTextureStride:H,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:U.filter(Pe=>Pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:Te,decodeVideoTexture:oe&&y.map.isVideoTexture===!0&&mt.getTransfer(y.map.colorSpace)===Rt,decodeVideoTextureEmissive:st&&y.emissiveMap.isVideoTexture===!0&&mt.getTransfer(y.emissiveMap.colorSpace)===Rt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===kt,flipSided:y.side===jt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:at&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&y.extensions.multiDraw===!0||ve)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ze.vertexUv1s=l.has(1),Ze.vertexUv2s=l.has(2),Ze.vertexUv3s=l.has(3),l.clear(),Ze}function b(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let F in y.defines)T.push(F),T.push(y.defines[F]);return y.isRawShaderMaterial===!1&&(m(T,y),p(T,y),T.push(i.outputColorSpace)),T.push(y.customProgramCacheKey),T.join()}function m(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapPMREM),y.push(T.envMapMaxLod),y.push(T.envMapSize),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.diffuseRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.numSunLights),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numSunLightShadows),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbes),y.push(T.numLightProbeGrids),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function p(y,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function v(y){let T=f[y.type],F;if(T){let C=Mi[T];F=Pp.clone(C.uniforms)}else F=y.uniforms;return F}function _(y,T){let F=h.get(T);return F!==void 0?++F.usedTimes:(F=new a_(i,T,y,s),c.push(F),h.set(T,F)),F}function x(y){if(--y.usedTimes===0){let T=c.indexOf(y);c[T]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function M(y){o.remove(y)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:b,getUniforms:v,acquireProgram:_,releaseProgram:x,releaseShaderCache:M,programs:c,dispose:w}}function h_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function u_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Yp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Zp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,g,b,m,p){let v=i[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:g,materialVariant:a(f),groupOrder:b,renderOrder:f.renderOrder,z:m,group:p},i[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=g,v.materialVariant=a(f),v.groupOrder=b,v.renderOrder=f.renderOrder,v.z=m,v.group=p),e++,v}function l(f,d,g,b,m,p,v){v.reversedDepth===!0&&(m=-m);let _=o(f,d,g,b,m,p);g.transmission>0?n.push(_):g.transparent===!0?s.push(_):t.push(_)}function c(f,d,g,b,m,p){let v=o(f,d,g,b,m,p);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function h(f,d){t.length>1&&t.sort(f||u_),n.length>1&&n.sort(d||Yp),s.length>1&&s.sort(d||Yp)}function u(){for(let f=e,d=i.length;f<d;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function f_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Zp,i.set(n,[a])):s>=r.length?(a=new Zp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function d_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new R,color:new De};break;case"SpotLight":t={position:new R,direction:new R,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new R,halfWidth:new R,halfHeight:new R};break}return i[e.id]=t,t}}}function p_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var m_=0;function g_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function b_(i){let e=new d_,t=p_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);let s=new R,r=new ze,a=new ze;function o(c){let h=0,u=0,f=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let d=0,g=0,b=0,m=0,p=0,v=0,_=0,x=0,M=0,w=0,y=0,T=0,F=0,C=0;c.sort(g_);for(let U=0,K=c.length;U<K;U++){let D=c[U],z=D.color,$=D.intensity,Y=D.distance,W=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===bs?W=D.shadow.map.texture:W=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=z.r*$,u+=z.g*$,f+=z.b*$;else if(D.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(D.sh.coefficients[O],$);C++}else if(D.isSunLight){let O=e.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,L=t.get(D);L.shadowIntensity=q.intensity,L.shadowBias=q.bias,L.shadowNormalBias=q.normalBias,L.shadowRadius=q.radius,L.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[g]=L,n.sunShadowMap[g]=W;let H=q.getViewportCount();for(let re=0;re<H;re++)n.sunShadowMatrix[b+re]=q.getMatrix(re),n.sunShadowCascade[b+re]=q._cascadeData[re];b+=H,g++}n.sun[d]=O,d++}else if(D.isDirectionalLight){let O=e.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,L=t.get(D);L.shadowIntensity=q.intensity,L.shadowBias=q.bias,L.shadowNormalBias=q.normalBias,L.shadowRadius=q.radius,L.shadowMapSize=q.mapSize,n.directionalShadow[m]=L,n.directionalShadowMap[m]=W,n.directionalShadowMatrix[m]=D.shadow.matrix,M++}n.directional[m]=O,m++}else if(D.isSpotLight){let O=e.get(D);O.position.setFromMatrixPosition(D.matrixWorld),O.color.copy(z).multiplyScalar($),O.distance=Y,O.coneCos=Math.cos(D.angle),O.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),O.decay=D.decay,n.spot[v]=O;let q=D.shadow;if(D.map&&(n.spotLightMap[T]=D.map,T++,q.updateMatrices(D),D.castShadow&&F++),n.spotLightMatrix[v]=q.matrix,D.castShadow){let L=t.get(D);L.shadowIntensity=q.intensity,L.shadowBias=q.bias,L.shadowNormalBias=q.normalBias,L.shadowRadius=q.radius,L.shadowMapSize=q.mapSize,n.spotShadow[v]=L,n.spotShadowMap[v]=W,y++}v++}else if(D.isRectAreaLight){let O=e.get(D);O.color.copy(z).multiplyScalar($),O.halfWidth.set(D.width*.5,0,0),O.halfHeight.set(0,D.height*.5,0),n.rectArea[_]=O,_++}else if(D.isPointLight){let O=e.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),O.distance=D.distance,O.decay=D.decay,D.castShadow){let q=D.shadow,L=t.get(D);L.shadowIntensity=q.intensity,L.shadowBias=q.bias,L.shadowNormalBias=q.normalBias,L.shadowRadius=q.radius,L.shadowMapSize=q.mapSize,L.shadowCameraNear=q.camera.near,L.shadowCameraFar=q.camera.far,n.pointShadow[p]=L,n.pointShadowMap[p]=W,n.pointShadowMatrix[p]=D.shadow.matrix,w++}n.point[p]=O,p++}else if(D.isHemisphereLight){let O=e.get(D);O.skyColor.copy(D.color).multiplyScalar($),O.groundColor.copy(D.groundColor).multiplyScalar($),n.hemi[x]=O,x++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let N=n.hash;(N.sunLength!==d||N.directionalLength!==m||N.pointLength!==p||N.spotLength!==v||N.rectAreaLength!==_||N.hemiLength!==x||N.numSunShadows!==g||N.numDirectionalShadows!==M||N.numPointShadows!==w||N.numSpotShadows!==y||N.numSpotMaps!==T||N.numLightProbes!==C)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=_,n.point.length=p,n.hemi.length=x,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+T-F,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=C,N.sunLength=d,N.directionalLength=m,N.pointLength=p,N.spotLength=v,N.rectAreaLength=_,N.hemiLength=x,N.numSunShadows=g,N.numDirectionalShadows=M,N.numPointShadows=w,N.numSpotShadows=y,N.numSpotMaps=T,N.numLightProbes=C,n.version=m_++)}function l(c,h){let u=0,f=0,d=0,g=0,b=0,m=0,p=h.matrixWorldInverse;for(let v=0,_=c.length;v<_;v++){let x=c[v];if(x.isSunLight){let M=n.sun[u];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(p),u++}else if(x.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),f++}else if(x.isSpotLight){let M=n.spot[g];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),g++}else if(x.isRectAreaLight){let M=n.rectArea[b];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),a.identity(),r.copy(x.matrixWorld),r.premultiply(p),a.extractRotation(r),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),b++}else if(x.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),d++}else if(x.isHemisphereLight){let M=n.hemi[m];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function $p(i){let e=new b_(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function x_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new $p(i),e.set(s,[o])):r>=a.length?(o=new $p(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var v_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y_=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,__=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],M_=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],Qp=new ze,vo=new R,yu=new R;function w_(i,e,t){let n=new ps,s=new Qe,r=new Qe,a=new ht,o=new ms,l=new El,c={},h=t.maxTextureSize,u={[vn]:jt,[jt]:vn,[kt]:kt},f=new Nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:v_,fragmentShader:y_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new vt;g.setAttribute("position",new et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ge(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zs;let p=this.type;this.render=function(w,y,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Jd&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zs);let F=i.getRenderTarget(),C=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Ji),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let K=p!==this.type;K&&y.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(z=>z.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,z=w.length;D<z;D++){let $=w[D],Y=$.shadow;if(Y===void 0){Ye("WebGLShadowMap:",$,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let W=Y.getFrameExtents();s.multiply(W),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,Y.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=O,Y.map===null||K===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Jr){if($.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new ln(s.x,s.y,{format:bs,type:Cn,minFilter:wt,magFilter:wt,generateMipmaps:!1}),Y.map.texture.name=$.name+".shadowMap",Y.map.depthTexture=new Jn(s.x,s.y,Bn),Y.map.depthTexture.name=$.name+".shadowMapDepth",Y.map.depthTexture.format=ni,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Ht,Y.map.depthTexture.magFilter=Ht}else $.isPointLight?(Y.map=new _o(s.x),Y.map.depthTexture=new $a(s.x,Fn)):(Y.map=new ln(s.x,s.y),Y.map.depthTexture=new Jn(s.x,s.y,Fn)),Y.map.depthTexture.name=$.name+".shadowMap",Y.map.depthTexture.format=ni,this.type===Zs?(Y.map.depthTexture.compareFunction=O?nu:xo,Y.map.depthTexture.minFilter=wt,Y.map.depthTexture.magFilter=wt):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Ht,Y.map.depthTexture.magFilter=Ht);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let q=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();$.isPointLight!==!0&&Y.updateMatrices($,T);let L=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:T.layers;for(let H=0;H<q;H++){let re=Y.getCamera(H);if($.isPointLight){let j=Y.camera,ie=Y.matrix,P=$.distance||j.far;P!==j.far&&(j.far=P,j.updateProjectionMatrix()),vo.setFromMatrixPosition($.matrixWorld),j.position.copy(vo),yu.copy(j.position),yu.add(__[H]),j.up.copy(M_[H]),j.lookAt(yu),j.updateMatrixWorld(),ie.makeTranslation(-vo.x,-vo.y,-vo.z),Qp.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(Qp,j.coordinateSystem,j.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,H),i.clear();else{H===0&&(i.setRenderTarget(Y.map),i.clear());let j=Y.getViewport(H);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),U.viewport(a)}n=Y.getFrustum(H),x(y,T,re,$,L,this.type)}Y.isPointLightShadow!==!0&&this.type===Jr&&v(Y,T),Y.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(F,C,N)};function v(w,y){let T=e.update(b);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new ln(s.x,s.y,{format:bs,type:Cn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(y,null,T,f,b,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(y,null,T,d,b,null)}function _(w,y,T,F){let C=null,N=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)C=N;else if(C=T.isPointLight===!0?l:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let U=C.uuid,K=y.uuid,D=c[U];D===void 0&&(D={},c[U]=D);let z=D[K];z===void 0&&(z=C.clone(),D[K]=z,y.addEventListener("dispose",M)),C=z}if(C.visible=y.visible,C.wireframe=y.wireframe,F===Jr?C.side=y.shadowSide!==null?y.shadowSide:y.side:C.side=y.shadowSide!==null?y.shadowSide:u[y.side],C.alphaMap=y.alphaMap,C.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,C.map=y.map,C.clipShadows=y.clipShadows,C.clippingPlanes=y.clippingPlanes,C.clipIntersection=y.clipIntersection,C.displacementMap=y.displacementMap,C.displacementScale=y.displacementScale,C.displacementBias=y.displacementBias,C.wireframeLinewidth=y.wireframeLinewidth,C.linewidth=y.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=i.properties.get(C);U.light=T}return C}function x(w,y,T,F,C,N){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===Jr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let D=e.update(w),z=w.material;if(Array.isArray(z)){let $=D.groups;for(let Y=0,W=$.length;Y<W;Y++){let O=$[Y],q=z[O.materialIndex];if(q&&q.visible){let L=_(w,q,F,N);w.onBeforeShadow(i,w,y,T,D,L,O),i.renderBufferDirect(T,null,D,L,w,O),w.onAfterShadow(i,w,y,T,D,L,O)}}}else if(z.visible){let $=_(w,z,F,N);w.onBeforeShadow(i,w,y,T,D,$,null),i.renderBufferDirect(T,null,D,$,w,null),w.onAfterShadow(i,w,y,T,D,$,null)}}let K=w.children;for(let D=0,z=K.length;D<z;D++)x(K[D],y,T,F,C,N)}function M(w){w.target.removeEventListener("dispose",M);for(let T in c){let F=c[T],C=w.target.uuid;C in F&&(F[C].dispose(),delete F[C])}}}function S_(i,e){function t(){let I=!1,te=new ht,G=null,be=new ht(0,0,0,0);return{setMask:function(xe){G!==xe&&!I&&(i.colorMask(xe,xe,xe,xe),G=xe)},setLocked:function(xe){I=xe},setClear:function(xe,ye,Be,at,Te){Te===!0&&(xe*=at,ye*=at,Be*=at),te.set(xe,ye,Be,at),be.equals(te)===!1&&(i.clearColor(xe,ye,Be,at),be.copy(te))},reset:function(){I=!1,G=null,be.set(-1,0,0,0)}}}function n(){let I=!1,te=!1,G=null,be=null,xe=null;return{setReversed:function(ye){if(te!==ye){let Be=e.get("EXT_clip_control");ye?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),te=ye;let at=xe;xe=null,this.setClear(at)}},getReversed:function(){return te},setTest:function(ye){ye?X(i.DEPTH_TEST):le(i.DEPTH_TEST)},setMask:function(ye){G!==ye&&!I&&(i.depthMask(ye),G=ye)},setFunc:function(ye){if(te&&(ye=Ep[ye]),be!==ye){switch(ye){case pl:i.depthFunc(i.NEVER);break;case Lr:i.depthFunc(i.ALWAYS);break;case ml:i.depthFunc(i.LESS);break;case Dr:i.depthFunc(i.LEQUAL);break;case gl:i.depthFunc(i.EQUAL);break;case bl:i.depthFunc(i.GEQUAL);break;case xl:i.depthFunc(i.GREATER);break;case vl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=ye}},setLocked:function(ye){I=ye},setClear:function(ye){xe!==ye&&(xe=ye,te&&(ye=1-ye),i.clearDepth(ye))},reset:function(){I=!1,G=null,be=null,xe=null,te=!1}}}function s(){let I=!1,te=null,G=null,be=null,xe=null,ye=null,Be=null,at=null,Te=null;return{setTest:function(He){I||(He?X(i.STENCIL_TEST):le(i.STENCIL_TEST))},setMask:function(He){te!==He&&!I&&(i.stencilMask(He),te=He)},setFunc:function(He,Ze,Pe){(G!==He||be!==Ze||xe!==Pe)&&(i.stencilFunc(He,Ze,Pe),G=He,be=Ze,xe=Pe)},setOp:function(He,Ze,Pe){(ye!==He||Be!==Ze||at!==Pe)&&(i.stencilOp(He,Ze,Pe),ye=He,Be=Ze,at=Pe)},setLocked:function(He){I=He},setClear:function(He){Te!==He&&(i.clearStencil(He),Te=He)},reset:function(){I=!1,te=null,G=null,be=null,xe=null,ye=null,Be=null,at=null,Te=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],b=null,m=!1,p=null,v=null,_=null,x=null,M=null,w=null,y=null,T=new De(0,0,0),F=0,C=!1,N=null,U=null,K=null,D=null,z=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,W=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(O)[1]),Y=W>=1):O.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),Y=W>=2);let q=null,L={},H=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),j=new ht().fromArray(H),ie=new ht().fromArray(re);function P(I,te,G,be){let xe=new Uint8Array(4),ye=i.createTexture();i.bindTexture(I,ye),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<G;Be++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(te+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return ye}let V={};V[i.TEXTURE_2D]=P(i.TEXTURE_2D,i.TEXTURE_2D,1),V[i.TEXTURE_CUBE_MAP]=P(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[i.TEXTURE_2D_ARRAY]=P(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),V[i.TEXTURE_3D]=P(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),X(i.DEPTH_TEST),a.setFunc(Dr),we(!1),Re(Uh),X(i.CULL_FACE),Ge(Ji);function X(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function le(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function ve(I,te){return f[I]!==te?(i.bindFramebuffer(I,te),f[I]=te,I===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=te),I===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=te),!0):!1}function oe(I,te){let G=g,be=!1;if(I){G=d.get(te),G===void 0&&(G=[],d.set(te,G));let xe=I.textures;if(G.length!==xe.length||G[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,Be=xe.length;ye<Be;ye++)G[ye]=i.COLOR_ATTACHMENT0+ye;G.length=xe.length,be=!0}}else G[0]!==i.BACK&&(G[0]=i.BACK,be=!0);be&&i.drawBuffers(G)}function _e(I){return b!==I?(i.useProgram(I),b=I,!0):!1}let Ee={[En]:i.FUNC_ADD,[Yd]:i.FUNC_SUBTRACT,[Zd]:i.FUNC_REVERSE_SUBTRACT};Ee[$d]=i.MIN,Ee[Qd]=i.MAX;let me={[Zr]:i.ZERO,[Qt]:i.ONE,[ep]:i.SRC_COLOR,[zh]:i.SRC_ALPHA,[ap]:i.SRC_ALPHA_SATURATE,[sp]:i.DST_COLOR,[np]:i.DST_ALPHA,[tp]:i.ONE_MINUS_SRC_COLOR,[Yi]:i.ONE_MINUS_SRC_ALPHA,[rp]:i.ONE_MINUS_DST_COLOR,[ip]:i.ONE_MINUS_DST_ALPHA,[op]:i.CONSTANT_COLOR,[lp]:i.ONE_MINUS_CONSTANT_COLOR,[cp]:i.CONSTANT_ALPHA,[hp]:i.ONE_MINUS_CONSTANT_ALPHA};function Ge(I,te,G,be,xe,ye,Be,at,Te,He){if(I===Ji){m===!0&&(le(i.BLEND),m=!1);return}if(m===!1&&(X(i.BLEND),m=!0),I!==xi){if(I!==p||He!==C){if((v!==En||M!==En)&&(i.blendEquation(i.FUNC_ADD),v=En,M=En),He)switch(I){case Yr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oh:i.blendFunc(i.ONE,i.ONE);break;case kh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:it("WebGLState: Invalid blending: ",I);break}else switch(I){case Yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case kh:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bh:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",I);break}_=null,x=null,w=null,y=null,T.set(0,0,0),F=0,p=I,C=He}return}xe=xe||te,ye=ye||G,Be=Be||be,(te!==v||xe!==M)&&(i.blendEquationSeparate(Ee[te],Ee[xe]),v=te,M=xe),(G!==_||be!==x||ye!==w||Be!==y)&&(i.blendFuncSeparate(me[G],me[be],me[ye],me[Be]),_=G,x=be,w=ye,y=Be),(at.equals(T)===!1||Te!==F)&&(i.blendColor(at.r,at.g,at.b,Te),T.copy(at),F=Te),p=I,C=!1}function ee(I,te){I.side===kt?le(i.CULL_FACE):X(i.CULL_FACE);let G=I.side===jt;te&&(G=!G),we(G),I.blending===Yr&&I.transparent===!1?Ge(Ji):Ge(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let be=I.stencilWrite;o.setTest(be),be&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),st(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?X(i.SAMPLE_ALPHA_TO_COVERAGE):le(i.SAMPLE_ALPHA_TO_COVERAGE)}function we(I){N!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),N=I)}function Re(I){I!==jd?(X(i.CULL_FACE),I!==U&&(I===Uh?i.cullFace(i.BACK):I===Kd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):le(i.CULL_FACE),U=I}function tt(I){I!==K&&(Y&&i.lineWidth(I),K=I)}function st(I,te,G){I?(X(i.POLYGON_OFFSET_FILL),(D!==te||z!==G)&&(D=te,z=G,a.getReversed()&&(te=-te,G=-G),i.polygonOffset(te,G))):le(i.POLYGON_OFFSET_FILL)}function ke(I){I?X(i.SCISSOR_TEST):le(i.SCISSOR_TEST)}function $e(I){I===void 0&&(I=i.TEXTURE0+$-1),q!==I&&(i.activeTexture(I),q=I)}function dt(I,te,G){G===void 0&&(q===null?G=i.TEXTURE0+$-1:G=q);let be=L[G];be===void 0&&(be={type:void 0,texture:void 0},L[G]=be),(be.type!==I||be.texture!==te)&&(q!==G&&(i.activeTexture(G),q=G),i.bindTexture(I,te||V[I]),be.type=I,be.texture=te)}function B(){let I=L[q];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function fe(){try{i.compressedTexImage2D(...arguments)}catch(I){it("WebGLState:",I)}}function Se(){try{i.compressedTexImage3D(...arguments)}catch(I){it("WebGLState:",I)}}function Fe(){try{i.texSubImage2D(...arguments)}catch(I){it("WebGLState:",I)}}function de(){try{i.texSubImage3D(...arguments)}catch(I){it("WebGLState:",I)}}function Ve(){try{i.compressedTexSubImage2D(...arguments)}catch(I){it("WebGLState:",I)}}function pe(){try{i.compressedTexSubImage3D(...arguments)}catch(I){it("WebGLState:",I)}}function Ae(){try{i.texStorage2D(...arguments)}catch(I){it("WebGLState:",I)}}function E(){try{i.texStorage3D(...arguments)}catch(I){it("WebGLState:",I)}}function S(){try{i.texImage2D(...arguments)}catch(I){it("WebGLState:",I)}}function J(){try{i.texImage3D(...arguments)}catch(I){it("WebGLState:",I)}}function ue(I){return u[I]!==void 0?u[I]:i.getParameter(I)}function ce(I,te){u[I]!==te&&(i.pixelStorei(I,te),u[I]=te)}function Me(I){j.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),j.copy(I))}function Ce(I){ie.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),ie.copy(I))}function ne(I,te){let G=c.get(te);G===void 0&&(G=new WeakMap,c.set(te,G));let be=G.get(I);be===void 0&&(be=i.getUniformBlockIndex(te,I.name),i.uniformBlockBinding(te,be,be),G.set(I,be))}function ae(I,te,G){let xe=c.get(te).get(I);l[xe]!==G&&(i.bindBufferBase(i.UNIFORM_BUFFER,xe,G),l[xe]=G)}function he(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},q=null,L={},f={},l={},d=new WeakMap,g=[],b=null,m=!1,p=null,v=null,_=null,x=null,M=null,w=null,y=null,T=new De(0,0,0),F=0,C=!1,N=null,U=null,K=null,D=null,z=null,j.set(0,0,i.canvas.width,i.canvas.height),ie.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:X,disable:le,bindFramebuffer:ve,drawBuffers:oe,useProgram:_e,setBlending:Ge,setMaterial:ee,setFlipSided:we,setCullFace:Re,setLineWidth:tt,setPolygonOffset:st,setScissorTest:ke,activeTexture:$e,bindTexture:dt,unbindTexture:B,compressedTexImage2D:fe,compressedTexImage3D:Se,texImage2D:S,texImage3D:J,pixelStorei:ce,getParameter:ue,updateUBOMapping:ne,uniformBlockBinding:ae,texStorage2D:Ae,texStorage3D:E,texSubImage2D:Fe,texSubImage3D:de,compressedTexSubImage2D:Ve,compressedTexSubImage3D:pe,scissor:Me,viewport:Ce,reset:he}}function T_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qe,h=new WeakMap,u=new Set,f,d=new WeakMap,g=new Set,b=new FinalizationRegistry(E=>g.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(E,S){return m?new OffscreenCanvas(E,S):Ur("canvas")}function v(E,S,J){let ue=1,ce=Ae(E);if((ce.width>J||ce.height>J)&&(ue=J/Math.max(ce.width,ce.height)),ue<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let Me=Math.floor(ue*ce.width),Ce=Math.floor(ue*ce.height);f===void 0&&(f=p(Me,Ce));let ne=S?p(Me,Ce):f;return ne.width=Me,ne.height=Ce,ne.getContext("2d").drawImage(E,0,0,Me,Ce),Ye("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+Me+"x"+Ce+")."),ne}else return"data"in E&&Ye("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),E;return E}function _(E){return E.generateMipmaps}function x(E){i.generateMipmap(E)}function M(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(E,S,J,ue,ce,Me=!1){if(E!==null){if(i[E]!==void 0)return i[E];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Ce;ue&&(Ce=e.get("EXT_texture_norm16"),Ce||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=S;if(S===i.RED&&(J===i.FLOAT&&(ne=i.R32F),J===i.HALF_FLOAT&&(ne=i.R16F),J===i.UNSIGNED_BYTE&&(ne=i.R8),J===i.UNSIGNED_SHORT&&Ce&&(ne=Ce.R16_EXT),J===i.SHORT&&Ce&&(ne=Ce.R16_SNORM_EXT)),S===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(ne=i.R8UI),J===i.UNSIGNED_SHORT&&(ne=i.R16UI),J===i.UNSIGNED_INT&&(ne=i.R32UI),J===i.BYTE&&(ne=i.R8I),J===i.SHORT&&(ne=i.R16I),J===i.INT&&(ne=i.R32I)),S===i.RG&&(J===i.FLOAT&&(ne=i.RG32F),J===i.HALF_FLOAT&&(ne=i.RG16F),J===i.UNSIGNED_BYTE&&(ne=i.RG8),J===i.UNSIGNED_SHORT&&Ce&&(ne=Ce.RG16_EXT),J===i.SHORT&&Ce&&(ne=Ce.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(ne=i.RG8UI),J===i.UNSIGNED_SHORT&&(ne=i.RG16UI),J===i.UNSIGNED_INT&&(ne=i.RG32UI),J===i.BYTE&&(ne=i.RG8I),J===i.SHORT&&(ne=i.RG16I),J===i.INT&&(ne=i.RG32I)),S===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),J===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),J===i.UNSIGNED_INT&&(ne=i.RGB32UI),J===i.BYTE&&(ne=i.RGB8I),J===i.SHORT&&(ne=i.RGB16I),J===i.INT&&(ne=i.RGB32I)),S===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),J===i.UNSIGNED_INT&&(ne=i.RGBA32UI),J===i.BYTE&&(ne=i.RGBA8I),J===i.SHORT&&(ne=i.RGBA16I),J===i.INT&&(ne=i.RGBA32I)),S===i.RGB&&(J===i.UNSIGNED_SHORT&&Ce&&(ne=Ce.RGB16_EXT),J===i.SHORT&&Ce&&(ne=Ce.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),S===i.RGBA){let ae=Me?Ba:mt.getTransfer(ce);J===i.FLOAT&&(ne=i.RGBA32F),J===i.HALF_FLOAT&&(ne=i.RGBA16F),J===i.UNSIGNED_BYTE&&(ne=ae===Rt?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&Ce&&(ne=Ce.RGBA16_EXT),J===i.SHORT&&Ce&&(ne=Ce.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function y(E,S){let J;return E?S===null||S===Fn||S===er?J=i.DEPTH24_STENCIL8:S===Bn?J=i.DEPTH32F_STENCIL8:S===ea&&(J=i.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Fn||S===er?J=i.DEPTH_COMPONENT24:S===Bn?J=i.DEPTH_COMPONENT32F:S===ea&&(J=i.DEPTH_COMPONENT16),J}function T(E,S){return _(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ht&&E.minFilter!==wt?Math.log2(Math.max(S.width,S.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?S.mipmaps.length:1}function F(E){let S=new WeakRef(E);n.get(E).__ref=S,g.add(S),b.register(E,S,S)}function C(E){let S=n.get(E).__ref;S!==void 0&&(g.delete(S),b.unregister(S))}function N(E){K(E.target)}function U(E){D(E.target)}function K(E){E.removeEventListener("dispose",N),C(E),$(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&u.delete(E)}function D(E){E.removeEventListener("dispose",U),C(E),W(E)}function z(){for(let E of g){let S=E.deref();S!==void 0&&(S.isRenderTarget===!0?D(S):K(S))}g.clear(),u.clear()}function $(E){let S=n.get(E);if(S.__webglInit===void 0)return;let J=E.source,ue=d.get(J);if(ue){let ce=ue[S.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&Y(E),Object.keys(ue).length===0&&d.delete(J)}n.remove(E)}function Y(E){let S=n.get(E);i.deleteTexture(S.__webglTexture);let J=E.source,ue=d.get(J);delete ue[S.__cacheKey],a.memory.textures--}function W(E){let S=n.get(E);S.__depthDisposeCallback&&S.__depthDisposeCallback();let J=E.depthTexture;if(J&&J.renderTarget===E&&K(J),E.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(S.__webglFramebuffer[ce]))for(let Me=0;Me<S.__webglFramebuffer[ce].length;Me++)i.deleteFramebuffer(S.__webglFramebuffer[ce][Me]);else i.deleteFramebuffer(S.__webglFramebuffer[ce]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ce])}else{if(Array.isArray(S.__webglFramebuffer))for(let ce=0;ce<S.__webglFramebuffer.length;ce++)i.deleteFramebuffer(S.__webglFramebuffer[ce]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ce=0;ce<S.__webglColorRenderbuffer.length;ce++)S.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ce]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ue=E.textures;for(let ce=0,Me=ue.length;ce<Me;ce++){let Ce=n.get(ue[ce]);Ce.__webglTexture&&(i.deleteTexture(Ce.__webglTexture),a.memory.textures--),n.remove(ue[ce])}n.remove(E)}let O=0;function q(){O=0}function L(){return O}function H(E){O=E}function re(){let E=O;return E>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,E}function j(E){let S=[];return S.push(E.wrapS),S.push(E.wrapT),S.push(E.wrapR||0),S.push(E.magFilter),S.push(E.minFilter),S.push(E.anisotropy),S.push(E.internalFormat),S.push(E.format),S.push(E.type),S.push(E.generateMipmaps),S.push(E.mipmapsAutoUpdate),S.push(E.premultiplyAlpha),S.push(E.flipY),S.push(E.unpackAlignment),S.push(E.colorSpace),S.join()}function ie(E,S){let J=n.get(E);if(E.isVideoTexture&&Ve(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&J.__version!==E.version){let ue=E.image;if(ue===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{ee(J,E,S);return}}else E.isExternalTexture&&(J.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+S)}function P(E,S){let J=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&J.__version!==E.version){ee(J,E,S);return}else E.isExternalTexture&&(J.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+S)}function V(E,S){let J=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&J.__version!==E.version){ee(J,E,S);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+S)}function X(E,S){let J=n.get(E);if(E.version>0&&J.__version!==E.version){we(J,E,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+S)}let le={[Kn]:i.REPEAT,[qt]:i.CLAMP_TO_EDGE,[Fr]:i.MIRRORED_REPEAT},ve={[Ht]:i.NEAREST,[Gl]:i.NEAREST_MIPMAP_NEAREST,[Qs]:i.NEAREST_MIPMAP_LINEAR,[wt]:i.LINEAR,[Qr]:i.LINEAR_MIPMAP_NEAREST,[Rn]:i.LINEAR_MIPMAP_LINEAR},oe={[vp]:i.NEVER,[iu]:i.ALWAYS,[yp]:i.LESS,[xo]:i.LEQUAL,[_p]:i.EQUAL,[nu]:i.GEQUAL,[Mp]:i.GREATER,[wp]:i.NOTEQUAL};function _e(E,S){if(S.type===Bn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===wt||S.magFilter===Qr||S.magFilter===Qs||S.magFilter===Rn||S.minFilter===wt||S.minFilter===Qr||S.minFilter===Qs||S.minFilter===Rn)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,le[S.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,le[S.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,le[S.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,ve[S.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,ve[S.minFilter]),S.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,oe[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ht||S.minFilter!==Qs&&S.minFilter!==Rn||S.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ee(E,S){let J=!1;E.__webglInit===void 0&&(E.__webglInit=!0,S.addEventListener("dispose",N),F(S));let ue=S.source,ce=d.get(ue);ce===void 0&&(ce={},d.set(ue,ce));let Me=j(S);if(Me!==E.__cacheKey){ce[Me]===void 0&&(ce[Me]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,J=!0),ce[Me].usedTimes++;let Ce=ce[E.__cacheKey];Ce!==void 0&&(ce[E.__cacheKey].usedTimes--,Ce.usedTimes===0&&Y(S)),E.__cacheKey=Me,E.__webglTexture=ce[Me].texture}return J}function me(E,S,J){return Math.floor(Math.floor(E/J)/S)}function Ge(E,S,J,ue){let Me=E.updateRanges;if(Me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,J,ue,S.data);else{Me.sort((I,te)=>I.start-te.start);let Ce=0;for(let I=1;I<Me.length;I++){let te=Me[Ce],G=Me[I],be=te.start+te.count,xe=me(G.start,S.width,4),ye=me(te.start,S.width,4);G.start<=be+1&&xe===ye&&me(G.start+G.count-1,S.width,4)===xe?te.count=Math.max(te.count,G.start+G.count-te.start):(++Ce,Me[Ce]=G)}Me.length=Ce+1;let ne=t.getParameter(i.UNPACK_ROW_LENGTH),ae=t.getParameter(i.UNPACK_SKIP_PIXELS),he=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let I=0,te=Me.length;I<te;I++){let G=Me[I],be=Math.floor(G.start/4),xe=Math.ceil(G.count/4),ye=be%S.width,Be=Math.floor(be/S.width),at=xe,Te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(i.UNPACK_SKIP_ROWS,Be),t.texSubImage2D(i.TEXTURE_2D,0,ye,Be,at,Te,J,ue,S.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ne),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,he)}}function ee(E,S,J){let ue=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ue=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ue=i.TEXTURE_3D);let ce=Ee(E,S),Me=S.source;t.bindTexture(ue,E.__webglTexture,i.TEXTURE0+J);let Ce=n.get(Me);if(Me.version!==Ce.__version||ce===!0){if(t.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let Te=mt.getPrimaries(mt.workingColorSpace),He=S.colorSpace===en?null:mt.getPrimaries(S.colorSpace),Ze=S.colorSpace===en||Te===He?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let ae=v(S.image,!1,s.maxTextureSize);ae=pe(S,ae);let he=r.convert(S.format,S.colorSpace),I=r.convert(S.type),te=w(S.internalFormat,he,I,S.normalized,S.colorSpace,S.isVideoTexture);_e(ue,S);let G,be=S.mipmaps,xe=S.isVideoTexture!==!0,ye=Ce.__version===void 0||ce===!0,Be=Me.dataReady,at=T(S,ae);if(S.isDepthTexture)te=y(S.format===Zi,S.type),ye&&(xe?t.texStorage2D(i.TEXTURE_2D,1,te,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,te,ae.width,ae.height,0,he,I,null));else if(S.isDataTexture)if(be.length>0){xe&&ye&&t.texStorage2D(i.TEXTURE_2D,at,te,be[0].width,be[0].height);for(let Te=0,He=be.length;Te<He;Te++)G=be[Te],xe?Be&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,G.width,G.height,he,I,G.data):t.texImage2D(i.TEXTURE_2D,Te,te,G.width,G.height,0,he,I,G.data);S.generateMipmaps=!1}else xe?(ye&&t.texStorage2D(i.TEXTURE_2D,at,te,ae.width,ae.height),Be&&Ge(S,ae,he,I)):t.texImage2D(i.TEXTURE_2D,0,te,ae.width,ae.height,0,he,I,ae.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){xe&&ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,at,te,be[0].width,be[0].height,ae.depth);for(let Te=0,He=be.length;Te<He;Te++)if(G=be[Te],S.format!==Nn)if(he!==null)if(xe){if(Be)if(S.layerUpdates.size>0){let Ze=du(G.width,G.height,S.format,S.type);for(let Pe of S.layerUpdates){let bt=G.data.subarray(Pe*Ze/G.data.BYTES_PER_ELEMENT,(Pe+1)*Ze/G.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,Pe,G.width,G.height,1,he,bt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,0,G.width,G.height,ae.depth,he,G.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Te,te,G.width,G.height,ae.depth,0,G.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?Be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,0,G.width,G.height,ae.depth,he,I,G.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Te,te,G.width,G.height,ae.depth,0,he,I,G.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{xe&&ye&&t.texStorage2D(i.TEXTURE_2D,at,te,be[0].width,be[0].height);for(let Te=0,He=be.length;Te<He;Te++)G=be[Te],S.format!==Nn?he!==null?xe?Be&&t.compressedTexSubImage2D(i.TEXTURE_2D,Te,0,0,G.width,G.height,he,G.data):t.compressedTexImage2D(i.TEXTURE_2D,Te,te,G.width,G.height,0,G.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?Be&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,G.width,G.height,he,I,G.data):t.texImage2D(i.TEXTURE_2D,Te,te,G.width,G.height,0,he,I,G.data)}else if(S.isDataArrayTexture)if(xe){if(ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,at,te,ae.width,ae.height,ae.depth),Be)if(S.layerUpdates.size>0){let Te=du(ae.width,ae.height,S.format,S.type);for(let He of S.layerUpdates){let Ze=ae.data.subarray(He*Te/ae.data.BYTES_PER_ELEMENT,(He+1)*Te/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,He,ae.width,ae.height,1,he,I,Ze)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,he,I,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,te,ae.width,ae.height,ae.depth,0,he,I,ae.data);else if(S.isData3DTexture)xe?(ye&&t.texStorage3D(i.TEXTURE_3D,at,te,ae.width,ae.height,ae.depth),Be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,he,I,ae.data)):t.texImage3D(i.TEXTURE_3D,0,te,ae.width,ae.height,ae.depth,0,he,I,ae.data);else if(S.isFramebufferTexture){if(ye)if(xe)t.texStorage2D(i.TEXTURE_2D,at,te,ae.width,ae.height);else{let Te=ae.width,He=ae.height;for(let Ze=0;Ze<at;Ze++)t.texImage2D(i.TEXTURE_2D,Ze,te,Te,He,0,he,I,null),Te>>=1,He>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let Te=i.canvas;if(Te.hasAttribute("layoutsubtree")||Te.setAttribute("layoutsubtree","true"),ae.parentNode!==Te){Te.appendChild(ae),u.add(S),Te.onpaint=He=>{let Ze=He.changedElements;for(let Pe of u)Ze.includes(Pe.image)&&(Pe.needsUpdate=!0)},Te.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ae);else{let Ze=i.RGBA,Pe=i.RGBA,bt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ze,Pe,bt,ae)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(be.length>0){if(xe&&ye){let Te=Ae(be[0]);t.texStorage2D(i.TEXTURE_2D,at,te,Te.width,Te.height)}for(let Te=0,He=be.length;Te<He;Te++)G=be[Te],xe?Be&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,he,I,G):t.texImage2D(i.TEXTURE_2D,Te,te,he,I,G);S.generateMipmaps=!1}else if(xe){if(ye){let Te=Ae(ae);t.texStorage2D(i.TEXTURE_2D,at,te,Te.width,Te.height)}Be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,I,ae)}else t.texImage2D(i.TEXTURE_2D,0,te,he,I,ae);_(S)&&S.mipmapsAutoUpdate===!0&&x(ue),Ce.__version=Me.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function we(E,S,J){if(S.image.length!==6)return;let ue=Ee(E,S),ce=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+J);let Me=n.get(ce);if(ce.version!==Me.__version||ue===!0){t.activeTexture(i.TEXTURE0+J);let Ce=mt.getPrimaries(mt.workingColorSpace),ne=S.colorSpace===en?null:mt.getPrimaries(S.colorSpace),ae=S.colorSpace===en||Ce===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let he=S.isCompressedTexture||S.image[0].isCompressedTexture,I=S.image[0]&&S.image[0].isDataTexture,te=[];for(let Pe=0;Pe<6;Pe++)!he&&!I?te[Pe]=v(S.image[Pe],!0,s.maxCubemapSize):te[Pe]=I?S.image[Pe].image:S.image[Pe],te[Pe]=pe(S,te[Pe]);let G=te[0],be=r.convert(S.format,S.colorSpace),xe=r.convert(S.type),ye=w(S.internalFormat,be,xe,S.normalized,S.colorSpace),Be=S.isVideoTexture!==!0,at=Me.__version===void 0||ue===!0,Te=ce.dataReady,He=T(S,G);_e(i.TEXTURE_CUBE_MAP,S);let Ze;if(S.isDepthTexture){if(ye=y(S.format===Zi,S.type),at)if(Be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ye,G.width,G.height);else for(let Pe=0;Pe<6;Pe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,ye,G.width,G.height,0,be,xe,null)}else if(he){Be&&at&&t.texStorage2D(i.TEXTURE_CUBE_MAP,He,ye,G.width,G.height);for(let Pe=0;Pe<6;Pe++){Ze=te[Pe].mipmaps;for(let bt=0;bt<Ze.length;bt++){let Pt=Ze[bt];S.format!==Nn?be!==null?Be?Te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,bt,0,0,Pt.width,Pt.height,be,Pt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,bt,ye,Pt.width,Pt.height,0,Pt.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,bt,0,0,Pt.width,Pt.height,be,xe,Pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,bt,ye,Pt.width,Pt.height,0,be,xe,Pt.data)}}}else{if(Ze=S.mipmaps,Be&&at){Ze.length>0&&He++;let Pe=Ae(te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,He,ye,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(I){Be?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,te[Pe].width,te[Pe].height,be,xe,te[Pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,ye,te[Pe].width,te[Pe].height,0,be,xe,te[Pe].data);for(let bt=0;bt<Ze.length;bt++){let Mn=Ze[bt].image[Pe].image;Be?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,bt+1,0,0,Mn.width,Mn.height,be,xe,Mn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,bt+1,ye,Mn.width,Mn.height,0,be,xe,Mn.data)}}else{Be?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,be,xe,te[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,ye,be,xe,te[Pe]);for(let bt=0;bt<Ze.length;bt++){let Pt=Ze[bt];Be?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,bt+1,0,0,be,xe,Pt.image[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,bt+1,ye,be,xe,Pt.image[Pe])}}}_(S)&&S.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),Me.__version=ce.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function Re(E,S,J,ue,ce,Me){let Ce=r.convert(J.format,J.colorSpace),ne=r.convert(J.type),ae=w(J.internalFormat,Ce,ne,J.normalized,J.colorSpace),he=n.get(S),I=n.get(J);if(I.__renderTarget=S,!he.__hasExternalTextures){let te=Math.max(1,S.width>>Me),G=Math.max(1,S.height>>Me);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,Me,ae,te,G,S.depth,0,Ce,ne,null):t.texImage2D(ce,Me,ae,te,G,0,Ce,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),de(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,ce,I.__webglTexture,0,Fe(S)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ue,ce,I.__webglTexture,Me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(E,S,J){if(i.bindRenderbuffer(i.RENDERBUFFER,E),S.depthBuffer){let ue=S.depthTexture,ce=ue&&ue.isDepthTexture?ue.type:null,Me=y(S.stencilBuffer,ce),Ce=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;de(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe(S),Me,S.width,S.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe(S),Me,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Me,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,E)}else{let ue=S.textures;for(let ce=0;ce<ue.length;ce++){let Me=ue[ce],Ce=r.convert(Me.format,Me.colorSpace),ne=r.convert(Me.type),ae=w(Me.internalFormat,Ce,ne,Me.normalized,Me.colorSpace);de(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe(S),ae,S.width,S.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe(S),ae,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ae,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function st(E,S,J){let ue=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=n.get(S.depthTexture);ce.__renderTarget=S;let Me=ue?S.depthTexture.image[0]:S.depthTexture.image;(!ce.__webglTexture||Me.width!==S.width||Me.height!==S.height)&&(Me.width=S.width,Me.height=S.height,S.depthTexture.needsUpdate=!0),ue?X(S.depthTexture,0):ie(S.depthTexture,0);let Ce=ce.__webglTexture,ne=Fe(S),ae=ue?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,he=S.depthTexture.format===Zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===ni)de(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,ae,Ce,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,he,ae,Ce,0);else if(S.depthTexture.format===Zi)de(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,ae,Ce,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,he,ae,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ke(E){let S=n.get(E),J=E.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==E.depthTexture){let ue=E.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ue){let ce=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ue.removeEventListener("dispose",ce)};ue.addEventListener("dispose",ce),S.__depthDisposeCallback=ce}S.__boundDepthTexture=ue}if(E.depthTexture&&!S.__autoAllocateDepthBuffer)if(J)for(let ue=0;ue<6;ue++)st(S.__webglFramebuffer[ue],E,ue);else E.texture.mipmaps.length>0?st(S.__webglFramebuffer[0],E,0):st(S.__webglFramebuffer,E,0);else if(J){S.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ue]),S.__webglDepthbuffer[ue]===void 0)S.__webglDepthbuffer[ue]=i.createRenderbuffer(),tt(S.__webglDepthbuffer[ue],E,!1);else{let ce=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=S.__webglDepthbuffer[ue];i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,Me)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),tt(S.__webglDepthbuffer,E,!1);else{let ce=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,Me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function $e(E,S,J){let ue=n.get(E);S!==void 0&&Re(ue.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&ke(E)}function dt(E){let S=E.texture,J=n.get(E),ue=n.get(S);E.addEventListener("dispose",U),F(E);let ce=E.textures,Me=E.isWebGLCubeRenderTarget===!0,Ce=ce.length>1;if(Ce||(ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture()),ue.__version=S.version,a.memory.textures++),Me){J.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(S.mipmaps.length>0){J.__webglFramebuffer[ne]=[];for(let ae=0;ae<S.mipmaps.length;ae++)J.__webglFramebuffer[ne][ae]=i.createFramebuffer()}else J.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(S.mipmaps.length>0){J.__webglFramebuffer=[];for(let ne=0;ne<S.mipmaps.length;ne++)J.__webglFramebuffer[ne]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let ne=0,ae=ce.length;ne<ae;ne++){let he=n.get(ce[ne]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&de(E)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ne=0;ne<ce.length;ne++){let ae=ce[ne];J.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[ne]);let he=r.convert(ae.format,ae.colorSpace),I=r.convert(ae.type),te=w(ae.internalFormat,he,I,ae.normalized,ae.colorSpace,E.isXRRenderTarget===!0),G=Fe(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,G,te,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,J.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),tt(J.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Me){t.bindTexture(i.TEXTURE_CUBE_MAP,ue.__webglTexture),_e(i.TEXTURE_CUBE_MAP,S);for(let ne=0;ne<6;ne++)if(S.mipmaps.length>0)for(let ae=0;ae<S.mipmaps.length;ae++)Re(J.__webglFramebuffer[ne][ae],E,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ae);else Re(J.__webglFramebuffer[ne],E,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);_(S)?x(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(Ce){for(let ne=0,ae=ce.length;ne<ae;ne++){let he=ce[ne],I=n.get(he),te=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(te=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,I.__webglTexture),_e(te,he),Re(J.__webglFramebuffer,E,he,i.COLOR_ATTACHMENT0+ne,te,0),_(he)&&x(te)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ne=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,ue.__webglTexture),_e(ne,S),S.mipmaps.length>0)for(let ae=0;ae<S.mipmaps.length;ae++)Re(J.__webglFramebuffer[ae],E,S,i.COLOR_ATTACHMENT0,ne,ae);else Re(J.__webglFramebuffer,E,S,i.COLOR_ATTACHMENT0,ne,0);_(S)?x(ne):S.mipmaps.length>0&&i.texParameteri(ne,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&ke(E)}function B(E){let S=E.textures;for(let J=0,ue=S.length;J<ue;J++){let ce=S[J];if(_(ce)&&ce.mipmapsAutoUpdate===!0){let Me=M(E),Ce=n.get(ce).__webglTexture;t.bindTexture(Me,Ce),x(Me),t.unbindTexture()}}}let fe=[];function Se(E){if(E.samples>0){if(de(E)===!1){let S=E.textures,J=E.width,ue=E.height,ce=i.COLOR_BUFFER_BIT,Me=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(E),ne=S.length>1;if(ne)for(let he=0;he<S.length;he++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let he=0;he<S.length;he++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[he]);let I=n.get(S[he]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,J,ue,0,0,J,ue,ce,i.NEAREST),l===!0&&(fe.length=0,fe.push(i.COLOR_ATTACHMENT0+he),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&fe.push(Me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let he=0;he<S.length;he++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[he]);let I=n.get(S[he]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,I,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let S=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Fe(E){return Math.min(s.maxSamples,E.samples)}function de(E){let S=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ve(E){let S=a.render.frame;h.get(E)!==S&&(h.set(E,S),E.update())}function pe(E,S){let J=E.colorSpace,ue=E.format,ce=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||J!==Tn&&J!==en&&(mt.getTransfer(J)===Rt?(ue!==Nn||ce!==yn)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",J)),S}function Ae(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=re,this.resetTextureUnits=q,this.getTextureUnits=L,this.setTextureUnits=H,this.setTexture2D=ie,this.setTexture2DArray=P,this.setTexture3D=V,this.setTextureCube=X,this.rebindTextures=$e,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=de,this.dispose=z}function A_(i,e){function t(n,s=en){let r,a=mt.getTransfer(s);if(n===yn)return i.UNSIGNED_BYTE;if(n===Vl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Kh)return i.BYTE;if(n===Jh)return i.SHORT;if(n===ea)return i.UNSIGNED_SHORT;if(n===Hl)return i.INT;if(n===Fn)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===Cn)return i.HALF_FLOAT;if(n===$h)return i.ALPHA;if(n===Qh)return i.RGB;if(n===Nn)return i.RGBA;if(n===ni)return i.DEPTH_COMPONENT;if(n===Zi)return i.DEPTH_STENCIL;if(n===ta)return i.RED;if(n===ql)return i.RED_INTEGER;if(n===bs)return i.RG;if(n===Xl)return i.RG_INTEGER;if(n===jl)return i.RGBA_INTEGER;if(n===co||n===ho||n===uo||n===fo)if(a===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kl||n===Jl||n===Yl||n===Zl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$l||n===Ql||n===ec||n===tc||n===nc||n===po||n===ic)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$l||n===Ql)return a===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ec)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===tc)return r.COMPRESSED_R11_EAC;if(n===nc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===po)return r.COMPRESSED_RG11_EAC;if(n===ic)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===bc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ac)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===oc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===lc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bc)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xc||n===vc||n===yc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===xc)return a===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_c||n===Mc||n===mo||n===wc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===_c)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var E_=`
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

}`,Eu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Qa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Nt({vertexShader:E_,fragmentShader:R_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ge(new dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ru=class extends ii{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,b=typeof XRWebGLBinding<"u",m=new Eu,p={},v=t.getContextAttributes(),_=null,x=null,M=[],w=[],y=new Qe,T=null,F=null,C=new Yt;C.viewport=new ht;let N=new Yt;N.viewport=new ht;let U=[C,N],K=new Fl,D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ie=M[j];return ie===void 0&&(ie=new kr,M[j]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(j){let ie=M[j];return ie===void 0&&(ie=new kr,M[j]=ie),ie.getGripSpace()},this.getHand=function(j){let ie=M[j];return ie===void 0&&(ie=new kr,M[j]=ie),ie.getHandSpace()};function $(j){let ie=w.indexOf(j.inputSource);if(ie===-1)return;let P=M[ie];P!==void 0&&(P.update(j.inputSource,j.frame,c||a),P.dispatchEvent({type:j.type,data:j.inputSource}))}function Y(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",W);for(let j=0;j<M.length;j++){let ie=w[j];ie!==null&&(w[j]=null,M[j].disconnect(ie))}D=null,z=null,m.reset();for(let j in p)delete p[j];if(e.setRenderTarget(_),d=null,f=null,u=null,s=null,x=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(y.width,y.height,!1),F!==null){let j=F.camera;j.fov=F.fov,j.zoom=F.zoom,j.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",W),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(y),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let P=null,V=null,X=null;v.depth&&(X=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,P=v.stencil?Zi:ni,V=v.stencil?er:Fn);let le={colorFormat:t.RGBA8,depthFormat:X,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(le),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new ln(f.textureWidth,f.textureHeight,{format:Nn,type:yn,depthTexture:new Jn(f.textureWidth,f.textureHeight,V,void 0,void 0,void 0,void 0,void 0,void 0,P),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let P={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,P),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new ln(d.framebufferWidth,d.framebufferHeight,{format:Nn,type:yn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),re.setContext(s),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(j){for(let ie=0;ie<j.removed.length;ie++){let P=j.removed[ie],V=w.indexOf(P);V>=0&&(w[V]=null,M[V].disconnect(P))}for(let ie=0;ie<j.added.length;ie++){let P=j.added[ie],V=w.indexOf(P);if(V===-1){for(let le=0;le<M.length;le++)if(le>=w.length){w.push(P),V=le;break}else if(w[le]===null){w[le]=P,V=le;break}if(V===-1)break}let X=M[V];X&&X.connect(P)}}function O(j,ie){ie===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ie.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ie=j.near,P=j.far;m.texture!==null&&(m.depthNear>0&&(ie=m.depthNear),m.depthFar>0&&(P=m.depthFar)),K.near=N.near=C.near=ie,K.far=N.far=C.far=P,(D!==K.near||z!==K.far)&&(s.updateRenderState({depthNear:K.near,depthFar:K.far}),D=K.near,z=K.far),K.layers.mask=j.layers.mask|6,C.layers.mask=K.layers.mask&-5,N.layers.mask=K.layers.mask&-3;let V=j.parent,X=K.cameras;O(K,V);for(let le=0;le<X.length;le++)O(X[le],V);K.projectionMatrix.copy(C.projectionMatrix),K.projectionMatrixInverse.copy(C.projectionMatrixInverse),F===null&&j.isPerspectiveCamera&&(F={camera:j,fov:j.fov,zoom:j.zoom}),q(j,K,V)};function q(j,ie,P){P===null?j.matrix.copy(ie.matrixWorld):(j.matrix.copy(P.matrixWorld),j.matrix.invert(),j.matrix.multiply(ie.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ie.projectionMatrix),j.projectionMatrixInverse.copy(ie.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=zs*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(K)},this.getCameraTexture=function(j){return p[j]};let L=null;function H(j,ie){if(h=ie.getViewerPose(c||a),g=ie,h!==null){let P=h.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let V=!1;P.length!==K.cameras.length&&(K.cameras.length=0,V=!0);for(let oe=0;oe<P.length;oe++){let _e=P[oe],Ee=null;if(d!==null)Ee=d.getViewport(_e);else{let Ge=u.getViewSubImage(f,_e);Ee=Ge.viewport,oe===0&&(e.setRenderTargetTextures(x,Ge.colorTexture,Ge.depthStencilTexture),e.setRenderTarget(x))}let me=U[oe];me===void 0&&(me=new Yt,me.layers.enable(oe),me.viewport=new ht,U[oe]=me),me.matrix.fromArray(_e.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(_e.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),oe===0&&(K.matrix.copy(me.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),V===!0&&K.cameras.push(me)}let X=s.enabledFeatures;if(X&&X.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){u=n.getBinding();let oe=u.getDepthInformation(P[0]);oe&&oe.isValid&&oe.texture&&m.init(oe,s.renderState)}if(X&&X.includes("camera-access")&&b){e.state.unbindTexture(),u=n.getBinding();for(let oe=0;oe<P.length;oe++){let _e=P[oe].camera;if(_e){let Ee=p[_e];Ee||(Ee=new Qa,p[_e]=Ee);let me=u.getCameraImage(_e);Ee.sourceTexture=me}}}}for(let P=0;P<M.length;P++){let V=w[P],X=M[P];V!==null&&X!==void 0&&X.update(V,ie,c||a)}L&&L(j,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}let re=new em;re.setAnimationLoop(H),this.setAnimationLoop=function(j){L=j},this.dispose=function(){}}},C_=new ze,hm=new rt;hm.set(-1,0,0,0,1,0,0,0,1);function P_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,hu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,_,x){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),b(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===jt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===jt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),_=v.envMap,x=v.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(C_.makeRotationFromEuler(x)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(hm),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===jt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function b(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function I_(i,e,t,n){let s={},r={};function a(v,_){let x=_.program;n.uniformBlockBinding(v,x,s[v.id])}function o(v,_){let x=s[v.id];x===void 0&&(g(v),x=l(v),s[v.id]=x,v.addEventListener("dispose",m));let M=_.program;n.updateUBOMapping(v,M);let w=e.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){let _=i.createBuffer(),x=v.__size,M=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,x,M),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function c(v){let _=s[v.id],x=v.uniforms,M=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,y=x.length;w<y;w++){let T=x[w];if(Array.isArray(T))for(let F=0,C=T.length;F<C;F++)h(T[F],w,F,M);else h(T,w,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,_,x,M){if(f(v,_,x,M)===!0){let w=v.__offset,y=v.value;if(Array.isArray(y)){let T=0;for(let F=0;F<y.length;F++){let C=y[F],N=b(C,!0);u(C,v.__data,T),T+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function u(v,_,x){typeof v=="number"||typeof v=="boolean"?_[x]=v:v.isMatrix3?(_[x]=v.elements[0],_[x+1]=v.elements[1],_[x+2]=v.elements[2],_[x+3]=0,_[x+4]=v.elements[3],_[x+5]=v.elements[4],_[x+6]=v.elements[5],_[x+7]=0,_[x+8]=v.elements[6],_[x+9]=v.elements[7],_[x+10]=v.elements[8],_[x+11]=0):ArrayBuffer.isView(v)?_.set(v.subarray(0,_.length-x),x):v.toArray(_,x)}function f(v,_,x,M){let w=v.value,y=_+"_"+x;if(Array.isArray(w)){M[y]===void 0&&(M[y]=[]);let T=M[y],F=!1;for(let C=0;C<w.length;C++)d(w[C],T,C)===!0&&(F=!0);return F}return d(w,M,y)}function d(v,_,x){if(_[x]===void 0)return typeof v=="number"||typeof v=="boolean"?_[x]=v:ArrayBuffer.isView(v)?_[x]=v.slice():_[x]=v.clone(),!0;{let M=_[x];if(typeof v=="number"||typeof v=="boolean"){if(M!==v)return _[x]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(M.equals(v)===!1)return M.copy(v),!0}}return!1}function g(v){let _=v.uniforms,x=0,M=16;for(let y=0,T=_.length;y<T;y++){let F=Array.isArray(_[y])?_[y]:[_[y]];for(let C=0,N=F.length;C<N;C++){let U=F[C],K=Array.isArray(U.value)?U.value:[U.value],D=Array.isArray(_[y])||Array.isArray(U.value),z=x;for(let Y=0,W=K.length;Y<W;Y++){let O=K[Y],q=b(O,D),L=x%M,H=L%q.boundary,re=L+H;x+=H,re!==0&&M-re<q.storage&&(x+=M-re),Y===0&&(z=x),x+=q.storage}let $=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new $((x-z)/Float32Array.BYTES_PER_ELEMENT),U.__offset=z}}let w=x%M;return w>0&&(x+=M-w),v.__size=x,v.__cache={},this}function b(v,_){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=16,x.storage=48):v.isMatrix4?(x.boundary=16,x.storage=64):v.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(x.boundary=16,x.storage=v.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",v),_===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(v){let _=v.target;_.removeEventListener("dispose",m),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}var L_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_i=null;function D_(){return _i===null&&(_i=new si(L_,16,16,bs,Cn),_i.name="DFG_LUT",_i.minFilter=wt,_i.magFilter=wt,_i.wrapS=qt,_i.wrapT=qt,_i.generateMipmaps=!1,_i.needsUpdate=!0),_i}var Ic=class{constructor(e={}){let{canvas:t=Sp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=yn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let b=d,m=new Set([jl,Xl,ql]),p=new Set([yn,Fn,ea,er,Vl,Wl]),v=new Uint32Array(4),_=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},M=null,w=null,y=[],T=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,U=null,K=null,D=null,z=null;this._outputColorSpace=We;let $=0,Y=0,W=null,O=-1,q=null,L=new ht,H=new ht,re=null,j=new De(0),ie=0,P=t.width,V=t.height,X=1,le=null,ve=null,oe=new ht(0,0,P,V),_e=new ht(0,0,P,V),Ee=!1,me=new ps,Ge=new wl,ee=!1,we=!1,Re=new ze,tt=new R,st=new ht,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$e=!1;function dt(){return W===null?X:1}let B=n;function fe(A,k){return t.getContext(A,k)}let Se,Fe,de,Ve,pe,Ae,E,S,J,ue,ce,Me,Ce,ne,ae,he,I,te,G,be,xe,ye,Be;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",Ze,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),B===null){let k="webgl2";if(B=fe(k,A),B===null)throw fe(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}at()}catch(A){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),it("WebGLRenderer: "+A.message),A}function at(){Se=new Wv(B),Se.init(),xe=new A_(B,Se),Fe=new Dv(B,Se,e,xe),de=new S_(B,Se),Fe.reversedDepthBuffer&&f&&de.buffers.depth.setReversed(!0),K=B.createFramebuffer(),D=B.createFramebuffer(),z=B.createFramebuffer(),Ve=new jv(B),pe=new h_,Ae=new T_(B,Se,de,pe,Fe,xe,Ve),E=new Vv(C),S=new Jg(B),ye=new Iv(B,S),J=new qv(B,S,Ve,ye),ue=new Jv(B,J,S,ye,Ve),te=new Kv(B,Fe,Ae),ae=new Fv(pe),ce=new c_(C,E,Se,Fe,ye,ae),Me=new P_(C,pe),Ce=new f_,ne=new x_(Se),I=new Pv(C,E,de,ue,g,l),he=new w_(C,ue,Fe),Be=new I_(B,Ve,Fe,de),G=new Lv(B,Se,Ve),be=new Xv(B,Se,Ve),Ve.programs=ce.programs,C.capabilities=Fe,C.extensions=Se,C.properties=pe,C.renderLists=Ce,C.shadowMap=he,C.state=de,C.info=Ve}b!==yn&&(F=new Zv(b,t.width,t.height,o,s,r));let Te=new Ru(C,B);this.xr=Te,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let A=Se.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Se.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(A){A!==void 0&&(X=A,this.setSize(P,V,!1))},this.getSize=function(A){return A.set(P,V)},this.setSize=function(A,k,se=!0){if(Te.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}P=A,V=k,t.width=Math.floor(A*X),t.height=Math.floor(k*X),se===!0&&(t.style.width=A+"px",t.style.height=k+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(P*X,V*X).floor()},this.setDrawingBufferSize=function(A,k,se){P=A,V=k,X=se,t.width=Math.floor(A*se),t.height=Math.floor(k*se),this.setViewport(0,0,A,k)},this.setEffects=function(A){if(b===yn){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let k=0;k<A.length;k++)if(A[k].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(L)},this.getViewport=function(A){return A.copy(oe)},this.setViewport=function(A,k,se,Z){A.isVector4?oe.set(A.x,A.y,A.z,A.w):oe.set(A,k,se,Z),de.viewport(L.copy(oe).multiplyScalar(dt()).round())},this.getScissor=function(A){return A.copy(_e)},this.setScissor=function(A,k,se,Z){A.isVector4?_e.set(A.x,A.y,A.z,A.w):_e.set(A,k,se,Z),de.scissor(H.copy(_e).multiplyScalar(dt()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(A){de.setScissorTest(Ee=A)},this.setOpaqueSort=function(A){le=A},this.setTransparentSort=function(A){ve=A},this.getClearColor=function(A){return A.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(A=!0,k=!0,se=!0){let Z=0;if(A){let Q=!1;if(W!==null){let Le=W.texture.format;Q=m.has(Le)}if(Q){let Le=W.texture.type,qe=p.has(Le),Ie=I.getClearColor(),Oe=I.getClearAlpha(),Je=Ie.r,lt=Ie.g,yt=Ie.b;qe?(v[0]=Je,v[1]=lt,v[2]=yt,v[3]=Oe,B.clearBufferuiv(B.COLOR,0,v)):(_[0]=Je,_[1]=lt,_[2]=yt,_[3]=Oe,B.clearBufferiv(B.COLOR,0,_))}else Z|=B.COLOR_BUFFER_BIT}k&&(Z|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(Z|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&B.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),U=A},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),I.dispose(),Ce.dispose(),ne.dispose(),Ae.dispose(),pe.dispose(),E.dispose(),ue.dispose(),J.dispose(),ye.dispose(),Be.dispose(),ce.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",Fo),Te.removeEventListener("sessionend",No),Pi.stop()};function He(A){A.preventDefault(),za("WebGLRenderer: Context Lost."),N=!0}function Ze(){za("WebGLRenderer: Context Restored."),N=!1;let A=Ve.autoReset,k=he.enabled,se=he.autoUpdate,Z=he.needsUpdate,Q=he.type;at(),Ve.autoReset=A,he.enabled=k,he.autoUpdate=se,he.needsUpdate=Z,he.type=Q}function Pe(A){it("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function bt(A){let k=A.target;k.removeEventListener("dispose",bt),Pt(k)}function Pt(A){Mn(A),pe.remove(A)}function Mn(A){let k=pe.get(A).programs;k!==void 0&&(k.forEach(function(se){ce.releaseProgram(se)}),A.isShaderMaterial&&ce.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,se,Z,Q,Le){k===null&&(k=ke);let qe=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Ie=B0(A,k,se,Z,Q);de.setMaterial(Z,qe);let Oe=se.index,Je=1;if(Z.wireframe===!0){if(Oe=J.getWireframeAttribute(se),Oe===void 0)return;Je=2}let lt=se.drawRange,yt=se.attributes.position,Xe=lt.start*Je,_t=(lt.start+lt.count)*Je;Le!==null&&(Xe=Math.max(Xe,Le.start*Je),_t=Math.min(_t,(Le.start+Le.count)*Je)),Oe!==null?(Xe=Math.max(Xe,0),_t=Math.min(_t,Oe.count)):yt!=null&&(Xe=Math.max(Xe,0),_t=Math.min(_t,yt.count));let Kt=_t-Xe;if(Kt<0||Kt===1/0)return;ye.setup(Q,Z,Ie,se,Oe);let Ut,Dt=G;if(Oe!==null&&(Ut=S.get(Oe),Dt=be,Dt.setIndex(Ut)),Q.isMesh)Z.wireframe===!0?(de.setLineWidth(Z.wireframeLinewidth*dt()),Dt.setMode(B.LINES)):Dt.setMode(B.TRIANGLES);else if(Q.isLine){let mn=Z.linewidth;mn===void 0&&(mn=1),de.setLineWidth(mn*dt()),Q.isLineSegments?Dt.setMode(B.LINES):Q.isLineLoop?Dt.setMode(B.LINE_LOOP):Dt.setMode(B.LINE_STRIP)}else Q.isPoints?Dt.setMode(B.POINTS):Q.isSprite&&Dt.setMode(B.TRIANGLES);if(Q.isBatchedMesh)if(Se.get("WEBGL_multi_draw"))Dt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let mn=Q._multiDrawStarts,je=Q._multiDrawCounts,wn=Q._multiDrawCount,At=Oe?S.get(Oe).bytesPerElement:1,Cs=pe.get(Z).currentProgram.getUniforms();for(let gn=0;gn<wn;gn++)Cs.setValue(B,"_gl_DrawID",gn),Dt.render(mn[gn]/At,je[gn])}else if(Q.isInstancedMesh)Dt.renderInstances(Xe,Kt,Q.count);else if(se.isInstancedBufferGeometry){let mn=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,je=Math.min(se.instanceCount,mn);Dt.renderInstances(Xe,Kt,je)}else Dt.render(Xe,Kt)};function Rs(A,k,se,Z){U!==null&&A.isNodeMaterial&&U.setObject(Z,A),ee===!0&&ae.setState(A,se,!1),A.transparent===!0&&A.side===kt&&A.forceSinglePass===!1?(A.side=jt,A.needsUpdate=!0,wa(A,k,Z),A.side=vn,A.needsUpdate=!0,wa(A,k,Z),A.side=kt):wa(A,k,Z)}this.compile=function(A,k,se=null){se===null&&(se=A),U!==null&&U.renderStart(A,k,se),w=ne.get(se),w.init(k),T.push(w),se.traverseVisible(function(Q){Q.isLight&&Q.layers.test(k.layers)&&(w.pushLight(Q),Q.castShadow&&w.pushShadow(Q))}),A!==se&&A.traverseVisible(function(Q){Q.isLight&&Q.layers.test(k.layers)&&(w.pushLight(Q),Q.castShadow&&w.pushShadow(Q))}),w.setupLights(),U!==null&&U.updateLights(w.state.lightsArray),we=this.localClippingEnabled,ee=ae.init(this.clippingPlanes,we),ee===!0&&ae.setGlobalState(this.clippingPlanes,k),U!==null&&he.render(w.state.shadowsArray,se,k);let Z=new Set;return A.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Le=Q.material;if(Le)if(Array.isArray(Le))for(let qe=0;qe<Le.length;qe++){let Ie=Le[qe];Rs(Ie,se,k,Q),Z.add(Ie)}else Rs(Le,se,k,Q),Z.add(Le)}),w=T.pop(),U!==null&&U.renderEnd(),Z},this.compileAsync=function(A,k,se=null){let Z=this.compile(A,k,se);return new Promise(Q=>{function Le(){if(Z.forEach(function(qe){let Oe=pe.get(qe).currentProgram;(Oe===void 0||Oe.isReady())&&Z.delete(qe)}),Z.size===0){Q(A);return}setTimeout(Le,10)}Se.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let ui=null;function th(A){ui&&ui(A)}function Fo(){Pi.stop()}function No(){Pi.start()}let Pi=new em;Pi.setAnimationLoop(th),typeof self<"u"&&Pi.setContext(self),this.setAnimationLoop=function(A){ui=A,Te.setAnimationLoop(A),A===null?Pi.stop():Pi.start()},Te.addEventListener("sessionstart",Fo),Te.addEventListener("sessionend",No),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U!==null&&U.renderStart(A,k);let se=Te.enabled===!0&&Te.isPresenting===!0,Z=F!==null&&(W===null||se)&&F.begin(C,W);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(k),k=Te.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,k,W),w=ne.get(A,T.length),w.init(k),w.state.textureUnits=Ae.getTextureUnits(),T.push(w),Re.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Ge.setFromArrayCamera(k):me.setFromProjectionMatrix(Re,jn,k.reversedDepth),we=this.localClippingEnabled,ee=ae.init(this.clippingPlanes,we),M=Ce.get(A,y.length),M.init(),y.push(M),this.info.render.frame++,Te.enabled===!0&&Te.isPresenting===!0){let qe=C.xr.getDepthSensingMesh();qe!==null&&Ma(qe,k,-1/0,C.sortObjects)}Ma(A,k,0,C.sortObjects),M.finish(),U!==null&&U.updateLights(w.state.lightsArray),C.sortObjects===!0&&M.sort(le,ve),$e=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,$e&&I.addToRenderList(M,A),this.info.autoReset===!0&&this.info.reset(),ee===!0&&ae.beginShadows();let Q=w.state.shadowsArray;if(he.render(Q,A,k),ee===!0&&ae.endShadows(),(Z&&F.hasRenderPass())===!1){let qe=M.opaque,Ie=M.transmissive;if(w.setupLights(),k.isArrayCamera){let Oe=k.cameras;if(Ie.length>0)for(let Je=0,lt=Oe.length;Je<lt;Je++){let yt=Oe[Je];$f(qe,Ie,A,yt)}$e&&I.render(A);for(let Je=0,lt=Oe.length;Je<lt;Je++){let yt=Oe[Je];Zf(M,A,yt,yt.viewport)}}else Ie.length>0&&$f(qe,Ie,A,k),$e&&I.render(A),Zf(M,A,k)}W!==null&&Y===0&&(Ae.updateMultisampleRenderTarget(W),Ae.updateRenderTargetMipmap(W)),Z&&F.end(C),A.isScene===!0&&A.onAfterRender(C,A,k),ye.resetDefaultState(),O=-1,q=null,T.pop(),T.length>0?(w=T[T.length-1],Ae.setTextureUnits(w.state.textureUnits),ee===!0&&ae.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,y.pop(),y.length>0?M=y[y.length-1]:M=null,U!==null&&U.renderEnd()};function Ma(A,k,se,Z){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)se=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){let qe=k.isArrayCamera?Ge:me;if(!A.frustumCulled||A.intersectsFrustum(qe)){Z&&st.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Re);let Ie=ue.update(A),Oe=A.material;Oe.visible&&M.push(A,Ie,Oe,se,st.z,null,k)}}else if(A.isMesh||A.isLine||A.isPoints){let qe=k.isArrayCamera?Ge:me;if(!A.frustumCulled||A.intersectsFrustum(qe)){let Ie=ue.update(A),Oe=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),st.copy(A.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),st.copy(Ie.boundingSphere.center)),st.applyMatrix4(A.matrixWorld).applyMatrix4(Re)),Array.isArray(Oe)){let Je=Ie.groups;for(let lt=0,yt=Je.length;lt<yt;lt++){let Xe=Je[lt],_t=Oe[Xe.materialIndex];_t&&_t.visible&&M.push(A,Ie,_t,se,st.z,Xe,k)}}else Oe.visible&&M.push(A,Ie,Oe,se,st.z,null,k)}}}let Le=A.children;for(let qe=0,Ie=Le.length;qe<Ie;qe++)Ma(Le[qe],k,se,Z)}function Zf(A,k,se,Z){let{opaque:Q,transmissive:Le,transparent:qe}=A;w.setupLightsView(se),ee===!0&&ae.setGlobalState(C.clippingPlanes,se),Z&&de.viewport(L.copy(Z)),Q.length>0&&Uo(Q,k,se),Le.length>0&&Uo(Le,k,se),qe.length>0&&Uo(qe,k,se),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function $f(A,k,se,Z){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Z.id]===void 0){let Xe=Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Z.id]=new ln(1,1,{generateMipmaps:!0,type:Xe?Cn:yn,minFilter:Rn,samples:Math.max(4,Fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}let Le=w.state.transmissionRenderTarget[Z.id],qe=Z.viewport||L;Le.setSize(qe.z*C.transmissionResolutionScale,qe.w*C.transmissionResolutionScale);let Ie=C.getRenderTarget(),Oe=C.getActiveCubeFace(),Je=C.getActiveMipmapLevel();C.setRenderTarget(Le),C.getClearColor(j),ie=C.getClearAlpha(),ie<1&&C.setClearColor(16777215,.5),C.clear(),$e&&I.render(se);let lt=C.toneMapping;C.toneMapping=vi;let yt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),w.setupLightsView(Z),ee===!0&&ae.setGlobalState(C.clippingPlanes,Z),Uo(A,se,Z),Ae.updateMultisampleRenderTarget(Le),Ae.updateRenderTargetMipmap(Le),Se.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let _t=0,Kt=k.length;_t<Kt;_t++){let Ut=k[_t],{object:Dt,geometry:mn,material:je,group:wn}=Ut;if(je.side===kt&&Dt.layers.test(Z.layers)){let At=je.side;je.side=jt,je.needsUpdate=!0,Qf(Dt,se,Z,mn,je,wn),je.side=At,je.needsUpdate=!0,Xe=!0}}Xe===!0&&(Ae.updateMultisampleRenderTarget(Le),Ae.updateRenderTargetMipmap(Le))}C.setRenderTarget(Ie,Oe,Je),C.setClearColor(j,ie),yt!==void 0&&(Z.viewport=yt),C.toneMapping=lt}function Uo(A,k,se){let Z=k.isScene===!0?k.overrideMaterial:null;for(let Q=0,Le=A.length;Q<Le;Q++){let qe=A[Q],{object:Ie,geometry:Oe,group:Je}=qe,lt=qe.material;lt.allowOverride===!0&&Z!==null&&(lt=Z),Ie.layers.test(se.layers)&&Qf(Ie,k,se,Oe,lt,Je)}}function Qf(A,k,se,Z,Q,Le){U!==null&&Q.isNodeMaterial&&U.setObject(A,Q),A.onBeforeRender(C,k,se,Z,Q,Le),A.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Q.onBeforeRender(C,k,se,Z,A,Le),Q.transparent===!0&&Q.side===kt&&Q.forceSinglePass===!1?(Q.side=jt,Q.needsUpdate=!0,C.renderBufferDirect(se,k,Z,Q,A,Le),Q.side=vn,Q.needsUpdate=!0,C.renderBufferDirect(se,k,Z,Q,A,Le),Q.side=kt):C.renderBufferDirect(se,k,Z,Q,A,Le),A.onAfterRender(C,k,se,Z,Q,Le)}function ed(A){let k=0;for(let se of A)se.texture!==null&&k++;return k}function wa(A,k,se){k.isScene!==!0&&(k=ke);let Z=pe.get(A),Q=w.state.lights,Le=w.state.shadowsArray,qe=Q.state.version,Ie=ce.getParameters(A,Q.state,Le,k,se,w.state.lightProbeGridArray),Oe=ce.getProgramCacheKey(Ie),Je=Z.programs;Z.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?k.environment:null,Z.fog=k.fog;let lt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Z.envMap=E.get(A.envMap||Z.environment,lt),Z.envMapRotation=Z.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,Je===void 0&&(A.addEventListener("dispose",bt),Je=new Map,Z.programs=Je,Z.programVariants=new Map);let yt=Je.get(Oe);if(yt!==void 0){if(Z.currentProgram===yt&&Z.lightsStateVersion===qe)return nd(A,Ie),yt}else Ie.uniforms=ce.getUniforms(A),U!==null&&A.isNodeMaterial&&U.build(A,se,Ie),A.onBeforeCompile(Ie,C),yt=ce.acquireProgram(Ie,Oe),Je.set(Oe,yt),Z.uniforms=Ie.uniforms;let Xe=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Xe.clippingPlanes=ae.uniform),nd(A,Ie),Z.needsLights=G0(A),Z.lightsStateVersion=qe,Z.needsLights&&(Xe.ambientLightColor.value=Q.state.ambient,Xe.lightProbe.value=Q.state.probe,Xe.sunLights.value=Q.state.sun,Xe.sunLightShadows.value=Q.state.sunShadow,Xe.directionalLights.value=Q.state.directional,Xe.directionalLightShadows.value=Q.state.directionalShadow,Xe.spotLights.value=Q.state.spot,Xe.spotLightShadows.value=Q.state.spotShadow,Xe.rectAreaLights.value=Q.state.rectArea,Xe.ltc_1.value=Q.state.rectAreaLTC1,Xe.ltc_2.value=Q.state.rectAreaLTC2,Xe.pointLights.value=Q.state.point,Xe.pointLightShadows.value=Q.state.pointShadow,Xe.hemisphereLights.value=Q.state.hemi,Xe.sunShadowMatrix.value=Q.state.sunShadowMatrix,Xe.sunShadowCascade.value=Q.state.sunShadowCascade,Xe.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Xe.spotLightMatrix.value=Q.state.spotLightMatrix,Xe.spotLightMap.value=Q.state.spotLightMap,Xe.pointShadowMatrix.value=Q.state.pointShadowMatrix),Z.numLightProbeGrids=ed(w.state.lightProbeGridArray),Z.currentProgram=yt,Z.uniformsList=null,yt}function k0(A,k,se,Z,Q){let Le=pe.get(A),qe=Le.currentProgram.id+","+Z+","+Q,Ie=Le.programVariants.get(qe);return Ie===void 0?(Ie=wa(A,k,se),Le.programVariants.set(qe,Ie)):(Le.currentProgram=Ie,Le.uniformsList=null,Le.outputColorSpace=Z,Le.toneMapping=Q),Ie}function td(A){if(A.uniformsList===null){let k=A.currentProgram.getUniforms();A.uniformsList=ia.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function nd(A,k){let se=pe.get(A);se.outputColorSpace=k.outputColorSpace,se.batching=k.batching,se.batchingColor=k.batchingColor,se.instancing=k.instancing,se.instancingColor=k.instancingColor,se.instancingMorph=k.instancingMorph,se.skinning=k.skinning,se.morphTargets=k.morphTargets,se.morphNormals=k.morphNormals,se.morphColors=k.morphColors,se.morphTargetsCount=k.morphTargetsCount,se.numClippingPlanes=k.numClippingPlanes,se.numIntersection=k.numClipIntersection,se.vertexAlphas=k.vertexAlphas,se.vertexTangents=k.vertexTangents,se.toneMapping=k.toneMapping}function B0(A,k,se,Z,Q){k.isScene!==!0&&(k=ke),Ae.resetTextureUnits();let Le=k.fog,qe=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?k.environment:null,Ie=W===null?C.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:mt.workingColorSpace,Oe=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Je=E.get(Z.envMap||qe,Oe),lt=Z.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,yt=!!se.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Xe=!!se.morphAttributes.position,_t=!!se.morphAttributes.normal,Kt=!!se.morphAttributes.color,Ut=vi;Z.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Ut=C.toneMapping);let Dt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,mn=Dt!==void 0?Dt.length:0,je=pe.get(Z),wn=w.state.lights;if(ee===!0&&(we===!0||A!==q)){let Gt=A===q&&Z.id===O;ae.setState(Z,A,Gt)}let At=!1,Cs=!1;Z.version===je.__version?je.needsLights&&je.lightsStateVersion!==wn.state.version||Q.isBatchedMesh&&je.batching===!1||!Q.isBatchedMesh&&je.batching===!0||Q.isBatchedMesh&&je.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&je.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&je.instancing===!1||!Q.isInstancedMesh&&je.instancing===!0||Q.isSkinnedMesh&&je.skinning===!1||!Q.isSkinnedMesh&&je.skinning===!0||Q.isInstancedMesh&&je.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&je.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&je.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&je.instancingMorph===!1&&Q.morphTexture!==null||je.envMap!==Je||Z.fog===!0&&je.fog!==Le||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==ae.numPlanes||je.numIntersection!==ae.numIntersection)||je.vertexAlphas!==lt||je.vertexTangents!==yt||je.morphTargets!==Xe||je.morphNormals!==_t||je.morphColors!==Kt||je.morphTargetsCount!==mn||je.numLightProbeGrids!==ed(w.state.lightProbeGridArray)?At=!0:(je.outputColorSpace!==Ie||je.toneMapping!==Ut)&&(Cs=!0):(At=!0,je.__version=Z.version);let gn=je.currentProgram;(At===!0||Cs===!0)&&(gn=Cs===!0?k0(Z,k,Q,Ie,Ut):wa(Z,k,Q),U&&Z.isNodeMaterial&&U.onUpdateProgram(Z,gn,je));let Oo=!1,as=!1,Ps=!1,St=gn.getUniforms(),un=je.uniforms;if(de.useProgram(gn.program)&&(Oo=!0,as=!0,Ps=!0),Z.id!==O&&(O=Z.id,as=!0),Oo||q!==A){de.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),St.setValue(B,"projectionMatrix",A.projectionMatrix),St.setValue(B,"viewMatrix",A.matrixWorldInverse);let an=St.map.cameraPosition;an!==void 0&&an.setValue(B,tt.setFromMatrixPosition(A.matrixWorld)),Fe.logarithmicDepthBuffer&&St.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&St.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),q!==A&&(q=A,as=!0,Ps=!0)}if(je.needsLights&&(wn.state.sunShadowMap.length>0&&St.setValue(B,"sunShadowMap",wn.state.sunShadowMap,Ae),wn.state.directionalShadowMap.length>0&&St.setValue(B,"directionalShadowMap",wn.state.directionalShadowMap,Ae),wn.state.spotShadowMap.length>0&&St.setValue(B,"spotShadowMap",wn.state.spotShadowMap,Ae),wn.state.pointShadowMap.length>0&&St.setValue(B,"pointShadowMap",wn.state.pointShadowMap,Ae)),Q.isSkinnedMesh){St.setOptional(B,Q,"bindMatrix"),St.setOptional(B,Q,"bindMatrixInverse");let Gt=Q.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),St.setValue(B,"boneTexture",Gt.boneTexture,Ae))}Q.isBatchedMesh&&(St.setOptional(B,Q,"batchingTexture"),St.setValue(B,"batchingTexture",Q._matricesTexture,Ae),St.setOptional(B,Q,"batchingIdTexture"),St.setValue(B,"batchingIdTexture",Q._indirectTexture,Ae),St.setOptional(B,Q,"batchingColorTexture"),Q._colorsTexture!==null&&St.setValue(B,"batchingColorTexture",Q._colorsTexture,Ae));let Zn=se.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&te.update(Q,se,gn),(as||je.receiveShadow!==Q.receiveShadow)&&(je.receiveShadow=Q.receiveShadow,St.setValue(B,"receiveShadow",Q.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&k.environment!==null&&(un.envMapIntensity.value=k.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=D_()),as){if(St.setValue(B,"toneMappingExposure",C.toneMappingExposure),je.needsLights&&z0(un,Ps),Le&&Z.fog===!0&&Me.refreshFogUniforms(un,Le),Me.refreshMaterialUniforms(un,Z,X,V,w.state.transmissionRenderTarget[A.id]),je.needsLights&&je.numLightProbeGrids>0){let Gt=x,an=0;for(let Ii of w.state.lightProbeGridArray)Ii.texture!==null&&(Gt.textures[an]=Ii.texture,Gt.min[an]=Ii.boundingBox.min,Gt.max[an]=Ii.boundingBox.max,Gt.resolution[an]=Ii.resolution,an++);for(let Ii in Gt)Gt[Ii].length=an;un.probesSH.value=Gt.textures,un.probesMin.value=Gt.min,un.probesMax.value=Gt.max,un.probesResolution.value=Gt.resolution}ia.upload(B,td(je),un,Ae)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(ia.upload(B,td(je),un,Ae),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&St.setValue(B,"center",Q.center),St.setValue(B,"modelViewMatrix",Q.modelViewMatrix),St.setValue(B,"normalMatrix",Q.normalMatrix),St.setValue(B,"modelMatrix",Q.matrixWorld),Z.uniformsGroups!==void 0){let Gt=Z.uniformsGroups;for(let an=0,Ii=Gt.length;an<Ii;an++){let sd=Gt[an];Be.update(sd,gn),Be.bind(sd,gn)}}return gn}function z0(A,k){A.ambientLightColor.needsUpdate=k,A.lightProbe.needsUpdate=k,A.sunLights.needsUpdate=k,A.sunLightShadows.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function G0(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(A,k,se){let Z=pe.get(A);Z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),pe.get(A.texture).__webglTexture=k,pe.get(A.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:se,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,k){let se=pe.get(A);se.__webglFramebuffer=k,se.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,se=0){W=A,$=k,Y=se;let Z=null,Q=!1,Le=!1;if(A){let Ie=pe.get(A);if(Ie.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(B.FRAMEBUFFER,Ie.__webglFramebuffer),L.copy(A.viewport),H.copy(A.scissor),re=A.scissorTest,de.viewport(L),de.scissor(H),de.setScissorTest(re),O=-1;return}else if(Ie.__webglFramebuffer===void 0)Ae.setupRenderTarget(A);else if(Ie.__hasExternalTextures)Ae.rebindTextures(A,pe.get(A.texture).__webglTexture,pe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let lt=A.depthTexture;if(Ie.__boundDepthTexture!==lt){if(lt!==null&&pe.has(lt)&&(A.width!==lt.image.width||A.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ae.setupDepthRenderbuffer(A)}}let Oe=A.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Le=!0);let Je=pe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Je[k])?Z=Je[k][se]:Z=Je[k],Q=!0):A.samples>0&&Ae.useMultisampledRTT(A)===!1?Z=pe.get(A).__webglMultisampledFramebuffer:Array.isArray(Je)?Z=Je[se]:Z=Je,L.copy(A.viewport),H.copy(A.scissor),re=A.scissorTest}else L.copy(oe).multiplyScalar(X).floor(),H.copy(_e).multiplyScalar(X).floor(),re=Ee;if(se!==0&&(Z=K),de.bindFramebuffer(B.FRAMEBUFFER,Z)&&de.drawBuffers(A,Z),de.viewport(L),de.scissor(H),de.setScissorTest(re),Q){let Ie=pe.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ie.__webglTexture,se)}else if(Le){let Ie=k;for(let Oe=0;Oe<A.textures.length;Oe++){let Je=pe.get(A.textures[Oe]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Oe,Je.__webglTexture,se,Ie)}}else if(A!==null&&se!==0){let Ie=pe.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ie.__webglTexture,se)}O=-1};function id(A){let k=pe.get(A);return(k.__readFormat!==A.format||k.__readType!==A.type)&&(k.__readFormat=A.format,k.__readType=A.type,k.__formatReadable=Fe.textureFormatReadable(A.format),k.__typeReadable=Fe.textureTypeReadable(A.type)),k}this.readRenderTargetPixels=function(A,k,se,Z,Q,Le,qe,Ie=0){if(!(A&&A.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=pe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&qe!==void 0&&(Oe=Oe[qe],Array.isArray(Oe)&&(Oe=Oe[0])),Oe){de.bindFramebuffer(B.FRAMEBUFFER,Oe);try{let Je=A.textures[Ie],lt=Je.format,yt=Je.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ie);let Xe=id(Je);if(Xe.__formatReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xe.__typeReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-Z&&se>=0&&se<=A.height-Q&&B.readPixels(k,se,Z,Q,xe.convert(lt),xe.convert(yt),Le)}finally{let Je=W!==null?pe.get(W).__webglFramebuffer:null;de.bindFramebuffer(B.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(A,k,se,Z,Q,Le,qe,Ie=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=pe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&qe!==void 0&&(Oe=Oe[qe],Array.isArray(Oe)&&(Oe=Oe[0])),Oe)if(k>=0&&k<=A.width-Z&&se>=0&&se<=A.height-Q){de.bindFramebuffer(B.FRAMEBUFFER,Oe);let Je=A.textures[Ie],lt=Je.format,yt=Je.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ie);let Xe=id(Je);if(Xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _t=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,_t),B.bufferData(B.PIXEL_PACK_BUFFER,Le.byteLength,B.STREAM_READ),B.readPixels(k,se,Z,Q,xe.convert(lt),xe.convert(yt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Kt=W!==null?pe.get(W).__webglFramebuffer:null;de.bindFramebuffer(B.FRAMEBUFFER,Kt);let Ut=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Ap(B,Ut,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,_t),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Le),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(_t),B.deleteSync(Ut),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,k=null,se=0){let Z=Math.pow(2,-se),Q=Math.floor(A.image.width*Z),Le=Math.floor(A.image.height*Z),qe=k!==null?k.x:0,Ie=k!==null?k.y:0;Ae.setTexture2D(A,0),B.copyTexSubImage2D(B.TEXTURE_2D,se,0,0,qe,Ie,Q,Le),de.unbindTexture()},this.copyTextureToTexture=function(A,k,se=null,Z=null,Q=0,Le=0){let qe,Ie,Oe,Je,lt,yt,Xe,_t,Kt,Ut=A.isCompressedTexture?A.mipmaps[Le]:A.image;if(se!==null)qe=se.max.x-se.min.x,Ie=se.max.y-se.min.y,Oe=se.isBox3?se.max.z-se.min.z:1,Je=se.min.x,lt=se.min.y,yt=se.isBox3?se.min.z:0;else{let St=Math.pow(2,-Q);qe=Math.floor(Ut.width*St),Ie=Math.floor(Ut.height*St),A.isDataArrayTexture?Oe=Ut.depth:A.isData3DTexture?Oe=Math.floor(Ut.depth*St):Oe=1,Je=0,lt=0,yt=0}Z!==null?(Xe=Z.x,_t=Z.y,Kt=Z.z):(Xe=0,_t=0,Kt=0);let Dt=xe.convert(k.format),mn=xe.convert(k.type),je;k.isData3DTexture?(Ae.setTexture3D(k,0),je=B.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ae.setTexture2DArray(k,0),je=B.TEXTURE_2D_ARRAY):(Ae.setTexture2D(k,0),je=B.TEXTURE_2D),de.activeTexture(B.TEXTURE0),de.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,k.flipY),de.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),de.pixelStorei(B.UNPACK_ALIGNMENT,k.unpackAlignment);let wn=de.getParameter(B.UNPACK_ROW_LENGTH),At=de.getParameter(B.UNPACK_IMAGE_HEIGHT),Cs=de.getParameter(B.UNPACK_SKIP_PIXELS),gn=de.getParameter(B.UNPACK_SKIP_ROWS),Oo=de.getParameter(B.UNPACK_SKIP_IMAGES);de.pixelStorei(B.UNPACK_ROW_LENGTH,Ut.width),de.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ut.height),de.pixelStorei(B.UNPACK_SKIP_PIXELS,Je),de.pixelStorei(B.UNPACK_SKIP_ROWS,lt),de.pixelStorei(B.UNPACK_SKIP_IMAGES,yt);let as=A.isDataArrayTexture||A.isData3DTexture,Ps=k.isDataArrayTexture||k.isData3DTexture;if(A.isDepthTexture){let St=pe.get(A),un=pe.get(k),Zn=pe.get(St.__renderTarget),Gt=pe.get(un.__renderTarget);de.bindFramebuffer(B.READ_FRAMEBUFFER,Zn.__webglFramebuffer),de.bindFramebuffer(B.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let an=0;an<Oe;an++)as&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,pe.get(A).__webglTexture,Q,yt+an),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,pe.get(k).__webglTexture,Le,Kt+an)),B.blitFramebuffer(Je,lt,Je+qe,lt+Ie,Xe,_t,Xe+qe,_t+Ie,B.DEPTH_BUFFER_BIT,B.NEAREST);de.bindFramebuffer(B.READ_FRAMEBUFFER,null),de.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Q!==0||A.isRenderTargetTexture||pe.has(A)){let St=pe.get(A),un=pe.get(k);de.bindFramebuffer(B.READ_FRAMEBUFFER,D),de.bindFramebuffer(B.DRAW_FRAMEBUFFER,z);for(let Zn=0;Zn<Oe;Zn++)as?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,St.__webglTexture,Q,yt+Zn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,St.__webglTexture,Q),Ps?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,un.__webglTexture,Le,Kt+Zn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,un.__webglTexture,Le),Q!==0?B.blitFramebuffer(Je,lt,Je+qe,lt+Ie,Xe,_t,Xe+qe,_t+Ie,B.COLOR_BUFFER_BIT,B.NEAREST):Ps?B.copyTexSubImage3D(je,Le,Xe,_t,Kt+Zn,Je,lt,qe,Ie):B.copyTexSubImage2D(je,Le,Xe,_t,Je,lt,qe,Ie);de.bindFramebuffer(B.READ_FRAMEBUFFER,null),de.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ps?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(je,Le,Xe,_t,Kt,qe,Ie,Oe,Dt,mn,Ut.data):k.isCompressedArrayTexture?B.compressedTexSubImage3D(je,Le,Xe,_t,Kt,qe,Ie,Oe,Dt,Ut.data):B.texSubImage3D(je,Le,Xe,_t,Kt,qe,Ie,Oe,Dt,mn,Ut):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Le,Xe,_t,qe,Ie,Dt,mn,Ut.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Le,Xe,_t,Ut.width,Ut.height,Dt,Ut.data):B.texSubImage2D(B.TEXTURE_2D,Le,Xe,_t,qe,Ie,Dt,mn,Ut);de.pixelStorei(B.UNPACK_ROW_LENGTH,wn),de.pixelStorei(B.UNPACK_IMAGE_HEIGHT,At),de.pixelStorei(B.UNPACK_SKIP_PIXELS,Cs),de.pixelStorei(B.UNPACK_SKIP_ROWS,gn),de.pixelStorei(B.UNPACK_SKIP_IMAGES,Oo),Le===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&B.generateMipmap(je),de.unbindTexture()},this.initRenderTarget=function(A){pe.get(A).__webglFramebuffer===void 0&&Ae.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ae.setTextureCube(A,0):A.isData3DTexture?Ae.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ae.setTexture2DArray(A,0):Ae.setTexture2D(A,0),de.unbindTexture()},this.resetState=function(){$=0,Y=0,W=null,de.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};function fm(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new vt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(u.morphAttributes[g]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=um(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let b=0;b<a[h].length;++b)d.push(a[h][b][f]);let g=um(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function um(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new et(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let b=h.getComponent(f,g);o.setComponent(f+u,g,b)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function Cu(i,e){if(e===eu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===na||e===go){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===na)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function aa(i){let e=new Map,t=new Map,n=i.clone();return dm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function dm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)dm(i.children[n],e.children[n],t)}var sr=class extends gi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Uu(t)}),this.register(function(t){return new Ou(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new ju(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new Nu(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new Du(t)}),this.register(function(t){return new Fc(t,gt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Fc(t,gt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Yu(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Ki.extractUrlBase(e);a=Ki.resolveURL(c,this.path)}else a=Ki.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new qr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===xm){try{a[gt.KHR_BINARY_GLTF]=new Zu(e)}catch(u){s&&s(u);return}r=JSON.parse(a[gt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new rf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case gt.KHR_MATERIALS_UNLIT:a[u]=new Fu;break;case gt.KHR_DRACO_MESH_COMPRESSION:a[u]=new $u(r,this.dracoLoader);break;case gt.KHR_TEXTURE_TRANSFORM:a[u]=new Qu;break;case gt.KHR_MESH_QUANTIZATION:a[u]=new ef;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function F_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Wt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var gt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Du=class{constructor(e){this.parser=e,this.name=gt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new De(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Tn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ro(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ji(h),c.distance=u;break;case"spot":c=new Xi(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),wi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Fu=class{constructor(){this.name=gt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ft}extendParams(e,t,n){let s=[];e.color=new De(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Tn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,We))}return Promise.all(s)}},Nu=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Uu=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?$t:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Qe(r,r)}return Promise.all(s)}},Ou=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?$t:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},ku=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?$t:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Bu=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?$t:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},zu=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?$t:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new De(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Tn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,We)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Gu=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?$t:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Hu=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?$t:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new De().setRGB(r[0],r[1],r[2],Tn),Promise.all(s)}},Vu=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_IOR}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?$t:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Wu=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?$t:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new De().setRGB(r[0],r[1],r[2],Tn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,We)),Promise.all(s)}},qu=class{constructor(e){this.parser=e,this.name=gt.EXT_MATERIALS_BUMP}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?$t:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Xu=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?$t:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},ju=class{constructor(e){this.parser=e,this.name=gt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Ku=class{constructor(e){this.parser=e,this.name=gt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Ju=class{constructor(e){this.parser=e,this.name=gt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Fc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Yu=class{constructor(e){this.name=gt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Yn.TRIANGLES&&c.mode!==Yn.TRIANGLE_STRIP&&c.mode!==Yn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let g of u){let b=new ze,m=new R,p=new Ct,v=new R(1,1,1),_=new Gi(g.geometry,g.material,f);for(let M=0;M<f;M++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,M),l.SCALE&&v.fromBufferAttribute(l.SCALE,M),_.setMatrixAt(M,b.compose(m,p,v));let x=null;for(let M in l)if(M==="_COLOR_0"){let w=l[M];_.instanceColor=new kn(w.array,w.itemSize,w.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(x===null){let y=_.geometry;x=new vt,x.name=y.name;for(let T in y.attributes)x.setAttribute(T,y.attributes[T]);for(let T in y.morphAttributes)x.morphAttributes[T]=y.morphAttributes[T];y.index!==null&&x.setIndex(y.index),x.morphTargetsRelative=y.morphTargetsRelative;for(let T of y.groups)x.addGroup(T.start,T.count,T.materialIndex);y.boundingBox!==null&&(x.boundingBox=y.boundingBox.clone()),y.boundingSphere!==null&&(x.boundingSphere=y.boundingSphere.clone()),x.drawRange.start=y.drawRange.start,x.drawRange.count=y.drawRange.count,x.userData=Object.assign({},y.userData),_.geometry=x}let w=l[M];x.setAttribute(M,new kn(w.array,w.itemSize,w.normalized))}Mt.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),d.push(_)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},xm="glTF",wo=12,pm={JSON:1313821514,BIN:5130562},Zu=class{constructor(e){this.name=gt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,wo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==xm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-wo,r=new DataView(e,wo),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===pm.JSON){let c=new Uint8Array(e,wo+a,o);this.content=n.decode(c)}else if(l===pm.BIN){let c=wo+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},$u=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=gt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=nf[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=nf[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],d=oa[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let g in d.attributes){let b=d.attributes[g],m=l[g];m!==void 0&&(b.normalized=m)}u(d)},o,c,Tn,f)})})}},Qu=class{constructor(){this.name=gt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},ef=class{constructor(){this.name=gt.KHR_MESH_QUANTIZATION}},Nc=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,g=e*c,b=g-c,m=-2*d+3*f,p=d-f,v=1-m,_=p-f+u;for(let x=0;x!==o;x++){let M=a[b+x+o],w=a[b+x+l]*h,y=a[g+x+o],T=a[g+x]*h;r[x]=v*M+_*w+m*y+p*T}return r}},N_=new Ct,tf=class extends Nc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return N_.fromArray(r).normalize().toArray(r),r}},Yn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},oa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},mm={9728:Ht,9729:wt,9984:Gl,9985:Qr,9986:Qs,9987:Rn},gm={33071:qt,33648:Fr,10497:Kn},Pu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},nf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},xs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},U_={CUBICSPLINE:void 0,LINEAR:Bs,STEP:ks},Iu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function O_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ct({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:vn})),i.DefaultMaterial}function ir(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function wi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function k_(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function B_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function z_(i){let e,t=i.extensions&&i.extensions[gt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Lu(t.attributes):e=i.indices+":"+Lu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Lu(i.targets[n]);return e}function Lu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function sf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function G_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var H_=new ze,rf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new F_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new so(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ao(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new qr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return ir(r,o,s),wi(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[gt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Ki.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Pu[s.type],o=oa[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new et(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Pu[s.type],c=oa[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,b,m;if(d&&d!==u){let p=Math.floor(f/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,_=t.cache.get(v);_||(b=new c(o,p*d,s.count*d/h),_=new Hs(b,d/h),t.cache.add(v,_)),m=new ds(_,l,f%d/h,g)}else o===null?b=new c(s.count*l):b=new c(o,f,s.count*l),m=new et(b,l,g);if(s.sparse!==void 0){let p=Pu.SCALAR,v=oa[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,M=new v(a[1],_,s.sparse.count*p),w=new c(a[2],x,s.sparse.count*l);o!==null&&(m=new et(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let y=0,T=M.length;y<T;y++){let F=M[y];if(m.setX(F,w[y*l]),l>=2&&m.setY(F,w[y*l+1]),l>=3&&m.setZ(F,w[y*l+2]),l>=4&&m.setW(F,w[y*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=mm[f.magFilter]||wt,h.minFilter=mm[f.minFilter]||Rn,h.wrapS=gm[f.wrapS]||Kn,h.wrapT=gm[f.wrapT]||Kn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ht&&h.minFilter!==wt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(d,g){t.parse(f,d,g)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(d,g){let b=d;t.isImageBitmapLoader===!0&&(b=function(m){let p=new Vt(m);p.needsUpdate=!0,d(p)}),t.load(Ki.resolveURL(f,r.path),b,void 0,g)})})}let u=h.then(function(f){return c===!0&&o.revokeObjectURL(l),wi(f,a),f.userData.mimeType=a.mimeType||G_(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[gt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[gt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[gt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Vr,fn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Hr,fn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ct}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[gt.KHR_MATERIALS_UNLIT]){let u=s[gt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new De(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Tn),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,We)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=kt);let h=r.alphaMode||Iu.OPAQUE;if(h===Iu.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Iu.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ft&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Qe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Ft&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ft){let u=r.emissiveFactor;o.emissive=new De().setRGB(u[0],u[1],u[2],Tn)}return r.emissiveTexture!==void 0&&a!==Ft&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,We)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),wi(u,r),t.associations.set(u,{materials:e}),r.extensions&&ir(s,u,r),u})}createUniqueName(e){let t=It.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[gt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return bm(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=z_(c),u=s[h];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[gt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=bm(new vt,c,t),c.mode===Yn.TRIANGLE_STRIP?f=f.then(d=>Cu(d,go)):c.mode===Yn.TRIANGLE_FAN&&(f=f.then(d=>Cu(d,na))),s[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?O_(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let b=h[d],m=a[d],p,v=c[d];if(m.mode===Yn.TRIANGLES||m.mode===Yn.TRIANGLE_STRIP||m.mode===Yn.TRIANGLE_FAN||m.mode===void 0){let _=r.isSkinnedMesh===!0,x=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");_&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=_&&x?new Xa(b,v):new ge(b,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===Yn.LINES)p=new Ka(b,v);else if(m.mode===Yn.LINE_STRIP)p=new Ws(b,v);else if(m.mode===Yn.LINE_LOOP)p=new Ja(b,v);else if(m.mode===Yn.POINTS)p=new qs(b,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&B_(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),wi(p,r),m.extensions&&ir(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&ir(s,u[0],r),u[0];let f=new ut;r.extensions&&ir(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Yt(Rc.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new bi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),wi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let f=new ze;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ja(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],g=s.samplers[d.sampler],b=d.target,m=b.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;b.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",v)),c.push(g),h.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],b=u[3],m=u[4],p=[];for(let _=0,x=f.length;_<x;_++){let M=f[_],w=d[_],y=g[_],T=b[_],F=m[_];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let C=n._createAnimationTracks(M,w,y,T,F);if(C)for(let N=0;N<C.length;N++)p.push(C[N])}let v=new js(r,void 0,p);return wi(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,H_)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){let d=h.userData.pivot,g=u[0];h.pivot=new R().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Gr:c.length>1?h=new ut:c.length===1?h=c[0]:h=new Mt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),wi(h,r),r.extensions&&ir(n,h,r),r.matrix!==void 0){let u=new ze;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new ut;n.name&&(r.name=s.createUniqueName(n.name)),wi(r,n),n.extensions&&ir(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let f=l[h];f.parent!==null?r.add(aa(f)):r.add(f)}let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof fn||f instanceof Vt)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}xs[r.path]===xs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(xs[r.path]){case xs.weights:h=Vi;break;case xs.rotation:h=Wi;break;case xs.translation:case xs.scale:h=gs;break;default:n.itemSize===1?h=Vi:h=gs;break}let u=s.interpolation!==void 0?U_[s.interpolation]:Bs,f=this._getArrayFromAccessor(n);for(let d=0,g=l.length;d<g;d++){let b=new h(l[d]+"."+xs[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=sf(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Wi?tf:Nc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function V_(i,e,t){let n=e.attributes,s=new Zt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new R(l[0],l[1],l[2]),new R(c[0],c[1],c[2])),o.normalized){let h=sf(oa[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new R,l=new R;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let b=sf(oa[f.componentType]);l.multiplyScalar(b)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new In;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function bm(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=nf[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return mt.workingColorSpace!==Tn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${mt.workingColorSpace}" not supported.`),wi(i,e),V_(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?k_(i,e.targets,t):i})}var Uc=class extends pi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Tt;e.deleteAttribute("uv");let t=new ct({side:jt}),n=new ct,s=new ji(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ge(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Gi(e,n,6),o=new Mt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new ge(e,la(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ge(e,la(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ge(e,la(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new ge(e,la(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new ge(e,la(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new ge(e,la(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function la(i){return new to({color:0,emissive:16777215,emissiveIntensity:i})}var W_=16,q_=8;var Oc={beam:0,bolt:1,spill:2,trail:3},of=`
float lfH(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float lfN(vec2 p) { vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
  return mix(mix(lfH(i), lfH(i + vec2(1.0, 0.0)), u.x), mix(lfH(i + vec2(0.0, 1.0)), lfH(i + vec2(1.0, 1.0)), u.x), u.y); }
float lfF(vec2 p) { return 0.5 * lfN(p) + 0.25 * lfN(p * 2.03 + 17.1) + 0.125 * lfN(p * 4.01 + 41.7); }
`,af={transparent:!0,depthWrite:!1,depthTest:!0,blending:xi,blendEquation:En,blendSrc:Qt,blendDst:Yi,blendSrcAlpha:Qt,blendDstAlpha:Yi},kc=1400,X_=`
attribute vec4 iA; attribute vec4 iB; attribute vec4 iC; attribute vec4 iD;
varying vec2 vUv; varying vec4 vCol; varying vec4 vPar; varying float vStr; varying float vKind;
void main() {
  float k = iC.x, s = iA.w; vec2 c = position.xy;
  vKind = k; vCol = iB; vPar = vec4(iC.z, iC.w, iD.w, iC.y); vUv = c; vStr = 1.0;
  if (k > 19.5) {                     // flat on the floor, turned by its turn
    float cr = cos(iC.y), sr = sin(iC.y); vec2 o = vec2(c.x * cr - c.y * sr, c.x * sr + c.y * cr) * s;
    gl_Position = projectionMatrix * viewMatrix * vec4(iA.x + o.x, iA.y, iA.z + o.y, 1.0);
    return;
  }
  vec4 cv = viewMatrix * vec4(iA.xyz, 1.0);
  vec2 off; vec2 vv = (viewMatrix * vec4(iD.xyz, 0.0)).xy; float sp = length(vv);
  if (k < 1.5 && sp > 1e-3) {         // a hot spark: drawn out behind it the way it flies (a few hundredths of a second of its way)
    vec2 dir = vv / sp, nrm = vec2(-dir.y, dir.x); float L = min(sp * 0.03, s * 7.0);
    vStr = (s + 0.5 * L) / s; cv.xy -= dir * 0.5 * L;
    off = dir * c.x * (s + 0.5 * L) + nrm * c.y * s;
  } else { float cr = cos(iC.y), sr = sin(iC.y); off = vec2(c.x * cr - c.y * sr, c.x * sr + c.y * cr) * s; }
  gl_Position = projectionMatrix * vec4(cv.xyz + vec3(off, 0.0), 1.0);
}`,j_=`
uniform float uTime;
varying vec2 vUv; varying vec4 vCol; varying vec4 vPar; varying float vStr; varying float vKind;
${of}
float lfCaustic(vec2 p, float t) {    // light through rippling water, focused into bright wandering lines
  vec2 q = p;
  for (int n = 0; n < 3; n++) { float fn = float(n); q += vec2(sin(q.y * 1.7 + t * 0.9 + fn * 2.1), cos(q.x * 1.5 - t * 0.7 + fn * 1.3)) * 0.45; }
  float v = sin(q.x * 2.0) * sin(q.y * 2.0);
  return pow(1.0 - abs(v), 7.0);
}
void main() {
  float k = vKind; vec2 c = vUv; float d = length(c); vec3 col = vCol.rgb; float a = vCol.a;
  vec4 o = vec4(0.0);
  if (k < 1.5) {                      // ember: a white-hot spark in a coloured glow, drawn out as it flies
    vec2 p = vec2(c.x * vStr, c.y); p.x = max(abs(p.x) - (vStr - 1.0), 0.0);
    float r = length(p), core = exp(-r * r * 16.0), halo = exp(-r * 3.4) * (1.0 - smoothstep(0.6, 1.0, r));
    o = vec4((vec3(1.0) * core * 1.3 + col * halo) * a, halo * 0.3 * a);
  } else if (k < 2.5) {               // a crystal of salt: a tumbling cube, three faces lit as they turn to the light, flashing when one mirrors it
    vec2 p = c * 2.6; float tum = vPar.x + uTime * vPar.y;
    p.y /= 0.55 + 0.45 * abs(cos(tum * 0.7));
    vec2 ap = abs(p); float hex = max(ap.x * 0.866 + ap.y * 0.5, ap.y);
    float inside = 1.0 - smoothstep(0.92, 1.0, hex);
    float ang = atan(p.y, p.x) + 1.5708; float face = floor(mod(ang + 0.5236, 6.2832) / 2.0944);
    float lit = 0.55 + 0.45 * cos(tum + face * 2.0944);
    float flash = pow(max(0.0, cos(tum * 1.3 + face * 2.0944 + vPar.z)), 28.0);
    float edge = inside * smoothstep(0.7, 0.96, hex);
    vec3 body = mix(vec3(0.74, 0.84, 0.95), vec3(1.0), lit) * col;
    float ab = inside * 0.82 * a;
    float spike = (exp(-abs(c.y) * 26.0) * exp(-abs(c.x) * 2.4) + exp(-abs(c.x) * 26.0) * exp(-abs(c.y) * 2.4)) * flash;
    o = vec4(body * ab + vec3(1.0) * (edge * 0.35 + flash * inside * 0.8) * a + vec3(0.9, 0.96, 1.0) * (spike * 0.9 + exp(-d * 5.0) * flash * 0.6) * a, ab);
  } else if (k < 3.5) {               // a drop of water: clear, darker round its edge where it bends the light, a bright glint and a soft one
    float r = d / 0.75; if (r > 1.0) discard;
    float ab = (0.22 + 0.55 * pow(r, 3.0)) * a;
    float g1 = exp(-dot(c - vec2(-0.24, 0.26), c - vec2(-0.24, 0.26)) * 70.0), g2 = smoothstep(0.55, 0.95, r) * smoothstep(0.0, 0.6, dot(normalize(c + 1e-5), vec2(0.6, -0.8)));
    o = vec4(vec3(0.07, 0.33, 0.72) * ab + (vec3(1.0) * g1 * 1.2 + vec3(0.55, 0.85, 1.0) * g2 * 0.5) * a, ab);
  } else if (k < 4.5) {               // a drop of acid: glowing green, hot yellow-green at its heart
    float core = exp(-d * d * 22.0), halo = exp(-d * 3.6) * (1.0 - smoothstep(0.65, 1.0, d));
    o = vec4((vec3(0.85, 1.0, 0.45) * core + vec3(0.35, 0.95, 0.08) * halo * 0.9) * a, (halo * 0.35 + core * 0.4) * a);
  } else if (k < 5.5) {               // steam: a soft, wispy puff
    float n = lfF(c * 1.6 + vPar.x * 7.0 + vec2(0.0, uTime * 0.6));
    float ab = (1.0 - smoothstep(0.25, 1.0, d)) * (0.45 + 0.55 * n) * 0.6 * a;
    o = vec4(vec3(0.96, 0.98, 1.0) * ab, ab);
  } else if (k < 6.5) {               // a bubble of acid: a glowing dome, its skin brighter where it's seen edge-on, a window of light on it
    float body = 1.0 - smoothstep(0.55, 0.95, d), skin = smoothstep(0.2, 0.85, d) * body;
    float hl = exp(-dot(c - vec2(-0.28, 0.3), c - vec2(-0.28, 0.3)) * 40.0);
    float ab = body * 0.18 * a;
    o = vec4(vec3(0.25, 0.7, 0.08) * ab + (vec3(0.6, 1.0, 0.3) * skin * 0.45 + vec3(1.0) * hl * 0.9) * a, ab);
  } else if (k < 7.5) {               // a flare: a burst of light, its rays and a streak across it as a lens would show it
    float core = exp(-d * d * 30.0), glow = exp(-d * 3.2) * (1.0 - smoothstep(0.7, 1.0, d));
    float an = atan(c.y, c.x) + vPar.x;
    float rays = pow(abs(cos(an * 3.0)), 50.0) * exp(-d * 2.4) * (1.0 - smoothstep(0.75, 1.0, d));
    float streak = exp(-abs(c.y) * 34.0) * exp(-abs(c.x) * 1.9);
    o = vec4((vec3(1.0) * core * 1.6 + col * glow + mix(col, vec3(1.0), 0.45) * (rays * 0.7 + streak * 0.55)) * a, glow * 0.3 * a);
  } else if (k < 8.5) {               // an orb of soft light
    float g = exp(-d * d * 3.5) * (1.0 - smoothstep(0.75, 1.0, d));
    o = vec4(col * g * 1.2 * a, g * 0.28 * a);
  } else if (k < 9.5) {               // frost: a breath of cold mist, glittering
    float n = lfF(c * 1.4 + vPar.x * 5.0 - vec2(0.0, uTime * 0.4));
    float ab = (1.0 - smoothstep(0.2, 1.0, d)) * (0.35 + 0.65 * n) * 0.4 * a;
    vec2 cell = floor(c * 5.0 + vPar.x * 31.0); float h = lfH(cell);
    float tw = step(0.82, h) * pow(max(0.0, sin(uTime * (5.0 + 7.0 * h) + h * 40.0)), 12.0) * (1.0 - smoothstep(0.3, 0.9, d));
    o = vec4(vec3(0.72, 0.87, 1.0) * ab * 0.95 + vec3(1.0) * tw * 0.9 * a, ab);
  } else if (k < 10.5) {              // fire: a rolling ball of flame, white-hot at its heart while it's young, cooling through yellow and orange to
                                      // deep red, its edge licking and eaten away as it burns out, going sooty (p0: how far through its life, p1: its seed)
    float age = vPar.x, sd = vPar.y, tt = uTime * 1.7 + sd * 13.0;
    vec2 q = c * 1.7 + vec2(sd * 3.7, sd * 1.9);
    vec2 wq = vec2(lfF(q * 1.1 + vec2(0.0, -tt)), lfF(q * 1.1 + vec2(5.2, 1.3 - tt * 0.8)));
    float n = lfF(q * 1.9 + (wq - 0.5) * 2.2 + vec2(0.0, -tt * 1.4));
    float body = 1.0 - smoothstep(0.42, 0.98, d + (n - 0.5) * (0.5 + 0.4 * age) + age * age * 0.35);
    if (body <= 0.0) discard;
    float heat = body * (0.55 + 0.65 * n) * (1.35 - 1.15 * age) + (1.0 - smoothstep(0.0, 0.6, d)) * 0.6 * (1.0 - age) * (1.0 - age);
    vec3 f = mix(vec3(0.45, 0.04, 0.01), vec3(1.0, 0.36, 0.04), smoothstep(0.1, 0.45, heat));
    f = mix(f, vec3(1.0, 0.74, 0.22), smoothstep(0.45, 0.8, heat));
    f = mix(f, vec3(1.0, 0.97, 0.85), smoothstep(0.85, 1.25, heat));
    float soot = smoothstep(0.35, 1.0, age) * body * (1.0 - smoothstep(0.3, 0.7, heat));
    o = vec4(f * clamp(heat, 0.0, 1.4) * 1.5 * (1.0 - soot) * a, (body * 0.3 + soot * 0.6) * a);
  } else if (k < 11.5) {              // smoke: a dark billow rolling as it rises, lit warm from under while the fire still burns (p0: its age, p1: its seed,
                                      // p2: the fire's light on it)
    float sd = vPar.y, tt = uTime * 0.45 + sd * 9.0;
    vec2 q = c * 1.5 + vec2(sd * 2.3, sd * 4.1);
    float n = lfF(q + vec2(lfF(q * 1.3 + tt), lfF(q * 0.8 - tt + 3.0)) * 1.4 + vec2(0.0, -tt));
    float body = 1.0 - smoothstep(0.25, 1.0, d + (n - 0.5) * 0.65);
    float ab = body * (0.4 + 0.6 * n) * a * 0.8;
    vec3 lit = vec3(1.0, 0.45, 0.12) * vPar.z * body * (1.0 - smoothstep(-0.6, 0.6, c.y));
    o = vec4(vec3(0.085, 0.08, 0.075) * ab + lit * a * 0.9, ab);
  } else if (k < 12.5) {              // dust: a soft cloud of grit kicked up off the floor, rolling as it rises and spreads, its top in the light
                                      // (p0: how far through its life, p1: its seed)
    float age = vPar.x, sd = vPar.y, tt = uTime * 0.35 + sd * 7.0;
    vec2 q = c * 1.4 + vec2(sd * 3.1, sd * 1.7 - age * 0.6);
    float n = lfF(q + vec2(lfF(q * 1.2 + tt), lfF(q * 0.9 - tt + 5.0)) * 1.1);
    float body = 1.0 - smoothstep(0.2, 1.0, d + (n - 0.5) * 0.7);
    float ab = body * (0.3 + 0.7 * n) * a * 0.62;
    float lit = 0.74 + 0.32 * clamp(c.y * 0.9 + 0.35, 0.0, 1.0) + 0.25 * (n - 0.5);   // its top in the light, its underside and folds in shade
    o = vec4(col * lit * ab, ab);
  } else if (k < 13.5) {              // a chunk of rock: a broken lump of stone tumbling, its outline ragged, its faces lit as they face the light
                                      // (p0: its turn, p1: how fast it tumbles, p2: its shape)
    float sh = vPar.z, tum = vPar.x + uTime * vPar.y, cs = cos(tum), sn = sin(tum);
    vec2 p = mat2(cs, -sn, sn, cs) * c;
    float an = atan(p.y, p.x), rr = length(p);
    float R = 0.68 + 0.06 * sin(an * 2.0 + sh * 5.0) + 0.07 * sin(an * 5.0 + sh * 11.0) + 0.05 * sin(an * 7.0 + sh * 3.0) + 0.03 * sin(an * 11.0 + sh);
    float inside = 1.0 - smoothstep(R - 0.07, R, rr);
    if (inside <= 0.001) discard;
    float fa = floor((an + 3.1416) / 1.2566 + sh * 4.0);   // five broken faces round a top
    vec2 L2 = normalize(vec2(-0.55, 0.65));                  // the light: up and to the left on the screen
    float rim = smoothstep(0.25, 0.85, rr / R);
    float face = 0.62 + 0.38 * dot(normalize(c + 1e-4), L2) * rim + 0.22 * (lfH(vec2(fa, sh * 17.0)) - 0.5) * rim;
    float lit = 1.12 * mix(1.05, face, rim) * (0.8 + 0.3 * lfN(p * 7.0 + sh * 9.0)) * (0.82 + 0.18 * dot(normalize(c + 1e-4), L2) * 0.5 + 0.09);
    float edgeDark = smoothstep(R - 0.22, R, rr) * 0.3;
    o = vec4(col * (lit - edgeDark) * inside * a, inside * a);
  } else if (k < 14.5) {              // mist: a wispy breath of vapour the colour it is given, lit from within, curling as it rises (p0: how far through its
                                      // life, p1: its seed, p2: how much light is in it)
    float sd = vPar.y, tt = uTime * 0.6 + sd * 11.0;
    vec2 q = c * 1.5 + vec2(sd * 4.3, sd * 2.1 - tt * 0.5);
    float n = lfF(q + (vec2(lfF(q * 1.3 + tt), lfF(q * 1.1 - tt + 4.0)) - 0.4) * 1.7);
    float body = (1.0 - smoothstep(0.1, 1.0, d + (n - 0.45) * 0.8)) * smoothstep(0.22, 0.6, n + 0.25 * (1.0 - d));
    float ab = body * 0.6 * a;
    o = vec4(col * (0.55 + 0.6 * n) * ab + col * body * vPar.z * a * 0.7, ab);
  } else if (k < 15.5) {              // a flake of eggshell: a curved chip with a ragged edge, flipping over as it flies, its wet pale inside flashing
                                      // between its coloured back (p0: its turn, p1: how fast it flips, p2: its shape)
    float sh = vPar.z, flip = cos(vPar.x + uTime * vPar.y), tum = vPar.x * 2.0 + uTime * vPar.y * 0.4, cs = cos(tum), sn = sin(tum);
    vec2 p = mat2(cs, -sn, sn, cs) * c; p.y = p.y / max(0.18, abs(flip)) + 0.3 * p.x * p.x * sign(flip);
    float an = atan(p.y, p.x), rr = length(p);
    float R = 0.68 / max(0.62, cos(mod(an + sh, 1.2566) - 0.6283)) * (0.86 + 0.14 * sin(an * 2.0 + sh * 7.0));   // a chip: straight broken sides, no two alike
    float inside = 1.0 - smoothstep(R - 0.09, R, rr);
    if (inside <= 0.001) discard;
    float lit = 0.75 + 0.35 * p.y / R + 0.25 * abs(flip), gl = exp(-dot(p - vec2(-0.2, 0.25), p - vec2(-0.2, 0.25)) * 18.0);
    vec3 b = flip > 0.0 ? col * lit : mix(col, vec3(0.8, 1.0, 0.5), 0.7) * (lit + 0.25);
    o = vec4((b + vec3(1.0) * gl * 0.55) * inside * a, inside * a);
  } else if (k < 20.5) {              // a shockwave on the floor: a ring of light swelling out
    float w = max(vPar.y, 0.004), e = d - vPar.x;
    float band = e > 0.0 ? exp(-e / (w * 0.6)) : exp(e / (w * 2.4)), core = exp(-pow(e / (w * 0.35), 2.0));
    band *= 1.0 - smoothstep(0.92, 1.0, d);
    o = vec4((col * band * 0.8 + vec3(1.0) * core * 0.3) * a, band * 0.32 * a);
  } else if (k < 21.5) {              // a battery's charge: rings of electricity pulsing out to the edge of its reach, crackling as they go
    float seed = vPar.x, hot = vPar.y, R0 = 0.9;
    float ang = atan(c.y, c.x), per = mix(1.3, 0.55, hot);
    vec3 cc = vPar.z > 0.5 ? vec3(0.4, 1.0, 0.62) : vec3(1.0, 0.76, 0.16);
    vec3 acc = vec3(0.0); float al = 0.0;
    for (int i = 0; i < 3; i++) {
      float fi = float(i), ph = fract(uTime / per + fi / 3.0 + seed);
      float rr = R0 * (1.0 - pow(1.0 - ph, 2.0)), fade = smoothstep(0.0, 0.1, ph) * pow(1.0 - ph, 1.2);
      float st = floor(uTime * 26.0 + fi * 7.0);
      float j = (lfN(vec2(ang * 4.0 + seed * 20.0 + fi * 3.0, st * 0.37)) - 0.5) * 0.16 + (lfN(vec2(ang * 11.0 - fi, st * 0.91 + 3.0)) - 0.5) * 0.07;
      float dd = abs(d - rr * (1.0 + j));
      float gap = smoothstep(0.22, 0.5, lfN(vec2(ang * 2.6 + seed * 9.0 + fi * 5.0, st * 0.11)));
      float core = exp(-dd * 190.0), glow = exp(-dd * 34.0);
      acc += (vec3(1.0) * core * 1.2 + cc * glow * (0.85 + 0.6 * hot)) * fade * gap;
      al += glow * 0.34 * fade * gap;
    }
    float edge = exp(-abs(d - R0) * 80.0) * 0.16 * step(0.55, lfN(vec2(ang * 9.0 + seed, floor(uTime * 12.0))));
    acc += cc * edge;
    acc *= 1.0 - smoothstep(0.95, 1.0, d);
    o = vec4(acc * a, al * a);
  } else if (k < 22.5) {              // a pool of light on the floor
    float g = exp(-d * d * 4.5) * (1.0 - smoothstep(0.8, 1.0, d));
    o = vec4(col * g * a, g * (0.38 + vPar.x) * a);   // (p0: how much deeper it colours the floor)
  } else if (k < 23.5) {              // the time left on a pool of acid: a glowing band round it, running down clockwise from the top
    float th = atan(c.x, -c.y), u = fract(th / 6.2832 + 1.0), on = step(u, vPar.x);
    float w = max(vPar.z, 0.004), dd = abs(d - vPar.y), band = exp(-dd / w) * on, core = exp(-pow(dd / (w * 0.45), 2.0)) * on;
    o = vec4((col * band + vec3(1.0) * core * 0.6) * a, band * 0.45 * a);
  } else if (k < 24.5) {              // light through a body of water: caustics wandering over the floor under it
    float m = 1.0 - smoothstep(0.35, 1.0, d);
    float cs = lfCaustic(c * 2.6 + vPar.x * 9.0, uTime * 1.3);
    o = vec4((col * 0.35 * m + vec3(0.75, 0.92, 1.0) * cs * m * 0.9) * a, m * 0.16 * a);
  } else if (k < 25.5) {             // a ripple spreading over water: a bright crest with a soft trough inside it
    float ph = vPar.x, f = 1.0 - ph;
    float r1 = 0.18 + 0.8 * (1.0 - f * f), r2 = r1 * 0.62;
    float c1 = exp(-pow((d - r1) / 0.035, 2.0)), c2 = exp(-pow((d - r2) / 0.03, 2.0)) * 0.6, tr = exp(-pow((d - r1 + 0.06) / 0.05, 2.0));
    float k1 = (c1 + c2) * f * f, ab = tr * 0.18 * f * a;
    o = vec4(vec3(0.85, 0.95, 1.0) * k1 * 0.8 * a + vec3(0.03, 0.15, 0.32) * ab, ab);
  } else if (k < 26.5) {             // a scorch: the floor blackened where a bomb went off, its edge ragged, embers in it glowing and going out
                                      // (p0: its seed, p1: how hot it still is)
    float sd = vPar.x, heat = vPar.y;
    float n = lfF(c * 2.6 + sd * 7.0), n2 = lfF(c * 8.0 + sd * 3.0 + 11.0);
    float r = d + (n - 0.5) * 0.45, burn = 1.0 - smoothstep(0.2, 0.9, r), ab = burn * (0.5 + 0.4 * n2) * a;
    float emb = smoothstep(0.6, 0.75, n2) * (1.0 - smoothstep(0.15, 0.75, r)) * heat, rim = exp(-pow((r - 0.62) / 0.1, 2.0)) * heat * 0.5;
    o = vec4(vec3(1.0, 0.42, 0.07) * (emb * 1.6 + rim) * a + vec3(0.03, 0.022, 0.016) * ab, min(1.0, ab * 1.05));
  } else {                            // a rift: the floor over a wall coming up out of it. While the rock rumbles under it, the crust swells and fine
                                      // cracks run out along the seam; as the rock breaks through, the crust round its foot breaks into slabs, each
                                      // tipped up and lit as it faces the window, dark gaps between them and grit spilt along the seam; then it fades.
                                      // (p0: how far the cracks have run, 0-1; p1: how far it has broken open, 0-1; p2: its seed. The wall runs
                                      // across the quad, 0.8 of it each way.)
    float reach = vPar.x, open = vPar.y, sd = vPar.z;
    vec2 p = c; const float HL = 0.8;
    vec3 Lt = normalize(vec3(-0.45, -0.6, 1.0));            // toward the window's light (left, up the board, above)
    float ext = HL * (0.25 + 0.85 * reach);                 // how far along it the cracks have run
    float seamY = (lfN(vec2(p.x * 5.0 + sd * 17.0, sd * 5.0)) - 0.5) * 0.05 + (lfN(vec2(p.x * 23.0, sd * 2.0)) - 0.5) * 0.014;
    float along = 1.0 - smoothstep(ext * 0.8, ext, abs(p.x) + (lfN(vec2(p.y * 9.0, sd)) - 0.5) * 0.1);
    float bx = abs(p.x) / HL, by = p.y / 0.16;              // the swell over the rock before it breaks through: a gentle rise
    float B = exp(-pow(bx, 6.0) - by * by) * (1.0 - open) * (0.3 + 0.7 * reach);
    vec2 gB = vec2(-6.0 * pow(bx, 5.0) * sign(p.x) / HL, -2.0 * by / 0.16) * B;
    float hv = dot(-gB * 0.025, Lt.xy);                     // lighter where it rises toward the light, in shade beyond
    vec2 sc = vec2(13.0, 15.0), g = p * sc + sd * 3.7, gi = floor(g), gf = fract(g);   // the crust broken into slabs (cells)
    float d1 = 9.0, d2 = 9.0; vec2 id = gi, fp = gi;
    for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
      vec2 o2 = vec2(float(i), float(j)), h = vec2(lfH(gi + o2), lfH(gi + o2 + 37.0)), r = o2 + h - gf; float dd = dot(r, r);
      if (dd < d1) { d2 = d1; d1 = dd; id = gi + o2; fp = gi + o2 + h; } else if (dd < d2) d2 = dd;
    }
    float edge = sqrt(d2) - sqrt(d1);                       // (in cells: 0 on the crack between two slabs)
    vec2 pc = (fp - sd * 3.7) / sc;                         // this slab's middle
    float sideC = pc.y - (lfN(vec2(pc.x * 5.0 + sd * 17.0, sd * 5.0)) - 0.5) * 0.05;
    float nearC = exp(-abs(sideC) * 3.0) * (1.0 - smoothstep(ext * 0.8, ext, abs(pc.x)));
    float broke = nearC * (0.12 * reach * (1.0 - open) + open);
    vec2 tip = vec2((lfH(id + 3.0) - 0.5) * 0.8, sign(sideC) * (0.5 + 0.5 * lfH(id + 9.0)));   // tipped up along its edge by the seam
    vec3 n = normalize(vec3(tip * broke * 1.4, 1.0));
    float shade = dot(n, Lt) - Lt.z;
    float cracked = smoothstep(0.18, 0.42, nearC) * (open + (1.0 - open) * smoothstep(0.55, 0.9, nearC) * reach * step(0.4, lfH(id * 1.3 + 5.0)));
    float gw = (0.07 + 0.16 * open * nearC) * (0.55 + 0.9 * lfN(p * 17.0 + sd));
    float gap = (1.0 - smoothstep(gw * 0.45, gw, edge)) * cracked;
    float dS = abs(p.y - seamY), sw = (0.006 + 0.032 * open) * (0.55 + 0.9 * lfN(vec2(p.x * 13.0, sd * 3.0)));
    float seam = (1.0 - smoothstep(sw, sw + 0.008, dS)) * along;
    float dark = max(gap * 0.85, seam);
    float slab = smoothstep(0.18, 0.42, nearC) * open * (1.0 - dark);
    float lift = max(0.0, shade) * slab, sink = max(0.0, -shade) * slab;
    float grit = smoothstep(0.62, 0.8, lfN(p * 70.0 + sd * 9.0)) * exp(-dS * 14.0) * open * along * (1.0 - seam);
    float ao = exp(-dS * 18.0) * along * (0.08 * reach + 0.22 * open);   // the floor dimmer right by the seam
    float ab = dark * 0.85 + sink * 1.5 + max(0.0, -hv) + grit * 0.5 + ao * (1.0 - dark);
    vec3 rgb = vec3(0.07, 0.05, 0.035) * dark * 0.85 + vec3(1.0, 0.97, 0.92) * (lift * 1.2 + max(0.0, hv) * 0.9) + vec3(0.92, 0.82, 0.72) * grit * 0.5;
    o = vec4(rgb * a, min(1.0, ab) * a);
  }
  gl_FragColor = o;
}`,$i=2600,K_=`
attribute vec4 aL; attribute vec4 aK; attribute vec4 aP;
varying vec4 vL; varying vec4 vK; varying vec4 vP;
void main() { vL = aL; vK = aK; vP = aP; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,J_=`
uniform float uTime;
varying vec4 vL; varying vec4 vK; varying vec4 vP;
${of}
void main() {
  float al = vL.x, ac = vL.y, L = vL.z, hw = vL.w;
  float d = length(vec2(max(max(-al, al - L), 0.0), ac)) / hw;
  if (d > 1.0) discard;
  float k = vK.x; vec3 col = vK.yzw; float a = vP.x, heat = vP.y, seed = vP.z;
  vec4 o;
  if (k < 0.5) {                      // a laser beam: a thin white-hot core in a crimson glow, energy surging along it
    float f1 = lfN(vec2(al * 0.06 - uTime * 16.0, seed * 7.0)), f2 = lfN(vec2(al * 0.19 - uTime * 27.0, seed * 3.0 + 5.0));
    float fl = 0.8 + 0.45 * f1 * f2 + 0.08 * sin(uTime * 61.0);
    float core = exp(-d * d * 70.0), inner = exp(-d * d * 12.0), halo = exp(-d * 3.6) * (1.0 - d);
    o = vec4((vec3(1.0) * core * 1.7 + mix(col, vec3(1.0, 0.85, 0.88), 0.45) * inner * 0.9 * fl + col * halo * 0.75 * fl) * a, (halo * 0.42 + inner * 0.2) * a);
  } else if (k < 1.5) {               // lightning: white-hot, in a glow of its colour
    float core = exp(-d * d * 90.0), inner = exp(-d * d * 16.0), halo = exp(-d * 3.4) * (1.0 - d);
    o = vec4((vec3(1.0) * core * 1.4 + mix(col, vec3(0.86, 0.93, 1.0), 0.5) * inner * 0.45 + col * halo * 0.42) * a, (halo * 0.26 + inner * 0.08) * a);
  } else if (k < 2.5) {               // the light a beam throws on the floor under it
    float g = exp(-d * d * 3.2) * (1.0 - d);
    float fl = 0.85 + 0.25 * lfN(vec2(al * 0.05 - uTime * 10.0, seed));
    o = vec4(col * g * fl * a, g * 0.34 * a);
  } else {                            // a frosty trail of light behind a salt star, fading toward its tail
    float u = clamp(al / max(L, 1e-3), 0.0, 1.0);
    float mist = 0.5 + 0.9 * lfF(vec2(al * 0.12, ac * 0.3) + seed * 7.0 + vec2(uTime * 0.6, 0.0));
    float g = exp(-d * d * 4.0) * (1.0 - d) * u, gm = exp(-d * d * 3.0) * (1.0 - d) * (0.2 + 0.8 * u) * mist;
    vec2 cl = floor(vec2(al * 0.45, ac * 0.7) + seed * 13.0); float h = lfH(cl);
    float tw = step(0.8, h) * pow(max(0.0, sin(uTime * (8.0 + 9.0 * h) + h * 50.0)), 8.0);
    o = vec4((vec3(0.6, 0.86, 1.0) * gm * 0.8 + vec3(1.0) * tw * (g + 0.3 * gm) * 1.6) * a, min(gm * 0.8, 0.9) * a);
  }
  gl_FragColor = o;
}`,vm=1600,Y_=.3086,Z_=`
uniform vec4 uRect;
attribute vec4 iC; attribute vec4 iW;
varying vec2 vUv; varying vec4 vW; varying float vKind;
void main() { vUv = position.xy; vW = iW; vKind = iC.w;
  vec2 b = iC.xy + position.xy * iC.z * 1.5;
  gl_Position = vec4((b - uRect.xy) / uRect.zw * 2.0 - 1.0, 0.0, 1.0); }`,$_=`
varying vec2 vUv; varying vec4 vW; varying float vKind;
void main() { float f = max(0.0, 1.0 - dot(vUv, vUv)); f *= f * vW.x;
  gl_FragColor = vKind < 0.5 ? vec4(f, 0.0, f * vW.y, f * vW.z) : vec4(0.0, f, 0.0, 0.0); }`,Q_=`
uniform vec4 uBox;
varying vec3 vW;
void main() { vW = vec3(uBox.x + position.x * uBox.z, 0.09, uBox.y + position.y * uBox.w); gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,eM=`
uniform sampler2D uField; uniform vec4 uRect; uniform float uTime; uniform vec3 uLamp;
varying vec3 vW;
${of}
vec4 fld(vec2 b) { return texture2D(uField, (b - uRect.xy) / uRect.zw); }
vec2 ripples(vec2 b, float t) {       // the slope of small waves moving over it
  vec2 g = vec2(0.8, 0.6) * cos(dot(b, vec2(0.8, 0.6)) * 0.55 + t * 2.1) * 0.08
         + vec2(-0.5, 0.86) * cos(dot(b, vec2(-0.5, 0.86)) * 0.83 - t * 2.7) * 0.06
         + vec2(0.97, -0.24) * cos(dot(b, vec2(0.97, -0.24)) * 1.31 + t * 3.3) * 0.04;
  return g + (vec2(lfN(b * 0.3 + t * 0.6), lfN(b * 0.3 - t * 0.5 + 5.0)) - 0.5) * 0.22;
}
float caustic(vec2 p, float t) {
  vec2 q = p;
  for (int n = 0; n < 3; n++) { float fn = float(n); q += vec2(sin(q.y * 1.7 + t * 0.9 + fn * 2.1), cos(q.x * 1.5 - t * 0.7 + fn * 1.3)) * 0.45; }
  float v = sin(q.x * 2.0) * sin(q.y * 2.0);
  return pow(1.0 - abs(v), 7.0);
}
float bubbles(vec2 b, float t, out float pops) {   // bubbles welling up in acid: domes swelling, their skin and a glint catching the light, a flash as they pop
  vec2 p = b / 8.0, ip = floor(p), fp = fract(p); float v = 0.0; pops = 0.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(float(x), float(y)), id = ip + g; float h = lfH(id);
    if (h < 0.52) continue;
    vec2 cc = g + vec2(lfH(id + 3.1), lfH(id + 7.7)) * 0.6 + 0.2 - fp;
    float life = fract(t * (0.22 + 0.4 * h) + h * 13.0), r = (0.05 + 0.2 * life) * (0.6 + 0.7 * h), dd = length(cc);
    float on = smoothstep(0.0, 0.12, life) * (1.0 - smoothstep(0.86, 0.9, life));
    float body = 1.0 - smoothstep(r * 0.6, r, dd), skin = smoothstep(r * 0.3, r, dd) * body;
    vec2 gp = cc + vec2(0.34, 0.4) * r; float gl = exp(-dot(gp, gp) / (r * r * 0.05 + 1e-5));
    v += (skin * 0.4 + gl) * on;
    float pp = clamp((life - 0.88) / 0.12, 0.0, 1.0);
    pops += step(0.88, life) * exp(-dd * dd / (r * r * (0.8 + 3.0 * pp) + 1e-5)) * (1.0 - pp);
  }
  return v;
}
void main() {
  vec2 b = vW.xz;
  vec2 bw = b + (vec2(lfN(b * 0.11 + 1.7), lfN(b * 0.11 + 9.2)) - 0.5) * 5.0;   // edges a little uneven, as a real puddle's are
  vec4 F = fld(bw);
  if (F.r < LQT - 0.14 && F.g < 0.004) discard;
  float ds = 1.6;
  vec4 gx = (fld(bw + vec2(ds, 0.0)) - fld(bw - vec2(ds, 0.0))) / (2.0 * ds), gz = (fld(bw + vec2(0.0, ds)) - fld(bw - vec2(0.0, ds))) / (2.0 * ds);
  vec3 V = normalize(cameraPosition - vW), Ld = normalize(uLamp - vW), Hh = normalize(Ld + V);
  vec2 rip = ripples(b, uTime);
  vec3 col = vec3(0.0); float al = 0.0;
  // water: clear and a little blue, deeper in its middle; it mirrors the room and the window, glints in the sun, throws caustics
  float ew = F.r - LQT, mw = clamp(ew / max(fwidth(ew), 1e-4) + 0.5, 0.0, 1.0);
  if (F.r > LQT - 0.14) {
    float dep = clamp(ew / 0.5, 0.0, 1.0);
    vec3 N = normalize(vec3(-gx.r * 9.0 + rip.x, 1.0, -gz.r * 9.0 + rip.y));
    float spec = pow(max(dot(N, Hh), 0.0), 240.0) * 2.6;
    vec3 Rr = reflect(-V, N);
    float fres = 0.05 + 0.95 * pow(1.0 - max(dot(N, V), 0.0), 5.0);
    vec3 sky = mix(vec3(0.58, 0.66, 0.76), vec3(1.0), smoothstep(0.35, 1.0, Rr.y)) + vec3(1.0, 0.95, 0.86) * pow(max(dot(Rr, Ld), 0.0), 28.0) * 0.9;
    float ab = (0.17 + 0.3 * dep) * mw;
    vec3 wc = vec3(0.07, 0.36, 0.78) * ab;
    wc += vec3(0.62, 0.86, 1.0) * caustic(b * 0.17, uTime) * 0.22 * mw * (0.35 + 0.65 * dep);
    wc += sky * fres * mw * 0.8 + vec3(1.0) * spec * mw;
    float rim = mw * (1.0 - smoothstep(0.0, 0.07, ew));
    wc += vec3(0.8, 0.93, 1.0) * rim * 0.32;
    float ion = clamp(F.b / max(F.r, 1e-3), 0.0, 1.0), zap = clamp(F.a / max(F.r, 1e-3), 0.0, 1.0);
    if (ion > 0.01 || zap > 0.01) {   // ionized: it glows and crackles with electricity; a shock through it lights every thread of it
      float st = floor(uTime * (18.0 + 12.0 * zap));
      float n1 = lfN(b * 0.085 + vec2(st * 0.61, st * 0.37)), n2 = lfN(b * 0.19 + vec2(-st * 0.43, st * 0.71) + 4.0);
      float ex = mix(22.0, 9.0, zap), fil = pow(1.0 - abs(2.0 * n1 - 1.0), ex) + 0.6 * pow(1.0 - abs(2.0 * n2 - 1.0), ex * 1.4);
      wc += ion * mw * vec3(0.13, 0.83, 0.93) * (0.28 + 0.1 * sin(uTime * 9.0 + b.x * 0.1));
      wc += max(ion, zap) * mw * vec3(0.8, 0.97, 1.0) * fil * (1.4 + 1.6 * zap) + zap * mw * vec3(0.2, 0.75, 1.0) * 0.4;
      ab += (ion * 0.08 + zap * 0.12) * mw;
    }
    float out1 = (1.0 - mw) * (1.0 - smoothstep(0.0, 0.05, -ew)), wet = (1.0 - mw) * (1.0 - smoothstep(0.0, 0.14, -ew));
    wc += vec3(0.02, 0.07, 0.13) * (out1 * 0.22 + wet * 0.06);
    col += wc; al += ab + out1 * 0.22 + wet * 0.06;
  }
  // acid: glowing toxic green, currents of brighter acid flowing in it, bubbling, glossy, lighting the floor round it
  if (F.g > 0.004) {
    float ea = F.g - LQT, ma = clamp(ea / max(fwidth(ea), 1e-4) + 0.5, 0.0, 1.0), da = clamp(ea / 0.5, 0.0, 1.0);
    vec2 ga = vec2(gx.g, gz.g);
    vec3 Na = normalize(vec3(-ga.x * 6.0 + rip.x * 0.22, 1.0, -ga.y * 6.0 + rip.y * 0.22));   // (thick: it barely ripples)
    vec2 fp = b * 0.03, wq = vec2(lfF(fp + vec2(uTime * 0.07, 0.0)), lfF(fp + vec2(5.2, -uTime * 0.06)));
    float sw = lfF(fp * 1.7 + wq * 2.2 + vec2(uTime * 0.05, -uTime * 0.04)), vein = pow(1.0 - abs(2.0 * sw - 1.0), 5.0);
    vec3 glo = vec3(0.42, 1.0, 0.1);
    float aa = (0.6 + 0.26 * da) * ma;
    vec3 ac = vec3(0.05, 0.24, 0.012) * aa + glo * (0.13 + 0.2 * da) * (0.7 + 0.6 * sw) * ma;
    ac += vec3(0.72, 1.0, 0.32) * vein * (0.14 + 0.2 * da) * ma;
    float pops, bb = bubbles(b, uTime, pops);
    ac += vec3(0.82, 1.0, 0.55) * bb * ma * 0.75 + vec3(0.7, 1.0, 0.35) * pops * ma * 0.6;
    vec3 Ra = reflect(-V, Na); float fa = 0.04 + 0.96 * pow(1.0 - max(dot(Na, V), 0.0), 5.0);
    ac += mix(vec3(0.5, 0.66, 0.45), vec3(0.95, 1.0, 0.9), smoothstep(0.35, 1.0, Ra.y)) * fa * 0.5 * ma;
    ac += vec3(1.0) * pow(max(dot(Na, Hh), 0.0), 150.0) * 1.6 * ma;
    float rimA = ma * (1.0 - smoothstep(0.0, 0.05, ea));
    ac += (glo * 0.8 + vec3(0.3, 0.3, 0.15)) * rimA;
    float dOut = max(-ea, 0.0) / max(length(ga), 1e-3), spill = (1.0 - ma) * exp(-dOut / 8.0);
    ac += glo * spill * 0.45; aa += spill * 0.12;
    col += ac; al += aa;
  }
  gl_FragColor = vec4(col, min(al, 1.0));
}`.replace(/LQT/g,Y_.toFixed(4));function ym(i,e,t,n,s){let r=new ut;r.name="fx",e.add(r);let a=s,o=new Ys;o.setAttribute("position",new et(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),o.setIndex([0,1,2,0,2,3]);let l=["iA","iB","iC","iD"].map(fe=>{let Se=new kn(new Float32Array(kc*4),4);return Se.setUsage(tr),o.setAttribute(fe,Se),Se});o.instanceCount=0;let c=new Nt(Object.assign({uniforms:{uTime:a},vertexShader:X_,fragmentShader:j_,side:kt},af)),h=new ge(o,c);h.frustumCulled=!1,h.renderOrder=6,h.name="fx:quads";let u=c,f=new ge(new Ys,u);f.frustumCulled=!1,f.renderOrder=-.4,f.name="fx:flats",f.geometry.setAttribute("position",o.attributes.position),f.geometry.setIndex(o.index);let d=["iA","iB","iC","iD"].map(fe=>{let Se=new kn(new Float32Array(kc*4),4);return Se.setUsage(tr),f.geometry.setAttribute(fe,Se),Se});f.geometry.instanceCount=0;let g=new vt,b=new Float32Array($i*4*3),m=new Float32Array($i*4*4),p=new Float32Array($i*4*4),v=new Float32Array($i*4*4),_=[["position",b,3],["aL",m,4],["aK",p,4],["aP",v,4]].map(([fe,Se,Fe])=>{let de=new et(Se,Fe);return de.setUsage(tr),g.setAttribute(fe,de),de}),x=$i*4>65535?new Uint32Array($i*6):new Uint16Array($i*6);for(let fe=0;fe<$i;fe++){let Se=fe*4,Fe=fe*6;x[Fe]=Se,x[Fe+1]=Se+1,x[Fe+2]=Se+2,x[Fe+3]=Se+1,x[Fe+4]=Se+3,x[Fe+5]=Se+2}g.setIndex(new et(x,1)),g.setDrawRange(0,0);let M=new Nt(Object.assign({uniforms:{uTime:a},vertexShader:K_,fragmentShader:J_,side:kt},af)),w=new ge(g,M);w.frustumCulled=!1,w.renderOrder=5,w.name="fx:ribbons";let y=new vt,T=new Float32Array(600*4*3),F=new Float32Array(600*16),C=new Float32Array(600*16),N=new Float32Array(600*16),U=[["position",T,3],["aL",F,4],["aK",C,4],["aP",N,4]].map(([fe,Se,Fe])=>{let de=new et(Se,Fe);return de.setUsage(tr),y.setAttribute(fe,de),de});y.setIndex(new et(x.slice(0,600*6),1)),y.setDrawRange(0,0);let K=new ge(y,M);K.frustumCulled=!1,K.renderOrder=-.45,K.name="fx:spill";let D=i.extensions.has("EXT_color_buffer_float")||i.extensions.has("EXT_color_buffer_half_float"),z=new ln(320,640,{type:D?Cn:yn,depthBuffer:!1,stencilBuffer:!1,magFilter:wt,minFilter:wt,generateMipmaps:!1,wrapS:qt,wrapT:qt}),$=new Ys;$.setAttribute("position",o.attributes.position),$.setIndex(o.index);let Y=["iC","iW"].map(fe=>{let Se=new kn(new Float32Array(vm*4),4);return Se.setUsage(tr),$.setAttribute(fe,Se),Se});$.instanceCount=0;let W={value:new ht(0,0,1,1)},O=new Nt({uniforms:{uRect:W},vertexShader:Z_,fragmentShader:$_,depthTest:!1,depthWrite:!1,transparent:!0,blending:xi,blendEquation:En,blendSrc:Qt,blendDst:Qt,blendSrcAlpha:Qt,blendDstAlpha:Qt}),q=new ge($,O);q.frustumCulled=!1;let L=new pi;L.add(q);let H=new vt;H.setAttribute("position",new et(new Float32Array([0,0,0,1,0,0,1,1,0,0,1,0]),3)),H.setIndex([0,2,1,0,3,2]);let re={value:new ht(0,0,1,1)},j=new Nt(Object.assign({uniforms:{uField:{value:z.texture},uRect:W,uBox:re,uTime:a,uLamp:n},vertexShader:Q_,fragmentShader:eM},af));j.side=kt;let ie=new ge(H,j);ie.frustumCulled=!1,ie.renderOrder=-.5,ie.name="fx:liquid",r.add(ie,K,f,w,h);for(let fe of r.children)fe.visible=!1;let P=new R,V=new R,X=new R,le=new R,ve=new R,oe=new R,_e=new R,Ee=new R,me=new R(0,1,0),Ge=0,ee=0;function we(fe,Se,Fe,de,Ve,pe,Ae,E,S){if(Se<2)return;let J=de?T:b,ue=de?F:m,ce=de?C:p,Me=de?N:v,Ce=de?600:$i,ne=0;for(let G=1;G<Se;G++)ne+=Math.hypot(fe[G*3]-fe[G*3-3],fe[G*3+1]-fe[G*3-2],fe[G*3+2]-fe[G*3-1]);if(ne<.001)return;let ae=0,he=null,I=null,te=0;for(let G=0;G<Se;G++){_e.set(fe[G*3],fe[G*3+1],fe[G*3+2]);let be=Math.max(0,G-1),xe=Math.min(Se-1,G+1);V.set(fe[be*3],fe[be*3+1],fe[be*3+2]),X.set(fe[xe*3],fe[xe*3+1],fe[xe*3+2]),le.subVectors(X,V).normalize(),oe.copy(de?me:Ee.subVectors(P,_e).normalize()),ve.crossVectors(le,oe),ve.lengthSq()<1e-8&&ve.set(1,0,0),ve.normalize();let ye=1;if(G>0&&G<Se-1){Ee.set(fe[G*3]-V.x,fe[G*3+1]-V.y,fe[G*3+2]-V.z).normalize();let Pt=Ee.cross(oe).normalize();ye=1/Math.max(.35,Math.abs(Pt.dot(ve)))}G>0&&(ae+=Math.hypot(fe[G*3]-fe[G*3-3],fe[G*3+1]-fe[G*3-2],fe[G*3+2]-fe[G*3-1]));let Be=ae;G===0&&(_e.addScaledVector(le,-Fe),Be=-Fe),G===Se-1&&(_e.addScaledVector(le,Fe),Be=ne+Fe);let at=_e.x-ve.x*Fe*ye,Te=_e.y-ve.y*Fe*ye,He=_e.z-ve.z*Fe*ye,Ze=_e.x+ve.x*Fe*ye,Pe=_e.y+ve.y*Fe*ye,bt=_e.z+ve.z*Fe*ye;if(G>0){let Pt=de?ee:Ge;if(Pt>=Ce)return;let Mn=Pt*4,Rs=(ui,th,Fo,No,Pi,Ma)=>{J[(Mn+ui)*3]=th,J[(Mn+ui)*3+1]=Fo,J[(Mn+ui)*3+2]=No,ue.set([Pi,Ma,ne,Fe],(Mn+ui)*4),ce.set([Ve,pe[0],pe[1],pe[2]],(Mn+ui)*4),Me.set([Ae,E,S,0],(Mn+ui)*4)};Rs(0,he[0],he[1],he[2],te,-Fe),Rs(1,I[0],I[1],I[2],te,Fe),Rs(2,at,Te,He,Be,-Fe),Rs(3,Ze,Pe,bt,Be,Fe),de?ee++:Ge++}he=[at,Te,He],I=[Ze,Pe,bt],te=Be}}let Re=new Float32Array(210);function tt(fe,Se,Fe,de,Ve,pe){Ve[pe*3]=fe[0],Ve[pe*3+1]=fe[1],Ve[pe*3+2]=fe[2];let Ae=1<<de;for(let E=1;E<=Ae;E++){let S=E/Ae;Ve[(pe+E)*3]=fe[0]+(Se[0]-fe[0])*S,Ve[(pe+E)*3+1]=fe[1]+(Se[1]-fe[1])*S,Ve[(pe+E)*3+2]=fe[2]+(Se[2]-fe[2])*S}for(let E=Ae;E>1;E>>=1)for(let S=E/2;S<Ae;S+=E){let J=S-E/2,ue=S+E/2,ce=Math.hypot(Ve[(pe+ue)*3]-Ve[(pe+J)*3],Ve[(pe+ue)*3+1]-Ve[(pe+J)*3+1],Ve[(pe+ue)*3+2]-Ve[(pe+J)*3+2]);for(let Me=0;Me<3;Me++)Ve[(pe+S)*3+Me]=(Ve[(pe+J)*3+Me]+Ve[(pe+ue)*3+Me])/2+(Math.random()*2-1)*ce*Fe*(Me===1?.5:1)}return Ae+1}function st(fe){let Se=[fe.a[0],fe.a[2],fe.a[1]],Fe=[fe.b[0],fe.b[2],fe.b[1]],de=Math.hypot(Fe[0]-Se[0],Fe[1]-Se[1],Fe[2]-Se[2]);if(de<.5)return;let Ve=de>60?5:de>25?4:de>8?3:2,pe=tt(Se,Fe,.34,Ve,Re,0),Ae=fe.w||1,E=fe.c,S=fe.a2==null?1:fe.a2;we(Re,pe,2.2+Ae*1.9,!1,Oc.bolt,E,S,0,fe.seed||0);let J=Math.random()<(fe.fork==null?.6:fe.fork)*Math.min(1,de/30)?1+(Math.random()<.4?1:0):0;for(let ue=0;ue<J;ue++){let ce=1+Math.floor(Math.random()*(pe-2)),Me=[Re[ce*3],Re[ce*3+1],Re[ce*3+2]],Ce=de*(.2+Math.random()*.25),ne=Fe[0]-Se[0],ae=Fe[2]-Se[2],he=Math.atan2(ae,ne)+(Math.random()<.5?-1:1)*(.4+Math.random()*.6),I=[Me[0]+Math.cos(he)*Ce,Math.max(.3,Me[1]+(Math.random()-.5)*Ce*.4),Me[2]+Math.sin(he)*Ce],te=new Float32Array(60),G=tt(Me,I,.38,Math.max(2,Ve-2),te,0);we(te,G,1.6+Ae*1.2,!1,Oc.bolt,E,S*.7,0,(fe.seed||0)+ue+1)}}let ke=new Float32Array(192);function $e(fe,Se){Ge=0,ee=0,P.setFromMatrixPosition(t.matrixWorld);let Fe=0,de=0,Ve=fe&&fe.q,pe=fe&&fe.nq||0,[Ae,E,S,J]=l.map(he=>he.array),[ue,ce,Me,Ce]=d.map(he=>he.array);for(let he=0;he<pe;he++){let I=he*W_,te=Ve[I+8]>19.5;if(te?de>=kc:Fe>=kc)continue;let G=(te?de++:Fe++)*4,be=te?ue:Ae,xe=te?ce:E,ye=te?Me:S,Be=te?Ce:J;be[G]=Ve[I],be[G+1]=Ve[I+2]+(te?.12:0),be[G+2]=Ve[I+1],be[G+3]=Ve[I+3],xe[G]=Ve[I+4],xe[G+1]=Ve[I+5],xe[G+2]=Ve[I+6],xe[G+3]=Ve[I+7],ye[G]=Ve[I+8],ye[G+1]=Ve[I+9],ye[G+2]=Ve[I+10],ye[G+3]=Ve[I+11],Be[G]=Ve[I+12],Be[G+1]=Ve[I+14],Be[G+2]=Ve[I+13],Be[G+3]=Ve[I+15]}for(let[he,I,te]of[[l,Fe,o],[d,de,f.geometry]])if(te.instanceCount=I,I)for(let G of he)G.clearUpdateRanges(),G.addUpdateRange(0,I*4),G.needsUpdate=!0;h.visible=Fe>0,f.visible=de>0;for(let he of fe&&fe.rb||[]){let I=he.pts.length/3|0,te=0;for(let G=0;G<I&&te<64;G++){let be=he.pts[G*3],xe=he.pts[G*3+2]+(he.k===Oc.spill?.14:0),ye=he.pts[G*3+1];te&&Math.abs(be-ke[te*3-3])+Math.abs(xe-ke[te*3-2])+Math.abs(ye-ke[te*3-1])<.05||(ke[te*3]=be,ke[te*3+1]=xe,ke[te*3+2]=ye,te++)}we(ke,te,he.w,he.k===Oc.spill,he.k,he.c,he.a==null?1:he.a,he.heat||0,he.seed||0)}for(let he of fe&&fe.bolts||[])st(he);for(let[he,I,te,G]of[[_,Ge,g,w],[U,ee,y,K]])if(te.setDrawRange(0,I*6),G.visible=I>0,I)for(let be of he)be.clearUpdateRanges(),be.addUpdateRange(0,I*4*be.itemSize),be.needsUpdate=!0;let ne=fe&&fe.lq,ae=fe?Math.min(vm,fe.nl||0):0;if(ie.visible=ae>0,ae){let[he,I]=Y.map(He=>He.array),te=1/0,G=1/0,be=-1/0,xe=-1/0;for(let He=0;He<ae;He++){let Ze=He*q_,Pe=He*4,bt=ne[Ze+2],Pt=ne[Ze+3]>.5?2.2:1.6;he[Pe]=ne[Ze],he[Pe+1]=ne[Ze+1],he[Pe+2]=bt,he[Pe+3]=ne[Ze+3],I[Pe]=ne[Ze+4],I[Pe+1]=ne[Ze+5],I[Pe+2]=ne[Ze+6],I[Pe+3]=ne[Ze+7],te=Math.min(te,ne[Ze]-bt*Pt),be=Math.max(be,ne[Ze]+bt*Pt),G=Math.min(G,ne[Ze+1]-bt*Pt),xe=Math.max(xe,ne[Ze+1]+bt*Pt)}$.instanceCount=ae;for(let He of Y)He.clearUpdateRanges(),He.addUpdateRange(0,ae*4),He.needsUpdate=!0;W.value.set(Se.x,Se.y,Se.w,Se.h);let ye=Math.round(dt(Se.w/1.25,64,512)),Be=Math.round(dt(Se.h/1.25,64,1024));(z.width!==ye||z.height!==Be)&&z.setSize(ye,Be);let at=i.getRenderTarget(),Te=i.autoClear;i.setRenderTarget(z),i.autoClear=!0,i.render(L,t),i.setRenderTarget(at),i.autoClear=Te,re.value.set(Math.max(Se.x,te),Math.max(Se.y,G),Math.min(Se.x+Se.w,be)-Math.max(Se.x,te),Math.min(Se.y+Se.h,xe)-Math.max(Se.y,G)),(re.value.z<=0||re.value.w<=0)&&(ie.visible=!1)}return{quads:Fe,flats:de,ribbons:Ge,spill:ee,liquids:ae}}let dt=(fe,Se,Fe)=>fe<Se?Se:fe>Fe?Fe:fe;async function B(fe){for(let Se of r.children)Se.visible=!0;o.instanceCount=1,f.geometry.instanceCount=1,$.instanceCount=1,g.setDrawRange(0,6),y.setDrawRange(0,6);try{i.compile(L,t),await i.compileAsync(r,t,e);let Se=i.getRenderTarget();i.setRenderTarget(z),i.render(L,t),i.setRenderTarget(Se),fe&&await fe()}catch{}o.instanceCount=0,f.geometry.instanceCount=0,$.instanceCount=0,g.setDrawRange(0,0),y.setDrawRange(0,0);for(let Se of r.children)Se.visible=!1}return{draw:$e,warm:B,group:r,half:D}}var Et={duty:.56,lift:8,reach:19,ease:9,pace:[1.9,1.85,70],spring:13,turn:11,tilt:15},_m=[[0,66,7],[-9,57,9],[9,57,9],[-19,50,13],[19,50,13],[-12,36,6],[12,36,6],[0,22,5],[-14,14,6],[14,14,6],[0,-2,5],[-14,-14,6],[14,-14,6],[-30,42,13],[30,42,13],[-33,5,13],[33,5,13],[-36,-26,15],[32,-24,15]],Mm=[[0,-34,2],[-21,-52,5],[21,-52,5],[0,-58,0],[0,-84,9]],tM=[[0,33,-15],[-6,33,-15],[6,33,-15],[-12,31,-14],[12,31,-14],[-13,17,-12],[13,17,-12]],nM=[[0,-4],[0,-4],[1,0],[1,0],[0,3],[-3,9.5]],iM=9,sM=1/60,wm=i=>i-Math.round(i/(2*Math.PI))*2*Math.PI,ri=(i,e,t)=>Math.min(t,Math.max(e,i)),sn=Array.from({length:12},()=>new ze),or=Array.from({length:8},()=>new R),Bc=new cn,rr=new ze,lf=new ze,zc=new Ct,dA=new Ct,rM=new R,aM=new R,pn=new R,Gc=new R,ca=new R,Sm=new R,oM=new R;function Tm(i,e,t,n){let s=Math.atan2(t.y-e.y,t.x-e.x),r=Math.cos(s),a=Math.sin(s),o=n.H.set(e.x+i.coxa*Math.cos(i.tilt)*r,e.y+i.coxa*Math.cos(i.tilt)*a,e.z+i.coxa*Math.sin(i.tilt)),l=(t.x-o.x)*r+(t.y-o.y)*a,c=t.z-o.z,h=Math.min(Math.max(Math.hypot(l,c),Math.abs(i.femur-i.tibia)+.01),i.femur+i.tibia-.01),u=Math.atan2(c,l)+Math.acos(Math.max(-1,Math.min(1,(i.femur*i.femur+h*h-i.tibia*i.tibia)/(2*i.femur*h)))),f=n.K.set(o.x+i.femur*Math.cos(u)*r,o.y+i.femur*Math.cos(u)*a,o.z+i.femur*Math.sin(u));return n.psi=s,n.a0=i.tilt,n.a1=u,n.a2=Math.atan2(t.z-f.z,(t.x-f.x)*r+(t.y-f.y)*a),n}function ha(i,e,t,n){return sn[11].makeRotationY(-n),i.makeRotationZ(t).multiply(sn[11]).setPosition(e.x,e.y,e.z)}function ar(i,e){return or[5].set(e[0],e[1],e[2]).applyMatrix4(i.setPosition(0,0,0)),i.setPosition(e[0]-or[5].x,e[1]-or[5].y,e[2]-or[5].z)}function lM(i){if(i.rest)return i;let e={H:new R,K:new R};return i.rest=i.legs.map(t=>{let n={coxa:t.coxa??i.coxa,tilt:t.tilt??i.tilt,femur:t.femur??i.femur,tibia:t.tibia??i.tibia},s=new R(...t.socket),r=new R(...t.foot),a=Tm(n,s,r,e),o=[ha(new ze,s,a.psi,a.a0),ha(new ze,a.H,a.psi,a.a1),ha(new ze,a.K,a.psi,a.a2)].map(c=>c.invert()),l=t.side==="R"?1:0;return{P:n,S:s,F:r,inv:o,sx:l?1:-1,pair:t.pair,off:(t.pair+l)%2*.5+(2-t.pair)*.012,k:i.legs.indexOf(t)}}),i.rest.forEach(t=>{t.near=i.rest.filter(n=>n!==t&&(n.pair===t.pair||n.sx===t.sx&&Math.abs(n.pair-t.pair)===1)).map(n=>n.k)}),i.lift=i.gait&&i.gait.lift||Et.lift,i.reach=i.gait&&i.gait.reach||Et.reach,i}function cf(i,e,t,n,s,r){let a=e+"V",o=e+"T",l=e+"U";if(i[o]==null){i[e]=i[o]=t,i[a]=i[l]=0;return}if(!(n>0)){t!==i[o]&&(i[o]=t);return}let c=(t-i[o])/n;Math.abs(c)>r&&(c=i[l]);let h=i[e]-(t-c*n),u=i[a]-c+s*h,f=Math.exp(-s*n);i[e]=t+(h+u*n)*f,i[a]=c+(i[a]-c-s*u*n)*f,i[o]=t,i[l]=c}function So(i,e,t,n,s){let r=e+"V";if(i[e]==null){i[e]=t,i[r]=0;return}let a=i[e]-t,o=i[r]+s*a,l=Math.exp(-s*n);i[e]=t+(a+o*n)*l,i[r]=(i[r]-s*o*n)*l}function Am({time:i,setBone:e,rig:t,ground:n}){let s=u=>({t:null,ph:0,w:0,air:0,eat:0,nod:0,hy:0,roll:0,lunge:0,sa:0,sav:0,go:0,dip:0,dipV:0,up:0,vz:0,sol:{H:new R,K:new R},foot:u.rest.map(f=>f.F.clone()),tips:u.rest.map(()=>new R),down:u.rest.map(()=>!0),at:u.rest.map(()=>new R),from:u.rest.map(()=>new R),to:u.rest.map(()=>new R),sw:u.rest.map(()=>!1),q:u.rest.map(()=>0),base:0}),r=(u,f,d)=>Math.max(d,n.at(u,f)),a=(u,f,d)=>Math.max(d,n.soft(u,f));function o(u,f,d,g,b,m,p,v){for(let _=0;_<7;_++){let x=_*.13,M=f.x+(g.x-f.x)*x,w=f.y+(g.y-f.y)*x*.3,y=f.z+(g.z-f.z)*x,T=-7,F=null;if(w-T*d.y<r(M-T*d.x,y-T*d.z,b))F=T;else for(let C=T+1.5;C<=9;C+=1.5)if(w-C*d.y<r(M-C*d.x,y-C*d.z,b)){let N=C-1.5,U=C;for(let K=0;K<4;K++){let D=(N+U)/2;w-D*d.y<r(M-D*d.x,y-D*d.z,b)?U=D:N=D}F=U;break}if(F!=null){u.set(M-F*d.x,w-F*d.y,y-F*d.z);let C=r(u.x,u.z,b);if((F===T||u.y<C&&C-u.y<1.2)&&(u.y=C),_===6||u.distanceTo(f)<13&&c(m,oM.set(u.x-p,u.y,u.z-v))<1)return!0}}return u.set(f.x,r(f.x,f.z,b),f.z),!1}function l(u,f,d,g,b,m){let p=g.sc?g.sc[2]:g.s||1,v=g.z||0,_=!!d.air&&v>0,x=f.fxT!=null&&Math.hypot(g.x-f.fxT,g.y-f.fyT)>45&&!(b>0&&Math.hypot(g.x-f.fxT,g.y-f.fyT)/b<160);if(f.fxT==null||x||d.snap){for(let Ee of["fx","fy","yaw","z","pit","rol","tip"])f[Ee]=f[Ee+"T"]=null;f.far=!0}let M=g.yaw||0;f.yawT!=null&&(M=f.yawT+wm(M-f.yawT)),d.air?(f.fx=f.fxT=g.x,f.fy=f.fyT=g.y,f.yaw=f.yawT=M,f.fxV=f.fyV=f.yawV=f.fxU=f.fyU=f.yawU=0):(cf(f,"fx",g.x,b,Et.spring,190),cf(f,"fy",g.y,b,Et.spring,190),cf(f,"yaw",M,b,Et.turn,9));let w=f.fx,y=f.fy,T=Math.cos(f.yaw),F=Math.sin(f.yaw),C=46*p,N=34*p,U=34*p,K=Math.max(.35,Math.cos(f.pit||0)),D=ri((f.fxV||0)*F-(f.fyV||0)*T,0,80)*.08,z=!_&&n.any,$=(Ee,me)=>z?a(w+F*Ee+T*me,y-T*Ee+F*me,v):v,Y=$(0,0),W=Ee=>Math.max(Ee,Y-iM),O=W($(C*K+D,0)),q=W($(-N*K,0)),L=W($(0,-U)),H=W($(0,U)),re=z?Math.max(q+(O-q)*N/(C+N),Y*.8+.1*(L+H)):v;So(f,"pit",z?Math.asin(ri((O-q)/(C+N),-.86,.86)):0,b,Et.tilt),So(f,"rol",z?Math.asin(ri((L-H)/(2*U),-.34,.34)):0,b,Et.tilt);let j=f.z;f.z==null||_||v>0&&d.air?(f.z=re,f.zV=0,f.fall=!1):f.fall||re<f.z-5?(f.fall=!0,f.zV=Math.min(0,f.zV)-620*b,f.z+=f.zV*b,f.z<=re+.2&&(f.z=re,f.fall=!1,f.dipV-=Math.min(70,-f.zV*.45),f.zV=0)):So(f,"z",re,b,Et.tilt),f.dipV+=(-260*f.dip-20*f.dipV)*b,f.dip+=f.dipV*b;let ie=0,P=f.sac||1,V=9.5*Math.max(0,f.lunge),X=Ee=>zc.setFromEuler(Bc.set(Ee,-f.yaw,-f.rol,"YXZ")),le=(Ee,me,Ge)=>(pn.set(Ee[0]*p*me,Ee[2]*p,-(m.ped[1]*(1-me)+(Ee[1]+(Ee[1]>50?V:0))*me)*p).applyQuaternion(zc),r(w+pn.x,y+pn.z,v)-(f.z+Ge+pn.y));if(z){X(f.pit);let Ee=0,me=0;for(let Ge of _m)Ge[1]>40&&(Ee=Math.max(Ee,le(Ge,1,0)));for(let Ge of Mm)me=Math.max(me,le(Ge,P,0));So(f,"tip",ri((Math.min(Ee,22)-Math.min(me,22))/(95*p),-.45,.6),b,Et.tilt*1.3)}else So(f,"tip",0,b,Et.tilt);if(X(ri(f.pit+f.tip,-.75,1.12)),z){for(let Ee of _m)ie=Math.max(ie,le(Ee,1,0));for(let Ee of Mm)ie=Math.max(ie,le(Ee,P,0));ie=Math.min(ie,24)}f.up=d.snap||f.far?ie:ie>f.up?f.up+(ie-f.up)*(1-Math.exp(-b*45)):f.up+(ie-f.up)*(1-Math.exp(-b*9)),f.up<ie-1&&(f.up=ie-1);let ve=u.hold,oe=d.jit||[0,0];ve.position.set(w+oe[0],f.z+f.up+f.dip,y+oe[1]),ve.quaternion.copy(zc),g.sc?ve.scale.set(g.sc[0],g.sc[1],g.sc[2]):ve.scale.setScalar(p),rr.compose(ve.position,ve.quaternion,ve.scale).multiply(sn[10].set(1,0,0,0,0,0,1,0,0,-1,0,0,0,0,0,1)),lf.copy(rr).invert();let _e=d.nod||0;if(z){let Ee=f.eat,me=.1*Ee+.17*Math.max(0,f.lunge),Ge=m.neck,ee=-.75;for(let we=-.75;we<.76;we+=.125){let Re=we+me,tt=Ge[1]+33*Math.cos(Re)-15*Math.sin(Re)+V,st=Ge[2]-15*Math.cos(Re)-33*Math.sin(Re),ke=!1;for(let $e=-11;$e<12&&!ke;$e+=5.5)pn.set($e,tt,st).applyMatrix4(rr),ke=r(pn.x,pn.z,v)>pn.y;if(ke)break;ee=we}_e=Ee>.05&&ee<.7?ee+.06:Math.min(_e,ee)}return f.nodT=_e,f.base=v,f.s=p,f.ground=re,j}let c=(u,f)=>{ca.copy(f).applyMatrix4(lf);let d=Math.hypot(ca.x-u.S.x,ca.y-u.S.y)-u.P.coxa*Math.cos(u.P.tilt);return Math.hypot(d,ca.z-u.S.z)/(u.P.femur+u.P.tibia)};function h(u,f,d,g){let b=u.s,m=u.base,p=rM.set(0,1,0).applyQuaternion(zc),v=u.fxV||0,_=u.fyV||0,x=Math.hypot(v,_),M=Math.abs(u.yawV||0)*9,w=x+M+Math.abs(u.zV||0)*.4,y=w>5,T=Et.pace[0]+Et.pace[1]*Math.min(1.25,w/Et.pace[2]),F=y?T*d:0;u.ph=(u.ph+F)%1,u.go+=((y?1:0)-u.go)*(1-Math.exp(-d*12)),u.pace=T;let C=u.eat,N=x>.1?Math.min(x/T,25):0,U=-1,K=0;g.rest.forEach((D,z)=>{let $=nM[z],Y=u.go,W=Gc.set(D.F.x+D.sx*($[0]*Y+3*C),D.F.y+$[1]*Y+(D.pair===0?6*C:0),0).applyMatrix4(rr),O=((u.ph-D.off)%1+1)%1,q=u.at[z],L=W.x,H=W.z;if(u.far){u.sw[z]=!1,ca.copy(D.S).applyMatrix4(rr),o(q,W.addScaledVector(aM.set(v,0,_),x>.1?N/x*(O<Et.duty?Et.duty/2-O:0):0),p,Sm.copy(ca),m,D,W.x-L,W.z-H);return}let re=r(q.x,q.z,m),j=!u.sw[z]&&q.y>re+5;!u.sw[z]&&q.y>re?q.y=Math.max(re,q.y-70*d):!u.sw[z]&&re>q.y+.5&&re<q.y+4&&(q.y=re);let ie=q.distanceTo(W),P=ie>(u.fall?4:9.5)||!u.sw[z]&&c(D,q)>1.005-.1*Math.min(1,Math.abs(u.yawV||0)/3),V=y&&(O>=Et.duty&&O<Et.duty+2*F||P&&O>Et.duty-.12&&O<Et.duty);if(u.sw[z]||(V||j||P&&(u.fall||D.near.every(X=>!u.sw[X])||(ie>13||c(D,q)>1.08)&&u.sw.filter(Boolean).length<(u.eat>.3||u.zV>8?4:3))?(u.sw[z]=!0,u.q[z]=V?ri((O-Et.duty)/(1-Et.duty),0,.5):0,u.own=u.own||[],u.own[z]=!V,u.from[z].copy(q),u.to[z].copy(q)):!y&&ie>1.4&&ie>K&&D.near.every(X=>!u.sw[X])&&(U=z,K=ie)),u.sw[z]){u.q[z]+=y&&!u.own[z]?F/(1-Et.duty):d*(u.fall||u.eat>.3?8:6);let X=Math.min(1,u.q[z]),le=y?(1-X)*(u.own[z]?.15:(1-Et.duty)/T)+Et.duty/2/T:0,ve=ri((u.yawV||0)*le,-.55,.55),oe=W.x-u.fx,_e=W.z-u.fy;pn.set(W.x+v*le-_e*ve,W.y,W.z+_*le+oe*ve),o(Gc,pn,p,Sm.copy(D.S).applyMatrix4(rr),m,D,pn.x-L,pn.z-H),(X<.85||Gc.distanceTo(u.to[z])>6)&&u.to[z].lerp(Gc,X<.05?1:1-Math.exp(-d*28));let Ee=X*X*(3-2*X),me=Math.sin(Math.PI*X),Ge=u.to[z],ee=u.from[z],we=Et.lift*b*Math.pow(me,.85)+.12*Math.abs(Ge.y-ee.y)*me;q.lerpVectors(ee,Ge,Ee).addScaledVector(p,we);let Re=r(q.x,q.z,m);if(q.y<Re+.6*me&&(q.y=Re+.6*me),X>=1){u.sw[z]=!1,q.copy(Ge);let tt=r(q.x,q.z,m);q.y<tt&&(q.y=tt)}}else if(u.eat>.05&&c(D,q)>1.1){q.lerp(pn.set(L,q.y,H),1-Math.exp(-d*16));let X=r(q.x,q.z,m);q.y=X>q.y?X:Math.max(X,q.y-90*d)}u.down[z]=!u.sw[z]}),U>=0&&(u.sw[U]=!0,u.q[U]=0,u.own=u.own||[],u.own[U]=!0,u.from[U].copy(u.at[U]),u.to[U].copy(u.at[U])),u.far=!1}return function(f,d,g){let b=lM(t()),m=f.bones,p=d.time!=null?d.time:i.value,v=d.clock!=null?d.clock:p,_=d.seed||0,x=f.cs||(f.cs=s(b)),M=x.t==null?0:ri(v-x.t,0,.1);v-x.t>.45&&(x.fxT=null),x.t=v;let w=!g||!!d.snap,y=d.snap?1:1-Math.exp(-M*Et.ease),T=d.walk!=null&&!d.air;x.w+=((T?1:0)-x.w)*y,x.air+=((d.air?1:0)-x.air)*(d.snap?1:1-Math.exp(-M*16));let F=(d.chew||0)>0||(d.nod||0)>.2;if(x.eat+=((F?1:0)-x.eat)*y,x.hy+=((d.yaw||0)-x.hy)*y,x.roll+=((d.roll||0)-x.roll)*y,x.lunge+=((d.lunge||0)-x.lunge)*(d.snap?1:1-Math.exp(-M*34)),w)x.ph=d.walk||0,x.go=x.w,g&&(f.hold.rotation.y=-(g.yaw||0));else{x.air>.5&&!d.air&&(x.far=!0);let ee=Math.max(1,Math.ceil(M/sM-.01)),we=x.was,Re=we&&!d.air&&!x.far&&Math.hypot(g.x-we.x,g.y-we.y)<45?we:null;for(let tt=1;tt<=ee;tt++){let st=tt/ee,ke=tt<ee&&Re?Object.assign(x.mid||(x.mid={}),g,{x:Re.x+(g.x-Re.x)*st,y:Re.y+(g.y-Re.y)*st,yaw:Re.yaw+wm((g.yaw||0)-Re.yaw)*st}):g;l(f,x,d,ke,M/ee,b),h(x,d,M/ee,b)}x.was=Object.assign(we||{},{x:g.x,y:g.y,yaw:g.yaw||0})}{let ee=w?d.nod||0:x.nodT||0;x.nod+=(ee-x.nod)*(d.snap?1:1-Math.exp(-M*(ee<x.nod?34:12))),!w&&n.any&&x.nod>ee+.07&&(x.nod=ee+.07)}let C=x.go*(1-x.air),N=x.air,U=x.eat,K=x.ph*2*Math.PI,D=p,z=x.lunge,$=ri(((d.swell||1)-1)/.85,0,1),Y=Math.sin(D*(2.1+2.6*$)+_*3.7),W=C*(.55*Math.cos(2*K+.4)-3.4)+(1-C)*.35*Y+N*2.5*Math.sin(v*9+_),O=ar(sn[0].makeRotationFromEuler(Bc.set(-.1*U-.05*z+C*.012*Math.sin(2*K),C*.035*Math.sin(K)+N*.12*Math.sin(v*7+_),C*.032*Math.sin(K+1.2),"ZXY")),b.body);O.elements[12]+=C*1.1*Math.sin(K+.5),O.elements[13]+=5*z,O.elements[14]+=W-1.5*U,e(m,"body",O);let q=ri(.06*(x.yawV||0),-.35,.35)*(1-N),L=sn[1],H=()=>{L.copy(O).multiply(ar(sn[2].makeRotationFromEuler(Bc.set(-x.nod-.12*z,-x.roll,-x.hy-q-C*.03*Math.sin(K+1.2),"ZXY")),b.neck)),z&&L.multiply(sn[2].makeTranslation(0,4.5*z,-1.5*z))};if(H(),!w&&!d.air&&n.any&&M>0)for(let ee=0,we=b.neck;ee<4;ee++){let Re=0;for(let[tt,st,ke]of tM)pn.set(we[0]+tt,we[1]+st,we[2]+ke).applyMatrix4(L).applyMatrix4(rr),Re=Math.max(Re,r(pn.x,pn.z,x.base)-pn.y);if(Re<1)break;x.nod=Math.max(-.9,x.nod-Math.min(.2,(Re-.8)/(36*x.s))),H()}e(m,"head",L);let re=Math.max(d.chew||0,.7*Math.pow(Math.max(0,Math.sin(v*2.3+_*5.1)),14));for(let[ee,we]of[["JL",-1],["JR",1]]){let Re=b.jaw,tt=we*(.3*re-.12);e(m,ee,sn[3].copy(L).multiply(ar(sn[4].makeRotationZ(tt),[we*Re[0],Re[1],Re[2]])))}if(!w&&M>0){let ee=ri(.085*(x.yawV||0),-.4,.4)*(1-N);for(let we=0,Re=Math.ceil(M/.009),tt=M/Re;we<Re;we++)x.sav+=(110*(ee-x.sa)-11*x.sav)*tt,x.sa+=x.sav*tt}let j=x.sa+C*-.05*Math.sin(K-.7)+(1-C)*.025*Math.sin(v*1.1+_)+N*.15*Math.sin(v*6+_+1),ie=sn[5].copy(O).multiply(ar(sn[6].makeRotationFromEuler(Bc.set(C*.02*Math.cos(2*K-.8)-.04*$+.08*U,0,j,"ZXY")),b.ped)),P=(1+(b.grow??1)*((d.swell||1)-1))*(1+(.012+.02*$)*Y),V=1+.85*(P-1);e(m,"sac",sn[7].copy(ie).multiply(ar(sn[8].makeScale(P,P,V),b.ped))),x.sac=P;let X=Math.pow(P,.88),le=Math.pow(P,.45),ve=Math.pow(V,.75);for(let ee of b.plates){let we=ee.c,Re=b.ped[0]+(we[0]-b.ped[0])*P,tt=b.ped[1]+(we[1]-b.ped[1])*P,st=b.ped[2]+(we[2]-b.ped[2])*V;sn[9].makeScale(X,le,ve).setPosition(Re-X*we[0],tt-le*we[1],st-ve*we[2]),e(m,ee.bone,sn[10].copy(ie).multiply(sn[9]))}let oe=or[0],_e=or[1],Ee=or[2],me=x.sol,Ge=Math.min(b.reach,(d.stride||60)*.28);b.rest.forEach((ee,we)=>{let Re=ee.F,tt=ee.pair===0?1:0,st=v*16+we*1.9+_;if(w){let dt=((x.ph-ee.off)%1+1)%1,B=(dt-Et.duty)/(1-Et.duty),fe=x.w;_e.set(Re.x+ee.sx*U*(tt?5:2),Re.y+U*(tt?7:-1),0),dt<Et.duty?_e.y+=fe*Ge*(1-2*dt/Et.duty):(_e.y-=fe*Ge*Math.cos(Math.PI*B),_e.z+=fe*b.lift*Math.pow(Math.sin(Math.PI*B),.8)),x.down[we]=dt<Et.duty}else _e.copy(x.at[we]).applyMatrix4(lf);N>.001&&_e.lerp(Ee.set(Re.x-ee.sx*10,Re.y+8*Math.sin(st),8+6*Math.cos(st)),N),x.foot[we].copy(_e),N>=.5&&(x.down[we]=!1),oe.copy(ee.S).applyMatrix4(O),Tm(ee.P,oe,_e,me);let ke=b.legs[we].bones;e(m,ke[0],ha(sn[3],oe,me.psi,me.a0).multiply(ee.inv[0])),e(m,ke[1],ha(sn[3],me.H,me.psi,me.a1).multiply(ee.inv[1])),e(m,ke[2],ha(sn[3],me.K,me.psi,me.a2).multiply(ee.inv[2]));let $e=Math.cos(me.a2);x.tips[we].set(me.K.x+ee.P.tibia*$e*Math.cos(me.psi),me.K.y+ee.P.tibia*$e*Math.sin(me.psi),me.K.z+ee.P.tibia*Math.sin(me.a2))});for(let ee of f.mats)ee.m.userData.fill&&(ee.m.userData.fill.value=$)}}var ua=24,Hc=3,Rm=.15,hf=.9,Cm=(i,e)=>.62*Math.sin(47*i+1.4*Math.sin(39*e))*Math.sin(51*e+1.7*Math.sin(33*i))+.38*Math.sin(121*i+2*Math.sin(87*e))*Math.sin(133*e+1.1),cM=`
float lfRag(vec2 p) { return 0.62 * sin(47.0 * p.x + 1.4 * sin(39.0 * p.y)) * sin(51.0 * p.y + 1.7 * sin(33.0 * p.x)) + 0.38 * sin(121.0 * p.x + 2.0 * sin(87.0 * p.y)) * sin(133.0 * p.y + 1.1); }`,Em=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},hM=(i,e,t)=>Math.min(1,Math.max(0,2*i-.5+.5*Math.sin(17*e+2*Math.sin(9*t))*Math.sin(21*t+1.3*Math.sin(14*e))+.12*Cm(e,t))),uM=`
float lfPatch(float m, vec2 p) { return clamp(2.0 * m - 0.5 + 0.5 * sin(17.0 * p.x + 2.0 * sin(9.0 * p.y)) * sin(21.0 * p.y + 1.3 * sin(14.0 * p.x)) + 0.12 * lfRag(p), 0.0, 1.0); }`;function fM(i,e,t,n,s){if(!e&&!t)return 0;let r=Cm(n,s),a=t>0?1-hM(t,n,s):1;for(let o=0;o<e;o++){let l=i[o],c=Math.hypot(n-l.x,s-l.y);c<l.z*Hc&&(a*=(1-l.w*(1-Em(.4,1,c/l.z+.2*r)))*(1-Rm*Math.min(1,2*l.w)*(1-Em(.2,1,c/l.z/Hc+.05*r))))}return 1-a}var Vc=`
#define LF_BITES ${ua}
uniform vec4 uBite[LF_BITES]; uniform float uWet[LF_BITES]; uniform vec4 uEat;   // uEat: how many bites, melt, the rock's height, how much it has been gnawed at all
${cM}${uM}
float lfCut(vec2 p, out float wet) {  // how much of the rock is gone here, and how wet with acid
  float g = lfRag(p), gone = uEat.y > 0.0 ? lfPatch(uEat.y, p) : 0.0, left = 1.0 - gone; wet = 0.8 * gone * (0.7 + 0.3 * g);
  for (int i = 0; i < LF_BITES; i++) {
    if (float(i) >= uEat.x) break;
    float d = distance(p, uBite[i].xy) / uBite[i].z;
    if (d > ${Hc.toFixed(1)}) continue;
    float q = d + 0.2 * g;
    left *= (1.0 - uBite[i].w * (1.0 - smoothstep(0.4, 1.0, q))) * (1.0 - ${Rm.toFixed(3)} * min(1.0, 2.0 * uBite[i].w) * (1.0 - smoothstep(0.2, 1.0, d / ${Hc.toFixed(1)} + 0.05 * g)));
    wet = max(wet, uWet[i] * (1.0 - smoothstep(0.75, 1.45, q)));
  }
  return 1.0 - left;
}
`,Pm=()=>({uBite:{value:Array.from({length:ua},()=>new ht)},uWet:{value:new Array(ua).fill(0)},uEat:{value:new ht}});function Im(i){return i.userData.eat=Pm(),i.onBeforeCompile=function(e){Object.assign(e.uniforms,this.userData.eat),e.vertexShader=`varying vec3 vRock;
`+Vc+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vRock = position;
if (uEat.x + uEat.y > 0.0) { float lfW, lfH = uEat.z * (1.0 - lfCut(position.xz, lfW)); transformed.y = min(transformed.y, lfH); }`),e.fragmentShader=`varying vec3 vRock;
`+Vc+`
float lfHash2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float lfFace = 0.0, lfWet = 0.0, lfGone = 0.0, lfLip = 0.0;
`+e.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
if (uEat.x + uEat.y > 0.0) {
  lfGone = lfCut(vRock.xz, lfWet);
  if (lfGone > ${hf.toFixed(2)}) discard;                     // eaten right through
  float lfH = uEat.z * (1.0 - lfGone);
  lfFace = smoothstep(0.0, 0.012, vRock.y - lfH) * smoothstep(0.02, 0.06, lfGone);   // the broken face of a bite, not the rock's own skin
  lfLip = smoothstep(0.0, 0.1, lfGone) * (1.0 - smoothstep(0.12, 0.4, lfGone));
  vec2 lfG = vRock.xz * 62.0; float lfN = lfHash2(floor(lfG)) * 0.5 + lfHash2(floor(lfG * 2.3 + 5.0)) * 0.5;   // coarse grains of it
  vec3 lfRaw = mix(vec3(0.8, 0.55, 0.43), vec3(0.36, 0.18, 0.115), smoothstep(0.1, 0.85, lfGone)) * (0.66 + 0.56 * lfN);
  diffuseColor.rgb = mix(diffuseColor.rgb, lfRaw, lfFace);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.2, 0.36, 0.05), lfWet * mix(0.3 * smoothstep(0.0, 0.04, lfGone + 0.02), 0.62 * smoothstep(0.15, 0.75, lfGone), lfFace));   // stained by the acid, deepest in the hollows
}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.22, lfWet * lfFace * smoothstep(0.1, 0.6, lfGone));`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
if (lfFace > 0.01) { vec3 lfF = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition))); normal = normalize(mix(normal, lfF + (lfHash2(floor(vRock.xz * 70.0)) - 0.5) * vec3(0.5, 0.3, 0.1), lfFace)); }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += vec3(0.2, 0.78, 0.03) * lfWet * lfWet * (lfFace * (0.14 + 0.75 * smoothstep(0.35, 0.9, lfGone)) + 0.5 * lfLip);   // the acid in it, glowing`)},i.customProgramCacheKey=()=>"stone",i}function Lm(i){let e=new ms({depthPacking:tu});return e.side=i.side,e.onBeforeCompile=t=>{Object.assign(t.uniforms,i.userData.eat),t.vertexShader=`varying vec3 vRock;
`+Vc+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vRock = position;
if (uEat.x + uEat.y > 0.0) { float lfW, lfH = uEat.z * (1.0 - lfCut(position.xz, lfW)); transformed.y = min(transformed.y, lfH); }`),t.fragmentShader=`varying vec3 vRock;
`+Vc+t.fragmentShader.replace("void main() {",`void main() {
if (uEat.x + uEat.y > 0.0) { float lfW; if (lfCut(vRock.xz, lfW) > ${hf.toFixed(2)}) discard; }`)},e.customProgramCacheKey=()=>"stone-depth",e}var Dm=Pm;function Fm(i,e,t){let n=e.bites,s=n?Math.min(ua,n.length):0,r=e.sc[0],a=e.sc[2];for(let o=0;o<s;o++){let l=n[o];i.uBite.value[o].set(l[0]/r,l[1]/a,l[2]/Math.abs(r),l[3]),i.uWet.value[o]=l[4]||0}i.uEat.value.set(s,e.melt||0,t,1)}var vs=null;function Nm(i){let e=null;if(i.traverse(p=>{p.isMesh&&!e&&(e=p)}),!e)return;let t=e.geometry.attributes.position.array,n=e.geometry.index.array,s=1/86,r=9,a=-9,o=9,l=-9,c=0;for(let p=0;p<t.length;p+=3)r=Math.min(r,t[p]),a=Math.max(a,t[p]),o=Math.min(o,t[p+2]),l=Math.max(l,t[p+2]),c=Math.max(c,t[p+1]);let h=8,u=Math.ceil((a-r)/s)+1+2*h,f=Math.ceil((l-o)/s)+1+2*h;r-=h*s,o-=h*s;let d=new Float32Array(u*f),g=(p,v,_)=>{let x=Math.round((p-r)/s)+u*Math.round((_-o)/s);v>d[x]&&(d[x]=v)};for(let p=0;p<n.length;p+=3){let v=n[p]*3,_=n[p+1]*3,x=n[p+2]*3,M=Math.max(1,Math.ceil(Math.max(Math.hypot(t[v]-t[_],t[v+2]-t[_+2]),Math.hypot(t[v]-t[x],t[v+2]-t[x+2]))/s*1.5));for(let w=0;w<=M;w++)for(let y=0;y<=M-w;y++){let T=M-w-y;g((t[v]*w+t[_]*y+t[x]*T)/M,(t[v+1]*w+t[_+1]*y+t[x+1]*T)/M,(t[v+2]*w+t[_+2]*y+t[x+2]*T)/M)}}let b=d.slice(),m=4;for(let p=0;p<2;p++)for(let[v,_]of[[1,0],[0,1]]){let x=new Float32Array(u*f);for(let M=0;M<f;M++)for(let w=0;w<u;w++){let y=0;for(let T=-m;T<=m;T++){let F=w+T*v,C=M+T*_;F>=0&&C>=0&&F<u&&C<f&&(y+=b[C*u+F])}x[M*u+w]=y/(2*m+1)}b=x}vs={NX:u,NZ:f,x0:r,z0:o,cell:s,h:d,b,top:c}}var Um=()=>vs?vs.top:.339;function dM(i,e,t){let n=vs,s=(e-n.x0)/n.cell,r=(t-n.z0)/n.cell,a=Math.floor(s),o=Math.floor(r);if(a<0||o<0||a>=n.NX-1||o>=n.NZ-1)return 0;let l=s-a,c=r-o,h=o*n.NX+a;return(i[h]*(1-l)+i[h+1]*l)*(1-c)+(i[h+n.NX]*(1-l)+i[h+n.NX+1]*l)*c}function Om(){let i=[],e=0,t=(n,s,r)=>{let a=0;for(let o=0;o<e;o++){let l=i[o],c=(n-l.x)/l.sx,h=(s-l.y)/l.sz;if(Math.abs(c)>.6||Math.abs(h)>.42)continue;let u=dM(r?vs.b:vs.h,c,h);if(!(u<=0)){if(l.n||l.melt){let f=fM(l.B,l.n,l.melt,c,h);u=f>hf?0:Math.min(u,vs.top*(1-f))}a=Math.max(a,u*l.sy+l.z)}}return a};return{set(n){if(e=0,!!vs){for(let s of n)if(s.m==="ridge"){let r=i[e]||(i[e]={B:Array.from({length:ua},()=>new ht)});e++,r.x=s.x,r.y=s.y,r.z=s.z||0,r.sx=s.sc[0],r.sy=s.sc[1],r.sz=s.sc[2],r.melt=s.melt||0,r.n=s.bites?Math.min(ua,s.bites.length):0;for(let a=0;a<r.n;a++){let o=s.bites[a];r.B[a].set(o[0]/r.sx,o[1]/r.sz,o[2]/Math.abs(r.sx),o[3])}}}},at:(n,s)=>e?t(n,s,!1):0,soft:(n,s)=>e?t(n,s,!0):0,get any(){return e>0}}}var Ot={mask:{value:null},lamp:{value:new R(-200,650,300)},board:{value:new Qe(400,800)},k:{value:.7}},uf=`
uniform sampler2D uLfMask; uniform vec3 uLfLamp; uniform vec2 uLfBoard; uniform float uLfK;
varying vec3 vLfW;
float lfSun(vec2 f) {                 // how much sun falls on the floor at f (board units)
  vec2 uv = f / uLfBoard;
  if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) return 0.0;
  return texture2D(uLfMask, uv).r;
}
float lfPatch(vec3 p) {               // the sun on p: where the light through p lands on the floor
  vec3 d = p - uLfLamp;
  if (d.y > -0.01) return 0.0;
  return lfSun((uLfLamp + d * (uLfLamp.y / -d.y)).xz);
}
`,ff=`
{ vec4 lw = vec4(transformed, 1.0);
#ifdef USE_BATCHING
  lw = batchingMatrix * lw;
#endif
#ifdef USE_INSTANCING
  lw = instanceMatrix * lw;
#endif
  vLfW = (modelMatrix * lw).xyz; }`,km=new WeakSet;function Wc(i){if(!i||!i.isMeshStandardMaterial||km.has(i))return i;km.add(i);let e=i.onBeforeCompile,t=i.customProgramCacheKey();return i.onBeforeCompile=(n,s)=>{e.call(i,n,s),Object.assign(n.uniforms,{uLfMask:Ot.mask,uLfLamp:Ot.lamp,uLfBoard:Ot.board,uLfK:Ot.k}),n.vertexShader=`varying vec3 vLfW;
`+n.vertexShader.replace("#include <worldpos_vertex>","#include <worldpos_vertex>"+ff),n.fragmentShader=uf+n.fragmentShader.replace("#include <opaque_fragment>",`{
  vec3 lv = normalize((viewMatrix * vec4(uLfLamp - vLfW, 0.0)).xyz);   // the faces turned toward the window catch most of it
  outgoingLight *= 1.0 + uLfK * lfPatch(vLfW) * (0.3 + 0.7 * max(dot(normal, lv), 0.0)) * vec3(1.0, 0.9, 0.76);
}
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>t+"|sunlit",i}var Bm=i=>i.traverse(e=>{e.isMesh&&[].concat(e.material).forEach(Wc)}),df=1.3;ot.tonemapping_fragment.includes("lf_l")||(ot.tonemapping_fragment+=`
{ float lf_l = dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722)); gl_FragColor.rgb = max(vec3(0.0), mix(vec3(lf_l), gl_FragColor.rgb, ${df.toFixed(2)})); }`);var fa={hemi:{sky:15923199,ground:9076856,k:.72},sun:{col:16774890,k:2.3},env:.85,exposure:1.1},pM=new R,mM=new R,gM=new R;function qc(i,e){let t=e.deg*Math.PI/180,n=Math.sin(t),s=Math.cos(t),r=e.eye,a=i.matrixWorld.makeBasis(pM.set(1,0,0),mM.set(0,n,-s),gM.set(0,s,n)).setPosition(r.x,r.z,r.y);i.matrixWorldInverse.copy(a).invert();let o=Math.hypot(r.x-e.W/2,r.y-e.H/2,r.z),l=o*.2,c=o*3,h=e.F;i.projectionMatrix.makePerspective(-l*e.cx/h,l*(e.cw-e.cx)/h,l*e.cy/h,l*(e.cy-e.ch)/h,l,c),i.projectionMatrixInverse.copy(i.projectionMatrix).invert()}var zm=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var v=new Uint8Array(p.length),_=0;_<p.length;++_){var x=p.charCodeAt(_);v[_]=x>96?x-97:x>64?x-39:x+4}for(var M=0,_=0;_<p.length;++_)v[M++]=v[_]<60?n[v[_]]:(v[_]-60)*64+v[++_];return v.buffer.slice(0,M)}function l(p,v,_,x,M,w,y){var T=p.exports.sbrk,F=x+3&-4,C=T(F*M),N=T(w.length),U=new Uint8Array(p.exports.memory.buffer);U.set(w,N);var K=v(C,x,M,N,w.length);if(K==0&&y&&y(C,F,M),_.set(U.subarray(C,C+x*M)),T(C-T(0)),K!=0)throw new Error("Malformed buffer data: "+K)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function d(p){var v={object:new Worker(p),pending:0,requests:{}};return v.object.onmessage=function(_){var x=_.data;v.pending-=x.count,v.requests[x.id][x.action](x.value),delete v.requests[x.id]},v}function g(p){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+l.toString()+m.toString(),_=new Blob([v],{type:"text/javascript"}),x=URL.createObjectURL(_),M=u.length;M<p;++M)u[M]=d(x);for(var M=p;M<u.length;++M)u[M].object.postMessage({});u.length=p,URL.revokeObjectURL(x)}function b(p,v,_,x,M){for(var w=u[0],y=1;y<u.length;++y)u[y].pending<w.pending&&(w=u[y]);return new Promise(function(T,F){var C=new Uint8Array(_),N=++f;w.pending+=p,w.requests[N]={resolve:T,reject:F},w.object.postMessage({id:N,count:p,size:v,source:C,mode:x,filter:M},[C.buffer])})}function m(p){var v=p.data;self.ready.then(function(_){if(!v.id)return self.close();try{var x=new Uint8Array(v.count*v.size);l(_,_.exports[v.mode],x,v.count,v.size,v.source,_.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:x},[x.buffer])}catch(M){self.postMessage({id:v.id,count:v.count,action:"reject",value:M})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,v,_,x,M){l(r,r.exports.meshopt_decodeVertexBuffer,p,v,_,x,r.exports[c[M]])},decodeIndexBuffer:function(p,v,_,x){l(r,r.exports.meshopt_decodeIndexBuffer,p,v,_,x)},decodeIndexSequence:function(p,v,_,x){l(r,r.exports.meshopt_decodeIndexSequence,p,v,_,x)},decodeGltfBuffer:function(p,v,_,x,M,w){l(r,r.exports[h[M]],p,v,_,x,r.exports[c[w]])},decodeGltfBufferAsync:function(p,v,_,x,M){return u.length>0?b(p,v,_,h[x],c[M]):a.then(function(){var w=new Uint8Array(p*v);return l(r,r.exports[h[x]],w,p,v,_,r.exports[c[M]]),w})}}})();var pf=Math.PI/180;function bM(i){let e=atob(String(i).replace(/^data:[^,]*,/,"")),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t.buffer}var Xc=null;function xM(){return Xc||(Xc=new sr,Xc.setMeshoptDecoder(zm)),Xc}var Qi=class extends Error{};function vM(i,e=[]){let t=new Set,n=new Map,s=0,r=0,a=0,o=!1,l=0;return i.traverse(c=>{if(c.isBone&&l++,!c.isMesh)return;a++,c.isSkinnedMesh&&(o=!0);let h=c.geometry,u=h.index?h.index.count:h.attributes.position?h.attributes.position.count:0;s+=Math.floor(u/3),r+=h.attributes.position?h.attributes.position.count:0;for(let f of[].concat(c.material))if(f){t.add(f);for(let d of["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap"]){let g=f[d],b=g&&g.image;b&&!n.has(g)&&n.set(g,[b.width||0,b.height||0])}}}),{tris:s,verts:r,meshes:a,materials:t.size,textures:[...n.values()],skinned:o,bones:l,clips:e.map(c=>c.name)}}function mf(i){i.updateMatrixWorld(!0);let e=new Zt,t=new Zt;return i.traverse(n=>{!n.isMesh||!n.geometry.attributes.position||(n.geometry.boundingBox||n.geometry.computeBoundingBox(),t.copy(n.geometry.boundingBox).applyMatrix4(n.matrixWorld),e.union(t))}),e}var yM=["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap","bumpMap","lightMap","displacementMap","clearcoatMap","clearcoatNormalMap","clearcoatRoughnessMap","transmissionMap","thicknessMap","sheenColorMap","sheenRoughnessMap","specularIntensityMap","specularColorMap","iridescenceMap","iridescenceThicknessMap","anisotropyMap","envMap"],Si=i=>i==null?"":Math.round(i*20)/20;function _M(i){return!i||!i.isMeshStandardMaterial||yM.some(e=>i[e])||i.userData.lfOwn?null:[i.type,Si(i.roughness),Si(i.metalness),i.emissive?i.emissive.getHexString():"",Si(i.emissiveIntensity),i.transparent?Si(i.opacity):1,i.side,i.alphaTest,i.depthWrite,i.flatShading,Si(i.transmission),Si(i.clearcoat),Si(i.iridescence),Si(i.sheen),Si(i.ior),Si(i.thickness)].join("|")}function MM(i,e,t,n,s){let r=i.index,a=new vt;for(let o of["position","normal","uv","color"]){let l=i.attributes[o];if(!l)continue;let c=o==="color"?3:l.itemSize,h=new Float32Array(t*c);for(let u=0;u<t;u++){let f=u%3,d=e+u+(s?f===1?1:f===2?-1:0:0),g=r?r.getX(d):d;h[u*c]=l.getX(g),c>1&&(h[u*c+1]=l.getY(g)),c>2&&(h[u*c+2]=l.getZ(g))}a.setAttribute(o,new et(h,c))}return a.applyMatrix4(n),a}function bf(i,e={}){i.updateMatrixWorld(!0);let t=new ze().copy(i.matrixWorld).invert(),n=new Set(e.moving||[]),s=h=>{for(let u=h;u&&u!==i;u=u.parent)if(n.has(u.name)||n.has(u.uuid))return!0;return!1},r=[];i.traverse(h=>{h.isMesh&&!h.isSkinnedMesh&&!h.isInstancedMesh&&!h.morphTargetInfluences&&h.geometry&&h.geometry.attributes.position&&!(e.skip&&e.skip(h))&&!s(h)&&r.push(h)});let a=new Map,o=0;for(let h of r){let u=h.geometry,f=[].concat(h.material),d=new ze().multiplyMatrices(t,h.matrixWorld),g=d.determinant()<0,b=Array.isArray(h.material)&&u.groups.length?u.groups:[{start:0,count:u.index?u.index.count:u.attributes.position.count,materialIndex:0}];o+=b.length;for(let m of b){let p=f[m.materialIndex];if(!p)continue;let v=e.colors?_M(p):null,_=(v?"c:"+v:"m:"+p.uuid)+"|"+h.castShadow+"|"+h.receiveShadow+"|"+h.renderOrder+"|"+h.visible;a.has(_)||a.set(_,{pieces:[],mats:new Set,src:new Set,colors:!!v,mesh:h,m:p});let x=a.get(_);x.pieces.push({x:h,gr:m,M:d,flip:g,m:p}),x.mats.add(p),x.src.add(h)}}let l=0,c=new Set;for(let h of a.values()){if(h.pieces.length===1&&!Array.isArray(h.pieces[0].x.material)&&h.mats.size===1){l++;continue}let u=h.pieces.map(m=>{let p=MM(m.x.geometry,Math.min(m.gr.start,1/0),Math.min(m.gr.count,(m.x.geometry.index?m.x.geometry.index.count:m.x.geometry.attributes.position.count)-m.gr.start),m.M,m.flip),v=p.attributes.position.count;if(p.attributes.normal||p.computeVertexNormals(),p.attributes.uv||p.setAttribute("uv",new et(new Float32Array(v*2),2)),h.colors){let _=p.attributes.color?p.attributes.color.array:new Float32Array(v*3).fill(1),x=m.m.color;for(let M=0;M<v;M++)_[M*3]*=x.r,_[M*3+1]*=x.g,_[M*3+2]*=x.b;p.setAttribute("color",new et(_,3))}else p.attributes.color&&!h.m.vertexColors&&p.deleteAttribute("color");return p}),f=new Set(u.flatMap(m=>Object.keys(m.attributes)));for(let m of u)for(let p of f)m.attributes[p]||m.setAttribute(p,new et(new Float32Array(m.attributes.position.count*(p==="uv"?2:3)).fill(p==="color"?1:0),p==="uv"?2:3));let d=fm(u,!1);for(let m of u)m.dispose();if(!d){l+=h.pieces.length;continue}let g=h.m;h.colors&&(g=h.m.clone(),g.color.setRGB(1,1,1),g.vertexColors=!0,g.name="merged:"+[...h.mats].map(m=>m.name).filter(Boolean).slice(0,4).join("+"),e.keep&&e.keep(g));let b=new ge(d,g);b.castShadow=h.mesh.castShadow,b.receiveShadow=h.mesh.receiveShadow,b.renderOrder=h.mesh.renderOrder,b.visible=h.mesh.visible,b.name="merged:"+(h.mesh.name||"mesh"),i.add(b),e.keep&&e.keep(d);for(let m of h.src)c.add(m);l++}for(let h of c){let u=h.parent;if(u){for(let f of[...h.children])u.attach(f);u.remove(h),e.drop&&e.drop(h)}}return{before:o,after:l}}function wM(i,e={}){let t=new ut;t.name="asset:"+(e.id||"?");let n=new ut;n.add(i),t.add(n);let s=e.rotate||[0,0,0];n.quaternion.setFromEuler(new cn(s[0]*pf,s[1]*pf,s[2]*pf,"XYZ"));let r=mf(t);if(r.isEmpty()||![r.min.x,r.min.y,r.min.z,r.max.x,r.max.y,r.max.z].every(isFinite))throw new Qi(`${e.id||"model"}: has no geometry to measure (empty, or its points are not numbers)`);let a=r.getSize(new R),o=e.fit||{axis:"max",size:40},l={height:a.y,width:a.x,depth:a.z,max:Math.max(a.x,a.y,a.z)}[o.axis]||Math.max(a.x,a.y,a.z);if(!(l>1e-6))throw new Qi(`${e.id||"model"}: is flat along ${o.axis}: it can't be scaled to a ${o.axis} of ${o.size}`);let c=(o.size||40)/l;n.scale.setScalar(c),r=mf(t);let h=r.getCenter(new R),u=e.pivot||"bottom-center",f=u==="origin"?new R:new R(h.x,u==="center"?h.y:r.min.y,h.z);e.ground!==!1&&u!=="center"&&(f.y=r.min.y),n.position.sub(f);let d=e.offset||[0,0,0];n.position.add(new R(d[0],d[1],d[2])),r=mf(t);let g=r.getSize(new R);return{hold:t,size:[g.x,g.y,g.z],scale:c,native:[a.x,a.y,a.z]}}function SM(i,e){let t=i&&i.image,n=t&&(t.width||0),s=t&&(t.height||0);if(!t||Math.max(n,s)<=e||typeof document>"u")return i;let r=e/Math.max(n,s),a=document.createElement("canvas");a.width=Math.max(1,Math.round(n*r)),a.height=Math.max(1,Math.round(s*r)),a.getContext("2d").drawImage(t,0,0,a.width,a.height);let o=new An(a);return o.colorSpace=i.colorSpace,o.flipY=i.flipY,o.wrapS=i.wrapS,o.wrapT=i.wrapT,o.channel=i.channel,o.offset.copy(i.offset),o.repeat.copy(i.repeat),o.rotation=i.rotation,o.center.copy(i.center),o}function TM(i,e={}){let t=e.tex||1024,n=new Set;i.traverse(s=>{if(s.isMesh){s.castShadow=e.shadows!==!1,s.receiveShadow=!0,s.isSkinnedMesh&&(s.frustumCulled=!1);for(let r of[].concat(s.material))if(!(!r||n.has(r))){n.add(r);for(let a of["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap"])r[a]&&(r[a]=SM(r[a],t));r.map&&(r.map.colorSpace=We),r.emissiveMap&&(r.emissiveMap.colorSpace=We),e.lit&&e.lit(r)}}})}async function Gm(i,e,t={}){let n=typeof e=="string"?bM(e):e instanceof ArrayBuffer?e:e&&e.buffer?e.buffer.slice(e.byteOffset,e.byteOffset+e.byteLength):null;if(!n||n.byteLength<20)throw new Qi(`${i.id||"model"}: no model data`);let s=new Uint8Array(n,0,4);if(!(s[0]===103&&s[1]===108&&s[2]===84&&s[3]===70)&&s[0]!==123)throw new Qi(`${i.id||"model"}: not a GLB or glTF file (it starts ${[...s].map(h=>h.toString(16).padStart(2,"0")).join(" ")})`);let a;try{a=await xM().parseAsync(n,t.path||"")}catch(h){throw new Qi(`${i.id||"model"}: could not be read as glTF: ${h&&h.message||h}`)}let o=a.scene||a.scenes&&a.scenes[0];if(!o)throw new Qi(`${i.id||"model"}: the file has no scene`);let l=vM(o,a.animations||[]);if(!l.meshes)throw new Qi(`${i.id||"model"}: has no meshes`);if(t.merge!==!1&&!l.skinned){let h=new Set((a.animations||[]).flatMap(u=>u.tracks.map(f=>f.name.split(".")[0])));i.anim&&i.anim.node&&o.traverse(u=>{(u.name===i.anim.node||u.name&&u.name.split(".")[0]===i.anim.node)&&h.add(u.name)}),l.drawsMerged=bf(o,{colors:!0,moving:[...h]})}TM(o,t);let c=wM(o,i);return{meta:i,root:c.hold,size:c.size,scale:c.scale,stats:l,clips:a.animations||[]}}function Hm(i,e={}){let t=i.stats.skinned,n=t?aa(i.root):i.root.clone(!0);n.userData.asset=i.meta.id;let s=i.meta.anim,r={obj:n,tick:null,mixer:null};if(!s||e.anim===!1)return r;if(s.clip){let a=i.clips.find(o=>o.name===s.clip);if(a){let o=new oo(n),l=o.clipAction(a);l.setLoop(s.loop===!1?Sc:Tc,1/0),l.timeScale=s.speed||1,l.play(),r.mixer=o,r.tick=(c,h)=>o.update(h)}}else if(s.type){let a=n;s.node&&n.traverse(d=>{(d.name===s.node||d.name&&d.name.split(".")[0]===s.node)&&(a=a===n?d:a)});let o=s.axis||"y",l=s.speed==null?1:s.speed,c=s.amp==null?2:s.amp,h=a.position.clone(),u=a.rotation.clone(),f=[];a.traverse(d=>{if(d.isMesh)for(let g of[].concat(d.material))g&&g.emissive&&f.push([g,g.emissiveIntensity])}),s.type==="spin"?r.tick=d=>{a.rotation[o]=u[o]+d*l}:s.type==="bob"?r.tick=d=>{a.position[o]=h[o]+Math.sin(d*l*2*Math.PI)*c}:s.type==="pulse"?r.tick=d=>{let g=.55+.45*Math.sin(d*l*2*Math.PI);for(let[b,m]of f)b.emissiveIntensity=m*g}:s.type==="blink"&&(r.tick=d=>{let g=d*l%1<.5;for(let[b,m]of f)b.emissiveIntensity=g?m:m*.08})}return r}var ys=new Map,AM=3;function Vm(i){if(!i||typeof Image>"u")return Promise.resolve(null);let e=i.src||i.id+"|"+String(i.img).length+String(i.img).slice(-40),t=ys.get(e);if(t)return ys.delete(e),ys.set(e,t),t;t=(i.img?Promise.resolve(i.img):new Promise((n,s)=>{let r=document.createElement("script");r.src=i.src,r.async=!0,r.onload=()=>{let a=window.LFFloorPics||{},o=a[i.id];delete a[i.id],r.remove(),o?n(o):s(new Error(i.src+" has no picture"))},r.onerror=()=>{r.remove(),s(new Error("could not load "+i.src))},document.head.appendChild(r)})).then(n=>new Promise((s,r)=>{let a=new Image;a.onload=()=>s(a),a.onerror=()=>r(new Error(i.id+": not a picture")),a.src=n})).catch(n=>(console.warn("[arena] floor:",String(n&&n.message||n)),ys.delete(e),null)),ys.set(e,t);for(let n of ys.keys()){if(ys.size<=AM)break;ys.delete(n)}return t}var Wm=new Map,gf=new Map;function xf(i){return gf.has(i)||gf.set(i,new Promise(e=>{if(typeof Image>"u")return e(null);let t=new Image;t.onload=()=>{Wm.set(i,t),e(t)},t.onerror=()=>e(null),t.src=i})),gf.get(i)}function vf(i){if(typeof Image>"u")return null;let e=Wm.get(i),t=new An(e||document.createElement("canvas"));return t.colorSpace=We,e||xf(i).then(n=>{n&&(t.image=n,t.needsUpdate=!0)}),t}var pa=Math.PI/180,qm={blending:xi,blendEquation:En,blendSrc:Qt,blendDst:Qt,blendSrcAlpha:Zr,blendDstAlpha:Qt},zn=i=>new De().setStyle(i||"#ffffff",We),Jm=i=>{let e=zn(i);return[e.r,e.g,e.b]};function wf(i){let e=i>>>0||1;return()=>(e=e*16807%2147483647)/2147483647}var jc=i=>{let e=2166136261;for(let t=0;t<i.length;t++)e=Math.imul(e^i.charCodeAt(t),16777619);return e>>>0},Ai=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,t};function es(i,e,t){let n=zn(i),s=zn(e);return"#"+n.lerp(s,t).getHexString(We)}var yf=new Map;function Ms(i,e,t={}){if(yf.has(i))return yf.get(i);let n=e(),s=new An(n);return s.colorSpace=t.data?en:We,s.wrapS=s.wrapT=t.clamp?qt:Kn,s.minFilter=t.clamp?wt:Rn,s.magFilter=wt,s.generateMipmaps=!t.clamp,s.anisotropy=8,yf.set(i,s),s}function EM(i,e,t,n){let s=i.getImageData(0,0,e,e),r=s.data,a=wf(n);for(let o=0;o<r.length;o+=4){let l=(a()-.5)*255*t;r[o]+=l,r[o+1]+=l,r[o+2]+=l}i.putImageData(s,0,0)}function Ss(i,e,t,n,s){let r=e/t.rep,a=n==="h",o=wf(s),l=(d,g)=>a?`rgb(${g*255|0},${g*255|0},${g*255|0})`:d;i.fillStyle=l(t.base,.8),i.fillRect(0,0,e,e);let c=(d,g,b,m)=>{i.fillStyle=l(t.seam,.25);for(let p=0;p<=t.rep+.01;p+=d)i.fillRect(p*r-g*r/2,0,g*r,e),i.fillRect(0,p*r-g*r/2,e,g*r);if(!a&&m){i.fillStyle="rgba(255,255,255,.55)";for(let p=0;p<=t.rep+.01;p+=d)i.fillRect(p*r+g*r/2,0,.5*r,e),i.fillRect(0,p*r+g*r/2,e,.5*r)}},h=(d,g)=>{for(let b=0;b<=t.rep+.01;b+=d)for(let m=0;m<=t.rep+.01;m+=d)i.fillStyle=l(t.bolt||t.seam,.55),i.beginPath(),i.arc(b*r,m*r,g*r,0,7),i.fill(),i.fillStyle=l("#f4f6f8",.95),i.beginPath(),i.arc(b*r-.3*r,m*r-.3*r,g*.45*r,0,7),i.fill()},u=(d,g,b,m,p)=>{let v=t.rep/d,_=[];for(let x=0;x<d;x++)for(let M=0;M<d;M++){let w=7+(o()*3|0),y=[];for(let T=0;T<w;T++)y.push(v*b*(.8+o()*.28));_.push({cx:(M+.5+(o()-.5)*g)*v,cy:(x+.5+(o()-.5)*g)*v,k:w,rr:y,a0:o()*6.3,v:o()})}for(let x of _)for(let M of[-t.rep,0,t.rep])for(let w of[-t.rep,0,t.rep]){let y=x.cx+M,T=x.cy+w;if(!(y<-v||y>t.rep+v||T<-v||T>t.rep+v)){i.beginPath();for(let F=0;F<x.k;F++){let C=x.a0+F/x.k*Math.PI*2;i.lineTo((y+Math.cos(C)*x.rr[F])*r,(T+Math.sin(C)*x.rr[F])*r)}i.closePath(),i.fillStyle=m(x),i.fill(),p&&(i.strokeStyle=p,i.lineWidth=1.3*r,i.stroke())}}},f=n==="e";if(t.gen==="rock")i.fillStyle=f?"#fff":l(t.joint,.2),i.fillRect(0,0,e,e),u(5,.7,.56,d=>f?"#000":l(es(t.base,t.tint,d.v),.78+d.v*.18));else if(t.gen==="lava"){if(f?(i.fillStyle="#9a9a9a",i.fillRect(0,0,e,e)):(i.fillStyle=l(t.joint,.15),i.fillRect(0,0,e,e)),!a)for(let d=0;d<90;d++){let g=o()*e,b=o()*e,m=(3+o()*9)*r,p=i.createRadialGradient(g,b,0,g,b,m);p.addColorStop(0,f?"rgba(255,255,255,.9)":t.seam),p.addColorStop(1,f?"rgba(255,255,255,0)":"rgba(255,192,77,0)"),i.fillStyle=p,i.fillRect(g-m,b-m,m*2,m*2)}u(4,.6,.47,d=>f?"#000":l(es(t.base,t.tint,d.v),.85),f?"rgba(90,90,90,.9)":a?null:"rgba(255,110,30,.45)")}else if(t.gen==="concrete"){let d=t.rep/2;for(let g=0;g<2;g++)for(let b=0;b<2;b++)i.fillStyle=l(es(t.base,t.tint,o()),.8+o()*.04),i.fillRect(g*d*r,b*d*r,d*r,d*r);if(!a)for(let g=0;g<6;g++){let b=o()*e,m=o()*e,p=(8+o()*22)*r,v=i.createRadialGradient(b,m,0,b,m,p);v.addColorStop(0,`rgba(60,58,52,${.05+o()*.06})`),v.addColorStop(1,"rgba(60,58,52,0)"),i.fillStyle=v,i.fillRect(b-p,m-p,p*2,p*2)}i.fillStyle=l(t.joint,.4),i.fillRect(d*r-.5*r,0,r,e),i.fillRect(0,d*r-.5*r,e,r),c(t.rep,1.4,t.seam,!1)}else if(t.gen==="marble"){let d=t.rep/2;for(let g=0;g<2;g++)for(let b=0;b<2;b++)i.fillStyle=l(es(t.base,t.tint,o()),.86),i.fillRect(g*d*r,b*d*r,d*r,d*r);if(!a)for(let g=0;g<9;g++){let b=o()*t.rep,m=o()*t.rep,p=o()*6.3,v=30+o()*60,_=b+Math.cos(p)*v,x=m+Math.sin(p)*v,M=[b+(o()-.5)*30,m+(o()-.5)*30],w=.25+o()*.7;for(let y of[-t.rep,0,t.rep])for(let T of[-t.rep,0,t.rep])i.strokeStyle=t.vein||t.seam,i.globalAlpha=.12+o()*.2,i.lineWidth=w*r,i.beginPath(),i.moveTo((b+y)*r,(m+T)*r),i.quadraticCurveTo((M[0]+y)*r,(M[1]+T)*r,(_+y)*r,(x+T)*r),i.stroke();i.globalAlpha=1}i.fillStyle=l(t.joint,.5),i.fillRect(d*r-.3*r,0,.6*r,e),i.fillRect(0,d*r-.3*r,e,.6*r),c(t.rep,.8,t.seam,!1)}else if(t.gen==="parquet"){let b=Math.round(t.rep/10);for(let m=0;m<b;m++){let p=(o()*4|0)*10;for(let v=-40;v<t.rep+40;v+=40){let _=v+p,x=o();for(let M of[0,_+40>t.rep?-t.rep:0]){if(M===0&&_>=t.rep)continue;let w=(_+M)*r,y=m*10*r,T=40*r,F=10*r;if(i.fillStyle=l(es(t.base,t.tint,x),.8+x*.06),i.fillRect(w,y,T,F),!a)for(let C=0;C<4;C++)i.fillStyle=`rgba(40,22,10,${.06+o()*.08})`,i.fillRect(w,y+(1+o()*8)*r,T,(.3+o()*.5)*r);i.fillStyle=l(t.joint,.3),i.fillRect(w-.35*r,y,.7*r,F)}}i.fillStyle=l(t.joint,.3),i.fillRect(0,m*10*r-.35*r,e,.7*r)}}else if(t.gen==="wainscot"){let d=e*.6;if(i.fillStyle=l(t.base,.7),i.fillRect(0,0,e,d),!a){i.fillStyle="rgba(255,225,170,.09)";for(let b=0,m=7*r;m<d;b++,m+=14*r)for(let p=0;p<e;p+=16*r){let v=p+(b%2?8*r:0),_=3.2*r;i.beginPath(),i.moveTo(v,m-_*1.4),i.lineTo(v+_,m),i.lineTo(v,m+_*1.4),i.lineTo(v-_,m),i.closePath(),i.fill()}}i.fillStyle=l(t.tint,.85),i.fillRect(0,d,e,e-d);let g=e/2;for(let b=0;b<2;b++)i.strokeStyle=l(t.seam,.4),i.lineWidth=2.2*r,i.strokeRect(b*g+g*.1,d+(e-d)*.16,g*.8,(e-d)*.58);i.fillStyle=l(t.trim||"#d4ac5c",1),i.fillRect(0,d-2.2*r,e,3.2*r),i.fillStyle=l(t.seam,.3),i.fillRect(0,e-6*r,e,6*r)}else if(t.gen==="tiles"){let d=t.rep/2;for(let g=0;g<2;g++)for(let b=0;b<2;b++)i.fillStyle=l(es(t.base,t.tint,o()*.8),.82+o()*.04),i.fillRect(g*d*r,b*d*r,d*r,d*r);if(!a)for(let g=0;g<14;g++){i.strokeStyle=`rgba(90,100,115,${.03+o()*.05})`,i.lineWidth=(.3+o()*.6)*r,i.beginPath();let b=o()*e,m=o()*e,p=o()*6.3,v=(4+o()*18)*r;i.moveTo(b,m),i.lineTo(b+Math.cos(p)*v,m+Math.sin(p)*v),i.stroke()}i.fillStyle=l(t.joint,.55),i.fillRect(d*r-.4*r,0,.8*r,e),i.fillRect(0,d*r-.4*r,e,.8*r),c(t.rep,1.6,t.seam,!0),h(t.rep,2.5)}else if(t.gen==="tread"){for(let g=0;g<t.rep;g+=10)for(let b=0;b<t.rep;b+=10){let m=(b+g)/10%2?.6:-.6;i.save(),i.translate((b+10/2)*r,(g+10/2)*r),i.rotate(m),i.fillStyle=l(t.joint,.45),i.beginPath(),i.ellipse(.5*r,.6*r,4.2*r,1.1*r,0,0,7),i.fill(),i.fillStyle=l(es(t.base,"#ffffff",.35),1),i.beginPath(),i.ellipse(0,0,4.2*r,1.1*r,0,0,7),i.fill(),i.restore()}c(t.rep,1.8,t.seam,!0),h(t.rep/2,1.8)}else if(t.gen==="hex"){let b=t.rep/7,m=t.rep/4,p=m/3,v=(_,x)=>{i.beginPath();for(let M=0;M<6;M++){let w=Math.PI/6+M*Math.PI/3;i.lineTo((_+Math.cos(w)*p*.94*(b/(Math.sqrt(3)*p)))*r,(x+Math.sin(w)*p*.94)*r)}i.closePath()};i.fillStyle=l(t.joint,.35),i.fillRect(0,0,e,e);for(let _=-1;_<=8;_++)for(let x=-1;x<=7;x++){let M=x*b+(_%2?b/2:0),w=_*m/2*1;v(M,w),i.fillStyle=l(es(t.base,t.tint,o()*.9),.85),i.fill()}}else if(t.gen==="panels"){for(let d=0;d<3;d++){let g=o()*(t.rep-30),b=o()*(t.rep-20);i.strokeStyle=l(t.joint,.55),i.lineWidth=.8*r,i.strokeRect(g*r,b*r,(14+o()*16)*r,(10+o()*10)*r)}i.fillStyle=l(es(t.base,t.tint,.5),.8),i.fillRect(t.rep/2*r,0,t.rep/2*r,t.rep/2*r),i.fillRect(0,t.rep/2*r,t.rep/2*r,t.rep/2*r),i.fillStyle=l(t.joint,.5),i.fillRect(t.rep/2*r-.4*r,0,.8*r,e),i.fillRect(0,t.rep/2*r-.4*r,e,.8*r),c(t.rep,1.8,t.seam,!0)}else if(t.gen==="wall"){i.fillStyle=l(t.seam,.3);for(let d=0;d<=t.rep;d+=t.rep/2)i.fillRect(d*r-.7*r,0,1.4*r,e);i.fillRect(0,e*.62,e,1.2*r)}n==="col"&&t.grain&&EM(i,e,t.grain,s+7)}function RM(i,e=2.2){let t=i.width,n=i.getContext("2d"),s=n.getImageData(0,0,t,t).data,r=n.createImageData(t,t),a=r.data,o=(c,h)=>s[((h+t)%t*t+(c+t)%t)*4]/255;for(let c=0;c<t;c++)for(let h=0;h<t;h++){let u=o(h+1,c-1)+2*o(h+1,c)+o(h+1,c+1)-(o(h-1,c-1)+2*o(h-1,c)+o(h-1,c+1)),f=o(h-1,c+1)+2*o(h,c+1)+o(h+1,c+1)-(o(h-1,c-1)+2*o(h,c-1)+o(h+1,c-1)),d=-u*e,g=f*e,b=1,m=Math.hypot(d,g,b);d/=m,g/=m,b/=m;let p=(c*t+h)*4;a[p]=(d*.5+.5)*255,a[p+1]=(g*.5+.5)*255,a[p+2]=(b*.5+.5)*255,a[p+3]=255}let l=Ai(t,t);return l.getContext("2d").putImageData(r,0,0),l}function Xm(i,e){let t=i.tex,n=e.tex,s="floor|"+JSON.stringify(t)+"|"+n,r=jc(s),a=Ms(s,()=>{let c=Ai(n,n);return Ss(c.getContext("2d"),n,t,"col",r),c}),o=e.normals?Ms(s+"|n",()=>{let c=Math.min(512,n),h=Ai(c,c);return Ss(h.getContext("2d"),c,t,"h",r),RM(h)},{data:!0}):null,l=i.glow?Ms(s+"|e",()=>{let c=Math.min(512,n),h=Ai(c,c);return Ss(h.getContext("2d"),c,t,"e",r),h}):null;return{map:a,normal:o,glow:l}}function CM(i){return i?Ms("mask|"+i,()=>{let n=Ai(128,256),s=n.getContext("2d");s.fillStyle="#000",s.fillRect(0,0,128,256),s.filter="blur(2.5px)",s.fillStyle="#fff";for(let[r,a]of[[.04,.36],[.53,.3]])for(let o=0;o<3;o++)for(let l=0;l<2;l++){let h=a/3,u=.02+l*(.21+.035),f=r+o*h,d=.42;s.beginPath(),s.moveTo((u+(f-r)*d)*128,f*256),s.lineTo((u+.21+(f-r)*d)*128,f*256),s.lineTo((u+.21+(f+h*.86-r)*d)*128,(f+h*.86)*256),s.lineTo((u+(f+h*.86-r)*d)*128,(f+h*.86)*256),s.closePath(),s.fill()}return n},{data:!0,clamp:!0}):null}function PM(i,e,t){let s=Ai(512,512),r=s.getContext("2d"),a=wf(t);r.fillStyle=e,r.strokeStyle=e,r.lineCap="round",r.lineJoin="round",r.shadowColor=e,r.shadowBlur=10;let o=(l,c,h)=>{for(let u=0;u<h;u++){let f=l+(a()-.5)*120,d=20+a()*70;r.lineWidth=5+a()*6,r.beginPath(),r.moveTo(f,c),r.lineTo(f,c+d),r.stroke(),r.beginPath(),r.arc(f,c+d,r.lineWidth*.7,0,7),r.fill()}};if(i==="splat"){r.beginPath();for(let l=0;l<=26;l++){let c=l/26*Math.PI*2,h=95+(l%2?40:0)*a()+a()*30;r.lineTo(256+Math.cos(c)*h,256+Math.sin(c)*h)}r.closePath(),r.fill();for(let l=0;l<22;l++){let c=a()*6.3,h=150+a()*90,u=4+a()*16;r.beginPath(),r.arc(256+Math.cos(c)*h,256+Math.sin(c)*h,u,0,7),r.fill()}for(let l=0;l<6;l++){let c=a()*6.3;r.lineWidth=8+a()*10,r.beginPath(),r.moveTo(256+Math.cos(c)*110,256+Math.sin(c)*110),r.lineTo(256+Math.cos(c)*(170+a()*60),256+Math.sin(c)*(170+a()*60)),r.stroke()}}else if(i==="crown")r.lineWidth=26,r.beginPath(),r.moveTo(90,330),r.lineTo(70,150),r.lineTo(180,240),r.lineTo(256,110),r.lineTo(332,240),r.lineTo(442,150),r.lineTo(422,330),r.closePath(),r.stroke(),r.lineWidth=22,r.beginPath(),r.moveTo(100,380),r.lineTo(412,380),r.stroke(),o(256,392,4);else if(i==="slashes"){for(let l=0;l<3;l++)r.lineWidth=l===2?22:42,r.beginPath(),r.moveTo(60+l*70,440),r.lineTo(300+l*70,90),r.stroke();o(160,440,3)}else if(i==="arrow")r.beginPath(),r.moveTo(256,50),r.lineTo(440,250),r.lineTo(330,250),r.lineTo(330,460),r.lineTo(182,460),r.lineTo(182,250),r.lineTo(72,250),r.closePath(),r.fill();else if(i==="hazard")r.shadowBlur=0,r.fillStyle="#141a24",r.beginPath(),r.moveTo(256,30),r.lineTo(490,450),r.lineTo(22,450),r.closePath(),r.fill(),r.fillStyle=e,r.beginPath(),r.moveTo(256,92),r.lineTo(436,418),r.lineTo(76,418),r.closePath(),r.fill(),r.fillStyle="#141a24",r.fillRect(236,180,40,150),r.beginPath(),r.arc(256,372,24,0,7),r.fill();else if(i==="trefoil"){r.shadowBlur=0,r.fillStyle="#141a24",r.beginPath(),r.arc(256,256,240,0,7),r.fill(),r.fillStyle=e,r.beginPath(),r.arc(256,256,220,0,7),r.fill(),r.fillStyle="#141a24",r.beginPath(),r.arc(256,256,34,0,7),r.fill();for(let l=0;l<3;l++){let c=-Math.PI/2+l*Math.PI*2/3;r.beginPath(),r.moveTo(256+Math.cos(c-.52)*60,256+Math.sin(c-.52)*60),r.arc(256,256,190,c-.52,c+.52),r.arc(256,256,60,c+.52,c-.52,!0),r.fill()}}r.globalCompositeOperation="destination-out",r.shadowBlur=0;for(let l=0;l<900;l++)r.fillStyle=`rgba(0,0,0,${.15+a()*.5})`,r.fillRect(a()*512,a()*512,1+a()*3,1+a()*3);return s}function IM(i){let t=Math.round(i.w*8),n=Math.round(i.h*8),s=Ai(t,n),r=s.getContext("2d");r.fillStyle=i.bg||"#141a24",r.fillRect(0,0,t,n);let a=(o,l=900)=>`${l} ${o}px 'Drip', 'Knewave', 'Barlow Condensed', 'Arial Narrow', system-ui, sans-serif`;if(r.textAlign="center",r.textBaseline="middle",i.art==="logo")r.strokeStyle="rgba(255,255,255,.18)",r.lineWidth=6,r.strokeRect(10,10,t-20,n-20),r.font=a(n*.56),r.lineWidth=n*.08,r.strokeStyle="#ffffff",r.fillStyle=i.col,r.strokeText("BAD CHEMISTRY",t/2,n*.54),r.fillText("BAD CHEMISTRY",t/2,n*.54);else if(i.art==="neon"){r.font=a(n*.62),r.shadowColor=i.col,r.shadowBlur=n*.18,r.fillStyle="#ffffff";for(let o=0;o<3;o++)r.fillText(i.text,t/2,n*.54);r.shadowBlur=0,r.strokeStyle=i.col,r.lineWidth=6,r.strokeRect(14,14,t-28,n-28)}else r.font=a(n*.6),r.fillStyle=i.col,r.fillText(i.text||i.name||"",t/2,n*.54);return s}function _f(i,e,t,n,s,r){let a=new vt,o=[[i,t],[e,t],[e,n],[i,n]];return a.setAttribute("position",new et(new Float32Array(o.flatMap(([l,c])=>[l,s,c])),3)),a.setAttribute("normal",new et(new Float32Array([0,1,0,0,1,0,0,1,0,0,1,0]),3)),a.setAttribute("uv",new et(new Float32Array(o.flatMap(([l,c])=>r(l,c))),2)),a.setIndex([0,3,1,1,3,2]),a}function da(i,e,t,n,s,r,a){let o=new ge(new Tt(e-i,r-s,n-t),a);return o.position.set((i+e)/2,(s+r)/2,(t+n)/2),o}var LM=new ze,jm=new Ct,DM=new R,FM=new R,NM=new cn;function _s(i,e,t){let n=new Gi(i,e,Math.max(1,t.length));return t.forEach((s,r)=>{jm.setFromEuler(NM.set(0,-(s[6]||0)*pa,0)),n.setMatrixAt(r,LM.compose(DM.set(s[0],s[2],s[1]),jm,FM.set(s[3],s[4],s[5])))}),n.count=t.length,n.instanceMatrix.needsUpdate=!0,n.computeBoundingSphere(),n}var UM=`attribute vec3 color; attribute float size; varying vec3 vC; uniform float uHalf;
void main() { vec4 mv = modelViewMatrix * vec4(position, 1.0); vC = color; gl_Position = projectionMatrix * mv; gl_PointSize = size * projectionMatrix[1][1] * uHalf / max(1.0, -mv.z); }`,OM=`varying vec3 vC; uniform float uK;
void main() { vec2 d = gl_PointCoord * 2.0 - 1.0; float r = dot(d, d); if (r > 1.0) discard; float a = exp(-r * 4.2) * (1.0 - r); gl_FragColor = vec4(vC * a * uK, 0.0); }`,Ti=2,kM="varying vec2 vF; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vF = w.xz; gl_Position = projectionMatrix * viewMatrix * w; }",BM=`uniform sampler2D uL; uniform vec4 uR; uniform vec4 uB; varying vec2 vF;
void main() { vec3 e = texture2D(uL, (vF - uR.xy) / uR.zw).rgb;
  vec2 o = max(uB.xy - vF, vF - uB.zw); float inside = 1.0 - smoothstep(-6.0, 0.0, max(o.x, o.y));
  gl_FragColor = vec4(e * mix(1.0, 0.35, inside), 0.0); }`;function zM(i,e,t){let n=Math.ceil(t.w/Ti),s=Math.ceil(t.h/Ti),r=new Float32Array(n*s*3);for(let[c,h,,u,f]of i){let d=Jm(u),g=Math.max(0,Math.floor((c-f-t.x)/Ti)),b=Math.min(n-1,Math.ceil((c+f-t.x)/Ti)),m=Math.max(0,Math.floor((h-f-t.y)/Ti)),p=Math.min(s-1,Math.ceil((h+f-t.y)/Ti));for(let v=m;v<=p;v++)for(let _=g;_<=b;_++){let x=(t.x+(_+.5)*Ti-c)/f,M=(t.y+(v+.5)*Ti-h)/f,w=x*x+M*M;if(w>=1)continue;let y=(1-w)*(1-w)*e,T=(v*n+_)*3;r[T]+=d[0]*y,r[T+1]+=d[1]*y,r[T+2]+=d[2]*y}}let a=new Uint16Array(n*s*4),o=Br.toHalfFloat(1);for(let c=0;c<n*s;c++){for(let h=0;h<3;h++)a[c*4+h]=Br.toHalfFloat(1-Math.exp(-r[c*3+h]));a[c*4+3]=o}let l=new si(a,n,s,Nn,Cn);return l.colorSpace=en,l.minFilter=l.magFilter=wt,l.wrapS=l.wrapT=qt,l.generateMipmaps=!1,l.needsUpdate=!0,{tex:l,size:[n*Ti,s*Ti]}}function Km(i,e){let t=[],n=[],s=[];i.forEach(([a,o,l,c],h)=>{t.push(a,e,l,o,e,l,o,e,c,a,e,c),n.push(0,1,0,0,1,0,0,1,0,0,1,0),s.push(h*4,h*4+3,h*4+1,h*4+1,h*4+3,h*4+2)});let r=new vt;return r.setAttribute("position",new et(new Float32Array(t),3)),r.setAttribute("normal",new et(new Float32Array(n),3)),r.setIndex(s),r}var Mf=.6,GM=i=>{i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
{ float pl = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722)); diffuseColor.rgb = mix(vec3(pl), diffuseColor.rgb, ${(1/df).toFixed(4)}); }`)};function Ym(i={}){let e=new ut;e.name="room";let t=new ut;t.name="room:bake";let n=new ut;n.name="room:live",e.add(t,n);let s=i.lit||(P=>P),r=new Map,a=null,o=null,l=null,c=400,h=800,u=null,f=[],d=[],g=null,b=null,m=null,p=[],v=0,_=[],x=P=>(_.push(P),P),M=()=>(typeof i.env=="function"?i.env():i.env)||null,w=(P,V={})=>s(x(new ct(Object.assign({color:zn(P.col||P.base||"#cccccc"),roughness:P.rough==null?.6:P.rough,metalness:P.metal==null?.1:P.metal},P.env!=null&&M()?{envMap:M(),envMapIntensity:P.env}:{},V)))),y=(P,V,X=!0)=>(V.castShadow=X&&u.shadows,V.receiveShadow=!0,P.add(V),V),T=(P,V)=>x(new Ft({color:zn(P).multiplyScalar(V),toneMapped:!1}));function F(){for(let P of[t,n])for(;P.children.length;)P.remove(P.children[0]);for(let P of _.splice(0))P.dispose&&P.dispose();f=[],d=[],b=m=o=null}function C(){let P=l.floor,V=P.env==null?.38:P.env,X,le;if(P.layout&&a){let ke=o=x(new An(a)),$e=i.fit(h);ke.colorSpace=We,ke.minFilter=Rn,ke.magFilter=wt,ke.anisotropy=8,X=w({base:"#ffffff",rough:P.rough,metal:P.metal,env:V},{map:ke,color:new De(Mf,Mf,Mf),onBeforeCompile:GM}),le=(dt,B)=>[$e.u[0]+($e.u[1]-$e.u[0])*dt/c,1-($e.v[0]+($e.v[1]-$e.v[0])*B/h)]}else{let{map:ke,normal:$e}=Xm(P,u),dt=P.tex.rep;X=w({base:"#ffffff",rough:P.rough,metal:P.metal,env:V},{map:ke,normalMap:$e}),$e&&X.normalScale.set(.9,.9),le=(B,fe)=>[B/dt,-(fe-h/2)/dt]}let ve=new ge(x(_f(0,c,0,h,0,le)),X);ve.receiveShadow=!0,ve.name="floor",t.add(ve);let oe=l.markings;if(!oe.ends&&!oe.center&&!(oe.drains||[]).length)return;let _e=2,Ee=Math.round(c*_e),me=Math.round(h*_e),Ge=Ai(Ee,me),ee=Ge.getContext("2d");ee.scale(_e,_e);let we=12;for(let[ke,$e]of[[0,!0],[h-we,!1]])if(oe.ends==="hazard"){ee.save(),ee.beginPath(),ee.rect(0,ke,c,we),ee.clip(),ee.fillStyle="#20262e",ee.fillRect(0,ke,c,we),ee.fillStyle=oe.endCol;for(let dt=-24;dt<c+24;dt+=16)ee.beginPath(),ee.moveTo(dt,ke+we),ee.lineTo(dt+8,ke+we),ee.lineTo(dt+17,ke),ee.lineTo(dt+9,ke),ee.closePath(),ee.fill();ee.restore(),ee.fillStyle="rgba(255,255,255,.25)",ee.fillRect(0,$e?ke+we-.6:ke,c,.6)}else oe.ends==="line"&&(ee.fillStyle=oe.endCol,ee.fillRect(0,$e?ke+we-2:ke,c,2));if(oe.center){let ke=h/2;if(ee.save(),ee.shadowColor=oe.centerCol,ee.shadowBlur=5,ee.fillStyle=oe.centerCol,oe.center==="dashed")for(let $e=4;$e<c-4;$e+=20)ee.fillRect($e,ke-.9,13,1.8);else ee.fillRect(0,ke-.9,c,1.8);ee.restore(),ee.fillStyle="rgba(60,70,84,.35)";for(let $e of[2,c-6])ee.fillRect($e,ke-2.5,4,5)}for(let[ke,$e]of oe.drains||[]){let dt=ke*c,B=$e*h,fe=13;ee.fillStyle="#3d4550",ee.beginPath(),ee.arc(dt,B,fe,0,7),ee.fill(),ee.fillStyle="#9aa4ae",ee.beginPath(),ee.arc(dt,B,fe-1.6,0,7),ee.fill(),ee.fillStyle="#2b323b";for(let Se=-3;Se<=3;Se++){let Fe=Math.sqrt(Math.max(0,(fe-3.5)**2-(Se*2.6)**2));ee.fillRect(dt-Fe,B+Se*2.6-.8,Fe*2,1.6)}}let Re=new An(Ge);Re.colorSpace=We,Re.anisotropy=8,x(Re);let tt=w({base:"#ffffff",rough:P.rough,metal:P.metal*.5,env:P.env==null?.38:P.env},{map:Re,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),st=new ge(x(_f(0,c,0,h,.05,(ke,$e)=>[ke/c,1-$e/h])),tt);st.receiveShadow=!0,st.renderOrder=1,st.name="markings",t.add(st)}function N(P,V){let X=P.art||{},le=P.size,ve;if(X.art==="image"?ve=X.img?vf(X.img):null:ve=Ms("decal|"+P.decal,()=>PM(X.art,X.col,jc(P.decal)),{clamp:!0}),!ve)return null;let[oe,_e,Ee]=re(P),me=P.on==="wall",Ge=x(new dn(le,le)),ee=new ge(Ge,w({base:"#ffffff",rough:.7,metal:0},{map:ve,transparent:!0,opacity:P.opacity,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2-V*.01,polygonOffsetUnits:-2}));return me?(ee.position.set(oe,Ee||60,_e+.3),ee.rotation.set(0,-(P.yaw||0)*pa,-P.rot*pa)):(ee.position.set(oe,.08+V*.002,_e),ee.rotation.set(-Math.PI/2,0,-P.rot*pa)),ee.receiveShadow=!0,ee.renderOrder=2,ee.name="decal:"+P.decal,ee}let U=[];function K(){let P=l.curb,V=H().curb,X=w({col:P.top,rough:P.rough,metal:P.metal}),le=w(P),ve=[le,le,X,le,le,le],oe=[[-V.side,0,-V.far,h+V.near,0,V.h],[c,c+V.side,-V.far,h+V.near,0,V.h],[0,c,-V.far,0,0,V.h],[0,c,h,h+V.near,0,V.hNear]];for(let _e of oe){let Ee=da(..._e,ve);Ee.name="curb",y(n,Ee)}}function D(){let P=l.railing,V=H().curb,X=l.lighting,le=X.accent||P.accent,ve=P.strip,oe=[],_e=[],Ee=[],me=[],Ge=[],ee=[],we=P.h,Re=V.h,tt=-V.side+4,st=c+V.side-4,ke=-V.far+4,$e=h+V.near-4,dt=Math.max(2,Math.round((h+V.far+V.near)/P.spacing)),B=($e-ke)/dt;for(let pe=1;pe<dt;pe++){let Ae=ke+pe*B;oe.push([tt,Ae,Re+(we+3)/2,4.5,we+3,4.5],[st,Ae,Re+(we+3)/2,4.5,we+3,4.5])}let fe=4;for(let pe=1;pe<fe;pe++){let Ae=c*pe/fe;oe.push([Ae,ke,Re+(we+3)/2,4.5,we+3,4.5]),oe.push([Ae,$e,V.hNear+(we*.7+3)/2,4.5,we*.7+3,4.5])}for(let[pe,Ae,E,S]of[[tt,ke,Re,we+8],[st,ke,Re,we+8],[tt,$e,V.hNear,we*.7+8],[st,$e,V.hNear,we*.7+8]])_e.push([pe,Ae,E+S/2,9,S,9]);let Se=[ke,...Array.from({length:dt-1},(pe,Ae)=>ke+(Ae+1)*B),$e],Fe=[tt,...Array.from({length:fe-1},(pe,Ae)=>c*(Ae+1)/fe),st],de=(pe,Ae)=>[(pe+Ae)/2,Math.abs(Ae-pe)];for(let pe=0;pe<Se.length-1;pe++){let[Ae,E]=de(Se[pe],Se[pe+1]);for(let S of[tt,st])Ee.push([S,Ae,Re+1+(we-2)/2,1.2,we-2,E-4.5]),me.push([S,Ae,Re+we*.5,1.4,1.4,E],[S,Ae,Re+we,2.2,2.2,E]);for(let S of[-V.side+9.5,c+V.side-9.5])Ge.push([S,Ae,V.h+.4,2.2,.8,Math.min(26,E*.45)]),U.push([S,Ae,V.h+1,le,36,20])}for(let pe=0;pe<Fe.length-1;pe++){let[Ae,E]=de(Fe[pe],Fe[pe+1]);Ee.push([Ae,ke,Re+1+(we-2)/2,E-4.5,we-2,1.2]),me.push([Ae,ke,Re+we*.5,E,1.4,1.4],[Ae,ke,Re+we,E,2.2,2.2]),Ee.push([Ae,$e,V.hNear+1+(we*.7-2)/2,E-4.5,we*.7-2,1.2]),me.push([Ae,$e,V.hNear+we*.35,E,1.4,1.4],[Ae,$e,V.hNear+we*.7,E,2.2,2.2]),ee.push([Ae,-V.far+9,V.h+.4,E*.55,.8,2.2],[Ae,h+V.near-9,V.hNear+.4,E*.55,.8,2.2]),U.push([Ae,-V.far+9,V.h+1,ve,40,18],[Ae,h+V.near-9,V.hNear+1,ve,40,18])}for(let[pe,Ae,,,E]of _e)U.push([pe+(pe<c/2?5:-5),Ae+(Ae<h/2?5:-5),(Ae<h/2?Re:V.hNear)+E*.72,le,30,26]);let Ve=x(new Tt(1,1,1));if(P.style!=="none"){let pe=w({col:P.post,rough:.35,metal:P.style==="bars"?.3:.7});y(n,_s(Ve,pe,oe)).name="rail:posts",y(n,_s(Ve,pe,_e)).name="rail:corners";let Ae=_e.map(([E,S,J,,ue])=>[E+(E<c/2?4.6:-4.6),S+(S<h/2?4.6:-4.6),J+ue*.22,1.2,ue*.3,1.2]);if(y(n,_s(Ve,T(le,1.6*Math.max(.6,X.glow)),Ae),!1).name="rail:corner-lamps",P.style==="glass"){let E=x(new ct({color:zn(P.glass),roughness:.05,metalness:0,transparent:!0,opacity:P.glassA,depthWrite:!1,side:kt})),S=_s(Ve,E,Ee);S.renderOrder=3,S.name="rail:glass",n.add(S);let J=Ee.map(ue=>[ue[0],ue[1],ue[2]+ue[4]/2+.9,Math.max(ue[3],1.8),1.8,Math.max(ue[5],1.8)]);y(n,_s(Ve,pe,J)).name="rail:caps"}else P.style==="bars"&&(y(n,_s(Ve,pe,me)).name="rail:bars")}y(n,_s(Ve,T(le,1.5*Math.max(.6,X.glow)),Ge),!1).name="curb:lamps",y(n,_s(Ve,T(ve,1.4*Math.max(.6,X.glow)),ee),!1).name="curb:strips"}function z(){let P=l.deck,{map:V,normal:X,glow:le}=Xm(P,u),ve=P.tex.rep,oe=H().curb,_e=H().wallY-10,Ee=h+320,me=-420,Ge=c+420,ee=w({base:"#ffffff",rough:P.rough,metal:P.metal,env:P.env==null?.38:P.env},le?{map:V,normalMap:X,emissive:zn(P.glow.col),emissiveMap:le,emissiveIntensity:P.glow.k}:{map:V,normalMap:X});le&&d.push(Re=>{ee.emissiveIntensity=P.glow.k*(.84+.16*Math.sin(Re*1.3))});let we=(Re,tt)=>[Re/ve,-tt/ve];for(let[Re,tt,st,ke]of[[me,-oe.side,_e,Ee],[c+oe.side,Ge,_e,Ee],[-oe.side,c+oe.side,_e,-oe.far],[-oe.side,c+oe.side,h+oe.near,Ee]]){let $e=new ge(x(_f(Re,tt,st,ke,0,we)),ee);$e.receiveShadow=!0,$e.name="deck",n.add($e)}le&&(ee.userData.breathes=!0)}function $(){let P=l.walls;if(!P.col)return;let V=H().wallY,X=H().benchY,le=H().benchZ,ve=P.gen||"wall",oe={gen:ve,rep:160,base:P.col,tint:P.tint||P.col,joint:P.seam,seam:P.seam,trim:P.trim,grain:.03},_e="wall|"+JSON.stringify(oe)+u.tex,Ee=Ms(_e,()=>{let ee=Math.min(512,u.tex),we=Ai(ee,ee);return Ss(we.getContext("2d"),ee,oe,"col",3),we}),me=w({base:"#ffffff",rough:ve==="rock"?.92:.75,metal:.05},{map:Ee});P.lit&&(me.emissive=zn(P.seam),me.emissiveIntensity=1.3,me.emissiveMap=Ms(_e+"|e",()=>{let ee=Math.min(512,u.tex),we=Ai(ee,ee);return Ss(we.getContext("2d"),ee,oe,"e",3),we}));let Ge=new ge(x(new dn(c+840,P.h)),me);if(Ge.position.set(c/2,P.h/2,V),Ge.receiveShadow=!0,Ge.name="wall",Ee.repeat.set((c+840)/160,ve==="wainscot"?1:P.h/160),me.emissiveMap&&me.emissiveMap.repeat.copy(Ee.repeat),n.add(Ge),P.trim){let ee=P.glow||P.id==="dark-panels"?T(P.trim,1.3*Math.max(.6,l.lighting.glow)):w({col:P.trim,rough:.4,metal:.6});y(n,da(-420,c+420,V,V+3,0,8,ee),!1).name="wall:trim",P.trimTop!==!1&&P.h>125&&(y(n,da(-420,c+420,V,V+2,118,121,ee),!1).name="wall:trim")}y(n,da(-90,c+90,X-24,X+22,0,le-3,w({col:P.bench,rough:.6,metal:.05}))).name="bench",y(n,da(-94,c+94,X-27,X+25,le-3,le,w({col:P.benchTop,rough:.35,metal:.4}))).name="bench:top"}async function Y(P){p=[];let V=l.props.slice(0,u.maxProps);await Promise.all([...new Set(V.map(X=>X.asset))].map(async X=>{let le=V.find(_e=>_e.asset===X).meta,ve=X+"|"+JSON.stringify(le)+"|"+u.tex;if(r.has(ve))return;let oe=P&&P[X]&&P[X].glb;if(!oe){p.push(`${X}: no model data in the asset pack`);return}try{r.set(ve,await Gm(le,oe,{tex:u.tex,shadows:u.shadows,lit:s}))}catch(_e){p.push(String(_e&&_e.message||_e))}}))}function W(){let P=0;l.props.slice(0,u.maxProps).forEach((V,X)=>{let le=r.get(V.asset+"|"+JSON.stringify(V.meta)+"|"+u.tex);if(!le)return;let ve=u.anim&&V.anim!==!1&&!!V.meta.anim&&P<H().animated,oe=Hm(le,{anim:ve});oe.tick&&(P++,d.push(oe.tick),oe.obj.userData.moves=!0);let[_e,Ee,me]=re(V),Ge=V.scale||1;oe.obj.position.set(_e,me,Ee),oe.obj.rotation.set(0,-(V.yaw||0)*pa,0),oe.obj.scale.setScalar(Ge),oe.obj.traverse(ee=>{ee.isMesh&&(ee.castShadow=u.shadows)}),oe.obj.name="prop:"+V.asset,oe.obj.userData.prop=X,n.add(oe.obj),f.push({kind:"prop",i:X,id:V.id,obj:oe.obj,size:le.size.map(ee=>ee*Ge)})})}function O(){l.banners.forEach((P,V)=>{let X=P.art||{},le=P.scale||1,ve=(X.w||100)*le,oe=(X.h||30)*le,_e=X.art==="image"?X.img?vf(X.img):null:Ms("banner|"+P.banner,()=>IM(Object.assign({name:P.banner},X)),{clamp:!0});if(!_e)return;let[Ee,me,Ge]=re(P),ee=new ut,we=X.art==="neon",Re=new ge(x(new dn(ve,oe)),w({base:"#ffffff",rough:.55,metal:0},we?{map:_e,emissive:zn("#ffffff"),emissiveMap:_e,emissiveIntensity:.9*Math.max(.7,l.lighting.glow)}:{map:_e}));if(Re.position.z=.8,ee.add(Re),P.slot&&P.slot.startsWith("rail"))Re.material.side=kt;else{let tt=da(-ve/2-2,ve/2+2,-.8,.4,-oe/2-2,oe/2+2,w({col:"#2a313b",rough:.4,metal:.6}));tt.position.set(0,0,0),tt.rotation.set(0,0,0),ee.add(tt),tt.castShadow=u.shadows}ee.position.set(Ee,Ge,me),ee.rotation.y=-(P.yaw||0)*pa,ee.name="banner:"+P.banner,n.add(ee),f.push({kind:"banner",i:V,id:P.id,obj:ee})})}function q(){l.decals.forEach((P,V)=>{let X=N(P,V);if(!X)return;let[le,ve]=re(P);(P.on==="floor"&&le>-4&&le<c+4&&ve>-4&&ve<h+4?t:n).add(X),f.push({kind:"decal",i:V,id:P.id,obj:X})})}function L(){let P=l.lighting;if(u.glows&&U.length){let V=x(new vt),X=[],le=[],ve=[];for(let[oe,_e,Ee,me,,Ge]of U){X.push(oe,Ee,_e);let ee=Jm(me);le.push(ee[0],ee[1],ee[2]),ve.push(Ge)}V.setAttribute("position",new et(new Float32Array(X),3)),V.setAttribute("color",new et(new Float32Array(le),3)),V.setAttribute("size",new et(new Float32Array(ve),1)),b=new qs(V,x(new Nt(Object.assign({uniforms:{uHalf:{value:500},uK:{value:P.glow}},vertexShader:UM,fragmentShader:OM,transparent:!0,depthWrite:!1},qm)))),b.frustumCulled=!1,b.renderOrder=6,b.name="glows",n.add(b)}if(u.pools&&P.pools>0&&U.length){let V=H().curb,X=-V.side-120,le=c+V.side+120,ve=H().wallY,oe=h+V.near+120,_e=zM(U,P.pools,{x:X,y:ve,w:le-X,h:oe-ve});x(_e.tex);let Ee={uL:{value:_e.tex},uR:{value:new ht(X,ve,_e.size[0],_e.size[1])},uB:{value:new ht(0,0,c,h)}},me=x(new Nt(Object.assign({uniforms:Ee,vertexShader:kM,fragmentShader:BM,transparent:!0,depthWrite:!1},qm))),Ge=new ge(x(Km([[0,c,0,h]],.2)),me);Ge.frustumCulled=!1,Ge.renderOrder=4,Ge.name="pools:field",t.add(Ge),m=new ge(x(Km([[X,0,ve,oe],[c,le,ve,oe],[0,c,ve,0],[0,c,h,oe]],.2)),me),m.frustumCulled=!1,m.renderOrder=4,m.name="pools",n.add(m)}}let H=()=>typeof i.world=="function"?i.world():i.world,re=P=>{let V=P.at||[0,0,0],X=P.from||"far";return[V[0],X==="near"?h+V[1]:X==="mid"?h/2+V[1]:V[1],V[2]||0]};function j(){F(),U.length=0,v++,C(),K(),D(),z(),$(),bf(n,{keep:x,drop:P=>P.geometry.dispose()});for(let P of n.children)P.material&&P.material.userData&&P.material.userData.breathes&&(P.userData.moves=!0);q(),O(),W(),L(),g=ie()}function ie(){let P={calls:0,tris:0,bakeCalls:0,props:0,decals:0,banners:0,lamps:U.length,animated:d.length},V=(X,le)=>X.traverse(ve=>{if(!(ve.isMesh||ve.isPoints)||!ve.visible)return;let oe=ve.geometry,_e=(oe.index?oe.index.count:oe.attributes.position.count)/(ve.isPoints?1:3),Ee=ve.isInstancedMesh?ve.count:1,me=Array.isArray(ve.material)?Math.max(1,oe.groups.length):1;le==="live"?(P.calls+=me,P.tris+=(ve.isPoints?0:_e*Ee)|0):P.bakeCalls+=me});V(n,"live"),V(t,"bake");for(let X of f)P[X.kind+"s"]++;return P}return{group:e,bake:t,live:n,get spec(){return l},get H(){return h},get made(){return f},get errors(){return p},get version(){return v},async set(P,V={}){let X=P.floor.layout?await Vm(P.floor.layout):null;return l=P,a=X,c=V.W||400,h=V.H||h,u=V.quality||u||{shadows:!0,glows:!0,anim:!0,tex:1024,maxProps:14,pools:!0,normals:!0},await Promise.all([Y(V.assets||{}),...[...P.decals,...P.banners].map(le=>le.art&&le.art.art==="image"&&le.art.img).filter(Boolean).map(xf)]),j(),g},resize(P){return l&&Math.abs(P-h)>.01&&(h=P,j()),g},rebuild(){return l&&j(),g},update(P,V,X){for(let le of d)le(P,V);b&&X&&(b.material.uniforms.uHalf.value=X)},stats(){return g},get painted(){return a?[a.naturalWidth,a.naturalHeight]:null},rest(){o&&o.dispose()},lamps:()=>U.slice(),dispose(){F(),r.clear()},at:re}}function ws(i,e,t){let{hemi:n,sun:s,scene:r,renderer:a,LIT:o}=i;if(!e)return n.color.setHex(t.hemi.sky,We),n.groundColor.setHex(t.hemi.ground,We),n.intensity=t.hemi.k,s.color.setHex(t.sun.col,We),s.intensity=t.sun.k,r.environmentIntensity=t.env,a.toneMappingExposure=t.exposure,{sun:t.sun.k,hemi:t.hemi.k};if(n.color.copy(zn(e.hemi.sky)),n.groundColor.copy(zn(e.hemi.ground)),n.intensity=e.hemi.k,e.tint&&n.color.lerp(zn(e.tint),.3),s.color.copy(zn(e.key.col)),s.intensity=e.key.k,r.environmentIntensity=e.env,a.toneMappingExposure=e.exposure,o){let l=e.sun&&CM(e.sun.mask);l?(o.mask.value=l,o.k.value=e.sun.k):(ws.dark||(ws.dark=new si(new Uint8Array([0,0,0,255]),1,1),ws.dark.needsUpdate=!0),o.mask.value=ws.dark,o.k.value=0)}return{sun:e.key.k,hemi:e.hemi.k}}var Sf=Math.PI/180,ai=(i,e,t)=>Math.max(e,Math.min(t,i)),HM=i=>1-Math.pow(1-i,3);function Zm(i){let e={open:!1,host:null,cv:null,home:null,W:400,H:800,spec:null,mode:"orbit",bcam:null,on:{},things:null,lamp:[-200,300,650],raf:0,last:0,t:0,frames:0,dpr:1,inset:[0,0],fly:null,frameMs:[]},t=new Yt(40,1,2,9e3),n={tx:200,tz:400,th:0,ph:.9,d:1400,vth:0,vph:0},s={ph:[.06,1.36],d:[160,3600]};function r(){let L=t.aspect||.5,H=Math.tan(t.fov*Sf/2),re=H*L;return ai(290/Math.max(.05,Math.min(re,H*1.25)),600,2600)}function a(){let L={tx:e.W/2,tz:e.H*.47,th:0,ph:.84,d:r()};if(!e.host)return L;let H=Object.assign({},n),[re,j]=K(),ie=new R,P=e.inset[0]*e.dpr+6*e.dpr,V=j-e.inset[1]*e.dpr-6*e.dpr,X=[[e.W/2,e.H+40,0],[e.W/2,-175,40],[-30,e.H,0],[e.W+30,e.H,0]],le=Math.min(L.d,900);for(let ve=0;ve<60&&(Object.assign(n,L,{d:le}),o(),!X.every(([_e,Ee,me])=>{ie.set(_e,me,Ee).project(t);let Ge=(ie.x+1)/2*re,ee=(1-ie.y)/2*j;return ie.z<1&&ee>P&&ee<V&&Ge>-.01*re&&Ge<1.01*re}));ve++)le*=1.04;return Object.assign(n,H),o(),Object.assign(L,{d:ai(le,s.d[0],s.d[1])})}function o(){let L=Math.sin(n.ph),H=Math.cos(n.ph);t.position.set(n.tx+n.d*L*Math.sin(n.th),n.d*H,n.tz+n.d*L*Math.cos(n.th)),t.up.set(0,1,0),t.lookAt(n.tx,0,n.tz),t.near=Math.max(2,n.d*.03),t.far=n.d*5+4e3;let[re,j]=K(),ie=Math.round((e.inset[1]-e.inset[0])/2)*e.dpr;t.aspect=re/j,ie?t.setViewOffset(re,j+2*Math.abs(ie),0,ie>0?2*ie:0,re,j):t.clearViewOffset(),t.updateProjectionMatrix(),t.updateMatrixWorld(!0)}function l(L){if(e.mode==="battle"&&e.bcam&&!e.fly){qc(L,e.bcam);return}o(),L.matrixWorld.copy(t.matrixWorld),L.matrixWorldInverse.copy(t.matrixWorldInverse),L.projectionMatrix.copy(t.projectionMatrix),L.projectionMatrixInverse.copy(t.projectionMatrixInverse)}function c(L){let H=L.deg*Sf,re=L.eye,j=re.z/Math.cos(H);return{tx:re.x,tz:re.y-j*Math.sin(H),th:0,ph:H,d:j}}function h(L,H,re){e.fly={from:{tx:n.tx,tz:n.tz,th:n.th,ph:n.ph,d:n.d},to:L,t0:performance.now(),ms:Math.max(1,H),then:re},n.vth=n.vph=0;let j=((L.th-n.th)%(2*Math.PI)+3*Math.PI)%(2*Math.PI)-Math.PI;e.fly.to=Object.assign({},L,{th:n.th+j})}function u(L){if(e.fly){let H=e.fly,re=ai((performance.now()-H.t0)/H.ms,0,1),j=HM(re);for(let ie of["tx","tz","th","ph","d"])n[ie]=H.from[ie]+(H.to[ie]-H.from[ie])*j;re>=1&&(e.fly=null,H.then&&H.then());return}if(!e.drag&&Math.abs(n.vth)+Math.abs(n.vph)>1e-4){n.th+=n.vth*L,n.ph=ai(n.ph+n.vph*L,s.ph[0],s.ph[1]);let H=Math.exp(-L*4.2);n.vth*=H,n.vph*=H}}function f(){n.ph=ai(n.ph,s.ph[0],s.ph[1]),n.d=ai(n.d,s.d[0],s.d[1]),n.tx=ai(n.tx,-260,e.W+260),n.tz=ai(n.tz,-260,e.H+280)}let d=new Map,g=null,b=L=>{let H=e.host.getBoundingClientRect();return{x:L.clientX-H.left,y:L.clientY-H.top}};function m(){let[L,H]=[...d.values()];return{mid:{x:(L.x+H.x)/2,y:(L.y+H.y)/2},dist:Math.hypot(L.x-H.x,L.y-H.y)}}function p(L){if(!e.open||L.button>0&&L.pointerType==="mouse"&&L.button!==2)return;let H=b(L);d.set(L.pointerId,H);try{e.host.setPointerCapture(L.pointerId)}catch{}e.fly&&e.mode==="orbit"&&(e.fly=null),d.size===1?(g={kind:L.button===2||L.shiftKey?"pan":"orbit",start:H,last:H,t:performance.now(),moved:!1},n.vth=n.vph=0,e.drag=!0):d.size===2&&(g=Object.assign({kind:"pinch",moved:!0},m()))}function v(L){if(!d.has(L.pointerId)||!g)return;let H=b(L);if(d.set(L.pointerId,H),g.kind==="pinch"&&d.size>=2){if(e.mode!=="orbit")return;let X=m();X.dist>1&&g.dist>1&&(n.d=ai(n.d*g.dist/X.dist,s.d[0],s.d[1])),x(X.mid.x-g.mid.x,X.mid.y-g.mid.y),g.mid=X.mid,g.dist=X.dist,f();return}let re=H.x-g.last.x,j=H.y-g.last.y,ie=Math.max(1,performance.now()-g.t)/1e3;if(!g.moved&&Math.hypot(H.x-g.start.x,H.y-g.start.y)>7&&(g.moved=!0),g.last=H,g.t=performance.now(),!g.moved||e.mode!=="orbit")return;if(g.kind==="pan"){x(re,j),f();return}let P=e.host.clientHeight||600,V=2*Math.PI/P;n.th-=re*V*.9,n.ph=ai(n.ph-j*V*.7,s.ph[0],s.ph[1]),n.vth=-re*V*.9/ie*.55,n.vph=-j*V*.7/ie*.55}function _(L){if(!d.has(L.pointerId))return;d.delete(L.pointerId);try{e.host.releasePointerCapture(L.pointerId)}catch{}if(g&&g.kind==="pinch"){if(d.size===1){let[re]=[...d.values()];g={kind:"orbit",start:re,last:re,t:performance.now(),moved:!0}}else d.size||(g=null,e.drag=!1);return}let H=g;g=null,e.drag=!1,H&&performance.now()-H.t>90&&(n.vth=n.vph=0)}function x(L,H){let re=e.host.clientHeight||600,j=2*n.d*Math.tan(t.fov*Sf/2)/re,ie=Math.cos(n.th),P=-Math.sin(n.th),V=-Math.sin(n.th),X=-Math.cos(n.th),le=1/Math.max(.35,Math.cos(n.ph));n.tx-=(ie*L-V*H*le)*j,n.tz-=(P*L-X*H*le)*j}function M(L){!e.open||e.mode!=="orbit"||(L.preventDefault(),e.fly=null,n.d=ai(n.d*Math.exp(L.deltaY*(L.ctrlKey?.01:.0012)),s.d[0],s.d[1]))}let w=L=>L.preventDefault(),y=new R,T=new R;function F(L,H,re=0){if(!e.open||!e.cv)return null;let j=i.eye,ie=e.host.getBoundingClientRect(),P=e.cv.getBoundingClientRect(),V=(L+ie.left-P.left)/P.width*2-1,X=-((H+ie.top-P.top)/P.height*2-1);if(y.setFromMatrixPosition(j.matrixWorld),T.set(V,X,.5).applyMatrix4(j.projectionMatrixInverse).applyMatrix4(j.matrixWorld).sub(y).normalize(),Math.abs(T.y)<1e-5)return null;let le=(re-y.y)/T.y;return le<=0?null:{x:y.x+T.x*le,y:y.z+T.z*le,z:re}}function C(L,H,re=0){let j=new R(L,re,H).project(i.eye),ie=e.host.getBoundingClientRect(),P=e.cv.getBoundingClientRect();return{x:(j.x+1)/2*P.width+P.left-ie.left,y:(1-j.y)/2*P.height+P.top-ie.top,front:j.z<1}}let N=new Map;function U(L,H,re=160){let j=L+"|"+H+"|"+re;if(N.has(j))return N.get(j);let ie=window.LFArenaKit;if(!ie)return null;let P=L==="floor"?ie.CATALOG.floors[H]:L==="deck"?ie.CATALOG.decks[H]:L==="walls"?ie.CATALOG.walls[H]:null;if(!P||L==="walls"&&!P.col)return null;if(P.thumb)return N.set(j,P.thumb),P.thumb;let V=document.createElement("canvas");V.width=V.height=re;let X=V.getContext("2d");L==="walls"?Ss(X,re,{gen:P.gen||"wall",rep:160,base:P.col,tint:P.tint||P.col,joint:P.seam,seam:P.seam,grain:.03},"col",3):Ss(X,re,Object.assign({},P.tex,{rep:P.tex.rep*.75}),"col",jc(H));let le=V.toDataURL("image/png");return N.set(j,le),le}function K(){let L=Math.max(16,Math.round((e.cv&&e.cv.clientWidth||e.host.clientWidth||360)*e.dpr)),H=Math.max(16,Math.round((e.cv&&e.cv.clientHeight||e.host.clientHeight||640)*e.dpr));return[L,H]}function D(){let L=performance.now(),H=[];try{H=e.things?e.things()||[]:[]}catch{H=[]}i.draw({lab:!0,aim:l,px:K(),floor:{x:0,y:0,w:e.W,h:e.H},things:H,light:{lamp:typeof e.lamp=="function"?e.lamp():e.lamp,board:[e.W,e.H]},fx:null}),e.frames++,e.frameMs.push(performance.now()-L),e.frameMs.length>120&&e.frameMs.shift()}function z(L){if(!e.open)return;e.raf=requestAnimationFrame(z);let H=e.last?Math.min(.05,(L-e.last)/1e3):0;e.last=L,e.t+=H,u(H),f(),D()}async function $(L,H={}){e.open&&W();let re=i.R();if(!re)throw new Error("the 3D arena has not started");return e.host=L,e.cv=re.domElement,e.home={parent:e.cv.parentNode,next:e.cv.nextSibling,style:e.cv.getAttribute("style")},e.W=H.W||400,e.H=H.H||800,e.things=H.things||null,e.on=H.on||{},e.lamp=H.lamp||e.lamp,e.dpr=Math.min(2,Math.max(1,H.dpr||window.devicePixelRatio||1)),e.mode="orbit",e.bcam=null,e.fly=null,e.frames=0,e.frameMs=[],L.appendChild(e.cv),e.cv.removeAttribute("style"),e.floorVis=[i.floor().visible,i.shade().visible],i.floor().visible=!1,i.shade().visible=!1,e.open=!0,L.addEventListener("pointerdown",p),L.addEventListener("pointermove",v),L.addEventListener("pointerup",_),L.addEventListener("pointercancel",_),L.addEventListener("wheel",M,{passive:!1}),L.addEventListener("contextmenu",w),H.spec&&await Y(H.spec),Object.assign(n,a(),H.from||{}),e.last=0,e.raf=requestAnimationFrame(z),D(),q()}async function Y(L){e.spec=L;let H=await i.set(L,{W:e.W,H:e.H}),re=i.room();return re&&e.open&&(re.bake.visible=!0),H}function W(){if(!e.open)return;e.open=!1,cancelAnimationFrame(e.raf),e.raf=0;let L=e.host;L.removeEventListener("pointerdown",p),L.removeEventListener("pointermove",v),L.removeEventListener("pointerup",_),L.removeEventListener("pointercancel",_),L.removeEventListener("wheel",M),L.removeEventListener("contextmenu",w),d.clear(),g=null,e.drag=!1,i.floor().visible=e.floorVis?e.floorVis[0]:!0,i.shade().visible=e.floorVis?e.floorVis[1]:!0;let H=i.room();H&&(H.bake.visible=!1),e.home&&e.home.parent&&(e.home.parent.insertBefore(e.cv,e.home.next&&e.home.next.parentNode===e.home.parent?e.home.next:null),e.home.style!=null&&e.cv.setAttribute("style",e.home.style)),e.host=null}function O(L,H){if(L==="battle"&&H){e.bcam=H;let re=c(H),j=e.mode;e.mode="battle",j==="orbit"&&(e.back={tx:n.tx,tz:n.tz,th:n.th,ph:n.ph,d:n.d},h(re,650,()=>{e.on.view&&e.on.view("battle")}))}else e.mode==="battle"&&(Object.assign(n,c(e.bcam)),h(e.back||a(),650,()=>{e.on.view&&e.on.view("orbit")})),e.mode="orbit";return e.mode}function q(){let L=e.frameMs.length?e.frameMs.reduce((H,re)=>H+re,0)/e.frameMs.length:0;return{open:e.open,view:e.mode,flying:!!e.fly,frames:e.frames,ms:+L.toFixed(2),cam:{tx:+n.tx.toFixed(1),tz:+n.tz.toFixed(1),th:+n.th.toFixed(3),ph:+n.ph.toFixed(3),d:+n.d.toFixed(1)},px:e.cv?[e.cv.width,e.cv.height]:null}}return{open:$,close:W,set:Y,view:O,info:q,thumb:U,floorAt:F,project:C,draw:D,home(L=600){e.mode="orbit",h(a(),L)},firstView:()=>a(),fly(L,H=600){h(Object.assign({},n,L),H)},inset(L,H){e.inset=[L||0,H||0]},isOpen:()=>e.open,get orbit(){return Object.assign({},n)},set orbit(L){Object.assign(n,L),f()},get mode(){return e.mode}}}var Bf=new ze().set(1,0,0,0,0,0,1,0,0,-1,0,0,0,0,0,1),VM=Bf.clone().invert(),Lo={value:0},Ue=null,Lf=null,$c=null,ur=!1,pt=new pi,rn=new Js;rn.matrixAutoUpdate=!1;rn.matrixWorldAutoUpdate=!1;var Ci={},Vn=new Map,oi=null,ss=null,zt=null,nt=null,Pn=null,ya=null,_a=null,Tf=!1,Do={},fr=null,m0=null,Ke=null,Wn=!1,Df=null,Af=0;function Co(i,e){if(e&&e.image===i&&e.w===i.width&&e.h===i.height)return e.needsUpdate=!0,e;e&&e.dispose();let t=new An(i);return t.colorSpace=We,t.minFilter=wt,t.magFilter=wt,t.generateMipmaps=!1,t.wrapS=t.wrapT=qt,t.anisotropy=Ue.capabilities.getMaxAnisotropy(),t.w=i.width,t.h=i.height,t}function WM(){ss=new ge(new dn(1,1),new Ft({colorWrite:!1,depthWrite:!0})),ss.rotation.x=-Math.PI/2,ss.renderOrder=-2,zt=new ge(new dn(1,1),new eo({color:1845809,opacity:.3,depthWrite:!1})),zt.rotation.x=-Math.PI/2,zt.position.y=.05,zt.receiveShadow=!0,zt.renderOrder=-1,zt.material.polygonOffset=!0,zt.material.polygonOffsetFactor=-1,zt.material.polygonOffsetUnits=-1,zt.material.onBeforeCompile=i=>{Object.assign(i.uniforms,{uLfMask:Ot.mask,uLfLamp:Ot.lamp,uLfBoard:Ot.board,uLfK:Ot.k}),i.vertexShader=`varying vec3 vLfW;
`+i.vertexShader.replace("#include <worldpos_vertex>","#include <worldpos_vertex>"+ff),i.fragmentShader=uf+i.fragmentShader.replace("opacity * ( 1.0 - getShadowMask() )","opacity * (0.8 + 1.1 * uLfK * lfSun(vLfW.xz)) * ( 1.0 - getShadowMask() )")},zt.material.customProgramCacheKey=()=>"shade|sunlit",pt.add(ss,zt,Kw()),Pn=new Xr(15923199,9076856,.72),ya=Pn.color.clone(),pt.add(Pn),oi=new ji(16756838,0,150,0),pt.add(oi),nt=new Xi(16774890,2.3,0,1,0,0),_a=nt.color.clone(),nt.castShadow=!0,nt.shadow.mapSize.set(2048,2048),nt.shadow.camera.near=100,nt.shadow.camera.far=3e3,nt.shadow.bias=-4e-4,nt.shadow.normalBias=.6,nt.shadow.radius=2.5,pt.add(nt,nt.target),Ot.mask.value=new si(new Uint8Array([0,0,0,255]),1,1),Ot.mask.value.needsUpdate=!0,Lf=new sa(Ue).fromScene(new Uc,.04).texture,pt.environment=Lf,pt.environmentIntensity=.85,fr=ym(Ue,pt,rn,Ot.lamp,Lo),Gw(),Ke=Ym({lit:i=>qw(Wc(i)),env:()=>pt.environment,fit:i=>LFArenaKit.layoutFit(i),world:()=>Object.assign({animated:window.LFArenaKit?LFArenaKit.BUDGET.animated:8},window.LFArenaKit&&LFArenaKit.WORLD)}),Ke.group.visible=!1,Ke.bake.visible=!1,pt.add(Ke.group)}var g0=Zm({R:()=>Ue,scene:pt,eye:rn,room:()=>Ke,draw:i=>U0(i),set:(i,e)=>F0(i,e),floor:()=>ss,shade:()=>zt,sunTarget:()=>nt&&nt.target});function b0(i){let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t.buffer}async function qM(i,e){try{Ue=new Ic({canvas:i,alpha:!0,antialias:!0,premultipliedAlpha:!0,powerPreference:"high-performance"}),Ue.setPixelRatio(1),Ue.outputColorSpace=We,Ue.toneMapping=lo,Ue.toneMappingExposure=1.1,Ue.shadowMap.enabled=!0,Ue.shadowMap.type=Zs,Ue.setClearColor(0,0),WM(),Do={crawler:e.crawlerRig};let t=new sr;await Promise.all(Object.entries(e).filter(([n,s])=>typeof s=="string").map(([n,s])=>t.parseAsync(b0(s),"").then(r=>{Ci[n]=x0(n,r.scene)}))),ur=!0,(!navigator.webdriver||/[?&]a3\b/.test(location.search))&&setTimeout(tw,200)}catch(t){throw $c=t,ur=!1,t}}async function XM(i,e){if(Ci[i])return!0;if(!Ue)return!1;let t=await new sr().parseAsync(b0(e),"");return Ci[i]||(Ci[i]=x0(i,t.scene),ur&&Gf(i)),!0}function x0(i,e){let t=null,n=[];e.updateMatrixWorld(!0);let s=new Zt().setFromObject(e),r=s.getSize(new R);e.traverse(a=>{if(a.isMesh&&!a.isSkinnedMesh){let o=a.geometry.attributes.position,l=new R;for(let c=0;c<o.count;c++)l.fromBufferAttribute(o,c).applyMatrix4(a.matrixWorld),(!t||l.y>t.y)&&(t=l.clone())}}),e.traverse(a=>{if(!a.isMesh)return;a.castShadow=!0,a.receiveShadow=!0,a.frustumCulled=!1;let o=a.material;i==="bear"?(o.transparent=!0,o.opacity=.9,o.side=vn,o.roughness=.14,o.depthWrite=!0,o.onBeforeCompile=l=>{l.uniforms.uSeam=o.userData.seam=o.userData.seam||{value:new De(0,0,0)},l.vertexShader=`attribute float _em;
varying float vEm;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vEm = _em;`),l.fragmentShader=`uniform vec3 uSeam;
varying float vEm;
`+l.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
float rim = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.0);
totalEmissiveRadiance += uSeam * vEm * (0.25 + 0.75 * rim);`).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
float rimA = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition))), 2.0), a0 = diffuseColor.a;
diffuseColor.a = mix(min(1.0, a0 / 0.9), a0 * (0.86 + 0.14 * rimA), vEm);`)},o.customProgramCacheKey=()=>"jelly"):a.geometry.attributes._em&&(o.side=kt,o.onBeforeCompile=l=>{l.uniforms.uSeam=o.userData.seam=o.userData.seam||{value:new De(0,0,0)},l.vertexShader=`attribute float _em;
varying float vEm;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vEm = _em;`),l.fragmentShader=`uniform vec3 uSeam;
varying float vEm;
`+l.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += uSeam * vEm;`)},o.customProgramCacheKey=()=>"seam"),l0[i]&&(a.material=l0[i](a.material)),o0[i]&&n.push(a)});for(let a of n)a.add(Dw(a.geometry,o0[i]));return i==="cannon"&&JM(e),i==="bomb"&&ZM(e),i==="egg"&&QM(e),i==="ridge"&&Nm(e),{root:e,size:[r.x,r.y,r.z],top:t}}var ns=["plinthL","plinthR","deck","hoseL","hoseR","pillar","turret","coil","sleeve","muzzle"],jM={coil:"turret",sleeve:"coil",muzzle:"sleeve"};function KM(i,e,t){return e<3.6?i<0?0:1:Math.abs(i)>8.8&&e<21?i<0?3:4:e<7.5?2:e>11&&t<-2.8?t<-25.5?9:t<-16?8:7:e<12.5?5:6}function JM(i){let e=null;if(i.traverse(f=>{f.isMesh&&!e&&(e=f)}),!e)return;let t=e.geometry,n=t.attributes.position,s=t.index,r=s?s.count:n.count,a=f=>s?s.getX(f):f,o=ns.map(()=>[]),l=ns.map(()=>[1e9,1e9,1e9]),c=ns.map(()=>[-1e9,-1e9,-1e9]);for(let f=0;f+2<r;f+=3){let d=[a(f),a(f+1),a(f+2)],g=[0,1,2].map(m=>d.reduce((p,v)=>p+n.getComponent(v,m),0)/3),b=KM(g[0],g[1],g[2]);o[b].push(...d);for(let m of d)for(let p=0;p<3;p++){let v=n.getComponent(m,p);v<l[b][p]&&(l[b][p]=v),v>c[b][p]&&(c[b][p]=v)}}let h=new ut;h.name="cannon:build",h.visible=!1,h.position.copy(e.position),h.quaternion.copy(e.quaternion),h.scale.copy(e.scale),e.parent.add(h),e.name="cannon:whole";let u=ns.map((f,d)=>{let g=new vt;for(let[v,_]of Object.entries(t.attributes))g.setAttribute(v,_);g.setIndex(o[d]);let b=o[d].length?[0,1,2].map(v=>(l[d][v]+c[d][v])/2):[0,0,0],m=new ge(g,e.material);m.name="cannon:part",m.position.set(-b[0],-b[1],-b[2]),m.castShadow=m.receiveShadow=!0,m.frustumCulled=!1;let p=new Mt;return p.name="cannon:"+f,p.userData.mid=b,p.add(m),p});ns.forEach((f,d)=>{let g=ns.indexOf(jM[f]),b=u[d],m=b.userData.mid,p=g>=0?u[g].userData.mid:[0,0,0];b.userData.rest=[m[0]-p[0],m[1]-p[1],m[2]-p[2]],(g>=0?u[g]:h).add(b)})}function YM(i,e){let t=i.cannon;if(!t){let s=r=>{let a=null;return i.root.traverse(o=>{o.name===r&&!a&&(a=o)}),a};t=i.cannon={whole:s("cannon:whole"),build:s("cannon:build"),parts:ns.map(r=>s("cannon:"+r))}}if(!t.whole||!t.build)return;let n=Array.isArray(e.build);t.whole.visible=!n,t.build.visible=n,n&&t.parts.forEach((s,r)=>{if(!s)return;let a=e.build[r]||[],o=s.userData.rest;s.position.set(o[0]+(a[0]||0),o[1]+(a[1]||0),o[2]+(a[2]||0)),s.rotation.set(0,-(a[3]||0),0),s.children[0].userData.lk=a[4]==null?1:a[4]})}var $m=9;function ZM(i){let e=[];i.traverse(r=>{r.isMesh&&e.push(r)}),i.updateMatrixWorld(!0);let t=new Zt().setFromObject(i),n=t.getCenter(new R),s=[];for(let r=0;r<$m;r++){let a=1-2*(r+.5)/$m,o=Math.sqrt(1-a*a),l=r*2.39996+.6*Math.sin(r*12.9898);s.push(new R(Math.cos(l)*o,a,Math.sin(l)*o).normalize())}for(let r of e){let a=r.geometry,o=a.attributes.position,l=a.index,c=l?l.count:o.count,h=M=>l?l.getX(M):M,u=r.worldToLocal(n.clone()),f=new R,d=new R,g=new R,b=0;for(let M=0;M<o.count;M++)b=Math.max(b,f.fromBufferAttribute(o,M).distanceTo(u));let m=s.map(()=>[]),p=s.map(()=>new R);for(let M=0;M+2<c;M+=3){let w=[h(M),h(M+1),h(M+2)];d.set(0,0,0);for(let F of w)d.add(f.fromBufferAttribute(o,F));d.divideScalar(3),g.copy(d).sub(u).normalize();let y=0,T=-2;s.forEach((F,C)=>{let N=F.dot(g);N>T&&(T=N,y=C)}),m[y].push(...w),p[y].add(d)}let v=r.material,_=v.clone();_.side=kt,_.onBeforeCompile=v.onBeforeCompile,_.customProgramCacheKey=v.customProgramCacheKey;let x=new ut;x.name="bomb:burst",x.visible=!1,x.position.copy(r.position),x.quaternion.copy(r.quaternion),x.scale.copy(r.scale),r.parent.add(x),s.forEach((M,w)=>{if(!m[w].length)return;let y=new vt;for(let[U,K]of Object.entries(a.attributes))y.setAttribute(U,K);y.setIndex(m[w]);let T=p[w].divideScalar(m[w].length/3),F=new ge(y,_);F.name="bomb:piece",F.position.set(-T.x,-T.y,-T.z),F.castShadow=F.receiveShadow=!0,F.frustumCulled=!1;let C=new Mt;C.name="bomb:bit",C.position.copy(T),C.add(F);let N=new R(M.z,.6,-M.x).normalize();C.userData={mid:[T.x,T.y,T.z],way:[M.x,M.y,M.z],rad:b,axis:[N.x,N.y,N.z],spin:2.2+1.6*(w*.618%1)},x.add(C)})}}var $M=.065;function QM(i){let e=null,t=null;if(i.traverse(W=>{W.isMesh&&(W.geometry.attributes._shard?e=W:t=W)}),!e)return;let n=e.geometry,s=n.attributes.position,r=n.attributes.normal,a=n.attributes.uv,o=n.attributes._shard,l=n.index,c=s.count,h=0;for(let W=0;W<c;W++)h=Math.max(h,Math.round(o.getX(W))+1);let u=[],f=[],d=[],g=[],b=new R,m=new R,p=(W,O,q,L)=>(u.push(W.x,W.y,W.z),f.push(O.x,O.y,O.z),d.push(q[0],q[1]),g.push(L),g.length-1);for(let W=0;W<c;W++)p(b.fromBufferAttribute(s,W),m.fromBufferAttribute(r,W),[a.getX(W),a.getY(W)],0);for(let W=0;W<c;W++)m.fromBufferAttribute(r,W),p(b.fromBufferAttribute(s,W).addScaledVector(m,-$M),m.negate(),[a.getX(W),a.getY(W)],1);let v=new Map,_=[];for(let W=0;W<c;W++){let O=[o.getX(W),s.getX(W).toFixed(4),s.getY(W).toFixed(4),s.getZ(W).toFixed(4)].join();v.has(O)||v.set(O,W),_.push(v.get(O))}let x=Array.from({length:h},()=>[]),M=new Map;for(let W=0;W<l.count;W+=3){let O=[l.getX(W),l.getX(W+1),l.getX(W+2)],q=Math.round(o.getX(O[0]));x[q].push(...O);for(let L=0;L<3;L++){let H=_[O[L]],re=_[O[(L+1)%3]],j=Math.min(H,re)+":"+Math.max(H,re);M.has(j)?M.set(j,null):M.set(j,[O[L],O[(L+1)%3],q])}}let w=[].concat(...x),y=new R,T=new R,F=new R;for(let W of x)for(let O=0,q=W.length;O<q;O+=3)W.push(W[O]+c,W[O+2]+c,W[O+1]+c);for(let W of M.values()){if(!W)continue;let[O,q,L]=W;y.fromArray(u,O*3),T.fromArray(u,q*3),F.fromArray(u,(O+c)*3),m.copy(F).sub(y).cross(b.copy(T).sub(y)).normalize();let H=[O,q,q+c,O+c].map(re=>p(b.fromArray(u,re*3),m,[d[re*2],d[re*2+1]],.5));x[L].push(H[0],H[2],H[1],H[0],H[3],H[2])}let C={position:new et(new Float32Array(u),3),normal:new et(new Float32Array(f),3),uv:new et(new Float32Array(d),2),_in:new et(new Float32Array(g),1)},N=W=>{let O=new vt;for(let[q,L]of Object.entries(C))O.setAttribute(q,L);return O.setIndex(W),O},U=(W,O,q)=>{let L=new ge(N(q),e.material);return L.name=O,L.castShadow=L.receiveShadow=!0,L.frustumCulled=!1,W.add(L),L},K=new Mt,D=new ut;K.name="egg:body",D.name="egg:bits",D.visible=!1,U(K,"egg:whole",w),K.add(D),x.forEach((W,O)=>{let q=new R;for(let ie=0;ie<W.length;ie++)q.add(b.fromArray(u,W[ie]*3));q.divideScalar(W.length);let L=new Mt,H=q.clone().normalize();L.name="egg:bit",L.position.copy(q),U(L,"egg:piece",W).position.copy(q).negate();let re=ie=>{let P=new Ct().setFromUnitVectors(H,hr.set(0,ie,0)),V=0;for(let X of W)V=Math.min(V,b.fromArray(u,X*3).sub(q).applyQuaternion(P).y);return-V},j=0;for(let ie of W)j=Math.max(j,b.fromArray(u,ie*3).distanceTo(q));L.userData={k:O,mid:q.toArray(),way:H.toArray(),dome:re(1),bowl:re(-1),r:j},D.add(L)});let z=U(D,"egg:core",w);z.geometry=z.geometry.clone();{let W=z.geometry.attributes.position;for(let O=0;O<W.count;O++)W.setXYZ(O,W.getX(O)*.84,W.getY(O)*.84,W.getZ(O)*.84);z.geometry.attributes._in.array.fill(2)}z.castShadow=z.receiveShadow=!1;let $=W=>{let O=Math.sin(W),q=Math.cos(W),L=0,H=0;for(let re=0;re<c;re++){let j=u[re*3+1]*q+u[re*3+2]*O;j<L&&(L=j,H=-u[re*3+1]*O+u[re*3+2]*q)}return[-L,H]};K.userData={low:Array.from({length:33},(W,O)=>$(-O/32*Math.PI/2))};let Y=e.parent;Y.remove(e),Y.add(K),t&&(t.name="egg:goo")}function zf(i,e=!0){if(hi[i]){let o=hi[i].make(),l=new Mt;return Bm(o),l.add(o),e&&pt.add(l),{name:i,hold:l,root:o,mats:[],seen:0,made:hi[i]}}let t=Ci[i];if(!t)return null;let n=aa(t.root),s=[];n.traverse(o=>{if(!o.isMesh)return;let l=o.material,c=l.clone();c.onBeforeCompile=l.onBeforeCompile,c.customProgramCacheKey=l.customProgramCacheKey,(l.userData.seam!==void 0||o.geometry.attributes._em)&&(c.userData={seam:{value:new De(0,0,0)}}),l.userData.fill&&(c.userData.fill={value:0}),l.userData.egg&&(c.userData.egg=E0()),l.userData.eat&&(c.userData.eat=Dm(),o.customDepthMaterial=Lm(c)),Wc(c),o.material=c,s.push({m:c,o,color:c.color.clone(),emissive:c.emissive?c.emissive.clone():null,ei:c.emissiveIntensity==null?1:c.emissiveIntensity,tr:c.transparent,op:c.opacity})});let r=new Mt;r.add(n);let a={name:i,hold:r,root:n,mats:s,bones:null,seen:0,morph:null};return n.traverse(o=>{o.morphTargetDictionary&&!a.morph&&(a.morph=o)}),i==="crawler"&&(a.bones=nw(n)),e&&pt.add(r),a}var v0=!1,Zc=-1e9,Ff=[];function Qm(i){for(let e of i)pt.add(e.hold),e.hold.traverse(t=>{t.frustumCulled=!1});Ue.setScissorTest(!0),Ue.setScissor(0,0,1,1),Ue.setViewport(0,0,1,1),Ue.render(pt,rn),Ue.setScissorTest(!1),Ue.setViewport(0,0,Ue.domElement.width,Ue.domElement.height);for(let e of i)pt.remove(e.hold)}function Nf(i){return performance.now()-Zc>300?(Qm(i),Promise.resolve()):new Promise(e=>{let t=!1,n=()=>{t||(t=!0,Qm(i),e())};Ff.push(n),setTimeout(n,300)})}var ew=i=>new Promise(e=>setTimeout(e,i)),y0=[];async function Gf(i){let e=document.createElement("canvas");e.width=e.height=4;try{let t=zf(i,!1);if(!t)return;y0.push(t);let n=t.root.userData||{};t.root.traverse(a=>{(a.name==="bomb:burst"||a.name==="egg:bits")&&(a.visible=!0)}),n.face?n.face.map=n.top.map=Co(e,null):n.top&&(n.top.map=Co(e,null));let s=new Set;t.hold.traverse(a=>{if(a.isMesh)for(let o of[].concat(a.material))s.add(o)});for(let a of s)for(let o of["map","emissiveMap","metalnessMap","roughnessMap","normalMap","bumpMap","aoMap","alphaMap"])a[o]&&a[o].isTexture&&Ue.initTexture(a[o]);let r=[...s].map(a=>a.transparent);for(let a of[!1,!0]){for(let o of s)o.transparent=a,o.needsUpdate=!0;await Ue.compileAsync(t.hold,rn,pt),await Nf([t]),await ew(30)}[...s].forEach((a,o)=>{a.transparent=r[o],a.needsUpdate=!0})}catch{}}async function tw(){for(let i of[...Object.keys(Ci),...Object.keys(hi)])await Gf(i);try{for(let i of[Lt.pool,Lt.beams[0],Lt.glows[0]])await Ue.compileAsync(i,rn,pt)}catch{}try{await Nf(y0)}catch{}fr&&await fr.warm(()=>Nf([])),v0=!0}function nw(i){i.updateMatrixWorld(!0);let e=i.matrixWorld.clone().invert(),t={};return i.traverse(n=>{if(!n.isBone)return;let s=n.parent.matrixWorld.clone().premultiply(e);t[n.name]={bone:n,rest:n.matrix.clone(),par:s,parInv:s.clone().invert()},n.matrixAutoUpdate=!1}),t}var Uf=new ze,e0=new ze,iw=new Ct,hr=new R,sw=new cn;function _0(i,e,t){let n=i[e];n&&(Uf.copy(Bf).multiply(t).multiply(VM),e0.copy(n.parInv).multiply(Uf).multiply(n.par),n.bone.matrix.copy(e0).multiply(n.rest),n.bone.matrixWorldNeedsUpdate=!0)}var Hf=Om(),rw=Am({time:Lo,setBone:_0,rig:()=>Do.crawler,ground:Hf});function aw(i,e,t){let n=i.root;if(e.track){let o=i.last;if(i.last={x:t.x,y:t.y},i.q=i.q||new Ct,o){let l=t.x-o.x,c=t.y-o.y,h=Math.hypot(l,c);h>1e-6&&h<80&&i.q.premultiply(iw.setFromAxisAngle(new R(c/h,0,-l/h),h/(t.s||1)))}n.quaternion.copy(i.q)}else i.last=null,hr.set(Math.cos(e.dir||0),0,Math.sin(e.dir||0)),n.quaternion.setFromAxisAngle(new R(0,1,0).cross(hr).normalize(),e.roll||0);let s=e.sq||0;if(s>0&&e.n){let o=Math.atan2(e.n[1],e.n[0]);i.squash=i.squash||new Mt,n.parent!==i.squash&&(i.hold.remove(n),i.squash.add(n),i.hold.add(i.squash)),i.squash.matrixAutoUpdate=!1;let l=new ze().makeRotationY(-o),c=new ze().makeRotationY(o);i.squash.matrix.copy(l).multiply(new ze().makeScale(1-.32*s,1+.16*s,1+.16*s)).multiply(c)}else i.squash&&i.squash.matrix.identity();let r=i.bits;r||(r=i.bits={whole:[],burst:[],bits:[],on:null},n.traverse(o=>{o.name==="bomb:burst"?r.burst.push(o):o.name==="bomb:bit"?r.bits.push(o):o.isMesh&&o.name!=="bomb:piece"&&r.whole.push(o)}));let a=e.burst!=null;if(a!==r.on){r.on=a;for(let o of r.whole)o.visible=!a;for(let o of r.burst)o.visible=a}if(a)for(let o of r.bits){let l=o.userData,c=e.burst;o.position.set(l.mid[0]+l.way[0]*l.rad*c,l.mid[1]+l.way[1]*l.rad*c,l.mid[2]+l.way[2]*l.rad*c),o.quaternion.setFromAxisAngle(hr.set(l.axis[0],l.axis[1],l.axis[2]),c*l.spin),o.scale.setScalar(e.bits==null?1:Math.max(.001,e.bits))}}var ma=24,ga=new R,t0=new R,n0=new Ct,To=new Ct,Kc=new Ct,ow=new R,jA=new ze,Ao=(i,e)=>{let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function lw(i,e){let t=i.egg;if(!t){let b=m=>{let p=null;return i.root.traverse(v=>{v.name==="egg:"+m&&!p&&(p=v)}),p};t=i.egg={body:b("body"),whole:b("whole"),core:b("core"),goo:b("goo"),pieces:b("bits")},t.bits=t.pieces.children.filter(m=>m.name==="egg:bit")}let n=e.out!=null,s=e.seed||0,r=e.lean||0,a=t.body.userData.low,o=Math.min(31.999,r/(Math.PI/2)*32),l=o|0,c=o-l,h=a[l][0]+(a[l+1][0]-a[l][0])*c,u=a[l][1]+(a[l+1][1]-a[l][1])*c,f=t.body.quaternion.setFromAxisAngle(ga.set(1,0,0),-r).multiply(n0.setFromAxisAngle(ga.set(0,1,0),e.spin||0));t.body.position.set(0,h-.05-1.9*(1-(e.rise==null?1:e.rise)),0);let d=e.rock;if(d&&(d[0]||d[1])&&(To.setFromEuler(sw.set(-d[0],0,-d[1])),t.body.position.sub(ga.set(0,0,u)).applyQuaternion(To).add(ga),f.premultiply(To)),t.whole.visible=!n&&!(e.gap>0),t.pieces.visible=!t.whole.visible,t.core.visible=!n,t.goo){let b=e.goo==null?1:e.goo;t.goo.visible=b>.01,t.goo.scale.set(b,Math.max(.01,b*b),b)}let g=ow.set(0,.62,.78).normalize().applyQuaternion(Kc.copy(f).invert());for(let b of t.bits){let m=b.userData,p=m.k,v=ga.fromArray(m.way),_=e.gap>0?Math.min(1,Math.max(0,((e.crack||0)-1.25*v.distanceTo(g)+.5)/.5))*e.gap:0;if(b.position.fromArray(m.mid).addScaledVector(v,_*(.1+.07*Ao(p,s+1))),b.quaternion.setFromAxisAngle(t0.set(v.z,.3,-v.x).normalize(),_*.22*(Ao(p,s+2)-.5)),b.scale.setScalar(1),!n)continue;let x=e.out,M=ga.fromArray(m.way).applyQuaternion(f),w=m.r>.62?.55:1,y=Ao(p,s+3),T=Ao(p,s+4),F=Ao(p,s+5),C=Math.hypot(M.x,M.z)||1,N=Math.atan2(M.x,M.z)+(F-.5)*.7,U=w*(1.5+1.1*y)*(.65+.35*C),K=(2.4+2.2*Math.max(0,M.y)+2*T)*w,D=t0.copy(b.position).applyQuaternion(f).add(t.body.position),z=T<.36,$=z?m.bowl:m.dome,Y=(K+Math.sqrt(K*K+2*ma*Math.max(.01,D.y-$)))/ma,W=.26*(ma*Y-K),O=2*W/ma,q=x-Y,L=q<0?D.y+K*x-ma/2*x*x:q<O?$+W*q-ma/2*q*q:$,H=U*(1-Math.exp(-8*Math.min(x,Y+O)))/(1-Math.exp(-8*(Y+O))),re=n0.copy(f).multiply(b.quaternion),j=To.setFromAxisAngle(hr.set(Math.cos(N),.35*(y-.5),-Math.sin(N)).normalize(),Math.min(x,Y)*(5+7*F)*w).multiply(re),ie=Kc.setFromUnitVectors(M,hr.set(0,z?-1:1,0)).multiply(re),P=Math.min(1,Math.max(0,(x-.55*Y)/(.45*Y+.1))),V=P*P*(3-2*P);if(b.quaternion.copy(j).slerp(ie,V),q>0){let le=.3*Math.exp(-q*6)*Math.sin(q*26+y*6);b.quaternion.premultiply(To.setFromAxisAngle(hr.set(Math.cos(N+1),0,-Math.sin(N+1)),le))}let X=e.melt?Math.min(1,Math.max(0,e.melt*1.35-.35*y)):0;b.position.set(D.x+Math.sin(N)*H,L-X*($*1.6+.12),D.z+Math.cos(N)*H),b.scale.setScalar((1-.16*Math.min(1,x/.3))*(1-.35*X)),m.at=[b.position.x,b.position.y,b.position.z,x>Y?1:0,X],b.position.sub(t.body.position).applyQuaternion(Kc.copy(f).invert()),b.quaternion.premultiply(Kc)}for(let b of i.mats){let m=b.m.userData.egg;m&&(m.uEgg.value.set(e.glow||0,e.crack||0,e.flash||0,e.emb||0),m.uEgg2.value.set(n?1:0,e.cool||0,s,e.gap||0),m.uFrom.value.copy(g))}}function cw(i){let e=Vn.get(i);return!e||!e.egg||!e.egg.pieces.visible?null:(e.hold.updateMatrixWorld(!0),e.egg.bits.map(t=>{let n=t.userData.at;return t.getWorldPosition(Hn),[Hn.x,Hn.z,Hn.y,n?n[3]:0,n?n[4]:0]}))}function hw(i,e){let t=i.morph;if(!t)return;let n=t.morphTargetDictionary,s=t.morphTargetInfluences;s[n.fist]=e.fist||0,s[n.spread]=e.spread||0,s[n.wig_s]=e.ws||0,s[n.wig_c]=e.wc||0}var Qc={crawler:rw,bomb:aw,hand:hw,cannon:YM,egg:lw},Ef={};function Jc(i){if(Ef[i])return Ef[i];let e=256,t=()=>{let b=document.createElement("canvas");return b.width=b.height=e,b},n=t(),s=t(),r=t(),a=n.getContext("2d"),o=s.getContext("2d"),l=r.getContext("2d"),c=e/2,h=i.length*7.31,u=()=>(h=(h*9301+49297)%233280)/233280,f=(b,m)=>{let p=Math.round(m*255);b.fillStyle=`rgb(${p},${p},${p})`},d=(b,m,p,v)=>{b.strokeStyle=v,b.lineWidth=p,b.beginPath(),b.arc(c,c,m,0,Math.PI*2),b.stroke()};if(i==="sockTop"||i==="capUnder"){let b=i==="sockTop"?[.62,.64,.67]:[.42,.45,.5];a.fillStyle=`rgb(${b.map(v=>Math.round(v*255)).join(",")})`,a.fillRect(0,0,e,e),f(o,.5),o.fillRect(0,0,e,e),f(l,.45),l.fillRect(0,0,e,e);for(let v=4;v<c;v+=1.6){let _=u();d(a,v,1.2,`rgba(${_>.5?"255,255,255":"20,24,30"},${.05+.08*u()})`),d(l,v,1.2,`rgba(${_>.5?"0,0,0":"255,255,255"},${.12*u()})`)}if(i==="sockTop"){let v=e*.235,_=a.createRadialGradient(c,c,0,c,c,v);_.addColorStop(0,"#050506"),_.addColorStop(.75,"#101114"),_.addColorStop(1,"#2b2e33"),a.fillStyle=_,a.beginPath(),a.arc(c,c,v,0,Math.PI*2),a.fill(),d(a,v+3,3,"rgba(235,240,245,.85)"),d(a,v+6,1.5,"rgba(20,22,26,.6)"),f(o,.15),o.beginPath(),o.arc(c,c,v,0,Math.PI*2),o.fill(),d(o,v+3,3,"rgb(200,200,200)"),f(l,.9),l.beginPath(),l.arc(c,c,v,0,Math.PI*2),l.fill(),d(l,v+3,3,"rgb(40,40,40)"),d(a,c*.86,4,"rgba(18,20,24,.45)"),d(o,c*.86,4,"rgb(70,70,70)")}else{for(let[v,_]of[[c*.92,7],[c*.55,6]])d(a,v,_,"rgba(255,255,255,.22)"),d(a,v+_*.6,2,"rgba(10,12,16,.45)"),d(o,v,_,"rgb(225,225,225)"),d(l,v,_,"rgb(70,70,70)");for(let v=0;v<4;v++){let _=v*Math.PI/2+Math.PI/4,x=Math.cos(_),M=Math.sin(_);for(let[w,y,T]of[[a,"rgba(255,255,255,.2)",9],[o,"rgb(225,225,225)",9],[l,"rgb(70,70,70)",9],[a,"rgba(10,12,16,.35)",2]])w.strokeStyle=y,w.lineWidth=T,w.lineCap="round",w.beginPath(),w.moveTo(c+x*c*.18,c+M*c*.18),w.lineTo(c+x*c*.88,c+M*c*.88),w.stroke()}for(let[v,_]of[[a,"rgba(255,255,255,.28)"],[o,"rgb(235,235,235)"],[l,"rgb(60,60,60)"]])v.fillStyle=_,v.beginPath(),v.arc(c,c,c*.2,0,Math.PI*2),v.fill();for(let v=0;v<4;v++){let _=v*Math.PI/2,x=a.createRadialGradient(c+Math.cos(_)*c*.4,c+Math.sin(_)*c*.4,0,c+Math.cos(_)*c*.4,c+Math.sin(_)*c*.4,c*.4);x.addColorStop(0,"rgba(60,48,36,.22)"),x.addColorStop(1,"rgba(60,48,36,0)"),a.fillStyle=x,a.fillRect(0,0,e,e)}}let m=i==="sockTop"?0:12,p=c*.8;for(let v=0;v<m;v++){let _=v/m*Math.PI*2,x=c+Math.cos(_)*p,M=c+Math.sin(_)*p,w=a.createRadialGradient(x-1.5,M-1.5,0,x,M,5);w.addColorStop(0,"#f4f6f8"),w.addColorStop(.6,"#9aa1a9"),w.addColorStop(1,"#3a3f45"),a.fillStyle=w,a.beginPath(),a.arc(x,M,5,0,Math.PI*2),a.fill(),f(o,.95),o.beginPath(),o.arc(x,M,5,0,Math.PI*2),o.fill(),f(l,.25),l.beginPath(),l.arc(x,M,5,0,Math.PI*2),l.fill()}for(let v=0;v<18;v++){let _=c*(.3+.62*u()),x=u()*6.28,M=.15+.4*u();a.strokeStyle=`rgba(255,255,255,${.08+.12*u()})`,a.lineWidth=1,a.beginPath(),a.arc(c,c,_,x,x+M),a.stroke()}}else if(i==="sockSide"){let b=a.createLinearGradient(0,0,0,e);b.addColorStop(0,"#9aa0a7"),b.addColorStop(.12,"#e8ecef"),b.addColorStop(.2,"#6d737a"),b.addColorStop(1,"#3c4147"),a.fillStyle=b,a.fillRect(0,0,e,e),f(o,.5),o.fillRect(0,0,e,e),f(l,.4),l.fillRect(0,0,e,e);for(let m=0;m<e;m+=4)a.fillStyle="rgba(255,255,255,.16)",a.fillRect(m,e*.22,1.5,e*.7),a.fillStyle="rgba(0,0,0,.22)",a.fillRect(m+2,e*.22,1.5,e*.7),f(o,.85),o.fillRect(m,e*.22,2,e*.7),f(o,.2),o.fillRect(m+2,e*.22,2,e*.7);a.fillStyle="rgba(20,22,26,.5)",a.fillRect(0,e*.92,e,e*.08),f(o,.3),o.fillRect(0,e*.92,e,e*.08)}else{a.fillStyle="#b9b6b1",a.fillRect(0,0,e,e),f(o,.5),o.fillRect(0,0,e,e),f(l,.85),l.fillRect(0,0,e,e);let b=e*.3,m=a.createLinearGradient(0,0,0,b);m.addColorStop(0,"#ffffff"),m.addColorStop(1,"#dcdde3"),a.fillStyle=m,a.fillRect(0,0,e,b),f(l,.2),l.fillRect(0,0,e,b),f(o,.62),o.fillRect(0,0,e,b),a.fillStyle="#8d8a85",a.fillRect(0,b,e,e*.05),f(o,.3),o.fillRect(0,b,e,e*.05);for(let p=0;p<520;p++){let v=u()*e,_=b+e*.06+u()*(e-b-e*.06),x=1+u()*3.2,M=u();a.fillStyle=M>.55?`rgba(225,222,216,${.5+.4*u()})`:`rgba(96,92,86,${.4+.4*u()})`,a.beginPath(),a.ellipse(v,_,x,x*(.6+.4*u()),u()*3,0,Math.PI*2),a.fill(),f(o,M>.55?.7:.35),o.beginPath(),o.arc(v,_,x*.9,0,Math.PI*2),o.fill()}}let g=(b,m)=>{let p=new An(b);return p.colorSpace=m?We:en,p.anisotropy=4,p};return Ef[i]={map:g(n,!0),bump:g(s,!1),rough:g(r,!1)}}var Yc=20,lr=10,hi={arm:{make(){let i=(Yc+1)*(lr+1),e=new vt,t=[];e.setAttribute("position",new et(new Float32Array(i*3),3)),e.setAttribute("normal",new et(new Float32Array(i*3),3));for(let s=0;s<Yc;s++)for(let r=0;r<lr;r++){let a=s*(lr+1)+r,o=a+lr+1;t.push(a,o,a+1,o,o+1,a+1)}e.setIndex(t);let n=new ge(e,A0(new ct({color:new De().setRGB(.97,.58,.12,We)})));return n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1,n},pose(i,e){let t=e.pts.map(d=>new R(d[0],d[2],d[1])),n=i.root.geometry,s=n.attributes.position.array,r=n.attributes.normal.array,a=(d,g)=>{let b=1-d;return g.set(0,0,0).addScaledVector(t[0],b*b*b).addScaledVector(t[1],3*b*b*d).addScaledVector(t[2],3*b*d*d).addScaledVector(t[3],d*d*d)},o=new R,l=new R,c=new R,h=new R,u=new R,f=new R;for(let d=0;d<=Yc;d++){let g=d/Yc;a(g,o),a(Math.min(1,g+.01),l),c.subVectors(l,o),g>=1&&(a(.99,l),c.subVectors(o,l)),c.normalize(),f.set(0,1,0),Math.abs(c.y)>.9&&f.set(1,0,0),h.crossVectors(c,f).normalize(),u.crossVectors(h,c).normalize();let b=e.r*(1.12-.22*g);for(let m=0;m<=lr;m++){let p=m/lr*Math.PI*2,v=Math.cos(p),_=Math.sin(p),x=(d*(lr+1)+m)*3,M=h.x*v+u.x*_,w=h.y*v+u.y*_,y=h.z*v+u.z*_;r[x]=M,r[x+1]=w,r[x+2]=y,s[x]=o.x+M*b,s[x+1]=o.y+w*b,s[x+2]=o.z+y*b}}n.attributes.position.needsUpdate=!0,n.attributes.normal.needsUpdate=!0}},socket:{make(){let i=new ut,e=Jc("sockTop"),t=Jc("sockSide"),n=(c,h,u)=>new ct(Object.assign({color:16777215,map:c.map,bumpMap:c.bump,bumpScale:1.2,roughnessMap:c.rough,metalness:.72,roughness:h},u)),s=new ge(new Xt(8.5,10,3.2,40),[n(t,1,{}),n(e,1,{}),new ct({color:2764081})]);s.position.y=1.6;let r=new ge(new Ln(8.2,1.15,12,40),new ct({color:new De().setRGB(.86,.88,.9,We),metalness:.95,roughness:.16}));r.rotation.x=Math.PI/2,r.position.y=3.2;let a=new ge(new Ln(3.9,.55,8,32),new ct({color:new De().setRGB(.09,.09,.1,We),roughness:.55,metalness:0}));a.rotation.x=Math.PI/2,a.position.y=3.25;let o=new ct({color:new De().setRGB(.78,.8,.83,We),metalness:.9,roughness:.26}),l=new Xt(.62,.62,.55,6);for(let c of[s,r,a])c.castShadow=c.receiveShadow=!0,i.add(c);for(let c=0;c<6;c++){let h=c/6*Math.PI*2+.26,u=new ge(l,o);u.position.set(Math.cos(h)*5.75,3.42,Math.sin(h)*5.75),u.rotation.y=h,u.castShadow=!0,i.add(u)}return i}},cap:{make(){let i=Jc("capEdge"),e=Jc("capUnder"),t=new ct({map:i.map,bumpMap:i.bump,bumpScale:1,roughnessMap:i.rough,roughness:1,metalness:0}),n=new ct({roughness:.5}),s=new ct({map:e.map,bumpMap:e.bump,bumpScale:1.4,roughnessMap:e.rough,roughness:1,metalness:.65}),r=new ge(new Xt(10,10,2.4,32),[t,n,s]);return r.castShadow=r.receiveShadow=!0,r.userData={top:n},r},pose(i,e){i.hold.position.set(e.x,e.z||0,e.y),i.hold.rotation.set(e.pitch||0,-(e.yaw||0),0,"YXZ"),i.hold.scale.setScalar(Math.max(.001,e.s==null?1:e.s));let t=i.root.userData;e.top&&i.topKey!==e.topKey&&(t.top.map=Co(e.top,t.top.map),t.top.needsUpdate=!0,i.topKey=e.topKey)}}},Eo=[1,.68,.08],Of=300,M0=`uniform vec3 uS[2]; uniform vec2 uDir[2]; uniform float uK;
float sirenBeam(vec2 d, vec2 dir) { vec2 u = d / max(length(d), 0.001); return smoothstep(0.84, 0.99, abs(dot(u, dir))); }   // in one beam or the other (they point opposite ways)
`,uw=`varying vec3 vW; varying vec2 vUv;
void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fw=M0+`uniform vec3 uCol;
varying vec3 vW; varying vec2 vUv;
void main() {
  vec3 e = vec3(0.0);
  for (int i = 0; i < 2; i++) {
    vec2 d = vW.xz - uS[i].xz; float r = length(d);
    float fade = 1.0 - smoothstep(${(Of*.3).toFixed(1)}, ${Of.toFixed(1)}, r);   // dimmer farther off, and nothing at all by its reach
    float fall = fade / (1.0 + r * r / 2600.0);
    float beam = sirenBeam(d, uDir[i]) * smoothstep(5.0, 22.0, r);   // (out from under the lamp)
    float near = exp(-r * r / 900.0);                                 // the lamp's own light round its foot, all ways
    e += uCol * (beam * fall * 1.6 + near * 0.55 + fall * 0.08);
  }
  e *= smoothstep(0.0, 0.07, vUv.x) * smoothstep(1.0, 0.93, vUv.x);   // (fading out where the floor meets the side walls)
  e = vec3(1.0) - exp(-1.5 * e * uK);
  e += vec3(max(0.0, dot(e, vec3(0.3333)) - 0.42) * 0.6);            // where it is strongest it burns toward white, as bright light does
  gl_FragColor = vec4(e, dot(e, vec3(0.3333)) * 0.72);              // (its colour tints the floor)
}`,dw=`varying vec3 vN; varying vec3 vVN; varying vec3 vV;
void main() { vN = normal; vVN = normalize(normalMatrix * normal); vec4 v = modelViewMatrix * vec4(position, 1.0); vV = v.xyz; gl_Position = projectionMatrix * v; }`,pw=`uniform vec3 uCol; uniform vec2 uAim; uniform float uK;
varying vec3 vN; varying vec3 vVN; varying vec3 vV;
void main() {
  vec3 n = normalize(vN);
  float c = dot(normalize(n.xz + vec2(0.0001)), uAim) * sqrt(max(0.0, 1.0 - n.y * n.y));   // facing along a beam (less up at its crown)
  float hot = pow(max(c, 0.0), 7.0) + pow(max(-c, 0.0), 7.0);
  float rim = 1.0 - abs(dot(normalize(vVN), normalize(-vV)));
  hot += pow(max(n.y, 0.0), 5.0) * 0.55;                                       // (and the lamp glaring through its crown)
  vec3 off = uCol * (0.36 + 0.3 * rim);                                         // unlit: deep amber plastic
  vec3 on = uCol * (0.82 + 0.3 * rim) + vec3(0.0, 0.3, 0.62) * (0.25 + 0.75 * hot) + vec3(0.0, 0.05, 0.1) * hot;   // lit from inside: hottest (toward white) where a beam comes out
  gl_FragColor = vec4(min(vec3(1.0), mix(off, on, min(uK, 1.0)) + vec3(0.0, 0.2, 0.4) * hot * max(0.0, uK - 1.0)), 1.0);
}`,mw=`varying vec2 vP;
void main() {                          // a picture always facing the eye, a little in front of the lamp (so it lies over the dome)
  vP = position.xy * 2.0;
  vec4 v = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  v.xy += position.xy * vec2(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz)); v.z += 9.0;
  gl_Position = projectionMatrix * v;
}`,gw=`uniform vec3 uCol; uniform float uK; uniform float uFace;
varying vec2 vP;
void main() {
  float r = length(vP);
  float halo = exp(-r * r * 11.0) * 1.1 + exp(-r * 4.5) * 0.4;                  // the glow in the air round it
  float core = exp(-r * r * 260.0) * (0.35 + 1.3 * uFace);                        // its hot middle, blinding as a beam faces you
  float flare = exp(-vP.y * vP.y * 1400.0) * pow(max(0.0, 1.0 - abs(vP.x)), 2.0) * uFace * 1.1;   // and a streak across it
  vec3 e = (uCol * (halo * (0.7 + 0.6 * uFace) + flare) + vec3(1.0, 0.95, 0.8) * core) * uK * (1.0 - smoothstep(0.6, 1.0, r));
  e = vec3(1.0) - exp(-1.6 * e);
  gl_FragColor = vec4(e, dot(e, vec3(0.3333)) * 0.55);
}`,bw=M0+`uniform vec3 uColL;
vec3 sirenOn(vec3 w) {                 // the sirens' light on the wall and its posts: brightest close by and where a beam points
  vec3 e = vec3(0.0);
  for (int i = 0; i < 2; i++) { vec3 d = w - uS[i]; float r2 = dot(d, d); e += uColL * (sirenBeam(d.xz, uDir[i]) * 2.6 + 0.6) * (1.0 / (1.0 + r2 / 900.0)); }
  return e * uK;
}
`,Rf={blending:xi,blendEquation:En,blendSrc:Qt,blendDst:Yi,blendSrcAlpha:Qt,blendDstAlpha:Yi},xw=()=>L0.replace("gl_FragColor = vec4(uCol * (uK * core * along * haze), 0.0);",`float k = uK * core * along * haze; vec3 c = uCol + vec3(0.0, 0.25, 0.5) * smoothstep(0.4, 0.0, vT);   // (whiter close to the lamp)
  vec3 e = vec3(1.0) - exp(-1.6 * k * c); gl_FragColor = vec4(e, min(1.0, k) * 0.42);`);hi.gate={make(){let i=new ut,e=new ut,t=(b,m,p)=>new De().setRGB(b,m,p,We),n={uS:{value:[new R,new R]},uDir:{value:[new Qe(1,0),new Qe(1,0)]},uCol:{value:new R(...Eo)},uK:{value:0},uColL:{value:new R(...new De().setRGB(...Eo,We).toArray())}},s=b=>(b.onBeforeCompile=m=>{Object.assign(m.uniforms,{uS:n.uS,uDir:n.uDir,uK:n.uK,uColL:n.uColL}),m.fragmentShader=bw+m.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  totalEmissiveRadiance += diffuseColor.rgb * sirenOn(vLfW);`)},b.customProgramCacheKey=()=>"gate|siren",b),r=s(new ct({roughness:.92})),a=s(new ct({roughness:.6}));a.polygonOffset=!0,a.polygonOffsetFactor=-2,a.polygonOffsetUnits=-2;let o=s(new ct({color:t(.42,.43,.46),roughness:.92})),l=new ct({color:t(.2,.2,.21),roughness:.8}),c=new ge(new Tt(1,1,1),[o,o,a,l,r,r]);c.name="body";let h=s(new ct({color:t(.3,.33,.36),metalness:.55,roughness:.38})),u=[0,1].map(()=>new ge(new Tt(1,1,1),h));for(let b of[c,...u])b.castShadow=b.receiveShadow=!0,e.add(b);let f=[0,1].map(()=>{let b=new ut;b.scale.setScalar(2.3);let m=new ge(new Xt(3.4,3.8,2.2,20),h);m.position.y=1.1,m.castShadow=!0;let p=new Nt({uniforms:{uCol:{value:new R(...Eo)},uAim:{value:new Qe(1,0)},uK:{value:0}},vertexShader:dw,fragmentShader:pw}),v=new ge(new Xs(3.2,24,12,0,Math.PI*2,0,Math.PI/2),p);v.position.y=4.2;let _=new ge(new Xt(3.2,3.2,2,24,1,!0),p);_.position.y=3.2;let x=new Mt;x.position.y=4;let M=[0,1].map(()=>{let w=new Wr(1,1,24,1,!0);w.translate(0,-.5,0);let y=new Nt(Object.assign({uniforms:{uCol:{value:new R(...Eo)},uK:{value:0},uTime:Xf},vertexShader:I0,fragmentShader:xw(),transparent:!0,depthWrite:!1,side:vn},Rf)),T=new ge(w,y);return T.frustumCulled=!1,T.renderOrder=5,T.position.y=4,T});return b.add(m,_,v,x,...M),b.userData={domeM:p,heart:x,beams:M},e.add(b),b}),d=[0,1].map(()=>{let b=new ge(new dn(1,1),new Nt(Object.assign({uniforms:{uCol:{value:new R(...Eo)},uK:{value:0},uFace:{value:0}},vertexShader:mw,fragmentShader:gw,transparent:!0,depthWrite:!1},Rf)));return b.renderOrder=6,b.frustumCulled=!1,i.add(b),b}),g=new ge(new dn(1,1),new Nt(Object.assign({uniforms:n,vertexShader:uw,fragmentShader:fw,transparent:!0,depthWrite:!1},Rf)));return g.rotation.x=-Math.PI/2,g.renderOrder=4,g.frustumCulled=!1,i.add(e,g),i.userData={body:c,posts:u,sirens:f,halos:d,pool:g,SU:n,lift:e,face:r,top:a,side:o,dark:l,steel:h},i},pose(i,e){let t=i.root.userData,n=e.h,s=e.up==null?1:e.up,r=e.siren||0,a=e.flash||0,o=r*(1+.8*a);i.hold.position.set(e.x,0,e.y),i.hold.rotation.set(0,0,0),i.hold.scale.setScalar(1),t.lift.position.y=(s-1)*n,t.body.scale.set(e.w,n*1.45,e.d),t.body.position.set(0,n-n*1.45/2,-e.d/2),i.faceKey!==e.faceKey&&(t.face.map=Co(e.face,t.face.map),t.face.needsUpdate=!i.faceKey,i.faceKey=e.faceKey),(!t.top.map||t.top.map.image!==e.top)&&(t.top.map=Co(e.top,null),t.top.needsUpdate=!0),va.setFromMatrixPosition(rn.matrixWorld),t.posts.forEach((l,c)=>{let h=(c?1:-1)*(e.w/2-16),u=n+4;l.scale.set(11,u*1.4,e.d+2),l.position.set(h,u-u*1.4/2,-e.d/2);let f=t.sirens[c],d=f.userData,g=(e.spin||0)+c*1.7;f.position.set(h,u,-e.d/2),f.visible=s>.05,d.domeM.uniforms.uK.value=o,d.domeM.uniforms.uAim.value.set(Math.cos(g),Math.sin(g)),d.beams.forEach((v,_)=>{let x=g+_*Math.PI,M=66,w=Math.tan(.22)*M;As.set(Math.cos(x),-.16,Math.sin(x)).normalize(),v.quaternion.setFromUnitVectors(D0,As),v.scale.set(w,M,w),v.material.uniforms.uK.value=1.3*o,v.visible=o>.01}),f.updateMatrixWorld(),is.setFromMatrixPosition(d.heart.matrixWorld),t.SU.uS.value[c].copy(is),t.SU.uDir.value[c].set(Math.cos(g),Math.sin(g));let b=t.halos[c],m=As.copy(va).sub(is).setY(0).normalize(),p=Math.abs(Math.cos(g)*m.x+Math.sin(g)*m.z);b.visible=o>.01&&f.visible,b.position.set(h,u+4*f.scale.y+t.lift.position.y,-e.d/2),b.scale.setScalar(96*(.9+.1*Math.min(1,o))),b.material.uniforms.uK.value=o,b.material.uniforms.uFace.value=Math.pow(p,8)}),t.pool.visible=o>.01,t.pool.scale.set(e.w+60,Of*2+20,1),t.pool.position.set(0,.12,-e.d/2),t.SU.uK.value=o}};var Ts=20,Ro=5;hi.dais={make(){let i=new ut,e=(u,f,d)=>new De().setRGB(u,f,d,We),t=new ct({color:e(.27,.3,.34),metalness:.6,roughness:.34}),n=new ct({color:e(.5,.54,.58),metalness:.45,roughness:.32}),s=new Ft({color:16777215,toneMapped:!1}),r=new Ft({color:16777215,toneMapped:!1,transparent:!0,opacity:.55}),a=new ge(new Xt(Ts,Ts+1.6,Ro-1.2,48),t);a.position.y=(Ro-1.2)/2;let o=new ge(new Xt(Ts-.9,Ts-.4,1.2,48),n);o.position.y=Ro-.6;let l=new ge(new Ln(Ts-.95,.62,8,72),s);l.rotation.x=Math.PI/2,l.position.y=Ro;let c=new ge(new Ln(Ts*.6,.36,6,56),r);c.rotation.x=Math.PI/2,c.position.y=Ro+.02;let h=[];for(let u=0;u<10;u++){let f=(u+.5)/10*Math.PI*2,d=new ge(new Xs(.9,10,6),s);d.position.set(Math.cos(f)*(Ts+.95),1.6,Math.sin(f)*(Ts+.95)),h.push(d)}for(let u of[a,o])u.castShadow=u.receiveShadow=!0,i.add(u);return i.add(l,c,...h),i.userData={glow:s,soft:r,steel:t,deck:n,made:{skirt:t.color.clone(),deck:n.color.clone(),sm:t.metalness,sr:t.roughness,dm:n.metalness,dr:n.roughness},fin:null},i},pose(i,e){i.hold.position.set(e.x,e.z||0,e.y),i.hold.rotation.set(0,0,0),i.hold.scale.setScalar(e.s||1);let t=i.root.userData,n=e.col||[1,1,1],s=e.flash||0,r=e.fin||null,a=r?r.id||JSON.stringify(r):"";if(t.fin!==a){t.fin=a;let o=t.made;r?(t.steel.color.setStyle(r.skirt,We),t.deck.color.setStyle(r.deck,We),t.steel.metalness=r.metal,t.steel.roughness=r.rough,t.deck.metalness=r.metal*.8,t.deck.roughness=r.rough):(t.steel.color.copy(o.skirt),t.deck.color.copy(o.deck),t.steel.metalness=o.sm,t.steel.roughness=o.sr,t.deck.metalness=o.dm,t.deck.roughness=o.dr)}t.glow.color.setRGB(n[0],n[1],n[2],We).lerp(xa.setRGB(1,1,1),s*.7).multiplyScalar(1+s),t.soft.color.setRGB(n[0],n[1],n[2],We),t.soft.opacity=.45+.5*s}};var vw=i=>`
attribute vec3 aN; attribute vec2 aM; attribute float aO; attribute vec2 aU;
varying vec3 vN; varying vec2 vM; varying float vO; varying vec2 vU;
${i}
void main() {
  vec3 p = position, n = aN;
  lfSkin(p, n);
  vM = aM; vO = aO; vU = aU * 1.27;
  vN = normalize(normalMatrix * n);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`,w0=new ze().set(-1,0,0,0,0,0,1,0,0,1,0,0,0,0,0,1),Ri=null;function yw(i){if(Ri)return!0;let e=i.verts,t=i.buf,n=i.off,s=i.q,r=new Int16Array(t,n.pos,e*3),a=new Float32Array(e*3);for(let c=0;c<e*3;c++)a[c]=s.c[c%3]+Math.max(-1,r[c]/32767)*s.h[c%3];let o=new vt;o.setAttribute("position",new et(a,3)),o.setAttribute("aN",new et(new Int8Array(t,n.nrm,e*3),3,!0)),o.setAttribute("aM",new et(new Uint8Array(t,n.mat,e*2),2,!0)),o.setAttribute("aO",new et(new Uint8Array(t,n.ao,e),1,!0)),o.setAttribute("aB",new et(new Uint8Array(t,n.bone,e*4),4,!1)),o.setAttribute("aW",new et(new Uint8Array(t,n.w,e*4),4,!0)),o.setAttribute("aU",new et(new Int8Array(t,n.uv,e*2),2,!0)),o.setIndex(new et(new Uint16Array(t,n.idx,i.tris*3),1)),o.computeBoundingSphere();let l=new Vt(i.mc);return l.flipY=!1,l.colorSpace=en,l.minFilter=l.magFilter=wt,l.generateMipmaps=!1,l.needsUpdate=!0,Ri={g:o,mc:l,fs:i.fs,skin:i.skin,rest:i.rest,vs:vw(i.skin),head:i.head||null},hi.bot=_w,ur&&Gf("bot"),!0}var _w={make(){let i={uB:{value:new Float32Array(Ri.rest)},uMc:{value:Ri.mc},uGlow:{value:.1},uTint:{value:new R},uTa:{value:0},uRim:{value:new R},uFlash:{value:0},uSuit:{value:new R(1,1,1)},uSa:{value:0},uFin:{value:0}},e=new ge(Ri.g,new Nt({uniforms:i,vertexShader:Ri.vs,fragmentShader:Ri.fs}));e.matrixAutoUpdate=!1,e.matrix.copy(w0),e.castShadow=!0,e.receiveShadow=!1,e.frustumCulled=!1;let t=new ms;t.onBeforeCompile=s=>{s.uniforms.uB=i.uB,s.vertexShader=`attribute vec3 aN;
${Ri.skin}
`+s.vertexShader.replace("#include <begin_vertex>",`
  vec3 transformed = position, lfN = aN;
  lfSkin(transformed, lfN);`)},t.customProgramCacheKey=()=>"lf-bot-depth",e.customDepthMaterial=t;let n=new ut;return n.add(e),n.userData={U:i},n},pose(i,e){i.hold.position.set(e.x,e.z||0,e.y),i.hold.rotation.set(0,-(e.yaw||0),0),i.hold.scale.setScalar(e.s||1);let t=i.root.userData.U,n=(s,r,a)=>{let o=r||a;s.value.set(o[0],o[1],o[2])};e.bones&&t.uB.value.set(e.bones),t.uGlow.value=e.glow==null?.1:e.glow,t.uFlash.value=e.flash||0,n(t.uTint,e.tint,[0,0,0]),t.uTa.value=e.tint?1:0,n(t.uRim,e.rim,[0,0,0]),n(t.uSuit,e.suit&&e.suit.col,[1,1,1]),t.uSa.value=e.suit?1:0,t.uFin.value=e.suit?e.suit.fin:0}},i0={w:44,d:12.7,top:17,dj:12.85,deck:10.5,dz:-.35,pr:5.5},hn=(i,e,t)=>new De().setRGB(i,e,t,We),Vf=(i,e,t)=>i.color.setRGB(e[0],e[1],e[2],We).multiplyScalar(t);function S0(i){let t=document.createElement("canvas");t.width=t.height=128,i(t.getContext("2d"),128/2);let n=new An(t);return n.colorSpace=We,n}var s0=null,r0=null;function Mw(){return s0||(s0=S0((i,e)=>{i.fillStyle="#0c0c10",i.fillRect(0,0,e*2,e*2);for(let t=e*.38;t<e-1;t+=1.5)i.strokeStyle=`rgba(165,172,190,${.06+.1*Math.abs(Math.sin(t*.43))})`,i.lineWidth=.7,i.beginPath(),i.arc(e,e,t,0,Math.PI*2),i.stroke()}))}function a0(){return r0||(r0=S0((i,e)=>{i.fillStyle="#fff",i.fillRect(0,0,e*2,e*2),i.fillStyle="#26262e",i.fillRect(e*.15,e*.82,e*1.7,e*.36),i.beginPath(),i.arc(e,e,e*.12,0,Math.PI*2),i.fill()}))}function T0(i,e,t){let n=e?e.id||JSON.stringify(e):"";if(i.fin!==n){if(i.fin=n,!i.made){i.made={};for(let[s,r]of Object.entries(t))r&&(i.made[s]={c:r.color.clone(),m:r.metalness,r:r.roughness})}for(let[s,r]of Object.entries(t)){if(!r)continue;let a=i.made[s];e&&e[s]?(r.color.setStyle(e[s],We),r.metalness=s==="trim"?Math.max(.6,e.metal):e.metal,r.roughness=s==="trim"?Math.min(.32,e.rough):e.rough):(r.color.copy(a.c),r.metalness=a.m,r.roughness=a.r)}}}hi.djdesk={make(){let i=new ut,e=i0,t={recs:[],eq:[],led:[],neon:[]},n=new ct({color:hn(.1,.11,.14),metalness:.35,roughness:.42}),s=new ct({color:hn(.2,.22,.27),metalness:.55,roughness:.32}),r=new ct({color:hn(.74,.77,.81),metalness:.85,roughness:.26}),a=new ct({color:16777215,map:Mw(),metalness:.25,roughness:.28}),o=new ct({color:16777215,map:a0(),emissive:16777215,emissiveMap:a0(),emissiveIntensity:.45,roughness:.4}),l=new Ft({color:16777215,toneMapped:!1}),c=new Ft({color:hn(.25,.95,1),toneMapped:!1}),h=(b,m,p,v,_)=>(b.position.set(m,p,v),_&&(b.castShadow=!0),b.receiveShadow=!0,i.add(b),b),u=e.top-1.4;h(new ge(new Tt(e.w,u,e.d),n),0,u/2,0,!0),h(new ge(new Tt(e.w+1.6,1.4,e.d+1.4),s),0,e.top-.7,0,!0),h(new ge(new Tt(e.w-3,.9,.5),l),0,u-1.4,e.d/2+.26),h(new ge(new Tt(e.w-3,.7,.5),c),0,1.6,e.d/2+.26);for(let b=0;b<7;b++){let m=new Ft({color:new De().setHSL(.52+b/6*.36,1,.58,We),toneMapped:!1}),p=h(new ge(new Tt(3,1,.5),m),(b-3)*5,4,e.d/2+.26);t.eq.push(p)}for(let b of[-1,1]){let m=b*e.deck,p=e.dz,v=e.top;h(new ge(new Tt(e.pr*2+2.6,1,e.pr*2+1.6),s),m,v+.5,p,!1),h(new ge(new Xt(e.pr,e.pr,1,40),r),m,v+1.5,p,!1);let _=new ut;_.position.set(m,v+2,p);let x=new ge(new Xt(e.pr-.3,e.pr-.3,.4,40),a);x.position.y=.2,x.receiveShadow=!0;let M=new ge(new Xt(1.75,1.75,.46,24),o);M.position.y=.22,_.add(x,M),i.add(_),t.recs.push(_);let w=h(new ge(new Tt(.55,.5,e.pr*1.5),r),m+b*(e.pr+.4),v+2.6,p-.6,!1);w.rotation.y=b*.32,h(new ge(new Xt(.9,.9,1.4,12),r),m+b*(e.pr+.8),v+1.8,p-e.pr*.75,!1)}let f=h(new ge(new Tt(7.2,1.4,e.pr*2+.6),s),0,e.top+.7,e.dz,!1);f.receiveShadow=!0;let d=new ct({color:hn(.85,.87,.9),metalness:.6,roughness:.3});for(let b of[-2,2])for(let m of[-4,-2.2,-.4])h(new ge(new Xt(.62,.7,.9,10),d),b,e.top+1.85,e.dz+m,!1);for(let b of[-1.1,1.1])for(let m=0;m<5;m++){let p=new Ft({color:m<3?hn(.3,1,.45):m<4?hn(1,.85,.2):hn(1,.25,.3),toneMapped:!1});t.led.push(h(new ge(new Tt(.75,.3,.6),p),b,e.top+1.5,e.dz+3.4-m*.85,!1))}t.fader=h(new ge(new Tt(1.8,.9,1),d),0,e.top+1.85,e.dz+4.6,!1),t.wings=[];for(let b of[-1,1]){let m=new ut;m.position.x=b*e.w/2,m.visible=!1,i.add(m);let p=[[new Tt(1,u,e.d),n,u/2,0,!0],[new Tt(1,1.4,e.d+1.4),s,e.top-.7,0,!0],[new Tt(1,.9,.5),l,u-1.4,e.d/2+.26],[new Tt(1,.7,.5),c,1.6,e.d/2+.26]];for(let[v,_,x,M,w]of p){let y=new ge(v,_);y.position.set(b*.5,x,M),y.receiveShadow=!0,w&&(y.castShadow=!0),m.add(y)}t.wings.push(m)}{let b=new ut;b.visible=!1,i.add(b),t.lap=b;let m=new ct({color:hn(.16,.17,.2),metalness:.7,roughness:.3}),p=new ge(new Tt(8,.5,5.6),m);p.position.set(0,e.top+.25,.3),b.add(p);let v=new ut;v.position.set(0,e.top+.5,-2.4),v.rotation.x=-.32,b.add(v);let _=new ge(new Tt(8,5.4,.35),m);_.position.set(0,2.7,0),_.castShadow=!0,v.add(_);let x=new Ft({color:hn(.04,.07,.16),toneMapped:!1}),M=new ge(new dn(7.2,4.6),x);M.position.set(0,2.75,.19),v.add(M),t.lapBars=[];for(let w=0;w<9;w++){let y=new Ft({color:new De().setHSL(.5+w/8*.35,1,.6,We),toneMapped:!1}),T=new ge(new dn(.55,1),y);T.position.set(-3.1+w*.775,1,.2),v.add(T),t.lapBars.push(T)}}let g=new ct({color:hn(.45,1,.2),emissive:hn(.35,1,.1),emissiveIntensity:.6,transparent:!0,opacity:.82,roughness:.08,metalness:0});return t.flask=h(new ge(new Xt(.9,3,5,16),g),-e.w/2+3.2,e.top+2.5,-3.2,!1),h(new ge(new Xt(.85,.9,2.4,12),g),-e.w/2+3.2,e.top+6.2,-3.2,!1),Object.assign(t,{neon:l,glass:g,body:n,plate:s,steel:r,fin:""}),i.userData=t,i},pose(i,e){i.hold.position.set(e.x,0,e.y),i.hold.rotation.set(0,-(e.yaw||0)+Math.PI,0),i.hold.scale.setScalar(e.s||1);let t=i.root.userData,n=e.k||0,s=e.e==null?.7:e.e,r=e.b||0,a=e.col||[1,.25,.8];T0(t,e.fin||null,{body:t.body,plate:t.plate,trim:t.steel}),t.recs.forEach((h,u)=>{h.rotation.y=-(e.sec||0)*3.49+(u?.9:0)+(u===1&&e.sc||0)}),t.eq.forEach((h,u)=>{let f=Math.max(.08,Math.min(1,s*(.62+.38*Math.sin(r*3.1+u*1.9))+n*.35-Math.abs(u-3)*.05));h.scale.y=1+f*9,h.position.y=2.4+h.scale.y/2});let o=Math.min(1,s*.75+n*.4);t.led.forEach((h,u)=>{h.visible=u%5<Math.round(o*5+(u>=5?-.4:0))}),t.fader.position.x=2.3*Math.sin(r*Math.PI/8),Vf(t.neon,a,.75+.8*n),t.glass.emissiveIntensity=.45+.6*n;let l=e.wing||0;for(let h of t.wings)h.visible=l>0,l>0&&(h.scale.x=l);t.lap.visible=l>=8,l>=8&&(t.lap.position.x=i0.w/2+l*.55,t.lapBars.forEach((h,u)=>{let f=Math.max(.1,Math.min(1,s*(.55+.45*Math.sin(r*2.7+u*1.3))+n*.3));h.scale.y=.4+f*3.6,h.position.y=.5+h.scale.y/2}));let c=t.recs[0].children[1].material;c.color.setRGB(a[0],a[1],a[2],We),c.emissive.setRGB(a[0],a[1],a[2],We)}};hi.speaker={make(){let i=new ut,e=24,t=42,n=16,s={},r=new ct({color:hn(.085,.09,.11),metalness:.2,roughness:.58}),a=new ct({color:hn(.04,.04,.05),roughness:.7}),o=new ct({color:hn(.17,.18,.21),metalness:.35,roughness:.38,side:kt}),l=new ct({color:hn(.62,.65,.7),metalness:.85,roughness:.28}),c=new Ft({color:16777215,toneMapped:!1}),h=new ge(new Tt(e,t,n),r);h.position.y=t/2,h.castShadow=h.receiveShadow=!0,i.add(h);let u=(g,b,m)=>{let p=new ut;p.position.set(0,g,n/2);let v=new ge(new Ln(b,b*.11,8,32),a);p.add(v);let _=new ge(new Ln(b*1.13,b*.06,6,32),l);p.add(_);let x=new ut,M=new ge(new Xt(b*.92,b*.3,b*.42,28,1,!0),o);M.rotation.x=Math.PI/2,M.position.z=-b*.21;let w=new ge(new Xs(b*.3,14,7,0,Math.PI*2,0,Math.PI/2),a);return w.rotation.x=Math.PI/2,w.position.z=-b*.42,x.add(M,w),p.add(x),i.add(p),m&&(s.pump=x),p};u(14,8.4,!0),u(33.5,3.4,!1),Object.assign(s,{ring:c,cab:r,trim:l,fin:""});let f=new ge(new Ln(10.4,.45,6,40),c);f.position.set(0,14,n/2+.3),i.add(f);let d=new ge(new Tt(e-3,.7,.5),c);return d.position.set(0,t-2,n/2+.26),i.add(d),i.userData=s,i},pose(i,e){i.hold.position.set(e.x,0,e.y),i.hold.rotation.set(0,-(e.yaw||0)+Math.PI,0),i.hold.scale.setScalar(e.s||1);let t=i.root.userData,n=e.k||0;T0(t,e.fin||null,{body:t.cab,trim:t.trim}),t.pump.position.z=n*1.6,Vf(t.ring,e.col||[.25,.95,1],.35+1.25*n)}};var Cf=new ze,ww=new ze,Sw=new R,Tw=new Ct,Aw=new R,Ew=new R(0,1,0);hi.phones={make(){let i=Ri&&Ri.head||{c:[.06,2.24,39.11],r:11.16},e=i.r+.7,t=new ut,n=new ut,s=new ct({color:hn(.07,.07,.09),metalness:.45,roughness:.3}),r=new ct({color:hn(.16,.16,.19),roughness:.8}),a=new Ft({color:16777215,toneMapped:!1}),o=new ge(new Ln(e,1.05,8,30,Math.PI),s);o.rotation.x=Math.PI/2,n.add(o);for(let l of[-1,1]){let c=new ge(new Xt(4.3,4.3,3.4,24),s);c.rotation.z=Math.PI/2,c.position.set(l*(e+1.2),0,-1.2);let h=new ge(new Ln(3.3,1.1,8,20),r);h.rotation.y=Math.PI/2,h.position.set(l*(e-.6),0,-1.2);let u=new ge(new Ln(2.9,.42,6,24),a);u.rotation.y=Math.PI/2,u.position.set(l*(e+2.95),0,-1.2);for(let f of[c,h,u])n.add(f);c.castShadow=!0}return n.position.set(i.c[0],i.c[1],i.c[2]),t.add(n),t.userData={ring:a},t},pose(i,e){Cf.compose(Sw.set(e.x,e.z||0,e.y),Tw.setFromAxisAngle(Ew,-(e.yaw||0)),Aw.setScalar(e.s||1)).multiply(w0),e.at&&Cf.multiply(ww.fromArray(e.at)),i.hold.matrixAutoUpdate=!1,i.hold.matrix.copy(Cf),i.hold.matrixWorldNeedsUpdate=!0,Vf(i.root.userData.ring,e.col||[1,.25,.8],.6+.9*(e.k||0))}};var eh={crawler:[.55,.95,.12],bear:[.5,.88,1]};function Wf(i,e){let t=new $t({vertexColors:i.vertexColors,map:i.map,color:i.color.clone(),roughness:i.roughness,metalness:i.metalness,emissive:i.emissive?i.emissive.clone():new De(0,0,0),emissiveMap:i.emissiveMap,normalMap:i.normalMap,side:i.side,name:i.name});return Object.assign(t,e)}function A0(i){let e=Wf(i,{roughness:.3,clearcoat:1,clearcoatRoughness:.12,envMapIntensity:1.1,sheen:.6,sheenRoughness:.35});return e.color.multiply(new De(1,.72,.4)),e.sheenColor.setRGB(1,.62,.25,We),e.emissive.setRGB(.95,.28,.02,We),e.emissiveIntensity=.16,e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += vec3(1.0, 0.42, 0.04) * pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.5) * 0.45;`)},e.customProgramCacheKey=()=>"rubber",e}var Rw=4;function Cw(i){let e=Wf(i,{roughness:.07,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:.6,flatShading:!0,iridescence:.3,iridescenceIOR:1.3,iridescenceThicknessRange:[200,400]});return e.emissive.setRGB(.9,.95,1,We),e.emissiveIntensity=.05,e.onBeforeCompile=t=>{t.uniforms.uTime=Lo,t.vertexShader=`varying vec3 vSalt;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vSalt = position;`),t.fragmentShader=`uniform float uTime;
varying vec3 vSalt;
vec3 lfHash3(vec3 p) { return fract(sin(vec3(dot(p, vec3(127.1, 311.7, 74.7)), dot(p, vec3(269.5, 183.3, 246.1)), dot(p, vec3(113.5, 271.9, 124.6)))) * 43758.5453); }
vec3 lfChunk(vec3 p, out float seam) {   // which crystal chunk this point is in (cells of irregular shape round scattered points), and how near its edge
  vec3 ip = floor(p), fp = fract(p), id = ip; float f1 = 8.0, f2 = 8.0;
  for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec3 g = vec3(float(x), float(y), float(z)), r = g + lfHash3(ip + g) - fp; float d = dot(r, r);
    if (d < f1) { f2 = f1; f1 = d; id = ip + g; } else if (d < f2) f2 = d;
  }
  float e = sqrt(f2) - sqrt(f1); seam = 1.0 - smoothstep(0.0, max(fwidth(e) * 1.5, 0.02), e);
  return id;
}
`+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float lfSeam; vec3 lfJ = lfHash3(lfChunk(vSalt * ${Rw.toFixed(2)}, lfSeam) * 1.37 + 3.1);   // fixed to the star: the chunks turn with it
float lfOpen = smoothstep(0.2, 0.75, dot(diffuseColor.rgb, vec3(0.333)));
diffuseColor.rgb = mix(vec3(0.3, 0.32, 0.36), vec3(0.56, 0.58, 0.61), lfOpen) * (0.8 + 0.35 * lfJ.z) * (1.0 - 0.3 * lfSeam);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal = normalize(normal + (lfJ - 0.5) * 1.1);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
vec3 lfV = normalize(vViewPosition);
vec3 lfR = inverseTransformDirection(reflect(-lfV, normal), viewMatrix);   // what it mirrors, as glass does: bright sky above, a dim room round the horizon, a window of light
float lfSky = smoothstep(-0.15, 0.85, lfR.y);
vec3 lfEnv = mix(vec3(0.16, 0.18, 0.22), vec3(0.95, 0.97, 1.0), lfSky) + vec3(1.4) * smoothstep(0.92, 0.985, dot(lfR, normalize(vec3(-0.45, 0.8, 0.4))));
totalEmissiveRadiance += (lfEnv * (0.4 + 0.6 * pow(1.0 - max(dot(normal, lfV), 0.0), 2.0)) * 0.75 * lfOpen + lfEnv * 0.2 * (1.0 - lfOpen)) * (1.0 - 0.5 * lfSeam);
totalEmissiveRadiance += vec3(0.95, 0.98, 1.0) * pow(1.0 - abs(dot(normalize(nonPerturbedNormal), lfV)), 3.0) * 0.45;   // the bright rim
#if NUM_SPOT_LIGHTS > 0
float lfSp = pow(max(0.0, dot(reflect(-lfV, normal), normalize(spotLights[0].position + vViewPosition))), 70.0);   // a facet turned to mirror the window's light into the eye flashes
totalEmissiveRadiance += vec3(1.0) * lfSp * 2.4;
#endif
float lfH = fract(lfJ.x * 17.0 + lfJ.y * 31.0);
float lfTw = pow(max(0.0, sin(uTime * (2.0 + 3.0 * lfH) + lfH * 40.0)), 16.0);   // and now and then one twinkles of its own
totalEmissiveRadiance += vec3(1.0) * step(0.65, lfH) * lfTw * 2.4;`)},e.customProgramCacheKey=()=>"salt",e}function Pw(i){let e=new $t({map:i.map,normalMap:i.normalMap,normalScale:i.normalScale.clone(),roughnessMap:i.roughnessMap,metalnessMap:i.metalnessMap,roughness:i.roughness,metalness:i.metalness,emissiveMap:i.emissiveMap,emissive:new De(0,0,0),name:i.name,clearcoat:.6,clearcoatRoughness:.2,envMapIntensity:1.15});return e.emissiveMap&&(e.emissiveMap.colorSpace=en),e.userData.seam={value:new De(0,0,0)},e.userData.fill={value:0},e.onBeforeCompile=function(t){t.uniforms.uSeam=this.userData.seam,t.uniforms.uFill=this.userData.fill,t.fragmentShader=`uniform vec3 uSeam;
uniform float uFill;
`+t.fragmentShader.replace("#include <emissivemap_fragment>",`
#ifdef USE_EMISSIVEMAP
vec3 lfM = texture2D(emissiveMap, vEmissiveMapUv).rgb;
#else
vec3 lfM = vec3(0.0);
#endif
float lfNV = max(dot(normal, normalize(vViewPosition)), 0.0);
totalEmissiveRadiance = uSeam * (lfM.r * (0.3 + 1.3 * uFill) * (0.5 + 0.65 * lfNV) + lfM.g * (0.08 + 1.9 * uFill * uFill));
totalEmissiveRadiance += uSeam * lfM.r * pow(1.0 - lfNV, 2.0) * (0.25 + 0.75 * uFill);`)},e.customProgramCacheKey=()=>"acid",e}var E0=()=>({uEgg:{value:new ht},uEgg2:{value:new ht},uFrom:{value:new R(0,1,0)}});function Iw(i){let e=new $t({map:i.map,normalMap:i.normalMap,normalScale:new Qe(.55,.55),roughness:.42,metalness:0,emissiveMap:i.emissiveMap,emissive:new De(0,0,0),name:i.name,clearcoat:1,clearcoatRoughness:.14,envMapIntensity:1.1});e.emissiveMap&&(e.emissiveMap.colorSpace=en);for(let t of[e.map,e.normalMap,e.emissiveMap])t&&(t.wrapS=Kn);return e.userData.egg=E0(),e.onBeforeCompile=function(t){Object.assign(t.uniforms,this.userData.egg),t.uniforms.uTime=Lo,t.vertexShader=`attribute float _in;
varying float vIn; varying vec3 vEgg; varying vec3 vEggE;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vIn = _in; vEgg = position; vEggE = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz - position;`),t.fragmentShader=`uniform vec4 uEgg; uniform vec4 uEgg2; uniform vec3 uFrom; uniform float uTime;
varying float vIn; varying vec3 vEgg; varying vec3 vEggE;
float lfCap(vec3 p, vec3 a, vec3 b, float r) { vec3 q = p - a, d = b - a; return length(q - d * clamp(dot(q, d) / dot(d, d), 0.0, 1.0)) - r; }
float lfMin(float a, float b, float k) { float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0); return mix(b, a, h) - k * h * (1.0 - h); }
float lfCurl(vec3 p) {                // how far p is from the crawler curled up in there: its abdomen, body and head, its legs tucked round it, twitching
  float t = uTime * 2.3 + uEgg2.z * 9.0, j = pow(max(0.0, sin(t * 1.9)), 6.0);
  float d = length(p - vec3(0.02, -0.4, 0.0)) - 0.33;
  d = lfMin(d, lfCap(p, vec3(0.1, -0.1, 0.02), vec3(0.06, 0.3, 0.0), 0.17), 0.1);
  d = lfMin(d, length(p - vec3(-0.06 - 0.05 * j, 0.5, 0.0)) - 0.15, 0.09);
  for (int i = 0; i < 3; i++) { float f = float(i), w = 0.07 * sin(t * (1.3 + 0.4 * f) + f * 2.0) + 0.1 * j;
    vec3 k = vec3(0.46 + w * 0.3, 0.28 - 0.26 * f + w, 0.0);
    for (int s = 0; s < 2; s++) { float g = s == 0 ? 1.0 : -1.0; vec3 q = vec3(p.x * g, p.yz); d = min(d, min(lfCap(q, vec3(0.1, 0.18 - 0.16 * f, 0.0), k, 0.05), lfCap(q, k, vec3(0.3, 0.02 - 0.24 * f + w, 0.0), 0.035))); } }
  return d;
}
`+t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
vec3 lfM = texture2D(emissiveMap, vEmissiveMapUv).rgb;
float lfFar = distance(normalize(vEgg * vec3(1.3, 1.0, 1.3)), uFrom) * 1.25, lfRun = smoothstep(0.0, 0.3, uEgg.y - lfFar + 0.14 * (lfM.b - 0.5));   // how far open the cracks are here
float lfWide = mix(0.97, 0.86, lfRun), lfLine = smoothstep(lfWide, min(1.0, lfWide + 0.06), lfM.g) * step(0.001, lfRun) * (1.0 - uEgg2.w), lfHair = lfM.r * smoothstep(0.2, 0.8, lfRun);
float lfOut = 1.0 - smoothstep(0.1, 0.4, vIn), lfInside = smoothstep(0.6, 0.9, vIn) * (1.0 - step(1.5, vIn)), lfCore = step(1.5, vIn), lfRim = (1.0 - lfOut) * (1.0 - lfInside) * (1.0 - lfCore);
vec3 lfE = normalize(vEggE), lfQ = vEgg - lfE * dot(vEgg, lfE);   // where the line of sight passes nearest its middle: there, seen flat on, the crawler's shadow, soft through the shell
float lfCurlD = uEgg.w > 0.01 ? smoothstep(-0.05, 0.09, lfCurl(vec3(dot(lfQ, normalize(cross(vec3(0.0, 1.0, 0.0), lfE))), lfQ.y / max(0.5, length(cross(vec3(0.0, 1.0, 0.0), lfE))), 0.0))) : 1.0;
diffuseColor.rgb *= mix(1.0, (0.85 - 0.5 * min(1.0, uEgg.x) * (1.0 - uEgg2.x)) * mix(1.0, 0.45 + 0.55 * lfCurlD, uEgg.w * (1.0 - uEgg2.x)), lfOut);   // (lit from within, its own paint gives way to the light coming through)
diffuseColor.rgb *= 1.0 - 0.7 * lfOut * max(smoothstep(lfWide - 0.16, lfWide, lfM.g) * lfRun, lfHair);   // the shell dark along a crack
float lfDeepIn = smoothstep(0.0, 0.75, lfM.g);               // an inside: deep wet green in its hollow, paler toward its broken edge
diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(0.035, 0.17, 0.06), vec3(0.2, 0.42, 0.1), lfDeepIn) * (0.7 + 0.6 * lfM.b), lfInside);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.7, 0.86, 0.46), lfRim);
diffuseColor.rgb *= 1.0 - lfCore;`).replace("#include <emissivemap_fragment>",`
float lfNV = max(dot(normalize(normal), normalize(vViewPosition)), 0.0);
vec3 lfDeep = vec3(0.1, 0.62, 0.03), lfLime = vec3(0.42, 1.0, 0.06), lfHot = vec3(0.86, 1.0, 0.36);
float lfBeat = 0.9 + 0.1 * sin(uTime * 7.0 + uEgg2.z * 5.0);
float lfThru = uEgg.x * lfBeat * (0.4 + 0.6 * lfM.b) * (0.12 + 1.0 * lfNV * lfNV) * mix(1.0, lfCurlD, uEgg.w * 0.95);
totalEmissiveRadiance = lfOut * (1.0 - uEgg2.x) * (mix(lfDeep, mix(lfLime, lfHot, 0.3), clamp(lfThru * 0.9, 0.0, 1.0)) * lfThru * 1.25
  + lfLime * pow(lfM.g, 2.6) * lfRun * (0.5 * uEgg.x + 1.3 * uEgg.z)                                   // light soaking into the shell along a crack
  + mix(lfLime, lfHot, 0.75) * (lfLine * (1.5 + 1.1 * uEgg.x + 2.0 * uEgg.z) + lfHair * (0.7 + uEgg.z)));
totalEmissiveRadiance += (lfInside * (0.2 + 0.5 * lfM.b) + lfRim * 0.7) * mix(lfLime, lfHot, 0.25) * pow(1.0 - uEgg2.y, 1.6) * (0.45 + 0.9 * uEgg.x + uEgg.z);
totalEmissiveRadiance += lfCore * mix(lfLime * 1.3, lfHot * 2.4, pow(lfNV, 1.5) * (0.6 + 0.4 * lfCurlD)) * (0.75 + 0.5 * uEgg.x + uEgg.z) * lfBeat;`)},e.customProgramCacheKey=()=>"eggshell",e}function Lw(i){let e=Wf(i,{roughness:.16,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.3});return e.color.setRGB(.03,.26,.03),e.emissive.setRGB(.12,.5,.02),e.emissiveIntensity=.5,e}var o0={},R0={value:3},C0={value:new R(1,1,0)};function Dw(i,[e,t,n]){let s=new Ft({color:new De().setRGB(e,t,n,We),side:jt});s.onBeforeCompile=a=>{a.uniforms.uEdge=R0,a.uniforms.uRes=C0,a.vertexShader=`uniform float uEdge;
uniform vec3 uRes;
`+a.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vec4 lfN = projectionMatrix * vec4(normalize(normalMatrix * normal), 0.0);
vec2 lfD = lfN.xy; float lfL = length(lfD);
if (lfL > 1e-5) gl_Position.xy += lfD / lfL * uEdge * 2.0 / uRes.xy * gl_Position.w;`)},s.customProgramCacheKey=()=>"edge";let r=new ge(i,s);return r.castShadow=!1,r.receiveShadow=!1,r.frustumCulled=!1,r.name="edge",r}var l0={hand:A0,star:Cw,bear:i=>Object.assign(i,{roughness:.06,envMapIntensity:1.5}),crawler:Pw,egg:i=>i.name==="goo"?Lw(i):Iw(i),ridge:Im},KA=new R,JA=new R,YA=new R,Fw=new R,ZA=new ze;function Nw(i){qc(rn,i)}var Uw=new R,Ow=new R;function qf(i){let e=Ot.lamp.value,t=Fw.set(i.x+i.w/2,0,i.y+i.h/2),n=Uw.copy(t).sub(e).normalize(),s=0;for(let r of[i.x,i.x+i.w])for(let a of[i.y,i.y+i.h])for(let o of[0,60])s=Math.max(s,n.angleTo(Ow.set(r,o,a).sub(e)));nt.position.copy(e),nt.target.position.copy(t),nt.angle=Math.min(1.45,s+.04),nt.target.updateMatrixWorld(),nt.updateMatrixWorld()}var c0=new Map;function kw(i){let e=c0.get(i);e||(e=new Vt(i),e.flipY=!1,e.colorSpace=en,e.minFilter=e.magFilter=wt,e.generateMipmaps=!1,e.wrapS=e.wrapT=qt,e.needsUpdate=!0,Ue&&Ue.initTexture(e),c0.set(i,e)),Ot.mask.value=e}var ci=4,P0=8,Pf={blending:xi,blendEquation:En,blendSrc:Qt,blendDst:Qt,blendSrcAlpha:Zr,blendDstAlpha:Qt},Xf={value:0},li={uPos:{value:[]},uDir:{value:[]},uCol:{value:[]},uCos:{value:[]},uFlash:{value:0}};for(let i=0;i<ci;i++)li.uPos.value.push(new R),li.uDir.value.push(new R(0,-1,0)),li.uCol.value.push(new R),li.uCos.value.push(new Qe(.99,1));var Lt={spots:[],beams:[],pool:null,glows:[],on:!1},Po=fa.sun.k,Io=fa.hemi.k,Bw=`varying vec3 vW;
void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,zw=`uniform vec3 uPos[${ci}]; uniform vec3 uDir[${ci}]; uniform vec3 uCol[${ci}]; uniform vec2 uCos[${ci}]; uniform float uFlash;
varying vec3 vW;
void main() {
  vec3 e = vec3(0.0);
  for (int i = 0; i < ${ci}; i++) {
    vec3 l = uPos[i] - vW; l /= length(l);
    float s = smoothstep(uCos[i].x, uCos[i].y, dot(-l, uDir[i]));   // inside its cone, softening toward its edge
    e += uCol[i] * (s * sqrt(s)) * max(l.y, 0.0);                   // brightest where the floor faces the lamp
  }
  e = vec3(1.0) - exp(-1.3 * e);                                      // light on light adds up, but never past white
  e += vec3(max(0.0, dot(e, vec3(0.3333)) - 0.38) * 0.35);           // where it's strongest it burns a little toward white
  e += uFlash * vec3(0.86, 0.9, 1.0);
  gl_FragColor = vec4(e, 0.0);
}`,I0=`varying vec3 vV; varying vec3 vN; varying vec3 vW; varying float vT;
void main() {
  vT = -position.y;                   // 0 at the lamp, 1 at the cone's far end
  vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz;
  vec4 v = viewMatrix * w; vV = v.xyz; vN = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * v;
}`,L0=`uniform vec3 uCol; uniform float uK; uniform float uTime;
varying vec3 vV; varying vec3 vN; varying vec3 vW; varying float vT;
float h3(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float n3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
void main() {
  float f = abs(dot(normalize(vN), normalize(-vV)));
  float core = f * f;                 // the most light through its middle, fading out at its edges
  float along = smoothstep(0.0, 0.05, vT) * pow(1.0 - vT, 1.5);   // strongest near the lamp, gone by its far end (no edge to it)
  vec3 p = vW * 0.02 + vec3(uTime * 0.07, uTime * 0.16, -uTime * 0.05);
  float haze = 0.35 + 1.1 * (0.62 * n3(p) + 0.38 * n3(p * 2.7 + 4.0));   // drifting smoke the light catches
  gl_FragColor = vec4(uCol * (uK * core * along * haze), 0.0);
}`;function h0(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,128,128),t.globalCompositeOperation="lighter";let n=t.createRadialGradient(64,64,0,64,64,64);if([[0,255],[.06,235],[.16,120],[.32,44],[.6,10],[1,0]].forEach(([r,a])=>n.addColorStop(r,`rgb(${a},${a},${a})`)),t.fillStyle=n,t.fillRect(0,0,128,128),i){t.save(),t.translate(64,64),t.scale(1,.05);let r=t.createRadialGradient(0,0,0,0,0,64);r.addColorStop(0,"rgb(130,130,130)"),r.addColorStop(.5,"rgb(30,30,30)"),r.addColorStop(1,"rgb(0,0,0)"),t.fillStyle=r,t.fillRect(-64,-64,128,128),t.restore()}let s=new An(e);return s.colorSpace=en,s.minFilter=s.magFilter=wt,s.generateMipmaps=!1,s}function Gw(){let i=h0(!0),e=h0(!1);for(let t=0;t<ci;t++){let n=new Xi(16777215,0,0,.2,.5,0);pt.add(n,n.target),Lt.spots.push(n);let s=new Wr(1,1,32,1,!0);s.translate(0,-.5,0);let r=new Nt(Object.assign({uniforms:{uCol:{value:new R},uK:{value:0},uTime:Xf},vertexShader:I0,fragmentShader:L0,transparent:!0,depthWrite:!1,side:vn},Pf)),a=new ge(s,r);a.frustumCulled=!1,a.visible=!1,a.renderOrder=5,pt.add(a),Lt.beams.push(a)}Lt.pool=new ge(new dn(1,1),new Nt(Object.assign({uniforms:li,vertexShader:Bw,fragmentShader:zw,transparent:!0,depthWrite:!1},Pf))),Lt.pool.rotation.x=-Math.PI/2,Lt.pool.visible=!1,Lt.pool.renderOrder=4,Lt.pool.frustumCulled=!1,pt.add(Lt.pool);for(let t=0;t<P0;t++){let n=new qa(new zr(Object.assign({map:t<ci?i:e,transparent:!0,depthWrite:!1,depthTest:t<ci,toneMapped:!1},Pf)));n.visible=!1,n.renderOrder=6,n.frustumCulled=!1,pt.add(n),Lt.glows.push(n)}}var va=new R,is=new R,As=new R,D0=new R(0,-1,0);function Hw(i,e){if(!i){if(!Lt.on)return;Lt.on=!1,Lt.pool.visible=!1;for(let n of Lt.beams)n.visible=!1;for(let n of Lt.glows)n.visible=!1;for(let n of Lt.spots)n.intensity=0;nt.intensity=Po,Pn.intensity=Io,li.uFlash.value=0;return}Lt.on=!0,Xf.value=performance.now()/1e3%600,va.setFromMatrixPosition(rn.matrixWorld),Lt.pool.visible=!0,Lt.pool.scale.set(e.w,e.h,1),Lt.pool.position.set(e.x+e.w/2,.1,e.y+e.h/2);let t=1-i.Z/va.y;i.spots.forEach((n,s)=>{let r=Lt.spots[s],a=Lt.beams[s],o=Lt.glows[s],[l,c,h]=n.col;is.set(n.x,0,n.y).sub(va).multiplyScalar(t).add(va),r.position.copy(is),r.target.position.set(n.ax,0,n.ay),r.angle=n.ang,r.penumbra=.5,r.color.setRGB(l,c,h,We),r.intensity=n.k*i.model,r.updateMatrixWorld(),r.target.updateMatrixWorld(),As.copy(r.target.position).sub(is);let u=As.length();As.divideScalar(u),li.uPos.value[s].copy(is),li.uDir.value[s].copy(As),li.uCos.value[s].set(Math.cos(n.ang),Math.cos(n.ang*.62)),li.uCol.value[s].set(l,c,h).multiplyScalar(n.k*i.pool);let f=u*1.6,d=Math.tan(n.ang)*f;a.visible=n.k>.01,a.position.copy(is),a.quaternion.setFromUnitVectors(D0,As),a.scale.set(d,f,d),a.material.uniforms.uCol.value.set(l,c,h),a.material.uniforms.uK.value=n.k*i.haze,o.visible=n.k>.01,o.position.copy(is),o.scale.setScalar(i.flare*(.55+.6*n.k)),o.material.color.setRGB(.55+.45*l,.55+.45*c,.55+.45*h).multiplyScalar(Math.min(1,.25+.75*n.k))});for(let n=ci;n<P0;n++){let s=i.glows&&i.glows[n-ci],r=Lt.glows[n];r.visible=!!s&&s.k>.01,r.visible&&(r.position.set(s.x,s.z||1,s.y),r.scale.setScalar(s.r),r.material.color.setRGB(s.col[0],s.col[1],s.col[2]).multiplyScalar(s.k))}li.uFlash.value=i.flash*.2,nt.intensity=Po*i.sun,Pn.intensity=Io*i.sun+i.flash*.9}async function F0(i,e={}){if(!Ue||!Ke)throw new Error("the 3D arena has not started");let t=window.LFArenaKit,n=t?t.QUALITY[e.quality||t.quality()]:null;Df=null;try{await Ke.set(i,{W:e.W||400,H:e.H||Ke.H,quality:n,assets:window.LFArenaAssets&&LFArenaAssets.assets||{}})}catch(r){throw Df=String(r&&r.message||r),Kf(),r}let s=ws({hemi:Pn,sun:nt,scene:pt,renderer:Ue,LIT:Ot},i.lighting,fa);Po=s.sun,Io=s.hemi,ya.copy(Pn.color),_a.copy(nt.color),Ke.group.visible=!0,Ke.bake.visible=!1,Wn=!0;try{Ke.live.traverse(r=>{r.frustumCulled=!1}),await Ue.compileAsync(Ke.group,rn,pt),Ke.live.traverse(r=>{r.frustumCulled=!r.isPoints&&r.name!=="pools"&&!(r.parent&&r.parent.userData.asset)})}catch{}e.W&&e.H&&(Ot.board.value.set(e.W,e.H),qf(Jf(e.W,e.H)));try{jf()}catch{}return Yf()}var qn={map:{value:null},mat:{value:new ze},on:{value:0},size:{value:new Qe(2048,2048)}},ba=null,u0=-1,rs=[],kf=new Float32Array(7),Vw=`
vLfS = uLfRSM * vec4(vLfW + inverseTransformDirection(transformedNormal, viewMatrix) * 0.6, 1.0);   // (pushed out along its face, as the light's own shadows are)
`,Ww=`
uniform sampler2DShadow uLfRS; uniform mat4 uLfRSM; uniform float uLfRSOn; uniform vec2 uLfRSSize; varying vec4 vLfS;
float lfRoomShadow() {                // 1 lit, 0 in the room's shadow
  if (uLfRSOn < 0.5) return 1.0;
  vec3 c = vLfS.xyz / vLfS.w; c.z -= 0.0004;
  if (c.x < 0.0 || c.x > 1.0 || c.y < 0.0 || c.y > 1.0 || c.z > 1.0) return 1.0;
  float a = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) * 6.28318531;
  vec2 r = 2.5 / uLfRSSize; float s = 0.0;
  for (int i = 0; i < 5; i++) { float th = float(i) * 2.399963 + a; s += texture(uLfRS, vec3(c.xy + vec2(cos(th), sin(th)) * sqrt((float(i) + 0.5) / 5.0) * r, c.z)); }
  return s * 0.2;
}
`,f0=new WeakSet;function qw(i){if(!i||!i.isMeshStandardMaterial||f0.has(i))return i;f0.add(i);let e=i.onBeforeCompile,t=i.customProgramCacheKey();return i.onBeforeCompile=(n,s)=>{e.call(i,n,s),Object.assign(n.uniforms,{uLfRS:qn.map,uLfRSM:qn.mat,uLfRSOn:qn.on,uLfRSSize:qn.size}),n.vertexShader=`uniform mat4 uLfRSM; varying vec4 vLfS;
`+n.vertexShader.replace("#include <shadowmap_vertex>",Vw+"#include <shadowmap_vertex>"),n.fragmentShader=Ww+n.fragmentShader.replace("#include <lights_fragment_begin>",`float lfRS = lfRoomShadow();
`+ot.lights_fragment_begin.replace("? getShadow( spotShadowMap[ i ]","? lfRS * getShadow( spotShadowMap[ i ]"))},i.customProgramCacheKey=()=>t+"|roomshade",i}var Xw={[vn]:jt,[jt]:vn,[kt]:kt},If={};function d0(i,e){let t=i.side+"|"+i.shadowSide+"|"+e;return If[t]||(If[t]=e?new Ft({colorWrite:!1,side:i.shadowSide!=null?i.shadowSide:Xw[i.side]}):Object.assign(new Ft({colorWrite:!1,depthWrite:!1,side:i.side}),{shadowSide:i.shadowSide})),If[t]}function jw(){Ke.version!==u0&&(u0=Ke.version,rs=[],kf.fill(NaN),Ke.live.traverse(i=>{if(!(!i.isMesh||!i.castShadow)){for(let e=i;e;e=e.parent)if(e.userData.moves)return;rs.push(i),i.castShadow=!1}}))}function N0(i,e,t){let n=[],s=[];for(let a of pt.children)a!==Ke.group&&a!==t&&!a.isLight&&a!==nt.target&&a.visible&&(n.push(a),a.visible=!1);Ke.bake.visible&&(n.push(Ke.bake),Ke.bake.visible=!1);let r=new Set(rs);Ke.live.traverse(a=>{(a.isMesh||a.isPoints||a.isSprite)&&a.visible&&!r.has(a)&&(n.push(a),a.visible=!1)});for(let a of rs)s.push([a,a.material]),a.material=Array.isArray(a.material)?a.material.map(o=>d0(o,e)):d0(a.material,e);try{i()}finally{for(let a of n)a.visible=!0;for(let[a,o]of s)a.material=o}}function jf(){if(jw(),!rs.length||!nt.castShadow){qn.on.value=0;return}nt.shadow.updateMatrices(nt);let i=nt.position,e=nt.target.position,t=[i.x,i.y,i.z,e.x,e.y,e.z,nt.angle];if(t.every((o,l)=>Math.abs(o-kf[l])<.001))return;kf.set(t);let n=nt.shadow.mapSize.x;if(!ba||ba.width!==n){ba&&ba.dispose();let o=new Jn(n,n,Fn);o.format=ni,o.compareFunction=xo,o.minFilter=o.magFilter=wt,ba=new ln(n,n,{depthTexture:o}),qn.map.value=o,qn.size.value.set(n,n)}qn.mat.value.copy(nt.shadow.matrix);let s=Ue.getRenderTarget(),r=Ue.shadowMap.autoUpdate,a=Ke.live.visible;Ue.shadowMap.autoUpdate=!1,Ke.live.visible=!0,Es(!1);try{N0(()=>{Ue.setRenderTarget(ba),Ue.clear(),Ue.render(pt,nt.shadow.camera)},!0)}finally{Ue.setRenderTarget(s),Ue.shadowMap.autoUpdate=r,Ke.live.visible=a}qn.on.value=1}var ft={tex:null,rt:null,mesh:null,key:new Float64Array(40).fill(NaN),prev:new Float64Array(40).fill(NaN),cur:new Float64Array(40),on:!1,n:0,hid:[],ok:!0};function Kw(){let i=new vt;i.setAttribute("position",new et(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let e=new Nt({uniforms:{uC:{value:null},uD:{value:null}},depthTest:!0,depthWrite:!0,depthFunc:Lr,blending:Ji,toneMapped:!1,vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform sampler2D uC; uniform sampler2D uD;
void main() { ivec2 p = ivec2(gl_FragCoord.xy); gl_FragColor = texelFetch(uC, p, 0); gl_FragDepth = texelFetch(uD, p, 0).r; }`});return ft.mesh=new ge(i,e),ft.mesh.frustumCulled=!1,ft.mesh.renderOrder=-1e9,ft.mesh.visible=!1,ft.mesh.name="room:still",ft.mesh}var Jw=i=>{for(let e=i;e;e=e.parent)if(e.userData.moves)return!0;return!1};function Es(i){if(ft.on!==i)if(ft.on=i,ft.mesh.visible=i,i){ft.hid=[];for(let e of Ke.live.children)e.visible&&!Jw(e)&&(e.visible=!1,ft.hid.push(e))}else{for(let e of ft.hid)e.visible=!0;ft.hid=[]}}function Yw(i,e,t){if(!i||!Wn||!ft.ok)return Es(!1);let n=ft.cur,s=nt.position,r=nt.target.position;n.set(rn.projectionMatrix.elements,0),n.set(rn.matrixWorldInverse.elements,16),n[32]=e,n[33]=t,n[34]=Ke.version,n[35]=nt.castShadow?1:0,n[36]=s.x+3*s.y+7*s.z,n[37]=r.x+3*r.y+7*r.z,n[38]=nt.angle,n[39]=Ue.toneMappingExposure;let a=(o,l)=>{for(let c=0;c<40;c++)if(!(Math.abs(o[c]-l[c])<1e-6))return!1;return!0};if(!a(n,ft.key)){let o=a(n,ft.prev);if(ft.prev.set(n),!o)return Es(!1);try{Zw(e,t),ft.key.set(n)}catch(l){return ft.ok=!1,console.warn("[arena] the room is drawn live:",l),Es(!1)}}Es(!0)}function Zw(i,e){(!ft.tex||ft.tex.image.width!==i||ft.tex.image.height!==e)&&(ft.tex&&ft.tex.dispose(),ft.rt&&ft.rt.dispose(),ft.tex=new Ya(i,e),ft.rt=new ln(i,e,{format:ta,depthTexture:new Jn(i,e,Fn)}),ft.mesh.material.uniforms.uC.value=ft.tex,ft.mesh.material.uniforms.uD.value=ft.rt.depthTexture),Es(!1);let t=pt.children.map(r=>[r,r.visible]),n=[],s=oi.intensity;for(let r of pt.children)r!==Ke.group&&!r.isLight&&r!==nt.target&&(r.visible=!1);Ke.live.traverse(r=>{r!==Ke.live&&r.visible&&r.userData.moves&&(n.push(r),r.visible=!1)}),oi.intensity=0;try{Ue.setRenderTarget(null),Ue.render(pt,rn),Ue.copyFramebufferToTexture(ft.tex),Ue.setRenderTarget(ft.rt),Ue.render(pt,rn)}finally{Ue.setRenderTarget(null),oi.intensity=s;for(let[r,a]of t)r.visible=a;for(let r of n)r.visible=!0}ft.n++}function $w(i){if(!Ke||!Ke.spec)return;if(!i)return Kf();let e=ws({hemi:Pn,sun:nt,scene:pt,renderer:Ue,LIT:Ot},Ke.spec.lighting,fa);Po=e.sun,Io=e.hemi,ya.copy(Pn.color),_a.copy(nt.color),Ke.group.visible=!0,Ke.bake.visible=!1,Wn=!0}function Kf(){if(!Ke)return;Ke.group.visible=!1,Wn=!1;let i=ws({hemi:Pn,sun:nt,scene:pt,renderer:Ue,LIT:Ot},null,fa);Po=i.sun,Io=i.hemi,ya.copy(Pn.color),_a.copy(nt.color)}function Jf(i,e){return{x:-120,y:-230,w:i+240,h:e+330}}var Ei=null;function Qw(i){if(!Wn)return null;let{W:e,H:t}=i,n=i.k||2,s=Math.max(16,Math.round(e*n)),r=Math.max(16,Math.round(t*n));Math.abs(Ke.H-t)>.01&&Ke.resize(t),Es(!1),i.lamp&&Ot.lamp.value.set(i.lamp[0],i.lamp[2],i.lamp[1]),Ot.board.value.set(e,t),qf(Jf(e,t)),Ei=Ei||new bi(-1,1,1,-1,1,3e3),Object.assign(Ei,{left:-e/2,right:e/2,top:t/2,bottom:-t/2}),Ei.updateProjectionMatrix(),Ei.position.set(e/2,1500,t/2),Ei.up.set(0,0,-1),Ei.lookAt(e/2,0,t/2),Ei.updateMatrixWorld(),jf();let a=pt.children.map(b=>[b,b.visible]);for(let b of pt.children)b!==Ke.group&&!b.isLight&&b!==nt.target&&(b.visible=!1);Ke.live.visible=!1,Ke.bake.visible=!0;let o=Ue.domElement,l=o.width,c=o.height,h=document.createElement("canvas"),u=Ue.autoClear,f=zt.position.clone(),d=zt.scale.clone(),g=qn.on.value;h.width=s,h.height=r,qn.on.value=0;try{if(Ue.setSize(s,r,!1),Ue.render(pt,Ei),rs.length&&nt.castShadow){Ke.live.visible=!0,zt.visible=!0,zt.scale.set(e,t,1),zt.position.set(e/2,.05,t/2);for(let b of rs)b.castShadow=!0;Ue.autoClear=!1;try{N0(()=>Ue.render(pt,Ei),!1,zt)}finally{for(let b of rs)b.castShadow=!1}}h.getContext("2d").drawImage(o,0,0)}finally{Ue.autoClear=u,Ue.setSize(l,c,!1),qn.on.value=g,zt.position.copy(f),zt.scale.copy(d);for(let[b,m]of a)b.visible=m;Ke.live.visible=!0,Ke.bake.visible=!1,Ke.rest()}return h}function Yf(){return Ke?{on:Wn,id:Ke.spec&&Ke.spec.id,H:Ke.H,stats:Ke.stats(),painted:Ke.painted,errors:Ke.errors.slice(),err:Df,made:Ke.made.map(i=>i.kind+":"+(i.obj.name||"")),shadows:{baked:rs.length,live:(()=>{let i=0;return Ke.live.traverse(e=>{e.isMesh&&e.castShadow&&i++}),i})(),map:qn.on.value===1},still:{on:ft.on,drawn:ft.n,live:Ke.live.children.filter(i=>i.visible).length},light:Wn?{sun:+nt.intensity.toFixed(2),hemi:+Pn.intensity.toFixed(2),exposure:Ue.toneMappingExposure,sunK:Ot.k.value}:null}:null}function U0(i){if(!ur||g0.isOpen()&&!i.lab)return!1;let[e,t]=i.px,n=Ue.domElement;if((n.width!==e||n.height!==t)&&Ue.setSize(e,t,!1),i.aim?i.aim(rn):Nw(i.cam),i.light){let a=i.light;Ot.lamp.value.set(a.lamp[0],a.lamp[2],a.lamp[1]),Ot.board.value.set(a.board[0],a.board[1])}if(Wn&&i.light){let a=i.light.board;Math.abs(Ke.H-a[1])>.01&&Ke.resize(a[1])}if(qf(Wn&&i.light?Jf(i.light.board[0],i.light.board[1]):i.floor),i.mood){let a=i.mood;xa.setRGB(a[0],a[1],a[2],We),Pn.color.copy(ya).lerp(xa,a[3]),nt.color.copy(_a).lerp(xa,a[3]*.6),Tf=!0}else Tf&&(Pn.color.copy(ya),nt.color.copy(_a),Tf=!1);if(Hw(i.club,i.floor),i.blast){let a=i.blast;oi.position.set(a[0],a[2],a[1]),oi.intensity=a[3],oi.distance=a[4],a[5]?oi.color.setRGB(a[5][0],a[5][1],a[5][2]):oi.color.setHex(16756838)}else oi.intensity=0;for(Zc=performance.now(),Lo.value=Zc/1e3,C0.value.set(e,t,0),R0.value=1.4*(n.clientWidth?e/n.clientWidth:1);Ff.length;)Ff.shift()();let s=Wn&&i.light?{x:0,y:0,w:i.light.board[0],h:i.light.board[1]}:i.floor;if(ss.scale.set(s.w,s.h,1),ss.position.set(s.x+s.w/2,0,s.y+s.h/2),zt.scale.set(s.w,s.h,1),zt.position.set(s.x+s.w/2,.05,s.y+s.h/2),Wn){let a=Zc/1e3,o=Af?Math.min(.1,a-Af):0;Af=a,Ke.update(a,o,t/2),jf()}if(Wn?Yw(i.still,e,t):Es(!1),ft.on){let a=i.floor;zt.scale.set(a.w,a.h,1),zt.position.set(a.x+a.w/2,.05,a.y+a.h/2)}let r=Vn.stamp=(Vn.stamp||0)+1;Hf.set(i.things);for(let a of i.things){let o=Vn.get(a.key);if(o&&o.name!==a.m&&(pt.remove(o.hold),o=null),!o){if(o=zf(a.m),!o)continue;Vn.set(a.key,o)}if(o.seen=r,o.hold.visible=!0,o.made){o.made.pose?o.made.pose(o,a):(o.hold.position.set(a.x,a.z||0,a.y),o.hold.rotation.set(0,-(a.yaw||0),0),o.hold.scale.setScalar(a.s||1));continue}o.hold.position.set(a.x,a.z||0,a.y),o.hold.rotation.set(a.pitch||0,-(a.yaw||0),-(a.roll||0),"YXZ"),a.sc?o.hold.scale.set(a.sc[0],a.sc[1],a.sc[2]):o.hold.scale.setScalar(a.s||1),Qc[a.m]&&Qc[a.m](o,a.pose||{},a);let l=a.seamCol||eh[a.m]||eh.crawler;for(let c of o.mats){c.m.color.copy(c.color),a.tint&&a.tint[3]>0&&c.m.color.lerp(xa.setRGB(a.tint[0],a.tint[1],a.tint[2],We),a.tint[3]),c.emissive&&(c.m.emissive.copy(c.emissive),a.glow&&c.m.emissive.add(xa.setRGB(a.glow[0],a.glow[1],a.glow[2],We))),c.m.emissiveIntensity=c.ei*(a.light==null?1:a.light)*(c.o.userData.lk==null?1:c.o.userData.lk),c.m.userData.eat&&Fm(c.m.userData.eat,a,Um()),c.m.userData.seam&&c.m.userData.seam.value.setRGB(l[0],l[1],l[2],We).multiplyScalar(a.seam==null?.55:a.seam);let h=a.alpha==null?1:a.alpha,u=c.tr||h<1;u!==c.m.transparent&&(c.m.transparent=u,c.m.needsUpdate=!0),c.m.opacity=c.op*h}}for(let[a,o]of Vn)o.seen!==r&&(pt.remove(o.hold),Vn.delete(a));return fr&&(m0=fr.draw(i.fx,i.floor)),Ue.render(pt,rn),!0}var xa=new De;function eS(i,e,t=0){let n=new R(i,t,e).project(rn),s=Ue.domElement;return{x:(n.x+1)/2*s.width,y:(1-n.y)/2*s.height}}function tS(i){let e=Ci[i];return e?e.size:[1,1,1]}function nS(i){return!!(Ci[i]||hi[i])}var O0=new R,iS=new R,sS=new R;function rS(i){let e=Vn.get(i),t=e&&Ci[e.name];if(!t||!t.top)return null;e.hold.updateMatrixWorld(!0);let n=O0.copy(t.top).applyMatrix4(e.root.matrixWorld),s=iS.setFromMatrixPosition(e.hold.matrixWorld),r=sS.setFromMatrixPosition(rn.matrixWorld).sub(s).normalize(),a=n.x,o=n.z,l=n.y;return n.sub(s).normalize().dot(r)>-.15?{x:a,y:o,z:l}:null}function aS(i){let e=Vn.get(i),t=e&&e.cannon;return!t||!t.build?null:(e.hold.updateMatrixWorld(!0),{building:t.build.visible,whole:t.whole.visible,parts:t.parts.map((n,s)=>{let r=O0.setFromMatrixPosition(n.matrixWorld);return{name:ns[s],x:r.x,y:r.z,z:r.y,lk:n.children[0].userData.lk}})})}var Hn=new R;function oS(i){let e=Vn.get(i),t=e&&e.cs;if(!t)return null;e.hold.updateMatrixWorld(!0);let n=Uf.copy(e.root.matrixWorld).multiply(Bf),s=a=>(Hn.copy(a).applyMatrix4(n),[Hn.x,Hn.z,Hn.y]),r=e.mats.find(a=>a.m.userData.fill);return{feet:t.foot.map(s),tips:t.tips.map(s),down:t.down.slice(),walking:t.w,air:t.air,fill:r?r.m.userData.fill.value:null,yaw:t.yaw,sac:t.sac,bands:Do.crawler.plates.map(a=>{let o=e.bones[a.bone];return o?(o.bone.updateMatrixWorld(!0),Hn.setFromMatrixPosition(o.bone.matrixWorld),[Hn.x,Hn.z,Hn.y]):null})}}function lS(i){let e=Vn.get(i),t=e&&e.cs;if(!t||t.fx==null)return null;let n=e.hold.position,s=Hn.set(0,12,-66).applyQuaternion(e.hold.quaternion).multiplyScalar(t.s).add(n);return{x:n.x,y:n.z,z:n.y,yaw:t.yaw,pitch:t.pit,roll:t.rol,ground:t.ground,up:t.up,jaw:[s.x,s.z,s.y],speed:Math.hypot(t.fxV||0,t.fyV||0)}}var ts=null,Gn=null,cr=null,p0={},cS=new ze().makeScale(1e-4,1e-4,1e-4),hS=new ze;function uS(i){ts||(ts=new pi,ts.environment=Lf,ts.environmentIntensity=pt.environmentIntensity,ts.add(new Xr(15923199,9076856,.72)),cr=new Xi(16774890,2.3,0,1,0,0),ts.add(cr,cr.target),Gn=new bi(-1,1,1,-1,1,5e3));let e=p0[i.m]||(p0[i.m]=zf(i.m,!1));if(e.hold.parent!==ts&&ts.add(e.hold),e.cs=null,Qc[i.m]&&Qc[i.m](e,Object.assign({snap:!0,time:0},i.pose||{}),null),i.m==="crawler"&&i.part&&i.part!=="all"){let p=_=>_==="sac"||/^P\d$/.test(_),v=Do.crawler.ped;for(let _ of Object.keys(e.bones))_!=="root"&&p(_)!==(i.part==="abd")&&_0(e.bones,_,ar(hS.copy(cS),v))}for(let p of e.mats)p.m.userData.seam&&p.m.userData.seam.value.setRGB(...eh[i.m]||eh.crawler,We).multiplyScalar(i.seam==null?.55:i.seam),p.m.userData.fill&&i.fill!=null&&(p.m.userData.fill.value=i.fill);let t=(i.el==null?50:i.el)*Math.PI/180,n=(i.az||0)*Math.PI/180,s=i.at||[0,0,0],r=(p,v,_)=>new R(p,_,-v),a=r(...s),o=r(Math.sin(n)*Math.cos(t),-Math.cos(n)*Math.cos(t),Math.sin(t)),[l,c]=i.px,h=i.span||160;Gn.left=-h/2,Gn.right=h/2,Gn.top=h*c/l/2,Gn.bottom=-h*c/l/2,Gn.position.copy(a).addScaledVector(o,1500),Gn.up.set(0,1,0),Gn.lookAt(a),Gn.updateProjectionMatrix(),Gn.updateMatrixWorld();let u=new R().setFromMatrixColumn(Gn.matrixWorld,0);cr.position.copy(a).addScaledVector(u,-700).addScaledVector(new R(0,1,0),1100).addScaledVector(o,350),cr.target.position.copy(a),cr.updateMatrixWorld(),cr.target.updateMatrixWorld();let f=Ue.domElement,d=[f.width,f.height],g=Ue.getClearAlpha();Ue.setSize(l,c,!1),Ue.setClearColor(0,0),e.hold.updateMatrixWorld(!0),Ue.render(ts,Gn);let b=document.createElement("canvas");return b.width=l,b.height=c,b.getContext("2d").drawImage(f,0,0),Ue.setSize(d[0],d[1],!1),Ue.setClearColor(0,g),{cv:b,where:(p,v,_)=>{let x=r(p,v,_).project(Gn);return[(x.x+1)/2*l,(1-x.y)/2*c]}}}function fS(){return{ready:ur,warmed:v0,floorPic:!!(ss&&ss.material.map),error:$c&&String($c),models:Object.keys(Ci),live:Vn.size,calls:Ue?Ue.info.render.calls:0,programs:Ue&&Ue.info.programs?Ue.info.programs.length:0,tris:Ue?Ue.info.render.triangles:0,things:[...Vn.values()].map(i=>i.name),fx:m0,fxHalf:fr?fr.half:null,club:Lt.on?Lt.spots.map(i=>+i.intensity.toFixed(2)):null,room:Yf()}}window.LFArena3D={start:qM,add:XM,draw:U0,project:eS,info:fS,size:tS,tip:rS,has:nS,lightMask:kw,parts:aS,legs:oS,seen:lS,ground:(i,e)=>Hf.at(i,e),bits:cw,portrait:uS,rig:i=>Do[i]||null,cannonParts:ns,figure:yw,fx:!0,lab:g0,room:{set:F0,show:$w,clear:Kf,bake:Qw,info:Yf,get on(){return Wn},get built(){return!!(Ke&&Ke.spec)},get dbg(){return{ROOM:Ke,scene:pt,hemi:Pn,sun:nt,R:Ue,LIT:Ot}}},get ready(){return ur},get error(){return $c},get sunK(){return Ot.k.value},set sunK(i){Ot.k.value=i},set shadows(i){nt&&(nt.castShadow=!!i)},get shadows(){return!!(nt&&nt.castShadow)},set still(i){ft.ok=!!i},get still(){return ft.ok}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
