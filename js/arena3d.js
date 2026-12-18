/* Bad Chemistry's 3D arena, built by tools/arena3d/build.mjs from tools/arena3d/arena3d.mjs with three.js 0.187.0 (MIT, notice at the end). Don't edit: rebuild. */
(()=>{var Ym=0,xf=1,Jm=2;var bf=0,Tr=1,Zm=2,Ia=3,Fn=0,jt=1,Nt=2,vs=0,La=1,ys=2,vf=3,yf=4,mn=5;var Yt=100,$m=101,Qm=102,e0=103,t0=104,Er=200,Ut=201,n0=202,i0=203,_f=204,fn=205,s0=206,r0=207,a0=208,o0=209,l0=210,c0=211,h0=212,u0=213,f0=214,wc=0,ua=1,Sc=2,fa=3,Ac=4,Tc=5,Ec=6,Rc=7,Qc=0,d0=1,p0=2,ti=0,Mf=1,wf=2,Sf=3,Af=4,Tf=5,Ef=6,Bi=7,sf="attached",m0="detached",Rf=300,Rr=301,Da=302,eh=303,th=304,Sn=1e3,on=1001,da=1002,tn=1003,nh=1004;var Cr=1005;var xt=1006,Fa=1007;var dn=1008;var Nn=1009,Cf=1010,Pf=1011,Na=1012,ih=1013,Yn=1014,ni=1015,Tn=1016,sh=1017,rh=1018,Pr=1020,If=35902,Lf=35899,Df=1021,Ff=1022,Jn=1023,_i=1026,_s=1027,Ua=1028,ah=1029,Ws=1030,oh=1031;var lh=1033,hl=33776,ul=33777,fl=33778,dl=33779,ch=35840,hh=35841,uh=35842,fh=35843,dh=36196,ph=37492,mh=37496,gh=37488,xh=37489,pl=37490,bh=37491,vh=37808,yh=37809,_h=37810,Mh=37811,wh=37812,Sh=37813,Ah=37814,Th=37815,Eh=37816,Rh=37817,Ch=37818,Ph=37819,Ih=37820,Lh=37821,Dh=36492,Fh=36494,Nh=36495,Uh=36283,Oh=36284,ml=36285,kh=36286,Bh=2200,zh=2201,g0=2202,mr=2300,gr=2301,_c=2302,rf=2303,ur=2400,fr=2401,Lo=2402,Gh=2500,x0=2501,Nf=0,gl=1,Oa=2,b0=3200,Uf=3201;var xl=0,v0=1,Jt="",We="srgb",Gn="srgb-linear",Do="linear",Ft="srgb";var Mc=7680;var y0=519,_0=512,M0=513,w0=514,bl=515,S0=516,A0=517,Of=518,kf=519,Bf=35044,Ms=35048;var zf="300 es",hi=2e3,pa=2001;function gb(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function xb(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ma(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function T0(){let i=ma("canvas");return i.style.display="block",i}var tm={},ga=null;function Fo(...i){let e="THREE."+i.shift();ga?ga("log",e,...i):console.log(e,...i)}function E0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function st(...i){i=E0(i);let e="THREE."+i.shift();if(ga)ga("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ut(...i){i=E0(i);let e="THREE."+i.shift();if(ga)ga("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function pr(...i){let e=i.join(" ");e in tm||(tm[e]=!0,st(...i))}function R0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var C0={[wc]:wc,[Sc]:Ec,[Ac]:Ac,[fa]:Tc,[ua]:ua,[Ec]:Sc,[Rc]:Rc,[Tc]:fa},Mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nm=1234567,Ro=Math.PI/180,xr=180/Math.PI;function Si(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]+"-"+Pn[e&255]+Pn[e>>8&255]+"-"+Pn[e>>16&15|64]+Pn[e>>24&255]+"-"+Pn[t&63|128]+Pn[t>>8&255]+"-"+Pn[t>>16&255]+Pn[t>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function yt(i,e,t){return Math.max(e,Math.min(t,i))}function Gf(i,e){return(i%e+e)%e}function bb(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function vb(i,e,t){return i!==e?(t-i)/(e-i):0}function Co(i,e,t){return(1-t)*i+t*e}function yb(i,e,t,n){return Co(i,e,1-Math.exp(-t*n))}function _b(i,e=1){return e-Math.abs(Gf(i,e*2)-e)}function Mb(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function wb(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Sb(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ab(i,e){return i+Math.random()*(e-i)}function Tb(i){return i*(.5-Math.random())}function Eb(i){i!==void 0&&(nm=i);let e=nm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Rb(i){return i*Ro}function Cb(i){return i*xr}function Pb(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Ib(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Vf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Lb(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*h,o*c);break;default:st("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Vh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hf(i,e){if(e.constructor===Float32Array)return i;let t=Vh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Wf(i,e){if(e.constructor===Float32Array)return i;let t=Vh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Hh={DEG2RAD:Ro,RAD2DEG:xr,generateUUID:Si,clamp:yt,euclideanModulo:Gf,mapLinear:bb,inverseLerp:vb,lerp:Co,damp:yb,pingpong:_b,smoothstep:Mb,smootherstep:wb,randInt:Sb,randFloat:Ab,randFloatSpread:Tb,seededRandom:Eb,degToRad:Rb,radToDeg:Cb,isPowerOfTwo:Pb,ceilPowerOfTwo:Ib,floorPowerOfTwo:Vf,setQuaternionFromProperEuler:Lb,normalize:Wf,denormalize:Hf},Jf=class Jf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Jf.prototype.isVector2=!0;var Ie=Jf,Ct=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==f||c!==d||h!==p){let g=l*f+c*d+h*p+u*x;g<0&&(f=-f,d=-d,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let b=Math.acos(g),_=Math.sin(b);m=Math.sin(m*b)/_,o=Math.sin(o*b)/_,l=l*m+f*o,c=c*m+d*o,h=h*m+p*o,u=u*m+x*o}else{l=l*m+f*o,c=c*m+d*o,h=h*m+p*o,u=u*m+x*o;let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-o*d,e[t+2]=c*p+h*d+o*f-l*u,e[t+3]=h*p-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:st("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Zf=class Zf{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(im.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(im.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Cu.copy(this).projectOnVector(e),this.sub(Cu)}reflect(e){return this.sub(Cu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Zf.prototype.isVector3=!0;var E=Zf,Cu=new E,im=new Ct,$f=class $f{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=s[0],g=s[3],m=s[6],b=s[1],_=s[4],v=s[7],w=s[2],S=s[5],y=s[8];return r[0]=a*x+o*b+l*w,r[3]=a*g+o*_+l*S,r[6]=a*m+o*v+l*y,r[1]=c*x+h*b+u*w,r[4]=c*g+h*_+u*S,r[7]=c*m+h*v+u*y,r[2]=f*x+d*b+p*w,r[5]=f*g+d*_+p*S,r[8]=f*m+d*v+p*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=t*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return pr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pu.makeScale(e,t)),this}rotate(e){return pr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pu.makeRotation(-e)),this}translate(e,t){return pr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};$f.prototype.isMatrix3=!0;var pt=$f,Pu=new pt,sm=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rm=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Db(){let i={enabled:!0,workingColorSpace:Gn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ft&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ft&&(s.r=ha(s.r),s.g=ha(s.g),s.b=ha(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Jt?Do:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gn]:{primaries:e,whitePoint:n,transfer:Do,toXYZ:sm,fromXYZ:rm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:e,whitePoint:n,transfer:Ft,toXYZ:sm,fromXYZ:rm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:We}}}),i}var wt=Db();function cs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ha(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Xr,Cc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Xr===void 0&&(Xr=ma("canvas")),Xr.width=e.width,Xr.height=e.height;let s=Xr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Xr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ma("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=cs(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(cs(t[n]/255)*255):t[n]=cs(t[n]);return{data:t,width:e.width,height:e.height}}else return st("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Fb=0,br=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Fb++}),this.uuid=Si(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Iu(s[a].image)):r.push(Iu(s[a]))}else r=Iu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Iu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Cc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(st("Texture: Unable to serialize Texture."),{})}var Nb=0,Lu=new E,Wt=class i extends Mi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=on,s=on,r=xt,a=dn,o=Jn,l=Nn,c=i.DEFAULT_ANISOTROPY,h=Jt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nb++}),this.uuid=Si(),this.name="",this.source=new br(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lu).x}get height(){return this.source.getSize(Lu).y}get depth(){return this.source.getSize(Lu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){st(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){st(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Sn:e.x=e.x-Math.floor(e.x);break;case on:e.x=e.x<0?0:1;break;case da:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Sn:e.y=e.y-Math.floor(e.y);break;case on:e.y=e.y<0?0:1;break;case da:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=Rf;Wt.DEFAULT_ANISOTROPY=1;var Qf=class Qf{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,v=(d+1)/2,w=(m+1)/2,S=(h+f)/4,y=(u+x)/4,M=(p+g)/4;return _>v&&_>w?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=S/n,r=y/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=M/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=y/r,s=M/r),this.set(n,s,r,t),this}let b=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(u-x)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Qf.prototype.isVector4=!0;var at=Qf,Pc=class extends Mi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Wt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new br(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends Pc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},No=class extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ic=class extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var $c=class $c{constructor(e,t,n,s,r,a,o,l,c,h,u,f,d,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,d,p,x,g)}set(e,t,n,s,r,a,o,l,c,h,u,f,d,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $c().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/jr.setFromMatrixColumn(e,0).length(),r=1/jr.setFromMatrixColumn(e,1).length(),a=1/jr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f+x*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,p=c*h,x=c*u;t[0]=f-x*o,t[4]=-a*u,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=x-f*u,t[8]=p*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-x*u}else if(e.order==="XZY"){let f=a*l,d=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=a*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=o*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ub,e,Ob)}lookAt(e,t,n){let s=this.elements;return $n.subVectors(e,t),$n.lengthSq()===0&&($n.z=1),$n.normalize(),Ds.crossVectors(n,$n),Ds.lengthSq()===0&&(Math.abs(n.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),Ds.crossVectors(n,$n)),Ds.normalize(),ql.crossVectors($n,Ds),s[0]=Ds.x,s[4]=ql.x,s[8]=$n.x,s[1]=Ds.y,s[5]=ql.y,s[9]=$n.y,s[2]=Ds.z,s[6]=ql.z,s[10]=$n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],b=n[3],_=n[7],v=n[11],w=n[15],S=s[0],y=s[4],M=s[8],N=s[12],A=s[1],I=s[5],O=s[9],L=s[13],R=s[2],k=s[6],J=s[10],G=s[14],H=s[3],z=s[7],V=s[11],U=s[15];return r[0]=a*S+o*A+l*R+c*H,r[4]=a*y+o*I+l*k+c*z,r[8]=a*M+o*O+l*J+c*V,r[12]=a*N+o*L+l*G+c*U,r[1]=h*S+u*A+f*R+d*H,r[5]=h*y+u*I+f*k+d*z,r[9]=h*M+u*O+f*J+d*V,r[13]=h*N+u*L+f*G+d*U,r[2]=p*S+x*A+g*R+m*H,r[6]=p*y+x*I+g*k+m*z,r[10]=p*M+x*O+g*J+m*V,r[14]=p*N+x*L+g*G+m*U,r[3]=b*S+_*A+v*R+w*H,r[7]=b*y+_*I+v*k+w*z,r[11]=b*M+_*O+v*J+w*V,r[15]=b*N+_*L+v*G+w*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],x=e[7],g=e[11],m=e[15],b=l*d-c*f,_=o*d-c*u,v=o*f-l*u,w=a*d-c*h,S=a*f-l*h,y=a*u-o*h;return t*(x*b-g*_+m*v)-n*(p*b-g*w+m*S)+s*(p*_-x*w+m*y)-r*(p*v-x*S+g*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],x=e[13],g=e[14],m=e[15],b=t*o-n*a,_=t*l-s*a,v=t*c-r*a,w=n*l-s*o,S=n*c-r*o,y=s*c-r*l,M=h*x-u*p,N=h*g-f*p,A=h*m-d*p,I=u*g-f*x,O=u*m-d*x,L=f*m-d*g,R=b*L-_*O+v*I+w*A-S*N+y*M;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/R;return e[0]=(o*L-l*O+c*I)*k,e[1]=(s*O-n*L-r*I)*k,e[2]=(x*y-g*S+m*w)*k,e[3]=(f*S-u*y-d*w)*k,e[4]=(l*A-a*L-c*N)*k,e[5]=(t*L-s*A+r*N)*k,e[6]=(g*v-p*y-m*_)*k,e[7]=(h*y-f*v+d*_)*k,e[8]=(a*O-o*A+c*M)*k,e[9]=(n*A-t*O-r*M)*k,e[10]=(p*S-x*v+m*b)*k,e[11]=(u*v-h*S-d*b)*k,e[12]=(o*N-a*I-l*M)*k,e[13]=(t*I-n*N+s*M)*k,e[14]=(x*_-p*w-g*b)*k,e[15]=(h*w-u*_+f*b)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,x=a*h,g=a*u,m=o*u,b=l*c,_=l*h,v=l*u,w=n.x,S=n.y,y=n.z;return s[0]=(1-(x+m))*w,s[1]=(d+v)*w,s[2]=(p-_)*w,s[3]=0,s[4]=(d-v)*S,s[5]=(1-(f+m))*S,s[6]=(g+b)*S,s[7]=0,s[8]=(p+_)*y,s[9]=(g-b)*y,s[10]=(1-(f+x))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=jr.set(s[0],s[1],s[2]).length(),o=jr.set(s[4],s[5],s[6]).length(),l=jr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),xi.copy(this);let c=1/a,h=1/o,u=1/l;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=h,xi.elements[5]*=h,xi.elements[6]*=h,xi.elements[8]*=u,xi.elements[9]*=u,xi.elements[10]*=u,t.setFromRotationMatrix(xi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=hi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===hi)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===pa)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=hi,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===hi)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===pa)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};$c.prototype.isMatrix4=!0;var Je=$c,jr=new E,xi=new Je,Ub=new E(0,0,0),Ob=new E(1,1,1),Ds=new E,ql=new E,$n=new E,am=new Je,om=new Ct,un=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(yt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:st("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return am.makeRotationFromQuaternion(e),this.setFromRotationMatrix(am,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return om.setFromEuler(this),this.setFromQuaternion(om,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var Uo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},kb=0,lm=new E,Kr=new Ct,ts=new Je,Xl=new E,mo=new E,Bb=new E,zb=new Ct,cm=new E(1,0,0),hm=new E(0,1,0),um=new E(0,0,1),fm={type:"added"},Gb={type:"removed"},Yr={type:"childadded",child:null},Du={type:"childremoved",child:null},Rt=class i extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kb++}),this.uuid=Si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new E,t=new un,n=new Ct,s=new E(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Je},normalMatrix:{value:new pt}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Kr.setFromAxisAngle(e,t),this.quaternion.multiply(Kr),this}rotateOnWorldAxis(e,t){return Kr.setFromAxisAngle(e,t),this.quaternion.premultiply(Kr),this}rotateX(e){return this.rotateOnAxis(cm,e)}rotateY(e){return this.rotateOnAxis(hm,e)}rotateZ(e){return this.rotateOnAxis(um,e)}translateOnAxis(e,t){return lm.copy(e).applyQuaternion(this.quaternion),this.position.add(lm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cm,e)}translateY(e){return this.translateOnAxis(hm,e)}translateZ(e){return this.translateOnAxis(um,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ts.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xl.copy(e):Xl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ts.lookAt(mo,Xl,this.up):ts.lookAt(Xl,mo,this.up),this.quaternion.setFromRotationMatrix(ts),s&&(ts.extractRotation(s.matrixWorld),Kr.setFromRotationMatrix(ts),this.quaternion.premultiply(Kr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ut("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fm),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null):ut("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gb),Du.child=e,this.dispatchEvent(Du),Du.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ts.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ts.multiply(e.parent.matrixWorld)),e.applyMatrix4(ts),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fm),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,e,Bb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,zb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Rt.DEFAULT_UP=new E(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var tt=class extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vb={type:"move"},xa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vb)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new tt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},P0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fs={h:0,s:0,l:0},jl={h:0,s:0,l:0};function Fu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Oe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=We){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,wt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=wt.workingColorSpace){if(e=Gf(e,1),t=yt(t,0,1),n=yt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Fu(a,r,e+1/3),this.g=Fu(a,r,e),this.b=Fu(a,r,e-1/3)}return wt.colorSpaceToWorking(this,s),this}setStyle(e,t=We){function n(r){r!==void 0&&parseFloat(r)<1&&st("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:st("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);st("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=We){let n=P0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):st("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}copyLinearToSRGB(e){return this.r=ha(e.r),this.g=ha(e.g),this.b=ha(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=We){return wt.workingToColorSpace(In.copy(this),e),Math.round(yt(In.r*255,0,255))*65536+Math.round(yt(In.g*255,0,255))*256+Math.round(yt(In.b*255,0,255))}getHexString(e=We){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.workingToColorSpace(In.copy(this),t);let n=In.r,s=In.g,r=In.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=wt.workingColorSpace){return wt.workingToColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=We){wt.workingToColorSpace(In.copy(this),e);let t=In.r,n=In.g,s=In.b;return e!==We?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Fs),this.setHSL(Fs.h+e,Fs.s+t,Fs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fs),e.getHSL(jl);let n=Co(Fs.h,jl.h,t),s=Co(Fs.s,jl.s,t),r=Co(Fs.l,jl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new Oe;Oe.NAMES=P0;var sn=class extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bi=new E,ns=new E,Nu=new E,is=new E,Jr=new E,Zr=new E,dm=new E,Uu=new E,Ou=new E,ku=new E,Bu=new at,zu=new at,Gu=new at,os=class i{constructor(e=new E,t=new E,n=new E){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),bi.subVectors(e,t),s.cross(bi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){bi.subVectors(s,t),ns.subVectors(n,t),Nu.subVectors(e,t);let a=bi.dot(bi),o=bi.dot(ns),l=bi.dot(Nu),c=ns.dot(ns),h=ns.dot(Nu),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,is)===null?!1:is.x>=0&&is.y>=0&&is.x+is.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,is)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,is.x),l.addScaledVector(a,is.y),l.addScaledVector(o,is.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Bu.setScalar(0),zu.setScalar(0),Gu.setScalar(0),Bu.fromBufferAttribute(e,t),zu.fromBufferAttribute(e,n),Gu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Bu,r.x),a.addScaledVector(zu,r.y),a.addScaledVector(Gu,r.z),a}static isFrontFacing(e,t,n,s){return bi.subVectors(n,t),ns.subVectors(e,t),bi.cross(ns).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bi.subVectors(this.c,this.b),ns.subVectors(this.a,this.b),bi.cross(ns).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Jr.subVectors(s,n),Zr.subVectors(r,n),Uu.subVectors(e,n);let l=Jr.dot(Uu),c=Zr.dot(Uu);if(l<=0&&c<=0)return t.copy(n);Ou.subVectors(e,s);let h=Jr.dot(Ou),u=Zr.dot(Ou);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Jr,a);ku.subVectors(e,r);let d=Jr.dot(ku),p=Zr.dot(ku);if(p>=0&&d<=p)return t.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Zr,o);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return dm.subVectors(r,s),o=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(dm,o);let m=1/(g+x+f);return a=x*m,o=f*m,t.copy(n).addScaledVector(Jr,a).addScaledVector(Zr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pn=class{constructor(e=new E(1/0,1/0,1/0),t=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,vi):vi.fromBufferAttribute(r,a),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Kl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Kl.copy(n.boundingBox)),Kl.applyMatrix4(e.matrixWorld),this.union(Kl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(go),Yl.subVectors(this.max,go),$r.subVectors(e.a,go),Qr.subVectors(e.b,go),ea.subVectors(e.c,go),Ns.subVectors(Qr,$r),Us.subVectors(ea,Qr),or.subVectors($r,ea);let t=[0,-Ns.z,Ns.y,0,-Us.z,Us.y,0,-or.z,or.y,Ns.z,0,-Ns.x,Us.z,0,-Us.x,or.z,0,-or.x,-Ns.y,Ns.x,0,-Us.y,Us.x,0,-or.y,or.x,0];return!Vu(t,$r,Qr,ea,Yl)||(t=[1,0,0,0,1,0,0,0,1],!Vu(t,$r,Qr,ea,Yl))?!1:(Jl.crossVectors(Ns,Us),t=[Jl.x,Jl.y,Jl.z],Vu(t,$r,Qr,ea,Yl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ss),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ss=[new E,new E,new E,new E,new E,new E,new E,new E],vi=new E,Kl=new pn,$r=new E,Qr=new E,ea=new E,Ns=new E,Us=new E,or=new E,go=new E,Yl=new E,Jl=new E,lr=new E;function Vu(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){lr.fromArray(i,r);let o=s.x*Math.abs(lr.x)+s.y*Math.abs(lr.y)+s.z*Math.abs(lr.z),l=e.dot(lr),c=t.dot(lr),h=n.dot(lr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ls=Hb();function Hb(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Wb(i){Math.abs(i)>65504&&st("DataUtils.toHalfFloat(): Value out of range."),i=yt(i,-65504,65504),ls.floatView[0]=i;let e=ls.uint32View[0],t=e>>23&511;return ls.baseTable[t]+((e&8388607)>>ls.shiftTable[t])}function qb(i){let e=i>>10;return ls.uint32View[0]=ls.mantissaTable[ls.offsetTable[e]+(i&1023)]+ls.exponentTable[e],ls.floatView[0]}var ba=class{static toHalfFloat(e){return Wb(e)}static fromHalfFloat(e){return qb(e)}},cn=new E,Zl=new Ie,Xb=0,je=class extends Mi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bf,this.updateRanges=[],this.gpuType=ni,this.version=0,this._normalizationScale=e!==void 0?Vh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Zl.fromBufferAttribute(this,t),Zl.applyMatrix3(e),this.setXY(t,Zl.x,Zl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wf(e,this.array)}};var Oo=class extends je{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ko=class extends je{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var It=class extends je{constructor(e,t,n){super(new Float32Array(e),t,n)}},jb=new pn,xo=new E,Hu=new E,Xn=class{constructor(e=new E,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):jb.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xo.subVectors(e,this.center);let t=xo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(xo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xo.copy(e.center).add(Hu)),this.expandByPoint(xo.copy(e.center).sub(Hu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Kb=0,ci=new Je,Wu=new Rt,ta=new E,Qn=new pn,bo=new pn,yn=new E,dt=class i extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kb++}),this.uuid=Si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gb(e)?ko:Oo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new pt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ci.makeRotationFromQuaternion(e),this.applyMatrix4(ci),this}rotateX(e){return ci.makeRotationX(e),this.applyMatrix4(ci),this}rotateY(e){return ci.makeRotationY(e),this.applyMatrix4(ci),this}rotateZ(e){return ci.makeRotationZ(e),this.applyMatrix4(ci),this}translate(e,t,n){return ci.makeTranslation(e,t,n),this.applyMatrix4(ci),this}scale(e,t,n){return ci.makeScale(e,t,n),this.applyMatrix4(ci),this}lookAt(e){return Wu.lookAt(e),Wu.updateMatrix(),this.applyMatrix4(Wu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ta).negate(),this.translate(ta.x,ta.y,ta.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new It(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&st("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(e){let n=this.boundingSphere.center;if(Qn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];bo.setFromBufferAttribute(o),this.morphTargetsRelative?(yn.addVectors(Qn.min,bo.min),Qn.expandByPoint(yn),yn.addVectors(Qn.max,bo.max),Qn.expandByPoint(yn)):(Qn.expandByPoint(bo.min),Qn.expandByPoint(bo.max))}Qn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)yn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(yn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)yn.fromBufferAttribute(o,c),l&&(ta.fromBufferAttribute(e,c),yn.add(ta)),s=Math.max(s,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new je(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new E,l[N]=new E;let h=new E,u=new E,f=new E,d=new Ie,p=new Ie,x=new Ie,g=new E,m=new E;function b(N,A,I){c[N]=c[A]=c[I]=1,h.fromBufferAttribute(n,N),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,I),d.fromBufferAttribute(r,N),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,I),u.sub(h),f.sub(h),p.sub(d),x.sub(d);let O=1/(p.x*x.y-x.x*p.y);isFinite(O)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(O),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(O),o[N].add(g),o[A].add(g),o[I].add(g),l[N].add(m),l[A].add(m),l[I].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let N=0,A=_.length;N<A;++N){let I=_[N],O=I.start,L=I.count;for(let R=O,k=O+L;R<k;R+=3)b(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let v=new E,w=new E,S=new E,y=new E;function M(N){S.fromBufferAttribute(s,N),y.copy(S);let A=o[N];v.copy(A),v.sub(S.multiplyScalar(S.dot(A))).normalize(),w.crossVectors(y,A);let O=w.dot(l[N])<0?-1:1;a.setXYZW(N,v.x,v.y,v.z,O)}for(let N=0,A=n.count;N<A;++N)c[N]&&M(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new je(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new E,r=new E,a=new E,o=new E,l=new E,c=new E,h=new E,u=new E;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yn.fromBufferAttribute(e,t),yn.normalize(),e.setXYZ(t,yn.x,yn.y,yn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new je(f,h,u)}if(this.index===null)return st("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},vr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Bf,this.updateRanges=[],this.version=0,this.uuid=Si()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=pm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=pm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function pm(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Si()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var zn=new E,Bs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Vh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.applyMatrix4(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.applyNormalMatrix(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zn.fromBufferAttribute(this,t),zn.transformDirection(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Fo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new je(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Fo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wf(e,this.data.array)}},qu=new E,Yb=new E,Jb=new pt,yi=class{constructor(e=new E(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=qu.subVectors(n,t).cross(Yb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(qu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Jb.getNormalMatrix(e),s=this.coplanarPoint(qu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Zb=0,An=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zb++}),this.uuid=Si(),this.name="",this.type="Material",this.blending=La,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_f,this.blendDst=fn,this.blendEquation=Yt,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=fa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=y0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mc,this.stencilZFail=Mc,this.stencilZPass=Mc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){st(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){st(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new yi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ie().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},va=class extends An{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},na,vo=new E,ia=new E,sa=new E,ra=new Ie,yo=new Ie,I0=new Je,$l=new E,_o=new E,Ql=new E,mm=new Ie,Xu=new Ie,gm=new Ie,Bo=class extends Rt{constructor(e=new va){if(super(),this.isSprite=!0,this.type="Sprite",na===void 0){na=new dt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new vr(t,5);na.setIndex([0,1,2,0,2,3]),na.setAttribute("position",new Bs(n,3,0,!1)),na.setAttribute("uv",new Bs(n,2,3,!1))}this.geometry=na,this.material=e,this.center=new Ie(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ut('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ia.setFromMatrixScale(this.matrixWorld),I0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),sa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ia.multiplyScalar(-sa.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ec($l.set(-.5,-.5,0),sa,a,ia,s,r),ec(_o.set(.5,-.5,0),sa,a,ia,s,r),ec(Ql.set(.5,.5,0),sa,a,ia,s,r),mm.set(0,0),Xu.set(1,0),gm.set(1,1);let o=e.ray.intersectTriangle($l,_o,Ql,!1,vo);if(o===null&&(ec(_o.set(-.5,.5,0),sa,a,ia,s,r),Xu.set(0,1),o=e.ray.intersectTriangle($l,Ql,_o,!1,vo),o===null))return;let l=e.ray.origin.distanceTo(vo);l<e.near||l>e.far||t.push({distance:l,point:vo.clone(),uv:os.getInterpolation(vo,$l,_o,Ql,mm,Xu,gm,new Ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ec(i,e,t,n,s,r){ra.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(yo.x=r*ra.x-s*ra.y,yo.y=s*ra.x+r*ra.y):yo.copy(ra),i.copy(e),i.x+=yo.x,i.y+=yo.y,i.applyMatrix4(I0)}var rs=new E,ju=new E,tc=new E,nc=new E,yr=class{constructor(e=new E,t=new E(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rs.copy(this.origin).addScaledVector(this.direction,t),rs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ju.copy(e).add(t).multiplyScalar(.5),tc.copy(t).sub(e).normalize(),nc.copy(this.origin).sub(ju);let r=e.distanceTo(t)*.5,a=-this.direction.dot(tc),o=nc.dot(this.direction),l=-nc.dot(tc),c=nc.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ju).addScaledVector(tc,f),d}intersectSphere(e,t){if(e.radius<0)return null;rs.subVectors(e.center,this.origin);let n=rs.dot(this.direction),s=rs.dot(rs)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,rs)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,d=e.z-a.z,p=t.x-a.x,x=t.y-a.y,g=t.z-a.z,m=n.x-a.x,b=n.y-a.y,_=n.z-a.z,v=Math.abs(l),w=Math.abs(c),S=Math.abs(h),y,M,N,A,I,O,L,R,k,J,G,H;if(v>=w&&v>=S?(N=l,O=u,k=p,H=m,l>=0?(y=c,M=h,A=f,I=d,L=x,R=g,J=b,G=_):(y=h,M=c,A=d,I=f,L=g,R=x,J=_,G=b)):w>=S?(N=c,O=f,k=x,H=b,c>=0?(y=h,M=l,A=d,I=u,L=g,R=p,J=_,G=m):(y=l,M=h,A=u,I=d,L=p,R=g,J=m,G=_)):(N=h,O=d,k=g,H=_,h>=0?(y=l,M=c,A=u,I=f,L=p,R=x,J=m,G=b):(y=c,M=l,A=f,I=u,L=x,R=p,J=b,G=m)),N===0)return null;let z=y/N,V=M/N,U=1/N,j=A-z*O,ee=I-V*O,Y=L-z*k,ae=R-V*k,te=J-z*H,ge=G-V*H,re=te*ae-ge*Y,q=j*ge-ee*te,_e=Y*ee-ae*j;if(s){if(re<0||q<0||_e<0)return null}else if((re<0||q<0||_e<0)&&(re>0||q>0||_e>0))return null;let ve=re+q+_e;if(ve===0)return null;let Me=U*(re*O+q*k+_e*H);return(ve>0?Me<0:Me>0)?null:this.at(Me/ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bt=class extends An{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=Qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xm=new Je,cr=new yr,ic=new Xn,bm=new E,sc=new E,rc=new E,ac=new E,Ku=new E,oc=new E,vm=new E,lc=new E,fe=class extends Rt{constructor(e=new dt,t=new bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){oc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Ku.fromBufferAttribute(u,e),a?oc.addScaledVector(Ku,h):oc.addScaledVector(Ku.sub(t),h))}t.add(oc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ic.copy(n.boundingSphere),ic.applyMatrix4(r),cr.copy(e.ray).recast(e.near),!(ic.containsPoint(cr.origin)===!1&&(cr.intersectSphere(ic,bm)===null||cr.origin.distanceToSquared(bm)>(e.far-e.near)**2))&&(xm.copy(r).invert(),cr.copy(e.ray).applyMatrix4(xm),!(n.boundingBox!==null&&cr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,cr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=a[g.materialIndex],b=Math.max(g.start,d.start),_=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let v=b,w=_;v<w;v+=3){let S=o.getX(v),y=o.getX(v+1),M=o.getX(v+2);s=cc(this,m,e,n,c,h,u,S,y,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let b=o.getX(g),_=o.getX(g+1),v=o.getX(g+2);s=cc(this,a,e,n,c,h,u,b,_,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=a[g.materialIndex],b=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=b,w=_;v<w;v+=3){let S=v,y=v+1,M=v+2;s=cc(this,m,e,n,c,h,u,S,y,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let b=g,_=g+1,v=g+2;s=cc(this,a,e,n,c,h,u,b,_,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function $b(i,e,t,n,s,r,a,o){let l;if(e.side===jt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Fn,o),l===null)return null;lc.copy(o),lc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(lc);return c<t.near||c>t.far?null:{distance:c,point:lc.clone(),object:i}}function cc(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,sc),i.getVertexPosition(l,rc),i.getVertexPosition(c,ac);let h=$b(i,e,t,n,sc,rc,ac,vm);if(h){let u=new E;os.getBarycoord(vm,sc,rc,ac,u),s&&(h.uv=os.getInterpolatedAttribute(s,o,l,c,u,new Ie)),r&&(h.uv1=os.getInterpolatedAttribute(r,o,l,c,u,new Ie)),a&&(h.normal=os.getInterpolatedAttribute(a,o,l,c,u,new E),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new E,materialIndex:0};os.getNormal(sc,rc,ac,f.normal),h.face=f,h.barycoord=u}return h}var Mo=new at,ym=new at,_m=new at,Qb=new at,Mm=new Je,hc=new E,Yu=new Xn,wm=new Je,Ju=new yr,zo=class extends fe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=sf,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new pn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,hc),this.boundingBox.expandByPoint(hc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Xn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,hc),this.boundingSphere.expandByPoint(hc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yu.copy(this.boundingSphere),Yu.applyMatrix4(s),e.ray.intersectsSphere(Yu)!==!1&&(wm.copy(s).invert(),Ju.copy(e.ray).applyMatrix4(wm),!(this.boundingBox!==null&&Ju.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ju)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new at,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===sf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===m0?this.bindMatrixInverse.copy(this.bindMatrix).invert():st("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;ym.fromBufferAttribute(s.attributes.skinIndex,e),_m.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Mo.copy(t),t.set(0,0,0,0)):(Mo.set(t.x,t.y,t.z,1),t.set(0,0,0)),Mo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=_m.getComponent(r);if(a!==0){let o=ym.getComponent(r);Mm.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Qb.copy(Mo).applyMatrix4(Mm),a)}}return t.isVector4&&(t.w=Mo.w),t.applyMatrix4(this.bindMatrixInverse)}},ya=class extends Rt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ui=class extends Wt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=tn,h=tn,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Sm=new Je,ev=new Je,Go=class i{constructor(e=[],t=[]){this.uuid=Si(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){st("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:ev;Sm.multiplyMatrices(o,t[r]),Sm.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ui(t,e,e,Jn,ni);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(st("Skeleton: No bone found with UUID:",r),a=new ya),this.bones.push(a),this.boneInverses.push(new Je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Vn=class extends je{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},aa=new Je,Am=new Je,uc=[],Tm=new pn,tv=new Je,wo=new fe,So=new Xn,hs=class extends fe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,tv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,aa),Tm.copy(e.boundingBox).applyMatrix4(aa),this.boundingBox.union(Tm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,aa),So.copy(e.boundingSphere).applyMatrix4(aa),this.boundingSphere.union(So)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(wo.geometry=this.geometry,wo.material=this.material,wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),So.copy(this.boundingSphere),So.applyMatrix4(n),e.ray.intersectsSphere(So)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,aa),Am.multiplyMatrices(n,aa),wo.matrixWorld=Am,wo.raycast(e,uc);for(let a=0,o=uc.length;a<o;a++){let l=uc[a];l.instanceId=r,l.object=this,t.push(l)}uc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Vn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ui(new Float32Array(s*this.count),s,this.count,Ua,ni));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},hr=new Xn,nv=new Ie(.5,.5),fc=new E,zs=class{constructor(e=new yi,t=new yi,n=new yi,s=new yi,r=new yi,a=new yi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],b=r[12],_=r[13],v=r[14],w=r[15];if(s[0].setComponents(c-a,d-h,m-p,w-b).normalize(),s[1].setComponents(c+a,d+h,m+p,w+b).normalize(),s[2].setComponents(c+o,d+u,m+x,w+_).normalize(),s[3].setComponents(c-o,d-u,m-x,w-_).normalize(),n)s[4].setComponents(l,f,g,v).normalize(),s[5].setComponents(c-l,d-f,m-g,w-v).normalize();else if(s[4].setComponents(c-l,d-f,m-g,w-v).normalize(),t===hi)s[5].setComponents(c+l,d+f,m+g,w+v).normalize();else if(t===pa)s[5].setComponents(l,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hr)}intersectsSprite(e){hr.center.set(0,0,0);let t=nv.distanceTo(e.center);return hr.radius=.7071067811865476+t,hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(hr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(fc.x=s.normal.x>0?e.max.x:e.min.x,fc.y=s.normal.y>0?e.max.y:e.min.y,fc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(fc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Em=new Je,Lc=class i{constructor(){this.coordinateSystem=hi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Em.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new zs),n[s].setFromProjectionMatrix(Em,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new zs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var _a=class extends An{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Dc=new E,Fc=new E,Rm=new Je,Ao=new yr,dc=new Xn,Zu=new E,Cm=new E,_r=class extends Rt{constructor(e=new dt,t=new _a){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Dc.fromBufferAttribute(t,s-1),Fc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Dc.distanceTo(Fc);e.setAttribute("lineDistance",new It(n,1))}else st("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dc.copy(n.boundingSphere),dc.applyMatrix4(s),dc.radius+=r,e.ray.intersectsSphere(dc)===!1)return;Rm.copy(s).invert(),Ao.copy(e.ray).applyMatrix4(Rm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=c){let m=h.getX(x),b=h.getX(x+1),_=pc(this,e,Ao,l,m,b,x);_&&t.push(_)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(d),m=pc(this,e,Ao,l,x,g,p-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=c){let m=pc(this,e,Ao,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=pc(this,e,Ao,l,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function pc(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Dc.fromBufferAttribute(o,s),Fc.fromBufferAttribute(o,r),t.distanceSqToSegment(Dc,Fc,Zu,Cm)>n)return;Zu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Zu);if(!(c<e.near||c>e.far))return{distance:c,point:Cm.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Pm=new E,Im=new E,Vo=class extends _r{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Pm.fromBufferAttribute(t,s),Im.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Pm.distanceTo(Im);e.setAttribute("lineDistance",new It(n,1))}else st("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ho=class extends _r{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ma=class extends An{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lm=new Je,af=new yr,mc=new Xn,gc=new E,us=class extends Rt{constructor(e=new dt,t=new Ma){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mc.copy(n.boundingSphere),mc.applyMatrix4(s),mc.radius+=r,e.ray.intersectsSphere(mc)===!1)return;Lm.copy(s).invert(),af.copy(e.ray).applyMatrix4(Lm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,x=d;p<x;p++){let g=c.getX(p);gc.fromBufferAttribute(u,g),Dm(gc,g,l,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,x=d;p<x;p++)gc.fromBufferAttribute(u,p),Dm(gc,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Dm(i,e,t,n,s,r,a){let o=af.distanceSqToPoint(i);if(o<t){let l=new E;af.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Wo=class extends Wt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=tn,this.minFilter=tn,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new br(Object.assign({},e.image)),this}};var qo=class extends Wt{constructor(e=[],t=Rr,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},rn=class extends Wt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fi=class extends Wt{constructor(e,t,n=Yn,s,r,a,o=tn,l=tn,c,h=_i,u=1){if(h!==_i&&h!==_s)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new br(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Xo=class extends fi{constructor(e,t=Yn,n=Rr,s,r,a=tn,o=tn,l,c=_i){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},jo=class extends Wt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Mt=class i extends dt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new It(c,3)),this.setAttribute("normal",new It(h,3)),this.setAttribute("uv",new It(u,2));function p(x,g,m,b,_,v,w,S,y,M,N){let A=v/y,I=w/M,O=v/2,L=w/2,R=S/2,k=y+1,J=M+1,G=0,H=0,z=new E;for(let V=0;V<J;V++){let U=V*I-L;for(let j=0;j<k;j++){let ee=j*A-O;z[x]=ee*b,z[g]=U*_,z[m]=R,c.push(z.x,z.y,z.z),z[x]=0,z[g]=0,z[m]=S>0?1:-1,h.push(z.x,z.y,z.z),u.push(j/y),u.push(1-V/M),G+=1}}for(let V=0;V<M;V++)for(let U=0;U<y;U++){let j=f+U+k*V,ee=f+U+k*(V+1),Y=f+(U+1)+k*(V+1),ae=f+(U+1)+k*V;l.push(j,ee,ae),l.push(ee,Y,ae),H+=6}o.addGroup(d,H,N),d+=H,f+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ko=class i extends dt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,p=n*2+r,x=s+1,g=new E,m=new E;for(let b=0;b<=p;b++){let _=0,v=0,w=0,S=0;if(b<=n){let N=b/n,A=N*Math.PI/2;v=-h-e*Math.cos(A),w=e*Math.sin(A),S=-e*Math.cos(A),_=N*u}else if(b<=n+r){let N=(b-n)/r;v=-h+N*t,w=e,S=0,_=u+N*f}else{let N=(b-n-r)/n,A=N*Math.PI/2;v=h+e*Math.sin(A),w=e*Math.cos(A),S=e*Math.sin(A),_=u+f+N*u}let y=Math.max(0,Math.min(1,_/d)),M=0;b===0?M=.5/s:b===p&&(M=-.5/s);for(let N=0;N<=s;N++){let A=N/s,I=A*Math.PI*2,O=Math.sin(I),L=Math.cos(I);m.x=-w*L,m.y=v,m.z=w*O,o.push(m.x,m.y,m.z),g.set(-w*L,S,w*O),g.normalize(),l.push(g.x,g.y,g.z),c.push(A+M,y)}if(b>0){let N=(b-1)*x;for(let A=0;A<s;A++){let I=N+A,O=N+A+1,L=b*x+A,R=b*x+A+1;a.push(I,O,L),a.push(O,R,L)}}}this.setIndex(a),this.setAttribute("position",new It(o,3)),this.setAttribute("normal",new It(l,3)),this.setAttribute("uv",new It(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var Bt=class i extends dt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],g=n/2,m=0;b(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new It(u,3)),this.setAttribute("normal",new It(f,3)),this.setAttribute("uv",new It(d,2));function b(){let v=new E,w=new E,S=0,y=(t-e)/n;for(let M=0;M<=r;M++){let N=[],A=M/r,I=A*(t-e)+e;for(let O=0;O<=s;O++){let L=O/s,R=L*l+o,k=Math.sin(R),J=Math.cos(R);w.x=I*k,w.y=-A*n+g,w.z=I*J,u.push(w.x,w.y,w.z),v.set(k,y,J).normalize(),f.push(v.x,v.y,v.z),d.push(L,1-A),N.push(p++)}x.push(N)}for(let M=0;M<s;M++)for(let N=0;N<r;N++){let A=x[N][M],I=x[N+1][M],O=x[N+1][M+1],L=x[N][M+1];(e>0||N!==0)&&(h.push(A,I,L),S+=3),(t>0||N!==r-1)&&(h.push(I,O,L),S+=3)}c.addGroup(m,S,0),m+=S}function _(v){let w=p,S=new Ie,y=new E,M=0,N=v===!0?e:t,A=v===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,g*A,0),f.push(0,A,0),d.push(.5,.5),p++;let I=p;for(let O=0;O<=s;O++){let R=O/s*l+o,k=Math.cos(R),J=Math.sin(R);y.x=N*J,y.y=g*A,y.z=N*k,u.push(y.x,y.y,y.z),f.push(0,A,0),S.x=k*.5+.5,S.y=J*.5*A+.5,d.push(S.x,S.y),p++}for(let O=0;O<s;O++){let L=w+O,R=I+O;v===!0?h.push(R,R+1,L):h.push(R+1,R,L),M+=3}c.addGroup(m,M,v===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},wa=class i extends Bt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){st("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ie:new E);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new E,s=[],r=[],a=[],o=new E,l=new Je;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new E)}r[0]=new E,a[0]=new E;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(yt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(yt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Sa=class extends ei{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ie){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Nc=class extends Sa{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function qf(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Fm=new E,Nm=new E,$u=new qf,Qu=new qf,ef=new qf,Uc=class extends ei{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new E){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Nm.subVectors(s[0],s[1]).add(s[0]),c=Nm);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Fm.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Fm),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),$u.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,x,g),Qu.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,x,g),ef.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&($u.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Qu.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),ef.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set($u.calc(l),Qu.calc(l),ef.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new E().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Um(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function iv(i,e){let t=1-i;return t*t*e}function sv(i,e){return 2*(1-i)*i*e}function rv(i,e){return i*i*e}function Po(i,e,t,n){return iv(i,e)+sv(i,t)+rv(i,n)}function av(i,e){let t=1-i;return t*t*t*e}function ov(i,e){let t=1-i;return 3*t*t*i*e}function lv(i,e){return 3*(1-i)*i*i*e}function cv(i,e){return i*i*i*e}function Io(i,e,t,n,s){return av(i,e)+ov(i,t)+lv(i,n)+cv(i,s)}var Yo=class extends ei{constructor(e=new Ie,t=new Ie,n=new Ie,s=new Ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ie){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Io(e,s.x,r.x,a.x,o.x),Io(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Oc=class extends ei{constructor(e=new E,t=new E,n=new E,s=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new E){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Io(e,s.x,r.x,a.x,o.x),Io(e,s.y,r.y,a.y,o.y),Io(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Jo=class extends ei{constructor(e=new Ie,t=new Ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ie){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kc=class extends ei{constructor(e=new E,t=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new E){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new E){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zo=class extends ei{constructor(e=new Ie,t=new Ie,n=new Ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ie){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Po(e,s.x,r.x,a.x),Po(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bc=class extends ei{constructor(e=new E,t=new E,n=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new E){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Po(e,s.x,r.x,a.x),Po(e,s.y,r.y,a.y),Po(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$o=class extends ei{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ie){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Um(o,l.x,c.x,h.x,u.x),Um(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ie().fromArray(s))}return this}},of=Object.freeze({__proto__:null,ArcCurve:Nc,CatmullRomCurve3:Uc,CubicBezierCurve:Yo,CubicBezierCurve3:Oc,EllipseCurve:Sa,LineCurve:Jo,LineCurve3:kc,QuadraticBezierCurve:Zo,QuadraticBezierCurve3:Bc,SplineCurve:$o}),zc=class extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new of[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new of[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Qo=class extends zc{constructor(e){super(),this.type="Path",this.currentPoint=new Ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Jo(this.currentPoint.clone(),new Ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Zo(this.currentPoint.clone(),new Ie(e,t),new Ie(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Yo(this.currentPoint.clone(),new Ie(e,t),new Ie(n,s),new Ie(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new $o(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Sa(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Aa=class extends Qo{constructor(e){super(e),this.uuid=Si(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Qo().fromJSON(s))}return this}};function hv(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=L0(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=mv(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let f=t;f<s;f+=t){let d=i[f],p=i[f+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return el(r,a,t,o,l,c,0),a}function L0(i,e,t,n,s){let r;if(s===Tv(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Om(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Om(a/n|0,i[a],i[a+1],r);return r&&Ta(r,r.next)&&(nl(r),r=r.next),r}function Mr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ta(t,t.next)||en(t.prev,t,t.next)===0)){if(nl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function el(i,e,t,n,s,r,a){if(!i)return;!a&&r&&yv(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?fv(i,n,s,r):uv(i)){e.push(l.i,i.i,c.i),nl(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=dv(Mr(i),e),el(i,e,t,n,s,r,2)):a===2&&pv(i,e,t,n,s,r):el(Mr(i),e,t,n,s,r,1);break}}}function uv(i){let e=i.prev,t=i,n=i.next;if(en(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&To(s,o,r,l,a,c,p.x,p.y)&&en(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function fv(i,e,t,n){let s=i.prev,r=i,a=i.next;if(en(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),p=Math.min(h,u,f),x=Math.max(o,l,c),g=Math.max(h,u,f),m=lf(d,p,e,t,n),b=lf(x,g,e,t,n),_=i.prevZ,v=i.nextZ;for(;_&&_.z>=m&&v&&v.z<=b;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==a&&To(o,h,l,u,c,f,_.x,_.y)&&en(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=d&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&To(o,h,l,u,c,f,v.x,v.y)&&en(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==a&&To(o,h,l,u,c,f,_.x,_.y)&&en(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=b;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&To(o,h,l,u,c,f,v.x,v.y)&&en(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function dv(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ta(n,s)&&F0(n,t,t.next,s)&&tl(n,s)&&tl(s,n)&&(e.push(n.i,t.i,s.i),nl(t),nl(t.next),t=i=s),t=t.next}while(t!==i);return Mr(t)}function pv(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&wv(a,o)){let l=N0(a,o);a=Mr(a,a.next),l=Mr(l,l.next),el(a,e,t,n,s,r,0),el(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function mv(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=L0(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Mv(c))}s.sort(gv);for(let r=0;r<s.length;r++)t=xv(s[r],t);return t}function gv(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function xv(i,e){let t=bv(i,e);if(!t)return e;let n=N0(t,i);return Mr(n,n.next),Mr(t,t.next)}function bv(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Ta(i,t))return t;do{if(Ta(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&D0(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);tl(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&vv(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function vv(i,e){return en(i.prev,i,e.prev)<0&&en(e.next,i,i.next)<0}function yv(i,e,t,n){let s=i;do s.z===0&&(s.z=lf(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,_v(s)}function _v(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function lf(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Mv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function D0(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function To(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&D0(i,e,t,n,s,r,a,o)}function wv(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Sv(i,e)&&(tl(i,e)&&tl(e,i)&&Av(i,e)&&(en(i.prev,i,e.prev)||en(i,e.prev,e))||Ta(i,e)&&en(i.prev,i,i.next)>0&&en(e.prev,e,e.next)>0)}function en(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ta(i,e){return i.x===e.x&&i.y===e.y}function F0(i,e,t,n){let s=bc(en(i,e,t)),r=bc(en(i,e,n)),a=bc(en(t,n,i)),o=bc(en(t,n,e));return!!(s!==r&&a!==o||s===0&&xc(i,t,e)||r===0&&xc(i,n,e)||a===0&&xc(t,i,n)||o===0&&xc(t,e,n))}function xc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function bc(i){return i>0?1:i<0?-1:0}function Sv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&F0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function tl(i,e){return en(i.prev,i,i.next)<0?en(i,e,i.next)>=0&&en(i,i.prev,e)>=0:en(i,e,i.prev)<0||en(i,i.next,e)<0}function Av(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function N0(i,e){let t=cf(i.i,i.x,i.y),n=cf(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Om(i,e,t,n){let s=cf(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function nl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function cf(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Tv(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var hf=class{static triangulate(e,t,n=2){return hv(e,t,n)}},dr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];km(e),Bm(n,e);let a=e.length;t.forEach(km);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Bm(n,t[l]);let o=hf.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function km(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Bm(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var il=class i extends dt{constructor(e=new Aa([new Ie(.5,.5),new Ie(-.5,.5),new Ie(-.5,-.5),new Ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new It(s,3)),this.setAttribute("uv",new It(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Ev,_,v=!1,w,S,y,M;if(m){_=m.getSpacedPoints(h),v=!0,f=!1;let ie=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(h,ie),S=new E,y=new E,M=new E}f||(g=0,d=0,p=0,x=0);let N=o.extractPoints(c),A=N.shape,I=N.holes;if(!dr.isClockWise(A)){A=A.reverse();for(let ie=0,F=I.length;ie<F;ie++){let B=I[ie];dr.isClockWise(B)&&(I[ie]=B.reverse())}}function L(ie){let B=10000000000000001e-36,Z=ie[0];for(let X=1;X<=ie.length;X++){let be=X%ie.length,ce=ie[be],Pe=ce.x-Z.x,Le=ce.y-Z.y,Ge=Pe*Pe+Le*Le,W=Math.max(Math.abs(ce.x),Math.abs(ce.y),Math.abs(Z.x),Math.abs(Z.y)),$=B*W*W;if(Ge<=$){ie.splice(be,1),X--;continue}Z=ce}}L(A),I.forEach(L);let R=I.length,k=A;for(let ie=0;ie<R;ie++){let F=I[ie];A=A.concat(F)}function J(ie,F,B){return F||ut("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(F,B)}let G=A.length;function H(ie,F,B){let Z,X,be,ce=ie.x-F.x,Pe=ie.y-F.y,Le=B.x-ie.x,Ge=B.y-ie.y,W=ce*ce+Pe*Pe,$=ce*Ge-Pe*Le;if(Math.abs($)>Number.EPSILON){let ye=Math.sqrt(W),Re=Math.sqrt(Le*Le+Ge*Ge),he=F.x-Pe/ye,ke=F.y+ce/ye,Ce=B.x-Ge/Re,Ne=B.y+Le/Re,P=((Ce-he)*Ge-(Ne-ke)*Le)/(ce*Ge-Pe*Le);Z=he+ce*P-ie.x,X=ke+Pe*P-ie.y;let T=Z*Z+X*X;if(T<=2)return new Ie(Z,X);be=Math.sqrt(T/2)}else{let ye=!1;ce>Number.EPSILON?Le>Number.EPSILON&&(ye=!0):ce<-Number.EPSILON?Le<-Number.EPSILON&&(ye=!0):Math.sign(Pe)===Math.sign(Ge)&&(ye=!0),ye?(Z=-Pe,X=ce,be=Math.sqrt(W)):(Z=ce,X=Pe,be=Math.sqrt(W/2))}return new Ie(Z/be,X/be)}let z=[];for(let ie=0,F=k.length,B=F-1,Z=ie+1;ie<F;ie++,B++,Z++)B===F&&(B=0),Z===F&&(Z=0),z[ie]=H(k[ie],k[B],k[Z]);let V=[],U,j=z.concat();for(let ie=0,F=R;ie<F;ie++){let B=I[ie];U=[];for(let Z=0,X=B.length,be=X-1,ce=Z+1;Z<X;Z++,be++,ce++)be===X&&(be=0),ce===X&&(ce=0),U[Z]=H(B[Z],B[be],B[ce]);V.push(U),j=j.concat(U)}let ee;if(g===0)ee=dr.triangulateShape(k,I);else{let ie=[],F=[];for(let B=0;B<g;B++){let Z=B/g,X=d*Math.cos(Z*Math.PI/2),be=p*Math.sin(Z*Math.PI/2)+x;for(let ce=0,Pe=k.length;ce<Pe;ce++){let Le=J(k[ce],z[ce],be);q(Le.x,Le.y,-X),Z===0&&ie.push(Le)}for(let ce=0,Pe=R;ce<Pe;ce++){let Le=I[ce];U=V[ce];let Ge=[];for(let W=0,$=Le.length;W<$;W++){let ye=J(Le[W],U[W],be);q(ye.x,ye.y,-X),Z===0&&Ge.push(ye)}Z===0&&F.push(Ge)}}ee=dr.triangulateShape(ie,F)}let Y=ee.length,ae=p+x;for(let ie=0;ie<G;ie++){let F=f?J(A[ie],j[ie],ae):A[ie];v?(y.copy(w.normals[0]).multiplyScalar(F.x),S.copy(w.binormals[0]).multiplyScalar(F.y),M.copy(_[0]).add(y).add(S),q(M.x,M.y,M.z)):q(F.x,F.y,0)}for(let ie=1;ie<=h;ie++)for(let F=0;F<G;F++){let B=f?J(A[F],j[F],ae):A[F];v?(y.copy(w.normals[ie]).multiplyScalar(B.x),S.copy(w.binormals[ie]).multiplyScalar(B.y),M.copy(_[ie]).add(y).add(S),q(M.x,M.y,M.z)):q(B.x,B.y,u/h*ie)}for(let ie=g-1;ie>=0;ie--){let F=ie/g,B=d*Math.cos(F*Math.PI/2),Z=p*Math.sin(F*Math.PI/2)+x;for(let X=0,be=k.length;X<be;X++){let ce=J(k[X],z[X],Z);q(ce.x,ce.y,u+B)}for(let X=0,be=I.length;X<be;X++){let ce=I[X];U=V[X];for(let Pe=0,Le=ce.length;Pe<Le;Pe++){let Ge=J(ce[Pe],U[Pe],Z);v?q(Ge.x,Ge.y+_[h-1].y,_[h-1].x+B):q(Ge.x,Ge.y,u+B)}}}te(),ge();function te(){let ie=s.length/3;if(f){let F=0,B=G*F;for(let Z=0;Z<Y;Z++){let X=ee[Z];_e(X[2]+B,X[1]+B,X[0]+B)}F=h+g*2,B=G*F;for(let Z=0;Z<Y;Z++){let X=ee[Z];_e(X[0]+B,X[1]+B,X[2]+B)}}else{for(let F=0;F<Y;F++){let B=ee[F];_e(B[2],B[1],B[0])}for(let F=0;F<Y;F++){let B=ee[F];_e(B[0]+G*h,B[1]+G*h,B[2]+G*h)}}n.addGroup(ie,s.length/3-ie,0)}function ge(){let ie=s.length/3,F=0;re(k,F),F+=k.length;for(let B=0,Z=I.length;B<Z;B++){let X=I[B];re(X,F),F+=X.length}n.addGroup(ie,s.length/3-ie,1)}function re(ie,F){let B=ie.length;for(;--B>=0;){let Z=B,X=B-1;X<0&&(X=ie.length-1);for(let be=0,ce=h+g*2;be<ce;be++){let Pe=G*be,Le=G*(be+1),Ge=F+Z+Pe,W=F+X+Pe,$=F+X+Le,ye=F+Z+Le;ve(Ge,W,$,ye)}}}function q(ie,F,B){l.push(ie),l.push(F),l.push(B)}function _e(ie,F,B){Me(ie),Me(F),Me(B);let Z=s.length/3,X=b.generateTopUV(n,s,Z-3,Z-2,Z-1);Se(X[0]),Se(X[1]),Se(X[2])}function ve(ie,F,B,Z){Me(ie),Me(F),Me(Z),Me(F),Me(B),Me(Z);let X=s.length/3,be=b.generateSideWallUV(n,s,X-6,X-3,X-2,X-1);Se(be[0]),Se(be[1]),Se(be[3]),Se(be[1]),Se(be[2]),Se(be[3])}function Me(ie){s.push(l[ie*3+0]),s.push(l[ie*3+1]),s.push(l[ie*3+2])}function Se(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Rv(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new of[s.type]().fromJSON(s)),new i(n,e.options)}},Ev={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Ie(r,a),new Ie(o,l),new Ie(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Ie(a,1-l),new Ie(c,1-u),new Ie(f,1-p),new Ie(x,1-m)]:[new Ie(o,1-l),new Ie(h,1-u),new Ie(d,1-p),new Ie(g,1-m)]}};function Rv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ea=class i extends dt{constructor(e=[new Ie(0,-.5),new Ie(.5,0),new Ie(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=yt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new E,f=new Ie,d=new E,p=new E,x=new E,g=0,m=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,d.x=m*1,d.y=-g,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let b=0;b<=t;b++){let _=n+b*h*s,v=Math.sin(_),w=Math.cos(_);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*v,u.y=e[S].y,u.z=e[S].x*w,a.push(u.x,u.y,u.z),f.x=b/t,f.y=S/(e.length-1),o.push(f.x,f.y);let y=l[3*S+0]*v,M=l[3*S+1],N=l[3*S+0]*w;c.push(y,M,N)}}for(let b=0;b<t;b++)for(let _=0;_<e.length-1;_++){let v=_+b*e.length,w=v,S=v+e.length,y=v+e.length+1,M=v+1;r.push(w,S,M),r.push(y,M,S)}this.setIndex(r),this.setAttribute("position",new It(a,3)),this.setAttribute("uv",new It(o,2)),this.setAttribute("normal",new It(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var _t=class i extends dt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let b=m*f-a;for(let _=0;_<c;_++){let v=_*u-r;p.push(v,-b,0),x.push(0,0,1),g.push(_/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){let _=b+c*m,v=b+c*(m+1),w=b+1+c*(m+1),S=b+1+c*m;d.push(_,v,S),d.push(v,w,S)}this.setIndex(d),this.setAttribute("position",new It(p,3)),this.setAttribute("normal",new It(x,3)),this.setAttribute("uv",new It(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Hn=class i extends dt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new E,f=new E,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let b=[],_=m/n,v=a+_*o,w=e*Math.cos(v),S=Math.sqrt(e*e-w*w),y=0;m===0&&a===0?y=.5/t:m===n&&l===Math.PI&&(y=-.5/t);for(let M=0;M<=t;M++){let N=M/t,A=s+N*r;u.x=-S*Math.cos(A),u.y=w,u.z=S*Math.sin(A),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(N+y,1-_),b.push(c++)}h.push(b)}for(let m=0;m<n;m++)for(let b=0;b<t;b++){let _=h[m][b+1],v=h[m][b],w=h[m+1][b],S=h[m+1][b+1];(m!==0||a>0)&&d.push(_,v,S),(m!==n-1||l<Math.PI)&&d.push(v,w,S)}this.setIndex(d),this.setAttribute("position",new It(p,3)),this.setAttribute("normal",new It(x,3)),this.setAttribute("uv",new It(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ln=class i extends dt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new E,d=new E,p=new E;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let m=0;m<=s;m++){let b=m/s*r;d.x=(e+t*Math.cos(g))*Math.cos(b),d.y=(e+t*Math.cos(g))*Math.sin(b),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),f.x=e*Math.cos(b),f.y=e*Math.sin(b),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,b=(s+1)*(x-1)+g-1,_=(s+1)*(x-1)+g,v=(s+1)*x+g;l.push(m,b,v),l.push(b,_,v)}this.setIndex(l),this.setAttribute("position",new It(c,3)),this.setAttribute("normal",new It(h,3)),this.setAttribute("uv",new It(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var wr=class extends An{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Oe(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Ir(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(zm(s))s.isRenderTargetTexture?(st("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(zm(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Un(i){let e={};for(let t=0;t<i.length;t++){let n=Ir(i[t]);for(let s in n)e[s]=n[s]}return e}function zm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Cv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Xf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}var U0={clone:Ir,merge:Un},Pv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Iv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mt=class extends An{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pv,this.fragmentShader=Iv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ir(e.uniforms),this.uniformsGroups=Cv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Oe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"v3":this.uniforms[n].value=new E().fromArray(s.value);break;case"v4":this.uniforms[n].value=new at().fromArray(s.value);break;case"m3":this.uniforms[n].value=new pt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Je().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Gc=class extends mt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ot=class extends An{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xl,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Xt=class extends ot{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ie(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return yt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return pr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){pr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var sl=class extends An{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xl,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=Qc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Gs=class extends An{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=b0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Vc=class extends An{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ks(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Eo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Lv(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Gm(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Dv(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Ui=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Hc=class extends Ui{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ur,endingEnd:ur}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case fr:r=e,o=2*t-n;break;case Lo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case fr:a=e,l=2*n-t;break;case Lo:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,b=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,_=(-1-d)*g+(1.5+d)*x+.5*p,v=d*g-d*x;for(let w=0;w!==o;++w)r[w]=m*a[h+w]+b*a[c+w]+_*a[l+w]+v*a[u+w];return r}},rl=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Wc=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},qc=class extends Ui{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),x=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*p;return r}let f=o*2,d=e-1;for(let p=0;p!==o;++p){let x=a[c+p],g=a[l+p],m=d*f+p*2,b=u[m],_=u[m+1],v=e*f+p*2,w=h[v],S=h[v+1],y=Nv(n,t,b,w,s);r[p]=O0(y,x,_,S,g)}return r}};function O0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Fv(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Nv(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=O0(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Fv(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var jn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ks(t,this.TimeBufferType),this.values=ks(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ks(e.times,Array),values:ks(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Eo(e.settings)&&(n.settings={inTangents:ks(e.settings.inTangents,Array),outTangents:ks(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Wc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new qc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case mr:t=this.InterpolantFactoryMethodDiscrete;break;case gr:t=this.InterpolantFactoryMethodLinear;break;case _c:t=this.InterpolantFactoryMethodSmooth;break;case rf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return st("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mr;case this.InterpolantFactoryMethodLinear:return gr;case this.InterpolantFactoryMethodSmooth:return _c;case this.InterpolantFactoryMethodBezier:return rf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Eo(this.settings)&&(Vm(this.settings.inTangents,e),Vm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Eo(this.settings)&&(Hm(this.settings.inTangents,e),Hm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ut("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ut("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ut("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ut("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&xb(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ut("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_c,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[f+p]||x!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Eo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Hm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=gr;var fs=class extends jn{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=mr;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}};al.prototype.ValueTypeName="color";var ds=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}};ds.prototype.ValueTypeName="number";var Xc=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ct.slerpFlat(r,0,a,c-o,a,c,l);return r}},ps=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Xc(this.times,this.values,this.getValueSize(),e)}};ps.prototype.ValueTypeName="quaternion";ps.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends jn{constructor(e,t,n){super(e,t,n)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=mr;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Vs=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}};Vs.prototype.ValueTypeName="vector";var Sr=class{constructor(e="",t=-1,n=[],s=Gh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Si(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Ov(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(jn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=Lv(l);l=Gm(l,1,h),c=Gm(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new ds(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Uv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ds;case"vector":case"vector2":case"vector3":case"vector4":return Vs;case"color":return al;case"quaternion":return ps;case"bool":case"boolean":return fs;case"string":return ms}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Ov(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Uv(i.type);if(i.times===void 0){let n=[],s=[];Dv(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Eo(i.settings)&&(t.settings={inTangents:ks(i.settings.inTangents,Float32Array),outTangents:ks(i.settings.outTangents,Float32Array)}),t}var Ni={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Wm(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Wm(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Wm(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var jc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},k0=new jc,Oi=class{constructor(e){this.manager=e!==void 0?e:k0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Oi.DEFAULT_MATERIAL_NAME="__DEFAULT";var as={},uf=class extends Error{constructor(e,t){super(e),this.response=t}},Ra=class extends Oi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ni.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(as[e]!==void 0){as[e].push({onLoad:t,onProgress:n,onError:s});return}as[e]=[],as[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&st("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=as[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,x=0,g=new ReadableStream({start(m){b();function b(){u.read().then(({done:_,value:v})=>{if(_)m.close();else{x+=v.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let S=0,y=h.length;S<y;S++){let M=h[S];M.onProgress&&M.onProgress(w)}m.enqueue(v),b()}},_=>{m.error(_)})}}});return new Response(g)}else throw new uf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Ni.add(`file:${e}`,c);let h=as[e];delete as[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=as[e];if(h===void 0)throw this.manager.itemError(e),c;delete as[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var oa=new WeakMap,Kc=class extends Oi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ni.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=oa.get(a);u===void 0&&(u=[],oa.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=ma("img");function l(){h(),t&&t(this);let u=oa.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}oa.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Ni.remove(`image:${e}`);let f=oa.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}oa.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ni.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var ol=class extends Oi{constructor(e){super(e)}load(e,t,n,s){let r=new Wt,a=new Kc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ar=class extends Rt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Hs=class extends Ar{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},tf=new Je,qm=new E,Xm=new E,Ca=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zs,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;qm.setFromMatrixPosition(e.matrixWorld),t.position.copy(qm),Xm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){tf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(tf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===pa||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(tf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},vc=new E,yc=new Ct,Fi=new E,gs=class extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vc,yc,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vc,yc,Fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(vc,yc,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vc,yc,Fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Os=new E,jm=new Ie,Km=new Ie,an=class extends gs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ro*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xr*2*Math.atan(Math.tan(Ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Os.x,Os.y).multiplyScalar(-e/Os.z),Os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Os.x,Os.y).multiplyScalar(-e/Os.z)}getViewSize(e,t){return this.getViewBounds(e,jm,Km),t.subVectors(Km,jm)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ro*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ff=class extends Ca{constructor(){super(new an(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=xr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},wi=class extends Ar{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new ff}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},df=class extends Ca{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0}},Kn=class extends Ar{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new df}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Dn=class extends gs{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},pf=class extends Ca{constructor(){super(new Dn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ki=class extends Ar{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new pf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var xs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},bs=class extends dt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var nf=new WeakMap,ll=class extends Oi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&st("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&st("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ni.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{nf.has(a)===!0?(s&&s(nf.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ni.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),nf.set(l,c),Ni.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ni.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var la=-90,ca=1,Pa=class extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(la,ca,e,t);s.layers=this.layers,this.add(s);let r=new an(la,ca,e,t);r.layers=this.layers,this.add(r);let a=new an(la,ca,e,t);a.layers=this.layers,this.add(a);let o=new an(la,ca,e,t);o.layers=this.layers,this.add(o);let l=new an(la,ca,e,t);l.layers=this.layers,this.add(l);let c=new an(la,ca,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===pa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Yc=class extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Jc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){Ct.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;Ct.multiplyQuaternionsFlat(e,a,e,t,e,n),Ct.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*s}}},jf="\\[\\]\\.:\\/",kv=new RegExp("["+jf+"]","g"),Kf="[^"+jf+"]",Bv="[^"+jf.replace("\\.","")+"]",zv=/((?:WC+[\/:])*)/.source.replace("WC",Kf),Gv=/(WCOD+)?/.source.replace("WCOD",Bv),Vv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kf),Hv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kf),Wv=new RegExp("^"+zv+Gv+Vv+Hv+"$"),qv=["material","materials","bones","map"],mf=class{constructor(e,t,n){let s=n||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},kt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(kv,"")}static parseTrackName(e){let t=Wv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);qv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){st("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ut("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=mf;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zc=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:ur,endingEnd:ur};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=zh,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case x0:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case Gh:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===g0;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===Bh){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=fr,s.endingEnd=fr):(e?s.endingStart=this.zeroSlopeAtStart?fr:ur:s.endingStart=Lo,t?s.endingEnd=this.zeroSlopeAtEnd?fr:ur:s.endingEnd=Lo)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}},Xv=new Float32Array(1),cl=class extends Mi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let f=s[u],d=f.name,p=h[d];if(p!==void 0)++p.referenceCount,a[u]=p;else{if(p=a[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let x=t&&t._propertyBindings[u].binding.parsedPath;p=new Jc(kt.create(n,d,x),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),a[u]=p}o[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s[t];a===void 0&&(a={},s[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new rl(new Float32Array(2),new Float32Array(2),1,Xv),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?Sr.findByName(s,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip[o],c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Gh),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new Zc(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?Sr.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var ed=class ed{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};ed.prototype.isMatrix2=!0;var gf=ed;function Yf(i,e,t,n){let s=jv(n);switch(t){case Df:return i*e;case Ua:return i*e/s.components*s.byteLength;case ah:return i*e/s.components*s.byteLength;case Ws:return i*e*2/s.components*s.byteLength;case oh:return i*e*2/s.components*s.byteLength;case Ff:return i*e*3/s.components*s.byteLength;case Jn:return i*e*4/s.components*s.byteLength;case lh:return i*e*4/s.components*s.byteLength;case hl:case ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fl:case dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hh:case fh:return Math.max(i,16)*Math.max(e,8)/4;case ch:case uh:return Math.max(i,8)*Math.max(e,8)/2;case dh:case ph:case gh:case xh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case mh:case pl:case bh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case _h:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Mh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case wh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Sh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ah:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Th:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Eh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Rh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ch:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ph:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ih:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Lh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Dh:case Fh:case Nh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Uh:case Oh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ml:case kh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function jv(i){switch(i){case Nn:case Cf:return{byteLength:1,components:1};case Na:case Pf:case Tn:return{byteLength:2,components:1};case sh:case rh:return{byteLength:2,components:4};case Yn:case ih:case ni:return{byteLength:4,components:1};case If:case Lf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?st("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function ag(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Yv(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Jv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zv=`#ifdef USE_ALPHAHASH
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
#endif`,$v=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ey=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ty=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ny=`#ifdef USE_AOMAP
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
#endif`,iy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sy=`#ifdef USE_BATCHING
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
#endif`,ry=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ay=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,oy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ly=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cy=`#ifdef USE_IRIDESCENCE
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
#endif`,hy=`#ifdef USE_BUMPMAP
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
#endif`,uy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,py=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,my=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,by=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,vy=`#define PI 3.141592653589793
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
} // validated`,yy=`vec3 transformedNormal = objectNormal;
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
#endif`,_y=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,My=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ay="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ty=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ey=`#ifdef USE_ENVMAP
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
#endif`,Ry=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Cy=`#ifdef USE_ENVMAP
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
#endif`,Py=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Iy=`#ifdef USE_ENVMAP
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
#endif`,Ly=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ny=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Uy=`#ifdef USE_GRADIENTMAP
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
}`,Oy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ky=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,By=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Gy=`#ifdef USE_ENVMAP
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
#endif`,Vy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xy=`PhysicalMaterial material;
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
#endif`,jy=`uniform sampler2D dfgLUT;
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
}`,Ky=`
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
#endif`,Yy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$y=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,r_=`#if defined( USE_POINTS_UV )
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
#endif`,a_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c_=`#if defined( USE_MORPHCOLORS )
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
#endif`,h_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u_=`#ifdef USE_MORPHTARGETS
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
#endif`,f_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,p_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,b_=`#ifdef USE_NORMALMAP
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
#endif`,v_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,__=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,w_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,A_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,E_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,R_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,P_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,I_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,F_=`float getShadowMask() {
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
}`,N_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U_=`#ifdef USE_SKINNING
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
#endif`,O_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,k_=`#ifdef USE_SKINNING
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
#endif`,B_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,z_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,G_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,V_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,H_=`#ifdef USE_TRANSMISSION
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
#endif`,W_=`#ifdef USE_TRANSMISSION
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
#endif`,q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Y_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J_=`uniform sampler2D t2D;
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
}`,Z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$_=`uniform float backgroundBlurriness;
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
}`,Q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t1=`#include <common>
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
}`,n1=`#if DEPTH_PACKING == 3200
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
}`,i1=`#define DISTANCE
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
}`,s1=`#define DISTANCE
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
}`,r1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o1=`uniform float scale;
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
}`,l1=`uniform vec3 diffuse;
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
}`,c1=`#include <common>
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
}`,h1=`uniform vec3 diffuse;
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
}`,u1=`#define LAMBERT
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
}`,f1=`#define LAMBERT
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
}`,d1=`#define MATCAP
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
}`,p1=`#define MATCAP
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
}`,m1=`#define NORMAL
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
}`,g1=`#define NORMAL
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
}`,x1=`#define PHONG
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
}`,b1=`#define PHONG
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
}`,v1=`#define STANDARD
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
}`,y1=`#define STANDARD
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
}`,_1=`#define TOON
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
}`,M1=`#define TOON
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
}`,w1=`uniform float size;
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
}`,S1=`uniform vec3 diffuse;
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
}`,A1=`#include <common>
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
}`,T1=`uniform vec3 color;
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
}`,E1=`uniform float rotation;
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
}`,R1=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:Jv,alphahash_pars_fragment:Zv,alphamap_fragment:$v,alphamap_pars_fragment:Qv,alphatest_fragment:ey,alphatest_pars_fragment:ty,aomap_fragment:ny,aomap_pars_fragment:iy,batching_pars_vertex:sy,batching_vertex:ry,begin_vertex:ay,beginnormal_vertex:oy,bsdfs:ly,iridescence_fragment:cy,bumpmap_pars_fragment:hy,clipping_planes_fragment:uy,clipping_planes_pars_fragment:fy,clipping_planes_pars_vertex:dy,clipping_planes_vertex:py,color_fragment:my,color_pars_fragment:gy,color_pars_vertex:xy,color_vertex:by,common:vy,defaultnormal_vertex:yy,displacementmap_pars_vertex:_y,displacementmap_vertex:My,emissivemap_fragment:wy,emissivemap_pars_fragment:Sy,colorspace_fragment:Ay,colorspace_pars_fragment:Ty,envmap_fragment:Ey,envmap_common_pars_fragment:Ry,envmap_pars_fragment:Cy,envmap_pars_vertex:Py,envmap_physical_pars_fragment:Gy,envmap_vertex:Iy,fog_vertex:Ly,fog_pars_vertex:Dy,fog_fragment:Fy,fog_pars_fragment:Ny,gradientmap_pars_fragment:Uy,lightmap_pars_fragment:Oy,lights_lambert_fragment:ky,lights_lambert_pars_fragment:By,lights_pars_begin:zy,lights_toon_fragment:Vy,lights_toon_pars_fragment:Hy,lights_phong_fragment:Wy,lights_phong_pars_fragment:qy,lights_physical_fragment:Xy,lights_physical_pars_fragment:jy,lights_fragment_begin:Ky,lights_fragment_maps:Yy,lights_fragment_end:Jy,lightprobes_pars_fragment:Zy,logdepthbuf_fragment:$y,logdepthbuf_pars_fragment:Qy,logdepthbuf_pars_vertex:e_,logdepthbuf_vertex:t_,map_fragment:n_,map_pars_fragment:i_,map_particle_fragment:s_,map_particle_pars_fragment:r_,metalnessmap_fragment:a_,metalnessmap_pars_fragment:o_,morphinstance_vertex:l_,morphcolor_vertex:c_,morphnormal_vertex:h_,morphtarget_pars_vertex:u_,morphtarget_vertex:f_,normal_fragment_begin:d_,normal_fragment_maps:p_,normal_pars_fragment:m_,normal_pars_vertex:g_,normal_vertex:x_,normalmap_pars_fragment:b_,clearcoat_normal_fragment_begin:v_,clearcoat_normal_fragment_maps:y_,clearcoat_pars_fragment:__,iridescence_pars_fragment:M_,opaque_fragment:w_,packing:S_,premultiplied_alpha_fragment:A_,project_vertex:T_,dithering_fragment:E_,dithering_pars_fragment:R_,roughnessmap_fragment:C_,roughnessmap_pars_fragment:P_,shadowmap_pars_fragment:I_,shadowmap_pars_vertex:L_,shadowmap_vertex:D_,shadowmask_pars_fragment:F_,skinbase_vertex:N_,skinning_pars_vertex:U_,skinning_vertex:O_,skinnormal_vertex:k_,specularmap_fragment:B_,specularmap_pars_fragment:z_,tonemapping_fragment:G_,tonemapping_pars_fragment:V_,transmission_fragment:H_,transmission_pars_fragment:W_,uv_pars_fragment:q_,uv_pars_vertex:X_,uv_vertex:j_,worldpos_vertex:K_,background_vert:Y_,background_frag:J_,backgroundCube_vert:Z_,backgroundCube_frag:$_,cube_vert:Q_,cube_frag:e1,depth_vert:t1,depth_frag:n1,distance_vert:i1,distance_frag:s1,equirect_vert:r1,equirect_frag:a1,linedashed_vert:o1,linedashed_frag:l1,meshbasic_vert:c1,meshbasic_frag:h1,meshlambert_vert:u1,meshlambert_frag:f1,meshmatcap_vert:d1,meshmatcap_frag:p1,meshnormal_vert:m1,meshnormal_frag:g1,meshphong_vert:x1,meshphong_frag:b1,meshphysical_vert:v1,meshphysical_frag:y1,meshtoon_vert:_1,meshtoon_frag:M1,points_vert:w1,points_frag:S1,shadow_vert:A1,shadow_frag:T1,sprite_vert:E1,sprite_frag:R1},Xe={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},Gi={basic:{uniforms:Un([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:Un([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:Un([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:Un([Xe.common,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.roughnessmap,Xe.metalnessmap,Xe.fog,Xe.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:Un([Xe.common,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.gradientmap,Xe.fog,Xe.lights,{emissive:{value:new Oe(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:Un([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:Un([Xe.points,Xe.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:Un([Xe.common,Xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:Un([Xe.common,Xe.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:Un([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:Un([Xe.sprite,Xe.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:Un([Xe.common,Xe.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:Un([Xe.lights,Xe.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};Gi.physical={uniforms:Un([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var Wh={r:0,b:0,g:0},C1=new Je,og=new pt;og.set(-1,0,0,0,1,0,0,0,1);function P1(i,e,t,n,s,r){let a=new Oe(0),o=s===!0?0:1,l,c,h=null,u=0,f=null;function d(b){let _=b.isScene===!0?b.background:null;if(_&&_.isTexture){let v=b.backgroundBlurriness>0;_=e.get(_,v)}return _}function p(b){let _=!1,v=d(b);v===null?g(a,o):v&&v.isColor&&(g(v,1),_=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(b,_){let v=d(_);v&&v.isCubeTexture?(c===void 0&&(c=new fe(new Mt(1,1,1),new mt({name:"BackgroundCubeMaterial",uniforms:Ir(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,S,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(C1.makeRotationFromEuler(_.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(og),c.material.toneMapped=wt.getTransfer(v.colorSpace)!==Ft,(h!==v||u!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new fe(new _t(2,2),new mt({name:"BackgroundMaterial",uniforms:Ir(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=wt.getTransfer(v.colorSpace)!==Ft,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function g(b,_){b.getRGB(Wh,Xf(i)),t.buffers.color.setClear(Wh.r,Wh.g,Wh.b,_,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),o=_,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,g(a,o)},render:p,addToRenderList:x,dispose:m}}function I1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(I,O,L,R,k){let J=!1,G=u(I,R,L,O);r!==G&&(r=G,c(r.object)),J=d(I,R,L,k),J&&p(I,R,L,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,v(I,O,L,R),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,O,L,R){let k=R.wireframe===!0,J=n[O.id];J===void 0&&(J={},n[O.id]=J);let G=I.isInstancedMesh===!0?I.id:0,H=J[G];H===void 0&&(H={},J[G]=H);let z=H[L.id];z===void 0&&(z={},H[L.id]=z);let V=z[k];return V===void 0&&(V=f(l()),z[k]=V),V}function f(I){let O=[],L=[],R=[];for(let k=0;k<t;k++)O[k]=0,L[k]=0,R[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:L,attributeDivisors:R,object:I,attributes:{},index:null}}function d(I,O,L,R){let k=r.attributes,J=O.attributes,G=0,H=L.getAttributes();for(let z in H)if(H[z].location>=0){let U=k[z],j=J[z];if(j===void 0&&(z==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),z==="instanceColor"&&I.instanceColor&&(j=I.instanceColor)),U===void 0||U.attribute!==j||j&&U.data!==j.data)return!0;G++}return r.attributesNum!==G||r.index!==R}function p(I,O,L,R){let k={},J=O.attributes,G=0,H=L.getAttributes();for(let z in H)if(H[z].location>=0){let U=J[z];U===void 0&&(z==="instanceMatrix"&&I.instanceMatrix&&(U=I.instanceMatrix),z==="instanceColor"&&I.instanceColor&&(U=I.instanceColor));let j={};j.attribute=U,U&&U.data&&(j.data=U.data),k[z]=j,G++}r.attributes=k,r.attributesNum=G,r.index=R}function x(){let I=r.newAttributes;for(let O=0,L=I.length;O<L;O++)I[O]=0}function g(I){m(I,0)}function m(I,O){let L=r.newAttributes,R=r.enabledAttributes,k=r.attributeDivisors;L[I]=1,R[I]===0&&(i.enableVertexAttribArray(I),R[I]=1),k[I]!==O&&(i.vertexAttribDivisor(I,O),k[I]=O)}function b(){let I=r.newAttributes,O=r.enabledAttributes;for(let L=0,R=O.length;L<R;L++)O[L]!==I[L]&&(i.disableVertexAttribArray(L),O[L]=0)}function _(I,O,L,R,k,J,G){G===!0?i.vertexAttribIPointer(I,O,L,k,J):i.vertexAttribPointer(I,O,L,R,k,J)}function v(I,O,L,R){x();let k=R.attributes,J=L.getAttributes(),G=O.defaultAttributeValues;for(let H in J){let z=J[H];if(z.location>=0){let V=k[H];if(V===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(V=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(V=I.instanceColor)),V!==void 0){let U=V.normalized,j=V.itemSize,ee=e.get(V);if(ee===void 0)continue;let Y=ee.buffer,ae=ee.type,te=ee.bytesPerElement,ge=ae===i.INT||ae===i.UNSIGNED_INT||V.gpuType===ih;if(V.isInterleavedBufferAttribute){let re=V.data,q=re.isInterleavedBuffer===!0?re.stride:re.itemSize,_e=V.offset;if(re.isInstancedInterleavedBuffer||re.isInstancedBufferAttribute){for(let ve=0;ve<z.locationSize;ve++)m(z.location+ve,re.meshPerAttribute);I.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ve=0;ve<z.locationSize;ve++)g(z.location+ve);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let ve=0;ve<z.locationSize;ve++)_(z.location+ve,j/z.locationSize,ae,U,q*te,(_e+j/z.locationSize*ve)*te,ge)}else{if(V.isInstancedBufferAttribute){for(let re=0;re<z.locationSize;re++)m(z.location+re,V.meshPerAttribute);I.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let re=0;re<z.locationSize;re++)g(z.location+re);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let re=0;re<z.locationSize;re++)_(z.location+re,j/z.locationSize,ae,U,j*te,j/z.locationSize*re*te,ge)}}else if(G!==void 0){let U=G[H];if(U!==void 0)switch(U.length){case 2:i.vertexAttrib2fv(z.location,U);break;case 3:i.vertexAttrib3fv(z.location,U);break;case 4:i.vertexAttrib4fv(z.location,U);break;default:i.vertexAttrib1fv(z.location,U)}}}}b()}function w(){N();for(let I in n){let O=n[I];for(let L in O){let R=O[L];for(let k in R){let J=R[k];for(let G in J)h(J[G].object),delete J[G];delete R[k]}}delete n[I]}}function S(I){if(n[I.id]===void 0)return;let O=n[I.id];for(let L in O){let R=O[L];for(let k in R){let J=R[k];for(let G in J)h(J[G].object),delete J[G];delete R[k]}}delete n[I.id]}function y(I){for(let O in n){let L=n[O];for(let R in L){let k=L[R];if(k[I.id]===void 0)continue;let J=k[I.id];for(let G in J)h(J[G].object),delete J[G];delete k[I.id]}}}function M(I){for(let O in n){let L=n[O],R=I.isInstancedMesh===!0?I.id:0,k=L[R];if(k!==void 0){for(let J in k){let G=k[J];for(let H in G)h(G[H].object),delete G[H];delete k[J]}delete L[R],Object.keys(L).length===0&&delete n[O]}}}function N(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function L1(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function D1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Jn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let M=y===Tn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Nn&&y!==ni&&!M&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(st("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&st("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&st("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:v,maxSamples:w,samples:S}}function F1(i){let e=this,t=null,n=0,s=!1,r=!1,a=new yi,o=new pt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let b=r?0:n,_=b*4,v=m.clippingState||null;l.value=v,v=h(p,f,_,d);for(let w=0;w!==_;++w)v[w]=t[w];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,v=d;_!==x;++_,v+=4)a.copy(u[_]).applyMatrix4(b,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var _l=class extends hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new qo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mt(5,5,5),r=new mt({name:"CubemapFromEquirect",uniforms:Ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:vs});r.uniforms.tEquirect.value=t;let a=new fe(s,r),o=t.minFilter;return t.minFilter===dn&&(t.minFilter=xt),new Pa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},B0=256,N1=3,U1=20,lg=256,cg=16,O1=3,k1=new E,B1=new Oe,Vi=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Pa(1,10,null),this._boxMesh=new fe(new Mt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=k1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(B1));let g=new Pa(n,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=V0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=G0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(B0,Vf(e))}_fromTexture(e,t){e.mapping===Rr||e.mapping===Da?this._setSize(e.image.length===0?B0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=z0(e,!1,!1),n=Math.log2(e)-N1;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=z0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Rr||e.mapping===Da?(this._cubemapMaterial===null&&(this._cubemapMaterial=V0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=G0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=z1(),this._integrationMaterial=G1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/cg);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-O1)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(lg*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=V1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function z0(i,e,t){return new _l(i,{minFilter:dn,generateMipmaps:e,type:Tn,colorSpace:Gn,depthBuffer:t})}function Ml(i,e,t){return new mt({name:i,uniforms:e,vertexShader:ft.cube_vert,fragmentShader:t,side:jt,blending:vs,depthTest:!1,depthWrite:!1})}function z1(){return Ml("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lg}u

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
	`)}function G1(){return Ml("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cg}},`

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
	`)}function V1(){return Ml("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${U1}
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
	`)}function G0(){return Ml("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function V0(){return Ml("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function H1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===eh||d===th)if(e.has(f)){let p=e.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new _l(p.height);return x.fromEquirectangularTexture(i,f),e.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===eh||d===th,x=d===Rr||d===Da;if(p||x){let g=t.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Vi(i)),g=p?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let b=f.image;return p&&b&&b.height>0||x&&b&&l(b)?(n===null&&(n=new Vi(i)),g=p?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,d){return d===eh?f.mapping=Rr:d===th&&(f.mapping=Da),f}function l(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function W1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&pr("WebGLRenderer: "+n+" extension not supported."),s}}}function q1(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)e.update(x[g],i.ARRAY_BUFFER)}function u(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let b=x!==null?x.array.length:g.array.length/3-1,_=g.count>=65535?ko:Oo,v=new _(Math.ceil(b/3)*6,1),w=v.array;if(x!==null){let y=x.array;m=x.version;for(let M=0,N=0;M<b;M+=3){let A=y[M+0],I=y[M+1],O=y[M+2];w[N++]=A,w[N++]=I,w[N++]=I,w[N++]=O,w[N++]=O,w[N++]=A}}else{m=g.version;for(let y=0,M=0;y<b;y+=3){let N=y+0,A=y+1,I=y+2;w[M++]=N,w[M++]=A,w[M++]=A,w[M++]=I,w[M++]=I,w[M++]=N}}v.version=m;let S=r.get(p);S&&e.remove(S),r.set(p,v)}function f(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function X1(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),t.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let g=0;g<d;g++)x+=f[g];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function j1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ut("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function K1(i,e,t){let n=new WeakMap,s=new at;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let N=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",N)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let v=o.attributes.position.count*_,w=1;v>e.maxTextureSize&&(w=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*w*4*u),y=new No(S,v,w,u);y.type=ni,y.needsUpdate=!0;let M=_*4;for(let A=0;A<u;A++){let I=g[A],O=m[A],L=b[A],R=v*w*4*A;for(let k=0;k<I.count;k++){let J=k*M;d===!0&&(s.fromBufferAttribute(I,k),S[R+J+0]=s.x,S[R+J+1]=s.y,S[R+J+2]=s.z,S[R+J+3]=0),p===!0&&(s.fromBufferAttribute(O,k),S[R+J+4]=s.x,S[R+J+5]=s.y,S[R+J+6]=s.z,S[R+J+7]=0),x===!0&&(s.fromBufferAttribute(L,k),S[R+J+8]=s.x,S[R+J+9]=s.y,S[R+J+10]=s.z,S[R+J+11]=L.itemSize===4?s.w:1)}}f={count:u,texture:y,size:new Ie(v,w)},n.set(o,f),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Y1(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var J1={[Mf]:"LINEAR_TONE_MAPPING",[wf]:"REINHARD_TONE_MAPPING",[Sf]:"CINEON_TONE_MAPPING",[Af]:"ACES_FILMIC_TONE_MAPPING",[Ef]:"AGX_TONE_MAPPING",[Bi]:"NEUTRAL_TONE_MAPPING",[Tf]:"CUSTOM_TONE_MAPPING"};function Z1(i,e,t,n,s,r){let a=new hn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new dt;h.setAttribute("position",new It([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new It([0,2,0,0,2,0],2));let u=new Gc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new fe(h,u),d=new Dn(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,b=null,_=[],v=!1;this.setSize=function(w,S){a.setSize(w,S),o!==null&&o.setSize(w,S),l!==null&&l.setSize(w,S);for(let y=0;y<_.length;y++){let M=_[y];M.setSize&&M.setSize(w,S)}},this.setEffects=function(w){_=w,v=_.length>0&&_[0].isRenderPass===!0;let S=a.width,y=a.height;_.length>0&&o===null&&(o=new hn(S,y,{type:Tn,depthBuffer:!1,stencilBuffer:!1}),l=new hn(S,y,{type:Tn,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&_.some(N=>N.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new fi(S,y),r===!0&&(c.format=_s,c.type=Pr)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let N=0;N<_.length;N++){let A=_[N];A.setSize&&A.setSize(S,y),M&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(w,S){if(g||w.toneMapping===ti&&_.length===0)return!1;if(b=S,S!==null){let y=S.width,M=S.height;(a.width!==y||a.height!==M)&&this.setSize(y,M)}return v===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=ti,!0},this.hasRenderPass=function(){return v},this.end=function(w,S){w.toneMapping=m,g=!0;let y=a,M=o;for(let N=0;N<_.length;N++){let A=_[N];A.enabled!==!1&&(A.render(w,M,y,S),A.needsSwap!==!1&&(y=M,M=M===o?l:o))}if(p!==w.outputColorSpace||x!==w.toneMapping){p=w.outputColorSpace,x=w.toneMapping,u.defines={},wt.getTransfer(p)===Ft&&(u.defines.SRGB_TRANSFER="");let N=J1[x];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,w.setRenderTarget(b),w.render(f,d),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var hg=new Wt,ug=new fi(1,1),fg=new Xo(1),dg=new No,pg=new Ic,mg=new qo,H0=[],W0=[],q0=new Float32Array(16),X0=new Float32Array(9),j0=new Float32Array(4);function Ba(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=H0[s];if(r===void 0&&(r=new Float32Array(s),H0[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function gn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function xn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Xh(i,e){let t=W0[e];t===void 0&&(t=new Int32Array(e),W0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function $1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Q1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2fv(this.addr,e),xn(t,e)}}function eM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gn(t,e))return;i.uniform3fv(this.addr,e),xn(t,e)}}function tM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4fv(this.addr,e),xn(t,e)}}function nM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,n))return;j0.set(n),i.uniformMatrix2fv(this.addr,!1,j0),xn(t,n)}}function iM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,n))return;X0.set(n),i.uniformMatrix3fv(this.addr,!1,X0),xn(t,n)}}function sM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,n))return;q0.set(n),i.uniformMatrix4fv(this.addr,!1,q0),xn(t,n)}}function rM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function aM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2iv(this.addr,e),xn(t,e)}}function oM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;i.uniform3iv(this.addr,e),xn(t,e)}}function lM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4iv(this.addr,e),xn(t,e)}}function cM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function hM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2uiv(this.addr,e),xn(t,e)}}function uM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;i.uniform3uiv(this.addr,e),xn(t,e)}}function fM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4uiv(this.addr,e),xn(t,e)}}function jh(i){return i.version===0&&(i.compareFunction=kf,i.needsUpdate=!0),i}function dM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=jh(ug):r=hg,t.setTexture2D(e||r,s)}function pM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||pg,s)}function mM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=jh(fg):r=mg,t.setTextureCube(e||r,s)}function gM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||dg,s)}function xM(i){switch(i){case 5126:return $1;case 35664:return Q1;case 35665:return eM;case 35666:return tM;case 35674:return nM;case 35675:return iM;case 35676:return sM;case 5124:case 35670:return rM;case 35667:case 35671:return aM;case 35668:case 35672:return oM;case 35669:case 35673:return lM;case 5125:return cM;case 36294:return hM;case 36295:return uM;case 36296:return fM;case 35678:case 36198:case 36298:case 36306:case 35682:return dM;case 35679:case 36299:case 36307:return pM;case 35680:case 36300:case 36308:case 36293:return mM;case 36289:case 36303:case 36311:case 36292:return gM}}function bM(i,e){i.uniform1fv(this.addr,e)}function vM(i,e){let t=Ba(e,this.size,2);i.uniform2fv(this.addr,t)}function yM(i,e){let t=Ba(e,this.size,3);i.uniform3fv(this.addr,t)}function _M(i,e){let t=Ba(e,this.size,4);i.uniform4fv(this.addr,t)}function MM(i,e){let t=Ba(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function wM(i,e){let t=Ba(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function SM(i,e){let t=Ba(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function AM(i,e){i.uniform1iv(this.addr,e)}function TM(i,e){i.uniform2iv(this.addr,e)}function EM(i,e){i.uniform3iv(this.addr,e)}function RM(i,e){i.uniform4iv(this.addr,e)}function CM(i,e){i.uniform1uiv(this.addr,e)}function PM(i,e){i.uniform2uiv(this.addr,e)}function IM(i,e){i.uniform3uiv(this.addr,e)}function LM(i,e){i.uniform4uiv(this.addr,e)}function DM(i,e,t){let n=this.cache,s=e.length,r=Xh(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=jh(ug):a=hg;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function FM(i,e,t){let n=this.cache,s=e.length,r=Xh(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||pg,r[a])}function NM(i,e,t){let n=this.cache,s=e.length,r=Xh(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=jh(fg):a=mg;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function UM(i,e,t){let n=this.cache,s=e.length,r=Xh(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||dg,r[a])}function OM(i){switch(i){case 5126:return bM;case 35664:return vM;case 35665:return yM;case 35666:return _M;case 35674:return MM;case 35675:return wM;case 35676:return SM;case 5124:case 35670:return AM;case 35667:case 35671:return TM;case 35668:case 35672:return EM;case 35669:case 35673:return RM;case 5125:return CM;case 36294:return PM;case 36295:return IM;case 36296:return LM;case 35678:case 36198:case 36298:case 36306:case 35682:return DM;case 35679:case 36299:case 36307:return FM;case 35680:case 36300:case 36308:case 36293:return NM;case 36289:case 36303:case 36311:case 36292:return UM}}var id=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=xM(t.type)}},sd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=OM(t.type)}},rd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},td=/(\w+)(\])?(\[|\.)?/g;function K0(i,e){i.seq.push(e),i.map[e.id]=e}function kM(i,e,t){let n=i.name,s=n.length;for(td.lastIndex=0;;){let r=td.exec(n),a=td.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){K0(t,c===void 0?new id(o,i,e):new sd(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new rd(o),K0(t,u)),t=u}}}var ka=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);kM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Y0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var BM=37297,zM=0;function GM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var J0=new pt;function VM(i){wt._getMatrix(J0,wt.workingColorSpace,i);let e=`mat3( ${J0.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(i)){case Do:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return st("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Z0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+GM(i.getShaderSource(e),o)}else return r}function HM(i,e){let t=VM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var WM={[Mf]:"Linear",[wf]:"Reinhard",[Sf]:"Cineon",[Af]:"ACESFilmic",[Ef]:"AgX",[Bi]:"Neutral",[Tf]:"Custom"};function qM(i,e){let t=WM[e];return t===void 0?(st("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var qh=new E;function XM(){wt.getLuminanceCoefficients(qh);let i=qh.x.toFixed(4),e=qh.y.toFixed(4),t=qh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yl).join(`
`)}function KM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function YM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function yl(i){return i!==""}function $0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Q0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var JM=/^[ \t]*#include +<([\w\d./]+)>/gm;function ad(i){return i.replace(JM,ZM)}function ZM(i,e){let t=ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ad(t)}var $M=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eg(i){return i.replace($M,QM)}function QM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var ew={[Tr]:"SHADOWMAP_TYPE_PCF",[Ia]:"SHADOWMAP_TYPE_VSM"};function tw(i){return ew[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var nw={[Da]:"ENVMAP_MODE_REFRACTION"};function iw(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":nw[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var sw={[Qc]:"ENVMAP_BLENDING_MULTIPLY",[d0]:"ENVMAP_BLENDING_MIX",[p0]:"ENVMAP_BLENDING_ADD"};function rw(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":sw[i.combine]||"ENVMAP_BLENDING_NONE"}function aw(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=tw(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=iw(t),u=rw(t),f=jM(t),d=KM(r),p=s.createProgram(),x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(yl).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(yl).join(`
`),g.length>0&&(g+=`
`)):(x=[tg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yl).join(`
`),g=[tg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?ft.tonemapping_pars_fragment:"",t.toneMapping!==ti?qM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,HM("linearToOutputTexel",t.outputColorSpace),XM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(yl).join(`
`)),a=ad(a),a=$0(a,t),a=Q0(a,t),o=ad(o),o=$0(o,t),o=Q0(o,t),a=eg(a),o=eg(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===zf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=m+x+a,_=m+g+o,v=Y0(s,s.VERTEX_SHADER,b),w=Y0(s,s.FRAGMENT_SHADER,_);s.attachShader(p,v),s.attachShader(p,w),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(A){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(v)||"",L=s.getShaderInfoLog(w)||"",R=I.trim(),k=O.trim(),J=L.trim(),G=!0,H=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,w);else{let z=Z0(s,v,"vertex"),V=Z0(s,w,"fragment");ut("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+R+`
`+z+`
`+V)}else R!==""?st("WebGLProgram: Program Info Log:",R):(k===""||J==="")&&(H=!1);H&&(A.diagnostics={runnable:G,programLog:R,vertexShader:{log:k,prefix:x},fragmentShader:{log:J,prefix:g}})}s.deleteShader(v),s.deleteShader(w),y=new ka(s,p),M=YM(s,p)}let y;this.getUniforms=function(){return y===void 0&&S(this),y};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(p,BM)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=w,this}var ow=0,od=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ld(e),t.set(e,n)),n}},ld=class{constructor(e){this.id=ow++,this.code=e,this.usedTimes=0}};function lw(i){return i===Ws||i===pl||i===ml}function cw(i,e,t,n,s,r){let a=new Uo,o=new od,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,M,N,A,I,O){let L=A.fog,R=I.geometry,k=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,J=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,G=e.get(y.envMap||k,J),H=f[y.type],z=n.precision;y.precision!==null&&(z=n.getMaxPrecision(y.precision),z!==y.precision&&st("WebGLProgram.getParameters:",y.precision,"not supported, using",z,"instead."));let V=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,U=V!==void 0?V.length:0,j=0;R.morphAttributes.position!==void 0&&(j=1),R.morphAttributes.normal!==void 0&&(j=2),R.morphAttributes.color!==void 0&&(j=3);let ee,Y,ae,te;if(H){let Be=Gi[H];ee=Be.vertexShader,Y=Be.fragmentShader}else{ee=y.vertexShader,Y=y.fragmentShader;let Be=o.getVertexShaderStage(y),At=o.getFragmentShaderStage(y);o.update(y,Be,At),ae=Be.id,te=At.id}let ge=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),q=I.isInstancedMesh===!0,_e=I.isBatchedMesh===!0,ve=!!y.map,Me=!!y.matcap,Se=!!G,ie=Se&&G.isPMREMTexture===!0,F=!!y.aoMap,B=!!y.lightMap,Z=!!y.bumpMap&&y.wireframe===!1,X=!!y.normalMap,be=!!y.displacementMap,ce=!!y.emissiveMap,Pe=!!y.metalnessMap,Le=!!y.roughnessMap,Ge=y.anisotropy>0,W=y.clearcoat>0,$=y.diffuseRoughness>0,ye=y.dispersion>0,Re=y.retroreflectivity>0,he=y.iridescence>0,ke=y.sheen>0,Ce=y.transmission>0,Ne=Ge&&!!y.anisotropyMap,P=W&&!!y.clearcoatMap,T=W&&!!y.clearcoatNormalMap,se=W&&!!y.clearcoatRoughnessMap,Ee=$&&!!y.diffuseRoughnessMap,xe=he&&!!y.iridescenceMap,De=he&&!!y.iridescenceThicknessMap,Ue=ke&&!!y.sheenColorMap,de=ke&&!!y.sheenRoughnessMap,pe=!!y.specularMap,oe=!!y.specularColorMap,D=!!y.specularIntensityMap,ne=Ce&&!!y.transmissionMap,K=Ce&&!!y.thicknessMap,Ae=!!y.gradientMap,Te=!!y.alphaMap,we=y.alphaTest>0,qe=!!y.alphaHash,ht=!!y.extensions,Fe=ti;y.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(Fe=i.toneMapping);let Ye=ie?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,rt={shaderID:H,shaderType:y.type,shaderName:y.name,vertexShader:ee,fragmentShader:Y,defines:y.defines,customVertexShaderID:ae,customFragmentShaderID:te,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:z,batching:_e,batchingColor:_e&&I._colorsTexture!==null,instancing:q,instancingColor:q&&I.instanceColor!==null,instancingMorph:q&&I.morphTexture!==null,outputColorSpace:ge===null?i.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:wt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:ve,matcap:Me,envMap:Se,envMapMode:Se&&G.mapping,envMapPMREM:ie,envMapMaxLod:ie?Ye.length-1:null,envMapSize:ie?Ye[0].width:null,aoMap:F,lightMap:B,bumpMap:Z,normalMap:X,displacementMap:be,emissiveMap:ce,normalMapObjectSpace:X&&y.normalMapType===v0,normalMapTangentSpace:X&&y.normalMapType===xl,packedNormalMap:X&&y.normalMapType===xl&&lw(y.normalMap.format),metalnessMap:Pe,roughnessMap:Le,anisotropy:Ge,anisotropyMap:Ne,clearcoat:W,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:se,diffuseRoughness:$,diffuseRoughnessMap:Ee,dispersion:ye,retroreflection:Re,iridescence:he,iridescenceMap:xe,iridescenceThicknessMap:De,sheen:ke,sheenColorMap:Ue,sheenRoughnessMap:de,specularMap:pe,specularColorMap:oe,specularIntensityMap:D,transmission:Ce,transmissionMap:ne,thicknessMap:K,gradientMap:Ae,opaque:y.transparent===!1&&y.blending===La&&y.alphaToCoverage===!1,alphaMap:Te,alphaTest:we,alphaHash:qe,combine:y.combine,mapUv:ve&&d(y.map.channel),aoMapUv:F&&d(y.aoMap.channel),lightMapUv:B&&d(y.lightMap.channel),bumpMapUv:Z&&d(y.bumpMap.channel),normalMapUv:X&&d(y.normalMap.channel),displacementMapUv:be&&d(y.displacementMap.channel),emissiveMapUv:ce&&d(y.emissiveMap.channel),metalnessMapUv:Pe&&d(y.metalnessMap.channel),roughnessMapUv:Le&&d(y.roughnessMap.channel),anisotropyMapUv:Ne&&d(y.anisotropyMap.channel),clearcoatMapUv:P&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ee&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:De&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:de&&d(y.sheenRoughnessMap.channel),specularMapUv:pe&&d(y.specularMap.channel),specularColorMapUv:oe&&d(y.specularColorMap.channel),specularIntensityMapUv:D&&d(y.specularIntensityMap.channel),transmissionMapUv:ne&&d(y.transmissionMap.channel),thicknessMapUv:K&&d(y.thicknessMap.channel),alphaMapUv:Te&&d(y.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(X||Ge),vertexNormals:!!R.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!R.attributes.uv&&(ve||Te),fog:!!L,useFog:y.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||R.attributes.normal===void 0&&X===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:re,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:j,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:O.filter(Be=>Be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:Fe,decodeVideoTexture:ve&&y.map.isVideoTexture===!0&&wt.getTransfer(y.map.colorSpace)===Ft,decodeVideoTextureEmissive:ce&&y.emissiveMap.isVideoTexture===!0&&wt.getTransfer(y.emissiveMap.colorSpace)===Ft,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Nt,flipSided:y.side===jt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ht&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&y.extensions.multiDraw===!0||_e)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return rt.vertexUv1s=l.has(1),rt.vertexUv2s=l.has(2),rt.vertexUv3s=l.has(3),l.clear(),rt}function x(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let N in y.defines)M.push(N),M.push(y.defines[N]);return y.isRawShaderMaterial===!1&&(g(M,y),m(M,y),M.push(i.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function g(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapPMREM),y.push(M.envMapMaxLod),y.push(M.envMapSize),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.diffuseRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.numSunLights),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numSunLightShadows),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.numLightProbeGrids),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function m(y,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function b(y){let M=f[y.type],N;if(M){let A=Gi[M];N=U0.clone(A.uniforms)}else N=y.uniforms;return N}function _(y,M){let N=h.get(M);return N!==void 0?++N.usedTimes:(N=new aw(i,M,y,s),c.push(N),h.set(M,N)),N}function v(y){if(--y.usedTimes===0){let M=c.indexOf(y);c[M]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function w(y){o.remove(y)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:b,acquireProgram:_,releaseProgram:v,releaseShaderCache:w,programs:c,dispose:S}}function hw(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function uw(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ng(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ig(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,x,g,m){let b=i[e];return b===void 0?(b={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},i[e]=b):(b.id=f.id,b.object=f,b.geometry=d,b.material=p,b.materialVariant=a(f),b.groupOrder=x,b.renderOrder=f.renderOrder,b.z=g,b.group=m),e++,b}function l(f,d,p,x,g,m,b){b.reversedDepth===!0&&(g=-g);let _=o(f,d,p,x,g,m);p.transmission>0?n.push(_):p.transparent===!0?s.push(_):t.push(_)}function c(f,d,p,x,g,m){let b=o(f,d,p,x,g,m);p.transmission>0?n.unshift(b):p.transparent===!0?s.unshift(b):t.unshift(b)}function h(f,d){t.length>1&&t.sort(f||uw),n.length>1&&n.sort(d||ng),s.length>1&&s.sort(d||ng)}function u(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function fw(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new ig,i.set(n,[a])):s>=r.length?(a=new ig,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function dw(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new E,color:new Oe};break;case"SpotLight":t={position:new E,direction:new E,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new E,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new E,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new E,halfWidth:new E,halfHeight:new E};break}return i[e.id]=t,t}}}function pw(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var mw=0;function gw(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function xw(i){let e=new dw,t=pw(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new E);let s=new E,r=new Je,a=new Je;function o(c){let h=0,u=0,f=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,b=0,_=0,v=0,w=0,S=0,y=0,M=0,N=0,A=0;c.sort(gw);for(let O=0,L=c.length;O<L;O++){let R=c[O],k=R.color,J=R.intensity,G=R.distance,H=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Ws?H=R.shadow.map.texture:H=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=k.r*J,u+=k.g*J,f+=k.b*J;else if(R.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(R.sh.coefficients[z],J);A++}else if(R.isSunLight){let z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let V=R.shadow,U=t.get(R);U.shadowIntensity=V.intensity,U.shadowBias=V.bias,U.shadowNormalBias=V.normalBias,U.shadowRadius=V.radius,U.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[p]=U,n.sunShadowMap[p]=H;let j=V.getViewportCount();for(let ee=0;ee<j;ee++)n.sunShadowMatrix[x+ee]=V.getMatrix(ee),n.sunShadowCascade[x+ee]=V._cascadeData[ee];x+=j,p++}n.sun[d]=z,d++}else if(R.isDirectionalLight){let z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let V=R.shadow,U=t.get(R);U.shadowIntensity=V.intensity,U.shadowBias=V.bias,U.shadowNormalBias=V.normalBias,U.shadowRadius=V.radius,U.shadowMapSize=V.mapSize,n.directionalShadow[g]=U,n.directionalShadowMap[g]=H,n.directionalShadowMatrix[g]=R.shadow.matrix,w++}n.directional[g]=z,g++}else if(R.isSpotLight){let z=e.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(k).multiplyScalar(J),z.distance=G,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,n.spot[b]=z;let V=R.shadow;if(R.map&&(n.spotLightMap[M]=R.map,M++,V.updateMatrices(R),R.castShadow&&N++),n.spotLightMatrix[b]=V.matrix,R.castShadow){let U=t.get(R);U.shadowIntensity=V.intensity,U.shadowBias=V.bias,U.shadowNormalBias=V.normalBias,U.shadowRadius=V.radius,U.shadowMapSize=V.mapSize,n.spotShadow[b]=U,n.spotShadowMap[b]=H,y++}b++}else if(R.isRectAreaLight){let z=e.get(R);z.color.copy(k).multiplyScalar(J),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),n.rectArea[_]=z,_++}else if(R.isPointLight){let z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){let V=R.shadow,U=t.get(R);U.shadowIntensity=V.intensity,U.shadowBias=V.bias,U.shadowNormalBias=V.normalBias,U.shadowRadius=V.radius,U.shadowMapSize=V.mapSize,U.shadowCameraNear=V.camera.near,U.shadowCameraFar=V.camera.far,n.pointShadow[m]=U,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=R.shadow.matrix,S++}n.point[m]=z,m++}else if(R.isHemisphereLight){let z=e.get(R);z.skyColor.copy(R.color).multiplyScalar(J),z.groundColor.copy(R.groundColor).multiplyScalar(J),n.hemi[v]=z,v++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Xe.LTC_FLOAT_1,n.rectAreaLTC2=Xe.LTC_FLOAT_2):(n.rectAreaLTC1=Xe.LTC_HALF_1,n.rectAreaLTC2=Xe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.sunLength!==d||I.directionalLength!==g||I.pointLength!==m||I.spotLength!==b||I.rectAreaLength!==_||I.hemiLength!==v||I.numSunShadows!==p||I.numDirectionalShadows!==w||I.numPointShadows!==S||I.numSpotShadows!==y||I.numSpotMaps!==M||I.numLightProbes!==A)&&(n.sun.length=d,n.directional.length=g,n.spot.length=b,n.rectArea.length=_,n.point.length=m,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+M-N,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=A,I.sunLength=d,I.directionalLength=g,I.pointLength=m,I.spotLength=b,I.rectAreaLength=_,I.hemiLength=v,I.numSunShadows=p,I.numDirectionalShadows=w,I.numPointShadows=S,I.numSpotShadows=y,I.numSpotMaps=M,I.numLightProbes=A,n.version=mw++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let b=0,_=c.length;b<_;b++){let v=c[b];if(v.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(m),u++}else if(v.isDirectionalLight){let w=n.directional[f];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),f++}else if(v.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function sg(i){let e=new xw(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function bw(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new sg(i),e.set(s,[o])):r>=a.length?(o=new sg(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var vw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yw=`uniform sampler2D shadow_pass;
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
}`,_w=[new E(1,0,0),new E(-1,0,0),new E(0,1,0),new E(0,-1,0),new E(0,0,1),new E(0,0,-1)],Mw=[new E(0,-1,0),new E(0,-1,0),new E(0,0,1),new E(0,0,-1),new E(0,-1,0),new E(0,-1,0)],rg=new Je,vl=new E,nd=new E;function ww(i,e,t){let n=new zs,s=new Ie,r=new Ie,a=new at,o=new Gs,l=new Vc,c={},h=t.maxTextureSize,u={[Fn]:jt,[jt]:Fn,[Nt]:Nt},f=new mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:vw,fragmentShader:yw}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new dt;p.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new fe(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tr;let m=this.type;this.render=function(S,y,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Zm&&(st("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Tr);let N=i.getRenderTarget(),A=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),O=i.state;O.setBlending(vs),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let L=m!==this.type;L&&y.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(k=>k.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,k=S.length;R<k;R++){let J=S[R],G=J.shadow;if(G===void 0){st("WebGLShadowMap:",J,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let H=G.getFrameExtents();s.multiply(H),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,G.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=z,G.map===null||L===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Ia){if(J.isPointLight){st("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new hn(s.x,s.y,{format:Ws,type:Tn,minFilter:xt,magFilter:xt,generateMipmaps:!1}),G.map.texture.name=J.name+".shadowMap",G.map.depthTexture=new fi(s.x,s.y,ni),G.map.depthTexture.name=J.name+".shadowMapDepth",G.map.depthTexture.format=_i,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=tn,G.map.depthTexture.magFilter=tn}else J.isPointLight?(G.map=new _l(s.x),G.map.depthTexture=new Xo(s.x,Yn)):(G.map=new hn(s.x,s.y),G.map.depthTexture=new fi(s.x,s.y,Yn)),G.map.depthTexture.name=J.name+".shadowMap",G.map.depthTexture.format=_i,this.type===Tr?(G.map.depthTexture.compareFunction=z?Of:bl,G.map.depthTexture.minFilter=xt,G.map.depthTexture.magFilter=xt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=tn,G.map.depthTexture.magFilter=tn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let V=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();J.isPointLight!==!0&&G.updateMatrices(J,M);let U=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:M.layers;for(let j=0;j<V;j++){let ee=G.getCamera(j);if(J.isPointLight){let Y=G.camera,ae=G.matrix,te=J.distance||Y.far;te!==Y.far&&(Y.far=te,Y.updateProjectionMatrix()),vl.setFromMatrixPosition(J.matrixWorld),Y.position.copy(vl),nd.copy(Y.position),nd.add(_w[j]),Y.up.copy(Mw[j]),Y.lookAt(nd),Y.updateMatrixWorld(),ae.makeTranslation(-vl.x,-vl.y,-vl.z),rg.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),G._frustum.setFromProjectionMatrix(rg,Y.coordinateSystem,Y.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,j),i.clear();else{j===0&&(i.setRenderTarget(G.map),i.clear());let Y=G.getViewport(j);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),O.viewport(a)}n=G.getFrustum(j),v(y,M,ee,J,U,this.type)}G.isPointLightShadow!==!0&&this.type===Ia&&b(G,M),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(N,A,I)};function b(S,y){let M=e.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new hn(s.x,s.y,{format:Ws,type:Tn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(y,null,M,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(y,null,M,d,x,null)}function _(S,y,M,N){let A=null,I=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)A=I;else if(A=M.isPointLight===!0?l:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let O=A.uuid,L=y.uuid,R=c[O];R===void 0&&(R={},c[O]=R);let k=R[L];k===void 0&&(k=A.clone(),R[L]=k,y.addEventListener("dispose",w)),A=k}if(A.visible=y.visible,A.wireframe=y.wireframe,N===Ia?A.side=y.shadowSide!==null?y.shadowSide:y.side:A.side=y.shadowSide!==null?y.shadowSide:u[y.side],A.alphaMap=y.alphaMap,A.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,A.map=y.map,A.clipShadows=y.clipShadows,A.clippingPlanes=y.clippingPlanes,A.clipIntersection=y.clipIntersection,A.displacementMap=y.displacementMap,A.displacementScale=y.displacementScale,A.displacementBias=y.displacementBias,A.wireframeLinewidth=y.wireframeLinewidth,A.linewidth=y.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let O=i.properties.get(A);O.light=M}return A}function v(S,y,M,N,A,I){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===Ia)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let R=e.update(S),k=S.material;if(Array.isArray(k)){let J=R.groups;for(let G=0,H=J.length;G<H;G++){let z=J[G],V=k[z.materialIndex];if(V&&V.visible){let U=_(S,V,N,I);S.onBeforeShadow(i,S,y,M,R,U,z),i.renderBufferDirect(M,null,R,U,S,z),S.onAfterShadow(i,S,y,M,R,U,z)}}}else if(k.visible){let J=_(S,k,N,I);S.onBeforeShadow(i,S,y,M,R,J,null),i.renderBufferDirect(M,null,R,J,S,null),S.onAfterShadow(i,S,y,M,R,J,null)}}let L=S.children;for(let R=0,k=L.length;R<k;R++)v(L[R],y,M,N,A,I)}function w(S){S.target.removeEventListener("dispose",w);for(let M in c){let N=c[M],A=S.target.uuid;A in N&&(N[A].dispose(),delete N[A])}}}function Sw(i,e){function t(){let D=!1,ne=new at,K=null,Ae=new at(0,0,0,0);return{setMask:function(Te){K!==Te&&!D&&(i.colorMask(Te,Te,Te,Te),K=Te)},setLocked:function(Te){D=Te},setClear:function(Te,we,qe,ht,Fe){Fe===!0&&(Te*=ht,we*=ht,qe*=ht),ne.set(Te,we,qe,ht),Ae.equals(ne)===!1&&(i.clearColor(Te,we,qe,ht),Ae.copy(ne))},reset:function(){D=!1,K=null,Ae.set(-1,0,0,0)}}}function n(){let D=!1,ne=!1,K=null,Ae=null,Te=null;return{setReversed:function(we){if(ne!==we){let qe=e.get("EXT_clip_control");we?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),ne=we;let ht=Te;Te=null,this.setClear(ht)}},getReversed:function(){return ne},setTest:function(we){we?re(i.DEPTH_TEST):q(i.DEPTH_TEST)},setMask:function(we){K!==we&&!D&&(i.depthMask(we),K=we)},setFunc:function(we){if(ne&&(we=C0[we]),Ae!==we){switch(we){case wc:i.depthFunc(i.NEVER);break;case ua:i.depthFunc(i.ALWAYS);break;case Sc:i.depthFunc(i.LESS);break;case fa:i.depthFunc(i.LEQUAL);break;case Ac:i.depthFunc(i.EQUAL);break;case Tc:i.depthFunc(i.GEQUAL);break;case Ec:i.depthFunc(i.GREATER);break;case Rc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ae=we}},setLocked:function(we){D=we},setClear:function(we){Te!==we&&(Te=we,ne&&(we=1-we),i.clearDepth(we))},reset:function(){D=!1,K=null,Ae=null,Te=null,ne=!1}}}function s(){let D=!1,ne=null,K=null,Ae=null,Te=null,we=null,qe=null,ht=null,Fe=null;return{setTest:function(Ye){D||(Ye?re(i.STENCIL_TEST):q(i.STENCIL_TEST))},setMask:function(Ye){ne!==Ye&&!D&&(i.stencilMask(Ye),ne=Ye)},setFunc:function(Ye,rt,Be){(K!==Ye||Ae!==rt||Te!==Be)&&(i.stencilFunc(Ye,rt,Be),K=Ye,Ae=rt,Te=Be)},setOp:function(Ye,rt,Be){(we!==Ye||qe!==rt||ht!==Be)&&(i.stencilOp(Ye,rt,Be),we=Ye,qe=rt,ht=Be)},setLocked:function(Ye){D=Ye},setClear:function(Ye){Fe!==Ye&&(i.clearStencil(Ye),Fe=Ye)},reset:function(){D=!1,ne=null,K=null,Ae=null,Te=null,we=null,qe=null,ht=null,Fe=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],x=null,g=!1,m=null,b=null,_=null,v=null,w=null,S=null,y=null,M=new Oe(0,0,0),N=0,A=!1,I=null,O=null,L=null,R=null,k=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,H=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(z)[1]),G=H>=1):z.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),G=H>=2);let V=null,U={},j=i.getParameter(i.SCISSOR_BOX),ee=i.getParameter(i.VIEWPORT),Y=new at().fromArray(j),ae=new at().fromArray(ee);function te(D,ne,K,Ae){let Te=new Uint8Array(4),we=i.createTexture();i.bindTexture(D,we),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<K;qe++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,Ae,0,i.RGBA,i.UNSIGNED_BYTE,Te):i.texImage2D(ne+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Te);return we}let ge={};ge[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),ge[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ge[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),re(i.DEPTH_TEST),a.setFunc(fa),Z(!1),X(xf),re(i.CULL_FACE),F(vs);function re(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function q(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function _e(D,ne){return f[D]!==ne?(i.bindFramebuffer(D,ne),f[D]=ne,D===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ne),D===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ne),!0):!1}function ve(D,ne){let K=p,Ae=!1;if(D){K=d.get(ne),K===void 0&&(K=[],d.set(ne,K));let Te=D.textures;if(K.length!==Te.length||K[0]!==i.COLOR_ATTACHMENT0){for(let we=0,qe=Te.length;we<qe;we++)K[we]=i.COLOR_ATTACHMENT0+we;K.length=Te.length,Ae=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,Ae=!0);Ae&&i.drawBuffers(K)}function Me(D){return x!==D?(i.useProgram(D),x=D,!0):!1}let Se={[Yt]:i.FUNC_ADD,[$m]:i.FUNC_SUBTRACT,[Qm]:i.FUNC_REVERSE_SUBTRACT};Se[e0]=i.MIN,Se[t0]=i.MAX;let ie={[Er]:i.ZERO,[Ut]:i.ONE,[n0]:i.SRC_COLOR,[_f]:i.SRC_ALPHA,[l0]:i.SRC_ALPHA_SATURATE,[a0]:i.DST_COLOR,[s0]:i.DST_ALPHA,[i0]:i.ONE_MINUS_SRC_COLOR,[fn]:i.ONE_MINUS_SRC_ALPHA,[o0]:i.ONE_MINUS_DST_COLOR,[r0]:i.ONE_MINUS_DST_ALPHA,[c0]:i.CONSTANT_COLOR,[h0]:i.ONE_MINUS_CONSTANT_COLOR,[u0]:i.CONSTANT_ALPHA,[f0]:i.ONE_MINUS_CONSTANT_ALPHA};function F(D,ne,K,Ae,Te,we,qe,ht,Fe,Ye){if(D===vs){g===!0&&(q(i.BLEND),g=!1);return}if(g===!1&&(re(i.BLEND),g=!0),D!==mn){if(D!==m||Ye!==A){if((b!==Yt||w!==Yt)&&(i.blendEquation(i.FUNC_ADD),b=Yt,w=Yt),Ye)switch(D){case La:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ys:i.blendFunc(i.ONE,i.ONE);break;case vf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ut("WebGLState: Invalid blending: ",D);break}else switch(D){case La:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vf:ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yf:ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ut("WebGLState: Invalid blending: ",D);break}_=null,v=null,S=null,y=null,M.set(0,0,0),N=0,m=D,A=Ye}return}Te=Te||ne,we=we||K,qe=qe||Ae,(ne!==b||Te!==w)&&(i.blendEquationSeparate(Se[ne],Se[Te]),b=ne,w=Te),(K!==_||Ae!==v||we!==S||qe!==y)&&(i.blendFuncSeparate(ie[K],ie[Ae],ie[we],ie[qe]),_=K,v=Ae,S=we,y=qe),(ht.equals(M)===!1||Fe!==N)&&(i.blendColor(ht.r,ht.g,ht.b,Fe),M.copy(ht),N=Fe),m=D,A=!1}function B(D,ne){D.side===Nt?q(i.CULL_FACE):re(i.CULL_FACE);let K=D.side===jt;ne&&(K=!K),Z(K),D.blending===La&&D.transparent===!1?F(vs):F(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let Ae=D.stencilWrite;o.setTest(Ae),Ae&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ce(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):q(i.SAMPLE_ALPHA_TO_COVERAGE)}function Z(D){I!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),I=D)}function X(D){D!==Ym?(re(i.CULL_FACE),D!==O&&(D===xf?i.cullFace(i.BACK):D===Jm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):q(i.CULL_FACE),O=D}function be(D){D!==L&&(G&&i.lineWidth(D),L=D)}function ce(D,ne,K){D?(re(i.POLYGON_OFFSET_FILL),(R!==ne||k!==K)&&(R=ne,k=K,a.getReversed()&&(ne=-ne,K=-K),i.polygonOffset(ne,K))):q(i.POLYGON_OFFSET_FILL)}function Pe(D){D?re(i.SCISSOR_TEST):q(i.SCISSOR_TEST)}function Le(D){D===void 0&&(D=i.TEXTURE0+J-1),V!==D&&(i.activeTexture(D),V=D)}function Ge(D,ne,K){K===void 0&&(V===null?K=i.TEXTURE0+J-1:K=V);let Ae=U[K];Ae===void 0&&(Ae={type:void 0,texture:void 0},U[K]=Ae),(Ae.type!==D||Ae.texture!==ne)&&(V!==K&&(i.activeTexture(K),V=K),i.bindTexture(D,ne||ge[D]),Ae.type=D,Ae.texture=ne)}function W(){let D=U[V];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function $(){try{i.compressedTexImage2D(...arguments)}catch(D){ut("WebGLState:",D)}}function ye(){try{i.compressedTexImage3D(...arguments)}catch(D){ut("WebGLState:",D)}}function Re(){try{i.texSubImage2D(...arguments)}catch(D){ut("WebGLState:",D)}}function he(){try{i.texSubImage3D(...arguments)}catch(D){ut("WebGLState:",D)}}function ke(){try{i.compressedTexSubImage2D(...arguments)}catch(D){ut("WebGLState:",D)}}function Ce(){try{i.compressedTexSubImage3D(...arguments)}catch(D){ut("WebGLState:",D)}}function Ne(){try{i.texStorage2D(...arguments)}catch(D){ut("WebGLState:",D)}}function P(){try{i.texStorage3D(...arguments)}catch(D){ut("WebGLState:",D)}}function T(){try{i.texImage2D(...arguments)}catch(D){ut("WebGLState:",D)}}function se(){try{i.texImage3D(...arguments)}catch(D){ut("WebGLState:",D)}}function Ee(D){return u[D]!==void 0?u[D]:i.getParameter(D)}function xe(D,ne){u[D]!==ne&&(i.pixelStorei(D,ne),u[D]=ne)}function De(D){Y.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Y.copy(D))}function Ue(D){ae.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),ae.copy(D))}function de(D,ne){let K=c.get(ne);K===void 0&&(K=new WeakMap,c.set(ne,K));let Ae=K.get(D);Ae===void 0&&(Ae=i.getUniformBlockIndex(ne,D.name),i.uniformBlockBinding(ne,Ae,Ae),K.set(D,Ae))}function pe(D,ne,K){let Te=c.get(ne).get(D);l[Te]!==K&&(i.bindBufferBase(i.UNIFORM_BUFFER,Te,K),l[Te]=K)}function oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},V=null,U={},f={},l={},d=new WeakMap,p=[],x=null,g=!1,m=null,b=null,_=null,v=null,w=null,S=null,y=null,M=new Oe(0,0,0),N=0,A=!1,I=null,O=null,L=null,R=null,k=null,Y.set(0,0,i.canvas.width,i.canvas.height),ae.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:re,disable:q,bindFramebuffer:_e,drawBuffers:ve,useProgram:Me,setBlending:F,setMaterial:B,setFlipSided:Z,setCullFace:X,setLineWidth:be,setPolygonOffset:ce,setScissorTest:Pe,activeTexture:Le,bindTexture:Ge,unbindTexture:W,compressedTexImage2D:$,compressedTexImage3D:ye,texImage2D:T,texImage3D:se,pixelStorei:xe,getParameter:Ee,updateUBOMapping:de,uniformBlockBinding:pe,texStorage2D:Ne,texStorage3D:P,texSubImage2D:Re,texSubImage3D:he,compressedTexSubImage2D:ke,compressedTexSubImage3D:Ce,scissor:De,viewport:Ue,reset:oe}}function Aw(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ie,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(P=>p.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,T){return g?new OffscreenCanvas(P,T):ma("canvas")}function b(P,T,se){let Ee=1,xe=Ne(P);if((xe.width>se||xe.height>se)&&(Ee=se/Math.max(xe.width,xe.height)),Ee<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let De=Math.floor(Ee*xe.width),Ue=Math.floor(Ee*xe.height);f===void 0&&(f=m(De,Ue));let de=T?m(De,Ue):f;return de.width=De,de.height=Ue,de.getContext("2d").drawImage(P,0,0,De,Ue),st("WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+De+"x"+Ue+")."),de}else return"data"in P&&st("WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+")."),P;return P}function _(P){return P.generateMipmaps}function v(P){i.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(P,T,se,Ee,xe,De=!1){if(P!==null){if(i[P]!==void 0)return i[P];st("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ue;Ee&&(Ue=e.get("EXT_texture_norm16"),Ue||st("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let de=T;if(T===i.RED&&(se===i.FLOAT&&(de=i.R32F),se===i.HALF_FLOAT&&(de=i.R16F),se===i.UNSIGNED_BYTE&&(de=i.R8),se===i.UNSIGNED_SHORT&&Ue&&(de=Ue.R16_EXT),se===i.SHORT&&Ue&&(de=Ue.R16_SNORM_EXT)),T===i.RED_INTEGER&&(se===i.UNSIGNED_BYTE&&(de=i.R8UI),se===i.UNSIGNED_SHORT&&(de=i.R16UI),se===i.UNSIGNED_INT&&(de=i.R32UI),se===i.BYTE&&(de=i.R8I),se===i.SHORT&&(de=i.R16I),se===i.INT&&(de=i.R32I)),T===i.RG&&(se===i.FLOAT&&(de=i.RG32F),se===i.HALF_FLOAT&&(de=i.RG16F),se===i.UNSIGNED_BYTE&&(de=i.RG8),se===i.UNSIGNED_SHORT&&Ue&&(de=Ue.RG16_EXT),se===i.SHORT&&Ue&&(de=Ue.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(se===i.UNSIGNED_BYTE&&(de=i.RG8UI),se===i.UNSIGNED_SHORT&&(de=i.RG16UI),se===i.UNSIGNED_INT&&(de=i.RG32UI),se===i.BYTE&&(de=i.RG8I),se===i.SHORT&&(de=i.RG16I),se===i.INT&&(de=i.RG32I)),T===i.RGB_INTEGER&&(se===i.UNSIGNED_BYTE&&(de=i.RGB8UI),se===i.UNSIGNED_SHORT&&(de=i.RGB16UI),se===i.UNSIGNED_INT&&(de=i.RGB32UI),se===i.BYTE&&(de=i.RGB8I),se===i.SHORT&&(de=i.RGB16I),se===i.INT&&(de=i.RGB32I)),T===i.RGBA_INTEGER&&(se===i.UNSIGNED_BYTE&&(de=i.RGBA8UI),se===i.UNSIGNED_SHORT&&(de=i.RGBA16UI),se===i.UNSIGNED_INT&&(de=i.RGBA32UI),se===i.BYTE&&(de=i.RGBA8I),se===i.SHORT&&(de=i.RGBA16I),se===i.INT&&(de=i.RGBA32I)),T===i.RGB&&(se===i.UNSIGNED_SHORT&&Ue&&(de=Ue.RGB16_EXT),se===i.SHORT&&Ue&&(de=Ue.RGB16_SNORM_EXT),se===i.UNSIGNED_INT_5_9_9_9_REV&&(de=i.RGB9_E5),se===i.UNSIGNED_INT_10F_11F_11F_REV&&(de=i.R11F_G11F_B10F)),T===i.RGBA){let pe=De?Do:wt.getTransfer(xe);se===i.FLOAT&&(de=i.RGBA32F),se===i.HALF_FLOAT&&(de=i.RGBA16F),se===i.UNSIGNED_BYTE&&(de=pe===Ft?i.SRGB8_ALPHA8:i.RGBA8),se===i.UNSIGNED_SHORT&&Ue&&(de=Ue.RGBA16_EXT),se===i.SHORT&&Ue&&(de=Ue.RGBA16_SNORM_EXT),se===i.UNSIGNED_SHORT_4_4_4_4&&(de=i.RGBA4),se===i.UNSIGNED_SHORT_5_5_5_1&&(de=i.RGB5_A1)}return(de===i.R16F||de===i.R32F||de===i.RG16F||de===i.RG32F||de===i.RGBA16F||de===i.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function y(P,T){let se;return P?T===null||T===Yn||T===Pr?se=i.DEPTH24_STENCIL8:T===ni?se=i.DEPTH32F_STENCIL8:T===Na&&(se=i.DEPTH24_STENCIL8,st("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Yn||T===Pr?se=i.DEPTH_COMPONENT24:T===ni?se=i.DEPTH_COMPONENT32F:T===Na&&(se=i.DEPTH_COMPONENT16),se}function M(P,T){return _(P)===!0||P.isFramebufferTexture&&P.minFilter!==tn&&P.minFilter!==xt?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function N(P){let T=new WeakRef(P);n.get(P).__ref=T,p.add(T),x.register(P,T,T)}function A(P){let T=n.get(P).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function I(P){L(P.target)}function O(P){R(P.target)}function L(P){P.removeEventListener("dispose",I),A(P),J(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function R(P){P.removeEventListener("dispose",O),A(P),H(P)}function k(){for(let P of p){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?R(T):L(T))}p.clear(),u.clear()}function J(P){let T=n.get(P);if(T.__webglInit===void 0)return;let se=P.source,Ee=d.get(se);if(Ee){let xe=Ee[T.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&G(P),Object.keys(Ee).length===0&&d.delete(se)}n.remove(P)}function G(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let se=P.source,Ee=d.get(se);delete Ee[T.__cacheKey],a.memory.textures--}function H(P){let T=n.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let se=P.depthTexture;if(se&&se.renderTarget===P&&L(se),P.isWebGLCubeRenderTarget)for(let xe=0;xe<6;xe++){if(Array.isArray(T.__webglFramebuffer[xe]))for(let De=0;De<T.__webglFramebuffer[xe].length;De++)i.deleteFramebuffer(T.__webglFramebuffer[xe][De]);else i.deleteFramebuffer(T.__webglFramebuffer[xe]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[xe])}else{if(Array.isArray(T.__webglFramebuffer))for(let xe=0;xe<T.__webglFramebuffer.length;xe++)i.deleteFramebuffer(T.__webglFramebuffer[xe]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let xe=0;xe<T.__webglColorRenderbuffer.length;xe++)T.__webglColorRenderbuffer[xe]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[xe]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Ee=P.textures;for(let xe=0,De=Ee.length;xe<De;xe++){let Ue=n.get(Ee[xe]);Ue.__webglTexture&&(i.deleteTexture(Ue.__webglTexture),a.memory.textures--),n.remove(Ee[xe])}n.remove(P)}let z=0;function V(){z=0}function U(){return z}function j(P){z=P}function ee(){let P=z;return P>=s.maxTextures&&st("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,P}function Y(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function ae(P,T){let se=n.get(P);if(P.isVideoTexture&&ke(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&se.__version!==P.version){let Ee=P.image;if(Ee===null)st("WebGLRenderer: Texture marked for update but no image data found.");else if(Ee.complete===!1)st("WebGLRenderer: Texture marked for update but image is incomplete");else{B(se,P,T);return}}else P.isExternalTexture&&(se.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,se.__webglTexture,i.TEXTURE0+T)}function te(P,T){let se=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&se.__version!==P.version){B(se,P,T);return}else P.isExternalTexture&&(se.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,se.__webglTexture,i.TEXTURE0+T)}function ge(P,T){let se=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&se.__version!==P.version){B(se,P,T);return}t.bindTexture(i.TEXTURE_3D,se.__webglTexture,i.TEXTURE0+T)}function re(P,T){let se=n.get(P);if(P.version>0&&se.__version!==P.version){Z(se,P,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture,i.TEXTURE0+T)}let q={[Sn]:i.REPEAT,[on]:i.CLAMP_TO_EDGE,[da]:i.MIRRORED_REPEAT},_e={[tn]:i.NEAREST,[nh]:i.NEAREST_MIPMAP_NEAREST,[Cr]:i.NEAREST_MIPMAP_LINEAR,[xt]:i.LINEAR,[Fa]:i.LINEAR_MIPMAP_NEAREST,[dn]:i.LINEAR_MIPMAP_LINEAR},ve={[_0]:i.NEVER,[kf]:i.ALWAYS,[M0]:i.LESS,[bl]:i.LEQUAL,[w0]:i.EQUAL,[Of]:i.GEQUAL,[S0]:i.GREATER,[A0]:i.NOTEQUAL};function Me(P,T){if(T.type===ni&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===xt||T.magFilter===Fa||T.magFilter===Cr||T.magFilter===dn||T.minFilter===xt||T.minFilter===Fa||T.minFilter===Cr||T.minFilter===dn)&&st("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,q[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,q[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,q[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,_e[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,_e[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ve[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===tn||T.minFilter!==Cr&&T.minFilter!==dn||T.type===ni&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let se=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Se(P,T){let se=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",I),N(T));let Ee=T.source,xe=d.get(Ee);xe===void 0&&(xe={},d.set(Ee,xe));let De=Y(T);if(De!==P.__cacheKey){xe[De]===void 0&&(xe[De]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,se=!0),xe[De].usedTimes++;let Ue=xe[P.__cacheKey];Ue!==void 0&&(xe[P.__cacheKey].usedTimes--,Ue.usedTimes===0&&G(T)),P.__cacheKey=De,P.__webglTexture=xe[De].texture}return se}function ie(P,T,se){return Math.floor(Math.floor(P/se)/T)}function F(P,T,se,Ee){let De=P.updateRanges;if(De.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,se,Ee,T.data);else{De.sort((D,ne)=>D.start-ne.start);let Ue=0;for(let D=1;D<De.length;D++){let ne=De[Ue],K=De[D],Ae=ne.start+ne.count,Te=ie(K.start,T.width,4),we=ie(ne.start,T.width,4);K.start<=Ae+1&&Te===we&&ie(K.start+K.count-1,T.width,4)===Te?ne.count=Math.max(ne.count,K.start+K.count-ne.start):(++Ue,De[Ue]=K)}De.length=Ue+1;let de=t.getParameter(i.UNPACK_ROW_LENGTH),pe=t.getParameter(i.UNPACK_SKIP_PIXELS),oe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let D=0,ne=De.length;D<ne;D++){let K=De[D],Ae=Math.floor(K.start/4),Te=Math.ceil(K.count/4),we=Ae%T.width,qe=Math.floor(Ae/T.width),ht=Te,Fe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,we),t.pixelStorei(i.UNPACK_SKIP_ROWS,qe),t.texSubImage2D(i.TEXTURE_2D,0,we,qe,ht,Fe,se,Ee,T.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,de),t.pixelStorei(i.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,oe)}}function B(P,T,se){let Ee=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Ee=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Ee=i.TEXTURE_3D);let xe=Se(P,T),De=T.source;t.bindTexture(Ee,P.__webglTexture,i.TEXTURE0+se);let Ue=n.get(De);if(De.version!==Ue.__version||xe===!0){if(t.activeTexture(i.TEXTURE0+se),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Fe=wt.getPrimaries(wt.workingColorSpace),Ye=T.colorSpace===Jt?null:wt.getPrimaries(T.colorSpace),rt=T.colorSpace===Jt||Fe===Ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let pe=b(T.image,!1,s.maxTextureSize);pe=Ce(T,pe);let oe=r.convert(T.format,T.colorSpace),D=r.convert(T.type),ne=S(T.internalFormat,oe,D,T.normalized,T.colorSpace,T.isVideoTexture);Me(Ee,T);let K,Ae=T.mipmaps,Te=T.isVideoTexture!==!0,we=Ue.__version===void 0||xe===!0,qe=De.dataReady,ht=M(T,pe);if(T.isDepthTexture)ne=y(T.format===_s,T.type),we&&(Te?t.texStorage2D(i.TEXTURE_2D,1,ne,pe.width,pe.height):t.texImage2D(i.TEXTURE_2D,0,ne,pe.width,pe.height,0,oe,D,null));else if(T.isDataTexture)if(Ae.length>0){Te&&we&&t.texStorage2D(i.TEXTURE_2D,ht,ne,Ae[0].width,Ae[0].height);for(let Fe=0,Ye=Ae.length;Fe<Ye;Fe++)K=Ae[Fe],Te?qe&&t.texSubImage2D(i.TEXTURE_2D,Fe,0,0,K.width,K.height,oe,D,K.data):t.texImage2D(i.TEXTURE_2D,Fe,ne,K.width,K.height,0,oe,D,K.data);T.generateMipmaps=!1}else Te?(we&&t.texStorage2D(i.TEXTURE_2D,ht,ne,pe.width,pe.height),qe&&F(T,pe,oe,D)):t.texImage2D(i.TEXTURE_2D,0,ne,pe.width,pe.height,0,oe,D,pe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Te&&we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ht,ne,Ae[0].width,Ae[0].height,pe.depth);for(let Fe=0,Ye=Ae.length;Fe<Ye;Fe++)if(K=Ae[Fe],T.format!==Jn)if(oe!==null)if(Te){if(qe)if(T.layerUpdates.size>0){let rt=Yf(K.width,K.height,T.format,T.type);for(let Be of T.layerUpdates){let At=K.data.subarray(Be*rt/K.data.BYTES_PER_ELEMENT,(Be+1)*rt/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Fe,0,0,Be,K.width,K.height,1,oe,At)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Fe,0,0,0,K.width,K.height,pe.depth,oe,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Fe,ne,K.width,K.height,pe.depth,0,K.data,0,0);else st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?qe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Fe,0,0,0,K.width,K.height,pe.depth,oe,D,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Fe,ne,K.width,K.height,pe.depth,0,oe,D,K.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Te&&we&&t.texStorage2D(i.TEXTURE_2D,ht,ne,Ae[0].width,Ae[0].height);for(let Fe=0,Ye=Ae.length;Fe<Ye;Fe++)K=Ae[Fe],T.format!==Jn?oe!==null?Te?qe&&t.compressedTexSubImage2D(i.TEXTURE_2D,Fe,0,0,K.width,K.height,oe,K.data):t.compressedTexImage2D(i.TEXTURE_2D,Fe,ne,K.width,K.height,0,K.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?qe&&t.texSubImage2D(i.TEXTURE_2D,Fe,0,0,K.width,K.height,oe,D,K.data):t.texImage2D(i.TEXTURE_2D,Fe,ne,K.width,K.height,0,oe,D,K.data)}else if(T.isDataArrayTexture)if(Te){if(we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ht,ne,pe.width,pe.height,pe.depth),qe)if(T.layerUpdates.size>0){let Fe=Yf(pe.width,pe.height,T.format,T.type);for(let Ye of T.layerUpdates){let rt=pe.data.subarray(Ye*Fe/pe.data.BYTES_PER_ELEMENT,(Ye+1)*Fe/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ye,pe.width,pe.height,1,oe,D,rt)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,oe,D,pe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ne,pe.width,pe.height,pe.depth,0,oe,D,pe.data);else if(T.isData3DTexture)Te?(we&&t.texStorage3D(i.TEXTURE_3D,ht,ne,pe.width,pe.height,pe.depth),qe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,oe,D,pe.data)):t.texImage3D(i.TEXTURE_3D,0,ne,pe.width,pe.height,pe.depth,0,oe,D,pe.data);else if(T.isFramebufferTexture){if(we)if(Te)t.texStorage2D(i.TEXTURE_2D,ht,ne,pe.width,pe.height);else{let Fe=pe.width,Ye=pe.height;for(let rt=0;rt<ht;rt++)t.texImage2D(i.TEXTURE_2D,rt,ne,Fe,Ye,0,oe,D,null),Fe>>=1,Ye>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let Fe=i.canvas;if(Fe.hasAttribute("layoutsubtree")||Fe.setAttribute("layoutsubtree","true"),pe.parentNode!==Fe){Fe.appendChild(pe),u.add(T),Fe.onpaint=Ye=>{let rt=Ye.changedElements;for(let Be of u)rt.includes(Be.image)&&(Be.needsUpdate=!0)},Fe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,pe);else{let rt=i.RGBA,Be=i.RGBA,At=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,rt,Be,At,pe)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ae.length>0){if(Te&&we){let Fe=Ne(Ae[0]);t.texStorage2D(i.TEXTURE_2D,ht,ne,Fe.width,Fe.height)}for(let Fe=0,Ye=Ae.length;Fe<Ye;Fe++)K=Ae[Fe],Te?qe&&t.texSubImage2D(i.TEXTURE_2D,Fe,0,0,oe,D,K):t.texImage2D(i.TEXTURE_2D,Fe,ne,oe,D,K);T.generateMipmaps=!1}else if(Te){if(we){let Fe=Ne(pe);t.texStorage2D(i.TEXTURE_2D,ht,ne,Fe.width,Fe.height)}qe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe,D,pe)}else t.texImage2D(i.TEXTURE_2D,0,ne,oe,D,pe);_(T)&&T.mipmapsAutoUpdate===!0&&v(Ee),Ue.__version=De.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Z(P,T,se){if(T.image.length!==6)return;let Ee=Se(P,T),xe=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+se);let De=n.get(xe);if(xe.version!==De.__version||Ee===!0){t.activeTexture(i.TEXTURE0+se);let Ue=wt.getPrimaries(wt.workingColorSpace),de=T.colorSpace===Jt?null:wt.getPrimaries(T.colorSpace),pe=T.colorSpace===Jt||Ue===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let oe=T.isCompressedTexture||T.image[0].isCompressedTexture,D=T.image[0]&&T.image[0].isDataTexture,ne=[];for(let Be=0;Be<6;Be++)!oe&&!D?ne[Be]=b(T.image[Be],!0,s.maxCubemapSize):ne[Be]=D?T.image[Be].image:T.image[Be],ne[Be]=Ce(T,ne[Be]);let K=ne[0],Ae=r.convert(T.format,T.colorSpace),Te=r.convert(T.type),we=S(T.internalFormat,Ae,Te,T.normalized,T.colorSpace),qe=T.isVideoTexture!==!0,ht=De.__version===void 0||Ee===!0,Fe=xe.dataReady,Ye=M(T,K);Me(i.TEXTURE_CUBE_MAP,T);let rt;if(T.isDepthTexture){if(we=y(T.format===_s,T.type),ht)if(qe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,we,K.width,K.height);else for(let Be=0;Be<6;Be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,we,K.width,K.height,0,Ae,Te,null)}else if(oe){qe&&ht&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,we,K.width,K.height);for(let Be=0;Be<6;Be++){rt=ne[Be].mipmaps;for(let At=0;At<rt.length;At++){let Ot=rt[At];T.format!==Jn?Ae!==null?qe?Fe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,At,0,0,Ot.width,Ot.height,Ae,Ot.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,At,we,Ot.width,Ot.height,0,Ot.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?Fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,At,0,0,Ot.width,Ot.height,Ae,Te,Ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,At,we,Ot.width,Ot.height,0,Ae,Te,Ot.data)}}}else{if(rt=T.mipmaps,qe&&ht){rt.length>0&&Ye++;let Be=Ne(ne[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,we,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(D){qe?Fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,ne[Be].width,ne[Be].height,Ae,Te,ne[Be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,we,ne[Be].width,ne[Be].height,0,Ae,Te,ne[Be].data);for(let At=0;At<rt.length;At++){let kn=rt[At].image[Be].image;qe?Fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,At+1,0,0,kn.width,kn.height,Ae,Te,kn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,At+1,we,kn.width,kn.height,0,Ae,Te,kn.data)}}else{qe?Fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,Ae,Te,ne[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,we,Ae,Te,ne[Be]);for(let At=0;At<rt.length;At++){let Ot=rt[At];qe?Fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,At+1,0,0,Ae,Te,Ot.image[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,At+1,we,Ae,Te,Ot.image[Be])}}}_(T)&&T.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),De.__version=xe.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function X(P,T,se,Ee,xe,De){let Ue=r.convert(se.format,se.colorSpace),de=r.convert(se.type),pe=S(se.internalFormat,Ue,de,se.normalized,se.colorSpace),oe=n.get(T),D=n.get(se);if(D.__renderTarget=T,!oe.__hasExternalTextures){let ne=Math.max(1,T.width>>De),K=Math.max(1,T.height>>De);xe===i.TEXTURE_3D||xe===i.TEXTURE_2D_ARRAY?t.texImage3D(xe,De,pe,ne,K,T.depth,0,Ue,de,null):t.texImage2D(xe,De,pe,ne,K,0,Ue,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),he(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,xe,D.__webglTexture,0,Re(T)):(xe===i.TEXTURE_2D||xe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ee,xe,D.__webglTexture,De),t.bindFramebuffer(i.FRAMEBUFFER,null)}function be(P,T,se){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let Ee=T.depthTexture,xe=Ee&&Ee.isDepthTexture?Ee.type:null,De=y(T.stencilBuffer,xe),Ue=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;he(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re(T),De,T.width,T.height):se?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re(T),De,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,De,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ue,i.RENDERBUFFER,P)}else{let Ee=T.textures;for(let xe=0;xe<Ee.length;xe++){let De=Ee[xe],Ue=r.convert(De.format,De.colorSpace),de=r.convert(De.type),pe=S(De.internalFormat,Ue,de,De.normalized,De.colorSpace);he(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re(T),pe,T.width,T.height):se?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re(T),pe,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,pe,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ce(P,T,se){let Ee=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let xe=n.get(T.depthTexture);xe.__renderTarget=T;let De=Ee?T.depthTexture.image[0]:T.depthTexture.image;(!xe.__webglTexture||De.width!==T.width||De.height!==T.height)&&(De.width=T.width,De.height=T.height,T.depthTexture.needsUpdate=!0),Ee?re(T.depthTexture,0):ae(T.depthTexture,0);let Ue=xe.__webglTexture,de=Re(T),pe=Ee?i.TEXTURE_CUBE_MAP_POSITIVE_X+se:i.TEXTURE_2D,oe=T.depthTexture.format===_s?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===_i)he(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,pe,Ue,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,oe,pe,Ue,0);else if(T.depthTexture.format===_s)he(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,pe,Ue,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,oe,pe,Ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Pe(P){let T=n.get(P),se=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let Ee=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Ee){let xe=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Ee.removeEventListener("dispose",xe)};Ee.addEventListener("dispose",xe),T.__depthDisposeCallback=xe}T.__boundDepthTexture=Ee}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(se)for(let Ee=0;Ee<6;Ee++)ce(T.__webglFramebuffer[Ee],P,Ee);else P.texture.mipmaps.length>0?ce(T.__webglFramebuffer[0],P,0):ce(T.__webglFramebuffer,P,0);else if(se){T.__webglDepthbuffer=[];for(let Ee=0;Ee<6;Ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[Ee]),T.__webglDepthbuffer[Ee]===void 0)T.__webglDepthbuffer[Ee]=i.createRenderbuffer(),be(T.__webglDepthbuffer[Ee],P,!1);else{let xe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=T.__webglDepthbuffer[Ee];i.bindRenderbuffer(i.RENDERBUFFER,De),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,De)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),be(T.__webglDepthbuffer,P,!1);else{let xe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,De),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,De)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(P,T,se){let Ee=n.get(P);T!==void 0&&X(Ee.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),se!==void 0&&Pe(P)}function Ge(P){let T=P.texture,se=n.get(P),Ee=n.get(T);P.addEventListener("dispose",O),N(P);let xe=P.textures,De=P.isWebGLCubeRenderTarget===!0,Ue=xe.length>1;if(Ue||(Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture()),Ee.__version=T.version,a.memory.textures++),De){se.__webglFramebuffer=[];for(let de=0;de<6;de++)if(T.mipmaps.length>0){se.__webglFramebuffer[de]=[];for(let pe=0;pe<T.mipmaps.length;pe++)se.__webglFramebuffer[de][pe]=i.createFramebuffer()}else se.__webglFramebuffer[de]=i.createFramebuffer()}else{if(T.mipmaps.length>0){se.__webglFramebuffer=[];for(let de=0;de<T.mipmaps.length;de++)se.__webglFramebuffer[de]=i.createFramebuffer()}else se.__webglFramebuffer=i.createFramebuffer();if(Ue)for(let de=0,pe=xe.length;de<pe;de++){let oe=n.get(xe[de]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&he(P)===!1){se.__webglMultisampledFramebuffer=i.createFramebuffer(),se.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,se.__webglMultisampledFramebuffer);for(let de=0;de<xe.length;de++){let pe=xe[de];se.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,se.__webglColorRenderbuffer[de]);let oe=r.convert(pe.format,pe.colorSpace),D=r.convert(pe.type),ne=S(pe.internalFormat,oe,D,pe.normalized,pe.colorSpace,P.isXRRenderTarget===!0),K=Re(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,ne,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,se.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(se.__webglDepthRenderbuffer=i.createRenderbuffer(),be(se.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(De){t.bindTexture(i.TEXTURE_CUBE_MAP,Ee.__webglTexture),Me(i.TEXTURE_CUBE_MAP,T);for(let de=0;de<6;de++)if(T.mipmaps.length>0)for(let pe=0;pe<T.mipmaps.length;pe++)X(se.__webglFramebuffer[de][pe],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,pe);else X(se.__webglFramebuffer[de],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);_(T)?v(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Ue){for(let de=0,pe=xe.length;de<pe;de++){let oe=xe[de],D=n.get(oe),ne=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ne=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,D.__webglTexture),Me(ne,oe),X(se.__webglFramebuffer,P,oe,i.COLOR_ATTACHMENT0+de,ne,0),_(oe)&&v(ne)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(de=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,Ee.__webglTexture),Me(de,T),T.mipmaps.length>0)for(let pe=0;pe<T.mipmaps.length;pe++)X(se.__webglFramebuffer[pe],P,T,i.COLOR_ATTACHMENT0,de,pe);else X(se.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,de,0);_(T)?v(de):T.mipmaps.length>0&&i.texParameteri(de,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&Pe(P)}function W(P){let T=P.textures;for(let se=0,Ee=T.length;se<Ee;se++){let xe=T[se];if(_(xe)&&xe.mipmapsAutoUpdate===!0){let De=w(P),Ue=n.get(xe).__webglTexture;t.bindTexture(De,Ue),v(De),t.unbindTexture()}}}let $=[];function ye(P){if(P.samples>0){if(he(P)===!1){let T=P.textures,se=P.width,Ee=P.height,xe=i.COLOR_BUFFER_BIT,De=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ue=n.get(P),de=T.length>1;if(de)for(let oe=0;oe<T.length;oe++)t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let oe=0;oe<T.length;oe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(xe|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(xe|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[oe]);let D=n.get(T[oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,D,0)}i.blitFramebuffer(0,0,se,Ee,0,0,se,Ee,xe,i.NEAREST),l===!0&&($.length=0,$.push(i.COLOR_ATTACHMENT0+oe),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&$.push(De),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let oe=0;oe<T.length;oe++){t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[oe]);let D=n.get(T[oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,D,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Re(P){return Math.min(s.maxSamples,P.samples)}function he(P){let T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ke(P){let T=a.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function Ce(P,T){let se=P.colorSpace,Ee=P.format,xe=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||se!==Gn&&se!==Jt&&(wt.getTransfer(se)===Ft?(Ee!==Jn||xe!==Nn)&&st("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ut("WebGLTextures: Unsupported texture color space:",se)),T}function Ne(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=ee,this.resetTextureUnits=V,this.getTextureUnits=U,this.setTextureUnits=j,this.setTexture2D=ae,this.setTexture2DArray=te,this.setTexture3D=ge,this.setTextureCube=re,this.rebindTextures=Le,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=X,this.useMultisampledRTT=he,this.dispose=k}function Tw(i,e){function t(n,s=Jt){let r,a=wt.getTransfer(s);if(n===Nn)return i.UNSIGNED_BYTE;if(n===sh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===rh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===If)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Cf)return i.BYTE;if(n===Pf)return i.SHORT;if(n===Na)return i.UNSIGNED_SHORT;if(n===ih)return i.INT;if(n===Yn)return i.UNSIGNED_INT;if(n===ni)return i.FLOAT;if(n===Tn)return i.HALF_FLOAT;if(n===Df)return i.ALPHA;if(n===Ff)return i.RGB;if(n===Jn)return i.RGBA;if(n===_i)return i.DEPTH_COMPONENT;if(n===_s)return i.DEPTH_STENCIL;if(n===Ua)return i.RED;if(n===ah)return i.RED_INTEGER;if(n===Ws)return i.RG;if(n===oh)return i.RG_INTEGER;if(n===lh)return i.RGBA_INTEGER;if(n===hl||n===ul||n===fl||n===dl)if(a===Ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===hl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ul)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===dl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===hl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ul)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===dl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ch||n===hh||n===uh||n===fh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ch)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===uh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dh||n===ph||n===mh||n===gh||n===xh||n===pl||n===bh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dh||n===ph)return a===Ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===mh)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===gh)return r.COMPRESSED_R11_EAC;if(n===xh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===pl)return r.COMPRESSED_RG11_EAC;if(n===bh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===vh||n===yh||n===_h||n===Mh||n===wh||n===Sh||n===Ah||n===Th||n===Eh||n===Rh||n===Ch||n===Ph||n===Ih||n===Lh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vh)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yh)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_h)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Mh)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wh)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sh)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ah)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Th)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Eh)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rh)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ch)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ph)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ih)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Lh)return a===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dh||n===Fh||n===Nh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Dh)return a===Ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Uh||n===Oh||n===ml||n===kh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Uh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Oh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ml)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Ew=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rw=`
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

}`,cd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new jo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new mt({vertexShader:Ew,fragmentShader:Rw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new fe(new _t(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hd=class extends Mi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new cd,m={},b=t.getContextAttributes(),_=null,v=null,w=[],S=[],y=new Ie,M=null,N=null,A=new an;A.viewport=new at;let I=new an;I.viewport=new at;let O=[A,I],L=new Yc,R=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ae=w[Y];return ae===void 0&&(ae=new xa,w[Y]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(Y){let ae=w[Y];return ae===void 0&&(ae=new xa,w[Y]=ae),ae.getGripSpace()},this.getHand=function(Y){let ae=w[Y];return ae===void 0&&(ae=new xa,w[Y]=ae),ae.getHandSpace()};function J(Y){let ae=S.indexOf(Y.inputSource);if(ae===-1)return;let te=w[ae];te!==void 0&&(te.update(Y.inputSource,Y.frame,c||a),te.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",H);for(let Y=0;Y<w.length;Y++){let ae=S[Y];ae!==null&&(S[Y]=null,w[Y].disconnect(ae))}R=null,k=null,g.reset();for(let Y in m)delete m[Y];if(e.setRenderTarget(_),d=null,f=null,u=null,s=null,v=null,ee.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(y.width,y.height,!1),N!==null){let Y=N.camera;Y.fov=N.fov,Y.zoom=N.zoom,Y.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&st("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&st("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",G),s.addEventListener("inputsourceschange",H),b.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,ge=null,re=null;b.depth&&(re=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=b.stencil?_s:_i,ge=b.stencil?Pr:Yn);let q={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(q),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new hn(f.textureWidth,f.textureHeight,{format:Jn,type:Nn,depthTexture:new fi(f.textureWidth,f.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let te={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new hn(d.framebufferWidth,d.framebufferHeight,{format:Jn,type:Nn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ee.setContext(s),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(Y){for(let ae=0;ae<Y.removed.length;ae++){let te=Y.removed[ae],ge=S.indexOf(te);ge>=0&&(S[ge]=null,w[ge].disconnect(te))}for(let ae=0;ae<Y.added.length;ae++){let te=Y.added[ae],ge=S.indexOf(te);if(ge===-1){for(let q=0;q<w.length;q++)if(q>=S.length){S.push(te),ge=q;break}else if(S[q]===null){S[q]=te,ge=q;break}if(ge===-1)break}let re=w[ge];re&&re.connect(te)}}function z(Y,ae){ae===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ae.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ae=Y.near,te=Y.far;g.texture!==null&&(g.depthNear>0&&(ae=g.depthNear),g.depthFar>0&&(te=g.depthFar)),L.near=I.near=A.near=ae,L.far=I.far=A.far=te,(R!==L.near||k!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),R=L.near,k=L.far),L.layers.mask=Y.layers.mask|6,A.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let ge=Y.parent,re=L.cameras;z(L,ge);for(let q=0;q<re.length;q++)z(re[q],ge);L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),N===null&&Y.isPerspectiveCamera&&(N={camera:Y,fov:Y.fov,zoom:Y.zoom}),V(Y,L,ge)};function V(Y,ae,te){te===null?Y.matrix.copy(ae.matrixWorld):(Y.matrix.copy(te.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ae.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ae.projectionMatrix),Y.projectionMatrixInverse.copy(ae.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=xr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(Y){return m[Y]};let U=null;function j(Y,ae){if(h=ae.getViewerPose(c||a),p=ae,h!==null){let te=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let ge=!1;te.length!==L.cameras.length&&(L.cameras.length=0,ge=!0);for(let ve=0;ve<te.length;ve++){let Me=te[ve],Se=null;if(d!==null)Se=d.getViewport(Me);else{let F=u.getViewSubImage(f,Me);Se=F.viewport,ve===0&&(e.setRenderTargetTextures(v,F.colorTexture,F.depthStencilTexture),e.setRenderTarget(v))}let ie=O[ve];ie===void 0&&(ie=new an,ie.layers.enable(ve),ie.viewport=new at,O[ve]=ie),ie.matrix.fromArray(Me.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(Me.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(Se.x,Se.y,Se.width,Se.height),ve===0&&(L.matrix.copy(ie.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ge===!0&&L.cameras.push(ie)}let re=s.enabledFeatures;if(re&&re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let ve=u.getDepthInformation(te[0]);ve&&ve.isValid&&ve.texture&&g.init(ve,s.renderState)}if(re&&re.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let ve=0;ve<te.length;ve++){let Me=te[ve].camera;if(Me){let Se=m[Me];Se||(Se=new jo,m[Me]=Se);let ie=u.getCameraImage(Me);Se.sourceTexture=ie}}}}for(let te=0;te<w.length;te++){let ge=S[te],re=w[te];ge!==null&&re!==void 0&&re.update(ge,ae,c||a)}U&&U(Y,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),p=null}let ee=new ag;ee.setAnimationLoop(j),this.setAnimationLoop=function(Y){U=Y},this.dispose=function(){}}},Cw=new Je,gg=new pt;gg.set(-1,0,0,0,1,0,0,0,1);function Pw(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Xf(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,b,_,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,b,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===jt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===jt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let b=e.get(m),_=b.envMap,v=b.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(Cw.makeRotationFromEuler(v)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(gg),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,b,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=_*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,b){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===jt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let b=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Iw(i,e,t,n){let s={},r={};function a(b,_){let v=_.program;n.uniformBlockBinding(b,v,s[b.id])}function o(b,_){let v=s[b.id];v===void 0&&(p(b),v=l(b),s[b.id]=v,b.addEventListener("dispose",g));let w=_.program;n.updateUBOMapping(b,w);let S=e.render.frame;r[b.id]!==S&&(c(b),r[b.id]=S)}function l(b){let _=i.createBuffer(),v=b.__size,w=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,v,w),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function c(b){let _=s[b.id],v=b.uniforms,w=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let S=0,y=v.length;S<y;S++){let M=v[S];if(Array.isArray(M))for(let N=0,A=M.length;N<A;N++)h(M[N],S,N,w);else h(M,S,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,_,v,w){if(f(b,_,v,w)===!0){let S=b.__offset,y=b.value;if(Array.isArray(y)){let M=0;for(let N=0;N<y.length;N++){let A=y[N],I=x(A,!0);u(A,b.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,b.__data)}}function u(b,_,v){typeof b=="number"||typeof b=="boolean"?_[v]=b:b.isMatrix3?(_[v]=b.elements[0],_[v+1]=b.elements[1],_[v+2]=b.elements[2],_[v+3]=0,_[v+4]=b.elements[3],_[v+5]=b.elements[4],_[v+6]=b.elements[5],_[v+7]=0,_[v+8]=b.elements[6],_[v+9]=b.elements[7],_[v+10]=b.elements[8],_[v+11]=0):ArrayBuffer.isView(b)?_.set(b.subarray(0,_.length-v),v):b.toArray(_,v)}function f(b,_,v,w){let S=b.value,y=_+"_"+v;if(Array.isArray(S)){w[y]===void 0&&(w[y]=[]);let M=w[y],N=!1;for(let A=0;A<S.length;A++)d(S[A],M,A)===!0&&(N=!0);return N}return d(S,w,y)}function d(b,_,v){if(_[v]===void 0)return typeof b=="number"||typeof b=="boolean"?_[v]=b:ArrayBuffer.isView(b)?_[v]=b.slice():_[v]=b.clone(),!0;{let w=_[v];if(typeof b=="number"||typeof b=="boolean"){if(w!==b)return _[v]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(w.equals(b)===!1)return w.copy(b),!0}}return!1}function p(b){let _=b.uniforms,v=0,w=16;for(let y=0,M=_.length;y<M;y++){let N=Array.isArray(_[y])?_[y]:[_[y]];for(let A=0,I=N.length;A<I;A++){let O=N[A],L=Array.isArray(O.value)?O.value:[O.value],R=Array.isArray(_[y])||Array.isArray(O.value),k=v;for(let G=0,H=L.length;G<H;G++){let z=L[G],V=x(z,R),U=v%w,j=U%V.boundary,ee=U+j;v+=j,ee!==0&&w-ee<V.storage&&(v+=w-ee),G===0&&(k=v),v+=V.storage}let J=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new J((v-k)/Float32Array.BYTES_PER_ELEMENT),O.__offset=k}}let S=v%w;return S>0&&(v+=w-S),b.__size=v,b.__cache={},this}function x(b,_){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=16,v.storage=48):b.isMatrix4?(v.boundary=16,v.storage=64):b.isTexture?st("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(v.boundary=16,v.storage=b.byteLength):st("WebGLRenderer: Unsupported uniform value type.",b),_===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(b){let _=b.target;_.removeEventListener("dispose",g),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:m}}var Lw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;function Dw(){return zi===null&&(zi=new ui(Lw,16,16,Ws,Tn),zi.name="DFG_LUT",zi.minFilter=xt,zi.magFilter=xt,zi.wrapS=on,zi.wrapT=on,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var qs=class{constructor(e={}){let{canvas:t=T0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Nn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=d,g=new Set([lh,oh,ah]),m=new Set([Nn,Yn,Na,Pr,sh,rh]),b=new Uint32Array(4),_=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},w=null,S=null,y=[],M=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,O=null,L=null,R=null,k=null;this._outputColorSpace=We;let J=0,G=0,H=null,z=-1,V=null,U=new at,j=new at,ee=null,Y=new Oe(0),ae=0,te=t.width,ge=t.height,re=1,q=null,_e=null,ve=new at(0,0,te,ge),Me=new at(0,0,te,ge),Se=!1,ie=new zs,F=new Lc,B=!1,Z=!1,X=new Je,be=new E,ce=new at,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Le=!1;function Ge(){return H===null?re:1}let W=n;function $(C,Q){return t.getContext(C,Q)}let ye,Re,he,ke,Ce,Ne,P,T,se,Ee,xe,De,Ue,de,pe,oe,D,ne,K,Ae,Te,we,qe;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ye,!1),t.addEventListener("webglcontextrestored",rt,!1),t.addEventListener("webglcontextcreationerror",Be,!1),W===null){let Q="webgl2";if(W=$(Q,C),W===null)throw $(Q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ht()}catch(C){throw t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),ut("WebGLRenderer: "+C.message),C}function ht(){ye=new W1(W),ye.init(),Te=new Tw(W,ye),Re=new D1(W,ye,e,Te),he=new Sw(W,ye),Re.reversedDepthBuffer&&f&&he.buffers.depth.setReversed(!0),L=W.createFramebuffer(),R=W.createFramebuffer(),k=W.createFramebuffer(),ke=new j1(W),Ce=new hw,Ne=new Aw(W,ye,he,Ce,Re,Te,ke),P=new H1(A),T=new Yv(W),we=new I1(W,T),se=new q1(W,T,ke,we),Ee=new Y1(W,se,T,we,ke),ne=new K1(W,Re,Ne),pe=new F1(Ce),xe=new cw(A,P,ye,Re,we,pe),De=new Pw(A,Ce),Ue=new fw,de=new bw(ye),D=new P1(A,P,he,Ee,p,l),oe=new ww(A,Ee,Re),qe=new Iw(W,ke,Re,he),K=new L1(W,ye,ke),Ae=new X1(W,ye,ke),ke.programs=xe.programs,A.capabilities=Re,A.extensions=ye,A.properties=Ce,A.renderLists=Ue,A.shadowMap=oe,A.state=he,A.info=ke}x!==Nn&&(N=new Z1(x,t.width,t.height,o,s,r));let Fe=new hd(A,W);this.xr=Fe,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let C=ye.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ye.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(C){C!==void 0&&(re=C,this.setSize(te,ge,!1))},this.getSize=function(C){return C.set(te,ge)},this.setSize=function(C,Q,me=!0){if(Fe.isPresenting){st("WebGLRenderer: Can't change size while VR device is presenting.");return}te=C,ge=Q,t.width=Math.floor(C*re),t.height=Math.floor(Q*re),me===!0&&(t.style.width=C+"px",t.style.height=Q+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,C,Q)},this.getDrawingBufferSize=function(C){return C.set(te*re,ge*re).floor()},this.setDrawingBufferSize=function(C,Q,me){te=C,ge=Q,re=me,t.width=Math.floor(C*me),t.height=Math.floor(Q*me),this.setViewport(0,0,C,Q)},this.setEffects=function(C){if(x===Nn){ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let Q=0;Q<C.length;Q++)if(C[Q].isOutputPass===!0){st("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(U)},this.getViewport=function(C){return C.copy(ve)},this.setViewport=function(C,Q,me,le){C.isVector4?ve.set(C.x,C.y,C.z,C.w):ve.set(C,Q,me,le),he.viewport(U.copy(ve).multiplyScalar(Ge()).round())},this.getScissor=function(C){return C.copy(Me)},this.setScissor=function(C,Q,me,le){C.isVector4?Me.set(C.x,C.y,C.z,C.w):Me.set(C,Q,me,le),he.scissor(j.copy(Me).multiplyScalar(Ge()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(C){he.setScissorTest(Se=C)},this.setOpaqueSort=function(C){q=C},this.setTransparentSort=function(C){_e=C},this.getClearColor=function(C){return C.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(C=!0,Q=!0,me=!0){let le=0;if(C){let ue=!1;if(H!==null){let He=H.texture.format;ue=g.has(He)}if(ue){let He=H.texture.type,$e=m.has(He),Ve=D.getClearColor(),Ke=D.getClearAlpha(),it=Ve.r,gt=Ve.g,Tt=Ve.b;$e?(b[0]=it,b[1]=gt,b[2]=Tt,b[3]=Ke,W.clearBufferuiv(W.COLOR,0,b)):(_[0]=it,_[1]=gt,_[2]=Tt,_[3]=Ke,W.clearBufferiv(W.COLOR,0,_))}else le|=W.COLOR_BUFFER_BIT}Q&&(le|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),me&&(le|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),le!==0&&W.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),O=C},this.dispose=function(){t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),D.dispose(),Ue.dispose(),de.dispose(),Ne.dispose(),Ce.dispose(),P.dispose(),Ee.dispose(),se.dispose(),we.dispose(),qe.dispose(),xe.dispose(),Fe.dispose(),Fe.removeEventListener("sessionstart",Gl),Fe.removeEventListener("sessionend",Vl),Qi.stop()};function Ye(C){C.preventDefault(),Fo("WebGLRenderer: Context Lost."),I=!0}function rt(){Fo("WebGLRenderer: Context Restored."),I=!1;let C=ke.autoReset,Q=oe.enabled,me=oe.autoUpdate,le=oe.needsUpdate,ue=oe.type;ht(),ke.autoReset=C,oe.enabled=Q,oe.autoUpdate=me,oe.needsUpdate=le,oe.type=ue}function Be(C){ut("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function At(C){let Q=C.target;Q.removeEventListener("dispose",At),Ot(Q)}function Ot(C){kn(C),Ce.remove(C)}function kn(C){let Q=Ce.get(C).programs;Q!==void 0&&(Q.forEach(function(me){xe.releaseProgram(me)}),C.isShaderMaterial&&xe.releaseShaderCache(C))}this.renderBufferDirect=function(C,Q,me,le,ue,He){Q===null&&(Q=Pe);let $e=ue.isMesh&&ue.matrixWorld.determinantAffine()<0,Ve=db(C,Q,me,le,ue);he.setMaterial(le,$e);let Ke=me.index,it=1;if(le.wireframe===!0){if(Ke=se.getWireframeAttribute(me),Ke===void 0)return;it=2}let gt=me.drawRange,Tt=me.attributes.position,Qe=gt.start*it,Et=(gt.start+gt.count)*it;He!==null&&(Qe=Math.max(Qe,He.start*it),Et=Math.min(Et,(He.start+He.count)*it)),Ke!==null?(Qe=Math.max(Qe,0),Et=Math.min(Et,Ke.count)):Tt!=null&&(Qe=Math.max(Qe,0),Et=Math.min(Et,Tt.count));let ln=Et-Qe;if(ln<0||ln===1/0)return;we.setup(ue,le,Ve,me,Ke);let Ht,Gt=K;if(Ke!==null&&(Ht=T.get(Ke),Gt=Ae,Gt.setIndex(Ht)),ue.isMesh)le.wireframe===!0?(he.setLineWidth(le.wireframeLinewidth*Ge()),Gt.setMode(W.LINES)):Gt.setMode(W.TRIANGLES);else if(ue.isLine){let Rn=le.linewidth;Rn===void 0&&(Rn=1),he.setLineWidth(Rn*Ge()),ue.isLineSegments?Gt.setMode(W.LINES):ue.isLineLoop?Gt.setMode(W.LINE_LOOP):Gt.setMode(W.LINE_STRIP)}else ue.isPoints?Gt.setMode(W.POINTS):ue.isSprite&&Gt.setMode(W.TRIANGLES);if(ue.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))Gt.renderMultiDraw(ue._multiDrawStarts,ue._multiDrawCounts,ue._multiDrawCount);else{let Rn=ue._multiDrawStarts,et=ue._multiDrawCounts,Bn=ue._multiDrawCount,Lt=Ke?T.get(Ke).bytesPerElement:1,rr=Ce.get(le).currentProgram.getUniforms();for(let Cn=0;Cn<Bn;Cn++)rr.setValue(W,"_gl_DrawID",Cn),Gt.render(Rn[Cn]/Lt,et[Cn])}else if(ue.isInstancedMesh)Gt.renderInstances(Qe,ln,ue.count);else if(me.isInstancedBufferGeometry){let Rn=me._maxInstanceCount!==void 0?me._maxInstanceCount:1/0,et=Math.min(me.instanceCount,Rn);Gt.renderInstances(Qe,ln,et)}else Gt.render(Qe,ln)};function sr(C,Q,me,le){O!==null&&C.isNodeMaterial&&O.setObject(le,C),B===!0&&pe.setState(C,me,!1),C.transparent===!0&&C.side===Nt&&C.forceSinglePass===!1?(C.side=jt,C.needsUpdate=!0,po(C,Q,le),C.side=Fn,C.needsUpdate=!0,po(C,Q,le),C.side=Nt):po(C,Q,le)}this.compile=function(C,Q,me=null){me===null&&(me=C),O!==null&&O.renderStart(C,Q,me),S=de.get(me),S.init(Q),M.push(S),me.traverseVisible(function(ue){ue.isLight&&ue.layers.test(Q.layers)&&(S.pushLight(ue),ue.castShadow&&S.pushShadow(ue))}),C!==me&&C.traverseVisible(function(ue){ue.isLight&&ue.layers.test(Q.layers)&&(S.pushLight(ue),ue.castShadow&&S.pushShadow(ue))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),Z=this.localClippingEnabled,B=pe.init(this.clippingPlanes,Z),B===!0&&pe.setGlobalState(this.clippingPlanes,Q),O!==null&&oe.render(S.state.shadowsArray,me,Q);let le=new Set;return C.traverse(function(ue){if(!(ue.isMesh||ue.isPoints||ue.isLine||ue.isSprite))return;let He=ue.material;if(He)if(Array.isArray(He))for(let $e=0;$e<He.length;$e++){let Ve=He[$e];sr(Ve,me,Q,ue),le.add(Ve)}else sr(He,me,Q,ue),le.add(He)}),S=M.pop(),O!==null&&O.renderEnd(),le},this.compileAsync=function(C,Q,me=null){let le=this.compile(C,Q,me);return new Promise(ue=>{function He(){if(le.forEach(function($e){let Ke=Ce.get($e).currentProgram;(Ke===void 0||Ke.isReady())&&le.delete($e)}),le.size===0){ue(C);return}setTimeout(He,10)}ye.get("KHR_parallel_shader_compile")!==null?He():setTimeout(He,10)})};let Di=null;function Ru(C){Di&&Di(C)}function Gl(){Qi.stop()}function Vl(){Qi.start()}let Qi=new ag;Qi.setAnimationLoop(Ru),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(C){Di=C,Fe.setAnimationLoop(C),C===null?Qi.stop():Qi.start()},Fe.addEventListener("sessionstart",Gl),Fe.addEventListener("sessionend",Vl),this.render=function(C,Q){if(Q!==void 0&&Q.isCamera!==!0){ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;O!==null&&O.renderStart(C,Q);let me=Fe.enabled===!0&&Fe.isPresenting===!0,le=N!==null&&(H===null||me)&&N.begin(A,H);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),Fe.enabled===!0&&Fe.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(Fe.cameraAutoUpdate===!0&&Fe.updateCamera(Q),Q=Fe.getCamera()),C.isScene===!0&&C.onBeforeRender(A,C,Q,H),S=de.get(C,M.length),S.init(Q),S.state.textureUnits=Ne.getTextureUnits(),M.push(S),X.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Q.isArrayCamera?F.setFromArrayCamera(Q):ie.setFromProjectionMatrix(X,hi,Q.reversedDepth),Z=this.localClippingEnabled,B=pe.init(this.clippingPlanes,Z),w=Ue.get(C,y.length),w.init(),y.push(w),this.info.render.frame++,Fe.enabled===!0&&Fe.isPresenting===!0){let $e=A.xr.getDepthSensingMesh();$e!==null&&fo($e,Q,-1/0,A.sortObjects)}fo(C,Q,0,A.sortObjects),w.finish(),O!==null&&O.updateLights(S.state.lightsArray),A.sortObjects===!0&&w.sort(q,_e),Le=Fe.enabled===!1||Fe.isPresenting===!1||Fe.hasDepthSensing()===!1,Le&&D.addToRenderList(w,C),this.info.autoReset===!0&&this.info.reset(),B===!0&&pe.beginShadows();let ue=S.state.shadowsArray;if(oe.render(ue,C,Q),B===!0&&pe.endShadows(),(le&&N.hasRenderPass())===!1){let $e=w.opaque,Ve=w.transmissive;if(S.setupLights(),Q.isArrayCamera){let Ke=Q.cameras;if(Ve.length>0)for(let it=0,gt=Ke.length;it<gt;it++){let Tt=Ke[it];Kp($e,Ve,C,Tt)}Le&&D.render(C);for(let it=0,gt=Ke.length;it<gt;it++){let Tt=Ke[it];jp(w,C,Tt,Tt.viewport)}}else Ve.length>0&&Kp($e,Ve,C,Q),Le&&D.render(C),jp(w,C,Q)}H!==null&&G===0&&(Ne.updateMultisampleRenderTarget(H),Ne.updateRenderTargetMipmap(H)),le&&N.end(A),C.isScene===!0&&C.onAfterRender(A,C,Q),we.resetDefaultState(),z=-1,V=null,M.pop(),M.length>0?(S=M[M.length-1],Ne.setTextureUnits(S.state.textureUnits),B===!0&&pe.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,y.pop(),y.length>0?w=y[y.length-1]:w=null,O!==null&&O.renderEnd()};function fo(C,Q,me,le){if(C.visible===!1)return;if(C.layers.test(Q.layers)){if(C.isGroup)me=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Q);else if(C.isLight)S.pushLight(C),C.castShadow&&S.pushShadow(C);else if(C.isSprite){let $e=Q.isArrayCamera?F:ie;if(!C.frustumCulled||C.intersectsFrustum($e)){le&&ce.setFromMatrixPosition(C.matrixWorld).applyMatrix4(X);let Ve=Ee.update(C),Ke=C.material;Ke.visible&&w.push(C,Ve,Ke,me,ce.z,null,Q)}}else if(C.isMesh||C.isLine||C.isPoints){let $e=Q.isArrayCamera?F:ie;if(!C.frustumCulled||C.intersectsFrustum($e)){let Ve=Ee.update(C),Ke=C.material;if(le&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ce.copy(C.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),ce.copy(Ve.boundingSphere.center)),ce.applyMatrix4(C.matrixWorld).applyMatrix4(X)),Array.isArray(Ke)){let it=Ve.groups;for(let gt=0,Tt=it.length;gt<Tt;gt++){let Qe=it[gt],Et=Ke[Qe.materialIndex];Et&&Et.visible&&w.push(C,Ve,Et,me,ce.z,Qe,Q)}}else Ke.visible&&w.push(C,Ve,Ke,me,ce.z,null,Q)}}}let He=C.children;for(let $e=0,Ve=He.length;$e<Ve;$e++)fo(He[$e],Q,me,le)}function jp(C,Q,me,le){let{opaque:ue,transmissive:He,transparent:$e}=C;S.setupLightsView(me),B===!0&&pe.setGlobalState(A.clippingPlanes,me),le&&he.viewport(U.copy(le)),ue.length>0&&Hl(ue,Q,me),He.length>0&&Hl(He,Q,me),$e.length>0&&Hl($e,Q,me),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Kp(C,Q,me,le){if((me.isScene===!0?me.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[le.id]===void 0){let Qe=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[le.id]=new hn(1,1,{generateMipmaps:!0,type:Qe?Tn:Nn,minFilter:dn,samples:Math.max(4,Re.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wt.workingColorSpace})}let He=S.state.transmissionRenderTarget[le.id],$e=le.viewport||U;He.setSize($e.z*A.transmissionResolutionScale,$e.w*A.transmissionResolutionScale);let Ve=A.getRenderTarget(),Ke=A.getActiveCubeFace(),it=A.getActiveMipmapLevel();A.setRenderTarget(He),A.getClearColor(Y),ae=A.getClearAlpha(),ae<1&&A.setClearColor(16777215,.5),A.clear(),Le&&D.render(me);let gt=A.toneMapping;A.toneMapping=ti;let Tt=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),S.setupLightsView(le),B===!0&&pe.setGlobalState(A.clippingPlanes,le),Hl(C,me,le),Ne.updateMultisampleRenderTarget(He),Ne.updateRenderTargetMipmap(He),ye.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let Et=0,ln=Q.length;Et<ln;Et++){let Ht=Q[Et],{object:Gt,geometry:Rn,material:et,group:Bn}=Ht;if(et.side===Nt&&Gt.layers.test(le.layers)){let Lt=et.side;et.side=jt,et.needsUpdate=!0,Yp(Gt,me,le,Rn,et,Bn),et.side=Lt,et.needsUpdate=!0,Qe=!0}}Qe===!0&&(Ne.updateMultisampleRenderTarget(He),Ne.updateRenderTargetMipmap(He))}A.setRenderTarget(Ve,Ke,it),A.setClearColor(Y,ae),Tt!==void 0&&(le.viewport=Tt),A.toneMapping=gt}function Hl(C,Q,me){let le=Q.isScene===!0?Q.overrideMaterial:null;for(let ue=0,He=C.length;ue<He;ue++){let $e=C[ue],{object:Ve,geometry:Ke,group:it}=$e,gt=$e.material;gt.allowOverride===!0&&le!==null&&(gt=le),Ve.layers.test(me.layers)&&Yp(Ve,Q,me,Ke,gt,it)}}function Yp(C,Q,me,le,ue,He){O!==null&&ue.isNodeMaterial&&O.setObject(C,ue),C.onBeforeRender(A,Q,me,le,ue,He),C.modelViewMatrix.multiplyMatrices(me.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ue.onBeforeRender(A,Q,me,le,C,He),ue.transparent===!0&&ue.side===Nt&&ue.forceSinglePass===!1?(ue.side=jt,ue.needsUpdate=!0,A.renderBufferDirect(me,Q,le,ue,C,He),ue.side=Fn,ue.needsUpdate=!0,A.renderBufferDirect(me,Q,le,ue,C,He),ue.side=Nt):A.renderBufferDirect(me,Q,le,ue,C,He),C.onAfterRender(A,Q,me,le,ue,He)}function Jp(C){let Q=0;for(let me of C)me.texture!==null&&Q++;return Q}function po(C,Q,me){Q.isScene!==!0&&(Q=Pe);let le=Ce.get(C),ue=S.state.lights,He=S.state.shadowsArray,$e=ue.state.version,Ve=xe.getParameters(C,ue.state,He,Q,me,S.state.lightProbeGridArray),Ke=xe.getProgramCacheKey(Ve),it=le.programs;le.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?Q.environment:null,le.fog=Q.fog;let gt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;le.envMap=P.get(C.envMap||le.environment,gt),le.envMapRotation=le.environment!==null&&C.envMap===null?Q.environmentRotation:C.envMapRotation,it===void 0&&(C.addEventListener("dispose",At),it=new Map,le.programs=it,le.programVariants=new Map);let Tt=it.get(Ke);if(Tt!==void 0){if(le.currentProgram===Tt&&le.lightsStateVersion===$e)return $p(C,Ve),Tt}else Ve.uniforms=xe.getUniforms(C),O!==null&&C.isNodeMaterial&&O.build(C,me,Ve),C.onBeforeCompile(Ve,A),Tt=xe.acquireProgram(Ve,Ke),it.set(Ke,Tt),le.uniforms=Ve.uniforms;let Qe=le.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Qe.clippingPlanes=pe.uniform),$p(C,Ve),le.needsLights=mb(C),le.lightsStateVersion=$e,le.needsLights&&(Qe.ambientLightColor.value=ue.state.ambient,Qe.lightProbe.value=ue.state.probe,Qe.sunLights.value=ue.state.sun,Qe.sunLightShadows.value=ue.state.sunShadow,Qe.directionalLights.value=ue.state.directional,Qe.directionalLightShadows.value=ue.state.directionalShadow,Qe.spotLights.value=ue.state.spot,Qe.spotLightShadows.value=ue.state.spotShadow,Qe.rectAreaLights.value=ue.state.rectArea,Qe.ltc_1.value=ue.state.rectAreaLTC1,Qe.ltc_2.value=ue.state.rectAreaLTC2,Qe.pointLights.value=ue.state.point,Qe.pointLightShadows.value=ue.state.pointShadow,Qe.hemisphereLights.value=ue.state.hemi,Qe.sunShadowMatrix.value=ue.state.sunShadowMatrix,Qe.sunShadowCascade.value=ue.state.sunShadowCascade,Qe.directionalShadowMatrix.value=ue.state.directionalShadowMatrix,Qe.spotLightMatrix.value=ue.state.spotLightMatrix,Qe.spotLightMap.value=ue.state.spotLightMap,Qe.pointShadowMatrix.value=ue.state.pointShadowMatrix),le.numLightProbeGrids=Jp(S.state.lightProbeGridArray),le.currentProgram=Tt,le.uniformsList=null,Tt}function fb(C,Q,me,le,ue){let He=Ce.get(C),$e=He.currentProgram.id+","+le+","+ue,Ve=He.programVariants.get($e);return Ve===void 0?(Ve=po(C,Q,me),He.programVariants.set($e,Ve)):(He.currentProgram=Ve,He.uniformsList=null,He.outputColorSpace=le,He.toneMapping=ue),Ve}function Zp(C){if(C.uniformsList===null){let Q=C.currentProgram.getUniforms();C.uniformsList=ka.seqWithValue(Q.seq,C.uniforms)}return C.uniformsList}function $p(C,Q){let me=Ce.get(C);me.outputColorSpace=Q.outputColorSpace,me.batching=Q.batching,me.batchingColor=Q.batchingColor,me.instancing=Q.instancing,me.instancingColor=Q.instancingColor,me.instancingMorph=Q.instancingMorph,me.skinning=Q.skinning,me.morphTargets=Q.morphTargets,me.morphNormals=Q.morphNormals,me.morphColors=Q.morphColors,me.morphTargetsCount=Q.morphTargetsCount,me.numClippingPlanes=Q.numClippingPlanes,me.numIntersection=Q.numClipIntersection,me.vertexAlphas=Q.vertexAlphas,me.vertexTangents=Q.vertexTangents,me.toneMapping=Q.toneMapping}function db(C,Q,me,le,ue){Q.isScene!==!0&&(Q=Pe),Ne.resetTextureUnits();let He=Q.fog,$e=le.isMeshStandardMaterial||le.isMeshLambertMaterial||le.isMeshPhongMaterial?Q.environment:null,Ve=H===null?A.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:wt.workingColorSpace,Ke=le.isMeshStandardMaterial||le.isMeshLambertMaterial&&!le.envMap||le.isMeshPhongMaterial&&!le.envMap,it=P.get(le.envMap||$e,Ke),gt=le.vertexColors===!0&&!!me.attributes.color&&me.attributes.color.itemSize===4,Tt=!!me.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),Qe=!!me.morphAttributes.position,Et=!!me.morphAttributes.normal,ln=!!me.morphAttributes.color,Ht=ti;le.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Ht=A.toneMapping);let Gt=me.morphAttributes.position||me.morphAttributes.normal||me.morphAttributes.color,Rn=Gt!==void 0?Gt.length:0,et=Ce.get(le),Bn=S.state.lights;if(B===!0&&(Z===!0||C!==V)){let Qt=C===V&&le.id===z;pe.setState(le,C,Qt)}let Lt=!1,rr=!1;le.version===et.__version?et.needsLights&&et.lightsStateVersion!==Bn.state.version||ue.isBatchedMesh&&et.batching===!1||!ue.isBatchedMesh&&et.batching===!0||ue.isBatchedMesh&&et.batchingColor===!0&&ue._colorsTexture===null||ue.isBatchedMesh&&et.batchingColor===!1&&ue._colorsTexture!==null||ue.isInstancedMesh&&et.instancing===!1||!ue.isInstancedMesh&&et.instancing===!0||ue.isSkinnedMesh&&et.skinning===!1||!ue.isSkinnedMesh&&et.skinning===!0||ue.isInstancedMesh&&et.instancingColor===!0&&ue.instanceColor===null||ue.isInstancedMesh&&et.instancingColor===!1&&ue.instanceColor!==null||ue.isInstancedMesh&&et.instancingMorph===!0&&ue.morphTexture===null||ue.isInstancedMesh&&et.instancingMorph===!1&&ue.morphTexture!==null||et.envMap!==it||le.fog===!0&&et.fog!==He||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==pe.numPlanes||et.numIntersection!==pe.numIntersection)||et.vertexAlphas!==gt||et.vertexTangents!==Tt||et.morphTargets!==Qe||et.morphNormals!==Et||et.morphColors!==ln||et.morphTargetsCount!==Rn||et.numLightProbeGrids!==Jp(S.state.lightProbeGridArray)?Lt=!0:(et.outputColorSpace!==Ve||et.toneMapping!==Ht)&&(rr=!0):(Lt=!0,et.__version=le.version);let Cn=et.currentProgram;(Lt===!0||rr===!0)&&(Cn=rr===!0?fb(le,Q,ue,Ve,Ht):po(le,Q,ue),O&&le.isNodeMaterial&&O.onUpdateProgram(le,Cn,et));let Wl=!1,Ls=!1,ar=!1,Pt=Cn.getUniforms(),wn=et.uniforms;if(he.useProgram(Cn.program)&&(Wl=!0,Ls=!0,ar=!0),le.id!==z&&(z=le.id,Ls=!0),Wl||V!==C){he.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Pt.setValue(W,"projectionMatrix",C.projectionMatrix),Pt.setValue(W,"viewMatrix",C.matrixWorldInverse);let vn=Pt.map.cameraPosition;vn!==void 0&&vn.setValue(W,be.setFromMatrixPosition(C.matrixWorld)),Re.logarithmicDepthBuffer&&Pt.setValue(W,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&Pt.setValue(W,"isOrthographic",C.isOrthographicCamera===!0),V!==C&&(V=C,Ls=!0,ar=!0)}if(et.needsLights&&(Bn.state.sunShadowMap.length>0&&Pt.setValue(W,"sunShadowMap",Bn.state.sunShadowMap,Ne),Bn.state.directionalShadowMap.length>0&&Pt.setValue(W,"directionalShadowMap",Bn.state.directionalShadowMap,Ne),Bn.state.spotShadowMap.length>0&&Pt.setValue(W,"spotShadowMap",Bn.state.spotShadowMap,Ne),Bn.state.pointShadowMap.length>0&&Pt.setValue(W,"pointShadowMap",Bn.state.pointShadowMap,Ne)),ue.isSkinnedMesh){Pt.setOptional(W,ue,"bindMatrix"),Pt.setOptional(W,ue,"bindMatrixInverse");let Qt=ue.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),Pt.setValue(W,"boneTexture",Qt.boneTexture,Ne))}ue.isBatchedMesh&&(Pt.setOptional(W,ue,"batchingTexture"),Pt.setValue(W,"batchingTexture",ue._matricesTexture,Ne),Pt.setOptional(W,ue,"batchingIdTexture"),Pt.setValue(W,"batchingIdTexture",ue._indirectTexture,Ne),Pt.setOptional(W,ue,"batchingColorTexture"),ue._colorsTexture!==null&&Pt.setValue(W,"batchingColorTexture",ue._colorsTexture,Ne));let gi=me.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&ne.update(ue,me,Cn),(Ls||et.receiveShadow!==ue.receiveShadow)&&(et.receiveShadow=ue.receiveShadow,Pt.setValue(W,"receiveShadow",ue.receiveShadow)),(le.isMeshStandardMaterial||le.isMeshLambertMaterial||le.isMeshPhongMaterial)&&le.envMap===null&&Q.environment!==null&&(wn.envMapIntensity.value=Q.environmentIntensity),wn.dfgLUT!==void 0&&(wn.dfgLUT.value=Dw()),Ls){if(Pt.setValue(W,"toneMappingExposure",A.toneMappingExposure),et.needsLights&&pb(wn,ar),He&&le.fog===!0&&De.refreshFogUniforms(wn,He),De.refreshMaterialUniforms(wn,le,re,ge,S.state.transmissionRenderTarget[C.id]),et.needsLights&&et.numLightProbeGrids>0){let Qt=v,vn=0;for(let es of S.state.lightProbeGridArray)es.texture!==null&&(Qt.textures[vn]=es.texture,Qt.min[vn]=es.boundingBox.min,Qt.max[vn]=es.boundingBox.max,Qt.resolution[vn]=es.resolution,vn++);for(let es in Qt)Qt[es].length=vn;wn.probesSH.value=Qt.textures,wn.probesMin.value=Qt.min,wn.probesMax.value=Qt.max,wn.probesResolution.value=Qt.resolution}ka.upload(W,Zp(et),wn,Ne)}if(le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(ka.upload(W,Zp(et),wn,Ne),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&Pt.setValue(W,"center",ue.center),Pt.setValue(W,"modelViewMatrix",ue.modelViewMatrix),Pt.setValue(W,"normalMatrix",ue.normalMatrix),Pt.setValue(W,"modelMatrix",ue.matrixWorld),le.uniformsGroups!==void 0){let Qt=le.uniformsGroups;for(let vn=0,es=Qt.length;vn<es;vn++){let em=Qt[vn];qe.update(em,Cn),qe.bind(em,Cn)}}return Cn}function pb(C,Q){C.ambientLightColor.needsUpdate=Q,C.lightProbe.needsUpdate=Q,C.sunLights.needsUpdate=Q,C.sunLightShadows.needsUpdate=Q,C.directionalLights.needsUpdate=Q,C.directionalLightShadows.needsUpdate=Q,C.pointLights.needsUpdate=Q,C.pointLightShadows.needsUpdate=Q,C.spotLights.needsUpdate=Q,C.spotLightShadows.needsUpdate=Q,C.rectAreaLights.needsUpdate=Q,C.hemisphereLights.needsUpdate=Q}function mb(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(C,Q,me){let le=Ce.get(C);le.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,le.__autoAllocateDepthBuffer===!1&&(le.__useRenderToTexture=!1),Ce.get(C.texture).__webglTexture=Q,Ce.get(C.depthTexture).__webglTexture=le.__autoAllocateDepthBuffer?void 0:me,le.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Q){let me=Ce.get(C);me.__webglFramebuffer=Q,me.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(C,Q=0,me=0){H=C,J=Q,G=me;let le=null,ue=!1,He=!1;if(C){let Ve=Ce.get(C);if(Ve.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(W.FRAMEBUFFER,Ve.__webglFramebuffer),U.copy(C.viewport),j.copy(C.scissor),ee=C.scissorTest,he.viewport(U),he.scissor(j),he.setScissorTest(ee),z=-1;return}else if(Ve.__webglFramebuffer===void 0)Ne.setupRenderTarget(C);else if(Ve.__hasExternalTextures)Ne.rebindTextures(C,Ce.get(C.texture).__webglTexture,Ce.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let gt=C.depthTexture;if(Ve.__boundDepthTexture!==gt){if(gt!==null&&Ce.has(gt)&&(C.width!==gt.image.width||C.height!==gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(C)}}let Ke=C.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(He=!0);let it=Ce.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(it[Q])?le=it[Q][me]:le=it[Q],ue=!0):C.samples>0&&Ne.useMultisampledRTT(C)===!1?le=Ce.get(C).__webglMultisampledFramebuffer:Array.isArray(it)?le=it[me]:le=it,U.copy(C.viewport),j.copy(C.scissor),ee=C.scissorTest}else U.copy(ve).multiplyScalar(re).floor(),j.copy(Me).multiplyScalar(re).floor(),ee=Se;if(me!==0&&(le=L),he.bindFramebuffer(W.FRAMEBUFFER,le)&&he.drawBuffers(C,le),he.viewport(U),he.scissor(j),he.setScissorTest(ee),ue){let Ve=Ce.get(C.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ve.__webglTexture,me)}else if(He){let Ve=Q;for(let Ke=0;Ke<C.textures.length;Ke++){let it=Ce.get(C.textures[Ke]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Ke,it.__webglTexture,me,Ve)}}else if(C!==null&&me!==0){let Ve=Ce.get(C.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ve.__webglTexture,me)}z=-1};function Qp(C){let Q=Ce.get(C);return(Q.__readFormat!==C.format||Q.__readType!==C.type)&&(Q.__readFormat=C.format,Q.__readType=C.type,Q.__formatReadable=Re.textureFormatReadable(C.format),Q.__typeReadable=Re.textureTypeReadable(C.type)),Q}this.readRenderTargetPixels=function(C,Q,me,le,ue,He,$e,Ve=0){if(!(C&&C.isWebGLRenderTarget)){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ke=Ce.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&$e!==void 0&&(Ke=Ke[$e],Array.isArray(Ke)&&(Ke=Ke[0])),Ke){he.bindFramebuffer(W.FRAMEBUFFER,Ke);try{let it=C.textures[Ve],gt=it.format,Tt=it.type;C.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ve);let Qe=Qp(it);if(Qe.__formatReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Qe.__typeReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=C.width-le&&me>=0&&me<=C.height-ue&&W.readPixels(Q,me,le,ue,Te.convert(gt),Te.convert(Tt),He)}finally{let it=H!==null?Ce.get(H).__webglFramebuffer:null;he.bindFramebuffer(W.FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(C,Q,me,le,ue,He,$e,Ve=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ke=Ce.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&$e!==void 0&&(Ke=Ke[$e],Array.isArray(Ke)&&(Ke=Ke[0])),Ke)if(Q>=0&&Q<=C.width-le&&me>=0&&me<=C.height-ue){he.bindFramebuffer(W.FRAMEBUFFER,Ke);let it=C.textures[Ve],gt=it.format,Tt=it.type;C.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ve);let Qe=Qp(it);if(Qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Et=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Et),W.bufferData(W.PIXEL_PACK_BUFFER,He.byteLength,W.STREAM_READ),W.readPixels(Q,me,le,ue,Te.convert(gt),Te.convert(Tt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);let ln=H!==null?Ce.get(H).__webglFramebuffer:null;he.bindFramebuffer(W.FRAMEBUFFER,ln);let Ht=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await R0(W,Ht,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Et),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,He),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Et),W.deleteSync(Ht),He}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Q=null,me=0){let le=Math.pow(2,-me),ue=Math.floor(C.image.width*le),He=Math.floor(C.image.height*le),$e=Q!==null?Q.x:0,Ve=Q!==null?Q.y:0;Ne.setTexture2D(C,0),W.copyTexSubImage2D(W.TEXTURE_2D,me,0,0,$e,Ve,ue,He),he.unbindTexture()},this.copyTextureToTexture=function(C,Q,me=null,le=null,ue=0,He=0){let $e,Ve,Ke,it,gt,Tt,Qe,Et,ln,Ht=C.isCompressedTexture?C.mipmaps[He]:C.image;if(me!==null)$e=me.max.x-me.min.x,Ve=me.max.y-me.min.y,Ke=me.isBox3?me.max.z-me.min.z:1,it=me.min.x,gt=me.min.y,Tt=me.isBox3?me.min.z:0;else{let Pt=Math.pow(2,-ue);$e=Math.floor(Ht.width*Pt),Ve=Math.floor(Ht.height*Pt),C.isDataArrayTexture?Ke=Ht.depth:C.isData3DTexture?Ke=Math.floor(Ht.depth*Pt):Ke=1,it=0,gt=0,Tt=0}le!==null?(Qe=le.x,Et=le.y,ln=le.z):(Qe=0,Et=0,ln=0);let Gt=Te.convert(Q.format),Rn=Te.convert(Q.type),et;Q.isData3DTexture?(Ne.setTexture3D(Q,0),et=W.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(Ne.setTexture2DArray(Q,0),et=W.TEXTURE_2D_ARRAY):(Ne.setTexture2D(Q,0),et=W.TEXTURE_2D),he.activeTexture(W.TEXTURE0),he.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,Q.flipY),he.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),he.pixelStorei(W.UNPACK_ALIGNMENT,Q.unpackAlignment);let Bn=he.getParameter(W.UNPACK_ROW_LENGTH),Lt=he.getParameter(W.UNPACK_IMAGE_HEIGHT),rr=he.getParameter(W.UNPACK_SKIP_PIXELS),Cn=he.getParameter(W.UNPACK_SKIP_ROWS),Wl=he.getParameter(W.UNPACK_SKIP_IMAGES);he.pixelStorei(W.UNPACK_ROW_LENGTH,Ht.width),he.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ht.height),he.pixelStorei(W.UNPACK_SKIP_PIXELS,it),he.pixelStorei(W.UNPACK_SKIP_ROWS,gt),he.pixelStorei(W.UNPACK_SKIP_IMAGES,Tt);let Ls=C.isDataArrayTexture||C.isData3DTexture,ar=Q.isDataArrayTexture||Q.isData3DTexture;if(C.isDepthTexture){let Pt=Ce.get(C),wn=Ce.get(Q),gi=Ce.get(Pt.__renderTarget),Qt=Ce.get(wn.__renderTarget);he.bindFramebuffer(W.READ_FRAMEBUFFER,gi.__webglFramebuffer),he.bindFramebuffer(W.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let vn=0;vn<Ke;vn++)Ls&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ce.get(C).__webglTexture,ue,Tt+vn),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ce.get(Q).__webglTexture,He,ln+vn)),W.blitFramebuffer(it,gt,it+$e,gt+Ve,Qe,Et,Qe+$e,Et+Ve,W.DEPTH_BUFFER_BIT,W.NEAREST);he.bindFramebuffer(W.READ_FRAMEBUFFER,null),he.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(ue!==0||C.isRenderTargetTexture||Ce.has(C)){let Pt=Ce.get(C),wn=Ce.get(Q);he.bindFramebuffer(W.READ_FRAMEBUFFER,R),he.bindFramebuffer(W.DRAW_FRAMEBUFFER,k);for(let gi=0;gi<Ke;gi++)Ls?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Pt.__webglTexture,ue,Tt+gi):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Pt.__webglTexture,ue),ar?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,wn.__webglTexture,He,ln+gi):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,wn.__webglTexture,He),ue!==0?W.blitFramebuffer(it,gt,it+$e,gt+Ve,Qe,Et,Qe+$e,Et+Ve,W.COLOR_BUFFER_BIT,W.NEAREST):ar?W.copyTexSubImage3D(et,He,Qe,Et,ln+gi,it,gt,$e,Ve):W.copyTexSubImage2D(et,He,Qe,Et,it,gt,$e,Ve);he.bindFramebuffer(W.READ_FRAMEBUFFER,null),he.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else ar?C.isDataTexture||C.isData3DTexture?W.texSubImage3D(et,He,Qe,Et,ln,$e,Ve,Ke,Gt,Rn,Ht.data):Q.isCompressedArrayTexture?W.compressedTexSubImage3D(et,He,Qe,Et,ln,$e,Ve,Ke,Gt,Ht.data):W.texSubImage3D(et,He,Qe,Et,ln,$e,Ve,Ke,Gt,Rn,Ht):C.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,He,Qe,Et,$e,Ve,Gt,Rn,Ht.data):C.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,He,Qe,Et,Ht.width,Ht.height,Gt,Ht.data):W.texSubImage2D(W.TEXTURE_2D,He,Qe,Et,$e,Ve,Gt,Rn,Ht);he.pixelStorei(W.UNPACK_ROW_LENGTH,Bn),he.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Lt),he.pixelStorei(W.UNPACK_SKIP_PIXELS,rr),he.pixelStorei(W.UNPACK_SKIP_ROWS,Cn),he.pixelStorei(W.UNPACK_SKIP_IMAGES,Wl),He===0&&Q.generateMipmaps===!0&&Q.mipmapsAutoUpdate===!0&&W.generateMipmap(et),he.unbindTexture()},this.initRenderTarget=function(C){Ce.get(C).__webglFramebuffer===void 0&&Ne.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Ne.setTextureCube(C,0):C.isData3DTexture?Ne.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Ne.setTexture2DArray(C,0):Ne.setTexture2D(C,0),he.unbindTexture()},this.resetState=function(){J=0,G=0,H=null,he.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}};function bg(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new dt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=xg(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][f]);let p=xg(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function xg(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new je(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){let x=h.getComponent(f,p);o.setComponent(f+u,p,x)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function ud(i,e){if(e===Nf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Oa||e===gl){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Oa)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function za(i){let e=new Map,t=new Map,n=i.clone();return vg(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function vg(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)vg(i.children[n],e.children[n],t)}var Ai=class extends Oi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new bd(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new xd(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new md(t)}),this.register(function(t){return new Kh(t,St.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Kh(t,St.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ld(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=xs.extractUrlBase(e);a=xs.resolveURL(c,this.path)}else a=xs.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Ra(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Sg){try{a[St.KHR_BINARY_GLTF]=new Dd(e)}catch(u){s&&s(u);return}r=JSON.parse(a[St.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new zd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case St.KHR_MATERIALS_UNLIT:a[u]=new gd;break;case St.KHR_DRACO_MESH_COMPRESSION:a[u]=new Fd(r,this.dracoLoader);break;case St.KHR_TEXTURE_TRANSFORM:a[u]=new Nd;break;case St.KHR_MESH_QUANTIZATION:a[u]=new Ud;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Fw(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function nn(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var St={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},md=class{constructor(e){this.parser=e,this.name=St.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Oe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Gn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ki(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Kn(h),c.distance=u;break;case"spot":c=new wi(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Hi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},gd=class{constructor(){this.name=St.KHR_MATERIALS_UNLIT}getMaterialType(){return bt}extendParams(e,t,n){let s=[];e.color=new Oe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Gn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,We))}return Promise.all(s)}},xd=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},bd=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Xt:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ie(r,r)}return Promise.all(s)}},vd=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Xt:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},yd=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_DISPERSION}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Xt:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},_d=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Xt:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Md=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_SHEEN}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Xt:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Oe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Gn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,We)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},wd=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Xt:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Sd=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_VOLUME}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Xt:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Oe().setRGB(r[0],r[1],r[2],Gn),Promise.all(s)}},Ad=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_IOR}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Xt:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Td=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_SPECULAR}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Xt:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Oe().setRGB(r[0],r[1],r[2],Gn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,We)),Promise.all(s)}},Ed=class{constructor(e){this.parser=e,this.name=St.EXT_MATERIALS_BUMP}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Xt:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Rd=class{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Xt:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Cd=class{constructor(e){this.parser=e,this.name=St.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Pd=class{constructor(e){this.parser=e,this.name=St.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Id=class{constructor(e){this.parser=e,this.name=St.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Kh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Ld=class{constructor(e){this.name=St.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==di.TRIANGLES&&c.mode!==di.TRIANGLE_STRIP&&c.mode!==di.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let p of u){let x=new Je,g=new E,m=new Ct,b=new E(1,1,1),_=new hs(p.geometry,p.material,f);for(let w=0;w<f;w++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,w),l.SCALE&&b.fromBufferAttribute(l.SCALE,w),_.setMatrixAt(w,x.compose(g,m,b));let v=null;for(let w in l)if(w==="_COLOR_0"){let S=l[w];_.instanceColor=new Vn(S.array,S.itemSize,S.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(v===null){let y=_.geometry;v=new dt,v.name=y.name;for(let M in y.attributes)v.setAttribute(M,y.attributes[M]);for(let M in y.morphAttributes)v.morphAttributes[M]=y.morphAttributes[M];y.index!==null&&v.setIndex(y.index),v.morphTargetsRelative=y.morphTargetsRelative;for(let M of y.groups)v.addGroup(M.start,M.count,M.materialIndex);y.boundingBox!==null&&(v.boundingBox=y.boundingBox.clone()),y.boundingSphere!==null&&(v.boundingSphere=y.boundingSphere.clone()),v.drawRange.start=y.drawRange.start,v.drawRange.count=y.drawRange.count,v.userData=Object.assign({},y.userData),_.geometry=v}let S=l[w];v.setAttribute(w,new Vn(S.array,S.itemSize,S.normalized))}Rt.prototype.copy.call(_,p),this.parser.assignFinalMaterial(_),d.push(_)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Sg="glTF",wl=12,yg={JSON:1313821514,BIN:5130562},Dd=class{constructor(e){this.name=St.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,wl),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Sg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-wl,r=new DataView(e,wl),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===yg.JSON){let c=new Uint8Array(e,wl+a,o);this.content=n.decode(c)}else if(l===yg.BIN){let c=wl+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Fd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=St.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=kd[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=kd[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Ga[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let p in d.attributes){let x=d.attributes[p],g=l[p];g!==void 0&&(x.normalized=g)}u(d)},o,c,Gn,f)})})}},Nd=class{constructor(){this.name=St.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Ud=class{constructor(){this.name=St.KHR_MESH_QUANTIZATION}},Yh=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,p=e*c,x=p-c,g=-2*d+3*f,m=d-f,b=1-g,_=m-f+u;for(let v=0;v!==o;v++){let w=a[x+v+o],S=a[x+v+l]*h,y=a[p+v+o],M=a[p+v]*h;r[v]=b*w+_*S+g*y+m*M}return r}},Nw=new Ct,Od=class extends Yh{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Nw.fromArray(r).normalize().toArray(r),r}},di={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ga={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},_g={9728:tn,9729:xt,9984:nh,9985:Fa,9986:Cr,9987:dn},Mg={33071:on,33648:da,10497:Sn},fd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},kd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Xs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Uw={CUBICSPLINE:void 0,LINEAR:gr,STEP:mr},dd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ow(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ot({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Fn})),i.DefaultMaterial}function Lr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Hi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function kw(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Bw(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function zw(i){let e,t=i.extensions&&i.extensions[St.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+pd(t.attributes):e=i.indices+":"+pd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+pd(i.targets[n]);return e}function pd(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Bd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Gw(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Vw=new Je,zd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Fw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new ol(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ll(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ra(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Lr(r,o,s),Hi(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[St.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(xs.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=fd[s.type],o=Ga[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new je(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=fd[s.type],c=Ga[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,g;if(d&&d!==u){let m=Math.floor(f/d),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,_=t.cache.get(b);_||(x=new c(o,m*d,s.count*d/h),_=new vr(x,d/h),t.cache.add(b,_)),g=new Bs(_,l,f%d/h,p)}else o===null?x=new c(s.count*l):x=new c(o,f,s.count*l),g=new je(x,l,p);if(s.sparse!==void 0){let m=fd.SCALAR,b=Ga[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,w=new b(a[1],_,s.sparse.count*m),S=new c(a[2],v,s.sparse.count*l);o!==null&&(g=new je(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let y=0,M=w.length;y<M;y++){let N=w[y];if(g.setX(N,S[y*l]),l>=2&&g.setY(N,S[y*l+1]),l>=3&&g.setZ(N,S[y*l+2]),l>=4&&g.setW(N,S[y*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=_g[f.magFilter]||xt,h.minFilter=_g[f.minFilter]||dn,h.wrapS=Mg[f.wrapS]||Sn,h.wrapT=Mg[f.wrapT]||Sn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==tn&&h.minFilter!==xt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(d,p){let x=d;t.isImageBitmapLoader===!0&&(x=function(g){let m=new Wt(g);m.needsUpdate=!0,d(m)}),t.load(xs.resolveURL(f,r.path),x,void 0,p)})})}let u=h.then(function(f){return c===!0&&o.revokeObjectURL(l),Hi(f,a),f.userData.mimeType=a.mimeType||Gw(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[St.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[St.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[St.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ma,An.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new _a,An.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ot}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[St.KHR_MATERIALS_UNLIT]){let u=s[St.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Oe(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Gn),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,We)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Nt);let h=r.alphaMode||dd.OPAQUE;if(h===dd.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===dd.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==bt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ie(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==bt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==bt){let u=r.emissiveFactor;o.emissive=new Oe().setRGB(u[0],u[1],u[2],Gn)}return r.emissiveTexture!==void 0&&a!==bt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,We)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Hi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Lr(s,u,r),u})}createUniqueName(e){let t=kt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[St.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return wg(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=zw(c),u=s[h];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[St.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=wg(new dt,c,t),c.mode===di.TRIANGLE_STRIP?f=f.then(d=>ud(d,gl)):c.mode===di.TRIANGLE_FAN&&(f=f.then(d=>ud(d,Oa))),s[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?Ow(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,p=h.length;d<p;d++){let x=h[d],g=a[d],m,b=c[d];if(g.mode===di.TRIANGLES||g.mode===di.TRIANGLE_STRIP||g.mode===di.TRIANGLE_FAN||g.mode===void 0){let _=r.isSkinnedMesh===!0,v=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");_&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=_&&v?new zo(x,b):new fe(x,b),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===di.LINES)m=new Vo(x,b);else if(g.mode===di.LINE_STRIP)m=new _r(x,b);else if(g.mode===di.LINE_LOOP)m=new Ho(x,b);else if(g.mode===di.POINTS)m=new us(x,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&Bw(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Hi(m,r),g.extensions&&Lr(s,m,g),t.assignFinalMaterial(m),u.push(m)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Lr(s,u[0],r),u[0];let f=new tt;r.extensions&&Lr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new an(Hh.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Dn(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Hi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let f=new Je;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Go(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],p=s.samplers[d.sampler],x=d.target,g=x.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,b=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",b)),c.push(p),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],p=u[2],x=u[3],g=u[4],m=[];for(let _=0,v=f.length;_<v;_++){let w=f[_],S=d[_],y=p[_],M=x[_],N=g[_];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let A=n._createAnimationTracks(w,S,y,M,N);if(A)for(let I=0;I<A.length;I++)m.push(A[I])}let b=new Sr(r,void 0,m);return Hi(b,s),b})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Vw)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){let d=h.userData.pivot,p=u[0];h.pivot=new E().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new ya:c.length>1?h=new tt:c.length===1?h=c[0]:h=new Rt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Hi(h,r),r.extensions&&Lr(n,h,r),r.matrix!==void 0){let u=new Je;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new tt;n.name&&(r.name=s.createUniqueName(n.name)),Hi(r,n),n.extensions&&Lr(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let f=l[h];f.parent!==null?r.add(za(f)):r.add(f)}let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof An||f instanceof Wt)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Xs[r.path]===Xs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(Xs[r.path]){case Xs.weights:h=ds;break;case Xs.rotation:h=ps;break;case Xs.translation:case Xs.scale:h=Vs;break;default:n.itemSize===1?h=ds:h=Vs;break}let u=s.interpolation!==void 0?Uw[s.interpolation]:gr,f=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let x=new h(l[d]+"."+Xs[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Bd(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ps?Od:Yh;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Hw(i,e,t){let n=e.attributes,s=new pn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new E(l[0],l[1],l[2]),new E(c[0],c[1],c[2])),o.normalized){let h=Bd(Ga[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new E,l=new E;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let x=Bd(Ga[f.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Xn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function wg(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=kd[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return wt.workingColorSpace!==Gn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${wt.workingColorSpace}" not supported.`),Hi(i,e),Hw(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?kw(i,e.targets,t):i})}var Jh=class extends sn{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Mt;e.deleteAttribute("uv");let t=new ot({side:jt}),n=new ot,s=new Kn(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new fe(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new hs(e,n,6),o=new Rt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new fe(e,Va(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new fe(e,Va(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new fe(e,Va(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new fe(e,Va(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new fe(e,Va(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new fe(e,Va(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Va(i){return new sl({color:0,emissive:16777215,emissiveIntensity:i})}var Ww=16,qw=8;var Zh={beam:0,bolt:1,spill:2,trail:3},Vd=`
float lfH(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float lfN(vec2 p) { vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
  return mix(mix(lfH(i), lfH(i + vec2(1.0, 0.0)), u.x), mix(lfH(i + vec2(0.0, 1.0)), lfH(i + vec2(1.0, 1.0)), u.x), u.y); }
float lfF(vec2 p) { return 0.5 * lfN(p) + 0.25 * lfN(p * 2.03 + 17.1) + 0.125 * lfN(p * 4.01 + 41.7); }
`,Gd={transparent:!0,depthWrite:!1,depthTest:!0,blending:mn,blendEquation:Yt,blendSrc:Ut,blendDst:fn,blendSrcAlpha:Ut,blendDstAlpha:fn},$h=1400,Xw=`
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
}`,jw=`
uniform float uTime;
varying vec2 vUv; varying vec4 vCol; varying vec4 vPar; varying float vStr; varying float vKind;
${Vd}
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
      if (abs(d - rr) > 0.14 + 0.12 * rr) continue;   // (nothing of this ring reaches here: most of the disc, most of the time. Worth it: three batteries' rings took as long to draw as the whole arena)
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
  } else if (k > 27.5 && k < 28.5) {  // a Gravity 8 Ball's field: the floor darkening toward its middle (little light, much alpha), dark violet arms spiralling
                                      // in and turning, a thin bright ring where light is swallowed (its core's edge), and a faint flickering edge where its reach
                                      // ends: visible, never in the way (p0: its seed, p1: how strong it is now, 0-1, p2: its core, as a share of its radius)
    float on = vPar.y, core = max(vPar.z, 0.05), sd = vPar.x;
    if (d > 1.0) discard;
    float ang = atan(c.y, c.x), lr = log(max(d, 0.015));
    float arms = 0.5 + 0.5 * sin(ang * 3.0 + lr * 5.5 + uTime * 2.4 + sd * 6.0);   // three arms of a log spiral, winding in as they turn
    float n = lfF(vec2(ang * 1.6 + sd * 9.0 + lr * 2.0, d * 5.0 - uTime * 1.3));
    float deep = 1.0 - smoothstep(0.0, 1.0, d), dark = deep * deep * (0.5 + 0.5 * arms * (0.55 + 0.45 * n));
    float edge = exp(-pow((d - 0.965) / 0.022, 2.0)) * (0.55 + 0.45 * sin(ang * 7.0 - uTime * 2.6 + sd * 3.0));
    float rim = exp(-pow((d - core) / 0.03, 2.0)), inside = 1.0 - smoothstep(core * 0.8, core, d);
    vec3 lit = col * (arms * deep * 0.5 * (0.45 + n)) + col * edge * 0.4 + mix(col, vec3(1.0), 0.55) * rim * 0.85;
    o = vec4(lit * on * a, (dark * 0.8 + inside * 0.15 + rim * 0.15) * on * a);
  } else if (k > 28.5) {              // an 8 Ball imploding: its whole field rushing in to its middle, a bright violet front with darkness closing behind it,
                                      // gone in a blink (p0: how far through, 0-1)
    float ph = vPar.x, R = max(0.0, 1.0 - pow(ph, 0.65));
    if (d > 1.0) discard;
    float e = d - R, front = exp(-pow(e / (0.04 + 0.05 * (1.0 - ph)), 2.0)), wake = e > 0.0 ? exp(-e / 0.16) * (1.0 - ph) : 0.0;
    float inner = (1.0 - smoothstep(R * 0.55, R + 0.02, d)) * (1.0 - ph);
    o = vec4((col * (front * 1.25 + wake * 0.35) + vec3(1.0) * front * 0.35 * ph) * a, (inner * 0.55 + front * 0.2) * a);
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
}`,ws=2600,Kw=`
attribute vec4 aL; attribute vec4 aK; attribute vec4 aP;
varying vec4 vL; varying vec4 vK; varying vec4 vP;
void main() { vL = aL; vK = aK; vP = aP; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,Yw=`
uniform float uTime;
varying vec4 vL; varying vec4 vK; varying vec4 vP;
${Vd}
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
}`,Ag=1600,Jw=.3086,Zw=`
uniform vec4 uRect;
attribute vec4 iC; attribute vec4 iW;
varying vec2 vUv; varying vec4 vW; varying float vKind;
void main() { vUv = position.xy; vW = iW; vKind = iC.w;
  vec2 b = iC.xy + position.xy * iC.z * 1.5;
  gl_Position = vec4((b - uRect.xy) / uRect.zw * 2.0 - 1.0, 0.0, 1.0); }`,$w=`
varying vec2 vUv; varying vec4 vW; varying float vKind;
void main() { float f = max(0.0, 1.0 - dot(vUv, vUv)); f *= f * vW.x;
  gl_FragColor = vKind < 0.5 ? vec4(f, 0.0, f * vW.y, f * vW.z) : vec4(0.0, f, 0.0, 0.0); }`,Qw=`
uniform vec4 uBox;
varying vec3 vW;
void main() { vW = vec3(uBox.x + position.x * uBox.z, 0.09, uBox.y + position.y * uBox.w); gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,eS=`
uniform sampler2D uField; uniform vec4 uRect; uniform float uTime; uniform vec3 uLamp;
varying vec3 vW;
${Vd}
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
    // the lamp in it: a soft sheen, and glints where its slow swell catches it (not one white sheet of light where the lamp lies low over it, as the club's does)
    vec3 Ns = normalize(vec3(-ga.x * 6.0 + rip.x * 0.8, 1.0, -ga.y * 6.0 + rip.y * 0.8));
    ac += mix(glo, vec3(1.0), 0.45) * pow(max(dot(Na, Hh), 0.0), 150.0) * 0.22 * ma + vec3(0.92, 1.0, 0.85) * pow(max(dot(Ns, Hh), 0.0), 900.0) * 0.75 * ma;
    float rimA = ma * (1.0 - smoothstep(0.0, 0.05, ea));
    ac += (glo * 0.8 + vec3(0.3, 0.3, 0.15)) * rimA;
    float dOut = max(-ea, 0.0) / max(length(ga), 1e-3), spill = (1.0 - ma) * exp(-dOut / 8.0);
    ac += glo * spill * 0.45; aa += spill * 0.12;
    col += ac; al += aa;
  }
  gl_FragColor = vec4(col, min(al, 1.0));
}`.replace(/LQT/g,Jw.toFixed(4));function Tg(i,e,t,n,s){let r=new tt;r.name="fx",e.add(r);let a=s,o=new bs;o.setAttribute("position",new je(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),o.setIndex([0,1,2,0,2,3]);let l=["iA","iB","iC","iD"].map($=>{let ye=new Vn(new Float32Array($h*4),4);return ye.setUsage(Ms),o.setAttribute($,ye),ye});o.instanceCount=0;let c=new mt(Object.assign({uniforms:{uTime:a},vertexShader:Xw,fragmentShader:jw,side:Nt},Gd)),h=new fe(o,c);h.frustumCulled=!1,h.renderOrder=6,h.name="fx:quads";let u=c,f=new fe(new bs,u);f.frustumCulled=!1,f.renderOrder=-.4,f.name="fx:flats",f.geometry.setAttribute("position",o.attributes.position),f.geometry.setIndex(o.index);let d=["iA","iB","iC","iD"].map($=>{let ye=new Vn(new Float32Array($h*4),4);return ye.setUsage(Ms),f.geometry.setAttribute($,ye),ye});f.geometry.instanceCount=0;let p=new dt,x=new Float32Array(ws*4*3),g=new Float32Array(ws*4*4),m=new Float32Array(ws*4*4),b=new Float32Array(ws*4*4),_=[["position",x,3],["aL",g,4],["aK",m,4],["aP",b,4]].map(([$,ye,Re])=>{let he=new je(ye,Re);return he.setUsage(Ms),p.setAttribute($,he),he}),v=ws*4>65535?new Uint32Array(ws*6):new Uint16Array(ws*6);for(let $=0;$<ws;$++){let ye=$*4,Re=$*6;v[Re]=ye,v[Re+1]=ye+1,v[Re+2]=ye+2,v[Re+3]=ye+1,v[Re+4]=ye+3,v[Re+5]=ye+2}p.setIndex(new je(v,1)),p.setDrawRange(0,0);let w=new mt(Object.assign({uniforms:{uTime:a},vertexShader:Kw,fragmentShader:Yw,side:Nt},Gd)),S=new fe(p,w);S.frustumCulled=!1,S.renderOrder=5,S.name="fx:ribbons";let y=new dt,M=new Float32Array(600*4*3),N=new Float32Array(600*16),A=new Float32Array(600*16),I=new Float32Array(600*16),O=[["position",M,3],["aL",N,4],["aK",A,4],["aP",I,4]].map(([$,ye,Re])=>{let he=new je(ye,Re);return he.setUsage(Ms),y.setAttribute($,he),he});y.setIndex(new je(v.slice(0,600*6),1)),y.setDrawRange(0,0);let L=new fe(y,w);L.frustumCulled=!1,L.renderOrder=-.45,L.name="fx:spill";let R=i.extensions.has("EXT_color_buffer_float")||i.extensions.has("EXT_color_buffer_half_float"),k=new hn(320,640,{type:R?Tn:Nn,depthBuffer:!1,stencilBuffer:!1,magFilter:xt,minFilter:xt,generateMipmaps:!1,wrapS:on,wrapT:on}),J=new bs;J.setAttribute("position",o.attributes.position),J.setIndex(o.index);let G=["iC","iW"].map($=>{let ye=new Vn(new Float32Array(Ag*4),4);return ye.setUsage(Ms),J.setAttribute($,ye),ye});J.instanceCount=0;let H={value:new at(0,0,1,1)},z=new mt({uniforms:{uRect:H},vertexShader:Zw,fragmentShader:$w,depthTest:!1,depthWrite:!1,transparent:!0,blending:mn,blendEquation:Yt,blendSrc:Ut,blendDst:Ut,blendSrcAlpha:Ut,blendDstAlpha:Ut}),V=new fe(J,z);V.frustumCulled=!1;let U=new sn;U.add(V);let j=new dt;j.setAttribute("position",new je(new Float32Array([0,0,0,1,0,0,1,1,0,0,1,0]),3)),j.setIndex([0,2,1,0,3,2]);let ee={value:new at(0,0,1,1)},Y=new mt(Object.assign({uniforms:{uField:{value:k.texture},uRect:H,uBox:ee,uTime:a,uLamp:n},vertexShader:Qw,fragmentShader:eS},Gd));Y.side=Nt;let ae=new fe(j,Y);ae.frustumCulled=!1,ae.renderOrder=-.5,ae.name="fx:liquid",r.add(ae,L,f,S,h);for(let $ of r.children)$.visible=!1;let te=new E,ge=new E,re=new E,q=new E,_e=new E,ve=new E,Me=new E,Se=new E,ie=new E(0,1,0),F=0,B=0;function Z($,ye,Re,he,ke,Ce,Ne,P,T){if(ye<2)return;let se=he?M:x,Ee=he?N:g,xe=he?A:m,De=he?I:b,Ue=he?600:ws,de=0;for(let K=1;K<ye;K++)de+=Math.hypot($[K*3]-$[K*3-3],$[K*3+1]-$[K*3-2],$[K*3+2]-$[K*3-1]);if(de<.001)return;let pe=0,oe=null,D=null,ne=0;for(let K=0;K<ye;K++){Me.set($[K*3],$[K*3+1],$[K*3+2]);let Ae=Math.max(0,K-1),Te=Math.min(ye-1,K+1);ge.set($[Ae*3],$[Ae*3+1],$[Ae*3+2]),re.set($[Te*3],$[Te*3+1],$[Te*3+2]),q.subVectors(re,ge).normalize(),ve.copy(he?ie:Se.subVectors(te,Me).normalize()),_e.crossVectors(q,ve),_e.lengthSq()<1e-8&&_e.set(1,0,0),_e.normalize();let we=1;if(K>0&&K<ye-1){Se.set($[K*3]-ge.x,$[K*3+1]-ge.y,$[K*3+2]-ge.z).normalize();let Ot=Se.cross(ve).normalize();we=1/Math.max(.35,Math.abs(Ot.dot(_e)))}K>0&&(pe+=Math.hypot($[K*3]-$[K*3-3],$[K*3+1]-$[K*3-2],$[K*3+2]-$[K*3-1]));let qe=pe;K===0&&(Me.addScaledVector(q,-Re),qe=-Re),K===ye-1&&(Me.addScaledVector(q,Re),qe=de+Re);let ht=Me.x-_e.x*Re*we,Fe=Me.y-_e.y*Re*we,Ye=Me.z-_e.z*Re*we,rt=Me.x+_e.x*Re*we,Be=Me.y+_e.y*Re*we,At=Me.z+_e.z*Re*we;if(K>0){let Ot=he?B:F;if(Ot>=Ue)return;let kn=Ot*4,sr=(Di,Ru,Gl,Vl,Qi,fo)=>{se[(kn+Di)*3]=Ru,se[(kn+Di)*3+1]=Gl,se[(kn+Di)*3+2]=Vl,Ee.set([Qi,fo,de,Re],(kn+Di)*4),xe.set([ke,Ce[0],Ce[1],Ce[2]],(kn+Di)*4),De.set([Ne,P,T,0],(kn+Di)*4)};sr(0,oe[0],oe[1],oe[2],ne,-Re),sr(1,D[0],D[1],D[2],ne,Re),sr(2,ht,Fe,Ye,qe,-Re),sr(3,rt,Be,At,qe,Re),he?B++:F++}oe=[ht,Fe,Ye],D=[rt,Be,At],ne=qe}}let X=new Float32Array(210);function be($,ye,Re,he,ke,Ce){ke[Ce*3]=$[0],ke[Ce*3+1]=$[1],ke[Ce*3+2]=$[2];let Ne=1<<he;for(let P=1;P<=Ne;P++){let T=P/Ne;ke[(Ce+P)*3]=$[0]+(ye[0]-$[0])*T,ke[(Ce+P)*3+1]=$[1]+(ye[1]-$[1])*T,ke[(Ce+P)*3+2]=$[2]+(ye[2]-$[2])*T}for(let P=Ne;P>1;P>>=1)for(let T=P/2;T<Ne;T+=P){let se=T-P/2,Ee=T+P/2,xe=Math.hypot(ke[(Ce+Ee)*3]-ke[(Ce+se)*3],ke[(Ce+Ee)*3+1]-ke[(Ce+se)*3+1],ke[(Ce+Ee)*3+2]-ke[(Ce+se)*3+2]);for(let De=0;De<3;De++)ke[(Ce+T)*3+De]=(ke[(Ce+se)*3+De]+ke[(Ce+Ee)*3+De])/2+(Math.random()*2-1)*xe*Re*(De===1?.5:1)}return Ne+1}function ce($){let ye=[$.a[0],$.a[2],$.a[1]],Re=[$.b[0],$.b[2],$.b[1]],he=Math.hypot(Re[0]-ye[0],Re[1]-ye[1],Re[2]-ye[2]);if(he<.5)return;let ke=he>60?5:he>25?4:he>8?3:2,Ce=be(ye,Re,.34,ke,X,0),Ne=$.w||1,P=$.c,T=$.a2==null?1:$.a2;Z(X,Ce,2.2+Ne*1.9,!1,Zh.bolt,P,T,0,$.seed||0);let se=Math.random()<($.fork==null?.6:$.fork)*Math.min(1,he/30)?1+(Math.random()<.4?1:0):0;for(let Ee=0;Ee<se;Ee++){let xe=1+Math.floor(Math.random()*(Ce-2)),De=[X[xe*3],X[xe*3+1],X[xe*3+2]],Ue=he*(.2+Math.random()*.25),de=Re[0]-ye[0],pe=Re[2]-ye[2],oe=Math.atan2(pe,de)+(Math.random()<.5?-1:1)*(.4+Math.random()*.6),D=[De[0]+Math.cos(oe)*Ue,Math.max(.3,De[1]+(Math.random()-.5)*Ue*.4),De[2]+Math.sin(oe)*Ue],ne=new Float32Array(60),K=be(De,D,.38,Math.max(2,ke-2),ne,0);Z(ne,K,1.6+Ne*1.2,!1,Zh.bolt,P,T*.7,0,($.seed||0)+Ee+1)}}let Pe=new Float32Array(192);function Le($,ye){F=0,B=0,te.setFromMatrixPosition(t.matrixWorld);let Re=0,he=0,ke=$&&$.q,Ce=$&&$.nq||0,[Ne,P,T,se]=l.map(oe=>oe.array),[Ee,xe,De,Ue]=d.map(oe=>oe.array);for(let oe=0;oe<Ce;oe++){let D=oe*Ww,ne=ke[D+8]>19.5;if(ne?he>=$h:Re>=$h)continue;let K=(ne?he++:Re++)*4,Ae=ne?Ee:Ne,Te=ne?xe:P,we=ne?De:T,qe=ne?Ue:se;Ae[K]=ke[D],Ae[K+1]=ke[D+2]+(ne?.12:0),Ae[K+2]=ke[D+1],Ae[K+3]=ke[D+3],Te[K]=ke[D+4],Te[K+1]=ke[D+5],Te[K+2]=ke[D+6],Te[K+3]=ke[D+7],we[K]=ke[D+8],we[K+1]=ke[D+9],we[K+2]=ke[D+10],we[K+3]=ke[D+11],qe[K]=ke[D+12],qe[K+1]=ke[D+14],qe[K+2]=ke[D+13],qe[K+3]=ke[D+15]}for(let[oe,D,ne]of[[l,Re,o],[d,he,f.geometry]])if(ne.instanceCount=D,D)for(let K of oe)K.clearUpdateRanges(),K.addUpdateRange(0,D*4),K.needsUpdate=!0;h.visible=Re>0,f.visible=he>0;for(let oe of $&&$.rb||[]){let D=oe.pts.length/3|0,ne=0;for(let K=0;K<D&&ne<64;K++){let Ae=oe.pts[K*3],Te=oe.pts[K*3+2]+(oe.k===Zh.spill?.14:0),we=oe.pts[K*3+1];ne&&Math.abs(Ae-Pe[ne*3-3])+Math.abs(Te-Pe[ne*3-2])+Math.abs(we-Pe[ne*3-1])<.05||(Pe[ne*3]=Ae,Pe[ne*3+1]=Te,Pe[ne*3+2]=we,ne++)}Z(Pe,ne,oe.w,oe.k===Zh.spill,oe.k,oe.c,oe.a==null?1:oe.a,oe.heat||0,oe.seed||0)}for(let oe of $&&$.bolts||[])ce(oe);for(let[oe,D,ne,K]of[[_,F,p,S],[O,B,y,L]])if(ne.setDrawRange(0,D*6),K.visible=D>0,D)for(let Ae of oe)Ae.clearUpdateRanges(),Ae.addUpdateRange(0,D*4*Ae.itemSize),Ae.needsUpdate=!0;let de=$&&$.lq,pe=$?Math.min(Ag,$.nl||0):0;if(ae.visible=pe>0,pe){let[oe,D]=G.map(Ye=>Ye.array),ne=1/0,K=1/0,Ae=-1/0,Te=-1/0;for(let Ye=0;Ye<pe;Ye++){let rt=Ye*qw,Be=Ye*4,At=de[rt+2],Ot=de[rt+3]>.5?2.2:1.6;oe[Be]=de[rt],oe[Be+1]=de[rt+1],oe[Be+2]=At,oe[Be+3]=de[rt+3],D[Be]=de[rt+4],D[Be+1]=de[rt+5],D[Be+2]=de[rt+6],D[Be+3]=de[rt+7],ne=Math.min(ne,de[rt]-At*Ot),Ae=Math.max(Ae,de[rt]+At*Ot),K=Math.min(K,de[rt+1]-At*Ot),Te=Math.max(Te,de[rt+1]+At*Ot)}J.instanceCount=pe;for(let Ye of G)Ye.clearUpdateRanges(),Ye.addUpdateRange(0,pe*4),Ye.needsUpdate=!0;H.value.set(ye.x,ye.y,ye.w,ye.h);let we=Math.round(Ge(ye.w/1.25,64,512)),qe=Math.round(Ge(ye.h/1.25,64,1024));(k.width!==we||k.height!==qe)&&k.setSize(we,qe);let ht=i.getRenderTarget(),Fe=i.autoClear;i.setRenderTarget(k),i.autoClear=!0,i.render(U,t),i.setRenderTarget(ht),i.autoClear=Fe,ee.value.set(Math.max(ye.x,ne),Math.max(ye.y,K),Math.min(ye.x+ye.w,Ae)-Math.max(ye.x,ne),Math.min(ye.y+ye.h,Te)-Math.max(ye.y,K)),(ee.value.z<=0||ee.value.w<=0)&&(ae.visible=!1)}return{quads:Re,flats:he,ribbons:F,spill:B,liquids:pe}}let Ge=($,ye,Re)=>$<ye?ye:$>Re?Re:$;async function W($){for(let ye of r.children)ye.visible=!0;o.instanceCount=1,f.geometry.instanceCount=1,J.instanceCount=1,p.setDrawRange(0,6),y.setDrawRange(0,6);try{i.compile(U,t),await i.compileAsync(r,t,e);let ye=i.getRenderTarget();i.setRenderTarget(k),i.render(U,t),i.setRenderTarget(ye),$&&await $()}catch{}o.instanceCount=0,f.geometry.instanceCount=0,J.instanceCount=0,p.setDrawRange(0,0),y.setDrawRange(0,0);for(let ye of r.children)ye.visible=!1}return{draw:Le,warm:W,group:r,half:R}}var Dt={duty:.56,lift:8,reach:19,ease:9,pace:[1.9,1.85,70],spring:13,turn:11,tilt:15},Eg=[[0,66,7],[-9,57,9],[9,57,9],[-19,50,13],[19,50,13],[-12,36,6],[12,36,6],[0,22,5],[-14,14,6],[14,14,6],[0,-2,5],[-14,-14,6],[14,-14,6],[-30,42,13],[30,42,13],[-33,5,13],[33,5,13],[-36,-26,15],[32,-24,15]],Rg=[[0,-34,2],[-21,-52,5],[21,-52,5],[0,-58,0],[0,-84,9]],tS=[[0,33,-15],[-6,33,-15],[6,33,-15],[-12,31,-14],[12,31,-14],[-13,17,-12],[13,17,-12]],nS=[[0,-4],[0,-4],[1,0],[1,0],[0,3],[-3,9.5]],iS=9,sS=1/60,Cg=i=>i-Math.round(i/(2*Math.PI))*2*Math.PI,Ti=(i,e,t)=>Math.min(t,Math.max(e,i)),bn=Array.from({length:12},()=>new Je),Nr=Array.from({length:8},()=>new E),Qh=new un,Dr=new Je,Hd=new Je,eu=new Ct,X3=new Ct,rS=new E,aS=new E,En=new E,tu=new E,Ha=new E,Pg=new E,oS=new E;function Ig(i,e,t,n){let s=Math.atan2(t.y-e.y,t.x-e.x),r=Math.cos(s),a=Math.sin(s),o=n.H.set(e.x+i.coxa*Math.cos(i.tilt)*r,e.y+i.coxa*Math.cos(i.tilt)*a,e.z+i.coxa*Math.sin(i.tilt)),l=(t.x-o.x)*r+(t.y-o.y)*a,c=t.z-o.z,h=Math.min(Math.max(Math.hypot(l,c),Math.abs(i.femur-i.tibia)+.01),i.femur+i.tibia-.01),u=Math.atan2(c,l)+Math.acos(Math.max(-1,Math.min(1,(i.femur*i.femur+h*h-i.tibia*i.tibia)/(2*i.femur*h)))),f=n.K.set(o.x+i.femur*Math.cos(u)*r,o.y+i.femur*Math.cos(u)*a,o.z+i.femur*Math.sin(u));return n.psi=s,n.a0=i.tilt,n.a1=u,n.a2=Math.atan2(t.z-f.z,(t.x-f.x)*r+(t.y-f.y)*a),n}function Wa(i,e,t,n){return bn[11].makeRotationY(-n),i.makeRotationZ(t).multiply(bn[11]).setPosition(e.x,e.y,e.z)}function Fr(i,e){return Nr[5].set(e[0],e[1],e[2]).applyMatrix4(i.setPosition(0,0,0)),i.setPosition(e[0]-Nr[5].x,e[1]-Nr[5].y,e[2]-Nr[5].z)}function lS(i){if(i.rest)return i;let e={H:new E,K:new E};return i.rest=i.legs.map(t=>{let n={coxa:t.coxa??i.coxa,tilt:t.tilt??i.tilt,femur:t.femur??i.femur,tibia:t.tibia??i.tibia},s=new E(...t.socket),r=new E(...t.foot),a=Ig(n,s,r,e),o=[Wa(new Je,s,a.psi,a.a0),Wa(new Je,a.H,a.psi,a.a1),Wa(new Je,a.K,a.psi,a.a2)].map(c=>c.invert()),l=t.side==="R"?1:0;return{P:n,S:s,F:r,inv:o,sx:l?1:-1,pair:t.pair,off:(t.pair+l)%2*.5+(2-t.pair)*.012,k:i.legs.indexOf(t)}}),i.rest.forEach(t=>{t.near=i.rest.filter(n=>n!==t&&(n.pair===t.pair||n.sx===t.sx&&Math.abs(n.pair-t.pair)===1)).map(n=>n.k)}),i.lift=i.gait&&i.gait.lift||Dt.lift,i.reach=i.gait&&i.gait.reach||Dt.reach,i}function Wd(i,e,t,n,s,r){let a=e+"V",o=e+"T",l=e+"U";if(i[o]==null){i[e]=i[o]=t,i[a]=i[l]=0;return}if(!(n>0)){t!==i[o]&&(i[o]=t);return}let c=(t-i[o])/n;Math.abs(c)>r&&(c=i[l]);let h=i[e]-(t-c*n),u=i[a]-c+s*h,f=Math.exp(-s*n);i[e]=t+(h+u*n)*f,i[a]=c+(i[a]-c-s*u*n)*f,i[o]=t,i[l]=c}function Sl(i,e,t,n,s){let r=e+"V";if(i[e]==null){i[e]=t,i[r]=0;return}let a=i[e]-t,o=i[r]+s*a,l=Math.exp(-s*n);i[e]=t+(a+o*n)*l,i[r]=(i[r]-s*o*n)*l}function Lg({time:i,setBone:e,rig:t,ground:n}){let s=u=>({t:null,ph:0,w:0,air:0,eat:0,nod:0,hy:0,roll:0,lunge:0,sa:0,sav:0,go:0,dip:0,dipV:0,up:0,vz:0,sol:{H:new E,K:new E},foot:u.rest.map(f=>f.F.clone()),tips:u.rest.map(()=>new E),down:u.rest.map(()=>!0),at:u.rest.map(()=>new E),from:u.rest.map(()=>new E),to:u.rest.map(()=>new E),sw:u.rest.map(()=>!1),q:u.rest.map(()=>0),base:0}),r=(u,f,d)=>Math.max(d,n.at(u,f)),a=(u,f,d)=>Math.max(d,n.soft(u,f));function o(u,f,d,p,x,g,m,b){for(let _=0;_<7;_++){let v=_*.13,w=f.x+(p.x-f.x)*v,S=f.y+(p.y-f.y)*v*.3,y=f.z+(p.z-f.z)*v,M=-7,N=null;if(S-M*d.y<r(w-M*d.x,y-M*d.z,x))N=M;else for(let A=M+1.5;A<=9;A+=1.5)if(S-A*d.y<r(w-A*d.x,y-A*d.z,x)){let I=A-1.5,O=A;for(let L=0;L<4;L++){let R=(I+O)/2;S-R*d.y<r(w-R*d.x,y-R*d.z,x)?O=R:I=R}N=O;break}if(N!=null){u.set(w-N*d.x,S-N*d.y,y-N*d.z);let A=r(u.x,u.z,x);if((N===M||u.y<A&&A-u.y<1.2)&&(u.y=A),_===6||u.distanceTo(f)<13&&c(g,oS.set(u.x-m,u.y,u.z-b))<1)return!0}}return u.set(f.x,r(f.x,f.z,x),f.z),!1}function l(u,f,d,p,x,g){let m=p.sc?p.sc[2]:p.s||1,b=p.z||0,_=!!d.air&&b>0,v=f.fxT!=null&&Math.hypot(p.x-f.fxT,p.y-f.fyT)>45&&!(x>0&&Math.hypot(p.x-f.fxT,p.y-f.fyT)/x<160);if(f.fxT==null||v||d.snap){for(let Se of["fx","fy","yaw","z","pit","rol","tip"])f[Se]=f[Se+"T"]=null;f.far=!0}let w=p.yaw||0;f.yawT!=null&&(w=f.yawT+Cg(w-f.yawT)),d.air?(f.fx=f.fxT=p.x,f.fy=f.fyT=p.y,f.yaw=f.yawT=w,f.fxV=f.fyV=f.yawV=f.fxU=f.fyU=f.yawU=0):(Wd(f,"fx",p.x,x,Dt.spring,190),Wd(f,"fy",p.y,x,Dt.spring,190),Wd(f,"yaw",w,x,Dt.turn,9));let S=f.fx,y=f.fy,M=Math.cos(f.yaw),N=Math.sin(f.yaw),A=46*m,I=34*m,O=34*m,L=Math.max(.35,Math.cos(f.pit||0)),R=Ti((f.fxV||0)*N-(f.fyV||0)*M,0,80)*.08,k=!_&&n.any,J=(Se,ie)=>k?a(S+N*Se+M*ie,y-M*Se+N*ie,b):b,G=J(0,0),H=Se=>Math.max(Se,G-iS),z=H(J(A*L+R,0)),V=H(J(-I*L,0)),U=H(J(0,-O)),j=H(J(0,O)),ee=k?Math.max(V+(z-V)*I/(A+I),G*.8+.1*(U+j)):b;Sl(f,"pit",k?Math.asin(Ti((z-V)/(A+I),-.86,.86)):0,x,Dt.tilt),Sl(f,"rol",k?Math.asin(Ti((U-j)/(2*O),-.34,.34)):0,x,Dt.tilt);let Y=f.z;f.z==null||_||b>0&&d.air?(f.z=ee,f.zV=0,f.fall=!1):f.fall||ee<f.z-5?(f.fall=!0,f.zV=Math.min(0,f.zV)-620*x,f.z+=f.zV*x,f.z<=ee+.2&&(f.z=ee,f.fall=!1,f.dipV-=Math.min(70,-f.zV*.45),f.zV=0)):Sl(f,"z",ee,x,Dt.tilt),f.dipV+=(-260*f.dip-20*f.dipV)*x,f.dip+=f.dipV*x;let ae=0,te=f.sac||1,ge=9.5*Math.max(0,f.lunge),re=Se=>eu.setFromEuler(Qh.set(Se,-f.yaw,-f.rol,"YXZ")),q=(Se,ie,F)=>(En.set(Se[0]*m*ie,Se[2]*m,-(g.ped[1]*(1-ie)+(Se[1]+(Se[1]>50?ge:0))*ie)*m).applyQuaternion(eu),r(S+En.x,y+En.z,b)-(f.z+F+En.y));if(k){re(f.pit);let Se=0,ie=0;for(let F of Eg)F[1]>40&&(Se=Math.max(Se,q(F,1,0)));for(let F of Rg)ie=Math.max(ie,q(F,te,0));Sl(f,"tip",Ti((Math.min(Se,22)-Math.min(ie,22))/(95*m),-.45,.6),x,Dt.tilt*1.3)}else Sl(f,"tip",0,x,Dt.tilt);if(re(Ti(f.pit+f.tip,-.75,1.12)),k){for(let Se of Eg)ae=Math.max(ae,q(Se,1,0));for(let Se of Rg)ae=Math.max(ae,q(Se,te,0));ae=Math.min(ae,24)}f.up=d.snap||f.far?ae:ae>f.up?f.up+(ae-f.up)*(1-Math.exp(-x*45)):f.up+(ae-f.up)*(1-Math.exp(-x*9)),f.up<ae-1&&(f.up=ae-1);let _e=u.hold,ve=d.jit||[0,0];_e.position.set(S+ve[0],f.z+f.up+f.dip,y+ve[1]),_e.quaternion.copy(eu),p.sc?_e.scale.set(p.sc[0],p.sc[1],p.sc[2]):_e.scale.setScalar(m),Dr.compose(_e.position,_e.quaternion,_e.scale).multiply(bn[10].set(1,0,0,0,0,0,1,0,0,-1,0,0,0,0,0,1)),Hd.copy(Dr).invert();let Me=d.nod||0;if(k){let Se=f.eat,ie=.1*Se+.17*Math.max(0,f.lunge),F=g.neck,B=-.75;for(let Z=-.75;Z<.76;Z+=.125){let X=Z+ie,be=F[1]+33*Math.cos(X)-15*Math.sin(X)+ge,ce=F[2]-15*Math.cos(X)-33*Math.sin(X),Pe=!1;for(let Le=-11;Le<12&&!Pe;Le+=5.5)En.set(Le,be,ce).applyMatrix4(Dr),Pe=r(En.x,En.z,b)>En.y;if(Pe)break;B=Z}Me=Se>.05&&B<.7?B+.06:Math.min(Me,B)}return f.nodT=Me,f.base=b,f.s=m,f.ground=ee,Y}let c=(u,f)=>{Ha.copy(f).applyMatrix4(Hd);let d=Math.hypot(Ha.x-u.S.x,Ha.y-u.S.y)-u.P.coxa*Math.cos(u.P.tilt);return Math.hypot(d,Ha.z-u.S.z)/(u.P.femur+u.P.tibia)};function h(u,f,d,p){let x=u.s,g=u.base,m=rS.set(0,1,0).applyQuaternion(eu),b=u.fxV||0,_=u.fyV||0,v=Math.hypot(b,_),w=Math.abs(u.yawV||0)*9,S=v+w+Math.abs(u.zV||0)*.4,y=S>5,M=Dt.pace[0]+Dt.pace[1]*Math.min(1.25,S/Dt.pace[2]),N=y?M*d:0;u.ph=(u.ph+N)%1,u.go+=((y?1:0)-u.go)*(1-Math.exp(-d*12)),u.pace=M;let A=u.eat,I=v>.1?Math.min(v/M,25):0,O=-1,L=0;p.rest.forEach((R,k)=>{let J=nS[k],G=u.go,H=tu.set(R.F.x+R.sx*(J[0]*G+3*A),R.F.y+J[1]*G+(R.pair===0?6*A:0),0).applyMatrix4(Dr),z=((u.ph-R.off)%1+1)%1,V=u.at[k],U=H.x,j=H.z;if(u.far){u.sw[k]=!1,Ha.copy(R.S).applyMatrix4(Dr),o(V,H.addScaledVector(aS.set(b,0,_),v>.1?I/v*(z<Dt.duty?Dt.duty/2-z:0):0),m,Pg.copy(Ha),g,R,H.x-U,H.z-j);return}let ee=r(V.x,V.z,g),Y=!u.sw[k]&&V.y>ee+5;!u.sw[k]&&V.y>ee?V.y=Math.max(ee,V.y-70*d):!u.sw[k]&&ee>V.y+.5&&ee<V.y+4&&(V.y=ee);let ae=V.distanceTo(H),te=ae>(u.fall?4:9.5)||!u.sw[k]&&c(R,V)>1.005-.1*Math.min(1,Math.abs(u.yawV||0)/3),ge=y&&(z>=Dt.duty&&z<Dt.duty+2*N||te&&z>Dt.duty-.12&&z<Dt.duty);if(u.sw[k]||(ge||Y||te&&(u.fall||R.near.every(re=>!u.sw[re])||(ae>13||c(R,V)>1.08)&&u.sw.filter(Boolean).length<(u.eat>.3||u.zV>8?4:3))?(u.sw[k]=!0,u.q[k]=ge?Ti((z-Dt.duty)/(1-Dt.duty),0,.5):0,u.own=u.own||[],u.own[k]=!ge,u.from[k].copy(V),u.to[k].copy(V)):!y&&ae>1.4&&ae>L&&R.near.every(re=>!u.sw[re])&&(O=k,L=ae)),u.sw[k]){u.q[k]+=y&&!u.own[k]?N/(1-Dt.duty):d*(u.fall||u.eat>.3?8:6);let re=Math.min(1,u.q[k]),q=y?(1-re)*(u.own[k]?.15:(1-Dt.duty)/M)+Dt.duty/2/M:0,_e=Ti((u.yawV||0)*q,-.55,.55),ve=H.x-u.fx,Me=H.z-u.fy;En.set(H.x+b*q-Me*_e,H.y,H.z+_*q+ve*_e),o(tu,En,m,Pg.copy(R.S).applyMatrix4(Dr),g,R,En.x-U,En.z-j),(re<.85||tu.distanceTo(u.to[k])>6)&&u.to[k].lerp(tu,re<.05?1:1-Math.exp(-d*28));let Se=re*re*(3-2*re),ie=Math.sin(Math.PI*re),F=u.to[k],B=u.from[k],Z=Dt.lift*x*Math.pow(ie,.85)+.12*Math.abs(F.y-B.y)*ie;V.lerpVectors(B,F,Se).addScaledVector(m,Z);let X=r(V.x,V.z,g);if(V.y<X+.6*ie&&(V.y=X+.6*ie),re>=1){u.sw[k]=!1,V.copy(F);let be=r(V.x,V.z,g);V.y<be&&(V.y=be)}}else if(u.eat>.05&&c(R,V)>1.1){V.lerp(En.set(U,V.y,j),1-Math.exp(-d*16));let re=r(V.x,V.z,g);V.y=re>V.y?re:Math.max(re,V.y-90*d)}u.down[k]=!u.sw[k]}),O>=0&&(u.sw[O]=!0,u.q[O]=0,u.own=u.own||[],u.own[O]=!0,u.from[O].copy(u.at[O]),u.to[O].copy(u.at[O])),u.far=!1}return function(f,d,p){let x=lS(t()),g=f.bones,m=d.time!=null?d.time:i.value,b=d.clock!=null?d.clock:m,_=d.seed||0,v=f.cs||(f.cs=s(x)),w=v.t==null?0:Ti(b-v.t,0,.1);b-v.t>.45&&(v.fxT=null),v.t=b;let S=!p||!!d.snap,y=d.snap?1:1-Math.exp(-w*Dt.ease),M=d.walk!=null&&!d.air;v.w+=((M?1:0)-v.w)*y,v.air+=((d.air?1:0)-v.air)*(d.snap?1:1-Math.exp(-w*16));let N=(d.chew||0)>0||(d.nod||0)>.2;if(v.eat+=((N?1:0)-v.eat)*y,v.hy+=((d.yaw||0)-v.hy)*y,v.roll+=((d.roll||0)-v.roll)*y,v.lunge+=((d.lunge||0)-v.lunge)*(d.snap?1:1-Math.exp(-w*34)),S)v.ph=d.walk||0,v.go=v.w,p&&(f.hold.rotation.y=-(p.yaw||0));else{v.air>.5&&!d.air&&(v.far=!0);let B=Math.max(1,Math.ceil(w/sS-.01)),Z=v.was,X=Z&&!d.air&&!v.far&&Math.hypot(p.x-Z.x,p.y-Z.y)<45?Z:null;for(let be=1;be<=B;be++){let ce=be/B,Pe=be<B&&X?Object.assign(v.mid||(v.mid={}),p,{x:X.x+(p.x-X.x)*ce,y:X.y+(p.y-X.y)*ce,yaw:X.yaw+Cg((p.yaw||0)-X.yaw)*ce}):p;l(f,v,d,Pe,w/B,x),h(v,d,w/B,x)}v.was=Object.assign(Z||{},{x:p.x,y:p.y,yaw:p.yaw||0})}{let B=S?d.nod||0:v.nodT||0;v.nod+=(B-v.nod)*(d.snap?1:1-Math.exp(-w*(B<v.nod?34:12))),!S&&n.any&&v.nod>B+.07&&(v.nod=B+.07)}let A=v.go*(1-v.air),I=v.air,O=v.eat,L=v.ph*2*Math.PI,R=m,k=v.lunge,J=Ti(((d.swell||1)-1)/.85,0,1),G=Math.sin(R*(2.1+2.6*J)+_*3.7),H=A*(.55*Math.cos(2*L+.4)-3.4)+(1-A)*.35*G+I*2.5*Math.sin(b*9+_),z=Fr(bn[0].makeRotationFromEuler(Qh.set(-.1*O-.05*k+A*.012*Math.sin(2*L),A*.035*Math.sin(L)+I*.12*Math.sin(b*7+_),A*.032*Math.sin(L+1.2),"ZXY")),x.body);z.elements[12]+=A*1.1*Math.sin(L+.5),z.elements[13]+=5*k,z.elements[14]+=H-1.5*O,e(g,"body",z);let V=Ti(.06*(v.yawV||0),-.35,.35)*(1-I),U=bn[1],j=()=>{U.copy(z).multiply(Fr(bn[2].makeRotationFromEuler(Qh.set(-v.nod-.12*k,-v.roll,-v.hy-V-A*.03*Math.sin(L+1.2),"ZXY")),x.neck)),k&&U.multiply(bn[2].makeTranslation(0,4.5*k,-1.5*k))};if(j(),!S&&!d.air&&n.any&&w>0)for(let B=0,Z=x.neck;B<4;B++){let X=0;for(let[be,ce,Pe]of tS)En.set(Z[0]+be,Z[1]+ce,Z[2]+Pe).applyMatrix4(U).applyMatrix4(Dr),X=Math.max(X,r(En.x,En.z,v.base)-En.y);if(X<1)break;v.nod=Math.max(-.9,v.nod-Math.min(.2,(X-.8)/(36*v.s))),j()}e(g,"head",U);let ee=Math.max(d.chew||0,.7*Math.pow(Math.max(0,Math.sin(b*2.3+_*5.1)),14));for(let[B,Z]of[["JL",-1],["JR",1]]){let X=x.jaw,be=Z*(.3*ee-.12);e(g,B,bn[3].copy(U).multiply(Fr(bn[4].makeRotationZ(be),[Z*X[0],X[1],X[2]])))}if(!S&&w>0){let B=Ti(.085*(v.yawV||0),-.4,.4)*(1-I);for(let Z=0,X=Math.ceil(w/.009),be=w/X;Z<X;Z++)v.sav+=(110*(B-v.sa)-11*v.sav)*be,v.sa+=v.sav*be}let Y=v.sa+A*-.05*Math.sin(L-.7)+(1-A)*.025*Math.sin(b*1.1+_)+I*.15*Math.sin(b*6+_+1),ae=bn[5].copy(z).multiply(Fr(bn[6].makeRotationFromEuler(Qh.set(A*.02*Math.cos(2*L-.8)-.04*J+.08*O,0,Y,"ZXY")),x.ped)),te=(1+(x.grow??1)*((d.swell||1)-1))*(1+(.012+.02*J)*G),ge=1+.85*(te-1);e(g,"sac",bn[7].copy(ae).multiply(Fr(bn[8].makeScale(te,te,ge),x.ped))),v.sac=te;let re=Math.pow(te,.88),q=Math.pow(te,.45),_e=Math.pow(ge,.75);for(let B of x.plates){let Z=B.c,X=x.ped[0]+(Z[0]-x.ped[0])*te,be=x.ped[1]+(Z[1]-x.ped[1])*te,ce=x.ped[2]+(Z[2]-x.ped[2])*ge;bn[9].makeScale(re,q,_e).setPosition(X-re*Z[0],be-q*Z[1],ce-_e*Z[2]),e(g,B.bone,bn[10].copy(ae).multiply(bn[9]))}let ve=Nr[0],Me=Nr[1],Se=Nr[2],ie=v.sol,F=Math.min(x.reach,(d.stride||60)*.28);x.rest.forEach((B,Z)=>{let X=B.F,be=B.pair===0?1:0,ce=b*16+Z*1.9+_;if(S){let Ge=((v.ph-B.off)%1+1)%1,W=(Ge-Dt.duty)/(1-Dt.duty),$=v.w;Me.set(X.x+B.sx*O*(be?5:2),X.y+O*(be?7:-1),0),Ge<Dt.duty?Me.y+=$*F*(1-2*Ge/Dt.duty):(Me.y-=$*F*Math.cos(Math.PI*W),Me.z+=$*x.lift*Math.pow(Math.sin(Math.PI*W),.8)),v.down[Z]=Ge<Dt.duty}else Me.copy(v.at[Z]).applyMatrix4(Hd);I>.001&&Me.lerp(Se.set(X.x-B.sx*10,X.y+8*Math.sin(ce),8+6*Math.cos(ce)),I),v.foot[Z].copy(Me),I>=.5&&(v.down[Z]=!1),ve.copy(B.S).applyMatrix4(z),Ig(B.P,ve,Me,ie);let Pe=x.legs[Z].bones;e(g,Pe[0],Wa(bn[3],ve,ie.psi,ie.a0).multiply(B.inv[0])),e(g,Pe[1],Wa(bn[3],ie.H,ie.psi,ie.a1).multiply(B.inv[1])),e(g,Pe[2],Wa(bn[3],ie.K,ie.psi,ie.a2).multiply(B.inv[2]));let Le=Math.cos(ie.a2);v.tips[Z].set(ie.K.x+B.P.tibia*Le*Math.cos(ie.psi),ie.K.y+B.P.tibia*Le*Math.sin(ie.psi),ie.K.z+B.P.tibia*Math.sin(ie.a2))});for(let B of f.mats)B.m.userData.fill&&(B.m.userData.fill.value=J)}}var qa=24,nu=3,Fg=.15,qd=.9,Ng=(i,e)=>.62*Math.sin(47*i+1.4*Math.sin(39*e))*Math.sin(51*e+1.7*Math.sin(33*i))+.38*Math.sin(121*i+2*Math.sin(87*e))*Math.sin(133*e+1.1),cS=`
float lfRag(vec2 p) { return 0.62 * sin(47.0 * p.x + 1.4 * sin(39.0 * p.y)) * sin(51.0 * p.y + 1.7 * sin(33.0 * p.x)) + 0.38 * sin(121.0 * p.x + 2.0 * sin(87.0 * p.y)) * sin(133.0 * p.y + 1.1); }`,Dg=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},hS=(i,e,t)=>Math.min(1,Math.max(0,2*i-.5+.5*Math.sin(17*e+2*Math.sin(9*t))*Math.sin(21*t+1.3*Math.sin(14*e))+.12*Ng(e,t))),uS=`
float lfPatch(float m, vec2 p) { return clamp(2.0 * m - 0.5 + 0.5 * sin(17.0 * p.x + 2.0 * sin(9.0 * p.y)) * sin(21.0 * p.y + 1.3 * sin(14.0 * p.x)) + 0.12 * lfRag(p), 0.0, 1.0); }`;function fS(i,e,t,n,s){if(!e&&!t)return 0;let r=Ng(n,s),a=t>0?1-hS(t,n,s):1;for(let o=0;o<e;o++){let l=i[o],c=Math.hypot(n-l.x,s-l.y);c<l.z*nu&&(a*=(1-l.w*(1-Dg(.4,1,c/l.z+.2*r)))*(1-Fg*Math.min(1,2*l.w)*(1-Dg(.2,1,c/l.z/nu+.05*r))))}return 1-a}var iu=`
#define LF_BITES ${qa}
uniform vec4 uBite[LF_BITES]; uniform float uWet[LF_BITES]; uniform vec4 uEat;   // uEat: how many bites, melt, the rock's height, how much it has been gnawed at all
${cS}${uS}
float lfCut(vec2 p, out float wet) {  // how much of the rock is gone here, and how wet with acid
  float g = lfRag(p), gone = uEat.y > 0.0 ? lfPatch(uEat.y, p) : 0.0, left = 1.0 - gone; wet = 0.8 * gone * (0.7 + 0.3 * g);
  for (int i = 0; i < LF_BITES; i++) {
    if (float(i) >= uEat.x) break;
    float d = distance(p, uBite[i].xy) / uBite[i].z;
    if (d > ${nu.toFixed(1)}) continue;
    float q = d + 0.2 * g;
    left *= (1.0 - uBite[i].w * (1.0 - smoothstep(0.4, 1.0, q))) * (1.0 - ${Fg.toFixed(3)} * min(1.0, 2.0 * uBite[i].w) * (1.0 - smoothstep(0.2, 1.0, d / ${nu.toFixed(1)} + 0.05 * g)));
    wet = max(wet, uWet[i] * (1.0 - smoothstep(0.75, 1.45, q)));
  }
  return 1.0 - left;
}
`,Ug=()=>({uBite:{value:Array.from({length:qa},()=>new at)},uWet:{value:new Array(qa).fill(0)},uEat:{value:new at}});function Og(i){return i.userData.eat=Ug(),i.onBeforeCompile=function(e){Object.assign(e.uniforms,this.userData.eat),e.vertexShader=`varying vec3 vRock;
`+iu+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vRock = position;
if (uEat.x + uEat.y > 0.0) { float lfW, lfH = uEat.z * (1.0 - lfCut(position.xz, lfW)); transformed.y = min(transformed.y, lfH); }`),e.fragmentShader=`varying vec3 vRock;
`+iu+`
float lfHash2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float lfFace = 0.0, lfWet = 0.0, lfGone = 0.0, lfLip = 0.0;
`+e.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
if (uEat.x + uEat.y > 0.0) {
  lfGone = lfCut(vRock.xz, lfWet);
  if (lfGone > ${qd.toFixed(2)}) discard;                     // eaten right through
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
totalEmissiveRadiance += vec3(0.2, 0.78, 0.03) * lfWet * lfWet * (lfFace * (0.14 + 0.75 * smoothstep(0.35, 0.9, lfGone)) + 0.5 * lfLip);   // the acid in it, glowing`)},i.customProgramCacheKey=()=>"stone",i}function kg(i){let e=new Gs({depthPacking:Uf});return e.side=i.side,e.onBeforeCompile=t=>{Object.assign(t.uniforms,i.userData.eat),t.vertexShader=`varying vec3 vRock;
`+iu+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vRock = position;
if (uEat.x + uEat.y > 0.0) { float lfW, lfH = uEat.z * (1.0 - lfCut(position.xz, lfW)); transformed.y = min(transformed.y, lfH); }`),t.fragmentShader=`varying vec3 vRock;
`+iu+t.fragmentShader.replace("void main() {",`void main() {
if (uEat.x + uEat.y > 0.0) { float lfW; if (lfCut(vRock.xz, lfW) > ${qd.toFixed(2)}) discard; }`)},e.customProgramCacheKey=()=>"stone-depth",e}var Bg=Ug;function zg(i,e,t){let n=e.bites,s=n?Math.min(qa,n.length):0,r=e.sc[0],a=e.sc[2];for(let o=0;o<s;o++){let l=n[o];i.uBite.value[o].set(l[0]/r,l[1]/a,l[2]/Math.abs(r),l[3]),i.uWet.value[o]=l[4]||0}i.uEat.value.set(s,e.melt||0,t,1)}var js=null;function Gg(i){let e=null;if(i.traverse(m=>{m.isMesh&&!e&&(e=m)}),!e)return;let t=e.geometry.attributes.position.array,n=e.geometry.index.array,s=1/86,r=9,a=-9,o=9,l=-9,c=0;for(let m=0;m<t.length;m+=3)r=Math.min(r,t[m]),a=Math.max(a,t[m]),o=Math.min(o,t[m+2]),l=Math.max(l,t[m+2]),c=Math.max(c,t[m+1]);let h=8,u=Math.ceil((a-r)/s)+1+2*h,f=Math.ceil((l-o)/s)+1+2*h;r-=h*s,o-=h*s;let d=new Float32Array(u*f),p=(m,b,_)=>{let v=Math.round((m-r)/s)+u*Math.round((_-o)/s);b>d[v]&&(d[v]=b)};for(let m=0;m<n.length;m+=3){let b=n[m]*3,_=n[m+1]*3,v=n[m+2]*3,w=Math.max(1,Math.ceil(Math.max(Math.hypot(t[b]-t[_],t[b+2]-t[_+2]),Math.hypot(t[b]-t[v],t[b+2]-t[v+2]))/s*1.5));for(let S=0;S<=w;S++)for(let y=0;y<=w-S;y++){let M=w-S-y;p((t[b]*S+t[_]*y+t[v]*M)/w,(t[b+1]*S+t[_+1]*y+t[v+1]*M)/w,(t[b+2]*S+t[_+2]*y+t[v+2]*M)/w)}}let x=d.slice(),g=4;for(let m=0;m<2;m++)for(let[b,_]of[[1,0],[0,1]]){let v=new Float32Array(u*f);for(let w=0;w<f;w++)for(let S=0;S<u;S++){let y=0;for(let M=-g;M<=g;M++){let N=S+M*b,A=w+M*_;N>=0&&A>=0&&N<u&&A<f&&(y+=x[A*u+N])}v[w*u+S]=y/(2*g+1)}x=v}js={NX:u,NZ:f,x0:r,z0:o,cell:s,h:d,b:x,top:c}}var Vg=()=>js?js.top:.339;function dS(i,e,t){let n=js,s=(e-n.x0)/n.cell,r=(t-n.z0)/n.cell,a=Math.floor(s),o=Math.floor(r);if(a<0||o<0||a>=n.NX-1||o>=n.NZ-1)return 0;let l=s-a,c=r-o,h=o*n.NX+a;return(i[h]*(1-l)+i[h+1]*l)*(1-c)+(i[h+n.NX]*(1-l)+i[h+n.NX+1]*l)*c}function Hg(){let i=[],e=0,t=(n,s,r)=>{let a=0;for(let o=0;o<e;o++){let l=i[o],c=(n-l.x)/l.sx,h=(s-l.y)/l.sz;if(Math.abs(c)>.6||Math.abs(h)>.42)continue;let u=dS(r?js.b:js.h,c,h);if(!(u<=0)){if(l.n||l.melt){let f=fS(l.B,l.n,l.melt,c,h);u=f>qd?0:Math.min(u,js.top*(1-f))}a=Math.max(a,u*l.sy+l.z)}}return a};return{set(n){if(e=0,!!js){for(let s of n)if(s.m==="ridge"){let r=i[e]||(i[e]={B:Array.from({length:qa},()=>new at)});e++,r.x=s.x,r.y=s.y,r.z=s.z||0,r.sx=s.sc[0],r.sy=s.sc[1],r.sz=s.sc[2],r.melt=s.melt||0,r.n=s.bites?Math.min(qa,s.bites.length):0;for(let a=0;a<r.n;a++){let o=s.bites[a];r.B[a].set(o[0]/r.sx,o[1]/r.sz,o[2]/Math.abs(r.sx),o[3])}}}},at:(n,s)=>e?t(n,s,!1):0,soft:(n,s)=>e?t(n,s,!0):0,get any(){return e>0}}}var qt={mask:{value:null},lamp:{value:new E(-200,650,300)},board:{value:new Ie(400,800)},k:{value:.7}},Xd=`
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
`,jd=`
{ vec4 lw = vec4(transformed, 1.0);
#ifdef USE_BATCHING
  lw = batchingMatrix * lw;
#endif
#ifdef USE_INSTANCING
  lw = instanceMatrix * lw;
#endif
  vLfW = (modelMatrix * lw).xyz; }`,Wg=new WeakSet;function su(i){if(!i||!i.isMeshStandardMaterial||Wg.has(i))return i;Wg.add(i);let e=i.onBeforeCompile,t=i.customProgramCacheKey();return i.onBeforeCompile=(n,s)=>{e.call(i,n,s),Object.assign(n.uniforms,{uLfMask:qt.mask,uLfLamp:qt.lamp,uLfBoard:qt.board,uLfK:qt.k}),n.vertexShader=`varying vec3 vLfW;
`+n.vertexShader.replace("#include <worldpos_vertex>","#include <worldpos_vertex>"+jd),n.fragmentShader=Xd+n.fragmentShader.replace("#include <opaque_fragment>",`{
  vec3 lv = normalize((viewMatrix * vec4(uLfLamp - vLfW, 0.0)).xyz);   // the faces turned toward the window catch most of it
  outgoingLight *= 1.0 + uLfK * lfPatch(vLfW) * (0.3 + 0.7 * max(dot(normal, lv), 0.0)) * vec3(1.0, 0.9, 0.76);
}
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>t+"|sunlit",i}var qg=i=>i.traverse(e=>{e.isMesh&&[].concat(e.material).forEach(su)}),Kd=1.3;ft.tonemapping_fragment.includes("lf_l")||(ft.tonemapping_fragment+=`
{ float lf_l = dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722)); gl_FragColor.rgb = max(vec3(0.0), mix(vec3(lf_l), gl_FragColor.rgb, ${Kd.toFixed(2)})); }`);var Xa={hemi:{sky:15923199,ground:9076856,k:.72},sun:{col:16774890,k:2.3},env:.85,exposure:1.1},pS=new E,mS=new E,gS=new E;function ru(i,e){let t=e.deg*Math.PI/180,n=Math.sin(t),s=Math.cos(t),r=e.eye,a=i.matrixWorld.makeBasis(pS.set(1,0,0),mS.set(0,n,-s),gS.set(0,s,n)).setPosition(r.x,r.z,r.y);i.matrixWorldInverse.copy(a).invert();let o=Math.hypot(r.x-e.W/2,r.y-e.H/2,r.z),l=o*.2,c=o*3,h=e.F;i.projectionMatrix.makePerspective(-l*e.cx/h,l*(e.cw-e.cx)/h,l*e.cy/h,l*(e.cy-e.ch)/h,l,c),i.projectionMatrixInverse.copy(i.projectionMatrix).invert()}var Xg=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var b=new Uint8Array(m.length),_=0;_<m.length;++_){var v=m.charCodeAt(_);b[_]=v>96?v-97:v>64?v-39:v+4}for(var w=0,_=0;_<m.length;++_)b[w++]=b[_]<60?n[b[_]]:(b[_]-60)*64+b[++_];return b.buffer.slice(0,w)}function l(m,b,_,v,w,S,y){var M=m.exports.sbrk,N=v+3&-4,A=M(N*w),I=M(S.length),O=new Uint8Array(m.exports.memory.buffer);O.set(S,I);var L=b(A,v,w,I,S.length);if(L==0&&y&&y(A,N,w),_.set(O.subarray(A,A+v*w)),M(A-M(0)),L!=0)throw new Error("Malformed buffer data: "+L)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function d(m){var b={object:new Worker(m),pending:0,requests:{}};return b.object.onmessage=function(_){var v=_.data;b.pending-=v.count,b.requests[v.id][v.action](v.value),delete b.requests[v.id]},b}function p(m){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),_=new Blob([b],{type:"text/javascript"}),v=URL.createObjectURL(_),w=u.length;w<m;++w)u[w]=d(v);for(var w=m;w<u.length;++w)u[w].object.postMessage({});u.length=m,URL.revokeObjectURL(v)}function x(m,b,_,v,w){for(var S=u[0],y=1;y<u.length;++y)u[y].pending<S.pending&&(S=u[y]);return new Promise(function(M,N){var A=new Uint8Array(_),I=++f;S.pending+=m,S.requests[I]={resolve:M,reject:N},S.object.postMessage({id:I,count:m,size:b,source:A,mode:v,filter:w},[A.buffer])})}function g(m){var b=m.data;self.ready.then(function(_){if(!b.id)return self.close();try{var v=new Uint8Array(b.count*b.size);l(_,_.exports[b.mode],v,b.count,b.size,b.source,_.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:v},[v.buffer])}catch(w){self.postMessage({id:b.id,count:b.count,action:"reject",value:w})}})}return{ready:a,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,b,_,v,w){l(r,r.exports.meshopt_decodeVertexBuffer,m,b,_,v,r.exports[c[w]])},decodeIndexBuffer:function(m,b,_,v){l(r,r.exports.meshopt_decodeIndexBuffer,m,b,_,v)},decodeIndexSequence:function(m,b,_,v){l(r,r.exports.meshopt_decodeIndexSequence,m,b,_,v)},decodeGltfBuffer:function(m,b,_,v,w,S){l(r,r.exports[h[w]],m,b,_,v,r.exports[c[S]])},decodeGltfBufferAsync:function(m,b,_,v,w){return u.length>0?x(m,b,_,h[v],c[w]):a.then(function(){var S=new Uint8Array(m*b);return l(r,r.exports[h[v]],S,m,b,_,r.exports[c[w]]),S})}}})();var Yd=Math.PI/180;function xS(i){let e=atob(String(i).replace(/^data:[^,]*,/,"")),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t.buffer}var au=null;function bS(){return au||(au=new Ai,au.setMeshoptDecoder(Xg)),au}var Ss=class extends Error{};function vS(i,e=[]){let t=new Set,n=new Map,s=0,r=0,a=0,o=!1,l=0;return i.traverse(c=>{if(c.isBone&&l++,!c.isMesh)return;a++,c.isSkinnedMesh&&(o=!0);let h=c.geometry,u=h.index?h.index.count:h.attributes.position?h.attributes.position.count:0;s+=Math.floor(u/3),r+=h.attributes.position?h.attributes.position.count:0;for(let f of[].concat(c.material))if(f){t.add(f);for(let d of["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap"]){let p=f[d],x=p&&p.image;x&&!n.has(p)&&n.set(p,[x.width||0,x.height||0])}}}),{tris:s,verts:r,meshes:a,materials:t.size,textures:[...n.values()],skinned:o,bones:l,clips:e.map(c=>c.name)}}function Jd(i){i.updateMatrixWorld(!0);let e=new pn,t=new pn;return i.traverse(n=>{!n.isMesh||!n.geometry.attributes.position||(n.geometry.boundingBox||n.geometry.computeBoundingBox(),t.copy(n.geometry.boundingBox).applyMatrix4(n.matrixWorld),e.union(t))}),e}var yS=["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap","bumpMap","lightMap","displacementMap","clearcoatMap","clearcoatNormalMap","clearcoatRoughnessMap","transmissionMap","thicknessMap","sheenColorMap","sheenRoughnessMap","specularIntensityMap","specularColorMap","iridescenceMap","iridescenceThicknessMap","anisotropyMap","envMap"],Wi=i=>i==null?"":Math.round(i*20)/20;function _S(i){return!i||!i.isMeshStandardMaterial||yS.some(e=>i[e])||i.userData.lfOwn?null:[i.type,Wi(i.roughness),Wi(i.metalness),i.emissive?i.emissive.getHexString():"",Wi(i.emissiveIntensity),i.transparent?Wi(i.opacity):1,i.side,i.alphaTest,i.depthWrite,i.flatShading,Wi(i.transmission),Wi(i.clearcoat),Wi(i.iridescence),Wi(i.sheen),Wi(i.ior),Wi(i.thickness)].join("|")}function MS(i,e,t,n,s){let r=i.index,a=new dt;for(let o of["position","normal","uv","color"]){let l=i.attributes[o];if(!l)continue;let c=o==="color"?3:l.itemSize,h=new Float32Array(t*c);for(let u=0;u<t;u++){let f=u%3,d=e+u+(s?f===1?1:f===2?-1:0:0),p=r?r.getX(d):d;h[u*c]=l.getX(p),c>1&&(h[u*c+1]=l.getY(p)),c>2&&(h[u*c+2]=l.getZ(p))}a.setAttribute(o,new je(h,c))}return a.applyMatrix4(n),a}function $d(i,e={}){i.updateMatrixWorld(!0);let t=new Je().copy(i.matrixWorld).invert(),n=new Set(e.moving||[]),s=h=>{for(let u=h;u&&u!==i;u=u.parent)if(n.has(u.name)||n.has(u.uuid))return!0;return!1},r=[];i.traverse(h=>{h.isMesh&&!h.isSkinnedMesh&&!h.isInstancedMesh&&!h.morphTargetInfluences&&h.geometry&&h.geometry.attributes.position&&!(e.skip&&e.skip(h))&&!s(h)&&r.push(h)});let a=new Map,o=0;for(let h of r){let u=h.geometry,f=[].concat(h.material),d=new Je().multiplyMatrices(t,h.matrixWorld),p=d.determinant()<0,x=Array.isArray(h.material)&&u.groups.length?u.groups:[{start:0,count:u.index?u.index.count:u.attributes.position.count,materialIndex:0}];o+=x.length;for(let g of x){let m=f[g.materialIndex];if(!m)continue;let b=e.colors?_S(m):null,_=(b?"c:"+b:"m:"+m.uuid)+"|"+h.castShadow+"|"+h.receiveShadow+"|"+h.renderOrder+"|"+h.visible;a.has(_)||a.set(_,{pieces:[],mats:new Set,src:new Set,colors:!!b,mesh:h,m});let v=a.get(_);v.pieces.push({x:h,gr:g,M:d,flip:p,m}),v.mats.add(m),v.src.add(h)}}let l=0,c=new Set;for(let h of a.values()){if(h.pieces.length===1&&!Array.isArray(h.pieces[0].x.material)&&h.mats.size===1){l++;continue}let u=h.pieces.map(g=>{let m=MS(g.x.geometry,Math.min(g.gr.start,1/0),Math.min(g.gr.count,(g.x.geometry.index?g.x.geometry.index.count:g.x.geometry.attributes.position.count)-g.gr.start),g.M,g.flip),b=m.attributes.position.count;if(m.attributes.normal||m.computeVertexNormals(),m.attributes.uv||m.setAttribute("uv",new je(new Float32Array(b*2),2)),h.colors){let _=m.attributes.color?m.attributes.color.array:new Float32Array(b*3).fill(1),v=g.m.color;for(let w=0;w<b;w++)_[w*3]*=v.r,_[w*3+1]*=v.g,_[w*3+2]*=v.b;m.setAttribute("color",new je(_,3))}else m.attributes.color&&!h.m.vertexColors&&m.deleteAttribute("color");return m}),f=new Set(u.flatMap(g=>Object.keys(g.attributes)));for(let g of u)for(let m of f)g.attributes[m]||g.setAttribute(m,new je(new Float32Array(g.attributes.position.count*(m==="uv"?2:3)).fill(m==="color"?1:0),m==="uv"?2:3));let d=bg(u,!1);for(let g of u)g.dispose();if(!d){l+=h.pieces.length;continue}let p=h.m;h.colors&&(p=h.m.clone(),p.color.setRGB(1,1,1),p.vertexColors=!0,p.name="merged:"+[...h.mats].map(g=>g.name).filter(Boolean).slice(0,4).join("+"),e.keep&&e.keep(p));let x=new fe(d,p);x.castShadow=h.mesh.castShadow,x.receiveShadow=h.mesh.receiveShadow,x.renderOrder=h.mesh.renderOrder,x.visible=h.mesh.visible,x.name="merged:"+(h.mesh.name||"mesh"),i.add(x),e.keep&&e.keep(d);for(let g of h.src)c.add(g);l++}for(let h of c){let u=h.parent;if(u){for(let f of[...h.children])u.attach(f);u.remove(h),e.drop&&e.drop(h)}}return{before:o,after:l}}function wS(i,e={}){let t=new tt;t.name="asset:"+(e.id||"?");let n=new tt;n.add(i),t.add(n);let s=e.rotate||[0,0,0];n.quaternion.setFromEuler(new un(s[0]*Yd,s[1]*Yd,s[2]*Yd,"XYZ"));let r=Jd(t);if(r.isEmpty()||![r.min.x,r.min.y,r.min.z,r.max.x,r.max.y,r.max.z].every(isFinite))throw new Ss(`${e.id||"model"}: has no geometry to measure (empty, or its points are not numbers)`);let a=r.getSize(new E),o=e.fit||{axis:"max",size:40},l={height:a.y,width:a.x,depth:a.z,max:Math.max(a.x,a.y,a.z)}[o.axis]||Math.max(a.x,a.y,a.z);if(!(l>1e-6))throw new Ss(`${e.id||"model"}: is flat along ${o.axis}: it can't be scaled to a ${o.axis} of ${o.size}`);let c=(o.size||40)/l;n.scale.setScalar(c),r=Jd(t);let h=r.getCenter(new E),u=e.pivot||"bottom-center",f=u==="origin"?new E:new E(h.x,u==="center"?h.y:r.min.y,h.z);e.ground!==!1&&u!=="center"&&(f.y=r.min.y),n.position.sub(f);let d=e.offset||[0,0,0];n.position.add(new E(d[0],d[1],d[2])),r=Jd(t);let p=r.getSize(new E);return{hold:t,size:[p.x,p.y,p.z],scale:c,native:[a.x,a.y,a.z]}}function SS(i,e){let t=i&&i.image,n=t&&(t.width||0),s=t&&(t.height||0);if(!t||Math.max(n,s)<=e||typeof document>"u")return i;let r=e/Math.max(n,s),a=document.createElement("canvas");a.width=Math.max(1,Math.round(n*r)),a.height=Math.max(1,Math.round(s*r)),a.getContext("2d").drawImage(t,0,0,a.width,a.height);let o=new rn(a);return o.colorSpace=i.colorSpace,o.flipY=i.flipY,o.wrapS=i.wrapS,o.wrapT=i.wrapT,o.channel=i.channel,o.offset.copy(i.offset),o.repeat.copy(i.repeat),o.rotation=i.rotation,o.center.copy(i.center),o}function AS(i,e={}){let t=e.tex||1024,n=new Set;i.traverse(s=>{if(s.isMesh){s.castShadow=e.shadows!==!1,s.receiveShadow=!0,s.isSkinnedMesh&&(s.frustumCulled=!1);for(let r of[].concat(s.material))if(!(!r||n.has(r))){n.add(r);for(let a of["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap"])r[a]&&(r[a]=SS(r[a],t));r.map&&(r.map.colorSpace=We),r.emissiveMap&&(r.emissiveMap.colorSpace=We),e.lit&&e.lit(r)}}})}async function jg(i,e,t={}){let n=typeof e=="string"?xS(e):e instanceof ArrayBuffer?e:e&&e.buffer?e.buffer.slice(e.byteOffset,e.byteOffset+e.byteLength):null;if(!n||n.byteLength<20)throw new Ss(`${i.id||"model"}: no model data`);let s=new Uint8Array(n,0,4);if(!(s[0]===103&&s[1]===108&&s[2]===84&&s[3]===70)&&s[0]!==123)throw new Ss(`${i.id||"model"}: not a GLB or glTF file (it starts ${[...s].map(h=>h.toString(16).padStart(2,"0")).join(" ")})`);let a;try{a=await bS().parseAsync(n,t.path||"")}catch(h){throw new Ss(`${i.id||"model"}: could not be read as glTF: ${h&&h.message||h}`)}let o=a.scene||a.scenes&&a.scenes[0];if(!o)throw new Ss(`${i.id||"model"}: the file has no scene`);let l=vS(o,a.animations||[]);if(!l.meshes)throw new Ss(`${i.id||"model"}: has no meshes`);if(t.merge!==!1&&!l.skinned){let h=new Set((a.animations||[]).flatMap(u=>u.tracks.map(f=>f.name.split(".")[0])));i.anim&&i.anim.node&&o.traverse(u=>{(u.name===i.anim.node||u.name&&u.name.split(".")[0]===i.anim.node)&&h.add(u.name)}),l.drawsMerged=$d(o,{colors:!0,moving:[...h]})}AS(o,t);let c=wS(o,i);return{meta:i,root:c.hold,size:c.size,scale:c.scale,stats:l,clips:a.animations||[]}}function Kg(i,e={}){let t=i.stats.skinned,n=t?za(i.root):i.root.clone(!0);n.userData.asset=i.meta.id;let s=i.meta.anim,r={obj:n,tick:null,mixer:null};if(!s||e.anim===!1)return r;if(s.clip){let a=i.clips.find(o=>o.name===s.clip);if(a){let o=new cl(n),l=o.clipAction(a);l.setLoop(s.loop===!1?Bh:zh,1/0),l.timeScale=s.speed||1,l.play(),r.mixer=o,r.tick=(c,h)=>o.update(h)}}else if(s.type){let a=n;s.node&&n.traverse(d=>{(d.name===s.node||d.name&&d.name.split(".")[0]===s.node)&&(a=a===n?d:a)});let o=s.axis||"y",l=s.speed==null?1:s.speed,c=s.amp==null?2:s.amp,h=a.position.clone(),u=a.rotation.clone(),f=[];a.traverse(d=>{if(d.isMesh)for(let p of[].concat(d.material))p&&p.emissive&&f.push([p,p.emissiveIntensity])}),s.type==="spin"?r.tick=d=>{a.rotation[o]=u[o]+d*l}:s.type==="bob"?r.tick=d=>{a.position[o]=h[o]+Math.sin(d*l*2*Math.PI)*c}:s.type==="pulse"?r.tick=d=>{let p=.55+.45*Math.sin(d*l*2*Math.PI);for(let[x,g]of f)x.emissiveIntensity=g*p}:s.type==="blink"&&(r.tick=d=>{let p=d*l%1<.5;for(let[x,g]of f)x.emissiveIntensity=p?g:g*.08})}return r}var Ks=new Map,TS=3;function Yg(i){if(!i||typeof Image>"u")return Promise.resolve(null);let e=i.src||i.id+"|"+String(i.img).length+String(i.img).slice(-40),t=Ks.get(e);if(t)return Ks.delete(e),Ks.set(e,t),t;t=(i.img?Promise.resolve(i.img):new Promise((n,s)=>{let r=document.createElement("script");r.src=i.src,r.async=!0,r.onload=()=>{let a=window.LFFloorPics||{},o=a[i.id];delete a[i.id],r.remove(),o?n(o):s(new Error(i.src+" has no picture"))},r.onerror=()=>{r.remove(),s(new Error("could not load "+i.src))},document.head.appendChild(r)})).then(n=>new Promise((s,r)=>{let a=new Image;a.onload=()=>s(a),a.onerror=()=>r(new Error(i.id+": not a picture")),a.src=n})).catch(n=>(console.warn("[arena] floor:",String(n&&n.message||n)),Ks.delete(e),null)),Ks.set(e,t);for(let n of Ks.keys()){if(Ks.size<=TS)break;Ks.delete(n)}return t}var Jg=new Map,Zd=new Map;function Qd(i){return Zd.has(i)||Zd.set(i,new Promise(e=>{if(typeof Image>"u")return e(null);let t=new Image;t.onload=()=>{Jg.set(i,t),e(t)},t.onerror=()=>e(null),t.src=i})),Zd.get(i)}function ep(i){if(typeof Image>"u")return null;let e=Jg.get(i),t=new rn(e||document.createElement("canvas"));return t.colorSpace=We,e||Qd(i).then(n=>{n&&(t.image=n,t.needsUpdate=!0)}),t}var ja=Math.PI/180,tp={blending:mn,blendEquation:Yt,blendSrc:Ut,blendDst:Ut,blendSrcAlpha:Er,blendDstAlpha:Ut},Wn=i=>new Oe().setStyle(i||"#ffffff",We),Ka=i=>{let e=Wn(i);return[e.r,e.g,e.b]};function ap(i){let e=i>>>0||1;return()=>(e=e*16807%2147483647)/2147483647}var cu=i=>{let e=2166136261;for(let t=0;t<i.length;t++)e=Math.imul(e^i.charCodeAt(t),16777619);return e>>>0},Xi=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,t};function ii(i,e,t){let n=Wn(i),s=Wn(e);return"#"+n.lerp(s,t).getHexString(We)}var np=new Map;function Zs(i,e,t={}){if(np.has(i))return np.get(i);let n=e(),s=new rn(n);return s.colorSpace=t.data?Jt:We,s.wrapS=s.wrapT=t.clamp?on:Sn,s.minFilter=t.clamp?xt:dn,s.magFilter=xt,s.generateMipmaps=!t.clamp,s.anisotropy=8,np.set(i,s),s}function ES(i,e,t,n){let s=i.getImageData(0,0,e,e),r=s.data,a=ap(n);for(let o=0;o<r.length;o+=4){let l=(a()-.5)*255*t;r[o]+=l,r[o+1]+=l,r[o+2]+=l}i.putImageData(s,0,0)}function Qs(i,e,t,n,s){let r=e/t.rep,a=n==="h",o=ap(s),l=(d,p)=>a?`rgb(${p*255|0},${p*255|0},${p*255|0})`:d;i.fillStyle=l(t.base,.8),i.fillRect(0,0,e,e);let c=(d,p,x,g)=>{i.fillStyle=l(t.seam,.25);for(let m=0;m<=t.rep+.01;m+=d)i.fillRect(m*r-p*r/2,0,p*r,e),i.fillRect(0,m*r-p*r/2,e,p*r);if(!a&&g){i.fillStyle="rgba(255,255,255,.55)";for(let m=0;m<=t.rep+.01;m+=d)i.fillRect(m*r+p*r/2,0,.5*r,e),i.fillRect(0,m*r+p*r/2,e,.5*r)}},h=(d,p)=>{for(let x=0;x<=t.rep+.01;x+=d)for(let g=0;g<=t.rep+.01;g+=d)i.fillStyle=l(t.bolt||t.seam,.55),i.beginPath(),i.arc(x*r,g*r,p*r,0,7),i.fill(),i.fillStyle=l("#f4f6f8",.95),i.beginPath(),i.arc(x*r-.3*r,g*r-.3*r,p*.45*r,0,7),i.fill()},u=(d,p,x,g,m)=>{let b=t.rep/d,_=[];for(let v=0;v<d;v++)for(let w=0;w<d;w++){let S=7+(o()*3|0),y=[];for(let M=0;M<S;M++)y.push(b*x*(.8+o()*.28));_.push({cx:(w+.5+(o()-.5)*p)*b,cy:(v+.5+(o()-.5)*p)*b,k:S,rr:y,a0:o()*6.3,v:o()})}for(let v of _)for(let w of[-t.rep,0,t.rep])for(let S of[-t.rep,0,t.rep]){let y=v.cx+w,M=v.cy+S;if(!(y<-b||y>t.rep+b||M<-b||M>t.rep+b)){i.beginPath();for(let N=0;N<v.k;N++){let A=v.a0+N/v.k*Math.PI*2;i.lineTo((y+Math.cos(A)*v.rr[N])*r,(M+Math.sin(A)*v.rr[N])*r)}i.closePath(),i.fillStyle=g(v),i.fill(),m&&(i.strokeStyle=m,i.lineWidth=1.3*r,i.stroke())}}},f=n==="e";if(t.gen==="rock")i.fillStyle=f?"#fff":l(t.joint,.2),i.fillRect(0,0,e,e),u(5,.7,.56,d=>f?"#000":l(ii(t.base,t.tint,d.v),.78+d.v*.18));else if(t.gen==="lava"){if(f?(i.fillStyle="#9a9a9a",i.fillRect(0,0,e,e)):(i.fillStyle=l(t.joint,.15),i.fillRect(0,0,e,e)),!a)for(let d=0;d<90;d++){let p=o()*e,x=o()*e,g=(3+o()*9)*r,m=i.createRadialGradient(p,x,0,p,x,g);m.addColorStop(0,f?"rgba(255,255,255,.9)":t.seam),m.addColorStop(1,f?"rgba(255,255,255,0)":"rgba(255,192,77,0)"),i.fillStyle=m,i.fillRect(p-g,x-g,g*2,g*2)}u(4,.6,.47,d=>f?"#000":l(ii(t.base,t.tint,d.v),.85),f?"rgba(90,90,90,.9)":a?null:"rgba(255,110,30,.45)")}else if(t.gen==="concrete"){let d=t.rep/2;for(let p=0;p<2;p++)for(let x=0;x<2;x++)i.fillStyle=l(ii(t.base,t.tint,o()),.8+o()*.04),i.fillRect(p*d*r,x*d*r,d*r,d*r);if(!a)for(let p=0;p<6;p++){let x=o()*e,g=o()*e,m=(8+o()*22)*r,b=i.createRadialGradient(x,g,0,x,g,m);b.addColorStop(0,`rgba(60,58,52,${.05+o()*.06})`),b.addColorStop(1,"rgba(60,58,52,0)"),i.fillStyle=b,i.fillRect(x-m,g-m,m*2,m*2)}i.fillStyle=l(t.joint,.4),i.fillRect(d*r-.5*r,0,r,e),i.fillRect(0,d*r-.5*r,e,r),c(t.rep,1.4,t.seam,!1)}else if(t.gen==="marble"){let d=t.rep/2;for(let p=0;p<2;p++)for(let x=0;x<2;x++)i.fillStyle=l(ii(t.base,t.tint,o()),.86),i.fillRect(p*d*r,x*d*r,d*r,d*r);if(!a)for(let p=0;p<9;p++){let x=o()*t.rep,g=o()*t.rep,m=o()*6.3,b=30+o()*60,_=x+Math.cos(m)*b,v=g+Math.sin(m)*b,w=[x+(o()-.5)*30,g+(o()-.5)*30],S=.25+o()*.7;for(let y of[-t.rep,0,t.rep])for(let M of[-t.rep,0,t.rep])i.strokeStyle=t.vein||t.seam,i.globalAlpha=.12+o()*.2,i.lineWidth=S*r,i.beginPath(),i.moveTo((x+y)*r,(g+M)*r),i.quadraticCurveTo((w[0]+y)*r,(w[1]+M)*r,(_+y)*r,(v+M)*r),i.stroke();i.globalAlpha=1}i.fillStyle=l(t.joint,.5),i.fillRect(d*r-.3*r,0,.6*r,e),i.fillRect(0,d*r-.3*r,e,.6*r),c(t.rep,.8,t.seam,!1)}else if(t.gen==="parquet"){let x=Math.round(t.rep/10);for(let g=0;g<x;g++){let m=(o()*4|0)*10;for(let b=-40;b<t.rep+40;b+=40){let _=b+m,v=o();for(let w of[0,_+40>t.rep?-t.rep:0]){if(w===0&&_>=t.rep)continue;let S=(_+w)*r,y=g*10*r,M=40*r,N=10*r;if(i.fillStyle=l(ii(t.base,t.tint,v),.8+v*.06),i.fillRect(S,y,M,N),!a)for(let A=0;A<4;A++)i.fillStyle=`rgba(40,22,10,${.06+o()*.08})`,i.fillRect(S,y+(1+o()*8)*r,M,(.3+o()*.5)*r);i.fillStyle=l(t.joint,.3),i.fillRect(S-.35*r,y,.7*r,N)}}i.fillStyle=l(t.joint,.3),i.fillRect(0,g*10*r-.35*r,e,.7*r)}}else if(t.gen==="wainscot"){let d=e*.6;if(i.fillStyle=l(t.base,.7),i.fillRect(0,0,e,d),!a){i.fillStyle="rgba(255,225,170,.09)";for(let x=0,g=7*r;g<d;x++,g+=14*r)for(let m=0;m<e;m+=16*r){let b=m+(x%2?8*r:0),_=3.2*r;i.beginPath(),i.moveTo(b,g-_*1.4),i.lineTo(b+_,g),i.lineTo(b,g+_*1.4),i.lineTo(b-_,g),i.closePath(),i.fill()}}i.fillStyle=l(t.tint,.85),i.fillRect(0,d,e,e-d);let p=e/2;for(let x=0;x<2;x++)i.strokeStyle=l(t.seam,.4),i.lineWidth=2.2*r,i.strokeRect(x*p+p*.1,d+(e-d)*.16,p*.8,(e-d)*.58);i.fillStyle=l(t.trim||"#d4ac5c",1),i.fillRect(0,d-2.2*r,e,3.2*r),i.fillStyle=l(t.seam,.3),i.fillRect(0,e-6*r,e,6*r)}else if(t.gen==="tiles"){let d=t.rep/2;for(let p=0;p<2;p++)for(let x=0;x<2;x++)i.fillStyle=l(ii(t.base,t.tint,o()*.8),.82+o()*.04),i.fillRect(p*d*r,x*d*r,d*r,d*r);if(!a)for(let p=0;p<14;p++){i.strokeStyle=`rgba(90,100,115,${.03+o()*.05})`,i.lineWidth=(.3+o()*.6)*r,i.beginPath();let x=o()*e,g=o()*e,m=o()*6.3,b=(4+o()*18)*r;i.moveTo(x,g),i.lineTo(x+Math.cos(m)*b,g+Math.sin(m)*b),i.stroke()}i.fillStyle=l(t.joint,.55),i.fillRect(d*r-.4*r,0,.8*r,e),i.fillRect(0,d*r-.4*r,e,.8*r),c(t.rep,1.6,t.seam,!0),h(t.rep,2.5)}else if(t.gen==="tread"){for(let p=0;p<t.rep;p+=10)for(let x=0;x<t.rep;x+=10){let g=(x+p)/10%2?.6:-.6;i.save(),i.translate((x+10/2)*r,(p+10/2)*r),i.rotate(g),i.fillStyle=l(t.joint,.45),i.beginPath(),i.ellipse(.5*r,.6*r,4.2*r,1.1*r,0,0,7),i.fill(),i.fillStyle=l(ii(t.base,"#ffffff",.35),1),i.beginPath(),i.ellipse(0,0,4.2*r,1.1*r,0,0,7),i.fill(),i.restore()}c(t.rep,1.8,t.seam,!0),h(t.rep/2,1.8)}else if(t.gen==="hex"){let x=t.rep/7,g=t.rep/4,m=g/3,b=(_,v)=>{i.beginPath();for(let w=0;w<6;w++){let S=Math.PI/6+w*Math.PI/3;i.lineTo((_+Math.cos(S)*m*.94*(x/(Math.sqrt(3)*m)))*r,(v+Math.sin(S)*m*.94)*r)}i.closePath()};i.fillStyle=l(t.joint,.35),i.fillRect(0,0,e,e);for(let _=-1;_<=8;_++)for(let v=-1;v<=7;v++){let w=v*x+(_%2?x/2:0),S=_*g/2*1;b(w,S),i.fillStyle=l(ii(t.base,t.tint,o()*.9),.85),i.fill()}}else if(t.gen==="panels"){for(let d=0;d<3;d++){let p=o()*(t.rep-30),x=o()*(t.rep-20);i.strokeStyle=l(t.joint,.55),i.lineWidth=.8*r,i.strokeRect(p*r,x*r,(14+o()*16)*r,(10+o()*10)*r)}i.fillStyle=l(ii(t.base,t.tint,.5),.8),i.fillRect(t.rep/2*r,0,t.rep/2*r,t.rep/2*r),i.fillRect(0,t.rep/2*r,t.rep/2*r,t.rep/2*r),i.fillStyle=l(t.joint,.5),i.fillRect(t.rep/2*r-.4*r,0,.8*r,e),i.fillRect(0,t.rep/2*r-.4*r,e,.8*r),c(t.rep,1.8,t.seam,!0)}else if(t.gen==="wall"){i.fillStyle=l(t.seam,.3);for(let d=0;d<=t.rep;d+=t.rep/2)i.fillRect(d*r-.7*r,0,1.4*r,e);i.fillRect(0,e*.62,e,1.2*r)}n==="col"&&t.grain&&ES(i,e,t.grain,s+7)}function RS(i,e=2.2){let t=i.width,n=i.getContext("2d"),s=n.getImageData(0,0,t,t).data,r=n.createImageData(t,t),a=r.data,o=(c,h)=>s[((h+t)%t*t+(c+t)%t)*4]/255;for(let c=0;c<t;c++)for(let h=0;h<t;h++){let u=o(h+1,c-1)+2*o(h+1,c)+o(h+1,c+1)-(o(h-1,c-1)+2*o(h-1,c)+o(h-1,c+1)),f=o(h-1,c+1)+2*o(h,c+1)+o(h+1,c+1)-(o(h-1,c-1)+2*o(h,c-1)+o(h+1,c-1)),d=-u*e,p=f*e,x=1,g=Math.hypot(d,p,x);d/=g,p/=g,x/=g;let m=(c*t+h)*4;a[m]=(d*.5+.5)*255,a[m+1]=(p*.5+.5)*255,a[m+2]=(x*.5+.5)*255,a[m+3]=255}let l=Xi(t,t);return l.getContext("2d").putImageData(r,0,0),l}function Zg(i,e){let t=i.tex,n=e.tex,s="floor|"+JSON.stringify(t)+"|"+n,r=cu(s),a=Zs(s,()=>{let c=Xi(n,n);return Qs(c.getContext("2d"),n,t,"col",r),c}),o=e.normals?Zs(s+"|n",()=>{let c=Math.min(512,n),h=Xi(c,c);return Qs(h.getContext("2d"),c,t,"h",r),RS(h)},{data:!0}):null,l=i.glow?Zs(s+"|e",()=>{let c=Math.min(512,n),h=Xi(c,c);return Qs(h.getContext("2d"),c,t,"e",r),h}):null;return{map:a,normal:o,glow:l}}function CS(i){return i?Zs("mask|"+i,()=>{let n=Xi(128,256),s=n.getContext("2d");s.fillStyle="#000",s.fillRect(0,0,128,256),s.filter="blur(2.5px)",s.fillStyle="#fff";for(let[r,a]of[[.04,.36],[.53,.3]])for(let o=0;o<3;o++)for(let l=0;l<2;l++){let h=a/3,u=.02+l*(.21+.035),f=r+o*h,d=.42;s.beginPath(),s.moveTo((u+(f-r)*d)*128,f*256),s.lineTo((u+.21+(f-r)*d)*128,f*256),s.lineTo((u+.21+(f+h*.86-r)*d)*128,(f+h*.86)*256),s.lineTo((u+(f+h*.86-r)*d)*128,(f+h*.86)*256),s.closePath(),s.fill()}return n},{data:!0,clamp:!0}):null}function PS(i,e,t){let s=Xi(512,512),r=s.getContext("2d"),a=ap(t);r.fillStyle=e,r.strokeStyle=e,r.lineCap="round",r.lineJoin="round",r.shadowColor=e,r.shadowBlur=10;let o=(l,c,h)=>{for(let u=0;u<h;u++){let f=l+(a()-.5)*120,d=20+a()*70;r.lineWidth=5+a()*6,r.beginPath(),r.moveTo(f,c),r.lineTo(f,c+d),r.stroke(),r.beginPath(),r.arc(f,c+d,r.lineWidth*.7,0,7),r.fill()}};if(i==="splat"){r.beginPath();for(let l=0;l<=26;l++){let c=l/26*Math.PI*2,h=95+(l%2?40:0)*a()+a()*30;r.lineTo(256+Math.cos(c)*h,256+Math.sin(c)*h)}r.closePath(),r.fill();for(let l=0;l<22;l++){let c=a()*6.3,h=150+a()*90,u=4+a()*16;r.beginPath(),r.arc(256+Math.cos(c)*h,256+Math.sin(c)*h,u,0,7),r.fill()}for(let l=0;l<6;l++){let c=a()*6.3;r.lineWidth=8+a()*10,r.beginPath(),r.moveTo(256+Math.cos(c)*110,256+Math.sin(c)*110),r.lineTo(256+Math.cos(c)*(170+a()*60),256+Math.sin(c)*(170+a()*60)),r.stroke()}}else if(i==="crown")r.lineWidth=26,r.beginPath(),r.moveTo(90,330),r.lineTo(70,150),r.lineTo(180,240),r.lineTo(256,110),r.lineTo(332,240),r.lineTo(442,150),r.lineTo(422,330),r.closePath(),r.stroke(),r.lineWidth=22,r.beginPath(),r.moveTo(100,380),r.lineTo(412,380),r.stroke(),o(256,392,4);else if(i==="slashes"){for(let l=0;l<3;l++)r.lineWidth=l===2?22:42,r.beginPath(),r.moveTo(60+l*70,440),r.lineTo(300+l*70,90),r.stroke();o(160,440,3)}else if(i==="arrow")r.beginPath(),r.moveTo(256,50),r.lineTo(440,250),r.lineTo(330,250),r.lineTo(330,460),r.lineTo(182,460),r.lineTo(182,250),r.lineTo(72,250),r.closePath(),r.fill();else if(i==="hazard")r.shadowBlur=0,r.fillStyle="#141a24",r.beginPath(),r.moveTo(256,30),r.lineTo(490,450),r.lineTo(22,450),r.closePath(),r.fill(),r.fillStyle=e,r.beginPath(),r.moveTo(256,92),r.lineTo(436,418),r.lineTo(76,418),r.closePath(),r.fill(),r.fillStyle="#141a24",r.fillRect(236,180,40,150),r.beginPath(),r.arc(256,372,24,0,7),r.fill();else if(i==="trefoil"){r.shadowBlur=0,r.fillStyle="#141a24",r.beginPath(),r.arc(256,256,240,0,7),r.fill(),r.fillStyle=e,r.beginPath(),r.arc(256,256,220,0,7),r.fill(),r.fillStyle="#141a24",r.beginPath(),r.arc(256,256,34,0,7),r.fill();for(let l=0;l<3;l++){let c=-Math.PI/2+l*Math.PI*2/3;r.beginPath(),r.moveTo(256+Math.cos(c-.52)*60,256+Math.sin(c-.52)*60),r.arc(256,256,190,c-.52,c+.52),r.arc(256,256,60,c+.52,c-.52,!0),r.fill()}}r.globalCompositeOperation="destination-out",r.shadowBlur=0;for(let l=0;l<900;l++)r.fillStyle=`rgba(0,0,0,${.15+a()*.5})`,r.fillRect(a()*512,a()*512,1+a()*3,1+a()*3);return s}function IS(i){let t=Math.round(i.w*8),n=Math.round(i.h*8),s=Xi(t,n),r=s.getContext("2d");r.fillStyle=i.bg||"#141a24",r.fillRect(0,0,t,n);let a=(o,l=900)=>`${l} ${o}px 'Drip', 'Knewave', 'Barlow Condensed', 'Arial Narrow', system-ui, sans-serif`;if(r.textAlign="center",r.textBaseline="middle",i.art==="logo")r.strokeStyle="rgba(255,255,255,.18)",r.lineWidth=6,r.strokeRect(10,10,t-20,n-20),r.font=a(n*.56),r.lineWidth=n*.08,r.strokeStyle="#ffffff",r.fillStyle=i.col,r.strokeText("BAD CHEMISTRY",t/2,n*.54),r.fillText("BAD CHEMISTRY",t/2,n*.54);else if(i.art==="neon"){r.font=a(n*.62),r.shadowColor=i.col,r.shadowBlur=n*.18,r.fillStyle="#ffffff";for(let o=0;o<3;o++)r.fillText(i.text,t/2,n*.54);r.shadowBlur=0,r.strokeStyle=i.col,r.lineWidth=6,r.strokeRect(14,14,t-28,n-28)}else r.font=a(n*.6),r.fillStyle=i.col,r.fillText(i.text||i.name||"",t/2,n*.54);return s}function ip(i,e,t,n,s,r){let a=new dt,o=[[i,t],[e,t],[e,n],[i,n]];return a.setAttribute("position",new je(new Float32Array(o.flatMap(([l,c])=>[l,s,c])),3)),a.setAttribute("normal",new je(new Float32Array([0,1,0,0,1,0,0,1,0,0,1,0]),3)),a.setAttribute("uv",new je(new Float32Array(o.flatMap(([l,c])=>r(l,c))),2)),a.setIndex([0,3,1,1,3,2]),a}function Ur(i,e,t,n,s,r,a){let o=new fe(new Mt(e-i,r-s,n-t),a);return o.position.set((i+e)/2,(s+r)/2,(t+n)/2),o}var LS=new Je,$g=new Ct,DS=new E,FS=new E,NS=new un;function Ys(i,e,t){let n=new hs(i,e,Math.max(1,t.length));return t.forEach((s,r)=>{$g.setFromEuler(NS.set(0,-(s[6]||0)*ja,0)),n.setMatrixAt(r,LS.compose(DS.set(s[0],s[2],s[1]),$g,FS.set(s[3],s[4],s[5])))}),n.count=t.length,n.instanceMatrix.needsUpdate=!0,n.computeBoundingSphere(),n}var US=`attribute vec3 color; attribute float size; varying vec3 vC; uniform float uHalf;
void main() { vec4 mv = modelViewMatrix * vec4(position, 1.0); vC = color; gl_Position = projectionMatrix * mv; gl_PointSize = size * projectionMatrix[1][1] * uHalf / max(1.0, -mv.z); }`,OS=`varying vec3 vC; uniform float uK;
void main() { vec2 d = gl_PointCoord * 2.0 - 1.0; float r = dot(d, d); if (r > 1.0) discard; float a = exp(-r * 4.2) * (1.0 - r); gl_FragColor = vec4(vC * a * uK, 0.0); }`,kS=`attribute vec3 color; attribute vec4 tube; varying vec3 vC; varying vec4 vT;
void main() { vC = color; vT = tube; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,BS=`varying vec3 vC; varying vec4 vT; uniform float uK;
void main() { float d = length(vec2(max(0.0, abs(vT.x) - vT.z), vT.y)), r = d / vT.w; if (r > 1.0) discard;
  float a = (0.95 * exp(-d * d * 0.12) + 0.5 * exp(-d * 0.3)) * (1.0 - r * r); gl_FragColor = vec4(vC * a * uK, 0.0); }`;function zS(i){let e=[],t=[],n=[],s=[];i.forEach(([a,o,l,c,h,u,f],d)=>{let p=Ka(c);for(let[x,g]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let m=x*(h+f),b=g*f;e.push(a+(u?b:m),l,o+(u?m:b)),t.push(...p),n.push(m,b,h,f)}s.push(d*4,d*4+1,d*4+2,d*4,d*4+2,d*4+3)});let r=new dt;return r.setAttribute("position",new je(new Float32Array(e),3)),r.setAttribute("color",new je(new Float32Array(t),3)),r.setAttribute("tube",new je(new Float32Array(n),4)),r.setIndex(s),r}var qi=2,GS="varying vec2 vF; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vF = w.xz; gl_Position = projectionMatrix * viewMatrix * w; }",VS=`uniform sampler2D uL; uniform vec4 uR; varying vec2 vF;
void main() { vec3 e = texture2D(uL, (vF - uR.xy) / uR.zw).rgb; gl_FragColor = vec4(e * (0.3 + 0.5 * e), 0.0); }`;function HS(i,e,t){let n=Math.ceil(t.w/qi),s=Math.ceil(t.h/qi),r=new Float32Array(n*s*3);for(let[c,h,,u,f,,d=0,p=0]of i){let x=Ka(u),g=Math.max(0,Math.floor((c-d-f-t.x)/qi)),m=Math.min(n-1,Math.ceil((c+d+f-t.x)/qi)),b=Math.max(0,Math.floor((h-p-f-t.y)/qi)),_=Math.min(s-1,Math.ceil((h+p+f-t.y)/qi));for(let v=b;v<=_;v++)for(let w=g;w<=m;w++){let S=Math.max(0,Math.abs(t.x+(w+.5)*qi-c)-d)/f,y=Math.max(0,Math.abs(t.y+(v+.5)*qi-h)-p)/f,M=S*S+y*y;if(M>=1)continue;let N=1-Math.sqrt(M),A=(.45*(1-M)*(1-M)+.55*N*N*N)*e,I=(v*n+w)*3;r[I]+=x[0]*A,r[I+1]+=x[1]*A,r[I+2]+=x[2]*A}}let a=new Uint16Array(n*s*4),o=ba.toHalfFloat(1);for(let c=0;c<n*s;c++){for(let h=0;h<3;h++)a[c*4+h]=ba.toHalfFloat(1-Math.exp(-r[c*3+h]));a[c*4+3]=o}let l=new ui(a,n,s,Jn,Tn);return l.colorSpace=Jt,l.minFilter=l.magFilter=xt,l.wrapS=l.wrapT=on,l.generateMipmaps=!1,l.needsUpdate=!0,{tex:l,size:[n*qi,s*qi]}}function Qg(i,e){let t=[],n=[],s=[];i.forEach(([a,o,l,c],h)=>{t.push(a,e,l,o,e,l,o,e,c,a,e,c),n.push(0,1,0,0,1,0,0,1,0,0,1,0),s.push(h*4,h*4+3,h*4+1,h*4+1,h*4+3,h*4+2)});let r=new dt;return r.setAttribute("position",new je(new Float32Array(t),3)),r.setAttribute("normal",new je(new Float32Array(n),3)),r.setIndex(s),r}var ou=.6,WS=i=>{i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
{ float pl = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722)); diffuseColor.rgb = mix(vec3(pl), diffuseColor.rgb, ${(1/Kd).toFixed(4)}); }`)},hu={value:new E(200,1700,560)},Js=10,sp=320,qS=`
uniform vec3 uLfEye; uniform sampler2D uLfPool; uniform vec4 uLfPoolR; uniform vec3 uLfWash; uniform vec4 uLfFl;   // uLfFl: gloss, the floor's average paleness, its length, how strongly the pools light it
uniform int uLfN; uniform vec3 uLfA[${Js}]; uniform vec3 uLfB[${Js}]; uniform vec3 uLfC[${Js}]; uniform vec4 uLfS[${Js}];   // each lamp: its two ends, its colour, how tight its core and its halo are, how strong its halo is and how much it lights the floor
float lfHash(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float lfNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(lfHash(i), lfHash(i + vec2(1.0, 0.0)), f.x), mix(lfHash(i + vec2(0.0, 1.0)), lfHash(i + vec2(1.0, 1.0)), f.x), f.y); }
vec2 lfMirror(vec3 l) { return uLfEye.xz + (l.xz - uLfEye.xz) * (uLfEye.y / (uLfEye.y + l.y)); }   // where in the floor the eye sees l
vec3 lfFloor(vec3 alb, vec3 p) {
  float pale = clamp(dot(alb, vec3(0.2126, 0.7152, 0.0722)) / uLfFl.y, 0.0, 2.2);          // 1: as pale as the floor is on average
  float grainy = 0.6 + 0.8 * (0.4 * lfNoise(p.xz * vec2(0.24, 0.03)) + 0.35 * lfNoise(p.xz * vec2(0.06, 0.045) + 7.0) + 0.25 * lfNoise(p.xz * vec2(0.9, 0.22)));   // trowelled: streaks that run down the board, worn unevenly
  float shine = mix(0.2, 1.0, smoothstep(0.5, 1.05, pale)) * (0.6 + 0.45 * pale) * grainy;
  vec3 pool = texture2D(uLfPool, (p.xz - uLfPoolR.xy) / uLfPoolR.zw).rgb;
  vec3 spec = pool * shine * 0.16, diff = uLfWash + pool * uLfFl.w;
  vec3 v = normalize(uLfEye - p);
  for (int i = 0; i < ${Js}; i++) {
    if (i >= uLfN) break;
    vec2 a = lfMirror(uLfA[i]), ab = lfMirror(uLfB[i]) - a;
    float t = clamp(dot(p.xz - a, ab) / max(dot(ab, ab), 0.001), 0.0, 1.0);
    vec3 h = normalize(normalize(mix(uLfA[i], uLfB[i], t) - p) + v);
    float q = dot(h.xz, h.xz) / max(0.02, h.y * h.y), fade = 1.0 - t;
    float core = exp(-q * uLfS[i].x * (1.0 - 0.6 * t)) * mix(0.1, 1.0, fade * fade), halo = exp(-q * uLfS[i].y) * mix(0.4, 1.0, fade);
    core *= (1.0 - 0.45 * uLfS[i].z) * shine;
    float big = max(uLfC[i].r, max(uLfC[i].g, uLfC[i].b));
    spec += uLfC[i] * (core + halo * uLfS[i].z * 0.4 * mix(1.0, shine, 0.7)) + vec3(0.22 * big * big * core * core);   // (its very middle nearly white)
    diff += uLfC[i] * halo * uLfS[i].w;
  }
  return alb * diff + spec * uLfFl.x;
}
`,XS=`{
  vec2 o = min(vLfW.xz, vec2(400.0, uLfFl.z) - vLfW.xz);      // a little darker right against the walls, where less light gets in
  gl_FragColor.rgb = (gl_FragColor.rgb + lfFloor(diffuseColor.rgb, vLfW)) * (1.0 - 0.42 * exp(-max(0.0, min(o.x, o.y)) / 5.0));
}
#include <tonemapping_fragment>`,lu=(i,e)=>({onBeforeCompile:t=>{e&&WS(t),Object.assign(t.uniforms,i),t.fragmentShader=t.fragmentShader.replace("void main() {",qS+"void main() {").replace("#include <tonemapping_fragment>",XS)},customProgramCacheKey:()=>"floorlit|"+!!e}),rp=2.4,jS=`
varying vec3 vW; varying vec3 vN; varying vec3 vP; varying vec3 vS; varying vec3 vT;
void main() {
  vS = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz)); vP = position * vS; vN = normal; vT = instanceColor;
  vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w;
}`,KS=`
uniform vec3 uCol, uSky; uniform vec4 uG;   // uG: how strongly the room lights it, how bright its tubes are, how far in front of it they lie, how much of its length they take
varying vec3 vW; varying vec3 vN; varying vec3 vP; varying vec3 vS; varying vec3 vT;
vec3 shown(vec3 c) {
#ifdef TONE_MAPPING
  c = toneMapping(c);
#endif
  return linearToOutputTexel(vec4(c, 1.0)).rgb;
}
void main() {
  bool side = vS.z > vS.x;                  // a side wall's pane runs down the board, an end wall's across it
  float u = side ? vP.z : vP.x, len = side ? vS.z : vS.x, h = vP.y + 0.5 * vS.y, up = h / vS.y, where = side ? vW.z : vW.x;
  vec3 tube = mix(vT, vec3(1.0), 0.2) * uG.y;
  float on = 1.0 - smoothstep(0.0, 9.0, abs(u) - 0.5 * uG.w * len);   // 1 over the tube, less past its ends
  if (vN.y > 0.5 || abs(side ? vN.z : vN.x) > 0.5) {                 // its cut edges
    float a = abs(side ? vP.x : vP.z) / (side ? vS.x : vS.z) * 2.0, rim = smoothstep(0.5, 0.95, a);
    float run = 0.5 + 0.5 * sin(where * 0.045 + 1.3) * sin(where * 0.017);   // the room's lights slide along it
    vec3 c = mix(uCol * (0.55 + 0.35 * run), uSky * (0.75 + 0.45 * run), rim * 0.85) * uG.x + tube * on * mix(0.12, 0.07, rim);
    gl_FragColor = vec4(shown(c) * 0.94, 0.94);
    return;
  }
  vec3 v = normalize(cameraPosition - vW), r = reflect(-v, vN);
  float f = 0.04 + 0.96 * pow(1.0 - clamp(dot(vN, v), 0.0, 1.0), 5.0);
  // the tube at its foot, where the pane mirrors it: the ray off the pane, followed down to the tube's height
  float t = (h + 0.4) / max(0.05, -r.y), off = abs(side ? r.x : r.z) * t - uG.z, along = max(0.0, abs(u + (side ? r.z : r.x) * t) - 0.5 * uG.w * len);
  float q = off * off + along * along;
  vec3 mir = tube * (1.5 * exp(-q / 1.6) + 0.2 * exp(-q / 20.0));
  // a soft sheen: the room's bright side in it, in slanted bands, each pane a little different
  float b = where + h * (side ? 1.1 : 1.5), sheen = smoothstep(0.35, 1.0, sin(b * 0.058 + 0.6)) * 0.75 + smoothstep(0.8, 1.0, sin(b * 0.21 + 2.0)) * 0.35;
  vec3 spec = mir * min(1.0, 0.25 + 1.6 * f) + uSky * uG.x * (f * 0.1 + sheen * (0.07 + 0.2 * f)) * (0.35 + 0.65 * up);
  // what it holds back of what is behind it: a little sea green, more where it is met flat, along its foot and by the posts
  float frame = exp(-h / 1.6) + exp(-(0.5 * len - abs(u)) / 1.4);
  float body = clamp(0.13 + 0.3 * f + 0.22 * frame, 0.0, 0.7);
  gl_FragColor = vec4(shown(uCol * (0.5 + 0.2 * up) * uG.x) * body + shown(spec), body);
}`;function ex(i={}){let e=new tt;e.name="room";let t=new tt;t.name="room:bake";let n=new tt;n.name="room:live",e.add(t,n);let s={value:1},r=new WeakSet,a=F=>{if(!F||!F.isMeshStandardMaterial||r.has(F))return F;r.add(F);let B=F.onBeforeCompile,Z=F.customProgramCacheKey();return F.onBeforeCompile=(X,be)=>{B.call(F,X,be),X.uniforms.uLfDim=s,X.uniforms.uLfDimH=M.uLfFl,X.fragmentShader=X.fragmentShader.replace("void main() {",`uniform float uLfDim; uniform vec4 uLfDimH;
void main() {`).replace("#include <opaque_fragment>",`{
  vec2 o = max(-vLfW.xz, vLfW.xz - vec2(400.0, uLfDimH.z));      // how far past the playfield
  outgoingLight = totalEmissiveRadiance + (outgoingLight - totalEmissiveRadiance) * mix(1.0, uLfDim, smoothstep(11.0, 17.0, max(o.x, o.y)));
}
#include <opaque_fragment>`)},F.customProgramCacheKey=()=>Z+"|dim",F},o=F=>(i.lit||(B=>B))(a(F)),l=new Map,c=null,h=null,u=null,f=400,d=800,p=null,x=[],g=[],m=null,b=null,_=null,v=[],w=0,S=new ui(new Uint8Array([0,0,0,255]),1,1);S.needsUpdate=!0;let y=()=>Array.from({length:Js},()=>new E),M={uLfEye:hu,uLfPool:{value:S},uLfPoolR:{value:new at(0,0,1,1)},uLfWash:{value:new E},uLfFl:{value:new at(.3,.1,800,1)},uLfN:{value:0},uLfA:{value:y()},uLfB:{value:y()},uLfC:{value:y()},uLfS:{value:Array.from({length:Js},()=>new at)}},N=[],A=F=>(N.push(F),F),I=()=>(typeof i.env=="function"?i.env():i.env)||null,O=(F,B={})=>o(A(new ot(Object.assign({color:Wn(F.col||F.base||"#cccccc"),roughness:F.rough==null?.6:F.rough,metalness:F.metal==null?.1:F.metal},F.env!=null&&I()?{envMap:I(),envMapIntensity:F.env}:{},B)))),L=(F,B,Z=!0)=>(B.castShadow=Z&&p.shadows,B.receiveShadow=!0,F.add(B),B),R=(F,B)=>A(new bt({color:Wn(F).multiplyScalar(B),toneMapped:!1}));function k(){for(let F of[t,n])for(;F.children.length;)F.remove(F.children[0]);for(let F of N.splice(0))F.dispose&&F.dispose();x=[],g=[],b=_=h=null,M.uLfPool.value=S}function J(){let F=u.floor,B=F.env==null?.38:F.env,Z,X;if(F.layout&&c){let Ce=h=A(new rn(c)),Ne=i.fit(d);Ce.colorSpace=We,Ce.minFilter=dn,Ce.magFilter=xt,Ce.anisotropy=8,Z=O({base:"#ffffff",rough:F.rough,metal:F.metal,env:B},Object.assign({map:Ce,color:new Oe(ou,ou,ou)},lu(M,!0))),X=(P,T)=>[Ne.u[0]+(Ne.u[1]-Ne.u[0])*P/f,1-(Ne.v[0]+(Ne.v[1]-Ne.v[0])*T/d)]}else{let{map:Ce,normal:Ne}=Zg(F,p),P=F.tex.rep;Z=O({base:"#ffffff",rough:F.rough,metal:F.metal,env:B},Object.assign({map:Ce,normalMap:Ne},lu(M))),Ne&&Z.normalScale.set(.9,.9),X=(T,se)=>[T/P,-(se-d/2)/P]}let be=new fe(A(ip(0,f,0,d,0,X)),Z);be.receiveShadow=!0,be.name="floor",t.add(be);let ce=u.markings;if(!ce.ends&&!ce.center&&!(ce.drains||[]).length)return;let Pe=2,Le=Math.round(f*Pe),Ge=Math.round(d*Pe),W=Xi(Le,Ge),$=W.getContext("2d");$.scale(Pe,Pe);let ye=12;for(let[Ce,Ne]of[[0,!0],[d-ye,!1]])if(ce.ends==="hazard"){$.save(),$.beginPath(),$.rect(0,Ce,f,ye),$.clip(),$.fillStyle="#20262e",$.fillRect(0,Ce,f,ye),$.fillStyle=ce.endCol;for(let P=-24;P<f+24;P+=16)$.beginPath(),$.moveTo(P,Ce+ye),$.lineTo(P+8,Ce+ye),$.lineTo(P+17,Ce),$.lineTo(P+9,Ce),$.closePath(),$.fill();$.restore(),$.fillStyle="rgba(255,255,255,.25)",$.fillRect(0,Ne?Ce+ye-.6:Ce,f,.6)}else ce.ends==="line"&&($.fillStyle=ce.endCol,$.fillRect(0,Ne?Ce+ye-2:Ce,f,2));if(ce.center){let Ce=d/2;if($.save(),$.shadowColor=ce.centerCol,$.shadowBlur=5,$.fillStyle=ce.centerCol,ce.center==="dashed")for(let Ne=4;Ne<f-4;Ne+=20)$.fillRect(Ne,Ce-.9,13,1.8);else $.fillRect(0,Ce-.9,f,1.8);$.restore(),$.fillStyle="rgba(60,70,84,.35)";for(let Ne of[2,f-6])$.fillRect(Ne,Ce-2.5,4,5)}for(let[Ce,Ne]of ce.drains||[]){let P=Ce*f,T=Ne*d,se=13;$.fillStyle="#3d4550",$.beginPath(),$.arc(P,T,se,0,7),$.fill(),$.fillStyle="#9aa4ae",$.beginPath(),$.arc(P,T,se-1.6,0,7),$.fill(),$.fillStyle="#2b323b";for(let Ee=-3;Ee<=3;Ee++){let xe=Math.sqrt(Math.max(0,(se-3.5)**2-(Ee*2.6)**2));$.fillRect(P-xe,T+Ee*2.6-.8,xe*2,1.6)}}let Re=new rn(W);Re.colorSpace=We,Re.anisotropy=8,A(Re);let he=O({base:"#ffffff",rough:F.rough,metal:F.metal*.5,env:F.env==null?.38:F.env},Object.assign({map:Re,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1},lu(M))),ke=new fe(A(ip(0,f,0,d,.05,(Ce,Ne)=>[Ce/f,1-Ne/d])),he);ke.receiveShadow=!0,ke.renderOrder=1,ke.name="markings",t.add(ke)}function G(F,B){let Z=F.art||{},X=F.size,be;if(Z.art==="image"?be=Z.img?ep(Z.img):null:be=Zs("decal|"+F.decal,()=>PS(Z.art,Z.col,cu(F.decal)),{clamp:!0}),!be)return null;let[ce,Pe,Le]=Me(F),Ge=F.on==="wall",W=A(new _t(X,X)),$=new fe(W,O({base:"#ffffff",rough:.7,metal:0},Object.assign({map:be,transparent:!0,opacity:F.opacity,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2-B*.01,polygonOffsetUnits:-2},F.on==="floor"?lu(M):{})));return Ge?($.position.set(ce,Le||60,Pe+.3),$.rotation.set(0,-(F.yaw||0)*ja,-F.rot*ja)):($.position.set(ce,.08+B*.002,Pe),$.rotation.set(-Math.PI/2,0,-F.rot*ja)),$.receiveShadow=!0,$.renderOrder=2,$.name="decal:"+F.decal,$}let H=[],z=[],V=[];function U(){let F=u.curb,B=ve().curb,Z=O({col:F.top,rough:F.rough,metal:F.metal}),X=O(F),be=[X,X,Z,X,X,X],ce=[[-B.side,0,-B.far,d+B.near,0,B.h],[f,f+B.side,-B.far,d+B.near,0,B.h],[0,f,-B.far,0,0,B.h],[0,f,d,d+B.near,0,B.hNear]];for(let Pe of ce){let Le=Ur(...Pe,be);Le.name="curb",L(n,Le)}}function j(){let F=u.railing,B=ve().curb,Z=u.lighting,X=u.lights,be=X.corner,ce=oe=>X.tubes[oe%X.tubes.length],Pe={},Le=[],Ge=[],W=[],$=[],ye=[],Re=(oe,D,ne,K,Ae,Te)=>{(Pe[K]=Pe[K]||[]).push([oe,D,ne+.6,Te?3:Ae,1.2,Te?Ae:3]),z.push([oe,D,ne+1.3,K,Ae/2,Te,15]),H.push([oe,D,ne+1,K,78,0,Te?0:Ae/2,Te?Ae/2:0])},he=F.h,ke=B.h,Ce=-B.side+4,Ne=f+B.side-4,P=-B.far+4,T=d+B.near-4,se=Math.max(2,Math.round((d+B.far+B.near)/F.spacing)),Ee=(T-P)/se;for(let oe=1;oe<se;oe++){let D=P+oe*Ee;Le.push([Ce,D,ke+(he+3)/2,4.5,he+3,4.5],[Ne,D,ke+(he+3)/2,4.5,he+3,4.5])}let xe=4;for(let oe=1;oe<xe;oe++){let D=f*oe/xe;Le.push([D,P,ke+(he+3)/2,4.5,he+3,4.5]),Le.push([D,T,B.hNear+(he*.7+3)/2,4.5,he*.7+3,4.5])}for(let[oe,D,ne,K]of[[Ce,P,ke,he+8],[Ne,P,ke,he+8],[Ce,T,B.hNear,he*.7+8],[Ne,T,B.hNear,he*.7+8]])Ge.push([oe,D,ne+K/2,9,K,9]);let De=[P,...Array.from({length:se-1},(oe,D)=>P+(D+1)*Ee),T],Ue=[Ce,...Array.from({length:xe-1},(oe,D)=>f*(D+1)/xe),Ne],de=(oe,D)=>[(oe+D)/2,Math.abs(D-oe)];for(let oe=0;oe<De.length-1;oe++){let[D,ne]=de(De[oe],De[oe+1]);for(let K of[Ce,Ne])W.push([K,D,ke+he/2,rp,he,ne-4.5]),$.push(ce(oe)),ye.push([K,D,ke+he*.5,1.4,1.4,ne],[K,D,ke+he,2.2,2.2,ne]);for(let K of[-B.side+9.5,f+B.side-9.5])Re(K,D,B.h,ce(oe),ne*X.fill,1)}for(let oe=0;oe<Ue.length-1;oe++){let[D,ne]=de(Ue[oe],Ue[oe+1]);W.push([D,P,ke+he/2,ne-4.5,he,rp]),$.push(ce(oe)),ye.push([D,P,ke+he*.5,ne,1.4,1.4],[D,P,ke+he,ne,2.2,2.2]),W.push([D,T,B.hNear+he*.35,ne-4.5,he*.7,rp]),$.push(ce(oe)),ye.push([D,T,B.hNear+he*.35,ne,1.4,1.4],[D,T,B.hNear+he*.7,ne,2.2,2.2]),Re(D,-B.far+9,B.h,ce(oe),ne*X.fill,0),Re(D,d+B.near-9,B.hNear,ce(oe),ne*X.fill,0)}for(let[oe,D,,,ne]of Ge)H.push([oe+(oe<f/2?5:-5),D+(D<d/2?5:-5),(D<d/2?ke:B.hNear)+ne*.72,be,30,26]);let pe=A(new Mt(1,1,1));{let oe=O({col:F.post,rough:.35,metal:F.style==="bars"?.3:.7});L(n,Ys(pe,oe,Le)).name="rail:posts",L(n,Ys(pe,oe,Ge)).name="rail:corners";let D=Ge.map(([ne,K,Ae,,Te])=>[ne+(ne<f/2?4.6:-4.6),K+(K<d/2?4.6:-4.6),Ae+Te*.22,1.2,Te*.3,1.2]);if(L(n,Ys(pe,R(be,1.6*Math.max(.6,Z.glow)),D),!1).name="rail:corner-lamps",F.style==="glass"){let ne=Math.min(1.15,(Z.key.k+Z.hemi.k)/3),K=A(new mt({uniforms:{uCol:{value:Wn(F.glass)},uSky:{value:Wn(Z.hemi.sky)},uG:{value:new at(ne,.75+.35*Z.glow,5.4,X.fill)}},vertexShader:jS,fragmentShader:KS,transparent:!0,depthWrite:!1,blending:mn,blendEquation:Yt,blendSrc:Ut,blendDst:fn,blendSrcAlpha:Er,blendDstAlpha:Ut})),Ae=Ys(pe,K,W);$.forEach((we,qe)=>Ae.setColorAt(qe,Wn(we))),Ae.renderOrder=3,Ae.name="rail:glass",n.add(Ae);let Te=W.map(we=>[we[0],we[1],we[2]+we[4]/2-.9,we[3],1.8,we[5]]);L(n,Ys(pe,A(new bt({colorWrite:!1,depthWrite:!1})),Te)).name="rail:glass-shadow"}else F.style==="bars"&&(L(n,Ys(pe,oe,ye)).name="rail:bars")}for(let[oe,D]of Object.entries(Pe))L(n,Ys(pe,R(ii(oe,"#ffffff",.42),1.25),D),!1).name="curb:lights";if(X.mid){let oe=X.mid.length,D=f/oe,ne=d/2,K={b:X.tubes[0],p:X.tubes[1%X.tubes.length]};[...X.mid].forEach((we,qe)=>{let ht=(qe+.5)*D,Fe=D/2-.9;V.push([ht,ne,.3,K[we],Fe,0,13]),H.push([ht,ne,1,ii(K[we],"#000000",.35),34,0,Fe,0]);let Ye=new fe(A(Qg([[ht-Fe,ht+Fe,ne-.85,ne+.85]],.25)),R(ii(K[we],"#ffffff",.5),1.15));Ye.renderOrder=3,Ye.name="mid:line",t.add(Ye)});let Ae=O({col:"#1b2029",rough:.4,metal:.6}),Te=ce(1);for(let we of[-5,f+5])L(n,Ur(we-5,we+5,ne-10,ne+10,B.h,B.h+5,Ae)).name="mid:end",z.push([we,ne,B.h+6.2,Te,5.5,1,15]);L(n,Ys(pe,R(ii(Te,"#ffffff",.42),1.25),[-5,f+5].map(we=>[we,ne,B.h+5.3,3,1.2,12])),!1).name="curb:lights"}}function ee(){let F=u.deck,{map:B,normal:Z,glow:X}=Zg(F,p),be=F.tex.rep,ce=ve().curb,Pe=ve().wallY-10,Le=d+320,Ge=-420,W=f+420,$=O({base:"#ffffff",rough:F.rough,metal:F.metal,env:F.env==null?.38:F.env},X?{map:B,normalMap:Z,emissive:Wn(F.glow.col),emissiveMap:X,emissiveIntensity:F.glow.k}:{map:B,normalMap:Z});X&&g.push(Re=>{$.emissiveIntensity=F.glow.k*(.84+.16*Math.sin(Re*1.3))});let ye=(Re,he)=>[Re/be,-he/be];for(let[Re,he,ke,Ce]of[[Ge,-ce.side,Pe,Le],[f+ce.side,W,Pe,Le],[-ce.side,f+ce.side,Pe,-ce.far],[-ce.side,f+ce.side,d+ce.near,Le]]){let Ne=new fe(A(ip(Re,he,ke,Ce,0,ye)),$);Ne.receiveShadow=!0,Ne.name="deck",n.add(Ne)}X&&($.userData.breathes=!0)}function Y(){let F=u.walls;if(!F.col)return;let B=ve().wallY,Z=ve().benchY,X=ve().benchZ,be=F.gen||"wall",ce={gen:be,rep:160,base:F.col,tint:F.tint||F.col,joint:F.seam,seam:F.seam,trim:F.trim,grain:.03},Pe="wall|"+JSON.stringify(ce)+p.tex,Le=Zs(Pe,()=>{let $=Math.min(512,p.tex),ye=Xi($,$);return Qs(ye.getContext("2d"),$,ce,"col",3),ye}),Ge=O({base:"#ffffff",rough:be==="rock"?.92:.75,metal:.05},{map:Le});F.lit&&(Ge.emissive=Wn(F.seam),Ge.emissiveIntensity=1.3,Ge.emissiveMap=Zs(Pe+"|e",()=>{let $=Math.min(512,p.tex),ye=Xi($,$);return Qs(ye.getContext("2d"),$,ce,"e",3),ye}));let W=new fe(A(new _t(f+840,F.h)),Ge);if(W.position.set(f/2,F.h/2,B),W.receiveShadow=!0,W.name="wall",Le.repeat.set((f+840)/160,be==="wainscot"?1:F.h/160),Ge.emissiveMap&&Ge.emissiveMap.repeat.copy(Le.repeat),n.add(W),F.trim){let $=F.glow||F.id==="dark-panels"?R(F.trim,1.3*Math.max(.6,u.lighting.glow)):O({col:F.trim,rough:.4,metal:.6});L(n,Ur(-420,f+420,B,B+3,0,8,$),!1).name="wall:trim",F.trimTop!==!1&&F.h>125&&(L(n,Ur(-420,f+420,B,B+2,118,121,$),!1).name="wall:trim")}L(n,Ur(-90,f+90,Z-24,Z+22,0,X-3,O({col:F.bench,rough:.6,metal:.05}))).name="bench",L(n,Ur(-94,f+94,Z-27,Z+25,X-3,X,O({col:F.benchTop,rough:.35,metal:.4}))).name="bench:top"}async function ae(F){v=[];let B=u.props.slice(0,p.maxProps);await Promise.all([...new Set(B.map(Z=>Z.asset))].map(async Z=>{let X=B.find(Pe=>Pe.asset===Z).meta,be=Z+"|"+JSON.stringify(X)+"|"+p.tex;if(l.has(be))return;let ce=F&&F[Z]&&F[Z].glb;if(!ce){v.push(`${Z}: no model data in the asset pack`);return}try{l.set(be,await jg(X,ce,{tex:p.tex,shadows:p.shadows,lit:o}))}catch(Pe){v.push(String(Pe&&Pe.message||Pe))}}))}function te(){let F=0;u.props.slice(0,p.maxProps).forEach((B,Z)=>{let X=l.get(B.asset+"|"+JSON.stringify(B.meta)+"|"+p.tex);if(!X)return;let be=p.anim&&B.anim!==!1&&!!B.meta.anim&&F<ve().animated,ce=Kg(X,{anim:be});ce.tick&&(F++,g.push(ce.tick),ce.obj.userData.moves=!0);let[Pe,Le,Ge]=Me(B),W=B.scale||1;ce.obj.position.set(Pe,Ge,Le),ce.obj.rotation.set(0,-(B.yaw||0)*ja,0),ce.obj.scale.setScalar(W),ce.obj.traverse($=>{$.isMesh&&($.castShadow=p.shadows)}),ce.obj.name="prop:"+B.asset,ce.obj.userData.prop=Z,n.add(ce.obj),x.push({kind:"prop",i:Z,id:B.id,obj:ce.obj,size:X.size.map($=>$*W)})})}function ge(){u.banners.forEach((F,B)=>{let Z=F.art||{},X=F.scale||1,be=(Z.w||100)*X,ce=(Z.h||30)*X,Pe=Z.art==="image"?Z.img?ep(Z.img):null:Zs("banner|"+F.banner,()=>IS(Object.assign({name:F.banner},Z)),{clamp:!0});if(!Pe)return;let[Le,Ge,W]=Me(F),$=new tt,ye=Z.art==="neon",Re=new fe(A(new _t(be,ce)),O({base:"#ffffff",rough:.55,metal:0},ye?{map:Pe,emissive:Wn("#ffffff"),emissiveMap:Pe,emissiveIntensity:.9*Math.max(.7,u.lighting.glow)}:{map:Pe}));if(Re.position.z=.8,$.add(Re),F.slot&&F.slot.startsWith("rail"))Re.material.side=Nt;else{let he=Ur(-be/2-2,be/2+2,-.8,.4,-ce/2-2,ce/2+2,O({col:"#2a313b",rough:.4,metal:.6}));he.position.set(0,0,0),he.rotation.set(0,0,0),$.add(he),he.castShadow=p.shadows}$.position.set(Le,W,Ge),$.rotation.y=-(F.yaw||0)*ja,$.name="banner:"+F.banner,n.add($),x.push({kind:"banner",i:B,id:F.id,obj:$})})}function re(){u.decals.forEach((F,B)=>{let Z=G(F,B);if(!Z)return;let[X,be]=Me(F);(F.on==="floor"&&X>-4&&X<f+4&&be>-4&&be<d+4?t:n).add(Z),x.push({kind:"decal",i:B,id:F.id,obj:Z})})}function q(){let F=u.lights,B=u.floor,Z=i.cam&&i.cam(d),X=Z?Z.eye:{x:f/2,y:d*.7,z:1700},be=(X.z+sp)/X.z,ce=Re=>{let he=Re*.5*(1/sp+1/X.z);return 1/(he*he)},Pe=(Re,he,ke)=>Re.set(X.x+(he*f-X.x)*be,sp,X.y+(ke*d-X.y)*be),Le=F.over.slice(0,Js);Le.forEach((Re,he)=>{Pe(M.uLfA.value[he],Re.at[0],Re.at[1]),Pe(M.uLfB.value[he],Re.at[0],Re.at[1]+Re.len);let ke=Ka(Re.col);M.uLfC.value[he].set(ke[0]*Re.k,ke[1]*Re.k,ke[2]*Re.k),M.uLfS.value[he].set(ce(Re.w),ce(Re.halo),Re.soft,Re.lit/Math.max(.05,Re.k))}),M.uLfN.value=Le.length,s.value=u.lighting.room==null?1:u.lighting.room;let Ge=F.wash?Ka(F.wash[0]):[0,0,0],W=F.wash?F.wash[1]:0;M.uLfWash.value.set(Ge[0]*W,Ge[1]*W,Ge[2]*W);let $=Ka(B.tex.base),ye=($[0]*.2126+$[1]*.7152+$[2]*.0722)*(B.layout&&c?ou:1);M.uLfFl.value.set(B.gloss==null?.3:B.gloss,Math.max(.004,ye),d,1)}function _e(){let F=u.lighting;if(q(),p.glows&&H.length){let B=A(new dt),Z=[],X=[],be=[];for(let[ce,Pe,Le,Ge,,W]of H.filter($=>$[5])){Z.push(ce,Le,Pe);let $=Ka(Ge);X.push($[0],$[1],$[2]),be.push(W)}B.setAttribute("position",new je(new Float32Array(Z),3)),B.setAttribute("color",new je(new Float32Array(X),3)),B.setAttribute("size",new je(new Float32Array(be),1)),b=new us(B,A(new mt(Object.assign({uniforms:{uHalf:{value:500},uK:{value:F.glow}},vertexShader:US,fragmentShader:OS,transparent:!0,depthWrite:!1},tp)))),b.frustumCulled=!1,b.renderOrder=6,b.name="glows",n.add(b);for(let[ce,Pe]of[[n,z],[t,V]])if(Pe.length){let Le=new fe(A(zS(Pe)),A(new mt(Object.assign({uniforms:{uK:{value:F.glow}},vertexShader:kS,fragmentShader:BS,transparent:!0,depthWrite:!1,side:Nt},tp))));Le.frustumCulled=!1,Le.renderOrder=5,Le.name="glows:tubes",ce.add(Le)}}if(p.pools&&F.pools>0&&H.length){let B=ve().curb,Z=-B.side-120,X=f+B.side+120,be=ve().wallY,ce=d+B.near+120,Pe=HS(H,F.pools,{x:Z,y:be,w:X-Z,h:ce-be});A(Pe.tex);let Le={uL:{value:Pe.tex},uR:{value:new at(Z,be,Pe.size[0],Pe.size[1])}};M.uLfPool.value=Pe.tex,M.uLfPoolR.value.copy(Le.uR.value);let Ge=A(new mt(Object.assign({uniforms:Le,vertexShader:GS,fragmentShader:VS,transparent:!0,depthWrite:!1},tp)));_=new fe(A(Qg([[Z,0,be,ce],[f,X,be,ce],[0,f,be,0],[0,f,d,ce]],.2)),Ge),_.frustumCulled=!1,_.renderOrder=4,_.name="pools",n.add(_)}}let ve=()=>typeof i.world=="function"?i.world():i.world,Me=F=>{let B=F.at||[0,0,0],Z=F.from||"far";return[B[0],Z==="near"?d+B[1]:Z==="mid"?d/2+B[1]:B[1],B[2]||0]};function Se(){k(),H.length=z.length=V.length=0,w++,J(),U(),j(),ee(),Y(),$d(n,{keep:A,drop:F=>F.geometry.dispose()});for(let F of n.children)F.material&&F.material.userData&&F.material.userData.breathes&&(F.userData.moves=!0);re(),ge(),te(),_e(),m=ie()}function ie(){let F={calls:0,tris:0,bakeCalls:0,props:0,decals:0,banners:0,lamps:H.length,animated:g.length},B=(Z,X)=>Z.traverse(be=>{if(!(be.isMesh||be.isPoints)||!be.visible)return;let ce=be.geometry,Pe=(ce.index?ce.index.count:ce.attributes.position.count)/(be.isPoints?1:3),Le=be.isInstancedMesh?be.count:1,Ge=Array.isArray(be.material)?Math.max(1,ce.groups.length):1;X==="live"?(F.calls+=Ge,F.tris+=(be.isPoints?0:Pe*Le)|0):F.bakeCalls+=Ge});B(n,"live"),B(t,"bake");for(let Z of x)F[Z.kind+"s"]++;return F}return{group:e,bake:t,live:n,get spec(){return u},get H(){return d},get made(){return x},get errors(){return v},get version(){return w},async set(F,B={}){let Z=F.floor.layout?await Yg(F.floor.layout):null;return u=F,c=Z,f=B.W||400,d=B.H||d,p=B.quality||p||{shadows:!0,glows:!0,anim:!0,tex:1024,maxProps:14,pools:!0,normals:!0},await Promise.all([ae(B.assets||{}),...[...F.decals,...F.banners].map(X=>X.art&&X.art.art==="image"&&X.art.img).filter(Boolean).map(Qd)]),Se(),m},resize(F){return u&&Math.abs(F-d)>.01&&(d=F,Se()),m},rebuild(){return u&&Se(),m},update(F,B,Z){for(let X of g)X(F,B);b&&Z&&(b.material.uniforms.uHalf.value=Z)},stats(){return m},get painted(){return c?[c.naturalWidth,c.naturalHeight]:null},rest(){h&&h.dispose()},lamps:()=>H.slice(),dispose(){k(),l.clear()},at:Me}}function $s(i,e,t){let{hemi:n,sun:s,scene:r,renderer:a,LIT:o}=i;if(!e)return n.color.setHex(t.hemi.sky,We),n.groundColor.setHex(t.hemi.ground,We),n.intensity=t.hemi.k,s.color.setHex(t.sun.col,We),s.intensity=t.sun.k,r.environmentIntensity=t.env,a.toneMappingExposure=t.exposure,{sun:t.sun.k,hemi:t.hemi.k};if(n.color.copy(Wn(e.hemi.sky)),n.groundColor.copy(Wn(e.hemi.ground)),n.intensity=e.hemi.k,e.tint&&n.color.lerp(Wn(e.tint),.3),s.color.copy(Wn(e.key.col)),s.intensity=e.key.k,r.environmentIntensity=e.env,a.toneMappingExposure=e.exposure,o){let l=e.sun&&CS(e.sun.mask);l?(o.mask.value=l,o.k.value=e.sun.k):($s.dark||($s.dark=new ui(new Uint8Array([0,0,0,255]),1,1),$s.dark.needsUpdate=!0),o.mask.value=$s.dark,o.k.value=0)}return{sun:e.key.k,hemi:e.hemi.k}}var op=Math.PI/180,Ei=(i,e,t)=>Math.max(e,Math.min(t,i)),YS=i=>1-Math.pow(1-i,3);function tx(i){let e={open:!1,host:null,cv:null,home:null,W:400,H:800,spec:null,mode:"orbit",bcam:null,on:{},things:null,lamp:[-200,300,650],raf:0,last:0,t:0,frames:0,dpr:1,inset:[0,0],fly:null,frameMs:[]},t=new an(40,1,2,9e3),n={tx:200,tz:400,th:0,ph:.9,d:1400,vth:0,vph:0},s={ph:[.06,1.36],d:[160,3600]};function r(){let U=t.aspect||.5,j=Math.tan(t.fov*op/2),ee=j*U;return Ei(290/Math.max(.05,Math.min(ee,j*1.25)),600,2600)}function a(){let U={tx:e.W/2,tz:e.H*.47,th:0,ph:.84,d:r()};if(!e.host)return U;let j=Object.assign({},n),[ee,Y]=L(),ae=new E,te=e.inset[0]*e.dpr+6*e.dpr,ge=Y-e.inset[1]*e.dpr-6*e.dpr,re=[[e.W/2,e.H+40,0],[e.W/2,-175,40],[-30,e.H,0],[e.W+30,e.H,0]],q=Math.min(U.d,900);for(let _e=0;_e<60&&(Object.assign(n,U,{d:q}),o(),!re.every(([Me,Se,ie])=>{ae.set(Me,ie,Se).project(t);let F=(ae.x+1)/2*ee,B=(1-ae.y)/2*Y;return ae.z<1&&B>te&&B<ge&&F>-.01*ee&&F<1.01*ee}));_e++)q*=1.04;return Object.assign(n,j),o(),Object.assign(U,{d:Ei(q,s.d[0],s.d[1])})}function o(){let U=Math.sin(n.ph),j=Math.cos(n.ph);t.position.set(n.tx+n.d*U*Math.sin(n.th),n.d*j,n.tz+n.d*U*Math.cos(n.th)),t.up.set(0,1,0),t.lookAt(n.tx,0,n.tz),t.near=Math.max(2,n.d*.03),t.far=n.d*5+4e3;let[ee,Y]=L(),ae=Math.round((e.inset[1]-e.inset[0])/2)*e.dpr;t.aspect=ee/Y,ae?t.setViewOffset(ee,Y+2*Math.abs(ae),0,ae>0?2*ae:0,ee,Y):t.clearViewOffset(),t.updateProjectionMatrix(),t.updateMatrixWorld(!0)}function l(U){if(e.mode==="battle"&&e.bcam&&!e.fly){ru(U,e.bcam);return}o(),U.matrixWorld.copy(t.matrixWorld),U.matrixWorldInverse.copy(t.matrixWorldInverse),U.projectionMatrix.copy(t.projectionMatrix),U.projectionMatrixInverse.copy(t.projectionMatrixInverse)}function c(U){let j=U.deg*op,ee=U.eye,Y=ee.z/Math.cos(j);return{tx:ee.x,tz:ee.y-Y*Math.sin(j),th:0,ph:j,d:Y}}function h(U,j,ee){e.fly={from:{tx:n.tx,tz:n.tz,th:n.th,ph:n.ph,d:n.d},to:U,t0:performance.now(),ms:Math.max(1,j),then:ee},n.vth=n.vph=0;let Y=((U.th-n.th)%(2*Math.PI)+3*Math.PI)%(2*Math.PI)-Math.PI;e.fly.to=Object.assign({},U,{th:n.th+Y})}function u(U){if(e.fly){let j=e.fly,ee=Ei((performance.now()-j.t0)/j.ms,0,1),Y=YS(ee);for(let ae of["tx","tz","th","ph","d"])n[ae]=j.from[ae]+(j.to[ae]-j.from[ae])*Y;ee>=1&&(e.fly=null,j.then&&j.then());return}if(!e.drag&&Math.abs(n.vth)+Math.abs(n.vph)>1e-4){n.th+=n.vth*U,n.ph=Ei(n.ph+n.vph*U,s.ph[0],s.ph[1]);let j=Math.exp(-U*4.2);n.vth*=j,n.vph*=j}}function f(){n.ph=Ei(n.ph,s.ph[0],s.ph[1]),n.d=Ei(n.d,s.d[0],s.d[1]),n.tx=Ei(n.tx,-260,e.W+260),n.tz=Ei(n.tz,-260,e.H+280)}let d=new Map,p=null,x=U=>{let j=e.host.getBoundingClientRect();return{x:U.clientX-j.left,y:U.clientY-j.top}};function g(){let[U,j]=[...d.values()];return{mid:{x:(U.x+j.x)/2,y:(U.y+j.y)/2},dist:Math.hypot(U.x-j.x,U.y-j.y)}}function m(U){if(!e.open||U.button>0&&U.pointerType==="mouse"&&U.button!==2)return;let j=x(U);d.set(U.pointerId,j);try{e.host.setPointerCapture(U.pointerId)}catch{}e.fly&&e.mode==="orbit"&&(e.fly=null),d.size===1?(p={kind:U.button===2||U.shiftKey?"pan":"orbit",start:j,last:j,t:performance.now(),moved:!1},n.vth=n.vph=0,e.drag=!0):d.size===2&&(p=Object.assign({kind:"pinch",moved:!0},g()))}function b(U){if(!d.has(U.pointerId)||!p)return;let j=x(U);if(d.set(U.pointerId,j),p.kind==="pinch"&&d.size>=2){if(e.mode!=="orbit")return;let re=g();re.dist>1&&p.dist>1&&(n.d=Ei(n.d*p.dist/re.dist,s.d[0],s.d[1])),v(re.mid.x-p.mid.x,re.mid.y-p.mid.y),p.mid=re.mid,p.dist=re.dist,f();return}let ee=j.x-p.last.x,Y=j.y-p.last.y,ae=Math.max(1,performance.now()-p.t)/1e3;if(!p.moved&&Math.hypot(j.x-p.start.x,j.y-p.start.y)>7&&(p.moved=!0),p.last=j,p.t=performance.now(),!p.moved||e.mode!=="orbit")return;if(p.kind==="pan"){v(ee,Y),f();return}let te=e.host.clientHeight||600,ge=2*Math.PI/te;n.th-=ee*ge*.9,n.ph=Ei(n.ph-Y*ge*.7,s.ph[0],s.ph[1]),n.vth=-ee*ge*.9/ae*.55,n.vph=-Y*ge*.7/ae*.55}function _(U){if(!d.has(U.pointerId))return;d.delete(U.pointerId);try{e.host.releasePointerCapture(U.pointerId)}catch{}if(p&&p.kind==="pinch"){if(d.size===1){let[ee]=[...d.values()];p={kind:"orbit",start:ee,last:ee,t:performance.now(),moved:!0}}else d.size||(p=null,e.drag=!1);return}let j=p;p=null,e.drag=!1,j&&performance.now()-j.t>90&&(n.vth=n.vph=0)}function v(U,j){let ee=e.host.clientHeight||600,Y=2*n.d*Math.tan(t.fov*op/2)/ee,ae=Math.cos(n.th),te=-Math.sin(n.th),ge=-Math.sin(n.th),re=-Math.cos(n.th),q=1/Math.max(.35,Math.cos(n.ph));n.tx-=(ae*U-ge*j*q)*Y,n.tz-=(te*U-re*j*q)*Y}function w(U){!e.open||e.mode!=="orbit"||(U.preventDefault(),e.fly=null,n.d=Ei(n.d*Math.exp(U.deltaY*(U.ctrlKey?.01:.0012)),s.d[0],s.d[1]))}let S=U=>U.preventDefault(),y=new E,M=new E;function N(U,j,ee=0){if(!e.open||!e.cv)return null;let Y=i.eye,ae=e.host.getBoundingClientRect(),te=e.cv.getBoundingClientRect(),ge=(U+ae.left-te.left)/te.width*2-1,re=-((j+ae.top-te.top)/te.height*2-1);if(y.setFromMatrixPosition(Y.matrixWorld),M.set(ge,re,.5).applyMatrix4(Y.projectionMatrixInverse).applyMatrix4(Y.matrixWorld).sub(y).normalize(),Math.abs(M.y)<1e-5)return null;let q=(ee-y.y)/M.y;return q<=0?null:{x:y.x+M.x*q,y:y.z+M.z*q,z:ee}}function A(U,j,ee=0){let Y=new E(U,ee,j).project(i.eye),ae=e.host.getBoundingClientRect(),te=e.cv.getBoundingClientRect();return{x:(Y.x+1)/2*te.width+te.left-ae.left,y:(1-Y.y)/2*te.height+te.top-ae.top,front:Y.z<1}}let I=new Map;function O(U,j,ee=160){let Y=U+"|"+j+"|"+ee;if(I.has(Y))return I.get(Y);let ae=window.LFArenaKit;if(!ae)return null;let te=U==="floor"?ae.CATALOG.floors[j]:U==="deck"?ae.CATALOG.decks[j]:U==="walls"?ae.CATALOG.walls[j]:null;if(!te||U==="walls"&&!te.col)return null;if(te.thumb)return I.set(Y,te.thumb),te.thumb;let ge=document.createElement("canvas");ge.width=ge.height=ee;let re=ge.getContext("2d");U==="walls"?Qs(re,ee,{gen:te.gen||"wall",rep:160,base:te.col,tint:te.tint||te.col,joint:te.seam,seam:te.seam,grain:.03},"col",3):Qs(re,ee,Object.assign({},te.tex,{rep:te.tex.rep*.75}),"col",cu(j));let q=ge.toDataURL("image/png");return I.set(Y,q),q}function L(){let U=Math.max(16,Math.round((e.cv&&e.cv.clientWidth||e.host.clientWidth||360)*e.dpr)),j=Math.max(16,Math.round((e.cv&&e.cv.clientHeight||e.host.clientHeight||640)*e.dpr));return[U,j]}function R(){let U=performance.now(),j=[];try{j=e.things?e.things()||[]:[]}catch{j=[]}i.draw({lab:!0,aim:l,px:L(),floor:{x:0,y:0,w:e.W,h:e.H},things:j,light:{lamp:typeof e.lamp=="function"?e.lamp():e.lamp,board:[e.W,e.H]},fx:null}),e.frames++,e.frameMs.push(performance.now()-U),e.frameMs.length>120&&e.frameMs.shift()}function k(U){if(!e.open)return;e.raf=requestAnimationFrame(k);let j=e.last?Math.min(.05,(U-e.last)/1e3):0;e.last=U,e.t+=j,u(j),f(),R()}async function J(U,j={}){e.open&&H();let ee=i.R();if(!ee)throw new Error("the 3D arena has not started");return e.host=U,e.cv=ee.domElement,e.home={parent:e.cv.parentNode,next:e.cv.nextSibling,style:e.cv.getAttribute("style")},e.W=j.W||400,e.H=j.H||800,e.things=j.things||null,e.on=j.on||{},e.lamp=j.lamp||e.lamp,e.dpr=Math.min(2,Math.max(1,j.dpr||window.devicePixelRatio||1)),e.mode="orbit",e.bcam=null,e.fly=null,e.frames=0,e.frameMs=[],U.appendChild(e.cv),e.cv.removeAttribute("style"),e.floorVis=[i.floor().visible,i.shade().visible],i.floor().visible=!1,i.shade().visible=!1,e.open=!0,U.addEventListener("pointerdown",m),U.addEventListener("pointermove",b),U.addEventListener("pointerup",_),U.addEventListener("pointercancel",_),U.addEventListener("wheel",w,{passive:!1}),U.addEventListener("contextmenu",S),j.spec&&await G(j.spec),Object.assign(n,a(),j.from||{}),e.last=0,e.raf=requestAnimationFrame(k),R(),V()}async function G(U){e.spec=U;let j=await i.set(U,{W:e.W,H:e.H}),ee=i.room();return ee&&e.open&&(ee.bake.visible=!0),j}function H(){if(!e.open)return;e.open=!1,cancelAnimationFrame(e.raf),e.raf=0;let U=e.host;U.removeEventListener("pointerdown",m),U.removeEventListener("pointermove",b),U.removeEventListener("pointerup",_),U.removeEventListener("pointercancel",_),U.removeEventListener("wheel",w),U.removeEventListener("contextmenu",S),d.clear(),p=null,e.drag=!1,i.floor().visible=e.floorVis?e.floorVis[0]:!0,i.shade().visible=e.floorVis?e.floorVis[1]:!0;let j=i.room();j&&(j.bake.visible=!1),e.home&&e.home.parent&&(e.home.parent.insertBefore(e.cv,e.home.next&&e.home.next.parentNode===e.home.parent?e.home.next:null),e.home.style!=null&&e.cv.setAttribute("style",e.home.style)),e.host=null}function z(U,j){if(U==="battle"&&j){e.bcam=j;let ee=c(j),Y=e.mode;e.mode="battle",Y==="orbit"&&(e.back={tx:n.tx,tz:n.tz,th:n.th,ph:n.ph,d:n.d},h(ee,650,()=>{e.on.view&&e.on.view("battle")}))}else e.mode==="battle"&&(Object.assign(n,c(e.bcam)),h(e.back||a(),650,()=>{e.on.view&&e.on.view("orbit")})),e.mode="orbit";return e.mode}function V(){let U=e.frameMs.length?e.frameMs.reduce((j,ee)=>j+ee,0)/e.frameMs.length:0;return{open:e.open,view:e.mode,flying:!!e.fly,frames:e.frames,ms:+U.toFixed(2),cam:{tx:+n.tx.toFixed(1),tz:+n.tz.toFixed(1),th:+n.th.toFixed(3),ph:+n.ph.toFixed(3),d:+n.d.toFixed(1)},px:e.cv?[e.cv.width,e.cv.height]:null}}return{open:J,close:H,set:G,view:z,info:V,thumb:O,floorAt:N,project:A,draw:R,home(U=600){e.mode="orbit",h(a(),U)},firstView:()=>a(),fly(U,j=600){h(Object.assign({},n,U),j)},inset(U,j){e.inset=[U||0,j||0]},isOpen:()=>e.open,get orbit(){return Object.assign({},n)},set orbit(U){Object.assign(n,U),f()},get mode(){return e.mode}}}var Al=new E;function pi(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Al.copy(e),Al[n]=0,Al.normalize();let c=.5*a/(a+o),h=1-Al.angleTo(i)/l;return Math.sign(Al[t])===1?h*c:o/(a+o)+c+c*(1-h)}var uu=class i extends Mt{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new E,c=new E,h=new E(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,x=new E,g=.5/a;for(let m=0,b=0;m<u.length;m+=3,b+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/p)){case 0:x.set(1,0,0),d[b+0]=pi(x,c,"z","y",r,n),d[b+1]=1-pi(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),d[b+0]=1-pi(x,c,"z","y",r,n),d[b+1]=1-pi(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),d[b+0]=1-pi(x,c,"x","z",r,e),d[b+1]=pi(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),d[b+0]=1-pi(x,c,"x","z",r,e),d[b+1]=1-pi(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),d[b+0]=1-pi(x,c,"x","y",r,e),d[b+1]=1-pi(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),d[b+0]=pi(x,c,"x","y",r,e),d[b+1]=1-pi(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var lp=i=>()=>(i=(i*9301+49297)%233280)/233280,Ja=(i,e=i)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]};function Tl(i,e,t){let n=new rn(i);return n.colorSpace=e?We:Jt,n.anisotropy=4,t&&(n.wrapS=n.wrapT=Sn,n.repeat.set(t,t)),n}function cp(i=3){let[t,n]=Ja(512),[s,r]=Ja(512),a=lp(i*977+11);n.fillStyle="#b9bdc4",n.fillRect(0,0,512,512),r.fillStyle="rgb(128,128,128)",r.fillRect(0,0,512,512);for(let o=0;o<260;o++){let l=a()*512,c=a()*512,h=14+a()*70,u=a()>.5,f=n.createRadialGradient(l,c,0,l,c,h),d=u?"255,255,255":"12,18,24";f.addColorStop(0,`rgba(${d},${.05+.07*a()})`),f.addColorStop(1,`rgba(${d},0)`),n.fillStyle=f,n.fillRect(l-h,c-h,h*2,h*2);let p=r.createRadialGradient(l,c,0,l,c,h);p.addColorStop(0,`rgba(${u?"70,70,70":"215,215,215"},.16)`),p.addColorStop(1,"rgba(128,128,128,0)"),r.fillStyle=p,r.fillRect(l-h,c-h,h*2,h*2)}for(let o=0;o<900;o++){let l=a()*512,c=a()*512,h=30+a()*160;n.fillStyle=`rgba(${a()>.5?"255,255,255":"0,6,12"},${.02+.05*a()})`,n.fillRect(c,l,h,1)}for(let o=0;o<70;o++){let l=a()*512,c=a()*512,h=a()*6.28,u=8+a()*52;n.strokeStyle=`rgba(255,255,255,${.1+.24*a()})`,n.lineWidth=.6+a(),n.beginPath(),n.moveTo(l,c),n.lineTo(l+Math.cos(h)*u,c+Math.sin(h)*u),n.stroke(),r.strokeStyle="rgba(40,40,40,.5)",r.lineWidth=1,r.beginPath(),r.moveTo(l,c),r.lineTo(l+Math.cos(h)*u,c+Math.sin(h)*u),r.stroke()}for(let o=0;o<60;o++)n.fillStyle=`rgba(8,12,16,${.18+.3*a()})`,n.beginPath(),n.ellipse(a()*512,a()*512,1+a()*4,.8+a()*2,a()*3,0,7),n.fill();return{map:Tl(t,!0,1),rough:Tl(s,!1,1)}}function fu(i,e=1,t={}){let n=i.width,s=i.height,[r,a]=Ja(n,s),o=lp(e*613+5),l=n/100,c=a.createLinearGradient(0,0,0,s);c.addColorStop(0,t.top||"#0d3a37"),c.addColorStop(.55,t.mid||"#0a2e2e"),c.addColorStop(1,t.low||"#051c1e"),a.fillStyle=c,a.fillRect(0,0,n,s);for(let p=0;p<5;p++){a.fillStyle=`rgba(${o()>.5?"20,70,66":"2,12,14"},.4)`;let x=o()*n;a.fillRect(x,0,(3+o()*9)*l,s)}let h=(p,x,g,m)=>{a.fillStyle="rgba(40,96,92,.5)",a.fillRect(p,g,x-p,1.3*l),a.fillStyle="rgba(0,8,9,.6)",a.fillRect(p,g+1.3*l,x-p,2*l);for(let b=p+2*l;b<x-5*l;b+=(6+o()*5)*l){let _=(3.4+o()*2.6)*l,v=(8+o()*9)*l,w=m||(o()<.55?"214,26,150":o()<.5?"96,30,190":"40,190,170");a.fillStyle="rgba(70,130,126,.3)",a.fillRect(b,g-v,_,v),a.fillRect(b+_*.3,g-v*1.28,_*.4,v*.3),a.fillStyle=`rgba(${w},${.42+.3*o()})`,a.fillRect(b,g-v*(.4+.3*o()),_,v*.45)}};for(let p of t.shelves||[[-.05,.24,.34],[.78,1.06,.5],[-.05,.2,.62]])h(p[0]*n,p[1]*n,p[2]*s);let u=(p,x,g,m,b)=>{a.save(),a.translate(p*n,x*s),a.rotate(m),a.fillStyle=`rgba(${b},.85)`,a.fillRect(-g*l/2,-.8*l,g*l,1.6*l),a.restore()};for(let p of t.lamps||[[.1,.16,13,-.06,"255,30,170"],[.9,.24,12,-.5,"214,22,140"]])u(...p);let f=i.getContext("2d");f.imageSmoothingEnabled=!0,f.imageSmoothingQuality="high";let d=r;for(let p of t.soft||[5,9]){let[x,g]=Ja(Math.max(4,Math.round(n/p)),Math.max(4,Math.round(s/p)));g.imageSmoothingQuality="high",g.drawImage(d,0,0,x.width,x.height);let[m,b]=Ja(n,s);b.imageSmoothingQuality="high",b.drawImage(x,0,0,n,s),p!==(t.soft||[5,9])[0]&&(b.globalAlpha=.5),d=m}return f.drawImage(d,0,0),f.globalAlpha=.4,f.drawImage(r,0,0),f.globalAlpha=.55,f.drawImage(d,0,0),f.globalAlpha=1,i}function Ya(i,e,t){let n=(a,o,l,c)=>{let h=i.createRadialGradient(a,o,l*.35,a,o,l);h.addColorStop(0,`rgba(${t},${c})`),h.addColorStop(1,`rgba(${t},0)`),i.fillStyle=h,i.fillRect(a-l,o-l,l*2,l*2)},s=(a,o,l=.34)=>{for(let c=0;c+1<a.length;c++){let[h,u]=a[c],[f,d]=a[c+1],p=Math.hypot(f-h,d-u),x=Math.max(1,Math.round(p/(o*.28)));for(let g=0;g<=x;g++)n(h+(f-h)*g/x,u+(d-u)*g/x,o*(.92+.16*e()),l)}for(let c=0;c<a.length*9;c++){let h=a[Math.floor(e()*a.length)],u=e()*6.28,f=o*(1+2.6*e()*e());i.fillStyle=`rgba(${t},${.25+.4*e()})`,i.beginPath(),i.arc(h[0]+Math.cos(u)*f,h[1]+Math.sin(u)*f,.5+e()*o*.1,0,7),i.fill()}};return{dot:n,line:s,drip:(a,o,l,c)=>{s([[a,o],[a,o+l]],c,.4),n(a,o+l,c*1.5,.8)}}}var er=(i,e,t,n,s,r,a=28)=>Array.from({length:a+1},(o,l)=>{let c=s+(r-s)*l/a;return[i+Math.cos(c)*t,e+Math.sin(c)*n]}),nx={skull(i,e){let t=Ya(i,e,"150,214,208");t.line([...er(128,96,74,66,Math.PI*.86,Math.PI*2.14),[186,142],[170,158],[166,184]],9),t.line([[62,122],[70,142],[86,158],[90,184]],9),t.line([[90,184],[104,176],[116,188],[128,177],[141,189],[153,177],[166,184]],8);for(let n of[99,157])t.line([[n-15,86],[n+15,116]],7),t.line([[n+15,86],[n-15,116]],7);t.line([[122,140],[128,130],[134,140]],5);for(let[n,s]of[[91,34],[109,18],[129,46],[147,20],[166,30]])t.drip(n,186,s,4)},anarchy(i,e){let t=Ya(i,e,"255,22,150");t.line(er(128,128,78,74,.2,Math.PI*2+.05,44),8),t.line([[74,204],[134,36],[176,208]],10),t.line([[50,150],[204,120]],8),t.drip(92,190,40,4),t.drip(168,196,26,4)},bolt(i,e){let t=Ya(i,e,"196,120,255");t.line(er(128,124,82,80,.5,Math.PI*2+.2,44),7),t.line([[152,40],[98,132],[140,128],[104,214]],11),t.drip(104,212,24,4),t.drip(184,182,30,4)},trefoil(i,e){let t=Ya(i,e,"196,255,40");for(let n of[-Math.PI/2,Math.PI/6,Math.PI*5/6])for(let s of[44,60,76])t.line(er(128,124,s,s,n-.46,n+.46,14),9);t.line(er(128,124,9,9,0,Math.PI*2,10),10),t.drip(88,178,34,4),t.drip(170,176,22,4),t.drip(128,60,18,3)},eye(i,e){let t=Ya(i,e,"90,130,255");t.line(er(128,150,92,78,Math.PI*1.14,Math.PI*1.86),8),t.line(er(128,96,92,78,Math.PI*.14,Math.PI*.86),8);for(let n of[8,18,27])t.line(er(128,123,n,n,0,Math.PI*2,18),8);t.drip(104,160,44,4),t.drip(146,162,26,4)},x(i,e){let t=Ya(i,e,"236,240,255");for(let n of[-9,0,9])t.line([[58+n,40],[198+n,214]],10),t.line([[198+n,40],[58+n,214]],10);for(let[n,s]of[[60,30],[76,14],[190,34],[206,18]])t.drip(n,214,s,4)}};function ix(i){let[e,t]=Ja(256);nx[i]&&nx[i](t,lp(i.length*331+7));let n=Tl(e,!0);return n.minFilter=xt,n.generateMipmaps=!1,n}var mi=100,Kt=54,$a=4,Ri=17.5,JS=5.5,eo=47.6,du=250,Or=[1,.06,.62],pu=[.22,.95,.86],Br=(i,e=1)=>new Oe().setRGB(i[0],i[1],i[2],We).multiplyScalar(e),mu="varying vec2 vUv; varying vec3 vP; void main() { vUv = uv; vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",Qa=(i,e,t)=>new mt({transparent:!0,depthWrite:!1,blending:ys,uniforms:{uC:{value:Br(i)},uK:{value:e}},vertexShader:mu,fragmentShader:`uniform vec3 uC; uniform float uK; varying vec2 vUv; varying vec3 vP; void main() { vec2 p = vUv * 2.0 - 1.0; float a; ${t} gl_FragColor = vec4(uC * a * uK, a * uK * 0.4); }`}),ZS="a = max(0.0, 1.0 - length(p)); a = a * a;",$S="vec2 q = vec2(max(0.0, abs(p.x) - 0.62) / 0.38, p.y); a = max(0.0, 1.0 - length(q)); a = a * a * a;",QS=i=>new mt({transparent:!0,depthWrite:!1,side:Nt,uniforms:{uPulse:i,uDim:{value:1},uLong:{value:1},uSeed:{value:0}},vertexShader:mu,fragmentShader:`uniform float uPulse, uDim, uLong, uSeed; varying vec2 vUv;
float ln(float x, float at, float w) { float d = (x - at) / w; return exp(-d * d); }
void main() {
  float x = vUv.x, y = vUv.y, e = min(y, 1.0 - y) * uLong;
  float flow = 0.62 + 0.38 * sin(y * 9.0 + uSeed * 3.1) * sin(y * 23.0 + uSeed * 7.7), ends = exp(-e * 0.11);
  float core = ln(x, 0.22, 0.07) * (0.5 + 0.5 * flow) + ln(x, 0.8, 0.05) * 0.85 + ln(x, 0.52, 0.16) * 0.22 * flow;
  vec3 c = vec3(0.30, 0.92, 0.88) * core * (0.5 + 1.5 * ends) + vec3(0.75, 1.0, 0.98) * ln(x, 0.22, 0.03) * (0.3 + 1.2 * ends);
  c += vec3(0.9, 0.1, 0.6) * ln(x, 0.94, 0.05) * smoothstep(0.35, 0.0, y) * 0.5;
  c *= uDim * (1.0 + uPulse * 1.6);
  float a = 0.34 + 0.4 * core;
  gl_FragColor = vec4(c + vec3(0.02, 0.07, 0.07) * a, min(1.0, a));
}`}),e2=i=>new mt({transparent:!0,depthWrite:!1,blending:ys,uniforms:{uSweep:i,uDim:{value:1}},vertexShader:mu,fragmentShader:`uniform float uSweep, uDim; varying vec2 vUv;
float band(float x, float a, float b, float s) { return smoothstep(a - s, a + s, x) * (1.0 - smoothstep(b - s, b + s, x)); }
void main() {
  float s = vUv.x + (vUv.y - 0.5) * 0.42;
  float a = band(s, 0.07, 0.2, 0.012) * 0.030 + band(s, 0.225, 0.25, 0.008) * 0.024 + band(s, 0.8, 0.86, 0.012) * 0.016;
  a *= smoothstep(0.0, 0.5, vUv.y) * (1.0 - 0.4 * vUv.y);
  float w = mix(-0.5, 1.5, uSweep), on = step(0.001, uSweep) * step(uSweep, 0.999);
  float sw = (band(s, w, w + 0.14, 0.05) * 0.10 + band(s, w + 0.18, w + 0.21, 0.015) * 0.12) * on;
  gl_FragColor = vec4(vec3(0.72, 1.0, 0.97) * (a + sw) * uDim, 0.0);
}`}),t2=i=>new mt({transparent:!0,depthWrite:!1,side:Nt,blending:ys,uniforms:{uHit:i,uTall:{value:1},uDim:{value:1}},vertexShader:mu,fragmentShader:`uniform vec4 uHit; uniform float uTall, uDim; varying vec2 vUv; varying vec3 vP;
void main() {
  vec3 c = vec3(0.10, 0.50, 0.47) * (0.10 + 0.34 * pow(vUv.y, 3.0)) + vec3(0.55, 0.03, 0.34) * 0.16 * pow(1.0 - vUv.y, 4.0);
  c += vec3(0.5, 0.9, 0.88) * 0.05 * (smoothstep(0.30, 0.34, vUv.x + vUv.y * 0.2) - smoothstep(0.46, 0.5, vUv.x + vUv.y * 0.2));
  float age = uHit.z, r = distance(vP.xy, uHit.xy);          // a ring running out through the glass from where it was struck
  float ring = exp(-pow((r - 4.0 - age * 62.0) / (2.2 + age * 7.0), 2.0)) * exp(-age * 6.0) + exp(-r * r / 60.0) * exp(-age * 11.0);
  c += vec3(0.62, 1.0, 0.97) * ring * uHit.w * 1.5;
  gl_FragColor = vec4(c * uDim, 0.0);
}`}),kr=null;function n2(){if(kr)return kr;let i=cp(3),e=cp(8),t=(n,s)=>new ot(Object.assign({color:new Oe(n),metalness:.82,roughness:.8,map:i.map,roughnessMap:i.rough,bumpMap:i.rough,bumpScale:.35,envMapIntensity:1},s));return kr={gun:t(11776688),dark:t(3817543,{roughness:.74}),bolt:t(10133672,{roughness:.5}),hole:new ot({color:461067,roughness:.9}),disc:t(12434877,{map:e.map,roughnessMap:e.rough,bumpMap:e.rough,roughness:.66}),plate:new ot({color:658447,metalness:.3,roughness:.62,roughnessMap:i.rough,envMapIntensity:.5}),slash:new ot({color:Br(Or,.4),emissive:Br(Or,.3),roughness:.5,metalness:.1}),trash:[i,e]}}function sx(){if(kr){for(let i of kr.trash)i.map.dispose(),i.rough.dispose();for(let i of Object.values(kr))i.dispose&&i.dispose();kr=null}}function rx(i,e=.012){let t=i.attributes.position,n=i.attributes.normal,s=i.attributes.uv;if(!s)return i;for(let r=0;r<t.count;r++){let a=Math.abs(n.getX(r)),o=Math.abs(n.getY(r)),l=Math.abs(n.getZ(r)),c=t.getX(r),h=t.getY(r),u=t.getZ(r);s.setXY(r,(l>=a?c:u)*e+.31,(o>l&&o>a?u:h)*e+.17)}return i}var Za=(i,e,t,n,s)=>{let r=new fe(rx(new uu(i,e,t,3,n)),s);return r.castShadow=!1,r.receiveShadow=!0,r};function hp(i,e,t,n){let s=new Aa(i.map(a=>new Ie(a[0],a[1]))),r=new il(s,{depth:e,bevelEnabled:!0,bevelThickness:t,bevelSize:t,bevelSegments:3,curveSegments:6});return new fe(rx(r),n)}function up(i,e,t,n,s=1.15){let r=new tt,a=new fe(new Bt(s,s*1.12,.7,20),i.bolt),o=new fe(new Bt(s*.5,s*.5,.2,6),i.hole),l=new fe(new Ln(s*1.3,.2,6,22),i.hole);return a.rotation.x=o.rotation.x=Math.PI/2,o.position.z=.32,l.position.z=-.3,r.add(a,o,l),r.position.set(e,t,n),r}function i2(i,e,t){let n=new tt,s=new tt,r=(u,f)=>new Ie(u,f),a=new fe(new Ea([r(.01,0),r(e,0),r(e*1.01,.3),r(e*1.01,t*.26),r(e*.985,t*.33),r(e*.95,t*.34)],72),i.disc),o=new fe(new Ea([r(e*.95,t*.5),r(e*.985,t*.5),r(e*.99,t*.56),r(e*.99,t*.9),r(e*.965,t*.985),r(e*.93,t),r(e*.86,t),r(e*.845,t*.975),r(e*.82,t*.975),r(e*.805,t),r(.01,t)],72),i.disc),l=new fe(new Bt(e*.972,e*.972,t*.18,72,1,!0),new bt({color:Br(Or,1.05)}));l.position.y=t*.42;let c=new fe(new Bt(e*1.02,e*1.02,t*.9,72,1,!0),Qa(Or,.5,"a = max(0.0, 1.0 - abs(p.y)); a = a * a * a;"));c.position.y=t*.42,c.renderOrder=4,s.add(o);for(let u=0;u<12;u++){let f=u/12*Math.PI*2,d=new fe(new Mt(u?.9:2.6,t*.22,.5),u?i.hole:i.slash);d.position.set(Math.sin(f)*e*.985,t*.73,Math.cos(f)*e*.985),d.rotation.y=f,s.add(d)}for(let u=0;u<6;u++){let f=(u+.5)/6*Math.PI*2,d=new fe(new Bt(.75,.85,.45,12),i.bolt);d.position.set(Math.sin(f)*e*.7,t+.15,Math.cos(f)*e*.7),s.add(d)}let h=new fe(new _t(e*3.6,e*3.6),Qa(Or,.34,"a = smoothstep(1.0, 0.5, length(p)); a *= a;"));return h.rotation.x=-Math.PI/2,h.position.y=.08,h.renderOrder=1,n.add(a,l,s,c,h),n.traverse(u=>{u.isMesh&&u.material.isMeshStandardMaterial&&(u.castShadow=u.receiveShadow=!0)}),n.userData={turn:s,top:t,r:e,ring:l,light:u=>{l.material.color.copy(Br(Or,1.05*u)),c.material.uniforms.uK.value=.5*u,h.material.uniforms.uK.value=.34*u}},n}function ax(i,e){let t=n2(),n=e.tall,s=new sn,r=new tt,a=e.dim==null?1:e.dim,o={sweep:{value:0},pulseL:{value:0},pulseR:{value:0}};s.environment=i,s.environmentIntensity=.95*(.55+.45*a),s.add(r);let l=[],c=q=>(l.push(q),q),h=Ri,u=n-JS,f=u-h,d=document.createElement("canvas");d.width=240,d.height=Math.round(240*f*1.22/(mi*1.3)),fu(d,e.seed||1);let p=c(Tl(d,!0)),x=new fe(new _t(mi*1.3,f*1.22),c(new bt({map:p,color:new Oe().setScalar(.7+.3*a)})));x.position.set(0,h+f/2,-Kt-2),r.add(x);let g=new fe(new _t(mi*1.1,f),c(Qa(pu,.16*a,"a = max(0.0, 1.0 - length(vec2(p.x * 0.9, (1.0 - p.y) * 0.62))); a *= a;")));g.position.set(0,h+f/2,-Kt-1),r.add(g);let m=new fe(new _t(mi-3,f),c(new bt({color:135183,transparent:!0,opacity:.34,depthWrite:!1})));if(m.position.set(0,h+f/2,-Kt-1.5),r.add(m),e.tag){let q=c(ix(e.tag)),_e=new fe(new _t(36,36),c(new bt({map:q,transparent:!0,opacity:.3,depthWrite:!1})));_e.position.set(e.tagAt?e.tagAt[0]:17,h+f*(e.tagAt?e.tagAt[1]:.74),-Kt-.6),_e.renderOrder=1,r.add(_e)}let b=new fe(new _t(mi,f),c(new wr({color:2056,opacity:.34,depthWrite:!1})));b.position.set(0,h+f/2,-Kt-.4),b.receiveShadow=!0,b.renderOrder=2,r.add(b);let _=new fe(new _t(mi,Kt+2),c(new ot({color:2304302,metalness:.55,roughness:.5,map:t.gun.map,roughnessMap:t.gun.roughnessMap,envMapIntensity:.9})));_.rotation.x=-Math.PI/2,_.position.set(0,h,-Kt/2),_.receiveShadow=!0,r.add(_);let v=new fe(new _t(64,Kt*.7),c(Qa(pu,.2*a,ZS)));v.rotation.x=-Math.PI/2,v.position.set(0,h+.05,-Kt*.5),v.renderOrder=1,r.add(v);let w=new fe(new _t(mi,Kt+2),c(new bt({color:662042,transparent:!0,opacity:.8})));w.rotation.x=Math.PI/2,w.position.set(0,u,-Kt/2),r.add(w);let S=u-3.6,y=-Kt*.42,M=new tt,N=new fe(new Ko(1.25,42,8,20),c(new bt({color:Br([.5,1,.94],2.6*(.45+.55*a))})));N.rotation.z=Math.PI/2;let A=Za(52,2.2,5.4,1,t.dark);A.position.y=2.1,M.add(N,A);for(let q of[-1,1]){let _e=new fe(new Bt(1.7,1.7,2.6,24),t.gun);_e.rotation.z=Math.PI/2,_e.position.x=q*22.6,M.add(_e)}let I=new fe(new _t(74,22),c(Qa(pu,.62*a,$S)));I.position.z=3,I.renderOrder=6,M.add(I),M.position.set(0,S,y),r.add(M);let O=[],L=(q,_e,ve,Me,Se,ie,F,B)=>{let Z=c(QS(F));Z.uniforms.uDim.value=B*(.6+.4*a),Z.uniforms.uLong.value=_e,Z.uniforms.uSeed.value=O.length+(e.seed||1);let X=new fe(new _t(q,_e),Z);return X.position.set(ve,Me,Se),X.rotation.z=ie||0,X.renderOrder=5,r.add(X),O.push(X),X},R=(h+n-3)/2,k=n-3-h;L(3,k,-48.3,R,-.6,Math.PI,o.pulseL,1),L(3,k,48.3,R,-.6,0,o.pulseR,1),L(1.9,k,-48.6,R,-Kt,Math.PI,o.pulseL,.5),L(1.9,k,48.6,R,-Kt,0,o.pulseR,.5),L(2.2,84,0,n-2.1,-.6,Math.PI/2,{value:0},.6),L(1.6,92,0,n-4,-Kt,Math.PI/2,{value:0},.45);let J=new fe(new _t(76,1),c(Qa(Or,.75*a,"a = exp(-p.y * p.y * 7.0) * (smoothstep(0.1, 0.8, abs(p.x)) * 0.85 + 0.15) * smoothstep(1.0, 0.94, abs(p.x));")));J.position.set(0,n-1.4,-.2),J.renderOrder=6,r.add(J);let G=[-1,1].map(q=>{let _e={value:new at(0,0,9,0)},ve=new fe(new _t(Kt,f),c(t2(_e)));ve.material.uniforms.uDim.value=a,ve.rotation.y=q>0?-Math.PI/2:Math.PI/2,ve.position.set(q*eo,h+f/2,-Kt/2),ve.renderOrder=4,r.add(ve);let Me=new fe(new _t(Kt,1.4),c(new bt({color:Br(pu,.3*a),transparent:!0,opacity:.5,side:Nt,depthWrite:!1})));return Me.rotation.y=ve.rotation.y,Me.position.set(q*48.4,h+.7,-Kt/2),r.add(Me),{s:q,hit:_e}}),H=new fe(new _t(94,k),c(e2(o.sweep)));H.position.set(0,R,0),H.renderOrder=8,r.add(H);let z=Za(98,Ri,12,1.2,t.dark);z.position.set(0,Ri/2,-5.2),r.add(z);let V=Za(82,2.3,4,.7,t.gun);V.position.set(0,Ri-1.1,.2);let U=Za(82,3,4,.8,t.gun);U.position.set(0,1.5,.2),r.add(V,U);let j=Za(81,Ri-5.4,1.4,.4,t.plate);j.position.set(0,(Ri+.8)/2,.7),r.add(j);for(let q=0;q<3;q++){let _e=hp([[0,0],[2.6,0],[5.6,5.8],[3,5.8]],.2,.08,t.slash);_e.position.set(26.2+q*4.1,(Ri+.8)/2-2.9,1.5),r.add(_e)}for(let q of[-1,1]){let _e=hp([[0,.4],[2.6,-1.4],[9,-1.4],[9,Ri-3],[6.6,Ri+1.4],[0,Ri+1.4]].map(Se=>[q*(-51+Se[0])*-1,Se[1]]),5,.55,t.gun);_e.position.z=-2.6,r.add(_e);let ve=hp([[0,0],[0,-8.6],[4.2,-8.6],[5.4,-5.6],[8.8,-4.6],[9.8,0],[2.4,0]].map((Se,ie)=>[q*(51-Se[0]-(ie===0?1.8:0)),n+1+Se[1]]),4.4,.5,t.gun);ve.position.z=-2.2,r.add(ve),r.add(up(t,q*46.6,4.6,3.2),up(t,q*46.6,Ri-4.2,3.2),up(t,q*48,n-3,2.9,1.05));let Me=Za(4.6,4.6,3,.8,t.dark);Me.position.set(q*47,n-6,-Kt+1),r.add(Me)}let ee=(e.pedestals||[]).map(q=>{let _e=i2(t,q.r,q.h);return _e.position.set(q.x,h,q.z),_e.userData.light(.55+.45*a),r.add(_e),_e}),Y=new wi(16774376,2.5*a,0,.42,.6,0);Y.position.set(-74,n+96,150),Y.target.position.set(0,h+f*.36,-Kt/2),s.add(Y,Y.target),e.shadows&&(Y.castShadow=!0,Y.shadow.mapSize.set(768,768),Y.shadow.camera.near=60,Y.shadow.camera.far=420,Y.shadow.bias=-6e-4,Y.shadow.normalBias=.25);let ae=new Kn(7337444,1.15*a,150,.5);ae.position.set(0,S-3,y);let te=new Kn(16722600,.85*a,90,.4);te.position.set(34,h+6,-6);let ge=new Hs(13627114,1839152,.42*(.4+.6*a));return s.add(ae,te,ge),{scene:s,group:r,peds:ee,lights:{key:Y,cy:ae,mg:te,hemi:ge},tall:n,floor:h,roof:u,uniforms:o,camera:s2(n),sweep(q){o.sweep.value=q},struck(q,_e,ve,Me,Se){let ie=G[q>0?1:0],F=Me>=0&&Me<1.2;ie.hit.value.set((q>0?1:-1)*(ve+Kt/2),_e-(h+f/2),F?Me:9,F?Se:0),(q>0?o.pulseR:o.pulseL).value=F?Se*Math.exp(-Me*7):0},drop(){for(let q of l)q.dispose();r.traverse(q=>{q.geometry&&q.geometry.dispose()}),Y.shadow&&Y.shadow.map&&Y.shadow.map.dispose()}}}function s2(i){let e=new gs,t=0,n=i*.54,s=du*.5,r=du+Kt+60,a=s/du;return e.matrixAutoUpdate=!1,e.matrixWorldAutoUpdate=!1,e.matrixWorld.makeTranslation(t,n,du),e.matrixWorldInverse.copy(e.matrixWorld).invert(),e.projectionMatrix.makePerspective((-mi/2-$a-t)*a,(mi/2+$a-t)*a,(i+$a-n)*a,(-$a-n)*a,s,r),e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e}var ox="#b02bff",fp=[],Zn=(...i)=>`uV[${fp.push(i)-1}]`,lx=i=>{let e=Math.max(...i),t=e-Math.min(...i),[n,s,r]=i;return[t?((e===n?(s-r)/t:e===s?2+(r-n)/t:4+(n-s)/t)+6)%6:0,e?t/e:0,e]},r2=(i,e,t)=>[5,3,1].map(n=>{let s=(n+i)%6;return t-t*e*Math.max(0,Math.min(s,4-s,1))});function a2(i){let e=s=>lx([1,3,5].map(r=>parseInt(s.slice(r,r+2),16)/255)),t=e(ox),n=e(i||ox);return fp.map(s=>{let r=lx(s);return new E(...r2((r[0]+n[0]-t[0]+6)%6,Math.min(1,r[1]*n[1]/t[1]),r[2]*n[2]/t[2]))})}var o2=`float h1(float n) { return fract(sin(n * 91.345) * 47453.5453); }
float h2(vec2 q) { return fract(sin(dot(q, vec2(127.1, 311.7))) * 43758.5453); }
float n2(vec2 q) { vec2 i = floor(q), f = fract(q); f = f * f * (3.0 - 2.0 * f); return mix(mix(h2(i), h2(i + vec2(1.0, 0.0)), f.x), mix(h2(i + vec2(0.0, 1.0)), h2(i + vec2(1.0, 1.0)), f.x), f.y); }
float g1(float x, float at, float w) { float d = (x - at) / w; return exp(-d * d); }
vec4 over(vec4 a, vec4 b) { return a + b * (1.0 - a.a); }                     // a laid on b (both already times their alpha)
const float IN = 0.865;                                                       // the bore, as wide as the liquid looks through the glass
// one size of bubble rising: cells that drift up, a bubble in some of them
vec3 bubbles(vec2 q, float cell, float speed, float big, float seed, float some) {
  vec2 c = vec2(q.x / cell, (q.y - uTime * speed) / cell / 1.7), i = floor(c); float k = h2(i + seed);
  if (k > some) return vec3(0.0);
  float a = h1(k * 57.0 + seed), r = big * (0.45 + 0.55 * h1(k * 13.0)), x = (i.x + 0.5 + (a - 0.5) * 0.4 + 0.10 * sin(uTime * (1.0 + a) + a * 40.0)) * cell, y = (i.y + 0.5) * cell * 1.7 + uTime * speed;
  if (abs(x) > IN - r - 0.03 || y > uLevel - r) return vec3(0.0);
  float d = length(q - vec2(x, y)) / r, w = uPx / r;
  float body = 1.0 - smoothstep(1.0 - w, 1.0 + w, d), ring = body * smoothstep(0.45, 1.0, d), spot = 1.0 - smoothstep(0.22, 0.4, length((q - vec2(x, y)) / r - vec2(-0.34, 0.36)));
  return vec3(ring, body, spot * body);
}
void main() {
  float x = p.x, y = p.y, foot = max(0.0, 1.0 - y), d = y < 1.0 ? length(vec2(x, y - 1.0)) : abs(x), px = uPx;
  float lip = uLen - y, flare = 0.09 * exp(-lip * lip * 5.0), R = 1.0 + (y > 2.0 ? flare : 0.0);   // its lip turned out a little
  float glass = (1.0 - smoothstep(R - px, R + px, d)) * smoothstep(-px, px, lip), r = min(d / R, 1.0), face = sqrt(max(0.0, 1.0 - r * r));
  // ---------- the light it throws on what is round it ----------
  float near = max(0.0, d - 1.0), lit = smoothstep(uLevel + 1.2, uLevel - 1.2, y);
  vec4 c = vec4(${Zn(.46,.06,.82)} * exp(-near * 3.4) * 0.34 * lit, 0.0) * smoothstep(1.8, 1.2, d);
  if (glass > 0.0) {
    vec4 t = vec4(vec3(0.012, 0.05, 0.052), 1.0) * (0.30 + 0.30 * (1.0 - face));           // empty glass: a breath of dark teal, deeper toward its sides
    float bore = y < 1.0 ? IN - 0.0 : IN;
    // ---------- the liquid ----------
    float rim = pow(clamp(abs(x) / IN, 0.0, 1.0), 9.0) * 0.15, wave = uTilt * x + 0.035 * sin(x * 4.0 + uTime * 2.1) * (0.5 + uBusy) + 0.03 * sin(x * 7.0 - uTime * 3.3) * uBusy;
    float top = uLevel + wave + rim, oval = 0.15 * sqrt(max(0.0, 1.0 - x * x / (IN * IN)));   // the surface, seen a little from above: its near edge lower, its far edge higher
    float inside = 1.0 - smoothstep(bore - px, bore + px, d), under = 1.0 - smoothstep(-px, px, y - (top - oval)), surf = inside * (1.0 - smoothstep(-px, px, y - (top + oval))) * (1.0 - under);
    if (inside > 0.0) {
      float deep = sqrt(max(0.0, 1.0 - d * d / (bore * bore))), down = max(0.0, top - y);
      float sw = n2(vec2(x * 1.5 + 0.6 * sin(y * 0.7 + uTime * 0.3), y * 0.75 - uTime * 0.34)) * 0.62 + n2(vec2(x * 3.1 - uTime * 0.12, y * 1.6 - uTime * 0.55)) * 0.38;   // slow swirls
      vec3 v = mix(${Zn(.2,.012,.42)}, ${Zn(.53,.055,.9)}, smoothstep(0.05, 0.95, deep * (0.62 + 0.55 * sw)));
      v = mix(v, ${Zn(.8,.24,1)}, 0.55 * exp(-down * 0.9) + 0.40 * exp(-y * 0.55) * deep);                    // brighter under its surface and in its foot
      v += ${Zn(.42,.1,.6)} * 0.55 * pow(sw, 3.0) * deep;
      v += ${Zn(.62,.2,.9)} * 0.42 * g1(x, -0.70, 0.10) * smoothstep(0.0, 1.0, down) + ${Zn(.4,.08,.66)} * 0.30 * g1(x, 0.74, 0.06);   // light caught down its sides
      vec3 b = bubbles(p, 0.62, 0.42, 0.115, 3.0, 0.30 + 0.35 * uBusy) + bubbles(p + vec2(0.17, 0.0), 0.40, 0.66, 0.055, 9.0, 0.26 + 0.4 * uBusy) + bubbles(p, 0.95, 0.30, 0.17, 21.0, 0.13);
      v = mix(v, v * 0.75 + ${Zn(.06,0,.12)}, min(1.0, b.y) * 0.5) + ${Zn(.86,.52,1)} * b.x * 0.62 + vec3(1.0, 0.92, 1.0) * b.z * 0.85;
      t = over(vec4(v, 1.0) * inside * under, t);
      float wet = clamp((y - (top - oval)) / max(0.001, 2.0 * oval), 0.0, 1.0);
      vec3 sc = mix(${Zn(.93,.5,1)}, ${Zn(.62,.16,.92)}, wet) + vec3(0.5, 0.4, 0.5) * g1(x, -0.3, 0.16) * 0.8;
      t = over(vec4(sc, 1.0) * surf, t);
      t.rgb += ${Zn(1,.72,1)} * inside * exp(-pow((y - (top - oval)) / 0.035, 2.0)) * 0.55;                 // the bright line of its near edge
      t.rgb += ${Zn(.5,.1,.8)} * inside * (1.0 - under) * exp(-max(0.0, y - top) * 1.3) * 0.16;               // and its glow on the glass over it
    }
    // ---------- the glass over it: bright where it turns away, long reflections of the lab's lamps ----------
    float turn = pow(r, 14.0), wob = 0.02 * sin(y * 0.55) + 0.012 * sin(y * 1.7 + 1.0);
    vec3 tint = mix(vec3(0.62, 0.95, 0.93), ${Zn(.86,.62,1)}, lit);
    float walls = turn * 0.50 + g1(r, 0.885, 0.022) * 0.34 + g1(r, 0.985, 0.02) * 0.30;
    float lamp = g1(x + wob, -0.56, 0.085) * (0.30 + 0.34 * smoothstep(0.35, 0.8, n2(vec2(2.0, y * 0.33)))) + g1(x + wob, -0.40, 0.022) * 0.16 + g1(x - wob, 0.60, 0.035) * 0.22 * (0.4 + 0.6 * n2(vec2(7.0, y * 0.5)));
    lamp *= smoothstep(0.25, 1.4, y) * smoothstep(0.0, 1.2, lip);
    lamp += 0.85 * exp(-pow((x + 0.42) / 0.17, 2.0) - pow((y - 0.52) / 0.10, 2.0));                                  // a glint on its round foot
    t.rgb += tint * walls + vec3(0.95, 0.98, 1.0) * lamp; t.a = min(1.0, t.a + walls * 0.6 + lamp * 0.5);
    t.rgb += vec3(0.80, 1.0, 0.98) * (exp(-pow((lip - 0.10) / 0.06, 2.0)) * 0.8 + exp(-pow((lip - 0.34) / 0.05, 2.0)) * 0.22) * smoothstep(1.2, 0.5, r * 0.8);   // its lip
    c = over(t * glass, c);
  }
  gl_FragColor = vec4(min(c.rgb, vec3(1.0)), min(1.0, c.a + dot(c.rgb, vec3(0.3)) * 0.2));
}`;function cx(i){let e={uV:{value:a2(i)},uLen:{value:30},uLevel:{value:0},uTilt:{value:0},uTime:{value:0},uBusy:{value:0},uPx:{value:.03},uBox:{value:new at(-1.8,-1,1.8,31)}},t=new mt({uniforms:e,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:mn,blendEquation:Yt,blendSrc:Ut,blendDst:fn,vertexShader:"uniform vec4 uBox; varying vec2 p; void main() { p = mix(uBox.xy, uBox.zw, uv); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uLen, uLevel, uTilt, uTime, uBusy, uPx; uniform vec3 uV[${fp.length}]; varying vec2 p;
`+o2}),n=new sn,s=new Dn(-.5,.5,.5,-.5,-1,1),r=new fe(new _t(1,1),t);return r.frustumCulled=!1,n.add(r),{scene:n,cam:s,u:e,drop(){t.dispose(),r.geometry.dispose()}}}var l2=["index","middle","ring","pinky","thumb"],to=(i,e)=>{let t=atob(i),n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return new e(n.buffer)},hx=[.97,.58,.12].map(i=>i<=.04045?i/12.92:((i+.055)/1.055)**2.4);function ux(i,e){let t=i.n,n=to(i.pos,Uint16Array),s=to(i.nrm,Int8Array),r=to(i.ao,Uint8Array),a=to(i.dig,Uint8Array),o=to(i.wt,Uint8Array),l=to(i.idx,Uint16Array).slice(),c=new Float32Array(t*3),h=new Float32Array(t*3),u=new Float32Array(t*3),f=new Float32Array(t);for(let L=0;L<t;L++){for(let R=0;R<3;R++){let k=R?1:-1;c[L*3+R]=k*(i.lo[R]+n[L*3+R]/65535*(i.hi[R]-i.lo[R])),h[L*3+R]=k*s[L*3+R]/127,u[L*3+R]=hx[R]*(.42+.58*r[L]/255)}f[L]=o[L]/255}for(let L=0;L<l.length;L+=3){let R=l[L+1];l[L+1]=l[L+2],l[L+2]=R}let d=i.digits.map(L=>{let R=J=>[-J[0],J[1],J[2]];return{name:L.name,B:R(L.B),u:R(L.u),n:R(L.n),lat:R(L.lat),L:L.L,r:L.r}}),p=new dt,x=new Float32Array(c),g=new Float32Array(h);p.setAttribute("position",new je(x,3)),p.setAttribute("normal",new je(g,3)),p.setAttribute("color",new je(u,3)),p.setIndex(new je(l,1));let m=9,b=-9,_=9,v=-9;for(let L=0;L<t;L++)if(c[L*3+1]<.5){let R=c[L*3],k=c[L*3+2];m=Math.min(m,R),b=Math.max(b,R),_=Math.min(_,k),v=Math.max(v,k)}let w={x:(m+b)/2,z:(_+v)/2,rx:(b-m)/2,rz:(v-_)/2},S=new fe(p,e);S.frustumCulled=!1,S.castShadow=S.receiveShadow=!0;let y=[0,0,0,0,0,0];function M(L,R,k,J,G,H,z,V,U){let j=L.B,ee=L.u,Y=J-j[0],ae=G-j[1],te=H-j[2],ge=Y*ee[0]+ae*ee[1]+te*ee[2];if(ge<=0||Math.abs(R)<1e-4){y[0]=J,y[1]=G,y[2]=H,y[3]=z,y[4]=V,y[5]=U;return}let re=Y*k[0]+ae*k[1]+te*k[2],q=L.L/R,_e=ge/q,ve=Math.cos(_e),Me=Math.sin(_e),Se=(q-re)*Me,ie=q-(q-re)*ve;y[0]=j[0]+Y-ge*ee[0]-re*k[0]+Se*ee[0]+ie*k[0],y[1]=j[1]+ae-ge*ee[1]-re*k[1]+Se*ee[1]+ie*k[1],y[2]=j[2]+te-ge*ee[2]-re*k[2]+Se*ee[2]+ie*k[2];let F=z*ee[0]+V*ee[1]+U*ee[2],B=z*k[0]+V*k[1]+U*k[2],Z=F*ve-B*Me-F,X=F*Me+B*ve-B;y[3]=z+Z*ee[0]+X*k[0],y[4]=V+Z*ee[1]+X*k[1],y[5]=U+Z*ee[2]+X*k[2]}let N=new Float32Array(10).fill(9);function A(L,R){let k=!0;for(let J=0;J<5;J++)(Math.abs(N[J]-L[J])>1e-4||Math.abs(N[J+5]-R[J])>1e-4)&&(k=!1);if(!k){for(let J=0;J<5;J++)N[J]=L[J],N[J+5]=R[J];for(let J=0,G=0;J<t;J++,G+=3){let H=a[J];if(H>4)continue;let z=d[H],V=c[G],U=c[G+1],j=c[G+2],ee=f[J];M(z,R[H],z.lat,V,U,j,h[G],h[G+1],h[G+2]),M(z,L[H],z.n,y[0],y[1],y[2],y[3],y[4],y[5]),x[G]=V+(y[0]-V)*ee,x[G+1]=U+(y[1]-U)*ee,x[G+2]=j+(y[2]-j)*ee,g[G]=h[G]+(y[3]-h[G])*ee,g[G+1]=h[G+1]+(y[4]-h[G+1])*ee,g[G+2]=h[G+2]+(y[5]-h[G+2])*ee}p.attributes.position.needsUpdate=!0,p.attributes.normal.needsUpdate=!0}}function I(L,R,k,J){let G=d[L],H=J*G.L,z=G.B[0]+G.u[0]*H,V=G.B[1]+G.u[1]*H,U=G.B[2]+G.u[2]*H;return M(G,k,G.lat,z,V,U,0,0,1),M(G,R,G.n,y[0],y[1],y[2],0,0,1),[y[0],y[1],y[2]]}function O(L,R,k,J=.35){return d.map((G,H)=>{let z=U=>{let j=1e9;for(let ee=.3;ee<=1.001;ee+=.1){let Y=I(H,U,k[H],ee);j=Math.min(j,Math.hypot(Y[0]-L[0],Y[1]-L[1],Y[2]-L[2]))}return j-R-G.r*.82+J},V=-.4;for(;V<2.4&&z(V)>0;)V+=.02;return Math.min(V,2.4)})}return{mesh:S,digits:d,names:l2,wrist:w,pose:A,along:I,grip:O,tris:l.length/3}}var zr=26,As=28;function fx(i,e){let t=(zr+1)*(As+1),n=new dt,s=new Float32Array(t*3),r=new Float32Array(t*3),a=new Float32Array(t*3),o=[];for(let m=0;m<zr;m++)for(let b=0;b<As;b++){let _=m*(As+1)+b,v=_+As+1;o.push(_,v,_+1,v,v+1,_+1)}for(let m=0;m<=zr;m++)for(let b=0;b<=As;b++){let _=(m*(As+1)+b)*3,v=m/zr,w=.42+.58*Math.min(1,.45+v*1.2);for(let S=0;S<3;S++)a[_+S]=hx[S]*w}n.setAttribute("position",new je(s,3)),n.setAttribute("normal",new je(r,3)),n.setAttribute("color",new je(a,3)),n.setIndex(o);let l=new fe(n,e);l.frustumCulled=!1,l.castShadow=l.receiveShadow=!0;let c=[0,1,2,3].map(()=>new E),h=new E,u=new E,f=new E,d=new E,p=new E,x=i.wrist;function g(m,b,_,v,w){let S=u.set(0,1,0).applyQuaternion(_).clone(),y=b.clone().addScaledVector(new E(x.x,0,x.z).applyQuaternion(_),v),M=Math.max(4,y.distanceTo(m));c[0].copy(m),c[1].copy(m).y+=M*.45,c[3].copy(y).addScaledVector(S,.5*v),c[2].copy(y).addScaledVector(S,-M*.42);let N=Math.min(1.35,Math.max(.72,Math.sqrt(w/M))),A=new E(1,0,0).applyQuaternion(_),I=0;for(let O=0;O<=zr;O++){let L=O/zr,R=1-L,k=R*R*R,J=3*R*R*L,G=3*R*L*L,H=L*L*L;h.set(0,0,0).addScaledVector(c[0],k).addScaledVector(c[1],J).addScaledVector(c[2],G).addScaledVector(c[3],H),p.set(0,0,0).addScaledVector(c[0],-3*R*R).addScaledVector(c[1],3*R*R-6*R*L).addScaledVector(c[2],6*R*L-3*L*L).addScaledVector(c[3],3*L*L);let z=p.length()||1;p.divideScalar(z),f.copy(A).addScaledVector(p,-A.dot(p)).normalize(),d.crossVectors(f,p).normalize();let V=Math.sin(Math.PI*Math.min(1,L*1.04)),U=1+(N-1)*V,j=1.28*R*R*R*R,ee=(x.rx*.985*(1-.1*V)*U+j)*v,Y=(x.rz*.985*(1-.02*V)*U+(x.rx-x.rz)*.7*R*R+j)*v,ae=O?(ee-I)/(z/zr):-.3;I=ee;for(let te=0;te<=As;te++){let ge=te/As*Math.PI*2,re=Math.cos(ge),q=Math.sin(ge),_e=(O*(As+1)+te)*3,ve=re/ee,Me=q/Y,Se=Math.hypot(ve,Me),ie=ve/Se,F=Me/Se;s[_e]=h.x+f.x*re*ee+d.x*q*Y,s[_e+1]=h.y+f.y*re*ee+d.y*q*Y,s[_e+2]=h.z+f.z*re*ee+d.z*q*Y,r[_e]=f.x*ie+d.x*F-p.x*ae,r[_e+1]=f.y*ie+d.y*F-p.y*ae,r[_e+2]=f.z*ie+d.z*F-p.z*ae}}n.attributes.position.needsUpdate=!0,n.attributes.normal.needsUpdate=!0}return{mesh:l,pose:g}}function c2(i){let n=()=>{let g=document.createElement("canvas");return g.width=1024,g.height=512,g},s=n(),r=n(),a=s.getContext("2d",{willReadFrequently:!0}),o=r.getContext("2d");a.fillStyle="#241f2b",a.fillRect(0,0,1024,512),i&&a.drawImage(i,0,0,1024,512);let l=a.getImageData(0,0,1024,512),c=o.createImageData(1024,512),h=l.data,u=c.data,f=83;for(let g=0,m=0;g<512;g++)for(let b=0;b<1024;b++,m+=4){let _=h[m],v=h[m+1],w=h[m+2],S=(_*.3+v*.59+w*.11)/255,y=g<f,M=S>.5||_+v+w<12,N=M?0:Math.min(1,Math.max(0,(_-w-8)/60)),A=M?1:.82+1.5*Math.min(.24,S);if(y){let I=M?1:.7+2.2*S;h[m]=112*I,h[m+1]=116*I,h[m+2]=126*I}else h[m]=122*A+62*N,h[m+1]=22*A+46*N,h[m+2]=196*A;h[m+3]=255,u[m]=0,u[m+1]=y?96:84+120*N,u[m+2]=y?225:0,u[m+3]=255}a.putImageData(l,0,0),o.putImageData(c,0,0);let d=512,p=246;a.fillStyle=a.strokeStyle="#12071c",a.lineCap="round",a.lineJoin="round";for(let g of[-1,1])a.save(),a.translate(d+g*33,p-44),a.rotate(.05),a.beginPath(),a.ellipse(0,0,14.5,35,0,0,7),a.fill(),a.restore();a.lineWidth=12,a.beginPath(),a.moveTo(d-86,p+10),a.bezierCurveTo(d-58,p+84,d+58,p+84,d+86,p+10),a.stroke(),a.lineWidth=9;for(let g of[-1,1])a.beginPath(),a.moveTo(d+g*98,p+15),a.quadraticCurveTo(d+g*88,p+4,d+g*74,p+2),a.stroke();let x=(g,m)=>{let b=new rn(g);return b.colorSpace=m?We:Jt,b.flipY=!1,b.wrapS=Sn,b.anisotropy=8,b};return{map:x(s,!0),rough:x(r,!1)}}var ji=18,Ki=18,h2=1.05,u2=.125;function f2(){let i=(ji+1)*(Ki+1),e=new dt,t=new Float32Array(i*3),n=new Float32Array(i*3),s=new Float32Array(i*3),r=[];for(let c=0;c<ji;c++)for(let h=0;h<Ki;h++){let u=c*(Ki+1)+h,f=u+Ki+1;r.push(u,u+1,f,f,u+1,f+1)}let a=(c,h)=>Math.abs(Math.cos(1.5*(h/Ki*Math.PI*2-c/ji*11)));for(let c=0;c<=ji;c++)for(let h=0;h<=Ki;h++){let u=(c*(Ki+1)+h)*3,f=.35+.65*a(c,h),d=c>ji-2?1.15:1;s[u]=.8*f*d,s[u+1]=.64*f*f*d,s[u+2]=.42*f*f*d}for(let[c,h]of[["position",t],["normal",n],["color",s]])e.setAttribute(c,new je(h,3));e.setIndex(r);let o=new fe(e,new ot({vertexColors:!0,roughness:.85,metalness:0}));o.frustumCulled=!1,o.castShadow=!0;function l(c,h){let u=0,f=1.18,d=0,p=h2/ji;for(let x=0;x<=ji;x++){let g=x/ji,m=g*(.45+.55*g),b=c*m,_=h*m,v=Math.sin(b),w=Math.sin(_),S=Math.sqrt(Math.max(.02,1-v*v*.98-w*w*.98))*(Math.abs(b)>1.57?-1:1),y=Math.hypot(v,S,w);x&&(u+=v/y*p,f+=S/y*p,d+=w/y*p);let M=[v/y,S/y,w/y],N=[M[1],-M[0],0],A=Math.hypot(N[0],N[1])||1;N[0]/=A,N[1]/=A;let I=[M[1]*0-M[2]*N[1],M[2]*N[0]-M[0]*0,M[0]*N[1]-M[1]*N[0]];for(let O=0;O<=Ki;O++){let L=O/Ki*Math.PI*2,R=Math.cos(L),k=Math.sin(L),J=u2*(.8+.2*a(x,O))*(x===ji?.12:x>ji-3?1.12:1),G=(x*(Ki+1)+O)*3,H=N[0]*R+I[0]*k,z=N[1]*R+I[1]*k,V=N[2]*R+I[2]*k;t[G]=u+H*J,t[G+1]=f+z*J,t[G+2]=d+V*J,n[G]=H,n[G+1]=z,n[G+2]=V}}e.attributes.position.needsUpdate=!0,e.attributes.normal.needsUpdate=!0}return{mesh:o,pose:l}}function dx(i){let e=null;i.scene.updateMatrixWorld(!0),i.scene.traverse(d=>{d.isMesh&&!e&&(e=d)});let t=c2(e.material.map&&e.material.map.image),n=new tt,s=new tt,r=new Xt({map:t.map,roughnessMap:t.rough,metalnessMap:t.rough,roughness:1,metalness:1,clearcoat:.85,clearcoatRoughness:.16,envMapIntensity:1,emissive:new Oe(.16,.01,.24),emissiveMap:t.map,emissiveIntensity:1.5}),a=e.geometry.clone(),o=a.attributes.position,l=a.attributes.normal,c=new E,h=new E;for(let d=0;d<o.count;d++){c.fromBufferAttribute(o,d);let p=c.length(),x=c.y/p,g=Math.min(1,Math.max(0,(.87-x)/.05));g&&(h.fromBufferAttribute(l,d).multiplyScalar(1-g).addScaledVector(c,g/p).normalize(),c.multiplyScalar(1+(1/p-1)*g),o.setXYZ(d,c.x,c.y,c.z),l.setXYZ(d,h.x,h.y,h.z))}let u=new fe(a,r);e.matrixWorld.decompose(u.position,u.quaternion,u.scale),u.castShadow=u.receiveShadow=!0;let f=f2();return f.pose(.9,0),n.add(u,f.mesh),s.add(n),{group:s,spin:n,ball:u,fuse:f,drop(){t.map.dispose(),t.rough.dispose(),r.dispose(),a.dispose(),f.mesh.material.dispose(),e.material.map&&e.material.map.dispose()}}}var Ji=4,Ze={let:1.1,wall:1.46,off:1.54,catch:2.2},no=1.7,tr=10.6,El=135,so={x:-17,z:-25,r:17.5,h:6.2},d2=15,Rl=[.6,15.2,0],Gr=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},Cl=(i,e,t)=>i+(e-i)*t,Pl=[[0,-.6,15,5,34,1,0],[.22,-.7,15.1,5,34,1,0],[.8,-3,8.8,18,25,1.03,0],[.95,-3.2,8,19,25,1.04,0],[1.1,-.2,15.2,4,47,.5,.2],[1.24,2.6,18,-15,60,-.22,.8],[1.38,3.9,18,-26,62,-.3,1],[1.72,-.6,14,1,48,.12,.6],[2,4,18.4,-13,50,-.14,1],[2.2,1.8,16.4,-7,45,.16,.8],[2.38,-3.2,11.2,16,34,1,0],[2.64,-1.2,14.8,6,34,1,0],[3.1,-.6,15,5,34,1,0]];function p2(i){let e=Pl.length,t=r=>Pl[(r%e+e)%e][0]+Ji*Math.floor(r/e),n=r=>Pl[(r%e+e)%e][i],s=Pl.map((r,a)=>{let o=(n(a)-n(a-1))/(t(a)-t(a-1)),l=(n(a+1)-n(a))/(t(a+1)-t(a));return o*l<=0?0:2*o*l/(o+l)*1.12});return r=>{r=(r%Ji+Ji)%Ji;let a=e-1;for(;a>0&&Pl[a][0]>r;)a--;let o=t(a),l=t(a+1),c=l-o,h=(r-o)/c,u=s[a]*c,f=s[(a+1)%e]*c,d=h*h,p=d*h;return(2*p-3*d+1)*n(a)+(p-2*d+h)*u+(3*d-2*p)*n(a+1)+(p-d)*f}}var io=[1,2,3,4,5,6].map(p2),Yi=(i,e,t,n,s)=>{let r=i-e;return r<0||r>s?0:Math.sin(r*t*Math.PI*2)*Math.exp(-r*n)*(1-Gr(s*.6,s,r))};function dp(i){let e=ux(i.hand,i.rubber),t=fx(e,i.rubber),n=dx(i.bomb),s=new tt,r=new tt;e.mesh.scale.setScalar(no),r.add(e.mesh),s.add(r,t.mesh,n.group);let a=tr/no,o=3.1;Rl[2]=o+a*.93;let l=[.12,.1,.1,.12,.1],c=e.grip(Rl,a,[0,0,0,0,0]),h=i.floor+so.h,u=new E(so.x,h+.6,so.z),f=new Ct,d=new un,p=new E,x=new E;function g(q){let _e=io[0](q)+1.7*Yi(q,Ze.let+.16,3.1,4.6,.8)*.5+1.5*Yi(q,Ze.catch+.22,3,3.6,1.3),ve=io[1](q)+1.6*Yi(q,Ze.catch+.2,3.4,3.8,1.3)+.35*Math.sin(q/Ji*Math.PI*4),Me=io[2](q)+5*Yi(q,Ze.catch+.24,2.9,3.2,1.4)+.8*Math.sin(q/Ji*Math.PI*4+1),Se=io[3](q);return{x:so.x+_e,y:h+ve,z:so.z,lean:Me*Math.PI/180,yaw:Se*Math.PI/180}}let m=(q,_e)=>_e.setFromEuler(d.set(.06,q.yaw,0,"YXZ")).premultiply(b.setFromAxisAngle(_,q.lean)),b=new Ct,_=new E(0,0,1),v=(q,_e)=>{let ve=g(q);return m(ve,w),_e.set(Rl[0],Rl[1],Rl[2]).multiplyScalar(no).applyQuaternion(w).add(S.set(ve.x,ve.y,ve.z))},w=new Ct,S=new E,y=v(Ze.let,new E),M=v(Ze.catch,new E),N=eo-tr,A=Ze.catch-Ze.let,I=(M.y-y.y)/A+El*A/2,O=(N-y.x)/(Ze.wall-Ze.let),L=(N-M.x)/(Ze.catch-Ze.off),R=Ze.off-Ze.wall,k=R*L/(L+O),J=O*k*2/Math.PI;function G(q,_e){let ve=q-Ze.let,Me=y.y+I*ve-El*ve*ve/2,Se=Cl(y.z,M.z,Gr(0,1,ve/A)),ie=q<Ze.wall?y.x+O*ve:q<Ze.off?N+J*(q-Ze.wall<k?Math.sin((q-Ze.wall)/k*Math.PI/2):Math.cos((q-Ze.wall-k)/(R-k)*Math.PI/2)):N-L*(q-Ze.off);return _e.set(ie,Me,Se)}let H={y:y.y+I*(Ze.wall-Ze.let)-El*(Ze.wall-Ze.let)**2/2,z:Cl(y.z,M.z,Gr(0,1,(Ze.wall-Ze.let)/A))},z=-.7;function V(q){let _e=g(q).lean,ve=g(Ze.let).lean+z,Me=g(Ze.catch).lean+z+Math.PI*2;if(q<=Ze.let||q>=Ze.catch)return _e+z;if(q<Ze.wall)return Cl(ve,.02,1-(1-(q-Ze.let)/(Ze.wall-Ze.let))**1.15);if(q<Ze.off)return Cl(.02,.2,(q-Ze.wall)/R);let Se=(q-Ze.off)/(Ze.catch-Ze.off);return Cl(.2,Me,Se*(1.08-.08*Se))}let U=[0,0,0,0,0],j=[0,0,0,0,0],ee=[0,.012,.028,.045,-.012],Y=[.14,.02,-.12,-.2,.16],ae={t:0,ball:new E,held:!0,curl:U,squash:1,lean:0};function te(q){q=(q%Ji+Ji)%Ji;let _e=g(q);m(_e,f),r.position.set(_e.x,_e.y,_e.z),r.quaternion.copy(f),t.pose(u,r.position,f,no,d2);let ve=(v(q+.02,p).x-v(q-.02,x).x)/.04,Me=.1*Yi(q,Ze.catch+.12,6,7,.7)+.16*Yi(q,Ze.let+.1,5,6,.6);for(let Le=0;Le<5;Le++){let Ge=io[4](q-ee[Le]),W=l[Le],$=(1-Math.min(1,Math.max(0,Ge)))*Math.max(-.35,Math.min(.5,-ve*.0016)),ye=Le<4?Gr(0,.11,q-3.3-(3-Le)*.085)*(1-Gr(.12,.2,q-3.3-(3-Le)*.085)):0;U[Le]=W+(c[Le]-W)*Ge+$*(Le===4?.4:1)+Me*(Le===4?.5:1)-.42*ye,j[Le]=Y[Le]*io[5](q-ee[Le])}e.pose(U,j);let Se=q>Ze.let&&q<Ze.catch,ie=ae.ball;Se?G(q,ie):v(q,ie);let F=1,B=0;if(q>=Ze.wall&&q<=Ze.off)F=Math.max(.5,(eo-ie.x)/tr);else if(q>Ze.off&&q<Ze.off+.5&&Se)F=1+.13*Math.sin((q-Ze.off)*Math.PI*2*7.5)*Math.exp(-(q-Ze.off)*8);else if(q>Ze.let&&q<Ze.wall)F=1+.07*Gr(Ze.let,Ze.let+.08,q)*(1-Gr(Ze.wall-.06,Ze.wall,q)),B=Math.atan2(I-El*(q-Ze.let),O);else if(q>=Ze.catch){let Le=q-Ze.catch;F=1-.2*Math.sin(Math.min(1,Le/.16)*Math.PI)*(Le<.16?1:0)+.07*Yi(q,Ze.catch+.16,6,7,.7),B=.5}let Z=1/Math.sqrt(F),X=V(q);n.group.position.copy(ie),n.group.rotation.set(0,0,B),n.group.scale.set(tr*F,tr*Z,tr*Z),n.spin.rotation.set(0,.16,X-B,"ZYX");let be=(V(q-.03)-V(q-.06))/.03,ce=Math.abs(be)>30?0:be,Pe=Math.max(-1.1,Math.min(1.1,ce*.085));return n.fuse.pose(.85+Pe+.5*Yi(q,Ze.wall+.02,5,5,.6)+.55*Yi(q,Ze.catch+.03,4.2,4.5,1.1),.25+.3*Yi(q,Ze.catch+.05,3.4,4,1.2)),i.struck(1,H.y,H.z,q-Ze.wall,1),ae.t=q,ae.held=!Se,ae.squash=F,ae.lean=_e.lean,ae}function ge(q){te(q);let _e=[1e9,-1e9,1e9,-1e9,-1e9];s.updateMatrixWorld(!0);for(let ve of[e.mesh,t.mesh]){let Me=ve.geometry.attributes.position;for(let Se=0;Se<Me.count;Se+=3)p.fromBufferAttribute(Me,Se).applyMatrix4(ve.matrixWorld),_e[0]=Math.min(_e[0],p.x),_e[1]=Math.max(_e[1],p.x),_e[2]=Math.min(_e[2],p.z),_e[3]=Math.max(_e[3],p.z),_e[4]=Math.max(_e[4],p.y)}return _e}function re(q){te(q);let _e=[];for(let ve=0;ve<5;ve++){let Me=1e9;for(let Se=.2;Se<=1.001;Se+=.1){let ie=e.along(ve,U[ve],j[ve],Se);p.set(ie[0],ie[1],ie[2]).multiplyScalar(no).applyQuaternion(r.quaternion).add(r.position),Me=Math.min(Me,p.distanceTo(ae.ball))}_e.push(Me-tr-e.digits[ve].r*no*.82)}return _e}return{group:s,loop:Ji,at:te,gaps:re,reach:ge,marks:Ze,r:tr,seat:q=>v(q,new E).toArray(),fly:q=>G(q,new E).toArray(),speed:{out:[O,I],back:[-L,I-El*A]},shut:c,drop(){n.drop(),e.mesh.geometry.dispose()}}}dp.pedestals=[so,{x:26,z:-25,r:14,h:5.2}];var mp=14,m2=17,gp={x:0,z:-27,r:25,h:7},g2=Math.PI*2,pp=(i,e,t)=>{let n=Math.abs((i-e+1.5)%1-.5),s=Math.min(1,Math.max(0,1-n/t));return s*s*(3-2*s)},x2=i=>{let e=i/mp;return[pp(e,.2,.13),pp(e,.5,.14),pp(e,.8,.13)]},b2=`
uniform vec4 uForm; uniform float uTurn;
float lfR(vec3 n) {                      // how far out its skin is, that way
  float a = atan(n.x, n.y), w = uTurn;
  float r = 1.0 + 0.055 * sin(n.x * 3.1 + w * 2.0) * sin(n.y * 3.7 - w * 3.0) + 0.045 * sin(n.z * 4.3 + n.x * 2.0 + w * 4.0) + 0.03 * sin(n.y * 7.0 + n.z * 5.0 - w * 5.0);
  float star = pow(0.5 + 0.5 * cos(a * 5.0 + sin(w) * 0.35), 2.2) * (1.0 - n.z * n.z);
  vec3 q = n; float c = 0.0; const float G = 2.39996;
  if (uForm.y > 0.001) for (int i = 0; i < 26; i++) { float y = 1.0 - (float(i) + 0.5) / 13.0, s = sqrt(1.0 - y * y), f = float(i) * G + w; c = max(c, dot(n, vec3(cos(f) * s, y, sin(f) * s))); }
  float burr = pow(smoothstep(0.80, 1.0, c), 2.4);
  float tall = abs(n.y); r = mix(r, r * 0.78 + 0.72 * star, uForm.x); r = mix(r, r * 0.80 + 0.62 * burr, uForm.y);
  r = mix(r, min(1.52 / max(tall, 0.001), 0.62 / max(length(n.xz), 0.001)) * 0.16 + (0.60 + 0.86 * pow(tall, 3.0)) * 0.86 + 0.05 * sin(n.y * 16.0 + w * 6.0), uForm.z * 0.9);
  return r;
}
vec3 lfP(vec3 n) { return n * lfR(n); }
`;function gu(i){let e=new tt,t={value:new at},n={value:0},s=i.floor+gp.h,r=s+(i.roof-s)*.46,a=Math.min(m2,(i.roof-s)*.27),o=new Xt({color:328713,metalness:.25,roughness:.13,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.25});o.onBeforeCompile=u=>{u.uniforms.uForm=t,u.uniforms.uTurn=n,u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
`+b2).replace("#include <beginnormal_vertex>",`vec3 lfN = normalize(position), lfT = normalize(abs(lfN.y) < 0.9 ? cross(vec3(0.0, 1.0, 0.0), lfN) : cross(vec3(1.0, 0.0, 0.0), lfN)), lfB = cross(lfN, lfT);
        vec3 lf0 = lfP(lfN), objectNormal = normalize(cross(lfP(normalize(lfN + lfT * 0.02)) - lf0, lfP(normalize(lfN + lfB * 0.02)) - lf0));`).replace("#include <begin_vertex>","vec3 transformed = lf0;"),u.fragmentShader=u.fragmentShader.replace("#include <opaque_fragment>",`float lfE = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 2.6); outgoingLight += vec3(0.62, 0.50, 1.0) * lfE * 1.15; // the light behind it, round its edge
        #include <opaque_fragment>`)},o.customProgramCacheKey=()=>"case:mystery";let l=new fe(new Hn(1,96,72),o);l.scale.setScalar(a),l.position.set(0,r,gp.z),l.frustumCulled=!1,e.add(l);let c=new mt({transparent:!0,depthWrite:!1,blending:ys,uniforms:{uK:{value:1},uW:{value:0}},vertexShader:"varying vec2 p; void main() { p = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec2 p; uniform float uK, uW; void main() { float d = length(p), a = atan(p.y, p.x), s = 0.86 + 0.09 * sin(a * 3.0 + uW) * sin(a * 2.0 - uW * 2.0) + 0.04 * sin(a * 5.0 + uW * 3.0), e = smoothstep(1.0, 0.0, d / s); gl_FragColor = vec4((vec3(0.42, 0.20, 1.0) * e * e * 0.85 + vec3(0.95, 0.92, 1.0) * pow(e, 5.0) * 1.5) * uK, 1.0); }"}),h=new fe(new _t(a*6.4,a*6.4),c);return h.position.set(0,r,-Kt+1.5),h.renderOrder=2,e.add(h),{group:e,loop:mp,at(u){let f=u/mp,d=f*g2,[p,x,g]=x2(u);t.value.set(p,x,g,0),n.value=d,l.rotation.set(.16*Math.sin(d*2),.5*Math.sin(d)+p*.15,.12*Math.sin(d*3)),l.position.y=r+a*.07*Math.sin(d*4);let m=1+.02*Math.sin(d*6);l.scale.set(a*m,a/m,a*m),c.uniforms.uK.value=.85+.15*Math.sin(d*5),c.uniforms.uW.value=d},drop(){l.geometry.dispose(),h.geometry.dispose(),o.dispose(),c.dispose()}}}gu.pedestals=[gp];gu.shadows=!1;var v2={catch:dp,mystery:gu},xp={one:[{x:0,z:-26,r:26,h:6.6}],two:[{x:-22,z:-26,r:18.5,h:6},{x:22,z:-26,r:17,h:6}]},px=/float depth = texture2D\( shadowMap, shadowCoord\.xy \)\.r;[\s\S]*?#endif/;if(!px.test(ft.shadowmap_pars_fragment))throw new Error("three has changed its plain shadows: tools/arena3d/cases/index.mjs");ft.shadowmap_pars_fragment=ft.shadowmap_pars_fragment.replace(px,`vec2 lfP = shadowCoord.xy * shadowMapSize - 0.5, lfB = floor( lfP ), lfF = lfP - lfB; vec4 lfX = vec4( 1.0 - lfF.x, 1.0, 1.0, lfF.x ), lfY = vec4( 1.0 - lfF.y, 1.0, 1.0, lfF.y ); shadow = 0.0;
				for ( int j = 0; j < 4; j ++ ) for ( int i = 0; i < 4; i ++ ) shadow += lfX[ i ] * lfY[ j ] * step( shadowCoord.z, texture2D( shadowMap, ( lfB + vec2( float( i ), float( j ) ) - 0.5 ) / shadowMapSize ).r ) / 9.0;`);function y2(i){let e=new sn,t=(r,a,o,l,c,h,u,f)=>{let d=new fe(new Mt(h,u,f),new bt({color:new Oe(r).multiplyScalar(a)}));d.position.set(o,l,c),d.lookAt(0,0,0),e.add(d)};e.add(new fe(new Hn(40,16,12),new bt({color:new Oe(1779497),side:jt}))),t(16774894,26,-14,17,19,9,5.5,.2),t(15266559,5,19,9,18,3,13,.2),t(8387824,8,0,21,-4,20,1.8,.2),t(14674672,1.7,0,24,8,34,16,.2),t(16722598,4.5,21,-7,4,1.6,12,.2),t(16722598,2.4,-20,-9,2,1.4,9,.2),t(10134700,1.5,0,2,27,36,12,.2),t(1583148,1,0,-20,0,30,.4,30);let n=new Vi(i),s=n.fromScene(e,.015).texture;return n.dispose(),e.traverse(r=>{r.isMesh&&(r.geometry.dispose(),r.material.dispose())}),s}function mx({rubber:i,b64:e}){return async function(n){let s=new qs({canvas:n.canvas,alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,powerPreference:"high-performance"});s.setPixelRatio(1),s.outputColorSpace=We,s.toneMapping=Bi,s.toneMappingExposure=1.08,s.setClearColor(0,0),s.autoClear=!1,s.shadowMap.enabled=!0,s.shadowMap.type=bf;let r=!1,a=null,o=null,l=1,c=0,h=0,u=y2(s),f=cx(n.liquid),d=Object.assign(i(),{emissiveIntensity:.07,clearcoatRoughness:.09,roughness:.4,envMapIntensity:1}),p=await new Ai().parseAsync(e(n.models.bomb),""),x=n.cases.map((A,I)=>({c:A,i:I,t:0,box:null,stage:null,ex:null,on:!1,drawn:0})),g=new mt({name:"case:lay",uniforms:{uPic:{value:null},uPart:{value:new Ie(1,1)}},depthTest:!1,depthWrite:!1,transparent:!0,blending:mn,blendEquation:Yt,blendSrc:Ut,blendDst:fn,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy * 2.0, 0.0, 1.0); }",fragmentShader:`uniform sampler2D uPic; uniform vec2 uPart; varying vec2 vUv; void main() { gl_FragColor = texture2D(uPic, vUv * uPart); gl_FragColor.a = min(1.0, gl_FragColor.a); float l = dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722)); gl_FragColor.rgb = max(vec3(0.0), mix(vec3(l), gl_FragColor.rgb, 0.83));
#ifdef TONE_MAPPING
gl_FragColor.rgb = toneMapping(gl_FragColor.rgb);
#endif
#include <colorspace_fragment>
}`}),m=new sn,b=new Dn(-.5,.5,.5,-.5,-1,1),_=new fe(new _t(1,1),g);_.frustumCulled=!1,m.add(_);function v(A,I){let O=A.c,L=v2[O.exhibit];A.stage&&(A.ex&&A.ex.drop(),A.stage.drop()),A.stage=ax(u,{tall:I,tag:O.tag,tagAt:O.tagAt,seed:A.i+2,dim:L?1:O.dim==null?.72:O.dim,shadows:!!L&&L.shadows!==!1,pedestals:L?L.pedestals||xp.one:xp[O.pedestals]||xp.one}),A.ex=L?L({floor:A.stage.floor,roof:A.stage.roof,wall:eo,wide:mi,rubber:d,hand:n.hand,bomb:p,struck:A.stage.struck}):null,A.ex&&A.stage.group.add(A.ex.group)}function w(A){o=A,l=n.pixels||2;let I=n.canvas,O=Math.round(A.w*l),L=Math.round(A.h*l);(I.width!==O||I.height!==L)&&s.setSize(O,L,!1);let R=1,k=1;x.forEach((H,z)=>{let V=A.cases[z],U=V.w/mi,j=$a*U,ee=V.h/U;(!H.stage||Math.abs(H.stage.tall-ee)>.05)&&v(H,ee);let Y=Math.round((V.x-j)*l),ae=Math.round((V.y-j)*l),te=Math.round((V.w+2*j)*l),ge=Math.round((V.h+2*j)*l);H.box={x:Y,y:ae,w:te,h:ge,top:V.y-j,bottom:V.y+V.h+j,glass:[V.y+7*U,V.y+V.h-22*U]},R=Math.max(R,te),k=Math.max(k,ge)}),(!a||a.width!==R||a.height!==k)&&(a&&a.dispose(),a=new hn(R,k,{type:Tn,samples:4,minFilter:xt,magFilter:xt,generateMipmaps:!1}),g.uniforms.uPic.value=a.texture);let J=A.tube,G=J.w/2;f.r=G,f.u.uLen.value=J.h/G,f.u.uPx.value=.75/(G*l)}async function S(){s.setRenderTarget(a);for(let A of x)s.compileAsync&&await s.compileAsync(A.stage.scene,A.stage.camera);s.setRenderTarget(null)}function y(A){let I=A.box,O=A.stage;if(A.drawn++,A.ex)A.ex.at(A.t%A.ex.loop);else{O.peds.forEach((k,J)=>{k.userData.turn.rotation.y=A.t*(J?-.24:.24)+A.i});let R=(A.t+3.4*A.i+2.6)%7.5;O.sweep(R<2.2?R/2.2:0)}a.viewport.set(0,0,I.w,I.h),a.scissor.set(0,0,I.w,I.h),a.scissorTest=!0,s.setRenderTarget(a),s.clear(!0,!0,!1),s.render(O.scene,O.camera),h+=s.info.render.calls,s.setRenderTarget(null);let L=n.canvas.height-I.y-I.h;s.setViewport(I.x,L,I.w,I.h),s.setScissor(I.x,L,I.w,I.h),s.setScissorTest(!0),g.uniforms.uPart.value.set(I.w/a.width,I.h/a.height),s.render(m,b)}let M=0;function N(A){if(r||!o)return;let I=M?Math.min(.05,Math.max(0,(A.now-M)/1e3)):0;M=A.now,c++,h=0,s.setRenderTarget(null),s.setScissorTest(!1),s.setViewport(0,0,n.canvas.width,n.canvas.height),s.clear(!0,!1,!1);for(let G of x)G.on=G.box.glass[1]>A.top&&G.box.glass[0]<A.bottom,G.on&&!A.hold&&(G.t+=I),G.box.bottom>A.top-(A.spare||0)&&G.box.top<A.bottom+(A.spare||0)&&y(G);let O=o.tube,L=f.r,R=.8*L,k=Math.max(O.y-R,A.top-(A.spare||0)),J=Math.min(O.y+O.h+R,A.bottom+(A.spare||0));if(J>k){let G=Math.round((O.x-R)*l),H=Math.round((O.x+O.w+R)*l),z=Math.round(k*l),V=Math.round(J*l),U=(O.x+L)*l,j=(O.y+O.h)*l,ee=f.u;ee.uBox.value.set((G-U)/(L*l),(j-V)/(L*l),(H-U)/(L*l),(j-z)/(L*l)),ee.uLevel.value=A.level*O.h/L,ee.uTilt.value=A.tilt||0,ee.uBusy.value=A.busy||0,ee.uTime.value=A.now/1e3%600,s.setViewport(G,n.canvas.height-V,H-G,V-z),s.setScissor(G,n.canvas.height-V,H-G,V-z),s.setScissorTest(!0),s.render(f.scene,f.cam)}s.setScissorTest(!1)}return{layout:w,ready:S,draw:N,units:x,rest(){M=0},info:()=>({frames:c,calls:h,programs:s.info.programs.length,textures:s.info.memory.textures,cases:x.map(A=>({id:A.c.id,t:A.t,on:A.on,drawn:A.drawn,exhibit:A.ex?A.c.exhibit:null}))}),close(){if(!r){r=!0;for(let A of x)A.ex&&A.ex.drop(),A.stage&&A.stage.drop();a&&a.dispose(),f.drop(),u.dispose(),g.dispose(),d.dispose(),sx(),s.setSize(1,1,!1),s.dispose(),setTimeout(()=>s.forceContextLoss(),120)}}}}}var gx=(i,e)=>fu(i,5,e);var On={at:[0,3.7,12],to:[0,1.75,0],fov:41,over:1.2,w:964,h:2096},xu=.46,bp=Math.atan2(On.at[1]-On.to[1],On.at[2]),yx=Math.tan(On.fov*Math.PI/360),xx=.5+Math.tan(Math.atan2(On.at[1],On.at[2])-bp)/yx/2,_2=On.at[2]*Math.cos(bp)+On.at[1]*Math.sin(bp),M2={small:2.1,large:2.45,advanced:2.15},bx=900;function w2(){let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t={};e.globalCompositeOperation="lighter";let n=(c,h,u,f,d,p)=>{t[c]=[(h+1)/1024,(u+1)/1024,(f-2)/1024,(d-2)/1024],e.save(),e.beginPath(),e.rect(h,u,f,d),e.clip(),e.translate(h+f/2,u+d/2),p(f/2,d/2),e.restore()},s=c=>h=>{let u=e.createRadialGradient(0,0,0,0,0,h);for(let[f,d]of c)u.addColorStop(f,`rgba(255,255,255,${d})`);e.fillStyle=u,e.fillRect(-h,-h,2*h,2*h)};n("halo",512,0,256,256,s([[0,.85],[.1,.6],[.3,.25],[.6,.07],[1,0]])),n("core",768,0,256,256,s([[0,1],[.18,.82],[.45,.25],[1,0]])),n("ring",512,256,256,256,s([[0,0],[.66,0],[.84,.8],[.9,.5],[1,0]])),n("bokeh",768,256,128,128,s([[0,.3],[.7,.36],[.87,.44],[.96,.12],[1,0]])),n("spark",896,256,128,128,s([[0,1],[.14,.9],[.4,.26],[1,0]])),n("puff",768,384,128,128,s([[0,.5],[.45,.24],[1,0]])),n("soft",896,384,128,128,s([[0,1],[.35,.72],[.7,.24],[1,0]])),n("star",256,512,128,128,c=>{s([[0,.8],[.3,.2],[.6,0]])(c);let h=e.createRadialGradient(0,0,0,0,0,c);h.addColorStop(0,"#fff"),h.addColorStop(.5,"rgba(255,255,255,.4)"),h.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=h,e.beginPath();for(let u=0;u<8;u++){let f=Math.PI/4*u,d=u%2?.1*c:c;e.lineTo(Math.cos(f)*d,Math.sin(f)*d)}e.closePath(),e.fill()});let r=(c,h)=>(u,f)=>{e.globalCompositeOperation="source-over";let d=e.createLinearGradient(-u,0,u,0);for(let[x,g]of h)d.addColorStop(x,`rgba(255,255,255,${g})`);e.fillStyle=d,e.fillRect(-u,-f,2*u,2*f),e.globalCompositeOperation="destination-in";let p=e.createLinearGradient(0,-f,0,f);for(let[x,g]of c)p.addColorStop(x,`rgba(0,0,0,${g})`);e.fillStyle=p,e.fillRect(-u,-f,2*u,2*f)};n("beam",0,512,256,512,(c,h)=>{e.globalCompositeOperation="source-over";for(let u=-h;u<h;u++){let f=(u+h)/(2*h),d=c*(.97-.42*f),p=Math.pow(f,1.25),x=e.createLinearGradient(-d,0,d,0);x.addColorStop(0,"rgba(255,255,255,0)"),x.addColorStop(.25,`rgba(255,255,255,${.35*p})`),x.addColorStop(.5,`rgba(255,255,255,${.9*p})`),x.addColorStop(.75,`rgba(255,255,255,${.35*p})`),x.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=x,e.fillRect(-d,u,2*d,1)}}),n("flare",256,896,768,128,r([[0,0],[.42,.05],[.5,1],[.58,.05],[1,0]],[[0,0],[.3,.3],[.5,1],[.7,.3],[1,0]]));let a=7919,o=()=>(a=a*16807%2147483647)/2147483647;n("rays",0,0,512,512,()=>{for(let c=0;c<17;c++){let h=(c+o()*.7)*2*Math.PI/17,u=.05+.13*o()**2,f=250*(.55+.45*o()),d=.3+.7*o(),p=e.createRadialGradient(0,0,0,0,0,f);p.addColorStop(0,`rgba(255,255,255,${.12*d})`),p.addColorStop(.3,`rgba(255,255,255,${.07*d})`),p.addColorStop(.65,`rgba(255,255,255,${.025*d})`),p.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=p;for(let x=1;x<=9;x++){let g=u*x/9;e.beginPath(),e.moveTo(0,0),e.arc(0,0,f,h-g,h+g),e.closePath(),e.fill()}}});let l=new rn(i);return l.flipY=!1,l.generateMipmaps=!0,l.minFilter=dn,l.magFilter=xt,{t:l,at:t}}var bu=class{constructor(e,t){let n=this.g=new bs,s=(r,a)=>{let o=new Vn(new Float32Array(bx*a),a);return o.setUsage(Ms),n.setAttribute(r,o),o};n.setAttribute("position",new je(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),3)),n.setIndex([0,2,1,0,3,2]),this.box=s("aBox",4),this.uv=s("aUv",4),this.ink=s("aInk",4),this.how=s("aHow",3),this.n=0,this.m=new mt({name:"kit:lights",uniforms:{uMap:{value:e.t},uView:t},depthTest:!1,depthWrite:!1,transparent:!0,blending:mn,blendEquation:Yt,blendSrc:Ut,blendDst:fn,vertexShader:"attribute vec4 aBox, aUv, aInk; attribute vec3 aHow; uniform vec2 uView; varying vec2 vUv; varying vec4 vInk; varying vec2 vHow; void main() { float s = sin(aHow.x), c = cos(aHow.x); vec2 p = position.xy * aBox.zw; p = vec2(c * p.x - s * p.y, s * p.x + c * p.y) + aBox.xy; vUv = aUv.xy + (position.xy + 0.5) * aUv.zw; vInk = aInk; vHow = aHow.yz; gl_Position = vec4(p.x / uView.x * 2.0 - 1.0, 1.0 - p.y / uView.y * 2.0, 0.0, 1.0); }",fragmentShader:"uniform sampler2D uMap; varying vec2 vUv; varying vec4 vInk; varying vec2 vHow; void main() { float t = texture2D(uMap, vUv).a; vec3 c = mix(vInk.rgb, vec3(1.0), vHow.y * smoothstep(0.45, 1.0, t)); float a = t * vInk.a; gl_FragColor = vec4(c * a, a * (1.0 - vHow.x)); }"}),this.mesh=new fe(n,this.m),this.mesh.frustumCulled=!1,this.map=e,n.instanceCount=0}put(e,t,n,s,r,a){let o=this.n;if(o>=bx||!(a.a>.003))return;this.n++;let l=a.c,c=this.map.at[e];this.box.setXYZW(o,t,n,s,r),this.uv.setXYZW(o,c[0],c[1],c[2],c[3]),this.ink.setXYZW(o,l[0],l[1],l[2],Math.min(1,a.a)),this.how.setXYZ(o,a.rot||0,a.add==null?1:a.add,a.hot==null?1:a.hot)}flush(){this.g.instanceCount=this.n;for(let e of[this.box,this.uv,this.ink,this.how])e.clearUpdateRanges(),e.addUpdateRange(0,Math.max(1,this.n)*e.itemSize),e.needsUpdate=!0;this.mesh.visible=this.n>0,this.n=0}};function S2(i){let e=new sn,t=(r,a,o,l,c,h,u,f)=>{let d=new fe(new Mt(h,u,f),new bt({color:new Oe(r).multiplyScalar(a)}));d.position.set(o,l,c),d.lookAt(0,0,0),e.add(d)};e.add(new fe(new Hn(40,16,12),new bt({color:new Oe(1317444),side:jt}))),t(16777215,9,-7,15,16,12,7,.2),t(14674175,3,10,8,18,7,10,.2),t(3593983,7,-20,4,2,3,18,.2),t(16727988,6,20,4,2,3,18,.2),t(10116095,5,0,8,-20,16,16,.2),t(2780671,1.2,0,-14,8,30,12,.2);let n=new Vi(i),s=n.fromScene(e,.02).texture;return n.dispose(),e.traverse(r=>{r.isMesh&&(r.geometry.dispose(),r.material.dispose())}),s}var vx=i=>new Promise((e,t)=>{let n=new Image;n.onload=()=>(n.decode?n.decode().catch(()=>{}):Promise.resolve()).then(()=>e(n)),n.onerror=()=>t(new Error("a picture of the room")),n.src=i});function _x({b64:i}){return async function(t){let n=new qs({canvas:t.canvas,alpha:!1,antialias:!0,stencil:!1,powerPreference:"high-performance"});n.outputColorSpace=We,n.toneMapping=Bi,n.toneMappingExposure=1,n.autoClear=!1,n.setClearColor(198170,1);let s=t.models,r=S2(n),a=w2(),o={value:new Ie(1,1)},l=new Dn(-1,1,1,-1,-1,1),c=new Ai,h=new an(On.fov,1,1,60);h.position.fromArray(On.at),h.lookAt(new E().fromArray(On.to));let u=te=>{let ge=new Wt(te);return ge.generateMipmaps=!1,ge.minFilter=ge.magFilter=xt,ge.needsUpdate=!0,ge},f=new mt({name:"kit:room",depthTest:!1,depthWrite:!1,uniforms:{uA:{value:u(await vx(s.room))},uB:{value:null},uPart:{value:new at(0,0,1,1)},uLit:{value:0},uDim:{value:1}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy * 2.0, 0.0, 1.0); }",fragmentShader:"uniform sampler2D uA, uB; uniform vec4 uPart; uniform float uLit, uDim; varying vec2 vUv; void main() { vec2 p = uPart.xy + vUv * uPart.zw; vec3 c = mix(texture2D(uA, p).rgb, texture2D(uB, p).rgb, uLit); vec2 e = smoothstep(vec2(-0.02, -0.02), vec2(0.1, 0.03), p) * smoothstep(vec2(-0.02, -0.02), vec2(0.1, 0.03), 1.0 - p); gl_FragColor = vec4(c * uDim * e.x * e.y + vec3(0.012, 0.022, 0.09) * (1.0 - e.x * e.y), 1.0); }"}),d=()=>{let te=new fe(new _t(1,1),null);return te.frustumCulled=!1,te},p=new sn,x=new sn,g=d();g.material=f,g.renderOrder=-1,p.add(g);let m=new bu(a,o),b=new bu(a,o);p.add(m.mesh),x.add(b.mesh);let _=new sn,v=new tt,w=new ki(16777215,1.5),S=new ki(3791103,2.2),y=new ki(16731072,1.8),M=new ki(10116095,2.4),N=new Kn(16777215,0,9,1.6);_.environment=r,_.environmentIntensity=.62,w.position.set(-2,6,8),S.position.set(-7,2.5,-1.5),y.position.set(7,2.5,-1.5),M.position.set(0,5,-8),_.add(v,w,S,y,M,N);let A={},I=null,O=!1,L=1,R=1,k=1,J=null,G=0,H=new E,z={};async function V(te){if(A[te])return A[te];let[ge,re]=await Promise.all([c.parseAsync(i(s[te]),""),vx(s.lit[te])]),q=ge.scene,_e=q.getObjectByName("LidHinge"),ve=M2[te],Me={w:0,h:0},Se=new Set;q.traverse(Z=>{if(!Z.isMesh)return;Z.geometry.computeBoundingBox();let X=Z.geometry.boundingBox,be=Z.getWorldPosition(H).y;Me.w=Math.max(Me.w,X.max.x-X.min.x),Me.h=Math.max(Me.h,be+X.max.y);let ce=Z.material;ce.envMapIntensity=1,ce.roughness=1,Se.add(ce)});let ie=ve/Me.w,F=new tt;return F.scale.setScalar(ie),F.add(q),A[te]={tier:te,fit:F,lid:_e,k:ie,w:ve,h:Me.h*ie,glow:[...Se],lit:u(re),hinge:_e.position.clone(),fwd:te==="small"}}async function U(te){let ge=await V(te);if(!O){for(let re in A)re!==te&&j(re);I!==ge&&(I&&v.remove(I.fit),I=ge,v.add(ge.fit),f.uniforms.uB.value=ge.lit),N.intensity=1,n.setViewport(0,0,4,4),n.compileAsync&&await Promise.all([n.compileAsync(_,h),n.compileAsync(p,l),n.compileAsync(x,l)]);for(let re of[f.uniforms.uA.value,ge.lit,a.t])n.initTexture(re);ge.fit.traverse(re=>{if(re.isMesh)for(let q of["map","normalMap","roughnessMap","emissiveMap"])re.material[q]&&n.initTexture(re.material[q])})}}function j(te){let ge=A[te];delete A[te],v.remove(ge.fit),ge.lit.dispose(),ge.fit.traverse(re=>{if(re.isMesh){re.geometry.dispose();for(let q of["map","normalMap","roughnessMap","metalnessMap","emissiveMap"])re.material[q]&&re.material[q].dispose();re.material.dispose()}})}function ee(te,ge,re){te===L&&ge===R&&re===k||(L=te,R=ge,k=re,n.setPixelRatio(1),n.setSize(Math.round(te*re),Math.round(ge*re),!1),o.value.set(te,ge))}function Y(te){let ge=L/R<xu?R*1:Math.min(L/xu,R*1.35),re=ge*te.zoom,q=re*xu,_e=R*(xx+(te.up||0))+(te.y||0),ve=_e-re*xx,Me=L/2-q/2+(te.x||0);J={full:re,fw:q,top:ve,left:Me},h.aspect=xu,h.fov=On.fov,h.setViewOffset(q,re,-Me,-ve,L,R),h.updateProjectionMatrix(),h.updateMatrixWorld();let Se=re*On.over*On.w/On.h,ie=re*On.over,F=Me+q/2-Se/2,B=ve+re/2-ie/2;f.uniforms.uPart.value.set(-F/Se,1-(R-B)/ie,L/Se,R/ie);let Z=te.case,X=I;v.visible=Z.a>0,v.position.set(Z.x||0,Z.lift||0,0),v.rotation.set(Z.pitch||0,Z.yaw||0,Z.roll||0,"YXZ"),v.scale.set(Z.sx||1,Z.sy||1,Z.sx||1),X.lid.rotation.x=(X.fwd?1:-1)*Z.lid*Math.PI/180,v.updateMatrixWorld(!0);let be=X.hinge,ce=(Ge,W,$,ye)=>{X.fit.localToWorld(H.set(W,$,ye));let Re=H.project(h);z[Ge]={x:(Re.x+1)/2*L,y:(1-Re.y)/2*R}},Pe=X.fwd?[0,.25,0]:[0,be.y*.9,0];ce("mouth",...Pe),ce("foot",0,0,0),ce("mid",0,X.h/X.k*.5,0),ce("left",-X.w/X.k/2,.02,0),ce("right",X.w/X.k/2,.02,0),X.fit.localToWorld(N.position.set(0,X.fwd?.26:be.y*.82,X.fwd?.1:.02)),z.w=z.right.x-z.left.x,z.unit=re/(2*_2*yx),H.setFromMatrixPosition(X.lid.matrixWorld);let Le=1/0;for(let Ge of[0,.27,.62])for(let W of[0,.18,.37]){if(X.fwd?Ge>.12:Ge>.63||W>.19)continue;X.lid.localToWorld(H.set(0,W,Ge));let $=H.project(h);Le=Math.min(Le,(1-$.y)/2*R)}z.top={x:L/2,y:Math.min(Le,z.mid.y)}}function ae(te){if(O||!I||!J)return;let ge=I;G=0,f.uniforms.uLit.value=Math.min(1,te.lit||0),f.uniforms.uDim.value=te.dim==null?1:te.dim,N.color.setRGB(te.color[0],te.color[1],te.color[2],We),N.intensity=(te.inside||0)*16;let re=(te.open||0)*.8;for(let q of ge.glow)q.emissiveIntensity=te.seams==null?1:te.seams,q.emissive.setRGB(1-re*(1-te.color[0]),1-re*(1-te.color[1]),1-re*(1-te.color[2]),We);m.flush(),b.flush(),n.setRenderTarget(null),n.setViewport(0,0,t.canvas.width,t.canvas.height),n.toneMapping=ti,n.clear(!0,!0,!1),n.render(p,l),G+=n.info.render.calls,v.visible&&(n.toneMapping=Bi,n.render(_,h),G+=n.info.render.calls,n.toneMapping=ti),n.render(x,l),G+=n.info.render.calls}return{use:U,size:ee,pose:Y,draw:ae,at:te=>z[te],get w(){return z.w},get unit(){return z.unit},put:(te,ge,re,q,_e,ve,Me)=>(te?b:m).put(ge,re,q,_e,ve,Me),tier:()=>I&&I.tier,info:()=>({calls:G,tier:I&&I.tier,programs:n.info.programs.length,textures:n.info.memory.textures,size:[t.canvas.width,t.canvas.height],where:{...z}}),rest(){L=R=1,n.setSize(1,1,!1)},close(){if(!O){O=!0;for(let te in A)j(te);r.dispose(),a.t.dispose(),f.uniforms.uA.value.dispose();for(let te of[m,b])te.g.dispose(),te.m.dispose();f.dispose(),n.setSize(1,1,!1),n.dispose(),setTimeout(()=>n.forceContextLoss(),120)}}}}}var Dp=new Je().set(1,0,0,0,0,0,1,0,0,-1,0,0,0,0,0,1),A2=Dp.clone().invert(),Bl={value:0},ze=null,Tp=null,Mu=null,Wr=!1,vt=new sn,$t=new gs;$t.matrixAutoUpdate=!1;$t.matrixWorldAutoUpdate=!1;var $i={},ai=new Map,Ci=null,Cs=null,Zt=null,ct=null,qn=null,ho=null,uo=null,vp=!1,zl={},qr=null,Xx=null,nt=null,oi=!1,Ep=null,yp=0;function Nl(i,e){if(e&&e.image===i&&e.w===i.width&&e.h===i.height)return e.needsUpdate=!0,e;e&&e.dispose();let t=new rn(i);return t.colorSpace=We,t.minFilter=xt,t.magFilter=xt,t.generateMipmaps=!1,t.wrapS=t.wrapT=on,t.anisotropy=ze.capabilities.getMaxAnisotropy(),t.w=i.width,t.h=i.height,t}function T2(){Cs=new fe(new _t(1,1),new bt({colorWrite:!1,depthWrite:!0})),Cs.rotation.x=-Math.PI/2,Cs.renderOrder=-2,Zt=new fe(new _t(1,1),new wr({color:1845809,opacity:.3,depthWrite:!1})),Zt.rotation.x=-Math.PI/2,Zt.position.y=.05,Zt.receiveShadow=!0,Zt.renderOrder=-1,Zt.material.polygonOffset=!0,Zt.material.polygonOffsetFactor=-1,Zt.material.polygonOffsetUnits=-1,Zt.material.onBeforeCompile=i=>{Object.assign(i.uniforms,{uLfMask:qt.mask,uLfLamp:qt.lamp,uLfBoard:qt.board,uLfK:qt.k}),i.vertexShader=`varying vec3 vLfW;
`+i.vertexShader.replace("#include <worldpos_vertex>","#include <worldpos_vertex>"+jd),i.fragmentShader=Xd+i.fragmentShader.replace("opacity * ( 1.0 - getShadowMask() )","opacity * (0.8 + 1.1 * uLfK * lfSun(vLfW.xz)) * ( 1.0 - getShadowMask() )")},Zt.material.customProgramCacheKey=()=>"shade|sunlit",vt.add(Cs,Zt,qA()),qn=new Hs(15923199,9076856,.72),ho=qn.color.clone(),vt.add(qn),Ci=new Kn(16756838,0,150,0),vt.add(Ci),ct=new wi(16774890,2.3,0,1,0,0),uo=ct.color.clone(),ct.castShadow=!0,ct.shadow.mapSize.set(2048,2048),ct.shadow.camera.near=100,ct.shadow.camera.far=3e3,ct.shadow.bias=-4e-4,ct.shadow.normalBias=.6,ct.shadow.radius=2.5,vt.add(ct,ct.target),qt.mask.value=new ui(new Uint8Array([0,0,0,255]),1,1),qt.mask.value.needsUpdate=!0,Tp=new Vi(ze).fromScene(new Jh,.04).texture,vt.environment=Tp,vt.environmentIntensity=.85,qr=Tg(ze,vt,$t,qt.lamp,Bl),kA(),nt=ex({lit:i=>VA(su(i)),env:()=>vt.environment,fit:i=>LFArenaKit.layoutFit(i),cam:i=>LFArenaKit.camFor(i),world:()=>Object.assign({animated:window.LFArenaKit?LFArenaKit.BUDGET.animated:8},window.LFArenaKit&&LFArenaKit.WORLD)}),nt.group.visible=!1,nt.bake.visible=!1,vt.add(nt.group)}var Fp=tx({R:()=>ze,scene:vt,eye:$t,room:()=>nt,draw:i=>cb(i),set:(i,e)=>ob(i,e),floor:()=>Cs,shade:()=>Zt,sunTarget:()=>ct&&ct.target});function Au(i){let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t.buffer}async function E2(i,e){try{ze=new qs({canvas:i,alpha:!0,antialias:!0,premultipliedAlpha:!0,powerPreference:"high-performance"}),ze.setPixelRatio(1),ze.outputColorSpace=We,ze.toneMapping=Bi,ze.toneMappingExposure=1.1,ze.shadowMap.enabled=!0,ze.shadowMap.type=Tr,ze.setClearColor(0,0),T2(),zl={crawler:e.crawlerRig};let t=new Ai;await Promise.all(Object.entries(e).filter(([n,s])=>typeof s=="string").map(([n,s])=>t.parseAsync(Au(s),"").then(r=>{$i[n]=jx(n,r.scene)}))),Wr=!0,(!navigator.webdriver||/[?&]a3\b/.test(location.search))&&setTimeout(O2,200)}catch(t){throw Mu=t,Wr=!1,t}}async function R2(i,e){if($i[i])return!0;if(!ze)return!1;let t=await new Ai().parseAsync(Au(e),"");return $i[i]||($i[i]=jx(i,t.scene),Wr&&Up(i)),!0}function jx(i,e){let t=null,n=[];e.updateMatrixWorld(!0);let s=new pn().setFromObject(e),r=s.getSize(new E);e.traverse(a=>{if(a.isMesh&&!a.isSkinnedMesh){let o=a.geometry.attributes.position,l=new E;for(let c=0;c<o.count;c++)l.fromBufferAttribute(o,c).applyMatrix4(a.matrixWorld),(!t||l.y>t.y)&&(t=l.clone())}}),e.traverse(a=>{if(!a.isMesh)return;a.castShadow=!0,a.receiveShadow=!0,a.frustumCulled=!1;let o=a.material;i==="bear"?(o.transparent=!0,o.opacity=.9,o.side=Fn,o.roughness=.14,o.depthWrite=!0,o.onBeforeCompile=l=>{l.uniforms.uSeam=o.userData.seam=o.userData.seam||{value:new Oe(0,0,0)},l.vertexShader=`attribute float _em;
varying float vEm;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vEm = _em;`),l.fragmentShader=`uniform vec3 uSeam;
varying float vEm;
`+l.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
float rim = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.0);
totalEmissiveRadiance += uSeam * vEm * (0.25 + 0.75 * rim);`).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
float rimA = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition))), 2.0), a0 = diffuseColor.a;
diffuseColor.a = mix(min(1.0, a0 / 0.9), a0 * (0.86 + 0.14 * rimA), vEm);`)},o.customProgramCacheKey=()=>"jelly"):a.geometry.attributes._em&&(o.side=Nt,o.onBeforeCompile=l=>{l.uniforms.uSeam=o.userData.seam=o.userData.seam||{value:new Oe(0,0,0)},l.vertexShader=`attribute float _em;
varying float vEm;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vEm = _em;`),l.fragmentShader=`uniform vec3 uSeam;
varying float vEm;
`+l.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += uSeam * vEm;`)},o.customProgramCacheKey=()=>"seam"),Bx[i]&&(a.material=Bx[i](a.material)),kx[i]&&n.push(a)});for(let a of n)a.add(PA(a.geometry,kx[i]));return i==="cannon"&&I2(e),i==="bomb"&&D2(e),i==="egg"&&N2(e),i==="ridge"&&Gg(e),{root:e,size:[r.x,r.y,r.z],top:t}}var Es=["plinthL","plinthR","deck","hoseL","hoseR","pillar","turret","coil","sleeve","muzzle"],C2={coil:"turret",sleeve:"coil",muzzle:"sleeve"};function P2(i,e,t){return e<3.6?i<0?0:1:Math.abs(i)>8.8&&e<21?i<0?3:4:e<7.5?2:e>11&&t<-2.8?t<-25.5?9:t<-16?8:7:e<12.5?5:6}function I2(i){let e=null;if(i.traverse(f=>{f.isMesh&&!e&&(e=f)}),!e)return;let t=e.geometry,n=t.attributes.position,s=t.index,r=s?s.count:n.count,a=f=>s?s.getX(f):f,o=Es.map(()=>[]),l=Es.map(()=>[1e9,1e9,1e9]),c=Es.map(()=>[-1e9,-1e9,-1e9]);for(let f=0;f+2<r;f+=3){let d=[a(f),a(f+1),a(f+2)],p=[0,1,2].map(g=>d.reduce((m,b)=>m+n.getComponent(b,g),0)/3),x=P2(p[0],p[1],p[2]);o[x].push(...d);for(let g of d)for(let m=0;m<3;m++){let b=n.getComponent(g,m);b<l[x][m]&&(l[x][m]=b),b>c[x][m]&&(c[x][m]=b)}}let h=new tt;h.name="cannon:build",h.visible=!1,h.position.copy(e.position),h.quaternion.copy(e.quaternion),h.scale.copy(e.scale),e.parent.add(h),e.name="cannon:whole";let u=Es.map((f,d)=>{let p=new dt;for(let[b,_]of Object.entries(t.attributes))p.setAttribute(b,_);p.setIndex(o[d]);let x=o[d].length?[0,1,2].map(b=>(l[d][b]+c[d][b])/2):[0,0,0],g=new fe(p,e.material);g.name="cannon:part",g.position.set(-x[0],-x[1],-x[2]),g.castShadow=g.receiveShadow=!0,g.frustumCulled=!1;let m=new Rt;return m.name="cannon:"+f,m.userData.mid=x,m.add(g),m});Es.forEach((f,d)=>{let p=Es.indexOf(C2[f]),x=u[d],g=x.userData.mid,m=p>=0?u[p].userData.mid:[0,0,0];x.userData.rest=[g[0]-m[0],g[1]-m[1],g[2]-m[2]],(p>=0?u[p]:h).add(x)})}function L2(i,e){let t=i.cannon;if(!t){let s=r=>{let a=null;return i.root.traverse(o=>{o.name===r&&!a&&(a=o)}),a};t=i.cannon={whole:s("cannon:whole"),build:s("cannon:build"),parts:Es.map(r=>s("cannon:"+r))}}if(!t.whole||!t.build)return;let n=Array.isArray(e.build);t.whole.visible=!n,t.build.visible=n,n&&t.parts.forEach((s,r)=>{if(!s)return;let a=e.build[r]||[],o=s.userData.rest;s.position.set(o[0]+(a[0]||0),o[1]+(a[1]||0),o[2]+(a[2]||0)),s.rotation.set(0,-(a[3]||0),0),s.children[0].userData.lk=a[4]==null?1:a[4]})}var Mx=9;function D2(i){let e=[];i.traverse(r=>{r.isMesh&&e.push(r)}),i.updateMatrixWorld(!0);let t=new pn().setFromObject(i),n=t.getCenter(new E),s=[];for(let r=0;r<Mx;r++){let a=1-2*(r+.5)/Mx,o=Math.sqrt(1-a*a),l=r*2.39996+.6*Math.sin(r*12.9898);s.push(new E(Math.cos(l)*o,a,Math.sin(l)*o).normalize())}for(let r of e){let a=r.geometry,o=a.attributes.position,l=a.index,c=l?l.count:o.count,h=w=>l?l.getX(w):w,u=r.worldToLocal(n.clone()),f=new E,d=new E,p=new E,x=0;for(let w=0;w<o.count;w++)x=Math.max(x,f.fromBufferAttribute(o,w).distanceTo(u));let g=s.map(()=>[]),m=s.map(()=>new E);for(let w=0;w+2<c;w+=3){let S=[h(w),h(w+1),h(w+2)];d.set(0,0,0);for(let N of S)d.add(f.fromBufferAttribute(o,N));d.divideScalar(3),p.copy(d).sub(u).normalize();let y=0,M=-2;s.forEach((N,A)=>{let I=N.dot(p);I>M&&(M=I,y=A)}),g[y].push(...S),m[y].add(d)}let b=r.material,_=b.clone();_.side=Nt,_.onBeforeCompile=b.onBeforeCompile,_.customProgramCacheKey=b.customProgramCacheKey;let v=new tt;v.name="bomb:burst",v.visible=!1,v.position.copy(r.position),v.quaternion.copy(r.quaternion),v.scale.copy(r.scale),r.parent.add(v),s.forEach((w,S)=>{if(!g[S].length)return;let y=new dt;for(let[O,L]of Object.entries(a.attributes))y.setAttribute(O,L);y.setIndex(g[S]);let M=m[S].divideScalar(g[S].length/3),N=new fe(y,_);N.name="bomb:piece",N.position.set(-M.x,-M.y,-M.z),N.castShadow=N.receiveShadow=!0,N.frustumCulled=!1;let A=new Rt;A.name="bomb:bit",A.position.copy(M),A.add(N);let I=new E(w.z,.6,-w.x).normalize();A.userData={mid:[M.x,M.y,M.z],way:[w.x,w.y,w.z],rad:x,axis:[I.x,I.y,I.z],spin:2.2+1.6*(S*.618%1)},v.add(A)})}}var F2=.065;function N2(i){let e=null,t=null;if(i.traverse(H=>{H.isMesh&&(H.geometry.attributes._shard?e=H:t=H)}),!e)return;let n=e.geometry,s=n.attributes.position,r=n.attributes.normal,a=n.attributes.uv,o=n.attributes._shard,l=n.index,c=s.count,h=0;for(let H=0;H<c;H++)h=Math.max(h,Math.round(o.getX(H))+1);let u=[],f=[],d=[],p=[],x=new E,g=new E,m=(H,z,V,U)=>(u.push(H.x,H.y,H.z),f.push(z.x,z.y,z.z),d.push(V[0],V[1]),p.push(U),p.length-1);for(let H=0;H<c;H++)m(x.fromBufferAttribute(s,H),g.fromBufferAttribute(r,H),[a.getX(H),a.getY(H)],0);for(let H=0;H<c;H++)g.fromBufferAttribute(r,H),m(x.fromBufferAttribute(s,H).addScaledVector(g,-F2),g.negate(),[a.getX(H),a.getY(H)],1);let b=new Map,_=[];for(let H=0;H<c;H++){let z=[o.getX(H),s.getX(H).toFixed(4),s.getY(H).toFixed(4),s.getZ(H).toFixed(4)].join();b.has(z)||b.set(z,H),_.push(b.get(z))}let v=Array.from({length:h},()=>[]),w=new Map;for(let H=0;H<l.count;H+=3){let z=[l.getX(H),l.getX(H+1),l.getX(H+2)],V=Math.round(o.getX(z[0]));v[V].push(...z);for(let U=0;U<3;U++){let j=_[z[U]],ee=_[z[(U+1)%3]],Y=Math.min(j,ee)+":"+Math.max(j,ee);w.has(Y)?w.set(Y,null):w.set(Y,[z[U],z[(U+1)%3],V])}}let S=[].concat(...v),y=new E,M=new E,N=new E;for(let H of v)for(let z=0,V=H.length;z<V;z+=3)H.push(H[z]+c,H[z+2]+c,H[z+1]+c);for(let H of w.values()){if(!H)continue;let[z,V,U]=H;y.fromArray(u,z*3),M.fromArray(u,V*3),N.fromArray(u,(z+c)*3),g.copy(N).sub(y).cross(x.copy(M).sub(y)).normalize();let j=[z,V,V+c,z+c].map(ee=>m(x.fromArray(u,ee*3),g,[d[ee*2],d[ee*2+1]],.5));v[U].push(j[0],j[2],j[1],j[0],j[3],j[2])}let A={position:new je(new Float32Array(u),3),normal:new je(new Float32Array(f),3),uv:new je(new Float32Array(d),2),_in:new je(new Float32Array(p),1)},I=H=>{let z=new dt;for(let[V,U]of Object.entries(A))z.setAttribute(V,U);return z.setIndex(H),z},O=(H,z,V)=>{let U=new fe(I(V),e.material);return U.name=z,U.castShadow=U.receiveShadow=!0,U.frustumCulled=!1,H.add(U),U},L=new Rt,R=new tt;L.name="egg:body",R.name="egg:bits",R.visible=!1,O(L,"egg:whole",S),L.add(R),v.forEach((H,z)=>{let V=new E;for(let ae=0;ae<H.length;ae++)V.add(x.fromArray(u,H[ae]*3));V.divideScalar(H.length);let U=new Rt,j=V.clone().normalize();U.name="egg:bit",U.position.copy(V),O(U,"egg:piece",H).position.copy(V).negate();let ee=ae=>{let te=new Ct().setFromUnitVectors(j,Hr.set(0,ae,0)),ge=0;for(let re of H)ge=Math.min(ge,x.fromArray(u,re*3).sub(V).applyQuaternion(te).y);return-ge},Y=0;for(let ae of H)Y=Math.max(Y,x.fromArray(u,ae*3).distanceTo(V));U.userData={k:z,mid:V.toArray(),way:j.toArray(),dome:ee(1),bowl:ee(-1),r:Y},R.add(U)});let k=O(R,"egg:core",S);k.geometry=k.geometry.clone();{let H=k.geometry.attributes.position;for(let z=0;z<H.count;z++)H.setXYZ(z,H.getX(z)*.84,H.getY(z)*.84,H.getZ(z)*.84);k.geometry.attributes._in.array.fill(2)}k.castShadow=k.receiveShadow=!1;let J=H=>{let z=Math.sin(H),V=Math.cos(H),U=0,j=0;for(let ee=0;ee<c;ee++){let Y=u[ee*3+1]*V+u[ee*3+2]*z;Y<U&&(U=Y,j=-u[ee*3+1]*z+u[ee*3+2]*V)}return[-U,j]};L.userData={low:Array.from({length:33},(H,z)=>J(-z/32*Math.PI/2))};let G=e.parent;G.remove(e),G.add(L),t&&(t.name="egg:goo")}function Tu(i,e=!0){if(Li[i]){let o=Li[i].make(),l=new Rt;return qg(o),l.add(o),e&&vt.add(l),{name:i,hold:l,root:o,mats:[],seen:0,made:Li[i]}}let t=$i[i];if(!t)return null;let n=za(t.root),s=[];n.traverse(o=>{if(!o.isMesh)return;let l=o.material,c=l.clone();c.onBeforeCompile=l.onBeforeCompile,c.customProgramCacheKey=l.customProgramCacheKey,(l.userData.seam!==void 0||o.geometry.attributes._em)&&(c.userData={seam:{value:new Oe(0,0,0)}}),l.userData.fill&&(c.userData.fill={value:0}),l.userData.egg&&(c.userData.egg=eb()),l.userData.eat&&(c.userData.eat=Bg(),o.customDepthMaterial=kg(c)),su(c),o.material=c,s.push({m:c,o,color:c.color.clone(),emissive:c.emissive?c.emissive.clone():null,ei:c.emissiveIntensity==null?1:c.emissiveIntensity,tr:c.transparent,op:c.opacity})});let r=new Rt;r.add(n);let a={name:i,hold:r,root:n,mats:s,bones:null,seen:0,morph:null};return n.traverse(o=>{o.morphTargetDictionary&&!a.morph&&(a.morph=o)}),i==="crawler"&&(a.bones=k2(n)),e&&vt.add(r),a}var Kx=!1,_u=-1e9,Rp=[];function wx(i){for(let e of i)vt.add(e.hold),e.hold.traverse(t=>{t.frustumCulled=!1});ze.setScissorTest(!0),ze.setScissor(0,0,1,1),ze.setViewport(0,0,1,1),ze.render(vt,$t),ze.setScissorTest(!1),ze.setViewport(0,0,ze.domElement.width,ze.domElement.height);for(let e of i)vt.remove(e.hold)}function Ul(i){return performance.now()-_u>300?(wx(i),Promise.resolve()):new Promise(e=>{let t=!1,n=()=>{t||(t=!0,wx(i),e())};Rp.push(n),setTimeout(n,300)})}var U2=i=>new Promise(e=>setTimeout(e,i)),Np=[];async function Up(i){let e=document.createElement("canvas");e.width=e.height=4;try{let t=Tu(i,!1);if(!t)return;Np.push(t);let n=t.root.userData||{};t.root.traverse(a=>{(a.name==="bomb:burst"||a.name==="egg:bits")&&(a.visible=!0)}),n.face?n.face.map=n.top.map=Nl(e,null):n.top&&(n.top.map=Nl(e,null));let s=new Set;t.hold.traverse(a=>{if(a.isMesh)for(let o of[].concat(a.material))s.add(o)});for(let a of s)for(let o of["map","emissiveMap","metalnessMap","roughnessMap","normalMap","bumpMap","aoMap","alphaMap"])a[o]&&a[o].isTexture&&ze.initTexture(a[o]);let r=[...s].map(a=>a.transparent);for(let a of[!1,!0]){for(let o of s)o.transparent=a,o.needsUpdate=!0;await ze.compileAsync(t.hold,$t,vt),await Ul([t]),await U2(30)}if([...s].forEach((a,o)=>{a.transparent=r[o],a.needsUpdate=!0}),n.holo){let a=n.mesh;a.material=n.holo,await ze.compileAsync(t.hold,$t,vt),await Ul([t]),a.material=n.solid}}catch{}}async function O2(){for(let i of[...Object.keys($i),...Object.keys(Li)])await Up(i);try{for(let i of[zt.pool,zt.beams[0],zt.glows[0]])await ze.compileAsync(i,$t,vt)}catch{}try{await Ul(Np)}catch{}qr&&await qr.warm(()=>Ul([])),Kx=!0}function k2(i){i.updateMatrixWorld(!0);let e=i.matrixWorld.clone().invert(),t={};return i.traverse(n=>{if(!n.isBone)return;let s=n.parent.matrixWorld.clone().premultiply(e);t[n.name]={bone:n,rest:n.matrix.clone(),par:s,parInv:s.clone().invert()},n.matrixAutoUpdate=!1}),t}var Cp=new Je,Sx=new Je,B2=new Ct,Hr=new E,z2=new un;function Yx(i,e,t){let n=i[e];n&&(Cp.copy(Dp).multiply(t).multiply(A2),Sx.copy(n.parInv).multiply(Cp).multiply(n.par),n.bone.matrix.copy(Sx).multiply(n.rest),n.bone.matrixWorldNeedsUpdate=!0)}var Op=Hg(),G2=Lg({time:Bl,setBone:Yx,rig:()=>zl.crawler,ground:Op});function V2(i,e,t){let n=i.root;if(e.track){let o=i.last;if(i.last={x:t.x,y:t.y},i.q=i.q||new Ct,o){let l=t.x-o.x,c=t.y-o.y,h=Math.hypot(l,c);h>1e-6&&h<80&&i.q.premultiply(B2.setFromAxisAngle(new E(c/h,0,-l/h),h/(t.s||1)))}n.quaternion.copy(i.q)}else i.last=null,Hr.set(Math.cos(e.dir||0),0,Math.sin(e.dir||0)),n.quaternion.setFromAxisAngle(new E(0,1,0).cross(Hr).normalize(),e.roll||0);let s=e.sq||0;if(s>0&&e.n){let o=Math.atan2(e.n[1],e.n[0]);i.squash=i.squash||new Rt,n.parent!==i.squash&&(i.hold.remove(n),i.squash.add(n),i.hold.add(i.squash)),i.squash.matrixAutoUpdate=!1;let l=new Je().makeRotationY(-o),c=new Je().makeRotationY(o);i.squash.matrix.copy(l).multiply(new Je().makeScale(1-.32*s,1+.16*s,1+.16*s)).multiply(c)}else i.squash&&i.squash.matrix.identity();let r=i.bits;r||(r=i.bits={whole:[],burst:[],bits:[],on:null},n.traverse(o=>{o.name==="bomb:burst"?r.burst.push(o):o.name==="bomb:bit"?r.bits.push(o):o.isMesh&&o.name!=="bomb:piece"&&r.whole.push(o)}));let a=e.burst!=null;if(a!==r.on){r.on=a;for(let o of r.whole)o.visible=!a;for(let o of r.burst)o.visible=a}if(a)for(let o of r.bits){let l=o.userData,c=e.burst;o.position.set(l.mid[0]+l.way[0]*l.rad*c,l.mid[1]+l.way[1]*l.rad*c,l.mid[2]+l.way[2]*l.rad*c),o.quaternion.setFromAxisAngle(Hr.set(l.axis[0],l.axis[1],l.axis[2]),c*l.spin),o.scale.setScalar(e.bits==null?1:Math.max(.001,e.bits))}}var ro=24,ao=new E,Ax=new E,Tx=new Ct,Il=new Ct,vu=new Ct,H2=new E,fC=new Je,Ll=(i,e)=>{let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function W2(i,e){let t=i.egg;if(!t){let x=g=>{let m=null;return i.root.traverse(b=>{b.name==="egg:"+g&&!m&&(m=b)}),m};t=i.egg={body:x("body"),whole:x("whole"),core:x("core"),goo:x("goo"),pieces:x("bits")},t.bits=t.pieces.children.filter(g=>g.name==="egg:bit")}let n=e.out!=null,s=e.seed||0,r=e.lean||0,a=t.body.userData.low,o=Math.min(31.999,r/(Math.PI/2)*32),l=o|0,c=o-l,h=a[l][0]+(a[l+1][0]-a[l][0])*c,u=a[l][1]+(a[l+1][1]-a[l][1])*c,f=t.body.quaternion.setFromAxisAngle(ao.set(1,0,0),-r).multiply(Tx.setFromAxisAngle(ao.set(0,1,0),e.spin||0));t.body.position.set(0,h-.05-1.9*(1-(e.rise==null?1:e.rise)),0);let d=e.rock;if(d&&(d[0]||d[1])&&(Il.setFromEuler(z2.set(-d[0],0,-d[1])),t.body.position.sub(ao.set(0,0,u)).applyQuaternion(Il).add(ao),f.premultiply(Il)),t.whole.visible=!n&&!(e.gap>0),t.pieces.visible=!t.whole.visible,t.core.visible=!n,t.goo){let x=e.goo==null?1:e.goo;t.goo.visible=x>.01,t.goo.scale.set(x,Math.max(.01,x*x),x)}let p=H2.set(0,.62,.78).normalize().applyQuaternion(vu.copy(f).invert());for(let x of t.bits){let g=x.userData,m=g.k,b=ao.fromArray(g.way),_=e.gap>0?Math.min(1,Math.max(0,((e.crack||0)-1.25*b.distanceTo(p)+.5)/.5))*e.gap:0;if(x.position.fromArray(g.mid).addScaledVector(b,_*(.1+.07*Ll(m,s+1))),x.quaternion.setFromAxisAngle(Ax.set(b.z,.3,-b.x).normalize(),_*.22*(Ll(m,s+2)-.5)),x.scale.setScalar(1),!n)continue;let v=e.out,w=ao.fromArray(g.way).applyQuaternion(f),S=g.r>.62?.55:1,y=Ll(m,s+3),M=Ll(m,s+4),N=Ll(m,s+5),A=Math.hypot(w.x,w.z)||1,I=Math.atan2(w.x,w.z)+(N-.5)*.7,O=S*(1.5+1.1*y)*(.65+.35*A),L=(2.4+2.2*Math.max(0,w.y)+2*M)*S,R=Ax.copy(x.position).applyQuaternion(f).add(t.body.position),k=M<.36,J=k?g.bowl:g.dome,G=(L+Math.sqrt(L*L+2*ro*Math.max(.01,R.y-J)))/ro,H=.26*(ro*G-L),z=2*H/ro,V=v-G,U=V<0?R.y+L*v-ro/2*v*v:V<z?J+H*V-ro/2*V*V:J,j=O*(1-Math.exp(-8*Math.min(v,G+z)))/(1-Math.exp(-8*(G+z))),ee=Tx.copy(f).multiply(x.quaternion),Y=Il.setFromAxisAngle(Hr.set(Math.cos(I),.35*(y-.5),-Math.sin(I)).normalize(),Math.min(v,G)*(5+7*N)*S).multiply(ee),ae=vu.setFromUnitVectors(w,Hr.set(0,k?-1:1,0)).multiply(ee),te=Math.min(1,Math.max(0,(v-.55*G)/(.45*G+.1))),ge=te*te*(3-2*te);if(x.quaternion.copy(Y).slerp(ae,ge),V>0){let q=.3*Math.exp(-V*6)*Math.sin(V*26+y*6);x.quaternion.premultiply(Il.setFromAxisAngle(Hr.set(Math.cos(I+1),0,-Math.sin(I+1)),q))}let re=e.melt?Math.min(1,Math.max(0,e.melt*1.35-.35*y)):0;x.position.set(R.x+Math.sin(I)*j,U-re*(J*1.6+.12),R.z+Math.cos(I)*j),x.scale.setScalar((1-.16*Math.min(1,v/.3))*(1-.35*re)),g.at=[x.position.x,x.position.y,x.position.z,v>G?1:0,re],x.position.sub(t.body.position).applyQuaternion(vu.copy(f).invert()),x.quaternion.premultiply(vu)}for(let x of i.mats){let g=x.m.userData.egg;g&&(g.uEgg.value.set(e.glow||0,e.crack||0,e.flash||0,e.emb||0),g.uEgg2.value.set(n?1:0,e.cool||0,s,e.gap||0),g.uFrom.value.copy(p))}}function q2(i){let e=ai.get(i);return!e||!e.egg||!e.egg.pieces.visible?null:(e.hold.updateMatrixWorld(!0),e.egg.bits.map(t=>{let n=t.userData.at;return t.getWorldPosition(ri),[ri.x,ri.z,ri.y,n?n[3]:0,n?n[4]:0]}))}function X2(i,e){let t=i.morph;if(!t)return;let n=t.morphTargetDictionary,s=t.morphTargetInfluences;s[n.fist]=e.fist||0,s[n.spread]=e.spread||0,s[n.wig_s]=e.ws||0,s[n.wig_c]=e.wc||0}function j2(i,e){let t=i.morph;if(!t)return;let n=t.morphTargetDictionary,s=t.morphTargetInfluences;s[n.gape]=e.gape||0,s[n.gulp]=e.gulp||0}var wu={crawler:G2,bomb:V2,hand:X2,cannon:L2,egg:W2,frog:j2},_p={};function yu(i){if(_p[i])return _p[i];let e=256,t=()=>{let x=document.createElement("canvas");return x.width=x.height=e,x},n=t(),s=t(),r=t(),a=n.getContext("2d"),o=s.getContext("2d"),l=r.getContext("2d"),c=e/2,h=i.length*7.31,u=()=>(h=(h*9301+49297)%233280)/233280,f=(x,g)=>{let m=Math.round(g*255);x.fillStyle=`rgb(${m},${m},${m})`},d=(x,g,m,b)=>{x.strokeStyle=b,x.lineWidth=m,x.beginPath(),x.arc(c,c,g,0,Math.PI*2),x.stroke()};if(i==="sockTop"||i==="capUnder"){let x=i==="sockTop"?[.62,.64,.67]:[.42,.45,.5];a.fillStyle=`rgb(${x.map(b=>Math.round(b*255)).join(",")})`,a.fillRect(0,0,e,e),f(o,.5),o.fillRect(0,0,e,e),f(l,.45),l.fillRect(0,0,e,e);for(let b=4;b<c;b+=1.6){let _=u();d(a,b,1.2,`rgba(${_>.5?"255,255,255":"20,24,30"},${.05+.08*u()})`),d(l,b,1.2,`rgba(${_>.5?"0,0,0":"255,255,255"},${.12*u()})`)}if(i==="sockTop"){let b=e*.235,_=a.createRadialGradient(c,c,0,c,c,b);_.addColorStop(0,"#050506"),_.addColorStop(.75,"#101114"),_.addColorStop(1,"#2b2e33"),a.fillStyle=_,a.beginPath(),a.arc(c,c,b,0,Math.PI*2),a.fill(),d(a,b+3,3,"rgba(235,240,245,.85)"),d(a,b+6,1.5,"rgba(20,22,26,.6)"),f(o,.15),o.beginPath(),o.arc(c,c,b,0,Math.PI*2),o.fill(),d(o,b+3,3,"rgb(200,200,200)"),f(l,.9),l.beginPath(),l.arc(c,c,b,0,Math.PI*2),l.fill(),d(l,b+3,3,"rgb(40,40,40)"),d(a,c*.86,4,"rgba(18,20,24,.45)"),d(o,c*.86,4,"rgb(70,70,70)")}else{for(let[b,_]of[[c*.92,7],[c*.55,6]])d(a,b,_,"rgba(255,255,255,.22)"),d(a,b+_*.6,2,"rgba(10,12,16,.45)"),d(o,b,_,"rgb(225,225,225)"),d(l,b,_,"rgb(70,70,70)");for(let b=0;b<4;b++){let _=b*Math.PI/2+Math.PI/4,v=Math.cos(_),w=Math.sin(_);for(let[S,y,M]of[[a,"rgba(255,255,255,.2)",9],[o,"rgb(225,225,225)",9],[l,"rgb(70,70,70)",9],[a,"rgba(10,12,16,.35)",2]])S.strokeStyle=y,S.lineWidth=M,S.lineCap="round",S.beginPath(),S.moveTo(c+v*c*.18,c+w*c*.18),S.lineTo(c+v*c*.88,c+w*c*.88),S.stroke()}for(let[b,_]of[[a,"rgba(255,255,255,.28)"],[o,"rgb(235,235,235)"],[l,"rgb(60,60,60)"]])b.fillStyle=_,b.beginPath(),b.arc(c,c,c*.2,0,Math.PI*2),b.fill();for(let b=0;b<4;b++){let _=b*Math.PI/2,v=a.createRadialGradient(c+Math.cos(_)*c*.4,c+Math.sin(_)*c*.4,0,c+Math.cos(_)*c*.4,c+Math.sin(_)*c*.4,c*.4);v.addColorStop(0,"rgba(60,48,36,.22)"),v.addColorStop(1,"rgba(60,48,36,0)"),a.fillStyle=v,a.fillRect(0,0,e,e)}}let g=i==="sockTop"?0:12,m=c*.8;for(let b=0;b<g;b++){let _=b/g*Math.PI*2,v=c+Math.cos(_)*m,w=c+Math.sin(_)*m,S=a.createRadialGradient(v-1.5,w-1.5,0,v,w,5);S.addColorStop(0,"#f4f6f8"),S.addColorStop(.6,"#9aa1a9"),S.addColorStop(1,"#3a3f45"),a.fillStyle=S,a.beginPath(),a.arc(v,w,5,0,Math.PI*2),a.fill(),f(o,.95),o.beginPath(),o.arc(v,w,5,0,Math.PI*2),o.fill(),f(l,.25),l.beginPath(),l.arc(v,w,5,0,Math.PI*2),l.fill()}for(let b=0;b<18;b++){let _=c*(.3+.62*u()),v=u()*6.28,w=.15+.4*u();a.strokeStyle=`rgba(255,255,255,${.08+.12*u()})`,a.lineWidth=1,a.beginPath(),a.arc(c,c,_,v,v+w),a.stroke()}}else if(i==="sockSide"){let x=a.createLinearGradient(0,0,0,e);x.addColorStop(0,"#9aa0a7"),x.addColorStop(.12,"#e8ecef"),x.addColorStop(.2,"#6d737a"),x.addColorStop(1,"#3c4147"),a.fillStyle=x,a.fillRect(0,0,e,e),f(o,.5),o.fillRect(0,0,e,e),f(l,.4),l.fillRect(0,0,e,e);for(let g=0;g<e;g+=4)a.fillStyle="rgba(255,255,255,.16)",a.fillRect(g,e*.22,1.5,e*.7),a.fillStyle="rgba(0,0,0,.22)",a.fillRect(g+2,e*.22,1.5,e*.7),f(o,.85),o.fillRect(g,e*.22,2,e*.7),f(o,.2),o.fillRect(g+2,e*.22,2,e*.7);a.fillStyle="rgba(20,22,26,.5)",a.fillRect(0,e*.92,e,e*.08),f(o,.3),o.fillRect(0,e*.92,e,e*.08)}else{a.fillStyle="#b9b6b1",a.fillRect(0,0,e,e),f(o,.5),o.fillRect(0,0,e,e),f(l,.85),l.fillRect(0,0,e,e);let x=e*.3,g=a.createLinearGradient(0,0,0,x);g.addColorStop(0,"#ffffff"),g.addColorStop(1,"#dcdde3"),a.fillStyle=g,a.fillRect(0,0,e,x),f(l,.2),l.fillRect(0,0,e,x),f(o,.62),o.fillRect(0,0,e,x),a.fillStyle="#8d8a85",a.fillRect(0,x,e,e*.05),f(o,.3),o.fillRect(0,x,e,e*.05);for(let m=0;m<520;m++){let b=u()*e,_=x+e*.06+u()*(e-x-e*.06),v=1+u()*3.2,w=u();a.fillStyle=w>.55?`rgba(225,222,216,${.5+.4*u()})`:`rgba(96,92,86,${.4+.4*u()})`,a.beginPath(),a.ellipse(b,_,v,v*(.6+.4*u()),u()*3,0,Math.PI*2),a.fill(),f(o,w>.55?.7:.35),o.beginPath(),o.arc(b,_,v*.9,0,Math.PI*2),o.fill()}}let p=(x,g)=>{let m=new rn(x);return m.colorSpace=g?We:Jt,m.anisotropy=4,m};return _p[i]={map:p(n,!0),bump:p(s,!1),rough:p(r,!1)}}var Ex=20,Rx=10;function Cx(i,e){let t=(i+1)*(e+1),n=new dt,s=[];n.setAttribute("position",new je(new Float32Array(t*3),3)),n.setAttribute("normal",new je(new Float32Array(t*3),3));for(let r=0;r<i;r++)for(let a=0;a<e;a++){let o=r*(e+1)+a,l=o+e+1;s.push(o,l,o+1,l,l+1,o+1)}return n.setIndex(s),n}var K2=[new E,new E,new E,new E],Y2=new E,J2=new E,Z2=new E,$2=new E,Q2=new E,eA=new E;function Px(i,e,t,n,s){let r=e.map((x,g)=>K2[g].set(x[0],x[2],x[1])),a=i.attributes.position.array,o=i.attributes.normal.array,l=(x,g)=>{let m=1-x;return g.set(0,0,0).addScaledVector(r[0],m*m*m).addScaledVector(r[1],3*m*m*x).addScaledVector(r[2],3*m*x*x).addScaledVector(r[3],x*x*x)},c=Y2,h=J2,u=Z2,f=$2,d=Q2,p=eA;for(let x=0;x<=t;x++){let g=x/t;l(g,c),l(Math.min(1,g+.01),h),u.subVectors(h,c),g>=1&&(l(.99,h),u.subVectors(c,h)),u.lengthSq()<1e-12&&u.set(0,0,-1),u.normalize(),p.set(0,1,0),Math.abs(u.y)>.9&&p.set(1,0,0),f.crossVectors(u,p).normalize(),d.crossVectors(f,u).normalize();let m=s(g);for(let b=0;b<=n;b++){let _=b/n*Math.PI*2,v=Math.cos(_),w=Math.sin(_),S=(x*(n+1)+b)*3,y=f.x*v+d.x*w,M=f.y*v+d.y*w,N=f.z*v+d.z*w;o[S]=y,o[S+1]=M,o[S+2]=N,a[S]=c.x+y*m,a[S+1]=c.y+M*m,a[S+2]=c.z+N*m}}i.attributes.position.needsUpdate=!0,i.attributes.normal.needsUpdate=!0}var Ix=18,Lx=10;function tA(){let i=new Xt({color:new Oe().setRGB(1,.36,.6,We),roughness:.28,metalness:0,clearcoat:1,clearcoatRoughness:.06,sheen:.5,sheenRoughness:.4,sheenColor:new Oe().setRGB(1,.7,.85,We),envMapIntensity:1.2});return i.emissive.setRGB(.55,.08,.22,We),i.emissiveIntensity=.22,i}var Li={tongue:{make(){let i=new tt,e=tA(),t=new fe(Cx(Ix,Lx),e);t.name="tongue:body";let n=new fe(new Hn(1,18,12),e);n.name="tongue:tip";for(let s of[t,n])s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,i.add(s);return i.userData={body:t,tip:n},i},pose(i,e){let t=i.root.userData,n=e.r||2,s=e.pts[3];Px(t.body.geometry,e.pts,Ix,Lx,r=>n*(1+.25*r)),t.tip.position.set(s[0],s[2],s[1]),t.tip.scale.set(e.tip||n*1.5,(e.tip||n*1.5)*.85,e.tip||n*1.5)}},arm:{make(){let i=Cx(Ex,Rx),e=new fe(i,zp(new ot({color:new Oe().setRGB(.97,.58,.12,We)})));return e.castShadow=e.receiveShadow=!0,e.frustumCulled=!1,e},pose(i,e){Px(i.root.geometry,e.pts,Ex,Rx,t=>e.r*(1.12-.22*t))}},socket:{make(){let i=new tt,e=yu("sockTop"),t=yu("sockSide"),n=(c,h,u)=>new ot(Object.assign({color:16777215,map:c.map,bumpMap:c.bump,bumpScale:1.2,roughnessMap:c.rough,metalness:.72,roughness:h},u)),s=new fe(new Bt(8.5,10,3.2,40),[n(t,1,{}),n(e,1,{}),new ot({color:2764081})]);s.position.y=1.6;let r=new fe(new Ln(8.2,1.15,12,40),new ot({color:new Oe().setRGB(.86,.88,.9,We),metalness:.95,roughness:.16}));r.rotation.x=Math.PI/2,r.position.y=3.2;let a=new fe(new Ln(3.9,.55,8,32),new ot({color:new Oe().setRGB(.09,.09,.1,We),roughness:.55,metalness:0}));a.rotation.x=Math.PI/2,a.position.y=3.25;let o=new ot({color:new Oe().setRGB(.78,.8,.83,We),metalness:.9,roughness:.26}),l=new Bt(.62,.62,.55,6);for(let c of[s,r,a])c.castShadow=c.receiveShadow=!0,i.add(c);for(let c=0;c<6;c++){let h=c/6*Math.PI*2+.26,u=new fe(l,o);u.position.set(Math.cos(h)*5.75,3.42,Math.sin(h)*5.75),u.rotation.y=h,u.castShadow=!0,i.add(u)}return i}},cap:{make(){let i=yu("capEdge"),e=yu("capUnder"),t=new ot({map:i.map,bumpMap:i.bump,bumpScale:1,roughnessMap:i.rough,roughness:1,metalness:0}),n=new ot({roughness:.5}),s=new ot({map:e.map,bumpMap:e.bump,bumpScale:1.4,roughnessMap:e.rough,roughness:1,metalness:.65}),r=new fe(new Bt(10,10,2.4,32),[t,n,s]);return r.castShadow=r.receiveShadow=!0,r.userData={top:n},r},pose(i,e){i.hold.position.set(e.x,e.z||0,e.y),i.hold.rotation.set(e.pitch||0,-(e.yaw||0),0,"YXZ"),i.hold.scale.setScalar(Math.max(.001,e.s==null?1:e.s));let t=i.root.userData;e.top&&i.topKey!==e.topKey&&(t.top.map=Nl(e.top,t.top.map),t.top.needsUpdate=!0,i.topKey=e.topKey)}},well:{make(){let i=new rn(iA());i.colorSpace=We,i.anisotropy=4;let e=new Xt({map:i,emissive:new Oe(.42,.14,.85),emissiveIntensity:0,roughness:.12,metalness:0,clearcoat:1,clearcoatRoughness:.03}),t=new fe(new Hn(10,48,32),e);t.castShadow=t.receiveShadow=!0;let n=new tt;n.position.y=10,n.rotation.y=-Math.PI/2,n.add(t);let s=new tt;return s.add(n),s.userData={glass:e,spin:n},s},pose(i,e){let t=Math.max(.001,e.s==null?1:e.s),n=i.root.userData;i.hold.position.set(e.x,e.z||0,e.y),i.hold.scale.setScalar(t),i.hold.rotation.set(0,0,0);let s=i.rl==null?e.roll||0:i.rl,r=(e.roll||0)-s;if(i.rl=e.roll||0,r>1e-4&&r<200){let a=e.ra||0;Dx.set(Math.sin(a),0,-Math.cos(a)),n.spin.quaternion.premultiply(nA.setFromAxisAngle(Dx,r/10))}n.glass.emissiveIntensity=.05*Math.max(0,(e.light==null?1:e.light)-.6)}}},nA=new Ct,Dx=new E;function iA(){let t=document.createElement("canvas");t.width=512,t.height=256;let n=t.getContext("2d"),s=512*.5,r=256/2,a=40;return n.fillStyle="#050407",n.fillRect(0,0,512,256),n.fillStyle="#f4f3f1",n.beginPath(),n.ellipse(s,r,a,a*1.02,0,0,Math.PI*2),n.fill(),n.fillStyle="#060508",n.font='900 62px Exo, "Arial Black", Arial, sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText("8",s,r+3),t}var Dl=[1,.68,.08],Pp=300,Jx=`uniform vec3 uS[2]; uniform vec2 uDir[2]; uniform float uK;
float sirenBeam(vec2 d, vec2 dir) { vec2 u = d / max(length(d), 0.001); return smoothstep(0.84, 0.99, abs(dot(u, dir))); }   // in one beam or the other (they point opposite ways)
`,sA=`varying vec3 vW; varying vec2 vUv;
void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,rA=Jx+`uniform vec3 uCol;
varying vec3 vW; varying vec2 vUv;
void main() {
  vec3 e = vec3(0.0);
  for (int i = 0; i < 2; i++) {
    vec2 d = vW.xz - uS[i].xz; float r = length(d);
    float fade = 1.0 - smoothstep(${(Pp*.3).toFixed(1)}, ${Pp.toFixed(1)}, r);   // dimmer farther off, and nothing at all by its reach
    float fall = fade / (1.0 + r * r / 2600.0);
    float beam = sirenBeam(d, uDir[i]) * smoothstep(5.0, 22.0, r);   // (out from under the lamp)
    float near = exp(-r * r / 900.0);                                 // the lamp's own light round its foot, all ways
    e += uCol * (beam * fall * 1.6 + near * 0.55 + fall * 0.08);
  }
  e *= smoothstep(0.0, 0.07, vUv.x) * smoothstep(1.0, 0.93, vUv.x);   // (fading out where the floor meets the side walls)
  e = vec3(1.0) - exp(-1.5 * e * uK);
  e += vec3(max(0.0, dot(e, vec3(0.3333)) - 0.42) * 0.6);            // where it is strongest it burns toward white, as bright light does
  gl_FragColor = vec4(e, dot(e, vec3(0.3333)) * 0.72);              // (its colour tints the floor)
}`,aA=`varying vec3 vN; varying vec3 vVN; varying vec3 vV;
void main() { vN = normal; vVN = normalize(normalMatrix * normal); vec4 v = modelViewMatrix * vec4(position, 1.0); vV = v.xyz; gl_Position = projectionMatrix * v; }`,oA=`uniform vec3 uCol; uniform vec2 uAim; uniform float uK;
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
}`,lA=`varying vec2 vP;
void main() {                          // a picture always facing the eye, a little in front of the lamp (so it lies over the dome)
  vP = position.xy * 2.0;
  vec4 v = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  v.xy += position.xy * vec2(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz)); v.z += 9.0;
  gl_Position = projectionMatrix * v;
}`,cA=`uniform vec3 uCol; uniform float uK; uniform float uFace;
varying vec2 vP;
void main() {
  float r = length(vP);
  float halo = exp(-r * r * 11.0) * 1.1 + exp(-r * 4.5) * 0.4;                  // the glow in the air round it
  float core = exp(-r * r * 260.0) * (0.35 + 1.3 * uFace);                        // its hot middle, blinding as a beam faces you
  float flare = exp(-vP.y * vP.y * 1400.0) * pow(max(0.0, 1.0 - abs(vP.x)), 2.0) * uFace * 1.1;   // and a streak across it
  vec3 e = (uCol * (halo * (0.7 + 0.6 * uFace) + flare) + vec3(1.0, 0.95, 0.8) * core) * uK * (1.0 - smoothstep(0.6, 1.0, r));
  e = vec3(1.0) - exp(-1.6 * e);
  gl_FragColor = vec4(e, dot(e, vec3(0.3333)) * 0.55);
}`,hA=Jx+`uniform vec3 uColL;
vec3 sirenOn(vec3 w) {                 // the sirens' light on the wall and its posts: brightest close by and where a beam points
  vec3 e = vec3(0.0);
  for (int i = 0; i < 2; i++) { vec3 d = w - uS[i]; float r2 = dot(d, d); e += uColL * (sirenBeam(d.xz, uDir[i]) * 2.6 + 0.6) * (1.0 / (1.0 + r2 / 900.0)); }
  return e * uK;
}
`,Mp={blending:mn,blendEquation:Yt,blendSrc:Ut,blendDst:fn,blendSrcAlpha:Ut,blendDstAlpha:fn},uA=()=>rb.replace("gl_FragColor = vec4(uCol * (uK * core * along * haze), 0.0);",`float k = uK * core * along * haze; vec3 c = uCol + vec3(0.0, 0.25, 0.5) * smoothstep(0.4, 0.0, vT);   // (whiter close to the lamp)
  vec3 e = vec3(1.0) - exp(-1.6 * k * c); gl_FragColor = vec4(e, min(1.0, k) * 0.42);`);Li.gate={make(){let i=new tt,e=new tt,t=(x,g,m)=>new Oe().setRGB(x,g,m,We),n={uS:{value:[new E,new E]},uDir:{value:[new Ie(1,0),new Ie(1,0)]},uCol:{value:new E(...Dl)},uK:{value:0},uColL:{value:new E(...new Oe().setRGB(...Dl,We).toArray())}},s=x=>(x.onBeforeCompile=g=>{Object.assign(g.uniforms,{uS:n.uS,uDir:n.uDir,uK:n.uK,uColL:n.uColL}),g.fragmentShader=hA+g.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  totalEmissiveRadiance += diffuseColor.rgb * sirenOn(vLfW);`)},x.customProgramCacheKey=()=>"gate|siren",x),r=s(new ot({roughness:.92})),a=s(new ot({roughness:.6}));a.polygonOffset=!0,a.polygonOffsetFactor=-2,a.polygonOffsetUnits=-2;let o=s(new ot({color:t(.42,.43,.46),roughness:.92})),l=new ot({color:t(.2,.2,.21),roughness:.8}),c=new fe(new Mt(1,1,1),[o,o,a,l,r,r]);c.name="body";let h=s(new ot({color:t(.3,.33,.36),metalness:.55,roughness:.38})),u=[0,1].map(()=>new fe(new Mt(1,1,1),h));for(let x of[c,...u])x.castShadow=x.receiveShadow=!0,e.add(x);let f=[0,1].map(()=>{let x=new tt;x.scale.setScalar(2.3);let g=new fe(new Bt(3.4,3.8,2.2,20),h);g.position.y=1.1,g.castShadow=!0;let m=new mt({uniforms:{uCol:{value:new E(...Dl)},uAim:{value:new Ie(1,0)},uK:{value:0}},vertexShader:aA,fragmentShader:oA}),b=new fe(new Hn(3.2,24,12,0,Math.PI*2,0,Math.PI/2),m);b.position.y=4.2;let _=new fe(new Bt(3.2,3.2,2,24,1,!0),m);_.position.y=3.2;let v=new Rt;v.position.y=4;let w=[0,1].map(()=>{let S=new wa(1,1,24,1,!0);S.translate(0,-.5,0);let y=new mt(Object.assign({uniforms:{uCol:{value:new E(...Dl)},uK:{value:0},uTime:Vp},vertexShader:sb,fragmentShader:uA(),transparent:!0,depthWrite:!1,side:Fn},Mp)),M=new fe(S,y);return M.frustumCulled=!1,M.renderOrder=5,M.position.y=4,M});return x.add(g,_,b,v,...w),x.userData={domeM:m,heart:v,beams:w},e.add(x),x}),d=[0,1].map(()=>{let x=new fe(new _t(1,1),new mt(Object.assign({uniforms:{uCol:{value:new E(...Dl)},uK:{value:0},uFace:{value:0}},vertexShader:lA,fragmentShader:cA,transparent:!0,depthWrite:!1},Mp)));return x.renderOrder=6,x.frustumCulled=!1,i.add(x),x}),p=new fe(new _t(1,1),new mt(Object.assign({uniforms:n,vertexShader:sA,fragmentShader:rA,transparent:!0,depthWrite:!1},Mp)));return p.rotation.x=-Math.PI/2,p.renderOrder=4,p.frustumCulled=!1,i.add(e,p),i.userData={body:c,posts:u,sirens:f,halos:d,pool:p,SU:n,lift:e,face:r,top:a,side:o,dark:l,steel:h},i},pose(i,e){let t=i.root.userData,n=e.h,s=e.up==null?1:e.up,r=e.siren||0,a=e.flash||0,o=r*(1+.8*a);i.hold.position.set(e.x,0,e.y),i.hold.rotation.set(0,0,0),i.hold.scale.setScalar(1),t.lift.position.y=(s-1)*n,t.body.scale.set(e.w,n*1.45,e.d),t.body.position.set(0,n-n*1.45/2,-e.d/2),i.faceKey!==e.faceKey&&(t.face.map=Nl(e.face,t.face.map),t.face.needsUpdate=!i.faceKey,i.faceKey=e.faceKey),(!t.top.map||t.top.map.image!==e.top)&&(t.top.map=Nl(e.top,null),t.top.needsUpdate=!0),co.setFromMatrixPosition($t.matrixWorld),t.posts.forEach((l,c)=>{let h=(c?1:-1)*(e.w/2-16),u=n+4;l.scale.set(11,u*1.4,e.d+2),l.position.set(h,u-u*1.4/2,-e.d/2);let f=t.sirens[c],d=f.userData,p=(e.spin||0)+c*1.7;f.position.set(h,u,-e.d/2),f.visible=s>.05,d.domeM.uniforms.uK.value=o,d.domeM.uniforms.uAim.value.set(Math.cos(p),Math.sin(p)),d.beams.forEach((b,_)=>{let v=p+_*Math.PI,w=66,S=Math.tan(.22)*w;ir.set(Math.cos(v),-.16,Math.sin(v)).normalize(),b.quaternion.setFromUnitVectors(ab,ir),b.scale.set(S,w,S),b.material.uniforms.uK.value=1.3*o,b.visible=o>.01}),f.updateMatrixWorld(),Rs.setFromMatrixPosition(d.heart.matrixWorld),t.SU.uS.value[c].copy(Rs),t.SU.uDir.value[c].set(Math.cos(p),Math.sin(p));let x=t.halos[c],g=ir.copy(co).sub(Rs).setY(0).normalize(),m=Math.abs(Math.cos(p)*g.x+Math.sin(p)*g.z);x.visible=o>.01&&f.visible,x.position.set(h,u+4*f.scale.y+t.lift.position.y,-e.d/2),x.scale.setScalar(96*(.9+.1*Math.min(1,o))),x.material.uniforms.uK.value=o,x.material.uniforms.uFace.value=Math.pow(m,8)}),t.pool.visible=o>.01,t.pool.scale.set(e.w+60,Pp*2+20,1),t.pool.position.set(0,.12,-e.d/2),t.SU.uK.value=o}};var nr=20,Fl=5;Li.dais={make(){let i=new tt,e=(u,f,d)=>new Oe().setRGB(u,f,d,We),t=new ot({color:e(.27,.3,.34),metalness:.6,roughness:.34}),n=new ot({color:e(.5,.54,.58),metalness:.45,roughness:.32}),s=new bt({color:16777215,toneMapped:!1}),r=new bt({color:16777215,toneMapped:!1,transparent:!0,opacity:.55}),a=new fe(new Bt(nr,nr+1.6,Fl-1.2,48),t);a.position.y=(Fl-1.2)/2;let o=new fe(new Bt(nr-.9,nr-.4,1.2,48),n);o.position.y=Fl-.6;let l=new fe(new Ln(nr-.95,.62,8,72),s);l.rotation.x=Math.PI/2,l.position.y=Fl;let c=new fe(new Ln(nr*.6,.36,6,56),r);c.rotation.x=Math.PI/2,c.position.y=Fl+.02;let h=[];for(let u=0;u<10;u++){let f=(u+.5)/10*Math.PI*2,d=new fe(new Hn(.9,10,6),s);d.position.set(Math.cos(f)*(nr+.95),1.6,Math.sin(f)*(nr+.95)),h.push(d)}for(let u of[a,o])u.castShadow=u.receiveShadow=!0,i.add(u);return i.add(l,c,...h),i.userData={glow:s,soft:r,steel:t,deck:n,made:{skirt:t.color.clone(),deck:n.color.clone(),sm:t.metalness,sr:t.roughness,dm:n.metalness,dr:n.roughness},fin:null},i},pose(i,e){i.hold.position.set(e.x,e.z||0,e.y),i.hold.rotation.set(0,0,0),i.hold.scale.setScalar(e.s||1);let t=i.root.userData,n=e.col||[1,1,1],s=e.flash||0,r=e.fin||null,a=r?r.id||JSON.stringify(r):"";if(t.fin!==a){t.fin=a;let o=t.made;r?(t.steel.color.setStyle(r.skirt,We),t.deck.color.setStyle(r.deck,We),t.steel.metalness=r.metal,t.steel.roughness=r.rough,t.deck.metalness=r.metal*.8,t.deck.roughness=r.rough):(t.steel.color.copy(o.skirt),t.deck.color.copy(o.deck),t.steel.metalness=o.sm,t.steel.roughness=o.sr,t.deck.metalness=o.dm,t.deck.roughness=o.dr)}t.glow.color.setRGB(n[0],n[1],n[2],We).lerp(lo.setRGB(1,1,1),s*.7).multiplyScalar(1+s),t.soft.color.setRGB(n[0],n[1],n[2],We),t.soft.opacity=.45+.5*s}};var fA=(i,e,t,n)=>`
attribute vec3 aN; attribute vec2 aU; attribute vec2 aT; attribute vec3 aG;
varying vec3 vN; varying vec3 vG; varying vec2 vT; varying vec2 vU; varying vec3 vP; varying vec4 vH; varying float vK; varying vec3 vR; varying vec3 vRN;
${i}
${n}
void main() {
  vec3 p = position, n = aN; vK = lfWave(p); vR = p; vRN = n; float rz = p.z;      // (vR, vRN: where it is at rest, for the developer's suit's grid)
  lfSkin(p, n);
  vT = aT; vU = aU * 1.27;
  vN = normalize(normalMatrix * n); vG = normalMatrix * lfAlong(aG);
  vec4 e = modelViewMatrix * vec4(p, 1.0);
  vP = e.xyz; vH = vec4((modelViewMatrix * vec4(lfCarry(${t}, vec3(${e.c.map(s=>s.toFixed(4)).join(", ")})), 1.0)).xyz, ${e.r.toFixed(3)} * length(modelViewMatrix[0].xyz));
  e.x += lfJump(rz, uGl) * length(modelViewMatrix[0].xyz);      // (the developer's suit glitching: a slice of it jumps sideways)
  gl_Position = projectionMatrix * e;
}`,kp=new Je().set(-1,0,0,0,0,0,1,0,0,1,0,0,0,0,0,1),dA=5,Vt=null,Ip=!0;function pA(i){if(Vt)return!0;let e=i.verts,t=i.buf,n=i.off,s=i.q,r=new Int16Array(t,n.pos,e*3),a=new Float32Array(e*3);for(let u=0;u<e*3;u++)a[u]=s.c[u%3]+Math.max(-1,r[u]/32767)*s.h[u%3];let o=new dt;o.setAttribute("position",new je(a,3)),o.setAttribute("aN",new je(new Int8Array(t,n.nrm,e*3),3,!0)),o.setAttribute("aT",new je(new Uint16Array(t,n.at,e*2),2,!0)),o.setAttribute("aG",new je(new Int8Array(t,n.tan,e*3),3,!0)),o.setAttribute("aB",new je(new Uint8Array(t,n.bone,e*4),4,!1)),o.setAttribute("aW",new je(new Uint8Array(t,n.w,e*4),4,!0)),o.setAttribute("aU",new je(new Int8Array(t,n.uv,e*2),2,!0)),o.setIndex(new je(new Uint16Array(t,n.idx,i.tris*3),1)),o.computeBoundingSphere();let l=null;if(i.lite){let u=i.lite,f=u.pts.length;l=new dt,l.userData={shadow:[0,u.shadow*3],body:[u.shadow*3,u.tris*3]};for(let d in o.attributes){let p=o.attributes[d],x=p.itemSize,g=new p.array.constructor(f*x);for(let m=0;m<f;m++)for(let b=0,_=u.pts[m]*x;b<x;b++)g[m*x+b]=p.array[_+b];l.setAttribute(d,new je(g,x,p.normalized))}l.setIndex(new je(u.idx,1)),l.boundingSphere=o.boundingSphere,l.setDrawRange(...l.userData.body)}let c={};for(let u of["col","nrm","orm","env"]){let f=c[u]=new Wt(i.pics[u]);f.flipY=!1,f.colorSpace=Jt,f.magFilter=xt,f.minFilter=u==="env"?xt:dn,f.generateMipmaps=u!=="env",f.needsUpdate=!0}let h=u=>u.replace(/\bvarying /g,"centroid varying ");return Vt={g:o,lite:l,tex:c,fs:h(i.fs),skin:i.skin,rest:i.rest,vs:h(fA(i.skin,i.head,i.headBone,i.wave)),head:i.head||null,q:s},Li.bot=mA,Wr&&Up("bot"),!0}var mA={make(){let i={uB:{value:new Float32Array(Vt.rest)},uCol:{value:Vt.tex.col},uNrm:{value:Vt.tex.nrm},uOrm:{value:Vt.tex.orm},uEnv:{value:Vt.tex.env},uSoft:{value:.2},uLit:{value:1},uKey:{value:new E},uKeyD:{value:new E(0,0,1)},uGlow:{value:.1},uTint:{value:new E},uTa:{value:0},uRim:{value:new E},uFlash:{value:0},uSuit:{value:new E(1,1,1)},uSa:{value:0},uFin:{value:0},uFab:Mn.fab,uT:{value:-1},uClock:{value:0},uGl:{value:new at},uOut:{value:5.5},uTall:{value:1},uBl:{value:new Ie(1,0)}},e=new fe(Vt.lite||Vt.g,Zx(i));e.matrixAutoUpdate=!1,e.matrix.copy(kp),e.castShadow=!0,e.receiveShadow=!1,e.frustumCulled=!1,e.onBeforeShadow=(s,r,a,o,l)=>{l===Vt.lite&&l.setDrawRange(...l.userData.shadow)},e.onAfterShadow=(s,r,a,o,l)=>{l===Vt.lite&&l.setDrawRange(...l.userData.body)};let t=new Gs;t.onBeforeCompile=s=>{s.uniforms.uB=i.uB,s.vertexShader=`attribute vec3 aN;
${Vt.skin}
`+s.vertexShader.replace("#include <begin_vertex>",`
  vec3 transformed = position, lfN = aN;
  lfSkin(transformed, lfN);`)},t.customProgramCacheKey=()=>"lf-bot-depth",e.customDepthMaterial=t;let n=new tt;return n.add(e),n.userData={U:i,mesh:e,solid:e.material,holo:gA(i)},n},pose(i,e){i.hold.position.set(e.x,e.z||0,e.y),i.hold.rotation.set(0,-(e.yaw||0),0),i.hold.scale.setScalar(e.s||1),Vt.lite&&(i.root.userData.mesh.geometry=!Ip||ze.domElement.height/2*$t.projectionMatrix.elements[5]*(e.s||1)/ub.setFromMatrixPosition($t.matrixWorld).distanceTo(i.hold.position)>dA?Vt.g:Vt.lite);let t=i.root.userData.U,n=(u,f,d)=>{let p=f||d;u.value.set(p[0],p[1],p[2])};e.bones&&t.uB.value.set(e.bones),t.uGlow.value=e.glow==null?.1:e.glow,t.uFlash.value=e.flash||0,n(t.uTint,e.tint,[0,0,0]),t.uTa.value=e.tint?1:0,n(t.uRim,e.rim,[0,0,0]);let s=i.root.userData,r=e.suit&&e.suit.fin===4,a=r&&Mn.on&&e.burst||null,o=a?Mn.tex:Vt.tex;n(t.uSuit,e.suit&&e.suit.col,[1,1,1]),t.uSa.value=e.suit?1:0,t.uFin.value=!e.suit||r&&!a?0:e.suit.fin;let l=e.suit&&e.suit.fin===5&&e.burst||null,c=s.mesh,h=e.suit&&e.suit.fin===5?s.holo:s.solid;if(c.material!==h&&(c.material=h,c.castShadow=h===s.solid),l&&l.g?t.uGl.value.fromArray(l.g):t.uGl.value.set(0,0,0,0),t.uCol.value=o.col,t.uNrm.value=o.nrm,t.uOrm.value=o.orm,t.uT.value=a?a.t:l?l.t:-1,t.uClock.value=a?a.clock:l?l.clock:0,t.uTall.value=ze.domElement.height,t.uBl.value.set(1,e.flash||0),a&&!s.worn&&i.root.add(...s.worn=Mn.put(i.root)),s.worn)for(let u of s.worn)u.visible=!!a}},Zx=i=>new mt({uniforms:i,vertexShader:Vt.vs,fragmentShader:Vt.fs}),gA=i=>new mt({uniforms:i,vertexShader:Vt.vs,fragmentShader:Vt.fs,transparent:!0,side:Nt,depthWrite:!0,blending:mn,blendEquation:Yt,blendSrc:Ut,blendDst:fn,blendSrcAlpha:Ut,blendDstAlpha:fn}),Mn={on:!1,fab:{value:null},tex:{},gear:null,spray:null,mat:null,put(i){let e=i.userData.U,t=Mn.tex,n=i.children[0],s=new fe(Mn.gear,Zx({...e,uCol:{value:t.gcol},uNrm:{value:t.gnrm},uOrm:{value:t.gorm}})),r=new us(Mn.spray,new mt({uniforms:e,...Mn.mat}));s.castShadow=!0,s.receiveShadow=!1,s.customDepthMaterial=n.customDepthMaterial,r.renderOrder=3;for(let a of[s,r])a.matrixAutoUpdate=!1,a.matrix.copy(kp),a.frustumCulled=!1;return[s,r]}};async function xA(i){if(Mn.on||!Vt)return;for(let[n,s]of Object.entries(i.pics)){let r=new Wt(s);r.flipY=!1,r.colorSpace=Jt,r.magFilter=xt,r.minFilter=dn,r.generateMipmaps=!0,r.anisotropy=4,n==="fab"?(r.wrapS=r.wrapT=Sn,Mn.fab.value=r):Mn.tex[n]=r,r.needsUpdate=!0}let e=Vt.q,t=(n,s,r)=>{let a=new dt,o=n.n,l=n.stride,c=0;for(let[h,u]of s){let f=new Float32Array(o*u);for(let d=0;d<o;d++)for(let p=0;p<u;p++)f[d*u+p]=r&&h==="aP"?e.c[p]+n.buf[d*l+c+p]*e.h[p]:n.buf[d*l+c+p];c+=u,a.setAttribute(h==="aP"?"position":h,new je(f,u))}return n.idx&&a.setIndex(new je(n.idx,1)),a};Mn.gear=t(i.gear,i.gearAt,!0),Mn.spray=t(i.spray,i.sprayAt),Mn.mat={transparent:!0,depthWrite:!1,blending:mn,blendEquation:Yt,blendSrc:Ut,blendDst:fn,fragmentShader:i.fs,vertexShader:`attribute vec3 aN; uniform float uTall;
${Vt.skin}
${i.wave}
${i.vs}
void main() {
  vec3 p = position, n = aN; lfSkin(p, n); float size = lfDrop(position, p, n) * 1.7; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  vS.z = size * length(modelViewMatrix[0].xyz) * projectionMatrix[1][1] * uTall / gl_Position.w; gl_PointSize = vS.z = size > 0.0 ? max(vS.z, 1.5) : 0.0; if (size <= 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}`};try{for(let s of[Mn.fab.value,...Object.values(Mn.tex)])ze.initTexture(s);let n=Tu("bot",!1);n.root.add(...Mn.put(n.root)),n.hold.scale.setScalar(.001),Np.push(n),await ze.compileAsync(n.hold,$t,vt),await Ul([n])}catch{}Mn.on=!0}var Fx={w:44,d:12.7,top:17,dj:12.85,deck:10.5,dz:-.35,pr:5.5},_n=(i,e,t)=>new Oe().setRGB(i,e,t,We),Bp=(i,e,t)=>i.color.setRGB(e[0],e[1],e[2],We).multiplyScalar(t);function $x(i){let t=document.createElement("canvas");t.width=t.height=128,i(t.getContext("2d"),128/2);let n=new rn(t);return n.colorSpace=We,n}var Nx=null,Ux=null;function bA(){return Nx||(Nx=$x((i,e)=>{i.fillStyle="#0c0c10",i.fillRect(0,0,e*2,e*2);for(let t=e*.38;t<e-1;t+=1.5)i.strokeStyle=`rgba(165,172,190,${.06+.1*Math.abs(Math.sin(t*.43))})`,i.lineWidth=.7,i.beginPath(),i.arc(e,e,t,0,Math.PI*2),i.stroke()}))}function Ox(){return Ux||(Ux=$x((i,e)=>{i.fillStyle="#fff",i.fillRect(0,0,e*2,e*2),i.fillStyle="#26262e",i.fillRect(e*.15,e*.82,e*1.7,e*.36),i.beginPath(),i.arc(e,e,e*.12,0,Math.PI*2),i.fill()}))}function Qx(i,e,t){let n=e?e.id||JSON.stringify(e):"";if(i.fin!==n){if(i.fin=n,!i.made){i.made={};for(let[s,r]of Object.entries(t))r&&(i.made[s]={c:r.color.clone(),m:r.metalness,r:r.roughness})}for(let[s,r]of Object.entries(t)){if(!r)continue;let a=i.made[s];e&&e[s]?(r.color.setStyle(e[s],We),r.metalness=s==="trim"?Math.max(.6,e.metal):e.metal,r.roughness=s==="trim"?Math.min(.32,e.rough):e.rough):(r.color.copy(a.c),r.metalness=a.m,r.roughness=a.r)}}}Li.djdesk={make(){let i=new tt,e=Fx,t={recs:[],eq:[],led:[],neon:[]},n=new ot({color:_n(.1,.11,.14),metalness:.35,roughness:.42}),s=new ot({color:_n(.2,.22,.27),metalness:.55,roughness:.32}),r=new ot({color:_n(.74,.77,.81),metalness:.85,roughness:.26}),a=new ot({color:16777215,map:bA(),metalness:.25,roughness:.28}),o=new ot({color:16777215,map:Ox(),emissive:16777215,emissiveMap:Ox(),emissiveIntensity:.45,roughness:.4}),l=new bt({color:16777215,toneMapped:!1}),c=new bt({color:_n(.25,.95,1),toneMapped:!1}),h=(x,g,m,b,_)=>(x.position.set(g,m,b),_&&(x.castShadow=!0),x.receiveShadow=!0,i.add(x),x),u=e.top-1.4;h(new fe(new Mt(e.w,u,e.d),n),0,u/2,0,!0),h(new fe(new Mt(e.w+1.6,1.4,e.d+1.4),s),0,e.top-.7,0,!0),h(new fe(new Mt(e.w-3,.9,.5),l),0,u-1.4,e.d/2+.26),h(new fe(new Mt(e.w-3,.7,.5),c),0,1.6,e.d/2+.26);for(let x=0;x<7;x++){let g=new bt({color:new Oe().setHSL(.52+x/6*.36,1,.58,We),toneMapped:!1}),m=h(new fe(new Mt(3,1,.5),g),(x-3)*5,4,e.d/2+.26);t.eq.push(m)}for(let x of[-1,1]){let g=x*e.deck,m=e.dz,b=e.top;h(new fe(new Mt(e.pr*2+2.6,1,e.pr*2+1.6),s),g,b+.5,m,!1),h(new fe(new Bt(e.pr,e.pr,1,40),r),g,b+1.5,m,!1);let _=new tt;_.position.set(g,b+2,m);let v=new fe(new Bt(e.pr-.3,e.pr-.3,.4,40),a);v.position.y=.2,v.receiveShadow=!0;let w=new fe(new Bt(1.75,1.75,.46,24),o);w.position.y=.22,_.add(v,w),i.add(_),t.recs.push(_);let S=h(new fe(new Mt(.55,.5,e.pr*1.5),r),g+x*(e.pr+.4),b+2.6,m-.6,!1);S.rotation.y=x*.32,h(new fe(new Bt(.9,.9,1.4,12),r),g+x*(e.pr+.8),b+1.8,m-e.pr*.75,!1)}let f=h(new fe(new Mt(7.2,1.4,e.pr*2+.6),s),0,e.top+.7,e.dz,!1);f.receiveShadow=!0;let d=new ot({color:_n(.85,.87,.9),metalness:.6,roughness:.3});for(let x of[-2,2])for(let g of[-4,-2.2,-.4])h(new fe(new Bt(.62,.7,.9,10),d),x,e.top+1.85,e.dz+g,!1);for(let x of[-1.1,1.1])for(let g=0;g<5;g++){let m=new bt({color:g<3?_n(.3,1,.45):g<4?_n(1,.85,.2):_n(1,.25,.3),toneMapped:!1});t.led.push(h(new fe(new Mt(.75,.3,.6),m),x,e.top+1.5,e.dz+3.4-g*.85,!1))}t.fader=h(new fe(new Mt(1.8,.9,1),d),0,e.top+1.85,e.dz+4.6,!1),t.wings=[];for(let x of[-1,1]){let g=new tt;g.position.x=x*e.w/2,g.visible=!1,i.add(g);let m=[[new Mt(1,u,e.d),n,u/2,0,!0],[new Mt(1,1.4,e.d+1.4),s,e.top-.7,0,!0],[new Mt(1,.9,.5),l,u-1.4,e.d/2+.26],[new Mt(1,.7,.5),c,1.6,e.d/2+.26]];for(let[b,_,v,w,S]of m){let y=new fe(b,_);y.position.set(x*.5,v,w),y.receiveShadow=!0,S&&(y.castShadow=!0),g.add(y)}t.wings.push(g)}{let x=new tt;x.visible=!1,i.add(x),t.lap=x;let g=new ot({color:_n(.16,.17,.2),metalness:.7,roughness:.3}),m=new fe(new Mt(8,.5,5.6),g);m.position.set(0,e.top+.25,.3),x.add(m);let b=new tt;b.position.set(0,e.top+.5,-2.4),b.rotation.x=-.32,x.add(b);let _=new fe(new Mt(8,5.4,.35),g);_.position.set(0,2.7,0),_.castShadow=!0,b.add(_);let v=new bt({color:_n(.04,.07,.16),toneMapped:!1}),w=new fe(new _t(7.2,4.6),v);w.position.set(0,2.75,.19),b.add(w),t.lapBars=[];for(let S=0;S<9;S++){let y=new bt({color:new Oe().setHSL(.5+S/8*.35,1,.6,We),toneMapped:!1}),M=new fe(new _t(.55,1),y);M.position.set(-3.1+S*.775,1,.2),b.add(M),t.lapBars.push(M)}}let p=new ot({color:_n(.45,1,.2),emissive:_n(.35,1,.1),emissiveIntensity:.6,transparent:!0,opacity:.82,roughness:.08,metalness:0});return t.flask=h(new fe(new Bt(.9,3,5,16),p),-e.w/2+3.2,e.top+2.5,-3.2,!1),h(new fe(new Bt(.85,.9,2.4,12),p),-e.w/2+3.2,e.top+6.2,-3.2,!1),Object.assign(t,{neon:l,glass:p,body:n,plate:s,steel:r,fin:""}),i.userData=t,i},pose(i,e){i.hold.position.set(e.x,0,e.y),i.hold.rotation.set(0,-(e.yaw||0)+Math.PI,0),i.hold.scale.setScalar(e.s||1);let t=i.root.userData,n=e.k||0,s=e.e==null?.7:e.e,r=e.b||0,a=e.col||[1,.25,.8];Qx(t,e.fin||null,{body:t.body,plate:t.plate,trim:t.steel}),t.recs.forEach((h,u)=>{h.rotation.y=-(e.sec||0)*3.49+(u?.9:0)+(u===1&&e.sc||0)}),t.eq.forEach((h,u)=>{let f=Math.max(.08,Math.min(1,s*(.62+.38*Math.sin(r*3.1+u*1.9))+n*.35-Math.abs(u-3)*.05));h.scale.y=1+f*9,h.position.y=2.4+h.scale.y/2});let o=Math.min(1,s*.75+n*.4);t.led.forEach((h,u)=>{h.visible=u%5<Math.round(o*5+(u>=5?-.4:0))}),t.fader.position.x=2.3*Math.sin(r*Math.PI/8),Bp(t.neon,a,.75+.8*n),t.glass.emissiveIntensity=.45+.6*n;let l=e.wing||0;for(let h of t.wings)h.visible=l>0,l>0&&(h.scale.x=l);t.lap.visible=l>=8,l>=8&&(t.lap.position.x=Fx.w/2+l*.55,t.lapBars.forEach((h,u)=>{let f=Math.max(.1,Math.min(1,s*(.55+.45*Math.sin(r*2.7+u*1.3))+n*.3));h.scale.y=.4+f*3.6,h.position.y=.5+h.scale.y/2}));let c=t.recs[0].children[1].material;c.color.setRGB(a[0],a[1],a[2],We),c.emissive.setRGB(a[0],a[1],a[2],We)}};Li.speaker={make(){let i=new tt,e=24,t=42,n=16,s={},r=new ot({color:_n(.085,.09,.11),metalness:.2,roughness:.58}),a=new ot({color:_n(.04,.04,.05),roughness:.7}),o=new ot({color:_n(.17,.18,.21),metalness:.35,roughness:.38,side:Nt}),l=new ot({color:_n(.62,.65,.7),metalness:.85,roughness:.28}),c=new bt({color:16777215,toneMapped:!1}),h=new fe(new Mt(e,t,n),r);h.position.y=t/2,h.castShadow=h.receiveShadow=!0,i.add(h);let u=(p,x,g)=>{let m=new tt;m.position.set(0,p,n/2);let b=new fe(new Ln(x,x*.11,8,32),a);m.add(b);let _=new fe(new Ln(x*1.13,x*.06,6,32),l);m.add(_);let v=new tt,w=new fe(new Bt(x*.92,x*.3,x*.42,28,1,!0),o);w.rotation.x=Math.PI/2,w.position.z=-x*.21;let S=new fe(new Hn(x*.3,14,7,0,Math.PI*2,0,Math.PI/2),a);return S.rotation.x=Math.PI/2,S.position.z=-x*.42,v.add(w,S),m.add(v),i.add(m),g&&(s.pump=v),m};u(14,8.4,!0),u(33.5,3.4,!1),Object.assign(s,{ring:c,cab:r,trim:l,fin:""});let f=new fe(new Ln(10.4,.45,6,40),c);f.position.set(0,14,n/2+.3),i.add(f);let d=new fe(new Mt(e-3,.7,.5),c);return d.position.set(0,t-2,n/2+.26),i.add(d),i.userData=s,i},pose(i,e){i.hold.position.set(e.x,0,e.y),i.hold.rotation.set(0,-(e.yaw||0)+Math.PI,0),i.hold.scale.setScalar(e.s||1);let t=i.root.userData,n=e.k||0;Qx(t,e.fin||null,{body:t.cab,trim:t.trim}),t.pump.position.z=n*1.6,Bp(t.ring,e.col||[.25,.95,1],.35+1.25*n)}};var wp=new Je,vA=new Je,yA=new E,_A=new Ct,MA=new E,wA=new E(0,1,0);Li.phones={make(){let i=Vt&&Vt.head||{c:[.06,2.24,39.11],r:11.16},e=i.r+.7,t=new tt,n=new tt,s=new ot({color:_n(.07,.07,.09),metalness:.45,roughness:.3}),r=new ot({color:_n(.16,.16,.19),roughness:.8}),a=new bt({color:16777215,toneMapped:!1}),o=new fe(new Ln(e,1.05,8,30,Math.PI),s);o.rotation.x=Math.PI/2,n.add(o);for(let l of[-1,1]){let c=new fe(new Bt(4.3,4.3,3.4,24),s);c.rotation.z=Math.PI/2,c.position.set(l*(e+1.2),0,-1.2);let h=new fe(new Ln(3.3,1.1,8,20),r);h.rotation.y=Math.PI/2,h.position.set(l*(e-.6),0,-1.2);let u=new fe(new Ln(2.9,.42,6,24),a);u.rotation.y=Math.PI/2,u.position.set(l*(e+2.95),0,-1.2);for(let f of[c,h,u])n.add(f);c.castShadow=!0}return n.position.set(i.c[0],i.c[1],i.c[2]),t.add(n),t.userData={ring:a},t},pose(i,e){wp.compose(yA.set(e.x,e.z||0,e.y),_A.setFromAxisAngle(wA,-(e.yaw||0)),MA.setScalar(e.s||1)).multiply(kp),e.at&&wp.multiply(vA.fromArray(e.at)),i.hold.matrixAutoUpdate=!1,i.hold.matrix.copy(wp),i.hold.matrixWorldNeedsUpdate=!0,Bp(i.root.userData.ring,e.col||[1,.25,.8],.6+.9*(e.k||0))}};var Su={crawler:[.55,.95,.12],bear:[.5,.88,1]};function Eu(i,e){let t=new Xt({vertexColors:i.vertexColors,map:i.map,color:i.color.clone(),roughness:i.roughness,metalness:i.metalness,emissive:i.emissive?i.emissive.clone():new Oe(0,0,0),emissiveMap:i.emissiveMap,normalMap:i.normalMap,side:i.side,name:i.name});return Object.assign(t,e)}function zp(i){let e=Eu(i,{roughness:.3,clearcoat:1,clearcoatRoughness:.12,envMapIntensity:1.1,sheen:.6,sheenRoughness:.35});return e.color.multiply(new Oe(1,.72,.4)),e.sheenColor.setRGB(1,.62,.25,We),e.emissive.setRGB(.95,.28,.02,We),e.emissiveIntensity=.16,e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += vec3(1.0, 0.42, 0.04) * pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.5) * 0.45;`)},e.customProgramCacheKey=()=>"rubber",e}function SA(i){let e=Eu(i,{roughness:.34,metalness:0,clearcoat:.85,clearcoatRoughness:.12,envMapIntensity:1.15});return e.onBeforeCompile=t=>{t.vertexShader=`attribute float _lip;
varying float vLip;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vLip = _lip;`),t.fragmentShader=`varying float vLip;
`+t.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.22, 0.02, 0.07), clamp(vLip, 0.0, 1.0) * 0.92);`)},e.customProgramCacheKey=()=>"frogskin",e}var AA=4;function TA(i){let e=Eu(i,{roughness:.07,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:.6,flatShading:!0,iridescence:.3,iridescenceIOR:1.3,iridescenceThicknessRange:[200,400]});return e.emissive.setRGB(.9,.95,1,We),e.emissiveIntensity=.05,e.onBeforeCompile=t=>{t.uniforms.uTime=Bl,t.vertexShader=`varying vec3 vSalt;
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
float lfSeam; vec3 lfJ = lfHash3(lfChunk(vSalt * ${AA.toFixed(2)}, lfSeam) * 1.37 + 3.1);   // fixed to the star: the chunks turn with it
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
totalEmissiveRadiance += vec3(1.0) * step(0.65, lfH) * lfTw * 2.4;`)},e.customProgramCacheKey=()=>"salt",e}function EA(i){let e=new Xt({map:i.map,normalMap:i.normalMap,normalScale:i.normalScale.clone(),roughnessMap:i.roughnessMap,metalnessMap:i.metalnessMap,roughness:i.roughness,metalness:i.metalness,emissiveMap:i.emissiveMap,emissive:new Oe(0,0,0),name:i.name,clearcoat:.6,clearcoatRoughness:.2,envMapIntensity:1.15});return e.emissiveMap&&(e.emissiveMap.colorSpace=Jt),e.userData.seam={value:new Oe(0,0,0)},e.userData.fill={value:0},e.onBeforeCompile=function(t){t.uniforms.uSeam=this.userData.seam,t.uniforms.uFill=this.userData.fill,t.fragmentShader=`uniform vec3 uSeam;
uniform float uFill;
`+t.fragmentShader.replace("#include <emissivemap_fragment>",`
#ifdef USE_EMISSIVEMAP
vec3 lfM = texture2D(emissiveMap, vEmissiveMapUv).rgb;
#else
vec3 lfM = vec3(0.0);
#endif
float lfNV = max(dot(normal, normalize(vViewPosition)), 0.0);
totalEmissiveRadiance = uSeam * (lfM.r * (0.3 + 1.3 * uFill) * (0.5 + 0.65 * lfNV) + lfM.g * (0.08 + 1.9 * uFill * uFill));
totalEmissiveRadiance += uSeam * lfM.r * pow(1.0 - lfNV, 2.0) * (0.25 + 0.75 * uFill);`)},e.customProgramCacheKey=()=>"acid",e}var eb=()=>({uEgg:{value:new at},uEgg2:{value:new at},uFrom:{value:new E(0,1,0)}});function RA(i){let e=new Xt({map:i.map,normalMap:i.normalMap,normalScale:new Ie(.55,.55),roughness:.42,metalness:0,emissiveMap:i.emissiveMap,emissive:new Oe(0,0,0),name:i.name,clearcoat:1,clearcoatRoughness:.14,envMapIntensity:1.1});e.emissiveMap&&(e.emissiveMap.colorSpace=Jt);for(let t of[e.map,e.normalMap,e.emissiveMap])t&&(t.wrapS=Sn);return e.userData.egg=eb(),e.onBeforeCompile=function(t){Object.assign(t.uniforms,this.userData.egg),t.uniforms.uTime=Bl,t.vertexShader=`attribute float _in;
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
totalEmissiveRadiance += lfCore * mix(lfLime * 1.3, lfHot * 2.4, pow(lfNV, 1.5) * (0.6 + 0.4 * lfCurlD)) * (0.75 + 0.5 * uEgg.x + uEgg.z) * lfBeat;`)},e.customProgramCacheKey=()=>"eggshell",e}function CA(i){let e=Eu(i,{roughness:.16,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.3});return e.color.setRGB(.03,.26,.03),e.emissive.setRGB(.12,.5,.02),e.emissiveIntensity=.5,e}var kx={},tb={value:3},nb={value:new E(1,1,0)};function PA(i,[e,t,n]){let s=new bt({color:new Oe().setRGB(e,t,n,We),side:jt});s.onBeforeCompile=a=>{a.uniforms.uEdge=tb,a.uniforms.uRes=nb,a.vertexShader=`uniform float uEdge;
uniform vec3 uRes;
`+a.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vec4 lfN = projectionMatrix * vec4(normalize(normalMatrix * normal), 0.0);
vec2 lfD = lfN.xy; float lfL = length(lfD);
if (lfL > 1e-5) gl_Position.xy += lfD / lfL * uEdge * 2.0 / uRes.xy * gl_Position.w;`)},s.customProgramCacheKey=()=>"edge";let r=new fe(i,s);return r.castShadow=!1,r.receiveShadow=!1,r.frustumCulled=!1,r.name="edge",r}var Bx={hand:zp,star:TA,bear:i=>Object.assign(i,{roughness:.06,envMapIntensity:1.5}),crawler:EA,egg:i=>i.name==="goo"?CA(i):RA(i),ridge:Og,frog:SA},dC=new E,pC=new E,mC=new E,IA=new E,gC=new Je;function LA(i){ru($t,i)}var DA=new E,FA=new E;function Gp(i){let e=qt.lamp.value,t=IA.set(i.x+i.w/2,0,i.y+i.h/2),n=DA.copy(t).sub(e).normalize(),s=0;for(let r of[i.x,i.x+i.w])for(let a of[i.y,i.y+i.h])for(let o of[0,60])s=Math.max(s,n.angleTo(FA.set(r,o,a).sub(e)));ct.position.copy(e),ct.target.position.copy(t),ct.angle=Math.min(1.45,s+.04),ct.target.updateMatrixWorld(),ct.updateMatrixWorld()}var zx=new Map;function NA(i){let e=zx.get(i);e||(e=new Wt(i),e.flipY=!1,e.colorSpace=Jt,e.minFilter=e.magFilter=xt,e.generateMipmaps=!1,e.wrapS=e.wrapT=on,e.needsUpdate=!0,ze&&ze.initTexture(e),zx.set(i,e)),qt.mask.value=e}var Ii=4,ib=8,Sp={blending:mn,blendEquation:Yt,blendSrc:Ut,blendDst:Ut,blendSrcAlpha:Er,blendDstAlpha:Ut},Vp={value:0},Pi={uPos:{value:[]},uDir:{value:[]},uCol:{value:[]},uCos:{value:[]},uFlash:{value:0}};for(let i=0;i<Ii;i++)Pi.uPos.value.push(new E),Pi.uDir.value.push(new E(0,-1,0)),Pi.uCol.value.push(new E),Pi.uCos.value.push(new Ie(.99,1));var zt={spots:[],beams:[],pool:null,glows:[],on:!1},Ol=Xa.sun.k,kl=Xa.hemi.k,UA=`varying vec3 vW;
void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,OA=`uniform vec3 uPos[${Ii}]; uniform vec3 uDir[${Ii}]; uniform vec3 uCol[${Ii}]; uniform vec2 uCos[${Ii}]; uniform float uFlash;
varying vec3 vW;
void main() {
  vec3 e = vec3(0.0);
  for (int i = 0; i < ${Ii}; i++) {
    vec3 l = uPos[i] - vW; l /= length(l);
    float s = smoothstep(uCos[i].x, uCos[i].y, dot(-l, uDir[i]));   // inside its cone, softening toward its edge
    e += uCol[i] * (s * sqrt(s)) * max(l.y, 0.0);                   // brightest where the floor faces the lamp
  }
  e = vec3(1.0) - exp(-1.3 * e);                                      // light on light adds up, but never past white
  e += vec3(max(0.0, dot(e, vec3(0.3333)) - 0.38) * 0.35);           // where it's strongest it burns a little toward white
  e += uFlash * vec3(0.86, 0.9, 1.0);
  gl_FragColor = vec4(e, 0.0);
}`,sb=`varying vec3 vV; varying vec3 vN; varying vec3 vW; varying float vT;
void main() {
  vT = -position.y;                   // 0 at the lamp, 1 at the cone's far end
  vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz;
  vec4 v = viewMatrix * w; vV = v.xyz; vN = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * v;
}`,rb=`uniform vec3 uCol; uniform float uK; uniform float uTime;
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
}`;function Gx(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,128,128),t.globalCompositeOperation="lighter";let n=t.createRadialGradient(64,64,0,64,64,64);if([[0,255],[.06,235],[.16,120],[.32,44],[.6,10],[1,0]].forEach(([r,a])=>n.addColorStop(r,`rgb(${a},${a},${a})`)),t.fillStyle=n,t.fillRect(0,0,128,128),i){t.save(),t.translate(64,64),t.scale(1,.05);let r=t.createRadialGradient(0,0,0,0,0,64);r.addColorStop(0,"rgb(130,130,130)"),r.addColorStop(.5,"rgb(30,30,30)"),r.addColorStop(1,"rgb(0,0,0)"),t.fillStyle=r,t.fillRect(-64,-64,128,128),t.restore()}let s=new rn(e);return s.colorSpace=Jt,s.minFilter=s.magFilter=xt,s.generateMipmaps=!1,s}function kA(){let i=Gx(!0),e=Gx(!1);for(let t=0;t<Ii;t++){let n=new wi(16777215,0,0,.2,.5,0);vt.add(n,n.target),zt.spots.push(n);let s=new wa(1,1,32,1,!0);s.translate(0,-.5,0);let r=new mt(Object.assign({uniforms:{uCol:{value:new E},uK:{value:0},uTime:Vp},vertexShader:sb,fragmentShader:rb,transparent:!0,depthWrite:!1,side:Fn},Sp)),a=new fe(s,r);a.frustumCulled=!1,a.visible=!1,a.renderOrder=5,vt.add(a),zt.beams.push(a)}zt.pool=new fe(new _t(1,1),new mt(Object.assign({uniforms:Pi,vertexShader:UA,fragmentShader:OA,transparent:!0,depthWrite:!1},Sp))),zt.pool.rotation.x=-Math.PI/2,zt.pool.visible=!1,zt.pool.renderOrder=4,zt.pool.frustumCulled=!1,vt.add(zt.pool);for(let t=0;t<ib;t++){let n=new Bo(new va(Object.assign({map:t<Ii?i:e,transparent:!0,depthWrite:!1,depthTest:t<Ii,toneMapped:!1},Sp)));n.visible=!1,n.renderOrder=6,n.frustumCulled=!1,vt.add(n),zt.glows.push(n)}}var co=new E,Rs=new E,ir=new E,ab=new E(0,-1,0);function BA(i,e){if(!i){if(!zt.on)return;zt.on=!1,zt.pool.visible=!1;for(let n of zt.beams)n.visible=!1;for(let n of zt.glows)n.visible=!1;for(let n of zt.spots)n.intensity=0;ct.intensity=Ol,qn.intensity=kl,Pi.uFlash.value=0;return}zt.on=!0,Vp.value=performance.now()/1e3%600,co.setFromMatrixPosition($t.matrixWorld),zt.pool.visible=!0,zt.pool.scale.set(e.w,e.h,1),zt.pool.position.set(e.x+e.w/2,.1,e.y+e.h/2);let t=1-i.Z/co.y;i.spots.forEach((n,s)=>{let r=zt.spots[s],a=zt.beams[s],o=zt.glows[s],[l,c,h]=n.col;Rs.set(n.x,0,n.y).sub(co).multiplyScalar(t).add(co),r.position.copy(Rs),r.target.position.set(n.ax,0,n.ay),r.angle=n.ang,r.penumbra=.5,r.color.setRGB(l,c,h,We),r.intensity=n.k*i.model,r.updateMatrixWorld(),r.target.updateMatrixWorld(),ir.copy(r.target.position).sub(Rs);let u=ir.length();ir.divideScalar(u),Pi.uPos.value[s].copy(Rs),Pi.uDir.value[s].copy(ir),Pi.uCos.value[s].set(Math.cos(n.ang),Math.cos(n.ang*.62)),Pi.uCol.value[s].set(l,c,h).multiplyScalar(n.k*i.pool);let f=u*1.6,d=Math.tan(n.ang)*f;a.visible=n.k>.01,a.position.copy(Rs),a.quaternion.setFromUnitVectors(ab,ir),a.scale.set(d,f,d),a.material.uniforms.uCol.value.set(l,c,h),a.material.uniforms.uK.value=n.k*i.haze,o.visible=n.k>.01,o.position.copy(Rs),o.scale.setScalar(i.flare*(.55+.6*n.k)),o.material.color.setRGB(.55+.45*l,.55+.45*c,.55+.45*h).multiplyScalar(Math.min(1,.25+.75*n.k))});for(let n=Ii;n<ib;n++){let s=i.glows&&i.glows[n-Ii],r=zt.glows[n];r.visible=!!s&&s.k>.01,r.visible&&(r.position.set(s.x,s.z||1,s.y),r.scale.setScalar(s.r),r.material.color.setRGB(s.col[0],s.col[1],s.col[2]).multiplyScalar(s.k))}Pi.uFlash.value=i.flash*.2,ct.intensity=Ol*i.sun,qn.intensity=kl*i.sun+i.flash*.9}async function ob(i,e={}){if(!ze||!nt)throw new Error("the 3D arena has not started");let t=window.LFArenaKit,n=t?t.QUALITY[e.quality||t.quality()]:null;Ep=null;try{await nt.set(i,{W:e.W||400,H:e.H||nt.H,quality:n,assets:window.LFArenaAssets&&LFArenaAssets.assets||{}})}catch(r){throw Ep=String(r&&r.message||r),Wp(),r}let s=$s({hemi:qn,sun:ct,scene:vt,renderer:ze,LIT:qt},i.lighting,Xa);Ol=s.sun,kl=s.hemi,ho.copy(qn.color),uo.copy(ct.color),nt.group.visible=!0,nt.bake.visible=!1,oi=!0;try{nt.live.traverse(r=>{r.frustumCulled=!1}),await ze.compileAsync(nt.group,$t,vt),nt.live.traverse(r=>{r.frustumCulled=!r.isPoints&&r.name!=="pools"&&!(r.parent&&r.parent.userData.asset)})}catch{}e.W&&e.H&&(qt.board.value.set(e.W,e.H),Gp(qp(e.W,e.H)));try{Hp()}catch{}return Xp()}var li={map:{value:null},mat:{value:new Je},on:{value:0},size:{value:new Ie(2048,2048)}},oo=null,Vx=-1,Is=[],Lp=new Float32Array(7),zA=`
vLfS = uLfRSM * vec4(vLfW + inverseTransformDirection(transformedNormal, viewMatrix) * 0.6, 1.0);   // (pushed out along its face, as the light's own shadows are)
`,GA=`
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
`,Hx=new WeakSet;function VA(i){if(!i||!i.isMeshStandardMaterial||Hx.has(i))return i;Hx.add(i);let e=i.onBeforeCompile,t=i.customProgramCacheKey();return i.onBeforeCompile=(n,s)=>{e.call(i,n,s),Object.assign(n.uniforms,{uLfRS:li.map,uLfRSM:li.mat,uLfRSOn:li.on,uLfRSSize:li.size}),n.vertexShader=`uniform mat4 uLfRSM; varying vec4 vLfS;
`+n.vertexShader.replace("#include <shadowmap_vertex>",zA+"#include <shadowmap_vertex>"),n.fragmentShader=GA+n.fragmentShader.replace("#include <lights_fragment_begin>",`float lfRS = lfRoomShadow();
`+ft.lights_fragment_begin.replace("? getShadow( spotShadowMap[ i ]","? lfRS * getShadow( spotShadowMap[ i ]"))},i.customProgramCacheKey=()=>t+"|roomshade",i}var HA={[Fn]:jt,[jt]:Fn,[Nt]:Nt},Ap={};function Wx(i,e){let t=i.side+"|"+i.shadowSide+"|"+e;return Ap[t]||(Ap[t]=e?new bt({colorWrite:!1,side:i.shadowSide!=null?i.shadowSide:HA[i.side]}):Object.assign(new bt({colorWrite:!1,depthWrite:!1,side:i.side}),{shadowSide:i.shadowSide})),Ap[t]}function WA(){nt.version!==Vx&&(Vx=nt.version,Is=[],Lp.fill(NaN),nt.live.traverse(i=>{if(!(!i.isMesh||!i.castShadow)){for(let e=i;e;e=e.parent)if(e.userData.moves)return;Is.push(i),i.castShadow=!1}}))}function lb(i,e,t){let n=[],s=[];for(let a of vt.children)a!==nt.group&&a!==t&&!a.isLight&&a!==ct.target&&a.visible&&(n.push(a),a.visible=!1);nt.bake.visible&&(n.push(nt.bake),nt.bake.visible=!1);let r=new Set(Is);nt.live.traverse(a=>{(a.isMesh||a.isPoints||a.isSprite)&&a.visible&&!r.has(a)&&(n.push(a),a.visible=!1)});for(let a of Is)s.push([a,a.material]),a.material=Array.isArray(a.material)?a.material.map(o=>Wx(o,e)):Wx(a.material,e);try{i()}finally{for(let a of n)a.visible=!0;for(let[a,o]of s)a.material=o}}function Hp(){if(WA(),!Is.length||!ct.castShadow){li.on.value=0;return}ct.shadow.updateMatrices(ct);let i=ct.position,e=ct.target.position,t=[i.x,i.y,i.z,e.x,e.y,e.z,ct.angle];if(t.every((o,l)=>Math.abs(o-Lp[l])<.001))return;Lp.set(t);let n=ct.shadow.mapSize.x;if(!oo||oo.width!==n){oo&&oo.dispose();let o=new fi(n,n,Yn);o.format=_i,o.compareFunction=bl,o.minFilter=o.magFilter=xt,oo=new hn(n,n,{depthTexture:o}),li.map.value=o,li.size.value.set(n,n)}li.mat.value.copy(ct.shadow.matrix);let s=ze.getRenderTarget(),r=ze.shadowMap.autoUpdate,a=nt.live.visible;ze.shadowMap.autoUpdate=!1,nt.live.visible=!0,Ps(!1);try{lb(()=>{ze.setRenderTarget(oo),ze.clear(),ze.render(vt,ct.shadow.camera)},!0)}finally{ze.setRenderTarget(s),ze.shadowMap.autoUpdate=r,nt.live.visible=a}li.on.value=1}var lt={tex:null,rt:null,mesh:null,key:new Float64Array(40).fill(NaN),prev:new Float64Array(40).fill(NaN),cur:new Float64Array(40),on:!1,n:0,hid:[],ok:!0};function qA(){let i=new dt;i.setAttribute("position",new je(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let e=new mt({uniforms:{uC:{value:null},uD:{value:null}},depthTest:!0,depthWrite:!0,depthFunc:ua,blending:vs,toneMapped:!1,vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform sampler2D uC; uniform sampler2D uD;
void main() { ivec2 p = ivec2(gl_FragCoord.xy); gl_FragColor = texelFetch(uC, p, 0); gl_FragDepth = texelFetch(uD, p, 0).r; }`});return lt.mesh=new fe(i,e),lt.mesh.frustumCulled=!1,lt.mesh.renderOrder=-1e9,lt.mesh.visible=!1,lt.mesh.name="room:still",lt.mesh}var XA=i=>{for(let e=i;e;e=e.parent)if(e.userData.moves)return!0;return!1};function Ps(i){if(lt.on!==i)if(lt.on=i,lt.mesh.visible=i,i){lt.hid=[];for(let e of nt.live.children)e.visible&&!XA(e)&&(e.visible=!1,lt.hid.push(e))}else{for(let e of lt.hid)e.visible=!0;lt.hid=[]}}function jA(i,e,t){if(!i||!oi||!lt.ok)return Ps(!1);let n=lt.cur,s=ct.position,r=ct.target.position;n.set($t.projectionMatrix.elements,0),n.set($t.matrixWorldInverse.elements,16),n[32]=e,n[33]=t,n[34]=nt.version,n[35]=ct.castShadow?1:0,n[36]=s.x+3*s.y+7*s.z,n[37]=r.x+3*r.y+7*r.z,n[38]=ct.angle,n[39]=ze.toneMappingExposure;let a=(o,l)=>{for(let c=0;c<40;c++)if(!(Math.abs(o[c]-l[c])<1e-6))return!1;return!0};if(!a(n,lt.key)){let o=a(n,lt.prev);if(lt.prev.set(n),!o)return Ps(!1);try{YA(e,t),lt.key.set(n)}catch(l){return lt.ok=!1,console.warn("[arena] the room is drawn live:",l),Ps(!1)}}Ps(!0)}function KA(){!ze||Fp.isOpen()||(Ps(!1),lt.key.fill(NaN),lt.prev.fill(NaN),lt.tex&&(lt.tex.dispose(),lt.rt.depthTexture.dispose(),lt.rt.dispose(),lt.tex=lt.rt=null,lt.mesh.material.uniforms.uC.value=lt.mesh.material.uniforms.uD.value=null),ze.setRenderTarget(null),ze.setSize(1,1,!1),ze.clear(),ze.getContext().flush())}function YA(i,e){(!lt.tex||lt.tex.image.width!==i||lt.tex.image.height!==e)&&(lt.tex&&lt.tex.dispose(),lt.rt&&lt.rt.dispose(),lt.tex=new Wo(i,e),lt.rt=new hn(i,e,{format:Ua,depthTexture:new fi(i,e,Yn)}),lt.mesh.material.uniforms.uC.value=lt.tex,lt.mesh.material.uniforms.uD.value=lt.rt.depthTexture),Ps(!1);let t=vt.children.map(r=>[r,r.visible]),n=[],s=Ci.intensity;for(let r of vt.children)r!==nt.group&&!r.isLight&&r!==ct.target&&(r.visible=!1);nt.live.traverse(r=>{r!==nt.live&&r.visible&&r.userData.moves&&(n.push(r),r.visible=!1)}),Ci.intensity=0;try{ze.setRenderTarget(null),ze.render(vt,$t),ze.copyFramebufferToTexture(lt.tex),ze.setRenderTarget(lt.rt),ze.render(vt,$t)}finally{ze.setRenderTarget(null),Ci.intensity=s;for(let[r,a]of t)r.visible=a;for(let r of n)r.visible=!0}lt.n++}function JA(i){if(!nt||!nt.spec)return;if(!i)return Wp();let e=$s({hemi:qn,sun:ct,scene:vt,renderer:ze,LIT:qt},nt.spec.lighting,Xa);Ol=e.sun,kl=e.hemi,ho.copy(qn.color),uo.copy(ct.color),nt.group.visible=!0,nt.bake.visible=!1,oi=!0}function Wp(){if(!nt)return;nt.group.visible=!1,oi=!1;let i=$s({hemi:qn,sun:ct,scene:vt,renderer:ze,LIT:qt},null,Xa);Ol=i.sun,kl=i.hemi,ho.copy(qn.color),uo.copy(ct.color)}function qp(i,e){return{x:-120,y:-230,w:i+240,h:e+330}}var Zi=null;function ZA(i){if(!oi)return null;let{W:e,H:t}=i,n=i.k||2,s=Math.max(16,Math.round(e*n)),r=Math.max(16,Math.round(t*n));Math.abs(nt.H-t)>.01&&nt.resize(t),Ps(!1),i.lamp&&qt.lamp.value.set(i.lamp[0],i.lamp[2],i.lamp[1]),qt.board.value.set(e,t),Gp(qp(e,t)),Zi=Zi||new Dn(-1,1,1,-1,1,3e3),Object.assign(Zi,{left:-e/2,right:e/2,top:t/2,bottom:-t/2}),Zi.updateProjectionMatrix(),Zi.position.set(e/2,1500,t/2),Zi.up.set(0,0,-1),Zi.lookAt(e/2,0,t/2),Zi.updateMatrixWorld();let a=i.eye||(g=>g&&[g.eye.x,g.eye.y,g.eye.z])(window.LFArenaKit&&LFArenaKit.camFor(t));a&&hu.value.set(a[0],a[2],a[1]),Hp();let o=vt.children.map(g=>[g,g.visible]);for(let g of vt.children)g!==nt.group&&!g.isLight&&g!==ct.target&&(g.visible=!1);nt.live.visible=!1,nt.bake.visible=!0;let l=ze.domElement,c=l.width,h=l.height,u=document.createElement("canvas"),f=ze.autoClear,d=Zt.position.clone(),p=Zt.scale.clone(),x=li.on.value;u.width=s,u.height=r,li.on.value=0;try{if(ze.setSize(s,r,!1),ze.render(vt,Zi),Is.length&&ct.castShadow){nt.live.visible=!0,Zt.visible=!0,Zt.scale.set(e,t,1),Zt.position.set(e/2,.05,t/2);for(let g of Is)g.castShadow=!0;ze.autoClear=!1;try{lb(()=>ze.render(vt,Zi),!1,Zt)}finally{for(let g of Is)g.castShadow=!1}}u.getContext("2d").drawImage(l,0,0)}finally{ze.autoClear=f,ze.setSize(c,h,!1),li.on.value=x,Zt.position.copy(d),Zt.scale.copy(p);for(let[g,m]of o)g.visible=m;nt.live.visible=!0,nt.bake.visible=!1,nt.rest()}return u}function Xp(){return nt?{on:oi,id:nt.spec&&nt.spec.id,H:nt.H,stats:nt.stats(),painted:nt.painted,errors:nt.errors.slice(),err:Ep,made:nt.made.map(i=>i.kind+":"+(i.obj.name||"")),shadows:{baked:Is.length,live:(()=>{let i=0;return nt.live.traverse(e=>{e.isMesh&&e.castShadow&&i++}),i})(),map:li.on.value===1},still:{on:lt.on,drawn:lt.n,live:nt.live.children.filter(i=>i.visible).length},light:oi?{sun:+ct.intensity.toFixed(2),hemi:+qn.intensity.toFixed(2),exposure:ze.toneMappingExposure,sunK:qt.k.value}:null}:null}function cb(i){if(!Wr||Fp.isOpen()&&!i.lab)return!1;let[e,t]=i.px,n=ze.domElement;if((n.width!==e||n.height!==t)&&ze.setSize(e,t,!1),i.aim?i.aim($t):LA(i.cam),hu.value.setFromMatrixPosition($t.matrixWorld),i.light){let a=i.light;qt.lamp.value.set(a.lamp[0],a.lamp[2],a.lamp[1]),qt.board.value.set(a.board[0],a.board[1])}if(oi&&i.light){let a=i.light.board;Math.abs(nt.H-a[1])>.01&&nt.resize(a[1])}if(Gp(oi&&i.light?qp(i.light.board[0],i.light.board[1]):i.floor),i.mood){let a=i.mood;lo.setRGB(a[0],a[1],a[2],We),qn.color.copy(ho).lerp(lo,a[3]),ct.color.copy(uo).lerp(lo,a[3]*.6),vp=!0}else vp&&(qn.color.copy(ho),ct.color.copy(uo),vp=!1);if(BA(i.club,i.floor),i.blast){let a=i.blast;Ci.position.set(a[0],a[2],a[1]),Ci.intensity=a[3],Ci.distance=a[4],a[5]?Ci.color.setRGB(a[5][0],a[5][1],a[5][2]):Ci.color.setHex(16756838)}else Ci.intensity=0;for(_u=performance.now(),Bl.value=_u/1e3,nb.value.set(e,t,0),tb.value=1.4*(n.clientWidth?e/n.clientWidth:1);Rp.length;)Rp.shift()();let s=oi&&i.light?{x:0,y:0,w:i.light.board[0],h:i.light.board[1]}:i.floor;if(Cs.scale.set(s.w,s.h,1),Cs.position.set(s.x+s.w/2,0,s.y+s.h/2),Zt.scale.set(s.w,s.h,1),Zt.position.set(s.x+s.w/2,.05,s.y+s.h/2),oi){let a=_u/1e3,o=yp?Math.min(.1,a-yp):0;yp=a,nt.update(a,o,t/2),Hp()}if(oi?jA(i.still,e,t):Ps(!1),lt.on){let a=i.floor;Zt.scale.set(a.w,a.h,1),Zt.position.set(a.x+a.w/2,.05,a.y+a.h/2)}let r=ai.stamp=(ai.stamp||0)+1;Op.set(i.things);for(let a of i.things){let o=ai.get(a.key);if(o&&o.name!==a.m&&(vt.remove(o.hold),o=null),!o){if(o=Tu(a.m),!o)continue;ai.set(a.key,o)}if(o.seen=r,o.hold.visible=!0,o.made){o.made.pose?o.made.pose(o,a):(o.hold.position.set(a.x,a.z||0,a.y),o.hold.rotation.set(0,-(a.yaw||0),0),o.hold.scale.setScalar(a.s||1));continue}o.hold.position.set(a.x,a.z||0,a.y),o.hold.rotation.set(a.pitch||0,-(a.yaw||0),-(a.roll||0),"YXZ"),a.sc?o.hold.scale.set(a.sc[0],a.sc[1],a.sc[2]):o.hold.scale.setScalar(a.s||1),wu[a.m]&&wu[a.m](o,a.pose||{},a);let l=a.seamCol||Su[a.m]||Su.crawler;for(let c of o.mats){c.m.color.copy(c.color),a.tint&&a.tint[3]>0&&c.m.color.lerp(lo.setRGB(a.tint[0],a.tint[1],a.tint[2],We),a.tint[3]),c.emissive&&(c.m.emissive.copy(c.emissive),a.glow&&c.m.emissive.add(lo.setRGB(a.glow[0],a.glow[1],a.glow[2],We))),c.m.emissiveIntensity=c.ei*(a.light==null?1:a.light)*(c.o.userData.lk==null?1:c.o.userData.lk),c.m.userData.eat&&zg(c.m.userData.eat,a,Vg()),c.m.userData.seam&&c.m.userData.seam.value.setRGB(l[0],l[1],l[2],We).multiplyScalar(a.seam==null?.55:a.seam);let h=a.alpha==null?1:a.alpha,u=c.tr||h<1;u!==c.m.transparent&&(c.m.transparent=u,c.m.needsUpdate=!0),c.m.opacity=c.op*h}}for(let[a,o]of ai)o.seen!==r&&(vt.remove(o.hold),ai.delete(a));return qr&&(Xx=qr.draw(i.fx,i.floor)),ze.render(vt,$t),!0}var lo=new Oe;function $A(i,e,t=0){let n=new E(i,t,e).project($t),s=ze.domElement;return{x:(n.x+1)/2*s.width,y:(1-n.y)/2*s.height}}function QA(i){let e=$i[i];return e?e.size:[1,1,1]}function eT(i){return!!($i[i]||Li[i])}var hb=new E,tT=new E,ub=new E;function nT(i){let e=ai.get(i),t=e&&$i[e.name];if(!t||!t.top)return null;e.hold.updateMatrixWorld(!0);let n=hb.copy(t.top).applyMatrix4(e.root.matrixWorld),s=tT.setFromMatrixPosition(e.hold.matrixWorld),r=ub.setFromMatrixPosition($t.matrixWorld).sub(s).normalize(),a=n.x,o=n.z,l=n.y;return n.sub(s).normalize().dot(r)>-.15?{x:a,y:o,z:l}:null}function iT(i){let e=ai.get(i),t=e&&e.cannon;return!t||!t.build?null:(e.hold.updateMatrixWorld(!0),{building:t.build.visible,whole:t.whole.visible,parts:t.parts.map((n,s)=>{let r=hb.setFromMatrixPosition(n.matrixWorld);return{name:Es[s],x:r.x,y:r.z,z:r.y,lk:n.children[0].userData.lk}})})}var ri=new E;function sT(i){let e=ai.get(i),t=e&&e.cs;if(!t)return null;e.hold.updateMatrixWorld(!0);let n=Cp.copy(e.root.matrixWorld).multiply(Dp),s=a=>(ri.copy(a).applyMatrix4(n),[ri.x,ri.z,ri.y]),r=e.mats.find(a=>a.m.userData.fill);return{feet:t.foot.map(s),tips:t.tips.map(s),down:t.down.slice(),walking:t.w,air:t.air,fill:r?r.m.userData.fill.value:null,yaw:t.yaw,sac:t.sac,bands:zl.crawler.plates.map(a=>{let o=e.bones[a.bone];return o?(o.bone.updateMatrixWorld(!0),ri.setFromMatrixPosition(o.bone.matrixWorld),[ri.x,ri.z,ri.y]):null})}}function rT(i){let e=ai.get(i),t=e&&e.cs;if(!t||t.fx==null)return null;let n=e.hold.position,s=ri.set(0,12,-66).applyQuaternion(e.hold.quaternion).multiplyScalar(t.s).add(n);return{x:n.x,y:n.z,z:n.y,yaw:t.yaw,pitch:t.pit,roll:t.rol,ground:t.ground,up:t.up,jaw:[s.x,s.z,s.y],speed:Math.hypot(t.fxV||0,t.fyV||0)}}var Ts=null,si=null,Vr=null,qx={},aT=new Je().makeScale(1e-4,1e-4,1e-4),oT=new Je;function lT(i){Ts||(Ts=new sn,Ts.environment=Tp,Ts.environmentIntensity=vt.environmentIntensity,Ts.add(new Hs(15923199,9076856,.72)),Vr=new wi(16774890,2.3,0,1,0,0),Ts.add(Vr,Vr.target),si=new Dn(-1,1,1,-1,1,5e3));let e=qx[i.m]||(qx[i.m]=Tu(i.m,!1));if(e.hold.parent!==Ts&&Ts.add(e.hold),e.cs=null,wu[i.m]&&wu[i.m](e,Object.assign({snap:!0,time:0},i.pose||{}),null),i.m==="crawler"&&i.part&&i.part!=="all"){let m=_=>_==="sac"||/^P\d$/.test(_),b=zl.crawler.ped;for(let _ of Object.keys(e.bones))_!=="root"&&m(_)!==(i.part==="abd")&&Yx(e.bones,_,Fr(oT.copy(aT),b))}for(let m of e.mats)m.m.userData.seam&&m.m.userData.seam.value.setRGB(...Su[i.m]||Su.crawler,We).multiplyScalar(i.seam==null?.55:i.seam),m.m.userData.fill&&i.fill!=null&&(m.m.userData.fill.value=i.fill);let t=(i.el==null?50:i.el)*Math.PI/180,n=(i.az||0)*Math.PI/180,s=i.at||[0,0,0],r=(m,b,_)=>new E(m,_,-b),a=r(...s),o=r(Math.sin(n)*Math.cos(t),-Math.cos(n)*Math.cos(t),Math.sin(t)),[l,c]=i.px,h=i.span||160;si.left=-h/2,si.right=h/2,si.top=h*c/l/2,si.bottom=-h*c/l/2,si.position.copy(a).addScaledVector(o,1500),si.up.set(0,1,0),si.lookAt(a),si.updateProjectionMatrix(),si.updateMatrixWorld();let u=new E().setFromMatrixColumn(si.matrixWorld,0);Vr.position.copy(a).addScaledVector(u,-700).addScaledVector(new E(0,1,0),1100).addScaledVector(o,350),Vr.target.position.copy(a),Vr.updateMatrixWorld(),Vr.target.updateMatrixWorld();let f=ze.domElement,d=[f.width,f.height],p=ze.getClearAlpha();ze.setSize(l,c,!1),ze.setClearColor(0,0),e.hold.updateMatrixWorld(!0),ze.render(Ts,si);let x=document.createElement("canvas");return x.width=l,x.height=c,x.getContext("2d").drawImage(f,0,0),ze.setSize(d[0],d[1],!1),ze.setClearColor(0,p),{cv:x,where:(m,b,_)=>{let v=r(m,b,_).project(si);return[(v.x+1)/2*l,(1-v.y)/2*c]}}}function cT(){return{ready:Wr,warmed:Kx,floorPic:!!(Cs&&Cs.material.map),error:Mu&&String(Mu),models:Object.keys($i),live:ai.size,calls:ze?ze.info.render.calls:0,programs:ze&&ze.info.programs?ze.info.programs.length:0,tris:ze?ze.info.render.triangles:0,things:[...ai.values()].map(i=>i.name),fx:Xx,fxHalf:qr?qr.half:null,club:zt.on?zt.spots.map(i=>+i.intensity.toFixed(2)):null,room:Xp()}}var hT=mx({b64:Au,rubber:()=>zp(new ot({vertexColors:!0,roughness:.34}))});window.LFArena3D={cases:hT,kit:_x({b64:Au}),labPicture:gx,start:E2,add:R2,draw:cb,nap:KA,project:$A,info:cT,size:QA,tip:nT,has:eT,lightMask:NA,parts:iT,legs:sT,seen:rT,ground:(i,e)=>Op.at(i,e),bits:q2,portrait:lT,rig:i=>zl[i]||null,cannonParts:Es,figure:pA,wear:xA,fx:!0,lab:Fp,room:{set:ob,show:JA,clear:Wp,bake:ZA,info:Xp,get on(){return oi},get built(){return!!(nt&&nt.spec)},get dbg(){return{ROOM:nt,scene:vt,hemi:qn,sun:ct,R:ze,LIT:qt}}},get ready(){return Wr},get error(){return Mu},get sunK(){return qt.k.value},set sunK(i){qt.k.value=i},set lite(i){Ip=!!i},get lite(){return!!(Vt&&Vt.lite)&&Ip},set shadows(i){ct&&(ct.castShadow=!!i)},get shadows(){return!!(ct&&ct.castShadow)},set still(i){lt.ok=!!i},get still(){return lt.ok}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
